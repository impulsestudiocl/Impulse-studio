/* =====================================================================
   COTIZADOR DETALLADO · 6 etapas → resumen → WhatsApp o correo
   - Respuestas en sessionStorage (solo esta pestaña).
   - Por defecto nada se envía: se abre WhatsApp o la aplicación de correo
     de la persona con el mensaje listo, y ella decide si lo envía.
   - Si config/sitio.js → envioDirecto está activo, el resumen también
     puede enviarse directo (guarda + correo al equipo + confirmación).
   - También gestiona el selector «rápida / detallada».
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var C = I.cotizador || {};
  var esc = I.util.esc, L = I.L, t = I.t, $ = I.util.$, $$ = I.util.$$;
  var E = I.envio || {};
  var app = document.getElementById('quoteApp');
  if (!app) return;

  var KEY = 'impulse-cotizacion-v21';
  var STEP_KEYS = ['stServices', 'stMode', 'stDetails', 'stBudget', 'stContact', 'stSummary'];
  var state = load() || fresh();
  var opened = false;

  function fresh() {
    return { step: 0, servicios: [], colaboracion: '', respuestas: {}, presupuesto: -1, nombre: '', marca: '', fecha: -1, medio: 'whatsapp', correo: '', telefono: '', info: '', nota: '' };
  }
  function load() { try { var s = JSON.parse(sessionStorage.getItem(KEY)); return s && typeof s.step === 'number' ? s : null; } catch (e) { return null; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function services() { return I.serviciosActivos(); }
  function serviceName(id) { var s = I.servicio(id); return s ? L(s.nombre) : id; }
  function colabName(id) { var c = (C.colaboracion || []).filter(function (x) { return x.id === id; })[0]; return c ? L(c.nombre) : ''; }
  function medioName(id) { var m = (C.mediosContacto || []).filter(function (x) { return x.id === id; })[0]; return m ? L(m.nombre) : ''; }
  function budgetName() { return state.presupuesto > -1 && C.presupuestos[state.presupuesto] ? L(C.presupuestos[state.presupuesto]) : ''; }
  function fechaName() { return state.fecha > -1 && C.fechas[state.fecha] ? L(C.fechas[state.fecha]) : t('notGiven'); }

  /* ---------- plantillas ---------- */
  function opt(type, name, value, checked, label, small, big) {
    return '<label class="opt' + (big ? ' big' : '') + '"><input type="' + type + '" name="' + esc(name) + '" value="' + esc(value) + '"' + (checked ? ' checked' : '') + '>' +
      '<span>' + (big ? '<b>' + esc(label) + '</b>' : esc(label)) + (small ? '<small>' + esc(small) + '</small>' : '') + '</span></label>';
  }
  function stepHTML(n) {
    var h = '';
    if (n === 0) {
      h = '<fieldset><legend tabindex="-1">' + esc(t('qWhat')) + '</legend><p class="q-help">' + esc(t('qWhatHelp')) + '</p>' +
        (state.nota ? '<p class="q-from">' + esc(state.nota) + '</p>' : '') + '<div class="options big">' +
        services().map(function (s) { return opt('checkbox', 'servicios', s.id, state.servicios.indexOf(s.id) > -1, L(s.nombre), (s.entregables || []).map(L).join(' · '), true); }).join('') +
        '</div></fieldset>';
    } else if (n === 1) {
      h = '<fieldset><legend tabindex="-1">' + esc(t('qHow')) + '</legend><p class="q-help">' + esc(t('qHowHelp')) + '</p><div class="options big">' +
        (C.colaboracion || []).map(function (c) { return opt('radio', 'colaboracion', c.id, state.colaboracion === c.id, L(c.nombre), L(c.detalle), true); }).join('') +
        '</div></fieldset>';
    } else if (n === 2) {
      h = '<div><h3 tabindex="-1">' + esc(t('qMore')) + '</h3><p class="q-help">' + esc(t('qMoreHelp')) + '</p>';
      state.servicios.forEach(function (sid) {
        var qs = (C.preguntas || {})[sid] || [];
        if (!qs.length) return;
        var ans = state.respuestas[sid] || {};
        h += '<p class="q-group-title">' + esc(serviceName(sid)) + '</p>';
        qs.forEach(function (q) {
          var name = sid + '__' + q.id, cur = ans[q.id];
          h += '<fieldset class="q-group"><legend class="q-sub">' + esc(L(q.texto)) + (q.tipo === 'multiple' ? ' <small>' + esc(t('chooseSeveral')) + '</small>' : '') + '</legend><div class="options">' +
            q.opciones.map(function (o, oi) {
              var on = q.tipo === 'multiple' ? (cur || []).indexOf(oi) > -1 : cur === oi;
              return opt(q.tipo === 'multiple' ? 'checkbox' : 'radio', name, oi, on, L(o));
            }).join('') + '</div></fieldset>';
        });
      });
      h += '</div>';
    } else if (n === 3) {
      h = '<fieldset><legend tabindex="-1">' + esc(t('qBudget')) + '</legend><p class="q-help">' + esc(t('qBudgetHelp')) + '</p><div class="options big">' +
        (C.presupuestos || []).map(function (p, i) { return opt('radio', 'presupuesto', i, state.presupuesto === i, L(p), '', true); }).join('') +
        '</div></fieldset>';
    } else if (n === 4) {
      h = '<div><h3 tabindex="-1">' + esc(t('qContact')) + '</h3><p class="q-help">' + esc(t('qContactHelp')) + '</p><div class="fields">' +
        field('q-nombre', t('yourName'), '<input id="q-nombre" name="nombre" autocomplete="name" required value="' + esc(state.nombre) + '">', t('nameErr')) +
        field('q-marca', t('brand') + ' <small>' + esc(t('optional')) + '</small>', '<input id="q-marca" name="marca" autocomplete="organization" value="' + esc(state.marca) + '">') +
        field('q-fecha', t('date'), '<select id="q-fecha" name="fecha"><option value="-1">' + esc(t('selectOption')) + '</option>' +
          (C.fechas || []).map(function (f, i) { return '<option value="' + i + '"' + (state.fecha === i ? ' selected' : '') + '>' + esc(L(f)) + '</option>'; }).join('') + '</select>') +
        '<fieldset class="field"><legend class="label">' + esc(t('prefContact')) + '</legend><div class="options">' +
          (C.mediosContacto || []).map(function (m) { return opt('radio', 'medio', m.id, state.medio === m.id, L(m.nombre)); }).join('') + '</div></fieldset>' +
        '<div class="field full" id="wrap-correo"' + (state.medio === 'correo' ? '' : ' hidden') + '>' +
          '<label for="q-correo">' + esc(t('yourEmail')) + '</label><input id="q-correo" name="correo" type="email" autocomplete="email" value="' + esc(state.correo) + '" aria-describedby="err-q-correo"><p class="field-error" id="err-q-correo" hidden>' + esc(t('emailErr')) + '</p></div>' +
        '<div class="field full" id="wrap-telefono"' + (state.medio === 'llamada' ? '' : ' hidden') + '>' +
          '<label for="q-telefono">' + esc(t('phone')) + '</label><input id="q-telefono" name="telefono" type="tel" autocomplete="tel" inputmode="tel" value="' + esc(state.telefono) + '" aria-describedby="err-q-telefono"><p class="field-error" id="err-q-telefono" hidden>' + esc(t('phoneErr')) + '</p></div>' +
        field('q-info', t('moreInfo') + ' <small>' + esc(t('optional')) + '</small>', '<textarea id="q-info" name="info" rows="4" placeholder="' + esc(t('moreInfoPh')) + '">' + esc(state.info) + '</textarea>', '', true) +
        '</div></div>';
    } else {
      h = '<div><h3 tabindex="-1">' + esc(t('qReady')) + '</h3><p class="q-help">' + esc(t('qReadyHelp')) + '</p><dl class="summary">' +
        row(t('sServices'), state.servicios.map(serviceName).join(', '), 0) +
        row(t('sMode'), colabName(state.colaboracion), 1) +
        row(t('sDetails'), detailsText() || t('noDetails'), 2) +
        row(t('sBudget'), budgetName(), 3) +
        row(t('date'), fechaName(), 4) +
        row(t('sContact'), contactText(), 4) +
        (state.info ? row(t('moreInfo'), state.info, 4) : '') +
        '</dl>' +
        (E.activo ? E.bloqueHTML('qd', state.correo, t('dIntroFull')) : '') +
        '<div class="summary-actions">' +
        (E.activo ? '<button class="btn" type="button" id="q-direct">' + esc(t('dSend')) + ' <span class="arrow" aria-hidden="true">→</span></button>' : '') +
        '<a class="' + (E.activo ? 'btn btn-ghost' : 'btn') + '" id="q-send" href="' + esc(I.waUrl(summaryText())) + '" target="_blank" rel="noopener noreferrer">' + esc(t('sendWa')) + ' <span class="arrow" aria-hidden="true"></span></a>' +
        (I.correo ? '<a class="' + (E.activo ? 'btn-line' : 'btn btn-ghost') + '" id="q-mail" href="' + esc(I.mailUrl(t('mailSubjectQuote') + (state.marca ? ' · ' + state.marca : ''), I.plain(summaryText()))) + '">' + esc(t('sendMail')) + ' <span class="arrow" aria-hidden="true">✉</span></a>' : '') +
        '<button class="btn-line" type="button" id="q-copy">' + esc(t('copyRequest')) + '</button>' +
        '<button class="btn-line" type="button" id="q-reset">' + esc(t('startOver')) + '</button>' +
        '</div><p class="q-disclaimer" id="q-status" role="status">' + esc(E.activo ? t('dNoteFull') : t('qSendNote', { wa: (I.sitio.whatsapp || {}).visible || '', mail: I.correo || '' })) + '</p></div>';
    }
    return h;
  }
  function field(id, label, control, error, full) {
    return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + label + '</label>' + control.replace('<input id="' + id + '"', '<input id="' + id + '" aria-describedby="err-' + id + '"') +
      (error ? '<p class="field-error" id="err-' + id + '" hidden>' + esc(error) + '</p>' : '') + '</div>';
  }
  function row(label, value, step) {
    return '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd><button class="edit" type="button" data-goto="' + step + '">' + esc(t('edit')) + '<span class="sr-only"> ' + esc(label) + '</span></button></div>';
  }

  function detailsText() {
    var out = [];
    state.servicios.forEach(function (sid) {
      var ans = state.respuestas[sid] || {}, qs = (C.preguntas || {})[sid] || [], parts = [];
      qs.forEach(function (q) {
        var v = ans[q.id];
        if (v == null || (Array.isArray(v) && !v.length)) return;
        var txt = Array.isArray(v) ? v.map(function (i) { return L(q.opciones[i]); }).join(', ') : L(q.opciones[v]);
        parts.push(L(q.texto).replace(/[¿?]/g, '') + ': ' + txt);
      });
      if (parts.length) out.push(serviceName(sid) + '\n  - ' + parts.join('\n  - '));
    });
    return out.join('\n');
  }
  function contactText() {
    var m = medioName(state.medio);
    if (state.medio === 'correo' && state.correo) m += ' (' + state.correo + ')';
    if (state.medio === 'llamada' && state.telefono) m += ' (' + state.telefono + ')';
    return state.nombre + (state.marca ? ' · ' + state.marca : '') + '\n' + t('prefers') + ': ' + m;
  }
  function summaryText() {
    var Lx = [];
    Lx.push(t('waQuoteHello'));
    Lx.push('');
    Lx.push('*' + t('sServices') + ':* ' + state.servicios.map(serviceName).join(', '));
    Lx.push('*' + t('sMode') + ':* ' + colabName(state.colaboracion));
    var d = detailsText();
    if (d) { Lx.push('*' + t('sDetails') + ':*'); Lx.push(d); }
    Lx.push('*' + t('sBudget') + ':* ' + budgetName());
    Lx.push('*' + t('date') + ':* ' + fechaName());
    Lx.push('*' + t('yourName') + ':* ' + state.nombre);
    if (state.marca) Lx.push('*' + t('brand') + ':* ' + state.marca);
    var m = medioName(state.medio);
    if (state.medio === 'correo' && state.correo) m += ' (' + state.correo + ')';
    if (state.medio === 'llamada' && state.telefono) m += ' (' + state.telefono + ')';
    Lx.push('*' + t('prefContact') + ':* ' + m);
    if (state.info) Lx.push('*' + t('moreInfo') + ':* ' + state.info);
    if (state.nota) Lx.push('*' + t('origin') + ':* ' + state.nota);
    Lx.push('');
    Lx.push('(' + t('generatedFull') + ')');
    return Lx.join('\n');
  }

  /* ---------- envío directo (assets/js/envio.js) ---------- */
  function sendDirect(btn) {
    if (!E.activo || !btn) return;
    var d = E.leer('qd'); if (!d) return;
    var st = document.getElementById('q-status');
    E.ocupado(btn, true);
    st.textContent = t('dSending');
    E.enviar({
      tipo: 'detallada', nombre: state.nombre, correo: d.correo, sitio_web: d.sitio_web,
      telefono: state.telefono, marca: state.marca,
      servicio: state.servicios.map(serviceName).join(', '), presupuesto: budgetName(),
      resumen: I.plain(summaryText())
    }).then(function (res) {
      E.ocupado(btn, false);
      st.textContent = E.mensaje(res, d.correo);
      st.classList.toggle('is-ok', res.ok);
      st.classList.toggle('is-error', !res.ok);
      I.track('cotizacion_solicitada', { tipo: 'detallada', canal: 'envio_directo', servicios: state.servicios.join(','), modalidad: state.colaboracion, verificada: res.ok });
      if (res.ok) { btn.disabled = true; btn.textContent = t('dSentBtn'); }
    });
  }

  /* ---------- lectura y validación ---------- */
  function readStep(n) {
    var form = app.querySelector('.q-body');
    if (!form) return;
    if (n === 0) state.servicios = [].map.call(form.querySelectorAll('input[name="servicios"]:checked'), function (i) { return i.value; });
    if (n === 1) { var c = form.querySelector('input[name="colaboracion"]:checked'); state.colaboracion = c ? c.value : ''; }
    if (n === 2) {
      state.servicios.forEach(function (sid) {
        var qs = (C.preguntas || {})[sid] || [], ans = {};
        qs.forEach(function (q) {
          var ins = form.querySelectorAll('input[name="' + sid + '__' + q.id + '"]:checked');
          if (q.tipo === 'multiple') ans[q.id] = [].map.call(ins, function (i) { return +i.value; });
          else if (ins[0]) ans[q.id] = +ins[0].value;
        });
        state.respuestas[sid] = ans;
      });
    }
    if (n === 3) { var p = form.querySelector('input[name="presupuesto"]:checked'); state.presupuesto = p ? +p.value : -1; }
    if (n === 4) {
      ['nombre', 'marca', 'correo', 'telefono', 'info'].forEach(function (k) { var el = form.querySelector('[name="' + k + '"]'); if (el) state[k] = el.value.trim(); });
      var f = form.querySelector('[name="fecha"]'); state.fecha = f ? +f.value : -1;
      var m = form.querySelector('input[name="medio"]:checked'); state.medio = m ? m.value : 'whatsapp';
    }
    save();
  }
  function fail(msg, el) {
    var box = app.querySelector('.q-error');
    box.textContent = msg; box.hidden = false;
    if (el) el.focus();
    return false;
  }
  function fieldError(id, bad) {
    var el = document.getElementById(id), err = document.getElementById('err-' + id);
    if (!el) return true;
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (err) err.hidden = !bad;
    return !bad;
  }
  function validate(n) {
    app.querySelector('.q-error').hidden = true;
    if (n === 0 && !state.servicios.length) return fail(t('errService'), app.querySelector('input[name="servicios"]'));
    if (n === 1 && !state.colaboracion) return fail(t('errMode'), app.querySelector('input[name="colaboracion"]'));
    if (n === 3 && state.presupuesto < 0) return fail(t('errBudget'), app.querySelector('input[name="presupuesto"]'));
    if (n === 4) {
      var ok = true, first = null;
      if (!fieldError('q-nombre', state.nombre.length < 2)) { ok = false; first = first || 'q-nombre'; }
      if (state.medio === 'correo' && !fieldError('q-correo', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.correo))) { ok = false; first = first || 'q-correo'; }
      if (state.medio === 'llamada' && !fieldError('q-telefono', (state.telefono.replace(/\D/g, '').length < 8))) { ok = false; first = first || 'q-telefono'; }
      if (!ok) return fail(t('errFields'), document.getElementById(first));
    }
    return true;
  }

  /* ---------- navegación ---------- */
  function render(dir) {
    var n = state.step;
    var progress = STEP_KEYS.map(function (k, i) {
      var cls = i < n ? 'done' : (i === n ? 'current' : '');
      return '<li class="' + cls + '"' + (i === n ? ' aria-current="step"' : '') + '><span>' + I.util.pad(i + 1) + '</span><em>' + esc(t(k)) + '</em></li>';
    }).join('');
    app.innerHTML =
      '<ol class="q-progress" aria-label="' + esc(t('qProgress')) + '">' + progress + '</ol>' +
      '<form class="q-body" novalidate><div class="q-step' + (dir < 0 ? ' back' : '') + '">' + stepHTML(n) + '</div><p class="q-error" role="alert" hidden></p></form>' +
      (n < 5 ? '<div class="q-nav"><button class="q-back" type="button" data-q="back"' + (n === 0 ? ' disabled' : '') + '>← ' + esc(t('back')) + '</button>' +
        '<span class="q-count">' + esc(t('stepOf', { n: n + 1, total: STEP_KEYS.length })) + ' · ' + esc(t(STEP_KEYS[n])) + '</span>' +
        '<button class="btn btn-sm" type="button" data-q="next">' + esc(n === 4 ? t('seeSummary') : t('continue')) + ' <span class="arrow" aria-hidden="true">→</span></button></div>' : '');
  }
  function go(to, focus) {
    var dir = to < state.step ? -1 : 1;
    state.step = Math.max(0, Math.min(5, to));
    save();
    render(dir);
    if (focus !== false) {
      var h = app.querySelector('legend[tabindex], h3[tabindex]');
      if (h) h.focus({ preventScroll: true });
      var top = app.getBoundingClientRect().top;
      var scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (top < scrollPadding || top > window.innerHeight * .5) app.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }
  function hasDetails() { return state.servicios.some(function (s) { return ((C.preguntas || {})[s] || []).length; }); }
  function next() {
    readStep(state.step);
    if (!validate(state.step)) return;
    var to = state.step + 1;
    if (to === 2 && !hasDetails()) to = 3;
    go(to);
  }
  function back() {
    readStep(state.step);
    var to = state.step - 1;
    if (to === 2 && !hasDetails()) to = 1;
    go(to);
  }
  function markOpened(origin) {
    if (opened) return;
    opened = true;
    I.track('cotizador_abierto', { origen: origin || 'seccion' });
  }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-q], [data-goto], #q-copy, #q-reset, #q-send, #q-mail, #q-direct');
    if (!el) return;
    markOpened('interaccion');
    if (el.getAttribute('data-q') === 'next') next();
    else if (el.getAttribute('data-q') === 'back') back();
    else if (el.hasAttribute('data-goto')) go(+el.getAttribute('data-goto'));
    else if (el.id === 'q-direct') sendDirect(el);
    else if (el.id === 'q-send' || el.id === 'q-mail') {
      var canal = el.id === 'q-send' ? 'whatsapp' : 'correo';
      I.track('cotizacion_solicitada', { tipo: 'detallada', canal: canal, servicios: state.servicios.join(','), modalidad: state.colaboracion, verificada: false });
      if (canal === 'whatsapp') I.track('whatsapp_click', { ubicacion: 'cotizador_detallado' }); else I.track('email_click', { ubicacion: 'cotizador_detallado' });
      document.getElementById('q-status').textContent = canal === 'whatsapp' ? t('waOpened', { wa: (I.sitio.whatsapp || {}).visible || '' }) : t('mailOpened', { mail: I.correo });
    } else if (el.id === 'q-copy') {
      I.copy(summaryText()).then(function (ok) {
        document.getElementById('q-status').textContent = ok ? t('requestCopied') : t('copyFail');
        if (ok) I.track('cotizacion_copiada', { tipo: 'detallada' });
      });
    } else if (el.id === 'q-reset') {
      state = fresh(); save(); go(0);
    }
  });
  app.addEventListener('change', function (e) {
    markOpened('interaccion');
    if (e.target.name === 'medio') {
      document.getElementById('wrap-correo').hidden = e.target.value !== 'correo';
      document.getElementById('wrap-telefono').hidden = e.target.value !== 'llamada';
    }
    if (state.step < 5) readStep(state.step);
  });
  app.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && state.step < 5) { e.preventDefault(); next(); }
    else if (e.key === 'Enter' && e.target.tagName === 'INPUT' && state.step === 5) { e.preventDefault(); if (e.target.name === 'd_email') sendDirect(document.getElementById('q-direct')); }
  });
  app.addEventListener('submit', function (e) { e.preventDefault(); next(); });

  /* ---------- selector rápida / detallada ---------- */
  var tabs = $$('[data-quote-mode]');
  function setMode(mode, focusTab) {
    tabs.forEach(function (b) {
      var on = b.getAttribute('data-quote-mode') === mode;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      if (on && focusTab) b.focus();
    });
    I.track(mode === 'rapida' ? 'cotizacion_rapida_abierta' : 'cotizador_abierto', { origen: 'selector' });
    if (mode === 'detallada') opened = true;
  }
  tabs.forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.getAttribute('data-quote-mode')); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = tabs.indexOf(b), nx = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      setMode(nx.getAttribute('data-quote-mode'), true);
    });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-quote-mode-link]');
    if (a) setMode(a.getAttribute('data-quote-mode-link'));
  });

  function scrollToQuote() {
    var sec = document.getElementById('cotizar');
    sec.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { var h = app.querySelector('legend[tabindex], h3[tabindex]'); if (h) h.focus({ preventScroll: true }); }, 700);
  }

  /* ---------- API pública: preselección (servicios, planes, diagnóstico, proyectos) ---------- */
  I.quote = {
    setMode: setMode,
    /* opts: { servicio | servicios[], colaboracion, origen, nota } */
    preselect: function (opts) {
      opts = opts || {};
      var list = opts.servicios || (opts.servicio ? [opts.servicio] : []);
      if (opts.reemplazar) state.servicios = [];
      list.forEach(function (id) { if (I.servicio(id) && I.servicio(id).activo && state.servicios.indexOf(id) < 0) state.servicios.push(id); });
      if (opts.colaboracion) state.colaboracion = opts.colaboracion;
      if (opts.nota) state.nota = opts.nota;
      markOpened(opts.origen || 'boton');
      var target = list.length ? (state.colaboracion ? (hasDetails() ? 2 : 3) : 1) : (opts.colaboracion ? 0 : state.step);
      if (opts.colaboracion && !list.length && state.servicios.length) target = hasDetails() ? 2 : 3;
      state.step = target;
      save();
      setMode('detallada');
      render(1);
      scrollToQuote();
    }
  };

  /* Preselección desde la dirección: ?servicios=video,marca#cotizar (páginas de proyectos) */
  var qs = /[?&]servicios=([a-z0-9,-]+)/.exec(location.search);
  var qp = /[?&]proyecto=([a-z0-9-]+)/.exec(location.search);
  render(1);
  if (qs) {
    var p = qp && I.proyecto(qp[1]);
    setTimeout(function () {
      I.quote.preselect({ servicios: qs[1].split(','), reemplazar: true, origen: 'url', nota: p ? t('similarTo', { p: p.titulo }) : '' });
      if (history.replaceState) history.replaceState(null, '', location.pathname + '#cotizar');
    }, 400);
  }
  I.onLang(function () { render(0); });
})();
