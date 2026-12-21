/* =====================================================================
   GALERÍA DE PROYECTOS (#proyectos)
   El HTML lo arma herramientas/generar.js desde config/galeria.js.
   - Un proyecto a la vez. Se cambia con los nombres, las flechas, el
     teclado (flechas, con el foco dentro) o deslizando en celular.
     Nunca cambia sola.
   - Al cambiar, la imagen nueva se abre desde una línea al medio, como
     el corte del logo.
   - La grabación de cada proyecto se descarga solo cuando ese proyecto
     está a la vista, se reproduce una vez y queda quieta en el final.
     Con «reducir movimiento», ahorro de datos o equipos modestos se
     queda la captura.
   - También cambia los textos de la galería y de la vitrina al cambiar
     de idioma (vienen en el HTML como data-es / data-en).
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE || {};
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahorro = navigator.connection && navigator.connection.saveData;
  var clips = !reduce && !ahorro && !root.classList.contains('lite');
  var movil = window.matchMedia && matchMedia('(max-width: 700px)');

  /* ---------- idioma ---------- */
  function paintLang() {
    var en = I.lang === 'en';
    document.querySelectorAll('#proyectos [data-es], #vitrina [data-es]').forEach(function (el) {
      var v = el.getAttribute(en ? 'data-en' : 'data-es'); if (el.textContent !== v) el.textContent = v;
    });
    document.querySelectorAll('#proyectos [data-alt-es], #vitrina [data-alt-es]').forEach(function (el) {
      el.setAttribute('alt', el.getAttribute(en ? 'data-alt-en' : 'data-alt-es'));
    });
    document.querySelectorAll('.vt-open-es, .vt-open-en').forEach(function (el) { el.hidden = el.classList.contains('vt-open-es') === en; });
    document.querySelectorAll('#proyectos [data-aria-es]').forEach(function (el) {
      el.setAttribute('aria-label', el.getAttribute(en ? 'data-aria-en' : 'data-aria-es'));
    });
  }
  if (I.onLang) I.onLang(paintLang);
  if (I.lang === 'en') paintLang();

  var gl = document.getElementById('galeria');
  if (!gl || gl.classList.contains('gl-solo') && gl.querySelectorAll('.gl-item').length < 2 && !gl.querySelector('.gl-ver')) return;
  var tabs = [].slice.call(gl.querySelectorAll('[role="tab"]'));
  var items = [].slice.call(gl.querySelectorAll('.gl-item'));
  var pos = gl.querySelector('.gl-pos');
  var n = items.length, idx = 0, visible = false, timer = 0;

  /* Imágenes guardadas en data-src: se piden recién cuando hacen falta */
  function hydrate(scope) {
    if (!scope) return;
    scope.querySelectorAll('[data-src], [data-srcset]').forEach(function (el) {
      if (el.hasAttribute('data-srcset')) { el.setAttribute('srcset', el.getAttribute('data-srcset')); el.removeAttribute('data-srcset'); }
      if (el.hasAttribute('data-src')) { el.setAttribute('src', el.getAttribute('data-src')); el.removeAttribute('data-src'); }
    });
  }
  function main(item) { return item.querySelector('.gl-main'); }

  /* ---------- grabaciones ---------- */
  function clipFor(item) {
    var m = item.querySelector('.gl-media');
    var src = movil && movil.matches ? m.getAttribute('data-clip-movil') : m.getAttribute('data-clip');
    return clips ? src : '';
  }
  function play(item, again) {
    var host = main(item), src = clipFor(item);
    if (!src || host.hidden || !visible) return;
    var v = host.querySelector('video');
    if (!v || v.getAttribute('data-for') !== src) {
      if (v) v.remove();
      v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
      v.disablePictureInPicture = true;
      v.setAttribute('data-for', src);
      v.addEventListener('playing', function () { v.classList.add('listo'); });
      v.src = src;
      host.appendChild(v);
      again = true;
    }
    if (again) { try { v.currentTime = 0; } catch (e) {} }
    if (again || !v.ended) { var p = v.play(); if (p) p.catch(function () {}); }
  }
  function pauseAll() { gl.querySelectorAll('video').forEach(function (v) { v.pause(); }); }

  /* ---------- cambio de proyecto ---------- */
  function go(i, how) {
    i = (i + n) % n;
    if (i === idx) return;
    var from = items[idx], to = items[i];
    clearTimeout(timer);
    items.forEach(function (it) { if (it !== from) it.classList.remove('is-out'); });
    hydrate(main(to));
    from.classList.remove('is-on', 'is-in');
    from.classList.add('is-out');
    from.setAttribute('inert', '');
    to.removeAttribute('inert');
    to.classList.remove('is-out');
    to.classList.add('is-on');
    if (!reduce) { to.classList.remove('is-in'); void to.offsetWidth; to.classList.add('is-in'); }
    timer = setTimeout(function () { from.classList.remove('is-out'); to.classList.remove('is-in'); }, reduce ? 0 : 560);
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    idx = i;
    pos.textContent = (i + 1) + ' / ' + n;
    pauseAll();
    play(to, true);
    hydrate(main(items[(i + 1) % n]));
    if (how === 'tab') tabs[i].focus();
    if (I.track) I.track('portafolio_interaccion', { ubicacion: 'galeria', proyecto: to.id.replace('gl-', ''), accion: how || 'click' });
  }
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });
  gl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gl]');
    if (b) { go(idx + Number(b.getAttribute('data-gl')), 'flecha'); return; }
    var v = e.target.closest('.gl-ver');
    if (v) toggleView(v);
  });
  gl.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (e.target.matches('input, textarea, select')) return;
    e.preventDefault();
    go(idx + (e.key === 'ArrowRight' ? 1 : -1), e.target.getAttribute('role') === 'tab' ? 'tab' : 'teclado');
  });

  /* Deslizar en celular, sin estorbar el desplazamiento vertical ni el comparador */
  var sw = null;
  gl.querySelector('.gl-body').addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1 || e.target.closest('.compare-box')) { sw = null; return; }
    sw = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  gl.querySelector('.gl-body').addEventListener('touchend', function (e) {
    if (!sw) return;
    var dx = e.changedTouches[0].clientX - sw.x, dy = e.changedTouches[0].clientY - sw.y;
    sw = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) go(idx + (dx < 0 ? 1 : -1), 'deslizar');
  }, { passive: true });

  /* ---------- segunda vista: catálogo, tienda o antes y después ---------- */
  function toggleView(btn, force) {
    var item = btn.closest('.gl-item'), alt = item.querySelector('.gl-alt'), m = main(item);
    var on = force != null ? force : btn.getAttribute('aria-pressed') !== 'true';
    hydrate(alt);
    alt.hidden = !on; m.hidden = on;
    btn.setAttribute('aria-pressed', String(on));
    btn.querySelector('.gl-ver-a').hidden = on;
    btn.querySelector('.gl-ver-b').hidden = !on;
    if (!reduce) { alt.classList.remove('is-in'); m.classList.remove('is-in'); void alt.offsetWidth; (on ? alt : m).classList.add('is-in'); }
    if (on) pauseAll(); else play(item, false);
    if (on && I.track) I.track('portafolio_interaccion', { ubicacion: 'galeria', proyecto: item.id.replace('gl-', ''), accion: 'segunda_vista' });
  }

  /* ---------- a la vista ---------- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) { hydrate(main(items[(idx + 1) % n])); play(items[idx], false); } else pauseAll();
    }, { threshold: 0.35 }).observe(gl.querySelector('.gl-body'));
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseAll(); });
  if (movil && movil.addEventListener) movil.addEventListener('change', function () { pauseAll(); play(items[idx], true); });

  /* Enlaces antiguos: #antes-despues abre la transformación de Selvática; #cliente, Solucar Más */
  function fromHash() {
    var h = location.hash, k = -1;
    if (h === '#antes-despues') k = items.findIndex(function (it) { return it.querySelector('.gl-cmp'); });
    else if (h === '#cliente') k = items.findIndex(function (it) { return it.id === 'gl-solucar'; });
    if (k < 0) return;
    go(k, 'enlace');
    if (h === '#antes-despues') { var b = items[k].querySelector('.gl-ver'); if (b) toggleView(b, true); }
    document.getElementById('proyectos').scrollIntoView({ behavior: 'auto', block: 'start' });
  }
  window.addEventListener('hashchange', fromHash);
  if (location.hash) setTimeout(fromHash, 50);
})();
