/* Experiencia 360°: las 48 imágenes se descargan solo cuando la persona toca «Girar».
   Arrastre con dedo o mouse, flechas del teclado. Imágenes: assets/img/giro/frasco-00…47.webp */
(function () {
  'use strict';
  var N = 48, P = (window.IMPULSE || {}).precios || {}, sp = P.especial;
  var view = document.getElementById('gView'), canvas = document.getElementById('gCanvas'), poster = document.getElementById('gPoster');
  var play = document.getElementById('gPlay'), tip = document.getElementById('gTip'), langBtn = document.getElementById('gLang');
  var ctx = canvas.getContext('2d'), frames = [], at = 0, stateMsg = '', loaded = 0;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = {
    es: { play: 'Girar el frasco', size: 'Descarga 0,6 MB', loading: 'Cargando {p} %', drag: 'Arrastra hacia los lados o usa las flechas del teclado.', fail: 'No se pudo cargar. Revisa tu conexión e inténtalo de nuevo.', turn: 'Girar el frasco', deg: '{d} grados' },
    en: { play: 'Spin the bottle', size: '0.6 MB download', loading: 'Loading {p}%', drag: 'Drag sideways or use the arrow keys.', fail: 'It could not load. Check your connection and try again.', turn: 'Spin the bottle', deg: '{d} degrees',
      h1: 'Spin the product with your finger.', lead: 'Your customers see every side before buying, on any phone and with nothing to install.', from: 'From', cta: 'Quote my product',
      h2a: 'How it is made', pa: 'We prepare 48 images of the product, one per angle. As you drag, the page shows the right one. That keeps it light and working on simple devices.',
      h2b: 'What it can do', pb: 'A full turn around the product. It does not change colours or materials live: if your product needs that, we will discuss another solution.',
      h2c: 'What it costs', pc: 'Each project is quoted, because it depends on the product and the page around it. You get the price and scope in writing before we start.',
      note: 'Selvática is a concept project by Impulse Studio.', alt: 'Green Selvática bottle with a golden cap' }
  };
  var lang = 'es'; var m = /[?&]lang=(es|en)\b/.exec(location.search);
  try { lang = m ? m[1] : localStorage.getItem('impulse-lang') || 'es'; } catch (e) {}
  if (lang !== 'en') lang = 'es';
  document.querySelectorAll('[data-t]').forEach(function (el) { T.es[el.getAttribute('data-t')] = el.textContent; });
  T.es.alt = poster.alt;
  function t(k, v) { var s = T[lang][k]; for (var x in v || {}) s = s.replace('{' + x + '}', v[x]); return s; }
  function say(k, v) { stateMsg = [k, v]; tip.textContent = t(k, v); }
  function paintText() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = T[lang][el.getAttribute('data-t')]; });
    poster.alt = t('alt'); play.textContent = t('play');
    langBtn.textContent = lang === 'en' ? 'Español' : 'English'; langBtn.lang = lang === 'en' ? 'es' : 'en';
    if (sp) document.getElementById('gPrice').textContent = lang === 'en' ? 'CLP ' + sp.precio.toLocaleString('en-US') : '$' + sp.precio.toLocaleString('es-CL');
    if (stateMsg) say(stateMsg[0], stateMsg[1]);
    if (frames.length === N && loaded === N) aria();
  }
  langBtn.addEventListener('click', function () { lang = lang === 'en' ? 'es' : 'en'; try { localStorage.setItem('impulse-lang', lang); } catch (e) {} paintText(); });

  function aria() {
    var d = Math.round(((at % N + N) % N) * 360 / N) % 360;
    view.setAttribute('aria-label', t('turn')); view.setAttribute('aria-valuenow', d); view.setAttribute('aria-valuetext', t('deg', { d: d }));
  }
  function draw() { var im = frames[((Math.round(at) % N) + N) % N]; ctx.drawImage(im, 0, 0); aria(); }
  function load() {
    play.disabled = true; loaded = 0; frames = [];
    var jobs = [];
    for (var i = 0; i < N; i++) (function (i) {
      var im = new Image(); frames[i] = im;
      jobs.push(new Promise(function (ok, no) {
        im.onload = function () { loaded++; say('loading', { p: Math.round(loaded * 100 / N) }); (im.decode ? im.decode().catch(function () {}) : Promise.resolve()).then(ok); };
        im.onerror = no;
        im.src = '../assets/img/giro/frasco-' + (i < 10 ? '0' : '') + i + '.webp';
      }));
    })(i);
    Promise.all(jobs).then(start, function () { loaded = 0; play.disabled = false; say('fail'); });
  }
  function start() {
    canvas.width = frames[0].naturalWidth; canvas.height = frames[0].naturalHeight;
    poster.hidden = true; canvas.hidden = false; play.hidden = true;
    view.classList.add('is-on'); view.tabIndex = 0;
    view.setAttribute('role', 'slider'); view.setAttribute('aria-valuemin', 0); view.setAttribute('aria-valuemax', 359);
    draw(); say('drag'); view.focus({ preventScroll: true });
    if (!reduce) intro();
  }
  /* Una vuelta de muestra; se detiene al tocar */
  var auto = 0;
  function intro() { var t0 = performance.now(); (function f(now) { var k = Math.min(1, (now - t0) / 2600); at = N * (1 - Math.pow(1 - k, 3)); draw(); auto = k < 1 ? requestAnimationFrame(f) : 0; if (!auto) at = 0; })(t0); }
  function stop() { if (auto) cancelAnimationFrame(auto); auto = 0; }
  var drag = null;
  view.addEventListener('pointerdown', function (e) { if (!view.classList.contains('is-on')) return; stop(); drag = { x: e.clientX, at: at }; view.setPointerCapture(e.pointerId); });
  view.addEventListener('pointermove', function (e) { if (!drag) return; at = drag.at + (e.clientX - drag.x) / view.clientWidth * N * .6; draw(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { view.addEventListener(n, function () { drag = null; }); });
  view.addEventListener('keydown', function (e) {
    var s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!s || !view.classList.contains('is-on')) return;
    e.preventDefault(); stop(); at = Math.round(at) + s; draw();
  });
  play.addEventListener('click', load);
  play.hidden = false; say('size'); paintText();
})();
