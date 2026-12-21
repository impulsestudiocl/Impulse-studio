/* Orión · comportamiento
   - Cielo con estrellas en un canvas, dibujado una vez (y otra si cambia el tamaño).
   - 60 cuadros del anillo: giran solos en la portada y con el desplazamiento en «La pieza».
     Se cargan de a poco después de la primera imagen; en equipos modestos, uno de cada dos.
   - Constelación y «Tu anillo» cambian imágenes ya renderizadas: no hay 3D en vivo. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.connection && navigator.connection.saveData);

  /* ---------- cielo ---------- */
  var sky = document.querySelector('.o-sky');
  function stars() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = sky.clientWidth, h = sky.clientHeight;
    sky.width = w * dpr; sky.height = h * dpr;
    var c = sky.getContext('2d'); c.scale(dpr, dpr);
    var n = Math.round(w * h / 2600), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < n; i++) {
      var r = rnd() < .92 ? rnd() * .9 + .2 : rnd() * 1.4 + .9;
      c.globalAlpha = .25 + rnd() * .65;
      c.fillStyle = rnd() < .15 ? '#ffe9c2' : '#e8ecff';
      c.beginPath(); c.arc(rnd() * w, rnd() * h, r, 0, 6.283); c.fill();
    }
  }
  stars();
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(stars, 200); });

  /* ---------- cuadros del anillo ---------- */
  var N = 60, step = lite ? 2 : 1, frames = [], loaded = 0;
  function src(i) { return 'img/giro/giro-' + (i < 10 ? '0' : '') + i + '.webp'; }
  function nearest(i) {
    i = ((Math.round(i) % N) + N) % N;
    for (var d = 0; d < N; d++) { var a = frames[(i + d) % N] || frames[(i - d + N) % N]; if (a && a.ok) return a; }
    return null;
  }
  function load() {
    for (var i = 0; i < N; i += step) (function (i) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { im.ok = true; loaded++; };
      im.src = src(i); frames[i] = im;
    })(i);
  }
  function painter(canvas) {
    var ctx = canvas.getContext('2d'), last = -1;
    return function (i) {
      var im = nearest(i); if (!im || im === last) return;
      if (canvas.width !== im.naturalWidth) { canvas.width = im.naturalWidth; canvas.height = im.naturalHeight; }
      ctx.drawImage(im, 0, 0); last = im; canvas.parentNode.classList.add('is-live');
    };
  }
  var heroBox = document.querySelector('.o-ring-hero'), drawHero = painter(heroBox.querySelector('canvas'));
  var scrollBox = document.querySelector('.o-ring-scroll'), drawScroll = painter(scrollBox.querySelector('canvas'));
  if (document.readyState === 'complete') load(); else addEventListener('load', load);

  /* Portada: una vuelta cada 14 segundos mientras se ve */
  var heroOn = true, t0 = performance.now();
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { heroOn = e[0].isIntersecting; if (heroOn) tick(); }, { threshold: .1 }).observe(heroBox);
  function tick(now) {
    if (!heroOn || reduce) return;
    drawHero(((now || performance.now()) - t0) / 14000 * N);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* La pieza: el giro sigue al desplazamiento; las notas aparecen por tramos */
  var piece = document.querySelector('.o-piece'), notes = [].slice.call(document.querySelectorAll('.o-notes li'));
  function onScroll() {
    var r = piece.getBoundingClientRect(), span = r.height - innerHeight;
    var k = Math.min(1, Math.max(0, -r.top / span));
    if (r.bottom < 0 || r.top > innerHeight) return;
    drawScroll(k * N * 1.25);
    notes.forEach(function (li, i) { var a = .12 + i * .28; li.classList.toggle('on', k > a && k < a + .3); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- constelación ---------- */
  var cons = document.querySelector('.o-const'), tabs = [].slice.call(document.querySelectorAll('.o-star'));
  var panelImg = document.querySelector('.o-panel img'), cap = document.querySelector('.o-panel figcaption');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { cons.classList.add('is-in'); o.disconnect(); } }, { threshold: .3 }).observe(cons);
  else cons.classList.add('is-in');
  function pick(b, focus) {
    tabs.forEach(function (t) { var on = t === b; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panelImg.src = 'img/' + b.dataset.img + '.webp';
    panelImg.alt = 'Anillo ' + b.dataset.name + ': ' + b.dataset.desc.split('.')[0].toLowerCase();
    panelImg.classList.remove('is-new'); void panelImg.offsetWidth; panelImg.classList.add('is-new');
    cap.querySelector('b').textContent = b.dataset.name; cap.querySelector('span').textContent = b.dataset.desc;
    if (focus) b.focus();
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { pick(b); });
    b.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- tu anillo ---------- */
  var nombres = { amarillo: 'Oro amarillo', rosa: 'Oro rosa', blanco: 'Oro blanco', zafiro: 'zafiro', rubi: 'rubí', esmeralda: 'esmeralda', aguamarina: 'aguamarina' };
  var mImg = document.getElementById('mImg'), mName = document.getElementById('mName');
  document.querySelector('.o-make').addEventListener('change', function () {
    var m = document.querySelector('[name=metal]:checked').value, p = document.querySelector('[name=piedra]:checked').value;
    var txt = nombres[m] + ' con ' + nombres[p];
    mImg.classList.add('is-loading');
    var im = new Image();
    im.onload = function () { mImg.src = im.src; mImg.alt = 'Anillo de ' + txt.toLowerCase(); mImg.classList.remove('is-loading'); };
    im.src = 'img/' + m + '-' + p + '.webp';
    mName.textContent = txt;
  });
})();
