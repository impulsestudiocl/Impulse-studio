/* =====================================================================
   COTIZADOR · plan + extras + mantención, o servicios para una web actual
   Precios en config/precios.js, textos en config/textos.js.
   Es la única fuente de la cotización: el formulario y WhatsApp la leen
   desde I.cotizacion, así que piden lo mismo que muestra el resumen.
   El servidor vuelve a calcular el total con su propia lista de precios.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, P = I.precios, $ = I.util.$, $$ = I.util.$$, esc = I.util.esc, L = I.L, t = I.t, money = I.dinero;
  var caja = $('#plPlanes'), armar = $('#plArmar');
  if (!caja) return;
  var planes = P.planes, extras = P.extras, MAX = 20, KEY = 'impulse-cotizacion';

  /* ---------- la selección ----------
     modo: 'nueva' (plan y extras) o 'actual' (servicios para una web que ya existe).
     Se guarda solo durante la visita, sin nombre, correo ni mensaje. */
  var sel = { modo: 'nueva', plan: '', qty: {}, cuidado: '', pedir: false };
  function buscar(lista, id) { return lista.filter(function (x) { return x.id === id; })[0]; }
  function nombre(x) { return L(x.nombre); }
  function propia() { return sel.modo === 'actual'; }
  function plan(id) { return propia() ? undefined : buscar(planes, id || sel.plan); }
  function extra(id) { return buscar(extras, id); }
  function cuidado() { return propia() ? undefined : buscar(P.mantenciones, sel.cuidado); }
  function sirve(x) { return propia() ? !!x.webActual : x.webActual !== 'solo'; }
  function tiene(id) { return sel.qty[id] > 0; }
  function incluido(id, enPlan) { var p = plan(enPlan); return !!p && p.incluyeExtras.indexOf(id) > -1; }
  /* Un requisito se cumple con el extra básico, con su versión mejorada o si el plan lo trae */
  function cumple(id) { return incluido(id) || tiene(id) || extras.some(function (x) { return x.mejora === id && tiene(x.id); }); }
  /* Agrega lo que un extra necesita (carrito → catálogo y Webpay). Devuelve lo agregado. */
  function completar(id) {
    var mas = [];
    (extra(id).requiere || []).forEach(function (r) {
      if (cumple(r)) return;
      sel.qty[r] = 1; mas.push(r);
      mas = mas.concat(completar(r));
    });
    return mas;
  }
  /* Quita los extras que se quedaron sin lo que necesitan */
  function podar() {
    var sobran = extras.filter(function (x) { return tiene(x.id) && !incluido(x.id) && (x.requiere || []).some(function (r) { return !cumple(r); }); });
    sobran.forEach(function (x) { sel.qty[x.id] = 0; });
    if (sobran.length) podar();
  }
  /* La versión básica y la mejorada no se cobran juntas. Devuelve la que se reemplazó. */
  function reemplazar(id) {
    var antes = extras.filter(function (x) { return tiene(x.id) && (x.id === extra(id).mejora || x.mejora === id); });
    antes.forEach(function (x) { sel.qty[x.id] = 0; });
    return antes.filter(function (x) { return !incluido(x.id); })[0];
  }
  function ponerPlan(id) {
    sel.modo = 'nueva'; sel.plan = id;
    extras.forEach(function (x) { if (tiene(x.id) && !incluido(x.id)) completar(x.id); });
    podar();
  }
  function cobrados(enPlan) { return extras.filter(function (x) { return sirve(x) && tiene(x.id) && !incluido(x.id, enPlan); }); }
  /* Una mejora sobre algo que el plan ya trae cuesta solo la diferencia */
  function precio(x, enPlan) { return x.mejora && incluido(x.mejora, enPlan) ? x.precio - extra(x.mejora).precio : x.precio; }
  function total(enPlan) {
    var p = plan(enPlan);
    return cobrados(enPlan).reduce(function (s, x) { return s + precio(x, enPlan) * sel.qty[x.id]; }, p ? p.precio : 0);
  }
  /* Al cambiarse de plan, las páginas que el nuevo ya trae no se vuelven a cobrar */
  function paginasDeMas(id) { return Math.min(sel.qty.pagina || 0, Math.max(0, (plan(id).paginasExtra || 0) - (plan().paginasExtra || 0))); }
  function costoCambio(id) { return total(id) - paginasDeMas(id) * extra('pagina').precio; }
  function lista() { return propia() ? sel.pedir || cobrados().length > 0 : !!plan(); }
  function estimado() { return cobrados().some(function (x) { return x.desde; }); }

  function guardar() { try { sessionStorage.setItem(KEY, JSON.stringify({ v: 5, sel: sel })); } catch (e) {} }
  function recuperar() {
    var d = null; try { d = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
    if (!d || d.v !== 5) return;
    sel.modo = d.sel.modo === 'actual' ? 'actual' : 'nueva';
    if (buscar(planes, d.sel.plan)) sel.plan = d.sel.plan;
    if (buscar(P.mantenciones, d.sel.cuidado)) sel.cuidado = d.sel.cuidado;
    sel.pedir = !!d.sel.pedir;
    extras.forEach(function (x) { var q = Math.floor(Number(d.sel.qty[x.id])); if (q > 0) sel.qty[x.id] = x.porUnidad ? Math.min(MAX, q) : 1; });
  }

  /* ---------- lo que se lee en el resumen, el formulario y WhatsApp ----------
       solo precios fijos          Total               $X, en un solo pago
       alguno «desde»              Total estimado      desde $X
       algo por cotizar            Subtotal            $X + lo que falta cotizar
       solo algo por cotizar       Total               por cotizar */
  function suma() {
    var n = total(), est = estimado(), falta = propia() && sel.pedir;
    return {
      n: n, fijo: n > 0 && !est && !falta,
      rotulo: t(!n ? 'cotTotal' : est ? 'cotEstimado' : falta ? 'cotSubtotal' : 'cotTotal'),
      valor: !n ? t('cotPorCotizar') : est ? t('cotDesde', { x: money(n) }) : money(n),
      nota: [falta ? t('cotNotaFalta') : '', est ? t('cotNotaDesde') : ''].concat(cobrados().map(function (x) { return x.costoExterno ? L(x.costoExterno) : ''; })).filter(Boolean).join(' ')
    };
  }
  function lineas() {
    var p = plan(), li = function (n, v, clase) { return '<li' + (clase ? ' class="' + clase + '"' : '') + '><span>' + n + '</span><span>' + esc(v) + '</span></li>'; };
    return '<ul class="lineas">' + (p ? li(esc(nombre(p)), money(p.precio), 'fuerte') : '') +
      cobrados().map(function (x) {
        var q = sel.qty[x.id], v = money(precio(x) * q);
        return li(esc(nombre(x)) + (q > 1 ? ' <small>× ' + q + '</small>' : ''), x.desde ? t('cotDesde', { x: v }) : v);
      }).join('') +
      (propia() && sel.pedir ? li(esc(nombre(P.aCotizar)), t('cotPorCotizar')) : '') + '</ul>';
  }
  function cuenta() {
    var s = suma(), c = cuidado();
    return lineas() + '<p class="total"><span>' + esc(s.rotulo) + '</span><strong>' + esc(s.valor) + '</strong></p>' +
      (c ? '<p class="cot-nota">' + esc(t('cotMes', { x: nombre(c), precio: money(c.precio) })) + '</p>' : '') +
      (s.nota ? '<p class="cot-nota">' + esc(s.nota) + '</p>' : '');
  }
  function mensaje() {
    if (!lista()) return '';
    var p = plan(), c = cuidado(), s = suma(), items = cobrados().map(function (x) {
      var q = sel.qty[x.id], v = money(precio(x) * q);
      return nombre(x) + (q > 1 ? ' ×' + q : '') + ' (' + (x.desde ? t('cotDesde', { x: v }) : v) + ')';
    });
    if (propia() && sel.pedir) items.push(nombre(P.aCotizar) + ' (' + t('cotPorCotizar') + ')');
    return [
      p ? t('cotMsgPlan', { plan: nombre(p), precio: money(p.precio) }) : t('cotMsgPropia') + ' ' + items.join(', ') + '.',
      p && items.length ? t('cotMsgExtras') + ' ' + items.join(', ') + '.' : '',
      c ? t('cotMes', { x: nombre(c), precio: money(c.precio) }) : '',
      s.rotulo + ': ' + s.valor + '.',
      s.nota
    ].filter(Boolean).join('\n');
  }

  /* ---------- pago en línea ----------
     Se ofrece solo si el servidor confirma que está habilitado, y solo con un plan y precios fijos */
  var cobra = false;
  function pagable() { return cobra && !propia() && lista() && suma().fijo; }
  var cerca = new IntersectionObserver(function (v) {
    if (!v.some(function (x) { return x.isIntersecting; })) return;
    cerca.disconnect();
    I.webpay.disponible().then(function (si) { if (si) { cobra = true; pintar(); } });
  }, { rootMargin: '900px 0px' });

  /* ---------- tarjetas ---------- */
  function pintarTarjetas(todo) {
    if (todo) caja.innerHTML = planes.map(I.planTarjeta).join('');
    planes.forEach(function (p) {
      var c = $('[data-plan="' + p.id + '"]', caja), on = !propia() && sel.plan === p.id, marca = $('.pl-rec', c);
      c.classList.toggle('elegido', on);
      marca.hidden = !on && !p.recomendado; marca.textContent = I.planMarca(on);
      $('.pl-elegir', c).textContent = I.planBoton(p, on);
      $('.pl-pagar', c).hidden = !cobra;
    });
    $('#pxWebpay').hidden = !cobra;
  }

  /* ---------- opciones ---------- */
  function guiones(items) { return '<ul class="guiones">' + items.map(function (v) { return '<li>' + esc(L(v)) + '</li>'; }).join('') + '</ul>'; }
  function precioHTML(x) {
    var n = precio(x);
    return (x.desde ? '<small>' + esc(t('cotDesde', { x: '' })) + '</small>' : '') + esc(money(n)) + (x.porUnidad ? ' <small>' + esc(t('cotCadaUno')) + '</small>' : n < x.precio ? ' <small>' + esc(t('cotDiferencia')) + '</small>' : '');
  }
  function fila(x) {
    var id = 'x-' + x.id, inc = incluido(x.id), q = sel.qty[x.id] || 0;
    return '<li class="pl-x' + (inc ? ' incluido' : '') + '" data-x="' + x.id + '">' +
      '<input type="checkbox" id="' + id + '" value="' + x.id + '"' + (inc ? ' checked disabled' : q ? ' checked' : '') + '>' +
      '<label for="' + id + '"><b>' + esc(nombre(x)) + '</b><small>' + esc(L(x.simple)) + '</small></label>' +
      '<span class="pl-x-precio">' + (inc ? esc(t('cotIncluido')) : precioHTML(x)) + '</span>' +
      (inc ? '' : '<div class="pl-x-mas"><details><summary>' + esc(t('cotAlcance')) + '<span class="sr-only">: ' + esc(nombre(x)) + '</span></summary>' + guiones(x.alcance) + '</details>' +
        (x.porUnidad ? '<div class="pl-cant" role="group" aria-label="' + esc(t('cotCantidad', { x: nombre(x) })) + '"' + (q ? '' : ' hidden') + '><button type="button" data-cant="-1" aria-label="' + esc(t('cotMenos')) + '">−</button><output>' + (q || 1) + '</output><button type="button" data-cant="1" aria-label="' + esc(t('cotMas')) + '">+</button></div>' : '') + '</div>') +
    '</li>';
  }
  function filaPedir() {
    var a = P.aCotizar;
    return '<li class="pl-x"><input type="checkbox" id="x-pedir" value="pedir"' + (sel.pedir ? ' checked' : '') + '><label for="x-pedir"><b>' + esc(nombre(a)) + '</b><small>' + esc(L(a.simple)) + '</small></label><span class="pl-x-precio">' + esc(t('cotPorCotizar')) + '</span></li>';
  }
  function grupo(id, titulo, resumen, cuerpo) {
    return '<details class="pl-grupo" data-grupo="' + id + '"><summary><span><b>' + esc(titulo) + '</b><small>' + esc(resumen) + '</small></span><em></em></summary>' + cuerpo + '</details>';
  }
  function opcionCuidado(c) {
    var id = c ? c.id : '';
    return '<label><input type="radio" name="plCuidado" value="' + id + '"' + (sel.cuidado === id ? ' checked' : '') + '><span>' + esc(c ? nombre(c) : t('cotSinCuidado')) + '</span>' + (c ? '<small>' + esc(t('cotAlMes', { x: money(c.precio) })) + '</small>' : '') + '</label>';
  }
  /* Se arma al elegir un plan o un servicio, y al cambiar de idioma */
  function armarTodo() {
    armar.hidden = !(propia() || plan());
    if (armar.hidden) { armar.innerHTML = ''; return; }
    var disponibles = extras.filter(sirve);
    armar.innerHTML = '<div class="pl-opciones">' +
      '<h3 class="h3" id="plArmarTitulo" tabindex="-1">' + esc(t(propia() ? 'cotPropiaTitulo' : 'cotExtrasTitulo')) + '</h3>' +
      '<p class="nota">' + esc(t(propia() ? 'cotPropiaNota' : 'cotExtrasNota')) + '</p>' +
      '<div class="pl-grupos">' + (propia() ? '<ul class="pl-extras">' + disponibles.map(fila).join('') + filaPedir() + '</ul>' :
        P.categorias.map(function (c) {
          return grupo(c.id, nombre(c), L(c.resumen), '<ul class="pl-extras">' + disponibles.filter(function (x) { return x.categoria === c.id; }).map(fila).join('') + '</ul>');
        }).join('') +
        grupo('cuidado', t('cotCuidado'), t('cotCuidadoResumen'), '<div class="pl-cuidado"><div class="opciones" role="radiogroup" aria-label="' + esc(t('cotCuidado')) + '">' + opcionCuidado(null) + P.mantenciones.map(opcionCuidado).join('') + '</div><div id="plCuidadoDetalle"></div></div>')) +
      '</div></div>' +
      '<section class="pl-resumen" id="plResumen" aria-labelledby="plResumenTitulo">' +
        '<h3 class="h3" id="plResumenTitulo">' + esc(t('cotTitulo')) + '</h3><div id="plCuenta"></div>' +
        '<div class="pl-mejor" hidden><p></p><button type="button"></button></div>' +
        '<button class="btn pl-seguir" type="button">' + esc(t('cotSeguir')) + '</button>' +
        '<p class="pl-resumen-pie"><button class="btn-texto pl-sin-pagar" type="button" hidden>' + esc(t('cotSinPagar')) + '</button><a class="btn-texto" id="plWa" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="cotizador">' + esc(t('cotWa')) + '</a><button class="btn-texto" type="button" id="plReset">' + esc(t('cotReset')) + '</button></p>' +
      '</section>';
    armar.setAttribute('data-modo', sel.modo);
    if (vista) vista.observe($('#plResumen'));
  }

  /* ---------- actualización, sin perder el foco ni lo que está abierto ---------- */
  function pintar() {
    pintarTarjetas();
    if (armar.hidden === !!(propia() || plan()) || (!armar.hidden && armar.getAttribute('data-modo') !== sel.modo)) armarTodo();
    if (!armar.hidden) {
      extras.forEach(function (x) {
        var li = $('[data-x="' + x.id + '"]', armar);
        if (!li) return;
        if (li.classList.contains('incluido') !== incluido(x.id)) { li.outerHTML = fila(x); return; }
        if (incluido(x.id)) return;
        var q = sel.qty[x.id] || 0, cant = $('.pl-cant', li);
        $('input', li).checked = q > 0;
        $('.pl-x-precio', li).innerHTML = precioHTML(x);
        if (cant) {
          cant.hidden = !q; $('output', cant).textContent = q || 1;
          $('[data-cant="-1"]', cant).disabled = q <= 1; $('[data-cant="1"]', cant).disabled = q >= MAX;
        }
      });
      P.categorias.forEach(function (c) {
        var em = $('[data-grupo="' + c.id + '"] em', armar), n = cobrados().filter(function (x) { return x.categoria === c.id; }).length;
        if (em) em.textContent = n ? t(n === 1 ? 'cotUno' : 'cotVarios', { n: n }) : '';
      });
      var c = cuidado(), det = $('#plCuidadoDetalle');
      if (det) {
        $('[data-grupo="cuidado"] em', armar).textContent = c ? nombre(c) : '';
        det.innerHTML = c ? guiones(c.incluye) + '<p class="nota">' + esc(L(P.mantencionNota)) + '</p>' : '<p class="nota">' + esc(t('cotCuidadoDespues')) + '</p>';
      }
      var ok = lista();
      $('#plCuenta').innerHTML = ok ? cuenta() : '<p class="cot-nota">' + esc(t('cotPropiaVacia')) + '</p>';
      $('.pl-seguir', armar).hidden = !ok;
      $('.pl-seguir', armar).textContent = pagable() ? t('pagarWebpay', { x: money(total()) }) : t('cotSeguir');
      $('.pl-sin-pagar', armar).hidden = !pagable();
      $('#plWa').href = I.waUrl([L(I.sitio.whatsapp.saludo), mensaje()].filter(Boolean).join('\n\n'));
      sugerir();
    }
    barra(); guardar();
    escuchas.forEach(function (fn) { fn(); });
  }

  /* Un plan superior sale igual o más barato con estos extras */
  function sugerir() {
    var m = $('.pl-mejor', armar), p = plan(), ahora = total();
    var mejor = p && planes.filter(function (q) { return q.precio > p.precio && costoCambio(q.id) <= ahora; })[0];
    m.hidden = !mejor;
    if (!mejor) return;
    var trae = cobrados().filter(function (x) { return incluido(x.id, mejor.id) || (x.id === 'pagina' && paginasDeMas(mejor.id)); }).map(function (x) { var s = nombre(x); return s.charAt(0).toLowerCase() + s.slice(1); }).slice(0, 3);
    var ahorro = ahora - costoCambio(mejor.id);
    $('p', m).textContent = t('cotMejor', { plan: nombre(mejor), lista: new Intl.ListFormat(I.lang, { type: 'conjunction' }).format(trae) }) + (ahorro ? ' ' + t('cotAhorro', { x: money(ahorro) }) : '');
    var b = $('button', m); b.textContent = t('cotCambiar', { plan: nombre(mejor) }); b.setAttribute('data-mejor', mejor.id);
  }

  /* ---------- barra de abajo en el celular ---------- */
  var barraEl = document.createElement('div'), enPlanes = false, resumenVisible = false;
  barraEl.className = 'pl-barra';
  barraEl.innerHTML = '<p><b></b><small></small></p><button class="btn btn-chico" type="button"></button>';
  document.body.appendChild(barraEl);
  $('button', barraEl).addEventListener('click', seguir);
  function barra() {
    var ver = lista() && enPlanes && !resumenVisible, s = suma();
    barraEl.classList.toggle('ver', ver); barraEl.inert = !ver;
    document.body.classList.toggle('con-barra', ver);
    if (!ver) return;
    $('b', barraEl).textContent = s.valor;
    $('small', barraEl).textContent = s.rotulo;
    $('button', barraEl).textContent = t('cotBarraSeguir');
  }
  new IntersectionObserver(function (v) { enPlanes = v[0].isIntersecting; barra(); }, { rootMargin: '-35% 0px -35% 0px' }).observe($('#precios'));
  var vista = new IntersectionObserver(function (v) { resumenVisible = v[v.length - 1].isIntersecting; barra(); }, { rootMargin: '-64px 0px -90px' });

  /* ---------- acciones ---------- */
  function elegir(id) {
    var nuevo = armar.hidden || propia();
    if (!propia() && sel.plan === id) { I.irA(armar, $('#plArmarTitulo')); return; }
    ponerPlan(id); pintar();
    I.track('servicio_consultado', { plan: id });
    /* La primera vez lleva a las opciones; después solo avisa, para poder comparar */
    if (nuevo) I.irA(armar, $('#plArmarTitulo')); else I.toast(t('cotCambiaste', { plan: nombre(plan()) }));
  }
  function seguir() { I.irA($('#cotizar'), $('#name')); I.track('cta_click', { ubicacion: 'cotizador', plan: sel.plan }); }
  function vaciar() { sel = { modo: 'nueva', plan: '', qty: {}, cuidado: '', pedir: false }; resumenVisible = false; pintar(); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-elegir]'), pagar = e.target.closest('[data-pagar-plan]'), a = e.target.closest('[data-elegir-enlace]');
    if (b) { var d = b.closest('dialog'); if (d) d.close(); elegir(b.getAttribute('data-elegir')); }
    if (pagar) {
      var id = pagar.getAttribute('data-pagar-plan');
      if (propia() || sel.plan !== id) { ponerPlan(id); pintar(); }
      seguir();
    }
    if (a && !/\?/.test(a.getAttribute('href'))) { e.preventDefault(); elegir(a.getAttribute('data-elegir-enlace')); }
  });
  $('#plTengoWeb').addEventListener('click', function () {
    sel.modo = 'actual'; pintar(); I.irA(armar, $('#plArmarTitulo'));
    I.track('servicio_consultado', { plan: 'web_actual' });
  });
  armar.addEventListener('change', function (e) {
    var el = e.target, id = el.value;
    if (el.name === 'plCuidado') { sel.cuidado = id; pintar(); return; }
    if (id === 'pedir') { sel.pedir = el.checked; pintar(); return; }
    sel.qty[id] = el.checked ? 1 : 0;
    if (el.checked) {
      var antes = reemplazar(id), mas = completar(id);
      if (antes) I.toast(t('cotReemplaza', { x: nombre(extra(id)), y: nombre(antes) }));
      else if (mas.length) I.toast(t('cotNecesita', { x: nombre(extra(id)), lista: mas.map(function (m) { return nombre(extra(m)); }).join(', ') }));
    }
    podar(); pintar();
  });
  armar.addEventListener('click', function (e) {
    var cant = e.target.closest('[data-cant]'), mejor = e.target.closest('[data-mejor]');
    if (cant) {
      var x = cant.closest('.pl-x').getAttribute('data-x');
      sel.qty[x] = Math.min(MAX, Math.max(1, sel.qty[x] + Number(cant.getAttribute('data-cant'))));
      pintar();
    }
    if (mejor) {
      var a = mejor.getAttribute('data-mejor');
      if (sel.qty.pagina) sel.qty.pagina -= paginasDeMas(a);
      ponerPlan(a); pintar();
      I.toast(t('cotCambiaste', { plan: nombre(plan()) }));
      $('.pl-seguir', armar).focus({ preventScroll: true });
    }
    if (e.target.closest('.pl-seguir, .pl-sin-pagar')) seguir();
    if (e.target.closest('#plReset')) { vaciar(); I.irA($('#precios'), $('.pl-elegir', caja)); I.toast(t('cotVacia')); }
  });

  /* ---------- comparar planes ---------- */
  var cmp;
  function celda(f, p) {
    var v = f[p.id];
    if (v === true || (v && v.extra && p.incluyeExtras.indexOf(v.extra) > -1)) return '<span class="si">' + esc(t('cmpSi')) + '</span>';
    if (!v) return '<span class="no">' + esc(t('cmpNo')) + '</span>';
    return v.extra ? '<span class="no">' + esc(t('cmpExtra', { x: money(extra(v.extra).precio) })) + '</span>' : esc(L(v));
  }
  $('#plComparar').addEventListener('click', function () {
    if (!cmp) { cmp = document.createElement('dialog'); cmp.className = 'modal pl-cmp'; cmp.setAttribute('aria-labelledby', 'plCmpTitulo'); document.body.appendChild(cmp); }
    cmp.innerHTML = '<div class="modal-bar"><h2 id="plCmpTitulo">' + esc(t('cmpTitulo')) + '</h2><button class="redondo" type="button" data-close aria-label="' + esc(t('close')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<table><thead><tr><th scope="col">' + esc(t('cmpQue')) + '</th>' + planes.map(function (p) { return '<th scope="col"><b>' + esc(I.planCorto(p)) + '</b><span>' + esc(money(p.precio)) + '</span></th>'; }).join('') + '</tr></thead>' +
      '<tbody>' + P.comparacion.map(function (f) { return '<tr><th scope="row">' + esc(nombre(f)) + '</th>' + planes.map(function (p) { return '<td>' + celda(f, p) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>' +
      '<tfoot><tr><td></td>' + planes.map(function (p) { return '<td><button class="btn btn-chico" type="button" data-elegir="' + p.id + '">' + esc(I.planBoton(p, false)) + '</button></td>'; }).join('') + '</tr></tfoot></table>';
    I.abrir(cmp);
    I.track('servicio_consultado', { plan: 'comparar' });
  });

  /* ---------- lo que leen el formulario y el servidor ---------- */
  var escuchas = [];
  I.cotizacion = {
    activa: lista, texto: mensaje, tipo: function () { return sel.modo; },
    nombre: function () { return propia() ? t('cotPropia') : nombre(plan()); },
    html: cuenta, quitar: vaciar, pagable: pagable, total: function () { return money(total()); },
    alCambiar: function (fn) { escuchas.push(fn); fn(); },
    datos: function () {
      var qty = {}, c = cuidado();
      cobrados().forEach(function (x) { qty[x.id] = sel.qty[x.id]; });
      return { modo: sel.modo, plan: propia() ? '' : sel.plan, extras: qty, mantencion: c ? c.id : '', porCotizar: propia() && sel.pedir, total: total(), mensual: c ? c.precio : 0 };
    }
  };

  recuperar();
  cerca.observe($('#precios')); cerca.observe($('#cotizar'));
  var pedido = /[?&]plan=([a-z]+)/.exec(location.search);
  var directo = pedido && planes.filter(function (p) { return p.nombre.es.replace('Impulse ', '').toLowerCase() === pedido[1]; })[0];
  if (directo) ponerPlan(directo.id);
  if (I.lang === 'en') pintarTarjetas(true);
  pintar();
  if (directo) { history.replaceState(null, '', location.pathname + '#precios'); I.irA(armar, $('#plArmarTitulo')); }
  I.onLang(function () { pintarTarjetas(true); if (!armar.hidden) armarTodo(); pintar(); });
})();
