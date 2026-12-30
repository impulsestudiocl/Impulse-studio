/* =====================================================================
   PRECIOS · cotizador interactivo (plan + extras + mantención)
   Datos en config/precios.js. Es la única fuente de la cotización: el
   formulario (#cotizar), WhatsApp y el correo la leen en vivo desde
   I.cotizacion, así que siempre piden lo mismo que se ve en el resumen.
   Nada se envía sin confirmación.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE || {};
  var P = I.precios;
  var app = document.getElementById('preciosApp');
  if (!app || !P) return;
  var esc = (I.util && I.util.esc) || function (s) { return String(s); };
  function L(v) { return I.L ? I.L(v) : (v && v.es) || v; }
  function en() { return I.lang === 'en'; }

  var T = {
    es: {
      choose: 'Elige tu plan', oneOff: 'Pago único', cuotas: 'o hasta {n} cuotas{si} de {x} con Webpay', cuotasSi: ' sin interés', cuotasSum: 'Con tarjeta de crédito puedes pagarlo en hasta {n} cuotas{si} de {x}. Las eliges dentro de Webpay.', payWp: 'Pagar 50% con Webpay', payWpSub: 'Débito o crédito', from: 'Total', recommended: 'Recomendado',
      pick: 'Elegir', picked: 'Elegido', pickSr: 'Elegir {plan}, {price}',
      allIn: 'Todo lo que incluye {plan}',
      extras: 'Suma extras', optional: 'Opcional', each: 'c/u', included: 'Incluido en tu plan',
      less: 'Quitar uno', more: 'Agregar uno', qty: 'Cantidad',
      care: 'Mantención mensual', noCare: 'Sin mantención', month: '/mes', scope: 'Qué incluye',
      careNone: 'Puedes sumarla más adelante, cuando tu web ya esté publicada.',
      summary: 'Tu cotización', totalOnce: 'Pago único total', plusMonth: 'Mantención',
      cta: 'Solicitar esta cotización', wa: 'Prefiero conversarlo por WhatsApp',
      terms: 'Condiciones', allTerms: 'Ver todas las condiciones', trust: 'Pagas la mitad para comenzar y la otra mitad cuando apruebas el resultado. Después de la entrega tienes 60 días de garantía técnica.', trustLink: 'Ver condiciones',
      hint: 'Con estos extras te conviene {plan}: ya incluye {list}.', hintBtn: 'Cambiar a {plan}',
      bar: '{plan} + {n} extras', barOne: '{plan} + 1 extra', see: 'Ver resumen',
      goalsQ: '¿No sabes qué elegir? Dinos qué quieres lograr', goalAdd: 'Agregar a mi cotización · +{price}',
      goalDone: 'Listo: ya está en tu cotización.', goalIncl: 'Tu plan ya incluye todo esto.', goalClose: 'Cerrar sugerencia',
      goalNeeds: 'Esto suma:',
      toast: 'Listo. Completa tu nombre y envía la solicitud.',
      msgPlan: 'Me interesa el plan {plan} ({price}).', msgExtras: 'Extras', msgCare: 'Mantención: {care} ({price}/mes).',
      msgTotalCare: ' + {care}/mes de mantención', needs: '{x} necesita también: {list}. Ya lo sumamos.', swapped: '{x} reemplaza a {old}: no se cobran los dos.',
      upgrade: 'por la mejora', saves: 'Ahorras {x}.', reset: 'Empezar de nuevo', resetOk: 'Cotización reiniciada.', moreExtras: 'Ver las {n} opciones',
      modeLabel: '¿Qué necesitas?', modeNew: 'Necesito una web', modeOwn: 'Ya tengo una web', ownTitle: '¿Qué quieres hacer con tu web?', ownHint: 'Elige uno o más servicios. No necesitas contratar un plan.', toQuote: 'Por cotizar',
      noPlan: 'Elige un plan para ver tu total.', noOwn: 'Elige un servicio para ver tu total.', goPlans: 'Elegir un plan', goOwn: 'Elegir un servicio', services: '{n} servicios', oneService: '1 servicio',
      msgOwn: 'Ya tengo una web y necesito:', msgAsk: '{x} (por cotizar)', edit: 'Cambiar', drop: 'Quitar',
      subtotal: 'Subtotal confirmado', estimated: 'Total estimado', fromX: 'Desde', estNote: 'Los valores «desde» son estimados: te confirmamos el precio final por escrito antes de empezar.', plusPend: '+ servicios pendientes de cotizar', totalWord: 'Total', pend: 'Lo que está por cotizar no viene sumado: te damos su precio antes de empezar.', fromPrice: 'desde {price}',
      needPlan: 'Primero elige un plan. Después podrás sumar esto.', needHint: 'Elige un plan arriba para poder sumar extras y mantención.', cmpBtn: 'Comparar planes', cmpTitle: 'Comparar planes', cmpClose: 'Cerrar', cmpYes: 'Incluido', cmpNo: 'No incluido', cmpExtra: 'Se puede sumar', cmpFeature: 'Qué incluye', cmpPick: 'Elegir {plan}',
      promoTitle: 'Lanzamiento: {plan} por {price}', promoText: 'para los primeros {n} clientes, con permiso para mostrar el trabajo en nuestro portafolio.', promoBtn: 'Usar precio de lanzamiento', promoOn: '✓ Precio aplicado', promoSent: '✓ Solicitud enviada',
      promoTag: '(lanzamiento)', promoNote: 'Precio de lanzamiento sujeto a cupo. Envía tu solicitud y te confirmamos si queda disponible.', waOpen: 'Termina de enviar tu mensaje en WhatsApp.',
      q_actual: 'Mejoremos tu web', q_landing: 'Cotiza tu Landing', q_negocio: 'Cotiza tu web de negocio', q_tienda: 'Cotiza tu tienda online'
    },
    en: {
      choose: 'Choose your plan', oneOff: 'One-off payment', cuotas: 'or up to {n}{si} instalments of {x} with Webpay', cuotasSi: ' interest-free', cuotasSum: 'With a credit card you can pay in up to {n}{si} instalments of {x}. You choose them inside Webpay.', payWp: 'Pay 50% with Webpay', payWpSub: 'Debit or credit', from: 'Total', recommended: 'Recommended',
      pick: 'Choose', picked: 'Selected', pickSr: 'Choose {plan}, {price}',
      allIn: 'Everything in {plan}',
      extras: 'Add extras', optional: 'Optional', each: 'each', included: 'Included in your plan',
      less: 'Remove one', more: 'Add one', qty: 'Quantity',
      care: 'Monthly maintenance', noCare: 'No maintenance', month: '/mo', scope: 'What it includes',
      careNone: 'You can add it later, once your website is live.',
      summary: 'Your quote', totalOnce: 'One-off total', plusMonth: 'Maintenance',
      cta: 'Request this quote', wa: 'I\'d rather talk on WhatsApp',
      terms: 'Terms', allTerms: 'See all the terms', trust: 'You pay half to start and the other half when you approve the result. After delivery you have a 60-day technical warranty.', trustLink: 'See the terms',
      hint: 'With these extras, {plan} is the better deal: it already includes {list}.', hintBtn: 'Switch to {plan}',
      bar: '{plan} + {n} extras', barOne: '{plan} + 1 extra', see: 'See summary',
      goalsQ: 'Not sure what to pick? Tell us what you want to achieve', goalAdd: 'Add to my quote · +{price}',
      goalDone: 'Done: it is already in your quote.', goalIncl: 'Your plan already includes all of this.', goalClose: 'Close suggestion',
      goalNeeds: 'This adds:',
      toast: 'Done. Add your name and send the request.',
      msgPlan: 'I am interested in the {plan} plan ({price}).', msgExtras: 'Extras', msgCare: 'Maintenance: {care} ({price}/month).',
      msgTotalCare: ' + {care}/month for maintenance', needs: '{x} also needs: {list}. We added it.', swapped: '{x} replaces {old}: you only pay for one.',
      upgrade: 'for the upgrade', saves: 'You save {x}.', reset: 'Start over', resetOk: 'Quote cleared.', moreExtras: 'See all {n} options',
      modeLabel: 'What do you need?', modeNew: 'I need a website', modeOwn: 'I already have one', ownTitle: 'What do you want to do with your website?', ownHint: 'Choose one or more services. You don\'t need to buy a plan.', toQuote: 'To be quoted',
      noPlan: 'Choose a plan to see your total.', noOwn: 'Choose a service to see your total.', goPlans: 'Choose a plan', goOwn: 'Choose a service', services: '{n} services', oneService: '1 service',
      msgOwn: 'I already have a website and I need:', msgAsk: '{x} (to be quoted)', edit: 'Change', drop: 'Remove',
      subtotal: 'Confirmed subtotal', estimated: 'Estimated total', fromX: 'From', estNote: '«From» prices are estimates: we confirm the final price in writing before starting.', plusPend: '+ services still to be quoted', totalWord: 'Total', pend: 'Anything still to be quoted is not in this sum: we give you its price before starting.', fromPrice: 'from {price}',
      needPlan: 'Choose a plan first. Then you can add this.', needHint: 'Choose a plan above to add extras and maintenance.', cmpBtn: 'Compare plans', cmpTitle: 'Compare plans', cmpClose: 'Close', cmpYes: 'Included', cmpNo: 'Not included', cmpExtra: 'Can be added', cmpFeature: 'What it includes', cmpPick: 'Choose {plan}',
      promoTitle: 'Launch offer: {plan} for {price}', promoText: 'for the first {n} clients, with permission to show the work in our portfolio.', promoBtn: 'Use launch price', promoOn: '✓ Price applied', promoSent: '✓ Request sent',
      promoTag: '(launch offer)', promoNote: 'Launch price subject to availability. Send your request and we will confirm whether it is still available.', waOpen: 'Finish sending your message on WhatsApp.',
      q_actual: 'Let\'s improve your website', q_landing: 'Quote your Landing', q_negocio: 'Quote your business site', q_tienda: 'Quote your online store'
    }
  };
  function t(k, vars) {
    var s = T[en() ? 'en' : 'es'][k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function money(n) { return en() ? 'CLP ' + n.toLocaleString('en-US') : '$' + n.toLocaleString('es-CL'); }
  /* Webpay Plus: modo y cuotas desde config/precios.js → pago.webpay */
  var WP = (P.pago && P.pago.webpay) || {};
  var wpTest = new URLSearchParams(location.search).get('webpay') === 'test';
  var wpValidation = new URLSearchParams(location.search).get('webpay') === 'validar';
  var wpLive = false, wpChecked = false;
  var wpAuto = WP.modo === 'servidor' && !wpTest && !wpValidation;
  /* Las cuotas se muestran solo si están habilitadas y se puede pagar con Webpay */
  function cuotasN() { var c = WP.cuotas || {}; var n = Math.floor(Number(c.maximo)); return c.activo && (wpLive || wpTest) && n > 1 ? Math.min(n, 48) : 0; }
  function cuotasTxt(k, total) { var n = cuotasN(); return n ? t(k, { n: n, si: WP.cuotas.sinInteres ? t('cuotasSi') : '', x: money(Math.ceil(Math.floor(total / 2) / n)) }) : ''; }

  /* ---------- estado ---------- */
  var plans = P.planes || [], extras = P.extras || [], cats = P.categorias || [], cares = P.mantenciones || [];
  var goals = P.objetivos || [];
  var rec = plans.filter(function (p) { return p.recomendado; })[0] || plans[0];
  /* mode: 'nueva' (plan + extras) o 'actual' (servicios para una web que ya existe).
     plan: '' hasta que la persona elige uno. */
  var state = { mode: 'nueva', plan: '', qty: {}, care: '', ask: false, sent: false, cat: (cats[0] || {}).id, goal: '', promo: false, all: {} };
  var promo = P.lanzamiento && P.lanzamiento.activo ? P.lanzamiento : null;
  /* La selección se guarda solo durante la visita (sin nombre, correo ni mensaje) */
  var KEY = 'impulse-cotizacion';
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ v: 4, mode: state.mode, plan: state.plan, qty: state.qty, care: state.care, promo: state.promo, ask: state.ask })); } catch (e) {}
  }
  function restore() {
    var d; try { d = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
    if (!d || typeof d !== 'object') return;
    /* Antes venía un plan marcado de fábrica: si no se tocó nada más, no cuenta como elección */
    var old = d.v !== 4 && d.plan === rec.id && !d.care && !Object.keys(d.qty || {}).some(function (k) { return d.qty[k] > 0; });
    state.plan = !old && plans.some(function (p) { return p.id === d.plan; }) ? d.plan : '';
    state.mode = d.mode === 'actual' ? 'actual' : 'nueva';
    state.ask = !!d.ask;
    if (care(d.care)) state.care = d.care;
    extras.forEach(function (x) {
      var q = Math.floor(Number((d.qty || {})[x.id]));
      if (q > 0) state.qty[x.id] = x.porUnidad ? Math.min(20, q) : 1;
    });
    if (state.mode === 'nueva' && !state.plan) { state.qty = {}; state.care = ''; }
    state.promo = !!(d.promo && promo && promo.plan === state.plan);
    extras.forEach(function (x) { if (x.mejora && has(x.id)) state.qty[x.mejora] = 0; });
    complete();
  }
  function reset() { state.plan = ''; state.qty = {}; state.care = ''; state.promo = state.ask = state.sent = false; }
  function N(o) { return o ? L(o.nombre) : ''; }

  /* Sin argumento: el plan elegido, o undefined si no hay. Para una web que ya existe nunca hay plan. */
  function plan(id) { if (state.mode === 'actual') return; id = id || state.plan; return plans.filter(function (p) { return p.id === id; })[0]; }
  /* ¿Este extra corresponde al recorrido actual? */
  function fits(x) { return state.mode === 'actual' ? !!x.webActual : x.webActual !== 'solo'; }
  /* Hay algo que cotizar: un plan, o al menos un servicio para la web actual */
  function ready() { return state.mode === 'actual' ? state.ask || charged().length > 0 : !!plan(); }
  function extra(id) { return extras.filter(function (x) { return x.id === id; })[0]; }
  function care(id) { return cares.filter(function (c) { return c.id === id; })[0]; }
  function included(xid, pid) { var p = plan(pid); return !!p && (p.incluyeExtras || []).indexOf(xid) > -1; }
  function has(id) { return state.qty[id] > 0; }
  /* Un requisito se cumple con el extra básico, con su versión mejorada o si el plan lo trae */
  function met(id) { return included(id) || has(id) || extras.some(function (x) { return x.mejora === id && has(x.id); }); }
  /* Agrega un extra junto con lo que necesita (carrito → catálogo y Webpay). Devuelve lo agregado de más. */
  function need(id) {
    var more = [];
    (extra(id).requiere || []).forEach(function (r) {
      if (met(r)) return;
      state.qty[r] = 1; more.push(r);
      more = more.concat(need(r));
    });
    return more;
  }
  /* Quita los extras que se quedaron sin lo que necesitan */
  function prune() {
    var again = extras.filter(function (x) { return has(x.id) && !included(x.id) && (x.requiere || []).some(function (r) { return !met(r); }); });
    again.forEach(function (x) { state.qty[x.id] = 0; });
    if (again.length) prune();
  }
  /* La versión básica y la mejorada no se cobran juntas. Devuelve la que se reemplazó. */
  function swap(id) {
    var old = extras.filter(function (x) { return has(x.id) && (x.id === extra(id).mejora || x.mejora === id); });
    old.forEach(function (x) { state.qty[x.id] = 0; });
    return old.filter(function (x) { return !included(x.id); })[0];
  }
  /* Al cambiar de plan, completa lo que el plan nuevo ya no trae */
  function complete() { extras.forEach(function (x) { if (state.qty[x.id] > 0 && !included(x.id)) need(x.id); }); }
  var wide = matchMedia('(min-width:901px)'), fold = { extras: false, care: false };
  function foldAttr(k) { return ' data-fold="' + k + '"' + (wide.matches || fold[k] ? ' open' : ''); }
  function charged(pid) {
    return extras.filter(function (x) { return fits(x) && state.qty[x.id] > 0 && !included(x.id, pid); });
  }
  /* Una mejora sobre algo que el plan ya trae cuesta solo la diferencia */
  function priceOf(x, pid) { return x.mejora && included(x.mejora, pid) ? x.precio - extra(x.mejora).precio : x.precio; }
  function planPrice(pid) { var p = plan(pid); if (!p) return 0; return state.promo && promo && promo.plan === p.id && p.id === state.plan ? promo.precio : p.precio; }
  function totalFor(pid) {
    return charged(pid).reduce(function (s, x) { return s + priceOf(x, pid) * state.qty[x.id]; }, planPrice(pid));
  }
  /* Costo de cambiarse a un plan: las páginas que ya trae no se vuelven a cobrar */
  function pagesSaved(pid) { return Math.min(state.qty.pagina || 0, Math.max(0, (plan(pid).paginasExtra || 0) - ((plan() || {}).paginasExtra || 0))); }
  function switchCost(pid) { return totalFor(pid) - pagesSaved(pid) * ((extra('pagina') || {}).precio || 0); }
  function goal(id) { return goals.filter(function (g) { return g.id === (id || state.goal); })[0]; }
  function suggested() { var g = goal(); return g ? g.extras : []; }
  /* extras del objetivo que todavía faltan (ni elegidos ni incluidos en el plan) */
  function missing() {
    return suggested().map(extra).filter(function (x) { return x && !included(x.id) && !(state.qty[x.id] > 0); });
  }
  function refreshRow(x) {
    var li = app.querySelector('.px-x[data-x="' + x.id + '"]');
    if (!li) return;
    var tmp = document.createElement('ul'); tmp.innerHTML = extraRow(x); li.replaceWith(tmp.firstChild);
  }
  function paintGoal() {
    var card = app.querySelector('.px-goal-card');
    if (!card) return;
    app.querySelectorAll('.px-goal').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-goal') === state.goal)); });
    var g = goal();
    card.hidden = !g;
    app.querySelectorAll('.px-x').forEach(function (li) { li.classList.toggle('is-sug', !!g && g.extras.indexOf(li.getAttribute('data-x')) > -1); });
    if (!g) return;
    card.querySelector('.px-goal-text').textContent = L(g.texto);
    var list = g.extras.map(extra).filter(Boolean);
    card.querySelector('.px-goal-items').innerHTML = '<b>' + esc(t('goalNeeds')) + '</b> ' + list.map(function (x) {
      var state2 = included(x.id) ? ' is-inc' : state.qty[x.id] > 0 ? ' is-on' : '';
      return '<span class="px-goal-chip' + state2 + '">' + esc(L(x.nombre)) + '</span>';
    }).join('');
    var miss = missing(), act = card.querySelector('.px-goal-act');
    if (miss.length) {
      var sum = miss.reduce(function (s, x) { return s + x.precio; }, 0);
      act.innerHTML = '<button class="btn btn-sm px-goal-add" type="button"><span>' + esc(t('goalAdd', { price: money(sum) })) + '</span></button>';
    } else {
      var allInc = list.every(function (x) { return included(x.id); });
      act.innerHTML = '<p class="px-goal-ok">' + esc(allInc ? t('goalIncl') : t('goalDone')) + '</p>';
    }
  }

  /* ---------- plantilla ---------- */
  function planCard(p) {
    var on = p.id === state.plan;
    return '<article class="px-plan tone-' + esc(p.tono || 'medio') + (on ? ' is-on' : '') + (p.recomendado ? ' is-rec' : '') + '" data-plan="' + esc(p.id) + '">' +
      '<input class="px-plan-radio" type="radio" name="pxPlan" id="pxPlan-' + esc(p.id) + '" value="' + esc(p.id) + '"' + (on ? ' checked' : '') + '>' +
      '<label class="px-plan-hit" for="pxPlan-' + esc(p.id) + '"><span class="sr-only">' + esc(t('pickSr', { plan: N(p), price: money(p.precio) })) + '</span></label>' +
      '<div class="px-plan-top"><h4 class="px-plan-name">' + esc(N(p)) + '</h4>' + (p.recomendado ? '<span class="px-badge">' + esc(t('recommended')) + '</span>' : '') + '</div>' +
      '<p class="px-plan-for">' + esc(L(p.para)) + '</p>' +
      '<p class="px-plan-price"><small>' + esc(t('from')) + '</small><strong>' + esc(money(p.precio)) + '</strong></p>' +
      (cuotasN() ? '<p class="px-plan-cuotas">' + esc(cuotasTxt('cuotas', p.precio)) + '</p>' : '') +
      '<ul class="px-plan-list">' + (p.destacados || []).map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul>' +
      '<span class="px-plan-pick" aria-hidden="true"><span class="px-radio-dot"></span><span class="px-pick-txt">' + esc(on ? t('picked') : t('pick')) + '</span></span>' +
      '</article>';
  }
  function bullets(list) { return '<ul>' + list.map(function (v) { return '<li>' + esc(L(v)) + '</li>'; }).join('') + '</ul>'; }
  /* Forma de pago y garantía, con enlace a las condiciones completas */
  function trust() { return '<p class="px-trust">' + esc(t('trust')) + ' <a href="condiciones/" data-legal>' + esc(t('trustLink')) + '</a></p>'; }
  function extraRow(x) {
    var inc = included(x.id), q = state.qty[x.id] || 0, on = q > 0 && !inc;
    var sug = suggested().indexOf(x.id) > -1 ? ' is-sug' : '';
    var pr = priceOf(x);
    var price = '<span class="px-x-price">' + (x.desde ? '<small>' + esc(t('fromX')) + '</small> ' : '') + esc(money(pr)) + (x.porUnidad ? ' <small>' + esc(t('each')) + '</small>' : pr < x.precio ? ' <small>' + esc(t('upgrade')) + '</small>' : '') + '</span>';
    var txt = '<span class="px-x-txt"><span class="px-x-name">' + esc(L(x.nombre)) + '</span>' +
      (x.simple ? '<small class="px-x-simple">' + esc(L(x.simple)) + '</small>' : '') + '</span>';
    if (inc) {
      return '<li class="px-x is-inc' + sug + '" data-x="' + esc(x.id) + '"><span class="px-x-main"><span class="px-box" aria-hidden="true"></span>' +
        txt + '<span class="px-x-inc">' + esc(t('included')) + '</span></span></li>';
    }
    return '<li class="px-x' + (on ? ' is-on' : '') + sug + '" data-x="' + esc(x.id) + '" data-p="' + pr + '"><div class="px-x-top">' +
      '<label class="px-x-main"><input class="px-check" type="checkbox" value="' + esc(x.id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="px-box" aria-hidden="true"></span>' + txt + price + '</label>' +
      (x.porUnidad ? '<div class="px-qty"' + (on ? '' : ' hidden') + ' role="group" aria-label="' + esc(t('qty') + ': ' + L(x.nombre)) + '">' +
        '<button type="button" data-q="-1" aria-label="' + esc(t('less')) + '"' + (q <= 1 ? ' disabled' : '') + '>−</button>' +
        '<output aria-live="polite">' + Math.max(q, 1) + '</output>' +
        '<button type="button" data-q="1" aria-label="' + esc(t('more')) + '"' + (q >= 20 ? ' disabled' : '') + '>+</button></div>' : '') + '</div>' +
      (x.alcance ? '<details class="px-x-more"><summary>' + esc(t('scope')) + '<span class="sr-only">: ' + esc(L(x.nombre)) + '</span></summary>' + bullets(x.alcance) + '</details>' : '') +
      '</li>';
  }
  function careOpt(c) {
    var id = c ? c.id : '', on = state.care === id;
    return '<label class="px-care-opt' + (on ? ' is-on' : '') + '"><input type="radio" name="pxCare" value="' + esc(id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="px-care-name">' + esc(c ? N(c) : t('noCare')) + '</span>' +
      (c ? '<span class="px-care-price">' + esc(money(c.precio)) + '<small>' + esc(t('month')) + '</small></span>' : '') + '</label>';
  }

  function modeBtn(id, label) {
    return '<label class="px-mode-opt"><input type="radio" name="pxMode" value="' + id + '"' + (state.mode === id ? ' checked' : '') + '><span>' + esc(t(label)) + '</span></label>';
  }
  function askRow() {
    var a = P.aCotizar;
    return a ? '<li class="px-x' + (state.ask ? ' is-on' : '') + '"><label class="px-x-main"><input class="px-check" type="checkbox" id="pxAsk"' + (state.ask ? ' checked' : '') + '>' +
      '<span class="px-box" aria-hidden="true"></span><span class="px-x-txt"><span class="px-x-name">' + esc(L(a.nombre)) + '</span><small class="px-x-simple">' + esc(L(a.simple)) + '</small></span>' +
      '<span class="px-x-price">' + esc(t('toQuote')) + '</span></label></li>' : '';
  }

  function render() {
    var own = state.mode === 'actual';
    app.innerHTML =
      '<fieldset class="px-mode"><legend class="sr-only">' + esc(t('modeLabel')) + '</legend>' + modeBtn('nueva', 'modeNew') + modeBtn('actual', 'modeOwn') + '</fieldset>' +
      (own ? '' : '<div class="px-block px-block-plans">' +
        '<div class="px-block-head"><h3>' + esc(t('choose')) + '</h3><span class="px-opt">' + esc(t('oneOff')) + '</span><button class="px-cmp-btn" type="button" id="pxCompare" aria-haspopup="dialog">' + esc(t('cmpBtn')) + '</button></div>' +
        (promo ? '<div class="px-promo"><p><b>' + esc(t('promoTitle', { plan: N(plan(promo.plan)), price: money(promo.precio) })) + '</b> ' + esc(t('promoText', { n: promo.cupos })) + '</p>' +
          '<button class="px-promo-btn" type="button" id="pxPromo" aria-pressed="false"></button></div>' : '') +
        '<div class="px-plans-wrap">' +
        '<div class="px-plans" role="radiogroup" aria-label="' + esc(t('choose')) + '">' + plans.map(planCard).join('') + '</div></div>' +
        '<details class="px-all"><summary></summary><ul class="px-all-list"></ul></details>' + trust() +
      '</div>') +
      '<div class="px-config">' +
        '<div class="px-left">' + (own ?
          '<div class="px-block"><div class="px-block-head"><h3 id="pxOwnTitle" tabindex="-1">' + esc(t('ownTitle')) + '</h3></div>' +
            '<p class="px-own">' + esc(t('ownHint')) + '</p>' +
            '<ul class="px-extras">' + extras.filter(fits).map(extraRow).join('') + askRow() + '</ul>' + trust() + '</div>'
          :
          '<p class="px-need" hidden>' + esc(t('needHint')) + '</p>' +
          '<details class="px-block px-fold"' + foldAttr('extras') + '>' +
            '<summary class="px-block-head"><h3>' + esc(t('extras')) + '</h3><span class="px-opt" data-sum="extras"></span></summary>' +
            (goals.length ? '<div class="px-goals">' +
              '<p class="px-goals-q">' + esc(t('goalsQ')) + '</p>' +
              '<div class="px-goal-list">' + goals.map(function (g) {
                return '<button class="px-goal" type="button" aria-pressed="' + (state.goal === g.id) + '" data-goal="' + esc(g.id) + '">' + esc(L(g.nombre)) + '</button>';
              }).join('') + '</div>' +
              '<div class="px-goal-card" hidden><button class="px-goal-x" type="button" aria-label="' + esc(t('goalClose')) + '">✕</button>' +
                '<p class="px-goal-text"></p><p class="px-goal-items"></p><div class="px-goal-act" aria-live="polite"></div></div>' +
            '</div>' : '') +
            '<div class="px-cats"' + (cats.length < 2 ? ' hidden' : '') + ' role="tablist" aria-label="' + esc(t('extras')) + '">' + cats.map(function (c, i) {
              var on = c.id === state.cat;
              return '<button class="px-cat" type="button" role="tab" id="pxCat-' + esc(c.id) + '" aria-controls="pxPanel-' + esc(c.id) + '" aria-selected="' + on + '"' + (on ? '' : ' tabindex="-1"') + ' data-cat="' + esc(c.id) + '">' +
                esc(L(c.nombre)) + '<span class="px-count" hidden></span></button>';
            }).join('') + '</div>' +
            cats.map(function (c) {
              var fresh = extras.filter(function (x) { return x.categoria === c.id && fits(x); });
              return '<div class="px-panel" role="tabpanel" id="pxPanel-' + esc(c.id) + '" aria-labelledby="pxCat-' + esc(c.id) + '"' + (c.id === state.cat ? '' : ' hidden') + '>' +
                '<ul class="px-extras' + (fresh.length > 5 && !state.all[c.id] ? ' is-short' : '') + '">' + fresh.map(extraRow).join('') + '</ul>' +
                (fresh.length > 5 && !state.all[c.id] ? '<button class="px-more" type="button" data-more="' + esc(c.id) + '">' + esc(t('moreExtras', { n: fresh.length })) + '</button>' : '') + '</div>';
            }).join('') +
          '</details>' +
          '<details class="px-block px-fold"' + foldAttr('care') + '>' +
            '<summary class="px-block-head"><h3>' + esc(t('care')) + '</h3><span class="px-opt" data-sum="care"></span></summary>' +
            '<div class="px-care" role="radiogroup" aria-label="' + esc(t('care')) + '">' + careOpt(null) + cares.map(careOpt).join('') + '</div>' +
            '<div class="px-care-inc" aria-live="polite"></div>' +
          '</details>') +
        '</div>' +
        '<section class="px-sum" id="pxSum" aria-labelledby="pxSumTitle">' +
          '<h3 class="px-sum-title" id="pxSumTitle" tabindex="-1">' + esc(t('summary')) + '</h3>' +
          '<p class="px-none" hidden></p>' +
          '<ul class="px-lines"></ul>' +
          '<div class="px-total"><span></span><strong id="pxTotal"></strong></div>' +
          '<p class="px-pend" hidden>' + esc(t('pend')) + '</p>' +
          '<div class="px-monthly" hidden><span></span><strong></strong></div>' +
          '<p class="px-promo-note" hidden>' + esc(t('promoNote')) + '</p>' +
          '<p class="px-cuotas" hidden></p>' +
          '<p class="px-ext" hidden></p>' +
          '<div class="px-hint" hidden><p></p><button type="button" class="px-hint-btn"></button></div>' +
          '<button class="btn px-cta" type="button" id="pxCta"><span></span></button>' +
          (!own && (wpTest || wpAuto) ? '<button type="button" id="pxWebpay" hidden class="px-webpay"><span>' + esc(t('payWp')) + (wpTest ? wpText(' (prueba)',' (test)') : '') + '</span><small>' + esc(t('payWpSub')) + (cuotasN() ? ' · ' + esc(wpText('hasta ' + cuotasN() + ' cuotas','up to ' + cuotasN() + ' instalments')) : '') + '</small></button>' : '') +
          '<a class="px-wa" id="pxWa" href="#" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="precios">' + esc(t('wa')) + '</a>' +
          '<details class="px-terms"><summary>' + esc(t('terms')) + '</summary><ul>' + (P.condiciones || []).filter(function (c) { return !own || !c.soloPlan; }).map(function (c) { return '<li>' + esc(L(c)) + '</li>'; }).join('') + '</ul><a href="condiciones/" data-legal>' + esc(t('allTerms')) + '</a></details>' +
          '<button class="px-reset" type="button" id="pxReset">' + esc(t('reset')) + '</button>' +
        '</section>' +
      '</div>';
    paintBar();
    update();
    paintFooterPlans();
  }

  /* Lista de planes del pie de página (mismos datos que el cotizador) */
  function paintFooterPlans() {
    var ul = document.getElementById('ftPlanes');
    if (!ul) return;
    ul.innerHTML = plans.map(function (p) {
      return '<li><a href="#precios" data-plan-link="' + esc(p.id) + '"><span>' + esc(N(p)) + '</span><small>' + esc(t('from') + ' ' + money(p.precio)) + '</small></a></li>';
    }).join('');
  }
  /* Un clic en un plan del pie lo deja elegido en el cotizador */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-plan-link]');
    if (!a) return;
    setMode('nueva');
    state.plan = a.getAttribute('data-plan-link');
    if (promo && state.plan !== promo.plan) state.promo = false;
    touched(); complete(); prune(); update();
  });

  /* ---------- actualización sin perder el foco ---------- */
  /* La persona cambió algo: deja de ser la cotización enviada */
  function touched() { state.sent = false; }
  /* Lo que se muestra como total en el resumen, el formulario, la barra, WhatsApp y el correo.
       solo precios fijos            Pago único total        $X
       alguno «desde»                Total estimado          desde $X
       fijos + algo por cotizar      Subtotal confirmado     $X        + servicios pendientes de cotizar
       «desde» + algo por cotizar    Total estimado          desde $X  + servicios pendientes de cotizar
       solo algo por cotizar         Total                   Por cotizar */
  function sumUp() {
    var total = totalFor(state.plan), pend = state.mode === 'actual' && state.ask, est = hasDesde();
    var value = !total ? t('toQuote') : est ? t('fromPrice', { price: money(total) }) : money(total);
    return { pend: pend, est: est, more: pend && total ? t('plusPend') : '', value: value, label: !total ? t('totalWord') : est ? t('estimated') : pend ? t('subtotal') : t('totalOnce') };
  }
  /* Algún extra con precio «desde» en la cotización */
  function hasDesde() { return charged(state.plan).some(function (x) { return x.desde; }); }
  function noteFor(sum) { return [sum.more ? t('pend') : '', sum.est ? t('estNote') : ''].filter(Boolean).join(' '); }
  /* El total con su «+ servicios pendientes de cotizar» debajo, si corresponde */
  function sumHTML(sum) { return esc(sum.value) + (sum.more ? ' <small>' + esc(sum.more) + '</small>' : ''); }
  function needPlan() { return state.mode === 'nueva' && !plan(); }
  function update() {
    var p = plan(), own = state.mode === 'actual', ok = ready();
    if (!own) paintPlans(p);
    var ask = app.querySelector('#pxAsk');
    if (ask && ask.checked !== state.ask) { ask.checked = state.ask; ask.closest('.px-x').classList.toggle('is-on', state.ask); }

    /* extras: filas que cambian de «incluido» a «elegible» al cambiar de plan */
    extras.forEach(function (x) {
      var li = app.querySelector('.px-x[data-x="' + x.id + '"]');
      if (!li) return;
      var inc = included(x.id), on = !inc && state.qty[x.id] > 0;
      if (inc !== li.classList.contains('is-inc') || on !== li.classList.contains('is-on') || (!inc && Number(li.getAttribute('data-p')) !== priceOf(x))) {
        var tmp = document.createElement('ul'); tmp.innerHTML = extraRow(x); li.replaceWith(tmp.firstChild);
      }
    });
    var list = charged(state.plan), cr = activeCare(), total = totalFor(state.plan);
    if (!own) {
      cats.forEach(function (c) {
        var n = list.filter(function (x) { return x.categoria === c.id; }).length;
        var b = app.querySelector('#pxCat-' + c.id + ' .px-count');
        if (b) { b.hidden = !n; b.textContent = n; }
      });
      paintGoal();
      app.querySelectorAll('.px-care-opt').forEach(function (o) { var i = o.querySelector('input'); i.checked = i.value === state.care; o.classList.toggle('is-on', i.checked); });
      app.querySelector('.px-care-inc').innerHTML = cr ? bullets(cr.incluye) + '<p>' + esc(L(P.mantencionNota)) + '</p>' : '<p>' + esc(t('careNone')) + '</p>';
      app.querySelector('[data-sum="extras"]').textContent = list.length ? list.length + (list.length === 1 ? ' extra · ' : ' extras · ') + money(total - planPrice()) : t('optional');
      app.querySelector('[data-sum="care"]').textContent = cr ? money(cr.precio) + t('month') : t('optional');
    }

    /* resumen */
    app.querySelector('#pxReset').hidden = !ok && !list.length && !cr;
    var none = app.querySelector('.px-none');
    none.hidden = ok; none.textContent = t(own ? 'noOwn' : 'noPlan');
    app.querySelector('.px-lines').innerHTML = linesHTML();
    var sum = sumUp();
    app.querySelector('.px-total').hidden = !ok;
    app.querySelector('.px-total span').textContent = sum.label;
    app.querySelector('#pxTotal').innerHTML = sumHTML(sum);
    var pe = app.querySelector('.px-pend'), nt = noteFor(sum); pe.hidden = !ok || !nt; pe.textContent = nt;
    var nh = app.querySelector('.px-need'); if (nh) nh.hidden = !needPlan();
    var cq = app.querySelector('.px-cuotas');
    var wb = app.querySelector('#pxWebpay');
    if (wb) wb.hidden = !(wpTest || wpLive) || !ok || !total || hasDesde();
    if (wb && wpAuto && ok && total && !wpChecked) {
      wpChecked = true;
      wpCall({action:'availability'}).then(function (res) {
        if (res.sales === true) { wpLive = true; update(); }
      }).catch(function () { wpChecked = false; });
    }
    if (cq) { var ctx = !own && ok && total ? cuotasTxt('cuotasSum', total) : ''; cq.hidden = !ctx; cq.textContent = ctx; }
    app.querySelector('#pxCta span').textContent = t(ok ? 'cta' : own ? 'goOwn' : 'goPlans');
    var m = app.querySelector('.px-monthly');
    m.hidden = !cr || !ok;
    if (cr) { m.querySelector('span').textContent = t('plusMonth') + ' ' + N(cr); m.querySelector('strong').textContent = money(cr.precio) + t('month'); }
    var ext = outside(), ex = app.querySelector('.px-ext');
    ex.hidden = !ext.length; ex.textContent = ext.join(' ');
    app.querySelector('.px-promo-note').hidden = !promoOn();
    paintHint(p, list, total);

    /* WhatsApp con el resumen */
    var saludo = I.sitio && I.sitio.whatsapp ? L(I.sitio.whatsapp.saludo) : '';
    var wa = app.querySelector('#pxWa');
    if (I.waUrl) wa.href = I.waUrl([saludo, message()].filter(Boolean).join('\n\n'));
    var bw = bar.querySelector('a'); if (bw && wa) bw.href = wa.href;
    save();
    paintBar();
    paintTitle();
    listeners.forEach(function (fn) { fn(); });
  }

  function paintPlans(p) {
    app.querySelectorAll('.px-plan').forEach(function (card) {
      var on = card.getAttribute('data-plan') === state.plan;
      card.classList.toggle('is-on', on);
      card.querySelector('.px-plan-radio').checked = on;
      card.querySelector('.px-pick-txt').textContent = on ? t('picked') : t('pick');
      var id = card.getAttribute('data-plan'), price = money(planPrice(id));
      card.querySelector('.px-plan-price strong').textContent = price;
      card.querySelector('.px-plan-hit span').textContent = t('pickSr', { plan: N(plans.filter(function (q) { return q.id === id; })[0]), price: price });
    });
    var pb = app.querySelector('#pxPromo');
    if (pb) { pb.setAttribute('aria-pressed', String(state.promo)); pb.textContent = t(!state.promo ? 'promoBtn' : state.sent ? 'promoSent' : 'promoOn'); }
    var all = app.querySelector('.px-all');
    all.hidden = !p;
    if (!p) return;
    all.querySelector('summary').innerHTML = esc(t('allIn', { plan: N(p) })).replace(esc(N(p)), '<b>' + esc(N(p)) + '</b>');
    all.querySelector('.px-all-list').innerHTML = (p.incluye || []).map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('');
  }

  /* Sugerencia: un plan superior sale igual o más barato con estos extras */
  function paintHint(p, list, total) {
    var hint = app.querySelector('.px-hint'), better = null;
    if (p) plans.forEach(function (q) {
      if (q.precio <= p.precio || better) return;
      if (switchCost(q.id) <= total) better = q;
    });
    hint.hidden = !better;
    if (!better) return;
    var names = list.filter(function (x) { return included(x.id, better.id) || (x.id === 'pagina' && pagesSaved(better.id)); }).map(function (x) {
      var s = L(x.nombre); return s.charAt(0).toLowerCase() + s.slice(1);
    }).slice(0, 3);
    var shown = names.join(', ');
    try { shown = new Intl.ListFormat(en() ? 'en' : 'es', { type: 'conjunction' }).format(names); } catch (err) {}
    var saved = total - switchCost(better.id);
    hint.querySelector('p').textContent = t('hint', { plan: N(better), list: shown || '…' }) + (saved > 0 ? ' ' + t('saves', { x: money(saved) }) : '');
    var hb = hint.querySelector('.px-hint-btn');
    hb.textContent = t('hintBtn', { plan: N(better) });
    hb.setAttribute('data-plan', better.id);
  }

  /* ---------- la cotización, en un solo lugar ---------- */
  function activeCare() { return state.mode === 'actual' ? undefined : care(state.care); }
  function promoOn() { return !!(state.promo && promo && plan() && promo.plan === plan().id); }
  function outside() { return charged(state.plan).filter(function (x) { return x.costoExterno; }).map(function (x) { return L(x.costoExterno); }); }
  function linesHTML() {
    var p = plan();
    return (p ? '<li class="px-line-plan"><span>' + esc(N(p)) + (promoOn() ? ' <small>' + esc(t('promoTag')) + '</small>' : '') + '</span><span>' + esc(money(planPrice())) + '</span></li>' : '') +
      charged(state.plan).map(function (x) {
        var q = state.qty[x.id];
        return '<li><span>' + esc(L(x.nombre)) + (q > 1 ? ' <small>× ' + q + '</small>' : '') + '</span><span>' + (x.desde ? '<small>' + esc(t('fromX')) + '</small> ' : '') + esc(money(priceOf(x) * q)) + '</span></li>';
      }).join('') +
      (state.mode === 'actual' && state.ask ? '<li><span>' + esc(L(P.aCotizar.nombre)) + '</span><span>' + esc(t('toQuote')) + '</span></li>' : '');
  }
  function message() {
    if (!ready()) return '';
    var p = plan(), cr = activeCare(), list = charged(state.plan), sum = sumUp(), lines = [];
    var names = list.map(function (x) {
      var q = state.qty[x.id];
      return L(x.nombre) + (q > 1 ? ' ×' + q : '') + ' (' + (x.desde ? t('fromX').toLowerCase() + ' ' : '') + money(priceOf(x) * q) + ')';
    });
    if (p) {
      lines.push(t('msgPlan', { plan: N(p) + (promoOn() ? ' ' + t('promoTag') : ''), price: money(planPrice()) }));
      if (promoOn()) lines.push(t('promoNote'));
      if (names.length) lines.push(t('msgExtras') + ': ' + names.join(', ') + '.');
    } else {
      if (state.ask) names.push(t('msgAsk', { x: L(P.aCotizar.nombre) }));
      lines.push(t('msgOwn') + ' ' + names.join(', ') + '.');
    }
    if (cr) lines.push(t('msgCare', { care: N(cr), price: money(cr.precio) }));
    lines.push(sum.label + ': ' + sum.value + (sum.more ? ' ' + sum.more : '') + (cr ? t('msgTotalCare', { care: money(cr.precio) }) : '') + '.');
    return lines.concat(noteFor(sum), outside()).filter(Boolean).join('\n');
  }
  var listeners = [];
  I.cotizacion = {
    /* Texto listo para enviar; '' si no hay nada elegido */
    texto: message,
    activa: function () { return !!message(); },
    tipo: function () { return state.mode; },
    nombre: function () { return state.mode === 'actual' ? t('modeOwn') : N(plan()); },
    /* La selección en datos. El servidor vuelve a calcular el total con su propia lista de precios. */
    datos: function () {
      if (!ready()) return;
      var sel = {}, cr = activeCare();
      charged(state.plan).forEach(function (x) { sel[x.id] = state.qty[x.id]; });
      return { modo: state.mode, plan: state.mode === 'nueva' ? state.plan : '', extras: sel, mantencion: cr ? cr.id : '',
        porCotizar: state.mode === 'actual' && state.ask, total: totalFor(state.plan), mensual: cr ? cr.precio : 0 };
    },
    html: function () {
      if (!message()) return '';
      var sum = sumUp(), cr = activeCare(), ext = outside();
      var body = '<ul class="px-lines">' + linesHTML() + '</ul>' +
        '<div class="px-total"><span>' + esc(sum.label) + '</span><strong>' + sumHTML(sum) + '</strong></div>' +
        (noteFor(sum) ? '<p class="px-pend">' + esc(noteFor(sum)) + '</p>' : '') +
        (cr ? '<div class="px-monthly"><span>' + esc(t('plusMonth') + ' ' + N(cr)) + '</span><strong>' + esc(money(cr.precio) + t('month')) + '</strong></div>' : '') +
        (ext.length ? '<p class="px-ext">' + esc(ext.join(' ')) + '</p>' : '') +
        (promoOn() ? '<p class="px-promo-note">' + esc(t('promoNote')) + '</p>' : '');
      return '<div class="qq-head"><h3>' + esc(t('summary')) + '</h3><span><a href="#precios" data-qq-edit>' + esc(t('edit')) + '</a><button type="button" data-qq-drop>' + esc(t('drop')) + '</button></span></div>' + body;
    },
    quitar: function () { reset(); update(); },
    enviada: function () { state.sent = true; update(); },
    alCambiar: function (fn) { listeners.push(fn); fn(); }
  };

  /* ---------- barra inferior en móvil ---------- */
  var bar = document.createElement('div');
  bar.className = 'px-bar';
  bar.setAttribute('inert', '');
  bar.innerHTML = '<div class="px-bar-txt"><small></small><strong></strong></div><button class="btn btn-sm" type="button"></button><a class="px-bar-wa" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="barra_precios"></a>';
  var waIcon = document.querySelector('#waFloat svg');
  if (waIcon) bar.querySelector('a').appendChild(waIcon.cloneNode(true));
  document.body.appendChild(bar);
  bar.querySelector('a').addEventListener('click', function () { if (I.toast) I.toast(t('waOpen')); });
  bar.querySelector('button').addEventListener('click', function () {
    var title = document.getElementById('pxSumTitle');
    if (title) {
      title.focus({ preventScroll: true });
      title.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    }
  });
  function paintBar() {
    var p = plan(), n = charged(state.plan).length;
    if (!p) n += state.ask ? 1 : 0;
    bar.querySelector('small').textContent = !p ? (n === 1 ? t('oneService') : t('services', { n: n })) : n ? t(n === 1 ? 'barOne' : 'bar', { plan: N(p), n: n }) : N(p);
    var bs = sumUp(); bar.querySelector('strong').textContent = bs.value + (bs.more ? ' +' : '');
    syncBar();
    bar.querySelector('button').textContent = t('see');
    bar.querySelector('a').setAttribute('aria-label', t('wa'));
  }
  var appIn = false, sumIn = false;
  /* Solo aparece cuando hay algo elegido */
  function syncBar() {
    var show = appIn && !sumIn && ready();
    bar.classList.toggle('show', show);
    if (show) bar.removeAttribute('inert'); else bar.setAttribute('inert', '');
    document.body.classList.toggle('px-bar-on', show);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { appIn = e[0].isIntersecting; syncBar(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(app);
    var sumObserver = new IntersectionObserver(function (e) {
      sumIn = e[0].isIntersecting;
      syncBar();
    }, { rootMargin: '-64px 0px -80px' });
    var watchSum = function () {
      var s = document.getElementById('pxSum');
      sumObserver.disconnect();
      if (s) sumObserver.observe(s);
    };
    var renderOrig = render;
    render = function () { renderOrig(); watchSum(); };
  }

  /* ---------- eventos ---------- */
  /* Extras y mantención: plegados en celular, siempre abiertos en computador */
  app.addEventListener('toggle', function (e) {
    var k = e.target.getAttribute('data-fold');
    if (k && !wide.matches) fold[k] = e.target.open;
  }, true);
  wide.addEventListener('change', function () {
    app.querySelectorAll('[data-fold]').forEach(function (d) { d.open = wide.matches || fold[d.getAttribute('data-fold')]; });
  });
  function setMode(m) {
    if (state.mode === m) return;
    state.mode = m; state.goal = ''; touched(); render();
  }
  app.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'pxMode') {
      setMode(el.value);
      app.querySelector('[name="pxMode"]:checked').focus({ preventScroll: true });
      if (I.track) I.track('servicio_consultado', { ubicacion: 'precios', recorrido: el.value });
      return;
    }
    touched();
    if (el.id === 'pxAsk') { state.ask = el.checked; el.closest('.px-x').classList.toggle('is-on', el.checked); update(); return; }
    if (el.name === 'pxPlan') { state.plan = el.value; if (promo && el.value !== promo.plan) state.promo = false; complete(); prune(); update(); if (I.track) I.track('servicio_consultado', { ubicacion: 'precios', plan: el.value }); return; }
    if (needPlan()) {
      if (el.classList.contains('px-check')) el.checked = false;
      update(); if (I.toast) I.toast(t('needPlan'));
      var nh = app.querySelector('.px-need'); nh.classList.remove('is-ping'); void nh.offsetWidth; nh.classList.add('is-ping');
      return;
    }
    if (el.name === 'pxCare') { state.care = el.value; update(); return; }
    if (el.classList.contains('px-check')) {
      var id = el.value, li = el.closest('.px-x');
      state.qty[id] = el.checked ? Math.max(1, state.qty[id] || 0) : 0;
      li.classList.toggle('is-on', el.checked);
      if (el.checked) {
        var old = swap(id), more = need(id);
        prune();
        if (old && I.toast) I.toast(t('swapped', { x: L(extra(id).nombre), old: L(old.nombre) }));
        else if (more.length && I.toast) I.toast(t('needs', { x: L(extra(id).nombre), list: more.map(function (m) { return L(extra(m).nombre); }).join(', ') }));
      } else prune();
      var qb = li.querySelector('.px-qty');
      if (qb) { qb.hidden = !el.checked; syncQty(li, id); }
      update();
    }
  });
  function syncQty(li, id) {
    var q = state.qty[id] || 0, qb = li.querySelector('.px-qty');
    if (!qb) return;
    qb.querySelector('output').textContent = Math.max(q, 1);
    qb.querySelector('[data-q="-1"]').disabled = q <= 1;
    qb.querySelector('[data-q="1"]').disabled = q >= 20;
  }
  app.addEventListener('click', function (e) {
    var qBtn = e.target.closest('[data-q]');
    if (qBtn) {
      var li = qBtn.closest('.px-x'), id = li.getAttribute('data-x');
      touched();
      state.qty[id] = Math.min(20, Math.max(1, (state.qty[id] || 1) + Number(qBtn.getAttribute('data-q'))));
      syncQty(li, id); update(); return;
    }
    if (wide.matches && e.target.closest('.px-fold>summary')) { e.preventDefault(); return; }
    var cat = e.target.closest('.px-cat');
    if (cat) { selectCat(cat.getAttribute('data-cat')); return; }
    /* objetivos: «¿Qué quieres lograr?» */
    var gb = e.target.closest('.px-goal');
    if (gb) {
      var gid = gb.getAttribute('data-goal');
      state.goal = state.goal === gid ? '' : gid;
      var g = goal();
      if (g) { var first = extra(g.extras[0]); if (first) selectCat(first.categoria); }
      paintGoal();
      if (g && I.track) I.track('servicio_consultado', { ubicacion: 'precios_objetivo', objetivo: gid });
      return;
    }
    if (e.target.closest('.px-goal-x')) {
      state.goal = ''; paintGoal();
      var back = app.querySelector('.px-goal'); if (back) back.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('.px-goal-add')) {
      touched();
      if (needPlan()) { if (I.toast) I.toast(t('needPlan')); return; }
      missing().forEach(function (x) { state.qty[x.id] = 1; refreshRow(x); });
      update();
      var ok = app.querySelector('.px-goal-ok'); if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: true }); }
      return;
    }
    var hb = e.target.closest('.px-hint-btn');
    if (hb) {
      var to = hb.getAttribute('data-plan');
      if (state.qty.pagina) { state.qty.pagina -= pagesSaved(to); refreshRow(extra('pagina')); }
      touched(); state.plan = to; state.promo = false; complete(); update();
      var card = app.querySelector('.px-plan[data-plan="' + state.plan + '"] .px-plan-radio');
      if (card) card.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#pxWebpay')) {
      if (!(wpTest || wpLive) || !ready() || hasDesde() || state.mode === 'actual') return;
      var qty = {};
      charged(state.plan).forEach(function (x) { qty[x.id] = state.qty[x.id]; });
      webpay({plan:state.plan, extras:qty, clp:totalFor(state.plan)},N(plan()));
      return;
    }
    var mb = e.target.closest('[data-more]');
    if (mb) {
      var list = mb.previousElementSibling, next = list.children[4];
      state.all[mb.getAttribute('data-more')] = true;
      list.classList.remove('is-short'); mb.remove();
      var first4 = next && next.querySelector('input'); if (first4) first4.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#pxPromo')) {
      state.promo = !state.promo; touched();
      if (state.promo) { state.plan = promo.plan; complete(); if (I.toast) I.toast(t('promoNote')); }
      update(); return;
    }
    if (e.target.closest('#pxReset')) {
      reset(); update();
      var r0 = app.querySelector('[name="pxMode"]:checked'); if (r0) r0.focus({ preventScroll: true });
      if (I.toast) I.toast(t('resetOk'));
      return;
    }
    if (e.target.closest('#pxCta')) {
      if (ready()) { requestQuote(); return; }
      var go = app.querySelector(state.mode === 'actual' ? '#pxOwnTitle' : '[name="pxPlan"]');
      app.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
      go.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#pxCompare')) { I.despues(openCompare); return; }
    if (e.target.closest('#pxWa') && I.toast) I.toast(t('waOpen'));
    if (e.target.closest('#pxWa') && I.track) I.track('cta_click', { ubicacion: 'precios_whatsapp', plan: state.plan, total: totalFor(state.plan) });
  });
  app.addEventListener('keydown', function (e) {
    var cat = e.target.closest('.px-cat');
    if (!cat) return;
    var ids = cats.map(function (c) { return c.id; }), i = ids.indexOf(state.cat), to = null;
    if (e.key === 'ArrowRight') to = i + 1; else if (e.key === 'ArrowLeft') to = i - 1;
    else if (e.key === 'Home') to = 0; else if (e.key === 'End') to = ids.length - 1;
    if (to === null) return;
    e.preventDefault();
    selectCat(ids[(to + ids.length) % ids.length]);
    app.querySelector('#pxCat-' + state.cat).focus();
  });
  function selectCat(id) {
    state.cat = id;
    app.querySelectorAll('.px-cat').forEach(function (b) {
      var on = b.getAttribute('data-cat') === id;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
    });
    app.querySelectorAll('.px-panel').forEach(function (u) { u.hidden = u.id !== 'pxPanel-' + id; });
  }

  /* ---------- comparar planes (mismos datos que el cotizador) ---------- */
  var cmpDlg;
  function cmpCell(row, p) {
    var v = row[p.id];
    if (v && v.extra) v = included(v.extra, p.id) ? true : v;
    if (v === true) return '<span class="px-yes">' + esc(t('cmpYes')) + '</span>';
    if (!v) return '<span class="px-no">' + esc(t('cmpNo')) + '</span>';
    if (v.extra) return '<span class="px-add">' + esc(t('cmpExtra')) + '</span>';
    return esc(L(v));
  }
  function openCompare() {
    if (!cmpDlg) {
      cmpDlg = document.createElement('dialog'); cmpDlg.className = 'px-cmp'; cmpDlg.setAttribute('aria-labelledby', 'pxCmpTitle');
      document.body.appendChild(cmpDlg);
      cmpDlg.addEventListener('click', function (e) {
        var b = e.target.closest('[data-cmp-plan]');
        if (b) { var r = app.querySelector('#pxPlan-' + b.getAttribute('data-cmp-plan')); cmpDlg.close(); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); r.focus({ preventScroll: true }); return; }
        if (e.target === cmpDlg || e.target.closest('[data-cmp-close]')) I.despues(function () { cmpDlg.close(); });
      });
    }
    cmpDlg.innerHTML = '<div class="px-cmp-in"><div class="px-cmp-head"><h3 id="pxCmpTitle">' + esc(t('cmpTitle')) + '</h3><button type="button" data-cmp-close>' + esc(t('cmpClose')) + '</button></div>' +
      '<table role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col"><span class="sr-only">' + esc(t('cmpFeature')) + '</span></th>' + plans.map(function (p) {
        return '<th role="columnheader" scope="col"><b>' + esc(N(p)) + '</b><span>' + esc(money(planPrice(p.id))) + '</span></th>'; }).join('') + '</tr></thead><tbody role="rowgroup">' +
      (P.comparacion || []).map(function (row) {
        return '<tr role="row"><th role="rowheader" scope="row">' + esc(L(row.nombre)) + '</th>' + plans.map(function (p) { return '<td role="cell">' + cmpCell(row, p) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody><tfoot role="rowgroup"><tr role="row"><td role="cell"></td>' + plans.map(function (p) { return '<td role="cell"><button class="btn btn-sm" type="button" data-cmp-plan="' + esc(p.id) + '" aria-label="' + esc(t('cmpPick', { plan: N(p) })) + '"><span>' + esc(t('pick')) + '</span></button></td>'; }).join('') + '</tr></tfoot></table></div>';
    cmpDlg.showModal();
  }

  /* Título del formulario: siempre el de la cotización vigente */
  var shownTitle = '', quoteH = document.getElementById('quoteTitle');
  function paintTitle(force) {
    var key = !ready() ? '' : plan() ? state.plan : 'actual';
    if (!quoteH || (!force && key === shownTitle)) return;
    shownTitle = key;
    quoteH.textContent = key ? t('q_' + key) : en() ? I.textos.en.quoteTitle : '¿Tienes un proyecto diferente?';
  }

  /* Lleva al formulario. La cotización se muestra ahí sola (I.cotizacion); no se copia al mensaje. */
  function requestQuote() {
    var sec = document.getElementById('cotizar');
    if (sec) sec.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    var name = document.getElementById('name');
    if (name) setTimeout(function () { name.focus({ preventScroll: true }); }, I.reduce ? 0 : 700);
    if (I.toast) I.toast(t('toast'));
    if (I.track) I.track('cta_click', { ubicacion: 'precios', plan: state.plan || state.mode, total: totalFor(state.plan), mantencion: (activeCare() || {}).id || 'no' });
  }

  // Webpay Plus. El simulador solo se muestra al abrir el enlace de pruebas.
  const wpText = (es, english) => en() ? english : es;
  const wpBox = document.createElement('dialog');
  wpBox.className = 'wp-box';
  wpBox.setAttribute('aria-label','Impulse Studio · Webpay Plus');
  wpBox.innerHTML = '<strong>Webpay Plus</strong><p role="status"></p><button type="button" hidden></button><button type="button"></button>';
  document.body.append(wpBox);
  const [wpGo,wpClose] = wpBox.querySelectorAll('button');
  wpGo.style.cssText = 'background:#48187a;color:white;font:600 16px system-ui';
  wpClose.onclick = () => wpBox.close();
  function wpShow(message, action, label) {
    wpBox.querySelector('p').textContent = message;
    wpGo.hidden = !action;
    wpGo.onclick = action || null;
    wpGo.textContent = label || wpText('Continuar a Webpay','Continue to Webpay');
    wpClose.textContent = wpText('Cerrar','Close');
    if (!wpBox.open) wpBox.showModal();
  }
  async function wpCall(data) {
    const url = I.sitio.envioDirecto.url.replace(/enviar-solicitud$/, 'webpay');
    const r = await fetch(url, {method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
    if (!r.ok) throw Object.assign(Error(),{status:r.status});
    return r.json();
  }
  const wpMode = live => live ? '' : wpText('PRUEBA · Sin cobro real\n','TEST · No real charge\n');
  let wpAttempt = 0;
  function wpRedirect({url,token,live}) {
    const target = new URL(url);
    if (!/^[a-zA-Z0-9_-]{32,128}$/.test(token || '') || target.username || target.password ||
        target.origin !== (live?'https://webpay3g.transbank.cl':'https://webpay3gint.transbank.cl')) throw Error();
    const form = document.createElement('form'), field = document.createElement('input');
    form.action = target.href;
    form.method = 'POST';
    field.type = 'hidden';
    field.name = 'token_ws';
    field.value = token;
    form.append(field);
    wpShow(wpText('Abriendo Webpay…','Opening Webpay…'));
    document.body.append(form);
    form.submit();
    setTimeout(() => form.remove(), 1000);
  }

  // Validación en producción. Solo se ingresa un código temporal del equipo.
  async function validation50() {
    const attempt = ++wpAttempt;
    const active = () => wpBox.open && attempt === wpAttempt;
    wpShow(wpText('Consultando disponibilidad…','Checking availability…'));
    try {
      const result = await wpCall({action:'availability'});
      if (!active()) return;
      if (result.validation !== true) throw Error();
    } catch {
      if (active()) wpShow(wpText('La prueba de $50 está cerrada o no está disponible.','The CLP 50 check is closed or unavailable.'));
      return;
    }
    const label = document.createElement('label'), field = document.createElement('input');
    label.textContent = wpText('Código temporal del equipo','Team access code');
    label.style.cssText = 'display:block;font:600 14px system-ui';
    field.type = 'password';
    field.autocomplete = 'off';
    field.maxLength = 32;
    field.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:6px 0 18px;padding:12px;border:1px solid #858198;border-radius:10px;font:16px system-ui;background:white;color:#17172a';
    label.append(field);
    wpGo.before(label);
    const clear = () => { field.value = ''; label.remove(); wpBox.removeEventListener('close',clear); };
    wpBox.addEventListener('close',clear);
    wpShow(wpText('Prueba interna de Impulse Studio\n\nSe cobrarán $50 CLP reales una sola vez. Este pago no contrata un plan ni abona un anticipo.\n\nUsa el código temporal de la prueba. Nunca ingreses la clave de Transbank aquí.',
                  'Impulse Studio internal check\n\nThis is a real, one-time CLP 50 payment. It does not purchase a plan or count as a deposit.\n\nEnter the temporary test code. Never enter your Transbank key here.'), async () => {
      const pass = field.value.trim();
      if (!/^[a-f0-9]{32}$/i.test(pass)) {
        field.setCustomValidity(wpText('Usa el código de 32 caracteres generado para la prueba.','Use the 32-character code generated for this check.'));
        field.reportValidity();
        return;
      }
      clear();
      wpShow(wpText('Creando la orden de $50…','Creating CLP 50 order…'));
      try {
        const order = await wpCall({action:'validate50',pass,confirm:50});
        if (!active()) return;
        if (order.live !== true || order.validation !== true || order.amount !== 50) throw Error();
        wpRedirect(order);
      } catch (err) {
        if (!active()) return;
        if (err.status === 403) wpShow(wpText('Código incorrecto o prueba cerrada.','Invalid code or closed check.'),validation50,wpText('Revisar código','Check code'));
        else wpShow(wpText('Revisa la orden en Supabase y Transbank antes de reintentar. El código permite una sola orden.','Check Supabase and Transbank before retrying. Each code allows only one order.'));
      }
    },wpText('Pagar $50 con Webpay','Pay CLP 50 with Webpay'));
    field.oninput = () => field.setCustomValidity('');
    field.focus();
  }
  async function webpay(cart,name) {
    const attempt = ++wpAttempt;
    const active = () => wpBox.open && attempt === wpAttempt;
    const fail = () => { if(active()) wpShow(wpText('Webpay no está disponible. Puedes solicitar una cotización.','Webpay is unavailable. You can request a quote.')); };
    wpShow(wpText('Validando total…','Checking total…'));
    try {
      const {live,amount,total,balance} = await wpCall({...cart,action:'quote'});
      if (!active()) return;
      if (live !== wpLive || total !== cart.clp || amount !== Math.floor(total/2) || balance !== total-amount) return fail();
      wpShow(wpMode(live)+name+'\n'+
        wpText('Total del proyecto · ','Project total · ')+money(total)+'\n'+
        wpText('Anticipo hoy (50%) · ','Deposit today (50%) · ')+money(amount)+'\n'+
        wpText('Saldo al aprobar · ','Due on approval · ')+money(balance)+'\n\n'+
        wpText('Incluye el plan y los extras. La mantención mensual se paga aparte. Continúa solo si acordaste el total con el equipo.',
               'Includes your plan and extras. Monthly maintenance is separate. Continue only if you agreed on the total with our team.'),async () => {
        wpShow(wpText('Abriendo Webpay…','Opening Webpay…'));
        try {
          const created = await wpCall({...cart,live,deposit:amount,action:'create'});
          if (created.live !== live || created.amount !== amount) return fail();
          const {token} = created;
          const redirect = () => { if(active()) wpRedirect(created); };
          if (!active()) return;
          // Solo para certificación. El token de integración se muestra en esta pestaña, sin persistirlo.
          if (wpTest && live === false && new URLSearchParams(location.search).get('certificar') === '1') {
            const label = wpText('Token de prueba','Test token');
            const box = document.createElement('textarea');
            box.readOnly = true;
            box.spellcheck = false;
            box.rows = 3;
            box.setAttribute('aria-label',label);
            box.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:0 0 1em;resize:none;font:14px/1.4 monospace;overflow-wrap:anywhere';
            box.value = token;
            box.onclick = () => box.select();
            const clear = () => {
              box.value = '';
              box.remove();
              wpGo.onclick = null;
              wpBox.removeEventListener('close',clear);
            };
            wpBox.addEventListener('close',clear);
            wpShow(wpMode(false)+wpText('Orden ','Order ')+created.buy_order+'\n'+
              wpText('Copia el token para la validación de Transbank y continúa al simulador.',
                     'Copy the token for Transbank validation and continue to the simulator.'),
              () => { clear(); redirect(); });
            wpGo.before(box);
            box.select();
          } else redirect();
        } catch { fail(); }
      },wpText('Pagar anticipo de ','Pay deposit of ')+money(amount));
    } catch { fail(); }
  }
  const wpReturn = location.hash.match(/^#webpay=([a-f0-9-]{36}|unknown)$/);
  async function wpReceipt() {
    const unknown = wpText('No pudimos confirmar el pago. Revisa tu cuenta y contáctanos antes de volver a pagar.',
      'Payment unconfirmed. Check your account and contact us before paying again.');
    wpShow(wpText('Verificando el pago…','Checking payment…'));
    try {
      const row = await wpCall({action:'status',id:wpReturn[1]});
      const ref = '\n'+wpText('Orden ','Order ')+row.buy_order;
      const status = {paid:row.balance != null ? wpText('Anticipo confirmado','Deposit confirmed') : wpText('Pago confirmado','Payment confirmed'),cancelled:wpText('Pago cancelado','Payment cancelled'),failed:wpText('Pago rechazado','Payment declined')}[row.state];
      if (!status) throw Error();
      history.replaceState(null,'',location.pathname+(row.live?'':'?webpay=test')+'#precios');
      wpShow(wpMode(row.live)+(row.validation ? wpText('Prueba de $50 · ','CLP 50 check · ') : '')+status+ref+'\n'+row.amount.toLocaleString('es-CL')+' CLP'+
        (row.state==='paid' && row.balance != null?'\n'+wpText('Saldo al aprobar · ','Due on approval · ')+money(row.balance):'')+
        (row.state==='paid'?'\n'+wpText('Autorización ','Authorization ')+row.authorization+
        (row.installments>1?'\n'+wpText(row.installments+' cuotas',row.installments+' instalments'):'')+
        '\n'+new Date(row.paid_at).toLocaleString(en()?'en-US':'es-CL'):''));
    } catch { wpShow(unknown,wpReceipt,wpText('Volver a verificar','Check again')); }
  }
  if (wpReturn) wpReceipt();
  else if (wpValidation && WP.modo === 'servidor') validation50();

  restore();
  render();
  document.dispatchEvent(new Event('cotizacion:lista'));
  /* Navidad: la cinta y el árbol se dibujan al aparecer la sección */
  var nv = document.querySelector('.px-nv');
  if (nv && 'IntersectionObserver' in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { nv.parentNode.classList.add('nv-on'); o.disconnect(); } }, { threshold: .15 }).observe(nv.parentNode);
  else if (nv) nv.parentNode.classList.add('nv-on');
  if (I.onLang) I.onLang(function () { render(); if (shownTitle) paintTitle(true); });
})();
