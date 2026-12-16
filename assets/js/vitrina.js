/* =====================================================================
   VITRINA DE PORTADA
   Muestra capturas de páginas diseñadas por el estudio y cambia a la
   siguiente cada 3 segundos, en bucle. No son enlaces: solo muestras.
   - Se pausa al pasar el cursor, con el foco dentro, fuera de pantalla
     o con la pestaña oculta. El botón de pausa la detiene del todo.
   - Las pestañas permiten elegir una página (flechas ← → también).
   Imágenes: assets/img/vitrina/<id>.webp (1440×900) y <id>-movil.webp (390×844).
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE || {};
  var box = document.getElementById('vitrina');
  if (!box) return;

  var DURACION = 3000;
  var slides = [].slice.call(box.querySelectorAll('.vt-slide'));
  var phones = [].slice.call(box.querySelectorAll('.vt-phone-shot'));
  var tabs = [].slice.call(box.querySelectorAll('.vt-tab'));
  var brand = document.getElementById('vtBrand'), rubro = document.getElementById('vtRubro');
  var pauseBtn = document.getElementById('vtPause');
<<<<<<< HEAD
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
=======
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
  var n = slides.length;
  if (n < 2) return;

  var idx = 0, elapsed = 0, last = 0, raf = 0;
<<<<<<< HEAD
  var userPaused = reduce, hover = false, focusIn = false, visible = true;
=======
  var userPaused = false, hover = false, focusIn = false, visible = true;
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2

  function setBar(p) { tabs[idx].style.setProperty('--p', p.toFixed(4)); }

  function go(i, fromUser) {
    i = (i + n) % n;
    if (i === idx) { elapsed = 0; setBar(0); return; }
    tabs[idx].style.setProperty('--p', 0);
    slides[idx].classList.remove('is-on'); slides[idx].setAttribute('aria-hidden', 'true');
    if (phones[idx]) phones[idx].classList.remove('is-on');
    tabs[idx].setAttribute('aria-selected', 'false'); tabs[idx].tabIndex = -1;
    idx = i;
    slides[idx].classList.add('is-on'); slides[idx].removeAttribute('aria-hidden');
    if (phones[idx]) phones[idx].classList.add('is-on');
    tabs[idx].setAttribute('aria-selected', 'true'); tabs[idx].tabIndex = 0;
    paintLabel();
    elapsed = 0; setBar(0);
    if (fromUser && I.track) I.track('portafolio_interaccion', { ubicacion: 'vitrina', pagina: tabs[idx].getAttribute('data-brand') });
  }

  function paintLabel() {
    if (brand) brand.textContent = tabs[idx].getAttribute('data-brand') || '';
    if (rubro) rubro.textContent = tabs[idx].querySelector('.vt-tab-name').textContent;
  }

  function running() { return !userPaused && !hover && !focusIn && visible && !document.hidden; }

  function tick(t) {
    raf = requestAnimationFrame(tick);
    if (!last) last = t;
    var dt = Math.min(t - last, 1000);
    last = t;
    if (!running()) return;
    elapsed += dt;
    if (elapsed >= DURACION) { go(idx + 1); return; }
    setBar(elapsed / DURACION);
  }

  /* Pestañas: clic y teclado (patrón de pestañas WAI-ARIA) */
  tabs.forEach(function (tab, i) {
<<<<<<< HEAD
    tab.addEventListener('click', function (e) {
      go(i, true);
      if (e.pointerType === 'touch' || (touch && e.detail > 0)) {
        userPaused = true;
        paintPause();
      }
    });
=======
    tab.addEventListener('click', function () { go(i, true); });
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
    tab.addEventListener('keydown', function (e) {
      var k = e.key, to = null;
      if (k === 'ArrowRight') to = idx + 1;
      else if (k === 'ArrowLeft') to = idx - 1;
      else if (k === 'Home') to = 0;
      else if (k === 'End') to = n - 1;
      if (to === null) return;
      e.preventDefault(); go(to, true); tabs[idx].focus();
    });
  });

<<<<<<< HEAD
  function paintPause() {
    if (!pauseBtn) return;
=======
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    box.classList.toggle('is-paused', userPaused);
    var en = I.lang === 'en';
    pauseBtn.setAttribute('aria-label', userPaused ? (en ? 'Play the showcase' : 'Reanudar la vitrina') : (en ? 'Pause the showcase' : 'Pausar la vitrina'));
<<<<<<< HEAD
  }
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    paintPause();
=======
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
  });

  var stage = box.querySelector('.vt-stage');
  stage.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', function () { hover = false; });
  /* Con teclado se detiene mientras el foco está dentro; un clic con el mouse no la detiene */
  box.addEventListener('focusin', function (e) {
    var kb = true; try { kb = e.target.matches(':focus-visible'); } catch (err) {}
    focusIn = kb && e.target !== pauseBtn;
  });
  box.addEventListener('focusout', function () { focusIn = false; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.2 }).observe(box);
  }

