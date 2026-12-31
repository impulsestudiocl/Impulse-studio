/* =====================================================================
   VITRINA DE PORTADA
   Muestra capturas de páginas diseñadas por el estudio y cambia a la
   siguiente cada 3 segundos, en bucle. No son enlaces: solo muestras.
   - Se pausa al pasar el cursor, con el foco dentro, fuera de pantalla
     o con la pestaña oculta. El botón de pausa la detiene del todo.
   - Se puede cambiar de muestra con las pestañas, las flechas o deslizando la vitrina.
   Imágenes: assets/img/vitrina/<id>.webp (1440×900) y <id>-movil.webp (390×844).
   Clips: assets/video/vitrina/ con el mismo nombre, en .mp4 (3 s, sin sonido).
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
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var n = slides.length;
  if (n < 2) return;

  var idx = 0, elapsed = 0, last = 0, raf = 0;
  var userPaused = reduce, hover = false, focusIn = false, visible = true;

  function setBar(p) { tabs[idx].style.setProperty('--p', p.toFixed(4)); }

  function selectSlide(i, byTouch) {
    go(i, true);
    if (byTouch) {
      userPaused = true;
      paintPause();
    }
  }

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
    syncClips(true);
    if (fromUser && I.track) I.track('portafolio_interaccion', { ubicacion: 'vitrina', pagina: tabs[idx].getAttribute('data-brand') });
  }

  /* «Recorrer …»: abre en el visor la página completa de la muestra visible */
  var openLink = document.querySelector('#vitrina .vt-open');
  function paintOpen() {
    if (!openLink) return;
    var demo = tabs[idx].getAttribute('data-demo');
    openLink.hidden = !demo;
    if (!demo) return;
    openLink.setAttribute('href', demo);
    openLink.setAttribute('data-titulo', tabs[idx].getAttribute('data-brand'));
    openLink.querySelector('b').textContent = tabs[idx].getAttribute('data-brand');
  }
  /* Cada muestra dice qué es: un cliente o un proyecto conceptual */
  var NOTA = { cliente: { es: 'Cliente real.', en: 'Real client.' }, conceptual: { es: 'Proyecto conceptual del estudio.', en: 'Concept project by our studio.' } };
  var note = document.getElementById('vtNote');
  function paintLabel() {
    paintOpen();
    if (note) note.textContent = NOTA[tabs[idx].getAttribute('data-tipo')][I.lang === 'en' ? 'en' : 'es'];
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
    tab.addEventListener('click', function (e) {
      selectSlide(i, e.pointerType === 'touch' || (touch && e.detail > 0));
    });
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

  function paintPause() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    box.classList.toggle('is-paused', userPaused);
    var en = I.lang === 'en';
    pauseBtn.setAttribute('aria-label', userPaused ? (en ? 'Play the showcase' : 'Reanudar la vitrina') : (en ? 'Pause the showcase' : 'Pausar la vitrina'));
  }
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    paintPause();
    syncClips(false);
  });

  var stage = box.querySelector('.vt-stage');
  var swipe = null;
  stage.addEventListener('touchstart', function (e) {
    var finger = e.touches[0];
    swipe = e.touches.length === 1 ? { x: finger.clientX, y: finger.clientY, index: idx } : null;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (!swipe) return;
    var start = swipe, finger = e.changedTouches[0];
    swipe = null;
    if (e.touches.length) return;
    var dx = finger.clientX - start.x, dy = finger.clientY - start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      selectSlide(start.index + (dx < 0 ? 1 : -1), true);
    }
  }, { passive: true });
  stage.addEventListener('touchcancel', function () { swipe = null; }, { passive: true });
  stage.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', function () { hover = false; });
  /* Con teclado se detiene mientras el foco está dentro; un clic con el mouse no la detiene */
  box.addEventListener('focusin', function (e) {
    var kb = true; try { kb = e.target.matches(':focus-visible'); } catch (err) {}
    focusIn = kb && e.target !== pauseBtn;
  });
  box.addEventListener('focusout', function () { focusIn = false; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; syncClips(false); }, { threshold: 0.2 }).observe(box);
  }

  if (I.onLang) I.onLang(function () { paintLabel(); paintPause(); });

  /* ---------- Muestras en movimiento ----------
     Grabaciones cortas de las páginas reales (assets/video/vitrina), encima
     de su captura. Solo se reproduce la muestra visible y se carga la
     siguiente; antes había ocho páginas completas funcionando a la vez.
     Con «reducir movimiento» o ahorro de datos quedan las capturas. */
  var ahorro = navigator.connection && navigator.connection.saveData;
  var lite = document.documentElement.classList.contains('lite') || (window.matchMedia && matchMedia('(max-width: 760px)').matches);
  var clips = !reduce && !ahorro, listo = false;

  function clip(host) {
    if (!host || host.querySelector('video')) return;
    var v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.disablePictureInPicture = true;
    v.className = 'vt-clip';
    v.addEventListener('playing', function () { v.classList.add('listo'); });
    v.src = host.querySelector('img').getAttribute('src').replace('/img/', '/video/').replace('.webp', '.mp4');
    host.appendChild(v);
  }
  /* En celulares y equipos modestos se mueve solo la ventana; el teléfono queda con su captura */
  function hosts(i) { return lite ? [slides[i]] : [slides[i], phones[i]]; }
  function syncClips(restart) {
    if (!clips || !listo) return;
    hosts(idx).forEach(clip);
    slides.forEach(function (s, i) {
      hosts(i).forEach(function (h) {
        var v = h && h.querySelector('video');
        if (!v) return;
        if (i !== idx || !visible || document.hidden || userPaused) { v.pause(); return; }
        if (restart) v.currentTime = 0;
        if (!v.ended) { var p = v.play(); if (p) p.catch(function () {}); }
      });
    });
    setTimeout(function () { hosts((idx + 1) % n).forEach(clip); }, 900);
  }
  function warm() {
    slides.concat(lite ? [] : phones).forEach(function (el) {
      var img = el.querySelector('img');
      if (img && img.loading === 'lazy') img.loading = 'eager';
    });
    setTimeout(function () { listo = true; syncClips(true); }, 400);
  }
  if (document.readyState === 'complete') warm(); else window.addEventListener('load', warm);
  document.addEventListener('visibilitychange', function () { syncClips(false); });

  paintLabel();
  paintPause();
  raf = requestAnimationFrame(tick);
})();
