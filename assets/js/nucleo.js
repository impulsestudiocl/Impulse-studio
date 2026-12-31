/* =====================================================================
   NÚCLEO · idioma, utilidades, contacto (WhatsApp / correo), copiar,
   compartir y avisos. Lo usan todos los demás módulos.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var root = document.documentElement;
  var sitio = I.sitio || {};
  var TX = I.textos || { en: {}, ui: {} };
  var LANGS = sitio.idiomas || ['es', 'en'];

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  I.util = { esc: esc, pad: pad, $: $, $$: $$ };
  I.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- idioma ---------- */
  function initialLang() {
    var m = /[?&]lang=(es|en)\b/.exec(location.search), l = m ? m[1] : null;
    /* El idioma pedido en la dirección se recuerda: la cotización y las condiciones se abren igual */
    try { if (l) localStorage.setItem('impulse-lang', l); else l = localStorage.getItem('impulse-lang'); } catch (e) {}
    return LANGS.indexOf(l) > -1 ? l : LANGS[0];
  }
  I.lang = initialLang();

  /* Texto localizado: acepta 'texto' o { es, en } */
  I.L = function (v, lang) {
    if (v == null) return '';
    if (typeof v === 'object' && !Array.isArray(v)) return v[lang || I.lang] != null ? v[lang || I.lang] : (v.es != null ? v.es : '');
    return v;
  };
  /* Cadenas de interfaz con variables: I.t('clave', { n: 3 }) */
  I.t = function (key, vars) {
    var e = (TX.ui || {})[key], s = e ? (e[I.lang] != null ? e[I.lang] : e.es) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };

  /* Pesos chilenos, igual en todas las páginas */
  I.dinero = function (n) { return I.lang === 'en' ? 'CLP ' + n.toLocaleString('en-US') : '$' + n.toLocaleString('es-CL'); };
  /* La primera mitad, sin decimales. La función «webpay» de Supabase hace la misma cuenta. */
  I.anticipo = function (total) { return Math.floor(total / 2); };

  var originals = new Map(), attrOriginals = new Map(), listeners = [];
  function applyStatic() {
    var en = I.lang === 'en', dict = TX.en || {};
    $$('[data-i18n]').forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      var key = el.getAttribute('data-i18n');
      var html = en && dict[key] != null ? dict[key] : originals.get(el);
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'), attr = p[0].trim(), key = (p[1] || '').trim(), id = attr;
        var store = attrOriginals.get(el) || {};
        if (!(id in store)) { store[id] = el.getAttribute(attr) || ''; attrOriginals.set(el, store); }
        el.setAttribute(attr, en && dict[key] != null ? dict[key] : store[id]);
      });
    });
    root.lang = en ? 'en' : 'es-CL';
    $$('[data-lang-label]').forEach(function (s) { s.textContent = en ? 'ES' : 'EN'; });
    /* título y descripción de la página */
    var meta = I.pageMeta ? I.pageMeta[I.lang] : (document.body.getAttribute('data-page') === 'inicio' && TX.meta ? TX.meta[I.lang] : null);
    if (meta) {
      if (meta.title) document.title = meta.title;
      var d = $('meta[name="description"]'); if (d && meta.description) d.setAttribute('content', meta.description);
    }
  }
  /* Deja que el botón responda en pantalla y recién después hace el trabajo pesado (celulares lentos) */
  I.despues = function (fn) { requestAnimationFrame(function () { setTimeout(fn, 0); }); };
  I.onLang = function (fn) { listeners.push(fn); };
  I.setLang = function (l) {
    if (LANGS.indexOf(l) < 0 || l === I.lang) return;
    I.lang = l;
    try { localStorage.setItem('impulse-lang', l); } catch (e) {}
    if (/[?&]lang=/.test(location.search) && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search.replace(/([?&])lang=(es|en)&?/, '$1').replace(/[?&]$/, '') + location.hash);
    }
    applyStatic();
    listeners.forEach(function (fn) { try { fn(l); } catch (e) { if (window.console) console.error(e); } });
    I.track && I.track('idioma_cambiado', { idioma: l });
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang-toggle]');
    if (b) I.despues(function () { I.setLang(I.lang === 'en' ? 'es' : 'en'); });
  });

  /* ---------- contacto ---------- */
  var wa = sitio.whatsapp || {};
  I.correo = sitio.correo || '';
  I.waUrl = function (text) {
    var base = 'https://wa.me/' + (wa.numero || '');
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  };
  I.mailUrl = function (subject, body) {
    var q = [];
    if (subject) q.push('subject=' + encodeURIComponent(subject));
    if (body) q.push('body=' + encodeURIComponent(body));
    return 'mailto:' + I.correo + (q.length ? '?' + q.join('&') : '');
  };
  /* Texto plano para correo (sin el formato *negrita* de WhatsApp) */
  I.plain = function (t) { return String(t).replace(/\*([^*\n]+)\*/g, '$1'); };

  function emailRow(el) {
    if (!I.correo) { el.hidden = true; return; }
    var label = el.getAttribute('data-email-row') || '';
    var copy = '<button class="copy-btn" type="button" data-copy="' + esc(I.correo) + '" data-copy-ok="' + esc(I.t('emailCopied')) + '" aria-label="' + esc(I.t('copyEmail')) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg><span>' + esc(I.t('copy')) + '</span></button>';
    var link = '<a href="mailto:' + esc(I.correo) + '" data-track="email_click" data-label="' + esc(label) + '">';
    if (el.hasAttribute('data-card')) {
      el.innerHTML = link + '<span class="cc-k">' + esc(I.t('email')) + '</span><span class="cc-v">' + esc(I.correo) + '</span></a>' + copy;
    } else if (el.hasAttribute('data-compact')) {
      el.innerHTML = link + '<span class="dot" aria-hidden="true"></span>' + esc(I.t('email')) + '</a>' + copy;
    } else {
      el.innerHTML = link + esc(I.correo) + '</a>' + copy;
    }
    el.hidden = false;
  }
  function renderContact() {
    $$('[data-wa]').forEach(function (a) {
      a.href = I.waUrl(I.L(wa.saludo));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    $$('[data-wa-visible]').forEach(function (s) { s.textContent = wa.visible || ''; });
    $$('[data-email-row]').forEach(emailRow);
    $$('[data-email-or]').forEach(function (s) {
      s.innerHTML = I.correo ? ' ' + esc(I.t('orWriteTo')) + ' <a class="link" href="mailto:' + esc(I.correo) + '" data-track="email_click" data-label="' + esc(s.getAttribute('data-email-or')) + '">' + esc(I.correo) + '</a>' : '';
    });
    $$('[data-needs-email]').forEach(function (b) { b.hidden = !I.correo; });
  }
  I.renderContact = renderContact;

  /* ---------- copiar ---------- */
  I.copy = function (text) {
    return new Promise(function (resolve) {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        ta.remove(); resolve(ok);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      else fallback();
    });
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    I.copy(b.getAttribute('data-copy')).then(function (ok) {
      I.toast(ok ? (b.getAttribute('data-copy-ok') || I.t('copied')) : I.t('copyFail'));
      if (ok) { b.classList.add('is-done'); setTimeout(function () { b.classList.remove('is-done'); }, 1600); }
    });
    I.track && I.track('email_copiado', { ubicacion: (b.closest('[data-email-row]') || {}).getAttribute ? b.closest('[data-email-row]').getAttribute('data-email-row') : '' });
  });

  /* ---------- aviso breve ---------- */
  var toastTimer;
  I.toast = function (msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  };

  /* ---------- compartir (Web Share API con alternativa) ---------- */
  I.share = function (data, origin) {
    I.track && I.track('contenido_compartido', { origen: origin || '', metodo: navigator.share ? 'nativo' : 'copiar' });
    if (navigator.share) {
      return navigator.share(data).catch(function () {});
    }
    var text = (data.text ? data.text + '\n' : '') + (data.url || '');
    return I.copy(text).then(function (ok) { I.toast(ok ? I.t('linkCopied') : I.t('copyFail')); });
  };

  /* ---------- datos ---------- */
  I.serviciosActivos = function () { return (I.servicios || []).filter(function (s) { return s.activo; }); };
  I.servicio = function (id) { return (I.servicios || []).filter(function (s) { return s.id === id; })[0]; };
  I.proyecto = function (id) { return (I.proyectos || []).filter(function (p) { return p.id === id; })[0]; };
  I.categoria = function (id) { return (I.categoriasProyecto || []).filter(function (c) { return c.id === id; })[0]; };
  I.urlProyecto = function (id) { return 'proyectos/' + id + '/'; };
  I.urlAbs = function (path) { return (sitio.dominio || (location.origin + '/')) + (path || ''); };

  /* Arranque */
  applyStatic();
  renderContact();
  I.onLang(renderContact);
  root.classList.remove('i18n-wait');
})();
