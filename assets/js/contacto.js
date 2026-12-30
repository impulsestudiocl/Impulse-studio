/* =====================================================================
   FORMULARIO Y REUNIÓN
   - «Enviar solicitud» manda la solicitud a Supabase (config/sitio.js →
     envioDirecto): se guarda, avisa al equipo y le envía una copia a la
     persona. Solo se da por enviada si el servidor lo confirma.
   - WhatsApp siempre está. El correo y «Copiar» aparecen si el envío falla.
   - La cotización armada en los planes se lee desde I.cotizacion: se
     muestra arriba del formulario y se envía tal como está.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, $ = I.util.$, $$ = I.util.$$, esc = I.util.esc, t = I.t, L = I.L;
  var CORREO = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,24}$/i;
  function guardado(clave, valor) {
    try {
      if (valor === undefined) return sessionStorage.getItem(clave) || '';
      if (valor) sessionStorage.setItem(clave, valor); else sessionStorage.removeItem(clave);
    } catch (e) {}
    return '';
  }
  /* Marca un campo con error o lo limpia. Devuelve si está bien. */
  function revisar(el, bien) {
    el.setAttribute('aria-invalid', String(!bien));
    $('#' + el.getAttribute('aria-describedby')).hidden = bien;
    return bien;
  }

  /* ================= Formulario ================= */
  var form = $('#contactForm');
  if (form) {
    var envio = I.sitio.envioDirecto || {}, directo = !!(envio.activo && envio.url);
    var nombre = $('#name'), correo = $('#email'), telefono = $('#phone'), mensaje = $('#message'), acepto = $('#consent'), web = $('#website');
    var nota = $('#formNote'), listo = $('#qfListo'), caja = $('#qfQuote'), ultimo = 'direct';
    var boton = function (canal) { return $('[data-send="' + canal + '"]', form); };
    var cot = function () { return I.cotizacion && I.cotizacion.activa() ? I.cotizacion : null; };

    /* Sin envío directo quedan WhatsApp y el correo, que no guardan datos */
    if (!directo) {
      ultimo = 'whatsapp';
      boton('direct').hidden = correo.closest('.field').hidden = acepto.closest('.field').hidden = true;
      boton('whatsapp').className = 'btn'; boton('email').hidden = false;
    }

    var pintar = function () {
      var c = cot();
      caja.hidden = !c;
      caja.innerHTML = c ? '<div class="co-cot-cabeza"><h3>' + esc(t('cotTitulo')) + '</h3><p><a href="#plArmar">' + esc(t('qfCambiar')) + '</a><button type="button" id="qfQuitar">' + esc(t('qfQuitar')) + '</button></p></div>' + c.html() : '';
      $('#messageLabel').textContent = t(c ? 'qfMas' : 'qfMsg');
      $('#messageOpt').hidden = !c;
      mensaje.placeholder = t(!c ? 'qfMsgPh' : c.tipo() === 'actual' ? 'qfPropiaPh' : 'qfMasPh');
      if (c) revisar(mensaje, true);
      pintarPago();
    };
    /* Con un plan de precio fijo y el pago abierto, pagar es la acción principal y enviar queda como alternativa */
    var paga = function () { var c = cot(); return !!c && directo && c.pagable(); };
    var pintarPago = function () {
      var si = paga(), b = boton('pagar');
      b.hidden = $('#qfPago').hidden = !si;
      if (!directo) return;
      boton('direct').className = si ? 'btn-texto' : 'btn';
      boton('direct').textContent = rotulo('direct');
      if (!si) return;
      b.textContent = rotulo('pagar');
      $('#qfPago').innerHTML = esc(t('qfPago')).replace('{a}', '<a class="enlace" href="condiciones/" data-legal>' + esc(t('qfPagoA')) + '</a>').replace('{b}', '<a class="enlace" href="condiciones/#retracto" data-legal>' + esc(t('qfPagoB')) + '</a>');
    };
    var rotulo = function (canal) {
      if (canal === 'pagar') return t('pagarWebpay', { x: cot().total() });
      return paga() ? t('qfSinPagar') : I.lang === 'en' ? I.textos.en.sendDirect : 'Enviar solicitud';
    };
    var avisar = function (texto, estado) { nota.textContent = texto; nota.className = 'estado' + (estado ? ' ' + estado : ''); };
    var texto = function () {
      var c = cot(), m = mensaje.value.trim();
      return [t('msgHola', { name: nombre.value.trim() }), c ? c.texto() : '', m ? (c ? t('msgNota') + ' ' : '') + m : ''].filter(Boolean).join('\n\n');
    };
    /* Todos los avisos a la vez y el foco en el primero */
    var valido = function (conCorreo) {
      var ok = [
        revisar(nombre, nombre.value.trim().length > 0),
        !conCorreo || revisar(correo, CORREO.test(correo.value.trim())),
        revisar(mensaje, !!cot() || mensaje.value.trim().length > 0),
        !conCorreo || revisar(acepto, acepto.checked)
      ].every(Boolean);
      if (!ok) $('[aria-invalid="true"]', form).focus();
      return ok;
    };
    var ocupado = function (si, canal) {
      boton('direct').disabled = boton('pagar').disabled = si;
      boton(canal).setAttribute('aria-busy', String(si));
      boton(canal).textContent = si ? t('enviando') : rotulo(canal);
    };

    var mostrarListo = function (r, pagar) {
      var c = r.cotizacion;
      listo.innerHTML = '<h3 class="h3">' + esc(t('okTitulo')) + '</h3>' +
        (c ? '<p>' + esc(t('okFolio')) + '</p><p class="co-folio">' + esc(c.folio) + '</p>' : '') +
        '<p>' + esc(t(r.confirmacion ? 'okCorreo' : 'okSinCorreo', { mail: correo.value.trim() })) + '</p>' +
        (c ? '<a class="btn" href="cotizacion/#' + esc(c.id) + '">' + esc(t(pagar ? 'okPagar' : 'okVer')) + '</a><p class="estado" id="qfAbriendo" role="status"></p>' : '') +
        '<button class="btn-texto" type="button" id="qfOtra">' + esc(t('okOtra')) + '</button>';
      form.hidden = true; listo.hidden = false;
      listo.focus({ preventScroll: true });
      $('#cotizar').scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
      if (pagar) {
        var aviso = $('#qfAbriendo');
        aviso.textContent = t('abriendoWebpay');
        I.webpay.llamar({ action: 'pagar', id: c.id }).then(I.webpay.abrir).catch(function () { aviso.className = 'estado mal'; aviso.textContent = t('errWebpay'); });
        I.track('pago_iniciado', { plan: cot() ? cot().nombre() : '' });
        return;
      }
      /* El pago se ofrece solo si el servidor confirma que está habilitado */
      if (c && c.pagable) I.webpay.disponible().then(function (si) { if (si) $('.btn', listo).textContent = t('okPagar'); });
    };
    var enviar = function (canal) {
      var c = cot(), trampa = web.value;
      web.value = ''; /* si la llenó el navegador y no un robot, el segundo intento pasa */
      ocupado(true, canal); avisar('');
      return fetch(envio.url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined,
        body: JSON.stringify({
          tipo: 'rapida', nombre: nombre.value.trim(), correo: correo.value.trim(), telefono: telefono.value.trim(), sitio_web: trampa,
          servicio: c ? c.nombre() : t('consulta'), seleccion: c ? c.datos() : undefined, resumen: texto(),
          idioma: I.lang, pagina: location.pathname, consentimiento: true, tiempo: Math.round(performance.now())
        })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok === true && typeof j.confirmacion === 'boolean' ? j : { ok: false, error: j.error }; });
      }, function () { return { ok: false }; }).then(function (r) {
        ocupado(false, canal);
        if (r.ok) { mostrarListo(r, canal === 'pagar' && !!r.cotizacion && r.cotizacion.pagable); guardado('impulse-mensaje', ''); mensaje.value = ''; acepto.checked = false; }
        else {
          avisar(t({ limite: 'errLimite', validacion: 'errDatos' }[r.error] || 'errGeneral'), 'mal');
          boton('email').hidden = $('#qfCopy').hidden = false;
        }
        I.track('cotizacion_solicitada', { canal: 'envio_directo', servicio: c ? c.nombre() : t('consulta'), verificada: r.ok });
      });
    };

    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-send]');
      if (b) ultimo = b.getAttribute('data-send');
      if (e.target.closest('#qfQuitar')) { I.cotizacion.quitar(); mensaje.focus({ preventScroll: true }); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var canal = (e.submitter && e.submitter.getAttribute('data-send')) || ultimo;
      if (canal === 'pagar' && !paga()) canal = 'direct'; /* Enter usa el primer botón, aunque esté oculto */
      if (!valido(canal === 'direct' || canal === 'pagar')) return;
      if (canal === 'direct' || canal === 'pagar') { enviar(canal); return; }
      if (canal === 'email') { location.href = I.mailUrl(t('mailAsunto', { name: nombre.value.trim() }), texto()); avisar(t('mailAbierto', { mail: I.correo })); }
      else { window.open(I.waUrl(texto()), '_blank', 'noopener,noreferrer'); avisar(t('waAbierto')); }
      I.track('cotizacion_solicitada', { canal: canal, servicio: cot() ? cot().nombre() : t('consulta'), verificada: false });
    });
    $('#qfCopy').addEventListener('click', function () { I.copy(texto()).then(function (ok) { avisar(t(ok ? 'copiada' : 'copyFail')); }); });
    listo.addEventListener('click', function (e) {
      if (!e.target.closest('#qfOtra')) return;
      listo.hidden = true; form.hidden = false; avisar(''); mensaje.focus();
    });
    /* Al volver atrás desde Webpay, el navegador puede mostrar la página tal como quedó */
    addEventListener('pageshow', function (e) { if (e.persisted && $('#qfAbriendo')) $('#qfAbriendo').textContent = ''; });
    /* Un campo con error se vuelve a revisar mientras se corrige */
    form.addEventListener('input', function (e) {
      var el = e.target;
      if (el === mensaje) guardado('impulse-mensaje', mensaje.value.trim());
      if (el.getAttribute('aria-invalid') === 'true') revisar(el, el === correo ? CORREO.test(el.value.trim()) : el === acepto ? el.checked : el.value.trim().length > 0);
    });
    /* El mensaje se guarda solo en esta pestaña, por si la página se recarga */
    if (!mensaje.value) mensaje.value = guardado('impulse-mensaje');
    pintar(); I.onLang(pintar);
    if (I.cotizacion) I.cotizacion.alCambiar(pintar);
  }

  /* ================= Reunión ================= */
  var ventana = $('#meetDialog'), mf = $('#meetForm'), cal = I.sitio.calendario || {};
  if (!mf) return;
  function opciones(grupo, lista, elegida) {
    return '<div class="opciones">' + lista.map(function (o, i) {
      return '<label><input type="radio" name="' + grupo + '" value="' + esc(L(o)) + '"' + (i === elegida ? ' checked' : '') + '><span>' + esc(L(o)) + '</span></label>';
    }).join('') + '</div>';
  }
  function abrirReunion() {
    mf.innerHTML = '<p>' + esc(t(cal.url ? 'meetIntroCal' : 'meetIntro')) + '</p>' +
      (cal.url ? '<p><a class="btn" href="' + esc(cal.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t('meetOpenCal')) + '</a></p>' : '') +
      '<fieldset class="field"><legend class="label">' + esc(t('meetMode')) + '</legend>' + opciones('modo', cal.modalidades.map(function (m) { return m.nombre; }), 0) + '</fieldset>' +
      '<fieldset class="field"><legend class="label">' + esc(t('meetWhen')) + '</legend>' + opciones('horario', cal.franjas, cal.franjas.length - 1) + '</fieldset>' +
      '<div class="field"><label for="mNombre">' + esc(t('meetName')) + '</label><input id="mNombre" name="nombre" autocomplete="name" aria-describedby="mNombreError" value="' + esc(form ? $('#name').value : '') + '"><p class="field-error" id="mNombreError" hidden>' + esc(t('meetNameErr')) + '</p></div>' +
      '<div class="field"><label for="mTema">' + esc(t('meetTopic')) + ' <small>' + esc(t('optional')) + '</small></label><textarea id="mTema" name="tema" rows="3" placeholder="' + esc(t('meetTopicPh')) + '"></textarea></div>' +
      '<div class="envio"><button class="btn" type="submit" data-canal="whatsapp">' + esc(t('sendWa')) + '</button><button class="btn-texto" type="submit" data-canal="correo">' + esc(t('sendMail')) + '</button></div>' +
      '<p class="estado" role="status"></p>';
    I.abrir(ventana);
    I.track('reunion_abierta');
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-meet]')) abrirReunion(); });
  mf.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#mNombre'), nom = n.value.trim(), tema = $('#mTema').value.trim();
    if (!revisar(n, nom.length > 0)) { n.focus(); return; }
    var texto = [t('meetHello', { name: nom }), t('meetMode') + ' ' + mf.modo.value + '.', t('meetWhen') + ': ' + mf.horario.value + '.', tema ? t('meetTopic') + ' ' + tema : ''].filter(Boolean).join('\n');
    var porCorreo = e.submitter && e.submitter.getAttribute('data-canal') === 'correo';
    if (porCorreo) location.href = I.mailUrl(t('meetSubject', { name: nom }), texto);
    else window.open(I.waUrl(texto), '_blank', 'noopener,noreferrer');
    $('.estado', mf).textContent = porCorreo ? t('mailAbierto', { mail: I.correo }) : t('waAbierto');
    I.track('reunion_solicitada', { canal: porCorreo ? 'correo' : 'whatsapp', verificada: false });
  });
})();