<<<<<<< HEAD
  if (I.onLang) I.onLang(function () { paintLabel(); paintPause(); });
=======
  if (I.onLang) I.onLang(function () { paintLabel(); });
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2

  /* ---------- Páginas en vivo ----------
     Cada muestra carga la página real (con sus animaciones) en miniatura,
     encima de su captura. No es un enlace: no recibe clics ni foco.
     - Se cargan de a una, después de que la portada terminó de cargar,
       empezando por la que está a la vista.
<<<<<<< HEAD
     - En pantallas chicas, con «reducir movimiento» o con ahorro de datos
       quedan las capturas locales en ambas vistas. */
  var ahorro = navigator.connection && navigator.connection.saveData;
=======
     - En pantallas chicas solo la ventana del navegador va en vivo (el
       teléfono queda con su captura) para no cargar ocho páginas.
     - Con «reducir movimiento» o ahorro de datos quedan las capturas. */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahorro = navigator.connection && navigator.connection.saveData;
  var small = window.matchMedia && matchMedia('(max-width: 760px)').matches;
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
  var frames = [];

  function makeLive(host, src, w, h, kind) {
    var live = document.createElement('div');
    live.className = 'vt-live';
    var f = document.createElement('iframe');
    f.title = '';
    f.setAttribute('aria-hidden', 'true');
    f.setAttribute('tabindex', '-1');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.setAttribute('referrerpolicy', 'no-referrer');
    f.setAttribute('allow', 'camera \'none\'; microphone \'none\'; geolocation \'none\'');
    f.width = w; f.height = h;
    live.appendChild(f);
    host.appendChild(live);
    var item = { host: host, live: live, frame: f, src: src, w: w, kind: kind, loaded: false };
    frames.push(item);
    scaleOne(item);
    return item;
  }
  function scaleOne(it) { it.frame.style.transform = 'scale(' + (it.host.clientWidth / it.w) + ')'; }
  function scaleAll() { frames.forEach(scaleOne); }

  function load(it) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() { if (done) return; done = true; resolve(); }
      it.frame.addEventListener('load', function () {
        /* pequeña espera para que la página pinte su primera escena */
        setTimeout(function () { it.live.classList.add('listo'); it.loaded = true; finish(); }, 700);
      });
      setTimeout(finish, 6000); /* si tarda, sigue con la siguiente sin esperarla */
      it.frame.src = it.src;
    });
  }

  function startLive() {
<<<<<<< HEAD
    var small = window.matchMedia && matchMedia('(max-width: 760px), (max-width: 1000px) and (pointer: coarse)').matches;
    if (small || reduce || ahorro || !window.Promise) return;
=======
    if (reduce || ahorro || !window.Promise) return;
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
    var queue = [];
    slides.forEach(function (s, i) {
      var src = s.getAttribute('data-vivo');
      if (!src) return;
      queue.push({ i: i, item: makeLive(s, src, 1440, 900, 'web') });
<<<<<<< HEAD
      if (phones[i]) queue.push({ i: i, item: makeLive(phones[i], src, 390, 844, 'movil') });
=======
      if (!small && phones[i]) queue.push({ i: i, item: makeLive(phones[i], src, 390, 844, 'movil') });
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
    });
    if (window.ResizeObserver) new ResizeObserver(scaleAll).observe(box);
    else window.addEventListener('resize', scaleAll);
    /* orden: primero la muestra activa y las que vienen después */
    queue.sort(function (a, b) { return ((a.i - idx + n) % n) - ((b.i - idx + n) % n); });
    var k = 0;
    (function next() {
      if (k >= queue.length) return;
      load(queue[k++].item).then(next);
    })();
  }
  function warm() {
    slides.concat(phones).forEach(function (el) {
      var img = el.querySelector('img');
      if (img && img.loading === 'lazy') img.loading = 'eager';
    });
    setTimeout(startLive, 400);
  }
  if (document.readyState === 'complete') warm(); else window.addEventListener('load', warm);

  paintLabel();
<<<<<<< HEAD
  paintPause();
=======
>>>>>>> e4dfcd699dcec1df6d7477756ae18bcc1a44ebe2
  raf = requestAnimationFrame(tick);
})();
