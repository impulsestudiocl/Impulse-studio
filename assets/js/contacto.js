/* =====================================================================
   CONTACTO · cotización rápida (amplía el «mensaje rápido» original)
   y solicitud de reunión. Sin envíos simulados: se abre WhatsApp o la
   aplicación de correo con el mensaje listo. Si está activo el envío
   directo (assets/js/envio.js), también se puede enviar sin salir del sitio.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var esc = I.util.esc, L = I.L, t = I.t, $ = I.util.$, $$ = I.util.$$;
  var C = I.cotizador || {};

  /* ---------- Cotización rápida ---------- */
  var form = $('#contactForm');
  var lastSend = 'whatsapp';
  /* La cotización la arma assets/js/precios.js. Aquí solo se lee, nunca se copia al mensaje:
     así el formulario pide siempre lo mismo que muestra el resumen. */
  function quote() { var q = I.cotizacion; return q && q.activa() ? q : null; }
  function fillSelects() {
    var bg = $('#qfBudget');
    if (!bg) return;
    var curB = bg.value;
    bg.innerHTML = '<option value="">' + esc(t('noBudget')) + '</option>' + (C.presupuestos || []).map(function (p, i) { return '<option value="' + i + '">' + esc(L(p)) + '</option>'; }).join('');
    if (curB) bg.value = curB;
  }
  function paintQuote() {
    var q = quote(), box = $('#qfQuote');
    if (!box) return;
    box.hidden = !q;
    box.innerHTML = q ? q.html() : '';
    $('#qfBudgetField').hidden = !!q;
    $('#messageLabel').textContent = t(q ? 'qfMore' : 'qfIdeaL');
    $('#message').placeholder = t(!q ? 'qfIdeaP' : q.tipo() === 'actual' ? 'qfOwnP' : 'qfMoreP');
    $('#message').required = !q;
    if (q) { $('#message').removeAttribute('aria-invalid'); $('#messageError').hidden = true; }
    paintPay();
  }
  /* Con un plan de precio fijo y las ventas abiertas, pagar es la acción principal y enviar queda como alternativa */
  function canPay() { var q = quote(); return !!q && !!E.activo && q.pagable(); }
  function paintPay() {
    var pay = form && form.querySelector('[data-send="pagar"]');
    if (!pay) return;
    var on = canPay(), direct = form.querySelector('[data-send="direct"]');
    pay.hidden = $('#qfPago').hidden = !on;
    direct.className = on ? 'btn-line' : 'btn';
    direct.firstElementChild.textContent = t(on ? 'qfSinPagar' : 'dSend');
    if (!on) return;
    pay.firstElementChild.textContent = t('pagarWebpay', { x: quote().primera() });
    $('#qfPago').innerHTML = esc(t('qfPago')).replace('{a}', '<a class="link" href="condiciones/" data-legal>' + esc(t('qfPagoA')) + '</a>').replace('{b}', '<a class="link" href="condiciones/#retracto" data-legal>' + esc(t('qfPagoB')) + '</a>');
  }
  function budget() { var bg = $('#qfBudget'); return !quote() && bg.value !== '' ? L(C.presupuestos[+bg.value]) : ''; }
  function topicName() { var q = quote(); return q ? q.nombre() : t('generalEnquiry'); }
  function quickText(name, message) {
    var q = quote(), b = budget();
    var lines = [t('quickHello', { name: name })];
    if (q) lines.push('', q.texto());
    if (message) lines.push('', q ? t('clientNote') + ':\n' + message : message);
    if (b) lines.push('', t('budgetRef') + ': ' + b);
    lines.push('', '(' + t('generatedQuick') + ')');
    return lines.join('\n');
  }
  function validQuick() {
    var name = $('#name').value.trim(), message = $('#message').value.trim();
    var okN = name.length > 0, okM = message.length > 0 || !!quote();
    $('#name').setAttribute('aria-invalid', String(!okN)); $('#nameError').hidden = okN;
    $('#message').setAttribute('aria-invalid', String(!okM)); $('#messageError').hidden = okM;
    if (!okN || !okM) { (okN ? $('#message') : $('#name')).focus(); return null; }
    return { name: name, message: message };
  }
  /* Envío directo (config/sitio.js → envioDirecto): agrega correo, WhatsApp, autorización
     y el botón «Enviar solicitud». WhatsApp y correo siguen disponibles. */
  var E = I.envio || {};
  function directBlock() {
    if (!E.activo || !form) return;
    var prev = $('#qf-email'), mail = prev ? prev.value : '', tel = prev ? $('#qf-tel').value : '', ok = $('#qf-ok') ? $('#qf-ok').checked : false;
    $$('[data-direct-box],[data-direct-mail],[data-direct-tel]', form).forEach(function (e) { e.remove(); });
    form.querySelector('.send-row').insertAdjacentHTML('beforebegin', E.bloqueHTML('qf', mail, tel));
    /* El correo y el WhatsApp van junto al nombre; la autorización queda justo antes del botón */
    var mailField = $('#qf-email').closest('.field');
    mailField.setAttribute('data-direct-mail', '');
    $('#name').closest('.field').insertAdjacentElement('afterend', mailField);
    var telField = $('#qf-tel').closest('.field');
    telField.setAttribute('data-direct-tel', '');
    mailField.insertAdjacentElement('afterend', telField);
    if (ok) $('#qf-ok').checked = true;
    var row = form.querySelector('.send-row'), direct = row.querySelector('[data-send="direct"]');
    if (!direct) {
      row.insertAdjacentHTML('afterbegin', '<button class="btn" type="submit" data-send="pagar" hidden><span></span></button><button class="btn" type="submit" data-send="direct"><span>' + esc(t('dSend')) + '</span></button>');
      row.insertAdjacentHTML('afterend', '<p class="form-note" id="qfPago" hidden></p>');
      var wa = row.querySelector('[data-send="whatsapp"]'), em = row.querySelector('[data-send="email"]');
      /* Una acción principal y WhatsApp como alternativa. Correo y copiar aparecen solo si el envío falla. */
      if (wa) { wa.className = 'btn-line'; wa.insertAdjacentHTML('beforebegin', '<span class="send-alt"></span>'); }
      if (em) em.className = 'btn-line';
      rescue(false);
    }
    paintPay();
    var alt = row.querySelector('.send-alt'); if (alt) alt.textContent = t('sendAlt');
    $('#formNote').textContent = t('dNoteQuick');
    $('#formNote').classList.remove('is-ok', 'is-error');
    lastSend = 'direct';
  }
  /* Correo y copiar: el plan de respaldo cuando el envío no se pudo confirmar */
  function rescue(on) {
    var em = form.querySelector('[data-send="email"]');
    if (em) em.hidden = !on || !I.correo;
    $('#qfCopy').hidden = !on;
  }
  function note(text, ok) {
    $('#formNote').textContent = text;
    $('#formNote').classList.toggle('is-ok', ok === true);
    $('#formNote').classList.toggle('is-error', ok === false);
  }
  /* Solicitud recibida: número de la cotización y enlace a su página. Con «pagar», abre Webpay de inmediato. */
  function showDone(res, mail, pay) {
    var c = res.cotizacion, box = $('#qfListo');
    box.innerHTML = '<h3>' + esc(t('okTitulo')) + '</h3><p>' + esc(t('okFolio')) + ' <strong>' + esc(c.folio) + '</strong></p>' +
      '<p>' + esc(E.mensaje(res, mail)) + '</p>' +
      '<div class="send-row"><a class="btn" href="cotizacion/#' + esc(c.id) + '"><span>' + esc(t(pay ? 'okPagar' : 'okVer')) + '</span></a><button class="btn-line" type="button" id="qfOtra">' + esc(t('okOtra')) + '</button></div>' +
      '<p class="form-note" id="qfAbriendo" role="status"></p>';
    form.hidden = true; box.hidden = false;
    box.focus({ preventScroll: true });
    $('#cotizar').scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    if (pay) {
      var say = $('#qfAbriendo');
      say.textContent = t('abriendoWebpay');
      I.webpay.llamar({ action: 'pagar', id: c.id }).then(I.webpay.abrir).catch(function () { say.classList.add('is-error'); say.textContent = t('errWebpay'); });
      I.track('pago_iniciado', { plan: topicName() });
    } else if (c.pagable) I.webpay.disponible().then(function (on) { if (on) $('.btn span', box).textContent = t('okPagar'); });
  }
  function sendDirect(v, d, btn, pay) {
    var sName = topicName(), q = quote();
    var datos = {
      tipo: 'rapida', nombre: v.name, correo: d.correo, telefono: d.telefono, sitio_web: d.sitio_web,
      servicio: sName, presupuesto: budget(), seleccion: q ? q.datos() : undefined,
      resumen: I.plain(quickText(v.name, v.message))
    };
    E.ocupado(btn, true);
    note(t('dSending'));
    E.enviar(datos).then(function (res) {
      E.ocupado(btn, false);
      if (res.ok && res.cotizacion) { note(''); showDone(res, d.correo, pay && res.cotizacion.pagable); }
      else note(E.mensaje(res, d.correo), res.ok);
      rescue(!res.ok);
      I.track('cotizacion_solicitada', { tipo: 'rapida', canal: 'envio_directo', servicio: sName, verificada: res.ok });
      if (res.ok) { $('#message').value = ''; try { sessionStorage.removeItem('impulse-mensaje'); } catch (e) {} $('#qf-ok').checked = false; if (quote()) I.cotizacion.enviada(); }
    });
  }

  if (form) {
    fillSelects();
    directBlock();
    var started = false;
    form.addEventListener('focusin', function () { if (!started) { started = true; I.track('cotizacion_rapida_abierta', { origen: 'formulario' }); } });
    form.addEventListener('click', function (e) { var b = e.target.closest('[data-send]'); if (b) lastSend = b.getAttribute('data-send'); });
    /* Un aviso se quita apenas el dato queda bien */
    form.addEventListener('input', function (e) {
      var el = e.target, err = document.getElementById(el.getAttribute('aria-describedby') || '');
      if (!err || el.getAttribute('aria-invalid') !== 'true') return;
      if (el.type === 'checkbox' ? el.checked : el.type === 'email' ? /^\S+@\S+\.\S{2,}$/.test(el.value.trim()) : el.type === 'tel' ? E.telefono(el.value) : el.value.trim()) { el.setAttribute('aria-invalid', 'false'); err.hidden = true; }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var send = (e.submitter && e.submitter.getAttribute('data-send')) || lastSend;
      /* Envío directo: todos los avisos a la vez y el foco en el primero */
      if (send === 'pagar' && !canPay()) send = 'direct'; /* Enter usa el primer botón, aunque esté oculto */
      var direct = send === 'direct' || send === 'pagar', d = direct ? E.leer('qf') : true, v = validQuick();
      if (!v || !d) { form.querySelector('[aria-invalid="true"]').focus(); return; }
      if (direct) { sendDirect(v, d, form.querySelector('[data-send="' + send + '"]'), send === 'pagar'); return; }
      var text = quickText(v.name, v.message);
      if (send === 'email' && I.correo) {
        location.href = I.mailUrl(t('mailSubjectQuick', { name: v.name }), text);
        $('#formNote').textContent = t('mailOpened', { mail: I.correo });
        I.track('email_click', { ubicacion: 'cotizacion_rapida' });
      } else {
        window.open(I.waUrl(text), '_blank', 'noopener,noreferrer');
        $('#formNote').textContent = t('waOpenedShort');
        I.track('whatsapp_click', { ubicacion: 'cotizacion_rapida' });
      }
      I.track('cotizacion_solicitada', { tipo: 'rapida', canal: send === 'email' ? 'correo' : 'whatsapp', servicio: topicName(), verificada: false });
    });
    $('#qfCopy').addEventListener('click', function () {
      var v = validQuick(); if (!v) return;
      I.copy(quickText(v.name, v.message)).then(function (ok) {
        $('#formNote').textContent = ok ? t('requestCopied') : t('copyFail');
        if (ok) I.track('cotizacion_copiada', { tipo: 'rapida' });
      });
    });
    I.onLang(function () { fillSelects(); directBlock(); paintQuote(); });
    $('#qfListo').addEventListener('click', function (e) {
      if (!e.target.closest('#qfOtra')) return;
      $('#qfListo').hidden = true; form.hidden = false; $('#message').focus();
    });
    /* Al volver atrás desde Webpay, el navegador puede mostrar la página tal como quedó */
    addEventListener('pageshow', function (e) { if (e.persisted && $('#qfAbriendo')) $('#qfAbriendo').textContent = ''; });
    /* El mensaje se guarda solo en esta pestaña (sin nombre ni correo), por si la página se recarga. Se borra al enviarlo. */
    var DRAFT = 'impulse-mensaje', msgEl = $('#message');
    try { if (!msgEl.value) msgEl.value = sessionStorage.getItem(DRAFT) || ''; } catch (e) {}
    msgEl.addEventListener('input', function () { try { if (msgEl.value.trim()) sessionStorage.setItem(DRAFT, msgEl.value); else sessionStorage.removeItem(DRAFT); } catch (e) {} });
    paintQuote();
    document.addEventListener('cotizacion:lista', function () { I.cotizacion.alCambiar(paintQuote); });
    form.addEventListener('click', function (e) {
      if (!e.target.closest('[data-qq-drop]')) return;
      I.cotizacion.quitar(); $('#message').focus({ preventScroll: true });
    });
  }
  /* Enlaces de otras secciones y páginas que llevan al formulario (antes abrían la cotización detallada) */
  function addNote(text) {
    var m = $('#message');
    if (m && text && m.value.indexOf(text) < 0) m.value = text + (m.value.trim() ? '\n' + m.value : '\n');
  }
  if (!I.quote) I.quote = {
    setMode: function () {},
    preselect: function (o) {
      addNote((o || {}).nota);
      var sec = document.getElementById('cotizar');
      if (sec) sec.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };
  var from = /[?&]servicios=/.test(location.search) && /[?&]proyecto=([a-z0-9-]+)/.exec(location.search);
  if (form && /[?&]servicios=/.test(location.search)) {
    if (from) addNote(t('similarTo', { p: (I.proyecto(from[1]) || {}).titulo || from[1].replace(/-/g, ' ') }));
    if (history.replaceState) history.replaceState(null, '', location.pathname + '#cotizar');
  }

  /* ---------- Solicitud de reunión ---------- */
  var cal = (I.sitio || {}).calendario || {};
  var dlg = $('#meetDialog'), mf = $('#meetForm'), meetOrigin = '';
  function meetHTML() {
    var mods = cal.modalidades || [];
    return '<p>' + esc(cal.url ? t('meetIntroCal') : t('meetIntro')) + '</p>' +
      '<fieldset class="field"><legend class="label">' + esc(t('meetMode')) + '</legend><div class="options">' +
        mods.map(function (m, i) { return '<label class="opt"><input type="radio" name="modalidad" value="' + esc(m.id) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(L(m.nombre)) + '</span></label>'; }).join('') +
      '</div></fieldset>' +
      '<div class="field"><label for="m-nombre">' + esc(t('yourName')) + '</label><input id="m-nombre" name="nombre" autocomplete="name" required aria-describedby="err-m-nombre"><p class="field-error" id="err-m-nombre" hidden>' + esc(t('nameErr')) + '</p></div>' +
      '<div class="field"><label for="m-marca">' + esc(t('brand')) + ' <small>' + esc(t('optional')) + '</small></label><input id="m-marca" name="marca" autocomplete="organization"></div>' +
      '<fieldset class="field"><legend class="label">' + esc(t('meetWhen')) + '</legend><div class="options">' +
        (cal.franjas || []).map(function (f, i) { return '<label class="opt"><input type="radio" name="franja" value="' + i + '"' + (i === (cal.franjas.length - 1) ? ' checked' : '') + '><span>' + esc(L(f)) + '</span></label>'; }).join('') +
      '</div></fieldset>' +
      '<div class="field"><label for="m-tema">' + esc(t('meetTopic')) + ' <small>' + esc(t('optional')) + '</small></label><textarea id="m-tema" name="tema" rows="3" placeholder="' + esc(t('meetTopicPh')) + '"></textarea></div>' +
      '<div class="send-row">' +
        (cal.url ? '<a class="btn" href="' + esc(cal.url) + '" target="_blank" rel="noopener noreferrer" data-meet-send="calendario">' + esc(t('meetOpenCal', { p: cal.proveedor || t('calendar') })) + ' <span class="arrow" aria-hidden="true"></span></a>' : '') +
        '<button class="' + (cal.url ? 'btn-line' : 'btn') + '" type="button" data-meet-send="whatsapp">' + esc(t('sendWa')) + (cal.url ? '' : ' <span class="arrow" aria-hidden="true"></span>') + '</button>' +
        (I.correo ? '<button class="btn-line" type="button" data-meet-send="correo">' + esc(t('sendMail')) + '</button>' : '') +
      '</div><p class="form-note" id="meetNote" role="status">' + esc(t('meetNote')) + '</p>';
  }
  function meetText() {
    var f = mf, mod = f.querySelector('input[name="modalidad"]:checked'), fr = f.querySelector('input[name="franja"]:checked');
    var modName = mod ? L(((cal.modalidades || []).filter(function (m) { return m.id === mod.value; })[0] || {}).nombre) : '';
    var lines = [t('meetHello', { name: f.nombre.value.trim() }), '',
      t('meetMode') + ': ' + modName,
      t('meetWhen') + ': ' + (fr ? L(cal.franjas[+fr.value]) : '')];
    if (f.marca.value.trim()) lines.push(t('brand') + ': ' + f.marca.value.trim());
    if (f.tema.value.trim()) lines.push(t('meetTopic') + ': ' + f.tema.value.trim());
    lines.push('', '(' + t('generatedMeet') + ')');
    return lines.join('\n');
  }
  function openMeet(origin) {
    meetOrigin = origin || '';
    mf.innerHTML = meetHTML();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    I.track('reunion_abierta', { origen: meetOrigin });
    setTimeout(function () { var i = mf.querySelector('input'); if (i) i.focus(); }, 60);
  }
  if (dlg && mf) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-meet]');
      if (b) { e.preventDefault(); if (document.body.classList.contains('menu-open') && I.closeMenu) I.closeMenu(false); openMeet(b.getAttribute('data-label')); }
    });
    mf.addEventListener('submit', function (e) { e.preventDefault(); });
    mf.addEventListener('click', function (e) {
      var b = e.target.closest('[data-meet-send]');
      if (!b) return;
      var canal = b.getAttribute('data-meet-send');
      if (canal === 'calendario') { I.track('reunion_solicitada', { canal: 'calendario', origen: meetOrigin, verificada: false }); return; }
      var name = mf.nombre.value.trim(), ok = name.length > 1;
      mf.nombre.setAttribute('aria-invalid', String(!ok)); $('#err-m-nombre').hidden = ok;
      if (!ok) { mf.nombre.focus(); return; }
      if (canal === 'whatsapp') window.open(I.waUrl(meetText()), '_blank', 'noopener,noreferrer');
      else location.href = I.mailUrl(t('mailSubjectMeet', { name: name }), meetText());
      $('#meetNote').textContent = canal === 'whatsapp' ? t('waOpenedShort') : t('mailOpened', { mail: I.correo });
      I.track('reunion_solicitada', { canal: canal, origen: meetOrigin, verificada: false });
    });
  }
  I.openMeet = openMeet;
})();
