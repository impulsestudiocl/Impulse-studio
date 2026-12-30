/* =====================================================================
   NÚCLEO · idioma, contacto (WhatsApp y correo), copiar y avisos.
   Lo usan todas las páginas y los demás archivos.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var root = document.documentElement;
  var sitio = I.sitio || {}, TX = I.textos || { en: {}, ui: {} };

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  I.util = { esc: esc, $: $, $$: $$ };
  I.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Sin videos cuando la persona pidió menos movimiento o ahorra datos */
  I.sinVideo = I.reduce || !!(navigator.connection && navigator.connection.saveData);
  I.track = function () {}; /* lo reemplaza assets/js/analitica.js cuando hay medición */
  /* Archivos que solo se piden cuando hacen falta */
  var base = document.currentScript.src.replace(/assets\/js\/nucleo\.js.*$/, '');
  I.cargar = function (ruta) { var s = document.createElement('script'); s.src = base + ruta; document.head.appendChild(s); };
  I.ruta = function (ruta) { return base + ruta; };
  /* Lleva a una parte de la página y deja ahí el foco */
  I.irA = function (el, foco) {
    if (!el) return;
    el.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' });
    if (foco) foco.focus({ preventScroll: true });
  };
  /* Deja que el botón responda en pantalla y recién después hace el trabajo pesado */
  I.despues = function (fn) { requestAnimationFrame(function () { setTimeout(fn, 0); }); };

  /* ---------- idioma ----------
     Español: el que viene en el HTML. Inglés: config/textos.js → en (data-i18n)
     o el atributo data-en, data-en-alt y data-en-label del mismo elemento. */
  var pedido = /[?&]lang=(es|en)\b/.exec(location.search), guardado = null;
  try {
    if (pedido) localStorage.setItem('impulse-lang', pedido[1]);
    guardado = localStorage.getItem('impulse-lang');
  } catch (e) {}
  I.lang = (pedido ? pedido[1] : guardado) === 'en' ? 'en' : 'es';

  /* Texto en el idioma actual: acepta 'texto' o { es, en } */
  I.L = function (v) {
    if (v == null) return '';
    return typeof v === 'object' ? (v[I.lang] != null ? v[I.lang] : v.es) : v;
  };
  /* Textos que escribe el código: I.t('clave', { n: 3 }) */
  I.t = function (key, vars) {
    var s = I.L(TX.ui[key] || key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };

  var originales = new Map(), escuchas = [];
  /* Guarda el español la primera vez y devuelve lo que corresponde mostrar */
  function segun(el, parte, actual, ingles) {
    var o = originales.get(el) || {};
    if (!(parte in o)) { o[parte] = actual; originales.set(el, o); }
    return I.lang === 'en' && ingles != null ? ingles : o[parte];
  }
  /* Montos: data-clp="99990", o data-monto="desde" y "mitad" para el plan más barato */
  function montos() {
    if (!I.dinero) return;
    $$('[data-clp]').forEach(function (el) { el.textContent = I.dinero(Number(el.getAttribute('data-clp'))); });
    if (!I.precios) return;
    var desde = Math.min.apply(null, I.precios.planes.map(function (p) { return p.precio; }));
    $$('[data-monto]').forEach(function (el) { el.textContent = I.dinero(el.getAttribute('data-monto') === 'mitad' ? I.anticipo(desde) : desde); });
  }
  function traducir() {
    var en = TX.en || {};
    $$('[data-i18n]').forEach(function (el) {
      var html = segun(el, 'html', el.innerHTML, en[el.getAttribute('data-i18n')]);
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (par) {
        var p = par.split(':');
        el.setAttribute(p[0], segun(el, p[0], el.getAttribute(p[0]) || '', en[p[1]]));
      });
    });
    $$('[data-en]').forEach(function (el) { el.textContent = segun(el, 'html', el.textContent, el.getAttribute('data-en')); });
    $$('[data-en-alt]').forEach(function (el) { el.alt = segun(el, 'alt', el.alt, el.getAttribute('data-en-alt')); });
    $$('[data-en-label]').forEach(function (el) { el.setAttribute('aria-label', segun(el, 'aria', el.getAttribute('aria-label'), el.getAttribute('data-en-label'))); });
    montos();
    root.lang = I.lang === 'en' ? 'en' : 'es-CL';
    $$('[data-lang-label]').forEach(function (s) { s.textContent = I.lang === 'en' ? 'ES' : 'EN'; });
    /* título y descripción de la página: <body data-en-titulo="…" data-en-descripcion="…"> */
    var b = document.body, d = $('meta[name="description"]');
    if (b.dataset.enTitulo) document.title = segun(b, 'titulo', document.title, b.dataset.enTitulo);
    if (d && b.dataset.enDescripcion) d.content = segun(b, 'descripcion', d.content, b.dataset.enDescripcion);
  }
  I.onLang = function (fn) { escuchas.push(fn); };
  I.setLang = function (l) {
    if (l === I.lang) return;
    I.lang = l;
    try { localStorage.setItem('impulse-lang', l); } catch (e) {}
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.search.replace(/([?&])lang=(es|en)&?/, '$1').replace(/[?&]$/, '') + location.hash);
    traducir(); contacto();
    escuchas.forEach(function (fn) { fn(l); });
    I.track('idioma_cambiado', { idioma: l });
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-lang-toggle]')) I.despues(function () { I.setLang(I.lang === 'en' ? 'es' : 'en'); });
  });

  /* ---------- contacto ---------- */
  var wa = sitio.whatsapp || {};
  I.correo = sitio.correo || '';
  I.waUrl = function (texto) { return 'https://wa.me/' + wa.numero + (texto ? '?text=' + encodeURIComponent(texto) : ''); };
  I.mailUrl = function (asunto, cuerpo) { return 'mailto:' + I.correo + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo); };
  /* Los enlaces con data-wa abren WhatsApp; data-wa-texto agrega un mensaje */
  function contacto() {
    $$('[data-wa]').forEach(function (a) {
      var extra = a.getAttribute('data-wa-texto');
      a.href = I.waUrl(I.L(wa.saludo) + (extra ? ' ' + I.t(extra) : ''));
      a.target = '_blank'; a.rel = 'noopener noreferrer';
    });
    $$('[data-wa-visible]').forEach(function (s) { s.textContent = wa.visible || ''; });
    $$('[data-email-row]').forEach(function (el) {
      el.innerHTML = '<a href="mailto:' + esc(I.correo) + '" data-track="email_click" data-label="' + esc(el.getAttribute('data-email-row')) + '">' + esc(I.correo) + '</a>' +
        '<button class="copy-btn" type="button" data-copy="' + esc(I.correo) + '" aria-label="' + esc(I.t('copyEmail')) + '">' + esc(I.t('copy')) + '</button>';
    });
  }

  /* ---------- copiar y avisar ---------- */
  I.copy = function (texto) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return false; });
    return Promise.resolve(false);
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    I.copy(b.getAttribute('data-copy')).then(function (ok) { I.toast(I.t(ok ? 'emailCopied' : 'copyFail')); });
    I.track('email_copiado');
  });
  var reloj;
  I.toast = function (msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('ver');
    clearTimeout(reloj);
    reloj = setTimeout(function () { t.classList.remove('ver'); }, 3200);
  };

  /* ---------- medición: cualquier elemento con data-track ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) I.track(el.getAttribute('data-track'), { ubicacion: el.getAttribute('data-label') || '' });
  });

  if (I.lang === 'en') traducir(); else montos();
  contacto();
  root.classList.remove('i18n-wait');
})();
