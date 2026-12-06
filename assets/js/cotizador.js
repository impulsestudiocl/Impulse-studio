/* =====================================================================
   COTIZADOR GUIADO · 6 etapas → resumen → WhatsApp
   - Las respuestas se guardan en sessionStorage (solo esta pestaña/sesión).
   - Nada se envía sin que la persona presione «Enviar por WhatsApp».
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var C = I.cotizador || {};
  var esc = I.util.esc;
  var app = document.getElementById('quoteApp');
  if (!app) return;

  var KEY = 'impulse-cotizacion';
  var STEPS = ['Servicios', 'Modalidad', 'Detalles', 'Presupuesto', 'Contacto', 'Resumen'];
  var state = load() || fresh();
  var opened = false;

  function fresh() {
    return { step: 0, servicios: [], colaboracion: '', respuestas: {}, presupuesto: '', nombre: '', marca: '', fecha: '', medio: 'WhatsApp', correo: '', telefono: '', info: '' };
  }
  function load() { try { var s = JSON.parse(sessionStorage.getItem(KEY)); return s && typeof s.step === 'number' ? s : null; } catch (e) { return null; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function services() { return I.serviciosActivos(); }
  function serviceName(id) { var s = services().filter(function (x) { return x.id === id; })[0]; return s ? s.nombre : id; }
  function colabName(id) { var c = (C.colaboracion || []).filter(function (x) { return x.id === id; })[0]; return c ? c.nombre : ''; }

  /* ---------- plantillas ---------- */
  function opt(type, name, value, checked, label, small, big) {
    return '<label class="opt' + (big ? ' big' : '') + '"><input type="' + type + '" name="' + esc(name) + '" value="' + esc(value) + '"' + (checked ? ' checked' : '') + '>' +
      '<span>' + (big ? '<b>' + esc(label) + '</b>' : esc(label)) + (small ? '<small>' + esc(small) + '</small>' : '') + '</span></label>';
  }

  function stepHTML(n) {
    var h = '';
    if (n === 0) {
      h = '<fieldset><legend tabindex="-1">¿Qué necesitas?</legend><p class="q-help">Elige uno o varios servicios.</p><div class="options big">' +
        services().map(function (s) { return opt('checkbox', 'servicios', s.id, state.servicios.indexOf(s.id) > -1, s.nombre, s.entregables.join(' · '), true); }).join('') +
        '</div></fieldset>';
    } else if (n === 1) {
      h = '<fieldset><legend tabindex="-1">¿Cómo quieres trabajar?</legend><p class="q-help">Elige la modalidad que más se acerque. Si no lo sabes, no hay problema.</p><div class="options big">' +
        (C.colaboracion || []).map(function (c) { return opt('radio', 'colaboracion', c.id, state.colaboracion === c.id, c.nombre, c.detalle, true); }).join('') +
        '</div></fieldset>';
    } else if (n === 2) {
      h = '<div><h3 tabindex="-1">Cuéntanos un poco más</h3><p class="q-help">Responde solo lo que sepas: todo es opcional y nos ayuda a preparar una propuesta más precisa.</p>';
      state.servicios.forEach(function (sid) {
        var qs = (C.preguntas || {})[sid] || [];
        if (!qs.length) return;
        var ans = state.respuestas[sid] || {};
        h += '<p class="q-group-title">' + esc(serviceName(sid)) + '</p>';
        qs.forEach(function (q) {
          var name = sid + '__' + q.id, cur = ans[q.id];
          h += '<fieldset class="q-group"><legend class="q-sub">' + esc(q.texto) + (q.tipo === 'multiple' ? ' <small>(puedes elegir varias)</small>' : '') + '</legend><div class="options">' +
            q.opciones.map(function (o) {
              var on = q.tipo === 'multiple' ? (cur || []).indexOf(o) > -1 : cur === o;
              return opt(q.tipo === 'multiple' ? 'checkbox' : 'radio', name, o, on, o);
            }).join('') + '</div></fieldset>';
        });
      });
      h += '</div>';
    } else if (n === 3) {
      h = '<fieldset><legend tabindex="-1">Presupuesto orientativo</legend><p class="q-help">Es solo una referencia para proponerte algo realista. No es un precio oficial ni una cotización definitiva.</p><div class="options big">' +
        (C.presupuestos || []).map(function (p) { return opt('radio', 'presupuesto', p, state.presupuesto === p, p, '', true); }).join('') +
        '</div></fieldset>';
    } else if (n === 4) {
      h = '<div><h3 tabindex="-1">Plazos y contacto</h3><p class="q-help">Solo lo necesario para responderte.</p><div class="fields">' +
        field('q-nombre', 'Tu nombre', '<input id="q-nombre" name="nombre" autocomplete="name" required value="' + esc(state.nombre) + '">', 'Escribe tu nombre (mínimo 2 letras).') +
        field('q-marca', 'Marca o empresa <small>(opcional)</small>', '<input id="q-marca" name="marca" autocomplete="organization" value="' + esc(state.marca) + '">') +
        field('q-fecha', 'Fecha estimada', '<select id="q-fecha" name="fecha"><option value="">Selecciona una opción</option>' +
          (C.fechas || []).map(function (f) { return '<option' + (state.fecha === f ? ' selected' : '') + '>' + esc(f) + '</option>'; }).join('') + '</select>') +
        '<fieldset class="field"><legend class="label">Medio de contacto preferido</legend><div class="options">' +
          (C.mediosContacto || []).map(function (m) { return opt('radio', 'medio', m, state.medio === m, m); }).join('') + '</div></fieldset>' +
        '<div class="field full" id="wrap-correo"' + (state.medio === 'Correo electrónico' ? '' : ' hidden') + '>' +
          '<label for="q-correo">Correo electrónico</label><input id="q-correo" name="correo" type="email" autocomplete="email" value="' + esc(state.correo) + '" aria-describedby="err-q-correo"><p class="field-error" id="err-q-correo" hidden>Escribe un correo válido.</p></div>' +
        '<div class="field full" id="wrap-telefono"' + (state.medio === 'Llamada telefónica' ? '' : ' hidden') + '>' +
          '<label for="q-telefono">Teléfono de contacto</label><input id="q-telefono" name="telefono" type="tel" autocomplete="tel" inputmode="tel" value="' + esc(state.telefono) + '" aria-describedby="err-q-telefono"><p class="field-error" id="err-q-telefono" hidden>Escribe un teléfono válido (al menos 8 dígitos).</p></div>' +
        field('q-info', 'Información adicional <small>(opcional)</small>', '<textarea id="q-info" name="info" rows="4" placeholder="Referencias, objetivos, enlaces a tus redes…">' + esc(state.info) + '</textarea>', '', true) +
        '</div></div>';
    } else {
      h = '<div><h3 tabindex="-1">Tu solicitud está lista</h3><p class="q-help">Revisa el resumen. Puedes editar cualquier respuesta antes de enviarla.</p><dl class="summary">' +
        row('Servicios', state.servicios.map(serviceName).join(', '), 0) +
        row('Modalidad', colabName(state.colaboracion), 1) +
        row('Detalles', detailsText() || 'Sin detalles adicionales', 2) +
        row('Presupuesto', state.presupuesto, 3) +
        row('Fecha estimada', state.fecha || 'No indicada', 4) +
        row('Contacto', contactText(), 4) +
        (state.info ? row('Información adicional', state.info, 4) : '') +
        '</dl><div class="summary-actions">' +
        '<a class="btn magnetic" id="q-send" href="' + esc(I.waUrl(summaryText())) + '" target="_blank" rel="noopener noreferrer">Enviar por WhatsApp <span class="arrow" aria-hidden="true">↗</span></a>' +
        '<button class="btn-line" type="button" id="q-copy">Copiar solicitud</button>' +
        '<button class="btn-line" type="button" id="q-reset">Empezar de nuevo</button>' +
        '</div><p class="q-disclaimer" id="q-status" role="status">Se abrirá WhatsApp con este resumen listo para enviar al ' + esc((I.sitio.whatsapp || {}).visible || '') + '. Los rangos de presupuesto son orientativos.</p></div>';
    }
    return h;
  }
  function field(id, label, control, error, full) {
    return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + label + '</label>' + control.replace('<input id="' + id + '"', '<input id="' + id + '" aria-describedby="err-' + id + '"') +
      (error ? '<p class="field-error" id="err-' + id + '" hidden>' + esc(error) + '</p>' : '') + '</div>';
  }
  function row(label, value, step) {
    return '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd><button class="edit" type="button" data-goto="' + step + '">Editar<span class="sr-only"> ' + esc(label) + '</span></button></div>';
  }

  function detailsText() {
    var out = [];
    state.servicios.forEach(function (sid) {
      var ans = state.respuestas[sid] || {}, qs = (C.preguntas || {})[sid] || [], parts = [];
      qs.forEach(function (q) {
        var v = ans[q.id];
        if (v && (!Array.isArray(v) || v.length)) parts.push(q.texto.replace(/[¿?]/g, '') + ': ' + (Array.isArray(v) ? v.join(', ') : v));
      });
      if (parts.length) out.push(serviceName(sid) + '\n  - ' + parts.join('\n  - '));
    });
    return out.join('\n');
  }
  function contactText() {
    var t = state.nombre + (state.marca ? ' · ' + state.marca : '') + '\nPrefiere: ' + state.medio;
    if (state.medio === 'Correo electrónico' && state.correo) t += ' (' + state.correo + ')';
    if (state.medio === 'Llamada telefónica' && state.telefono) t += ' (' + state.telefono + ')';
    return t;
  }
  function summaryText() {
    var L = [];
    L.push('Hola, Impulse Studio. Quiero solicitar una cotización.');
    L.push('');
    L.push('*Servicios:* ' + state.servicios.map(serviceName).join(', '));
    L.push('*Modalidad:* ' + colabName(state.colaboracion));
    var d = detailsText();
    if (d) { L.push('*Detalles:*'); L.push(d); }
    L.push('*Presupuesto orientativo:* ' + state.presupuesto);
    L.push('*Fecha estimada:* ' + (state.fecha || 'No indicada'));
    L.push('*Nombre:* ' + state.nombre);
    if (state.marca) L.push('*Marca o empresa:* ' + state.marca);
    var medio = state.medio;
    if (medio === 'Correo electrónico' && state.correo) medio += ' (' + state.correo + ')';
    if (medio === 'Llamada telefónica' && state.telefono) medio += ' (' + state.telefono + ')';
    L.push('*Contacto preferido:* ' + medio);
    if (state.info) { L.push('*Información adicional:* ' + state.info); }
    L.push('');
    L.push('(Solicitud generada con el cotizador del sitio web)');
    return L.join('\n');
  }

  /* ---------- lectura y validación ---------- */
  function readStep(n) {
    var form = app.querySelector('.q-body');
    if (n === 0) state.servicios = [].map.call(form.querySelectorAll('input[name="servicios"]:checked'), function (i) { return i.value; });
    if (n === 1) { var c = form.querySelector('input[name="colaboracion"]:checked'); state.colaboracion = c ? c.value : ''; }
    if (n === 2) {
      state.servicios.forEach(function (sid) {
        var qs = (C.preguntas || {})[sid] || [], ans = {};
        qs.forEach(function (q) {
          var ins = form.querySelectorAll('input[name="' + sid + '__' + q.id + '"]:checked');
          if (q.tipo === 'multiple') ans[q.id] = [].map.call(ins, function (i) { return i.value; });
          else if (ins[0]) ans[q.id] = ins[0].value;
        });
        state.respuestas[sid] = ans;
      });
    }
    if (n === 3) { var p = form.querySelector('input[name="presupuesto"]:checked'); state.presupuesto = p ? p.value : ''; }
    if (n === 4) {
      ['nombre', 'marca', 'correo', 'telefono', 'info'].forEach(function (k) { var el = form.querySelector('[name="' + k + '"]'); if (el) state[k] = el.value.trim(); });
      var f = form.querySelector('[name="fecha"]'); state.fecha = f ? f.value : '';
      var m = form.querySelector('input[name="medio"]:checked'); state.medio = m ? m.value : 'WhatsApp';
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
    if (n === 0 && !state.servicios.length) return fail('Elige al menos un servicio para continuar.', app.querySelector('input[name="servicios"]'));
    if (n === 1 && !state.colaboracion) return fail('Elige una modalidad (puedes marcar «Todavía no lo tengo definido»).', app.querySelector('input[name="colaboracion"]'));
    if (n === 3 && !state.presupuesto) return fail('Elige un rango orientativo o «Presupuesto por definir».', app.querySelector('input[name="presupuesto"]'));
    if (n === 4) {
      var ok = true, first = null;
      if (!fieldError('q-nombre', state.nombre.length < 2)) { ok = false; first = first || 'q-nombre'; }
      if (state.medio === 'Correo electrónico' && !fieldError('q-correo', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.correo))) { ok = false; first = first || 'q-correo'; }
      if (state.medio === 'Llamada telefónica' && !fieldError('q-telefono', (state.telefono.replace(/\D/g, '').length < 8))) { ok = false; first = first || 'q-telefono'; }
      if (!ok) return fail('Revisa los campos marcados.', document.getElementById(first));
    }
    return true;
  }

  /* ---------- navegación ---------- */
  function render(dir) {
    var n = state.step;
    var progress = STEPS.map(function (s, i) {
      var cls = i < n ? 'done' : (i === n ? 'current' : '');
      return '<li class="' + cls + '"' + (i === n ? ' aria-current="step"' : '') + '><span>' + I.util.pad(i + 1) + '</span><em>' + s + '</em></li>';
    }).join('');
    app.innerHTML =
      '<ol class="q-progress" aria-label="Progreso del cotizador">' + progress + '</ol>' +
      '<form class="q-body" novalidate><div class="q-step' + (dir < 0 ? ' back' : '') + '">' + stepHTML(n) + '</div><p class="q-error" role="alert" hidden></p></form>' +
      (n < 5 ? '<div class="q-nav"><button class="q-back" type="button" data-q="back"' + (n === 0 ? ' disabled' : '') + '>← Atrás</button>' +
        '<span class="q-count">Paso ' + (n + 1) + ' de ' + STEPS.length + ' · ' + STEPS[n] + '</span>' +
        '<button class="btn btn-sm" type="button" data-q="next">' + (n === 4 ? 'Ver resumen' : 'Continuar') + ' <span class="arrow" aria-hidden="true">→</span></button></div>' : '');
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
      if (top < 0 || top > window.innerHeight * .5) app.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }
  function next() {
    readStep(state.step);
    if (!validate(state.step)) return;
    var to = state.step + 1;
    if (to === 2 && !state.servicios.some(function (s) { return ((C.preguntas || {})[s] || []).length; })) to = 3;
    go(to);
  }
  function back() {
    readStep(state.step);
    var to = state.step - 1;
    if (to === 2 && !state.servicios.some(function (s) { return ((C.preguntas || {})[s] || []).length; })) to = 1;
    go(to);
  }

  function markOpened(origin) {
    if (opened) return;
    opened = true;
    I.track('cotizador_abierto', { origen: origin || 'seccion' });
  }

  app.addEventListener('click', function (e) {
    var t = e.target.closest('[data-q], [data-goto], #q-copy, #q-reset, #q-send');
    if (!t) return;
    markOpened('interaccion');
    if (t.getAttribute('data-q') === 'next') next();
    else if (t.getAttribute('data-q') === 'back') back();
    else if (t.hasAttribute('data-goto')) go(+t.getAttribute('data-goto'));
    else if (t.id === 'q-send') {
      I.track('cotizacion_completada', { servicios: state.servicios.join(','), presupuesto: state.presupuesto, modalidad: state.colaboracion });
      document.getElementById('q-status').textContent = 'WhatsApp se abrió con tu solicitud. Si no se abrió, usa «Copiar solicitud» y envíala al ' + ((I.sitio.whatsapp || {}).visible || '') + '.';
    } else if (t.id === 'q-copy') {
      var txt = summaryText(), status = document.getElementById('q-status');
      var done = function () { status.textContent = 'Solicitud copiada al portapapeles.'; I.track('cotizacion_copiada', {}); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
      else fallback();
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { status.textContent = 'No se pudo copiar automáticamente. Selecciona y copia el texto del resumen.'; }
        ta.remove();
      }
    } else if (t.id === 'q-reset') {
      state = fresh(); save(); go(0);
    }
  });
  app.addEventListener('change', function (e) {
    markOpened('interaccion');
    if (e.target.name === 'medio') {
      document.getElementById('wrap-correo').hidden = e.target.value !== 'Correo electrónico';
      document.getElementById('wrap-telefono').hidden = e.target.value !== 'Llamada telefónica';
    }
    if (state.step < 5) readStep(state.step);
  });
  app.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && state.step < 5) { e.preventDefault(); next(); }
  });
  app.addEventListener('submit', function (e) { e.preventDefault(); next(); });

  /* ---------- API pública: preselección desde servicios y planes ---------- */
  I.quote = {
    preselect: function (opts) {
      opts = opts || {};
      if (opts.servicio && state.servicios.indexOf(opts.servicio) < 0) state.servicios.push(opts.servicio);
      if (opts.colaboracion) state.colaboracion = opts.colaboracion;
      markOpened(opts.origen || 'boton');
      var target = opts.servicio ? (state.colaboracion ? 2 : 1) : (opts.colaboracion ? 0 : state.step);
      if (opts.colaboracion && !opts.servicio && state.servicios.length) target = 2;
      state.step = target;
      save();
      render(1);
      var sec = document.getElementById('cotizar');
      sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      setTimeout(function () { var h = app.querySelector('legend[tabindex], h3[tabindex]'); if (h) h.focus({ preventScroll: true }); }, 700);
    }
  };

  render(1);
})();
