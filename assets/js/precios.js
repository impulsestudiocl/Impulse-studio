/* =====================================================================
   PRECIOS · cotizador interactivo (plan + extras + mantención)
   Datos en config/precios.js. Arma un resumen con el total «desde» y
   lo lleva al formulario de cotización (#cotizar), que lo envía por
   Supabase, WhatsApp o correo. Nada se envía sin confirmación.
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
      choose: 'Elige tu plan', oneOff: 'Pago único', from: 'Total', recommended: 'Recomendado',
      pick: 'Elegir', picked: 'Elegido', pickSr: 'Elegir {plan}, {price}',
      allIn: 'Todo lo que incluye {plan}',
      extras: 'Suma extras', optional: 'Opcional', each: 'c/u', included: 'Incluido en tu plan',
      less: 'Quitar uno', more: 'Agregar uno', qty: 'Cantidad',
      care: 'Mantención mensual', noCare: 'Sin mantención', month: '/mes', careIncl: 'Incluye',
      careNone: 'Puedes sumarla más adelante, cuando tu web ya esté publicada.',
      summary: 'Tu cotización', totalOnce: 'Pago único total', plusMonth: 'Mantención',
      cta: 'Solicitar esta cotización', wa: 'Prefiero conversarlo por WhatsApp',
      terms: 'Condiciones',
      hint: 'Con estos extras te conviene {plan}: ya incluye {list}.', hintBtn: 'Cambiar a {plan}',
      bar: '{plan} + {n} extras', barOne: '{plan} + 1 extra', see: 'Ver resumen',
      goalsQ: '¿No sabes qué elegir? Dinos qué quieres lograr', goalAdd: 'Agregar a mi cotización · +{price}',
      goalDone: 'Listo: ya está en tu cotización.', goalIncl: 'Tu plan ya incluye todo esto.', goalClose: 'Cerrar sugerencia',
      goalNeeds: 'Esto suma:',
      toast: 'Listo. Completa tu nombre y envía la solicitud.',
      msgPlan: 'Me interesa el plan {plan} ({price}).', msgExtras: 'Extras', msgCare: 'Mantención: {care} ({price}/mes).',
      msgTotal: 'Total: {total} pago único', msgTotalCare: ' + {care}/mes', msgNote: '(impuestos incluidos)', spFrom: 'Desde', needs: '{x} necesita también: {list}. Ya lo sumamos.', swapped: '{x} reemplaza a {old}: no se cobran los dos.',
      upgrade: 'por la mejora', saves: 'Ahorras {x}.', reset: 'Empezar de nuevo', resetOk: 'Cotización reiniciada.', moreExtras: 'Ver las {n} opciones', ownSite: 'Si ya tienes una web',
      promoTitle: 'Lanzamiento: {plan} por {price}', promoText: 'para los primeros {n} clientes, con permiso para mostrar el trabajo en nuestro portafolio.', promoBtn: 'Pedir mi cupo', promoOn: '✓ Cupo pedido',
      promoTag: '(lanzamiento)', promoNote: 'Precio de lanzamiento sujeto a cupo: te lo confirmamos antes de empezar.',
      q_landing: 'Cotiza tu Landing', q_negocio: 'Cotiza tu web de negocio', q_tienda: 'Cotiza tu tienda online', q_3d: 'Cuéntanos tu proyecto 3D', spCta: 'Cotizar en 3D', spMsg: 'Me interesa una Experiencia 3D (desde {price}).'
    },
    en: {
      choose: 'Choose your plan', oneOff: 'One-off payment', from: 'Total', recommended: 'Recommended',
      pick: 'Choose', picked: 'Selected', pickSr: 'Choose {plan}, {price}',
      allIn: 'Everything in {plan}',
      extras: 'Add extras', optional: 'Optional', each: 'each', included: 'Included in your plan',
      less: 'Remove one', more: 'Add one', qty: 'Quantity',
      care: 'Monthly maintenance', noCare: 'No maintenance', month: '/mo', careIncl: 'Includes',
      careNone: 'You can add it later, once your website is live.',
      summary: 'Your quote', totalOnce: 'One-off total', plusMonth: 'Maintenance',
      cta: 'Request this quote', wa: 'I\'d rather talk on WhatsApp',
      terms: 'Terms',
      hint: 'With these extras, {plan} is the better deal: it already includes {list}.', hintBtn: 'Switch to {plan}',
      bar: '{plan} + {n} extras', barOne: '{plan} + 1 extra', see: 'See summary',
      goalsQ: 'Not sure what to pick? Tell us what you want to achieve', goalAdd: 'Add to my quote · +{price}',
      goalDone: 'Done: it is already in your quote.', goalIncl: 'Your plan already includes all of this.', goalClose: 'Close suggestion',
      goalNeeds: 'This adds:',
      toast: 'Done. Add your name and send the request.',
      msgPlan: 'I am interested in the {plan} plan ({price}).', msgExtras: 'Extras', msgCare: 'Maintenance: {care} ({price}/month).',
      msgTotal: 'Total: {total} one-off', msgTotalCare: ' + {care}/month', msgNote: '(taxes included)', spFrom: 'From', needs: '{x} also needs: {list}. We added it.', swapped: '{x} replaces {old}: you only pay for one.',
      upgrade: 'for the upgrade', saves: 'You save {x}.', reset: 'Start over', resetOk: 'Quote cleared.', moreExtras: 'See all {n} options', ownSite: 'If you already have a website',
      promoTitle: 'Launch offer: {plan} for {price}', promoText: 'for the first {n} clients, with permission to show the work in our portfolio.', promoBtn: 'Request my spot', promoOn: '✓ Spot requested',
      promoTag: '(launch offer)', promoNote: 'Launch price subject to availability: we confirm it before starting.',
      q_landing: 'Quote your Landing', q_negocio: 'Quote your business site', q_tienda: 'Quote your online store', q_3d: 'Tell us about your 3D project', spCta: 'Get a 3D quote', spMsg: 'I am interested in a 3D Experience (from {price}).'
    }
  };
  function t(k, vars) {
    var s = T[en() ? 'en' : 'es'][k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function money(n) { return en() ? 'CLP ' + n.toLocaleString('en-US') : '$' + n.toLocaleString('es-CL'); }

  /* ---------- estado ---------- */
  var plans = P.planes || [], extras = P.extras || [], cats = P.categorias || [], cares = P.mantenciones || [];
  var goals = P.objetivos || [];
  var rec = plans.filter(function (p) { return p.recomendado; })[0] || plans[0];
  var state = { plan: rec.id, qty: {}, care: '', cat: (cats[0] || {}).id, goal: '', promo: false, all: {} };
  var promo = P.lanzamiento && P.lanzamiento.activo ? P.lanzamiento : null;
  /* La selección se guarda solo durante la visita (sin nombre, correo ni mensaje) */
  var KEY = 'impulse-cotizacion';
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ plan: state.plan, qty: state.qty, care: state.care, promo: state.promo })); } catch (e) {}
  }
  function restore() {
    var d; try { d = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
    if (!d || !plan(d.plan)) return;
    state.plan = d.plan;
    if (care(d.care)) state.care = d.care;
    extras.forEach(function (x) {
      var q = Math.floor(Number((d.qty || {})[x.id]));
      if (q > 0) state.qty[x.id] = x.porUnidad ? Math.min(20, q) : 1;
    });
    state.promo = !!(d.promo && promo && promo.plan === state.plan);
    extras.forEach(function (x) { if (x.mejora && has(x.id)) state.qty[x.mejora] = 0; });
    complete();
  }
  function reset() { state.plan = rec.id; state.qty = {}; state.care = ''; state.promo = false; }
  function N(o) { return o ? L(o.nombre) : ''; }
  var lastMsg = '';

  function plan(id) { return plans.filter(function (p) { return p.id === (id || state.plan); })[0]; }
  function extra(id) { return extras.filter(function (x) { return x.id === id; })[0]; }
  function care(id) { return cares.filter(function (c) { return c.id === id; })[0]; }
  function included(xid, pid) { return (plan(pid).incluyeExtras || []).indexOf(xid) > -1; }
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
    var old = extras.filter(function (x) { return has(x.id) && !included(x.id) && (x.id === extra(id).mejora || x.mejora === id); });
    old.forEach(function (x) { state.qty[x.id] = 0; });
    return old[0];
  }
  /* Al cambiar de plan, completa lo que el plan nuevo ya no trae */
  function complete() { extras.forEach(function (x) { if (state.qty[x.id] > 0 && !included(x.id)) need(x.id); }); }
  var wide = matchMedia('(min-width:901px)'), fold = { extras: false, care: false };
  function foldAttr(k) { return ' data-fold="' + k + '"' + (wide.matches || fold[k] ? ' open' : ''); }
  function charged(pid) {
    return extras.filter(function (x) { return state.qty[x.id] > 0 && !included(x.id, pid); });
  }
  /* Una mejora sobre algo que el plan ya trae cuesta solo la diferencia */
  function priceOf(x, pid) { return x.mejora && included(x.mejora, pid) ? x.precio - extra(x.mejora).precio : x.precio; }
  function planPrice(pid) { var p = plan(pid); return state.promo && promo && promo.plan === p.id && p.id === state.plan ? promo.precio : p.precio; }
  function totalFor(pid) {
    return charged(pid).reduce(function (s, x) { return s + priceOf(x, pid) * state.qty[x.id]; }, planPrice(pid));
  }
  /* Costo de cambiarse a un plan: las páginas que ya trae no se vuelven a cobrar */
  function pagesSaved(pid) { return Math.min(state.qty.pagina || 0, Math.max(0, (plan(pid).paginasExtra || 0) - (plan().paginasExtra || 0))); }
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
      '<ul class="px-plan-list">' + (p.destacados || []).map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul>' +
      '<span class="px-plan-pick" aria-hidden="true"><span class="px-radio-dot"></span><span class="px-pick-txt">' + esc(on ? t('picked') : t('pick')) + '</span></span>' +
      '</article>';
  }
  function extraRow(x) {
    var inc = included(x.id), q = state.qty[x.id] || 0, on = q > 0 && !inc;
    var sug = suggested().indexOf(x.id) > -1 ? ' is-sug' : '';
    var pr = priceOf(x);
    var price = '<span class="px-x-price">' + esc(money(pr)) + (x.porUnidad ? ' <small>' + esc(t('each')) + '</small>' : pr < x.precio ? ' <small>' + esc(t('upgrade')) + '</small>' : '') + '</span>';
    var txt = '<span class="px-x-txt"><span class="px-x-name">' + esc(L(x.nombre)) + '</span>' +
      (x.simple ? '<small class="px-x-simple">' + esc(L(x.simple)) + '</small>' : '') + '</span>';
    if (inc) {
      return '<li class="px-x is-inc' + sug + '" data-x="' + esc(x.id) + '"><span class="px-x-main"><span class="px-box" aria-hidden="true"></span>' +
        txt + '<span class="px-x-inc">' + esc(t('included')) + '</span></span></li>';
    }
    return '<li class="px-x' + (on ? ' is-on' : '') + sug + '" data-x="' + esc(x.id) + '" data-p="' + pr + '">' +
      '<label class="px-x-main"><input class="px-check" type="checkbox" value="' + esc(x.id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="px-box" aria-hidden="true"></span>' + txt + price + '</label>' +
      (x.porUnidad ? '<div class="px-qty"' + (on ? '' : ' hidden') + ' role="group" aria-label="' + esc(t('qty') + ': ' + L(x.nombre)) + '">' +
        '<button type="button" data-q="-1" aria-label="' + esc(t('less')) + '"' + (q <= 1 ? ' disabled' : '') + '>−</button>' +
        '<output aria-live="polite">' + Math.max(q, 1) + '</output>' +
        '<button type="button" data-q="1" aria-label="' + esc(t('more')) + '"' + (q >= 20 ? ' disabled' : '') + '>+</button></div>' : '') +
      '</li>';
  }
  function careOpt(c) {
    var id = c ? c.id : '', on = state.care === id;
    return '<label class="px-care-opt' + (on ? ' is-on' : '') + '"><input type="radio" name="pxCare" value="' + esc(id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="px-care-name">' + esc(c ? N(c) : t('noCare')) + '</span>' +
      (c ? '<span class="px-care-price">' + esc(money(c.precio)) + '<small>' + esc(t('month')) + '</small></span>' : '') + '</label>';
  }

  function render() {
    var p = plan();
    app.innerHTML =
      '<div class="px-block px-block-plans">' +
        '<div class="px-block-head"><h3>' + esc(t('choose')) + '</h3><span class="px-opt">' + esc(t('oneOff')) + '</span></div>' +
        (promo ? '<div class="px-promo"><p><b>' + esc(t('promoTitle', { plan: N(plan(promo.plan)), price: money(promo.precio) })) + '</b> ' + esc(t('promoText', { n: promo.cupos })) + '</p>' +
          '<button class="px-promo-btn" type="button" id="pxPromo" aria-pressed="false"></button></div>' : '') +
        '<div class="px-plans" role="radiogroup" aria-label="' + esc(t('choose')) + '">' + plans.map(planCard).join('') + '</div>' +
        '<details class="px-all"><summary></summary><ul class="px-all-list"></ul></details>' +
        (P.especial ? '<div class="px-special"><div><h4>' + esc(N(P.especial)) + '</h4><p>' + esc(L(P.especial.texto)) + '</p></div>' +
          '<p class="px-plan-price"><small>' + esc(t('spFrom')) + '</small><strong>' + esc(money(P.especial.precio)) + '</strong></p>' +
          '<button class="btn" type="button" id="pxSpecial"><span>' + esc(t('spCta')) + '</span></button></div>' : '') +
      '</div>' +
      '<div class="px-config">' +
        '<div class="px-left">' +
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
              var mine = extras.filter(function (x) { return x.categoria === c.id; });
              var fresh = mine.filter(function (x) { return !x.webActual; }), own = mine.filter(function (x) { return x.webActual; });
              return '<div class="px-panel" role="tabpanel" id="pxPanel-' + esc(c.id) + '" aria-labelledby="pxCat-' + esc(c.id) + '"' + (c.id === state.cat ? '' : ' hidden') + '>' +
                '<ul class="px-extras' + (fresh.length > 5 && !state.all[c.id] ? ' is-short' : '') + '">' + fresh.map(extraRow).join('') + '</ul>' +
                (fresh.length > 5 && !state.all[c.id] ? '<button class="px-more" type="button" data-more="' + esc(c.id) + '">' + esc(t('moreExtras', { n: fresh.length })) + '</button>' : '') +
                (own.length ? '<p class="px-own">' + esc(t('ownSite')) + '</p><ul class="px-extras">' + own.map(extraRow).join('') + '</ul>' : '') + '</div>';
            }).join('') +
          '</details>' +
          '<details class="px-block px-fold"' + foldAttr('care') + '>' +
            '<summary class="px-block-head"><h3>' + esc(t('care')) + '</h3><span class="px-opt" data-sum="care"></span></summary>' +
            '<div class="px-care" role="radiogroup" aria-label="' + esc(t('care')) + '">' + careOpt(null) + cares.map(careOpt).join('') + '</div>' +
            '<p class="px-care-inc" aria-live="polite"></p>' +
          '</details>' +
        '</div>' +
        '<section class="px-sum" id="pxSum" aria-labelledby="pxSumTitle">' +
          '<h3 class="px-sum-title" id="pxSumTitle" tabindex="-1">' + esc(t('summary')) + '</h3>' +
          '<ul class="px-lines"></ul>' +
          '<div class="px-total"><span>' + esc(t('totalOnce')) + '</span><strong id="pxTotal"></strong></div>' +
          '<div class="px-monthly" hidden><span></span><strong></strong></div>' +
          '<p class="px-promo-note" hidden>' + esc(t('promoNote')) + '</p>' +
          '<div class="px-hint" hidden><p></p><button type="button" class="px-hint-btn"></button></div>' +
          '<button class="btn px-cta" type="button" id="pxCta"><span>' + esc(t('cta')) + '</span></button>' +
          (wpTest || wpLive ? '<button type="button" id="pxWebpay" style="display:block;width:100%;border:0;border-radius:30px;padding:15px;margin-top:12px;background:#48187a;color:white;font:600 16px system-ui;cursor:pointer">Webpay Plus · CLP' + (wpLive ? '' : wpText(' (prueba)',' (test)')) + '</button>' : '') +
          '<a class="px-wa" id="pxWa" href="#" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="precios">' + esc(t('wa')) + '</a>' +
          '<details class="px-terms"><summary>' + esc(t('terms')) + '</summary><ul>' + (P.condiciones || []).map(function (c) { return '<li>' + esc(L(c)) + '</li>'; }).join('') + '</ul></details>' +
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
    state.plan = a.getAttribute('data-plan-link');
    if (promo && state.plan !== promo.plan) state.promo = false;
    complete(); update();
  });

  /* ---------- actualización sin perder el foco ---------- */
  function update() {
    var p = plan();
    /* planes */
    app.querySelectorAll('.px-plan').forEach(function (card) {
      var on = card.getAttribute('data-plan') === state.plan;
      card.classList.toggle('is-on', on);
      card.querySelector('.px-plan-radio').checked = on;
      card.querySelector('.px-pick-txt').textContent = on ? t('picked') : t('pick');
      card.querySelector('.px-plan-price strong').textContent = money(planPrice(card.getAttribute('data-plan')));
    });
    var pb = app.querySelector('#pxPromo');
    if (pb) { pb.setAttribute('aria-pressed', String(state.promo)); pb.textContent = state.promo ? t('promoOn') : t('promoBtn'); }
    app.querySelector('.px-promo-note').hidden = !state.promo;
    app.querySelector('#pxReset').hidden = state.plan === rec.id && !state.care && !state.promo && !extras.some(function (x) { return has(x.id); });
    var all = app.querySelector('.px-all');
    all.querySelector('summary').innerHTML = esc(t('allIn', { plan: N(p) })).replace(esc(N(p)), '<b>' + esc(N(p)) + '</b>');
    all.querySelector('.px-all-list').innerHTML = (p.incluye || []).map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('');

    /* extras: filas que cambian de «incluido» a «elegible» al cambiar de plan */
    extras.forEach(function (x) {
      var li = app.querySelector('.px-x[data-x="' + x.id + '"]');
      if (!li) return;
      var inc = included(x.id), on = !inc && state.qty[x.id] > 0;
      if (inc !== li.classList.contains('is-inc') || on !== li.classList.contains('is-on') || (!inc && Number(li.getAttribute('data-p')) !== priceOf(x))) {
        var tmp = document.createElement('ul'); tmp.innerHTML = extraRow(x); li.replaceWith(tmp.firstChild);
      }
    });
    cats.forEach(function (c) {
      var n = extras.filter(function (x) { return x.categoria === c.id && state.qty[x.id] > 0 && !included(x.id); }).length;
      var b = app.querySelector('#pxCat-' + c.id + ' .px-count');
      if (b) { b.hidden = !n; b.textContent = n; }
    });
    paintGoal();

    /* mantención */
    app.querySelectorAll('.px-care-opt').forEach(function (o) { o.classList.toggle('is-on', o.querySelector('input').value === state.care); });
    var cr = care(state.care), ci = app.querySelector('.px-care-inc');
    ci.textContent = cr ? t('careIncl') + ': ' + cr.incluye.map(L).join(' · ') + '.' : t('careNone');

    /* resumen */
    var list = charged(state.plan);
    app.querySelector('[data-sum="extras"]').textContent = list.length ? list.length + (list.length === 1 ? ' extra · ' : ' extras · ') + money(totalFor(state.plan) - planPrice()) : t('optional');
    app.querySelector('[data-sum="care"]').textContent = cr ? money(cr.precio) + t('month') : t('optional');
    app.querySelector('.px-lines').innerHTML =
      '<li class="px-line-plan"><span>' + esc(N(p)) + (state.promo ? ' <small>' + esc(t('promoTag')) + '</small>' : '') + '</span><span>' + esc(money(planPrice())) + '</span></li>' +
      list.map(function (x) {
        var q = state.qty[x.id];
        return '<li><span>' + esc(L(x.nombre)) + (q > 1 ? ' <small>× ' + q + '</small>' : '') + '</span><span>' + esc(money(priceOf(x) * q)) + '</span></li>';
      }).join('');
    var total = totalFor(state.plan);
    app.querySelector('#pxTotal').textContent = money(total);
    var m = app.querySelector('.px-monthly');
    m.hidden = !cr;
    if (cr) { m.querySelector('span').textContent = t('plusMonth') + ' ' + N(cr); m.querySelector('strong').textContent = money(cr.precio) + t('month'); }

    /* sugerencia: un plan superior sale igual o más barato con estos extras */
    var hint = app.querySelector('.px-hint'), better = null;
    plans.forEach(function (q) {
      if (q.precio <= p.precio || better) return;
      if (switchCost(q.id) <= total) better = q;
    });
    hint.hidden = !better;
    if (better) {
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

    /* WhatsApp con el resumen */
    var saludo = I.sitio && I.sitio.whatsapp ? L(I.sitio.whatsapp.saludo) : '';
    var wa = app.querySelector('#pxWa');
    if (I.waUrl) wa.href = I.waUrl((saludo ? saludo + '\n\n' : '') + message());
    var bw = bar.querySelector('a'); if (bw && wa) bw.href = wa.href;
    save();

    paintBar();
  }

  function message() {
    var p = plan(), cr = care(state.care), list = charged(state.plan), total = totalFor(state.plan);
    var lines = [t('msgPlan', { plan: N(p) + (state.promo ? ' ' + t('promoTag') : ''), price: money(planPrice()) })];
    if (state.promo) lines.push(t('promoNote'));
    if (list.length) {
      lines.push(t('msgExtras') + ': ' + list.map(function (x) {
        var q = state.qty[x.id];
        return L(x.nombre) + (q > 1 ? ' ×' + q : '') + ' (' + money(priceOf(x) * q) + ')';
      }).join(', ') + '.');
    }
    if (cr) lines.push(t('msgCare', { care: N(cr), price: money(cr.precio) }));
    lines.push(t('msgTotal', { total: money(total) }) + (cr ? t('msgTotalCare', { care: money(cr.precio) }) : '') + ' ' + t('msgNote') + '.');
    return lines.join('\n');
  }

  /* ---------- barra inferior en móvil ---------- */
  var bar = document.createElement('div');
  bar.className = 'px-bar';
  bar.setAttribute('inert', '');
  bar.innerHTML = '<div class="px-bar-txt"><small></small><strong></strong></div><button class="btn btn-sm" type="button"></button><a class="px-bar-wa" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="barra_precios"></a>';
  var waIcon = document.querySelector('#waFloat svg');
  if (waIcon) bar.querySelector('a').appendChild(waIcon.cloneNode(true));
  document.body.appendChild(bar);
  bar.querySelector('button').addEventListener('click', function () {
    var title = document.getElementById('pxSumTitle');
    if (title) {
      title.focus({ preventScroll: true });
      title.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    }
  });
  function paintBar() {
    var p = plan(), n = charged(state.plan).length;
    bar.querySelector('small').textContent = n ? t(n === 1 ? 'barOne' : 'bar', { plan: N(p), n: n }) : N(p);
    bar.querySelector('strong').textContent = money(totalFor(state.plan));
    bar.querySelector('button').textContent = t('see');
    bar.querySelector('a').setAttribute('aria-label', t('wa'));
  }
  if ('IntersectionObserver' in window) {
    var appIn = false, sumIn = false;
    function syncBar() {
      var show = appIn && !sumIn;
      bar.classList.toggle('show', show);
      if (show) bar.removeAttribute('inert'); else bar.setAttribute('inert', '');
      document.body.classList.toggle('px-bar-on', show);
    }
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
  app.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'pxPlan') { state.plan = el.value; if (promo && el.value !== promo.plan) state.promo = false; complete(); prune(); update(); if (I.track) I.track('servicio_consultado', { ubicacion: 'precios', plan: el.value }); return; }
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
      missing().forEach(function (x) { state.qty[x.id] = 1; refreshRow(x); });
      update();
      var ok = app.querySelector('.px-goal-ok'); if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: true }); }
      return;
    }
    var hb = e.target.closest('.px-hint-btn');
    if (hb) {
      var to = hb.getAttribute('data-plan');
      if (state.qty.pagina) { state.qty.pagina -= pagesSaved(to); refreshRow(extra('pagina')); }
      state.plan = to; state.promo = false; complete(); update();
      var card = app.querySelector('.px-plan[data-plan="' + state.plan + '"] .px-plan-radio');
      if (card) card.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#pxWebpay')) {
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
      state.promo = !state.promo;
      if (state.promo) { state.plan = promo.plan; complete(); if (I.toast) I.toast(t('promoNote')); }
      update(); return;
    }
    if (e.target.closest('#pxReset')) {
      reset(); update();
      var r0 = app.querySelector('#pxPlan-' + rec.id); if (r0) r0.focus({ preventScroll: true });
      if (I.toast) I.toast(t('resetOk'));
      return;
    }
    if (e.target.closest('#pxCta')) { topic(state.plan); requestQuote(); return; }
    if (e.target.closest('#pxSpecial')) { topic('3d'); requestQuote(t('spMsg', { price: money(P.especial.precio) })); return; }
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

  /* Título del formulario según lo que se pidió; desde el menú vuelve al general */
  var quoteTopic = '', quoteH = document.getElementById('quoteTitle');
  function topic(id) {
    quoteTopic = id;
    if (!quoteH) return;
    var s = id ? t('q_' + id) : en() ? I.textos.en.quoteTitle : '¿Tienes un proyecto diferente?';
    quoteH.textContent = s;
  }
  document.addEventListener('click', function (e) {
    if (quoteTopic && e.target.closest('a[href="#cotizar"]')) topic('');
  });

  /* Lleva el resumen al formulario de cotización rápida */
  function requestQuote(custom) {
    var msg = custom || message();
    if (I.quote && I.quote.setMode) I.quote.setMode('rapida');
    if (I.quickPreselect) I.quickPreselect('web');
    var field = document.getElementById('message');
    if (field) {
      var cur = field.value;
      if (lastMsg && cur.indexOf(lastMsg) > -1) cur = cur.replace(lastMsg, msg);
      else cur = cur.trim() ? msg + '\n\n' + cur.trim() : msg + '\n';
      field.value = cur; lastMsg = msg;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
    var sec = document.getElementById('cotizar');
    if (sec) sec.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    var name = document.getElementById('name');
    if (name) setTimeout(function () { name.focus({ preventScroll: true }); }, I.reduce ? 0 : 700);
    if (I.toast) I.toast(t('toast'));
    if (I.track) I.track('cta_click', { ubicacion: 'precios', plan: state.plan, total: totalFor(state.plan), mantencion: state.care || 'no' });
  }


  // Webpay Plus. El simulador solo se muestra al abrir el enlace de pruebas.
  const wpTest = new URLSearchParams(location.search).get('webpay') === 'test';
  const wpLive = false;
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
    if (!r.ok) throw Error();
    return r.json();
  }
  const wpMode = live => live ? '' : wpText('PRUEBA · Sin cobro real\n','TEST · No real charge\n');
  let wpAttempt = 0;
  async function webpay(cart,name) {
    const attempt = ++wpAttempt;
    const active = () => wpBox.open && attempt === wpAttempt;
    const fail = () => { if(active()) wpShow(wpText('Webpay no está disponible. Puedes solicitar una cotización.','Webpay is unavailable. You can request a quote.')); };
    wpShow(wpText('Validando total…','Checking total…'));
    try {
      const {live,amount} = await wpCall({...cart,action:'quote'});
      if (!active()) return;
      if (live !== wpLive || amount !== cart.clp) return fail();
      wpShow(wpMode(live)+name+'\n'+amount.toLocaleString('es-CL')+' CLP\n\n'+
        wpText('Pago único del plan y extras, sin mantención mensual. Continúa solo si acordaste el total con el equipo.',
               'One-time payment for your plan and extras, excluding maintenance. Continue only if you agreed on this total with our team.'),async () => {
        wpShow(wpText('Abriendo Webpay…','Opening Webpay…'));
        try {
          const {url,token} = await wpCall({...cart,live,action:'create'});
          if (!active()) return;
          if (!token || new URL(url).origin !== (live?'https://webpay3g.transbank.cl':'https://webpay3gint.transbank.cl')) return fail();
          const form = document.createElement('form'), field = document.createElement('input');
          form.action = url;
          form.method = 'POST';
          field.type = 'hidden';
          field.name = 'token_ws';
          field.value = token;
          form.append(field);
          document.body.append(form);
          form.submit();
        } catch { fail(); }
      });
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
      const status = {paid:wpText('Pago confirmado','Payment confirmed'),cancelled:wpText('Pago cancelado','Payment cancelled'),failed:wpText('Pago rechazado','Payment declined')}[row.state];
      if (!status) throw Error();
      history.replaceState(null,'',location.pathname+(row.live?'':'?webpay=test')+'#precios');
      wpShow(wpMode(row.live)+status+ref+'\n'+row.amount.toLocaleString('es-CL')+' CLP'+
        (row.state==='paid'?'\n'+wpText('Autorización ','Authorization ')+row.authorization+'\n'+new Date(row.paid_at).toLocaleString(en()?'en-US':'es-CL'):''));
    } catch { wpShow(unknown,wpReceipt,wpText('Volver a verificar','Check again')); }
  }
  if (wpReturn) wpReceipt();

  restore();
  render();
  if (I.onLang) I.onLang(function () { render(); if (quoteTopic) topic(quoteTopic); });
})();
