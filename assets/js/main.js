/* =====================================================================
   MAIN · interacción, animación y navegación
   Sin dependencias: IntersectionObserver + requestAnimationFrame.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = mqReduce.matches;
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var isMobile = function () { return window.innerWidth <= 760; };
  var conn = navigator.connection || {};
  var lowData = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));

  /* ---------- 0 · Arranque de la portada ---------- */
  var introDelay = root.classList.contains('no-intro') ? 0 : 950;
  setTimeout(function () { root.classList.add('is-ready'); }, introDelay);

  /* ---------- 1 · Tema ---------- */
  var themeBtn = $('#themeToggle'), logo = $('#brandLogo'), header = $('#siteHeader');
  function paintLogo() {
    var dark = root.dataset.theme === 'dark' || header.classList.contains('on-dark') || document.body.classList.contains('menu-open');
    var src = dark ? logo.dataset.darkLogo : logo.dataset.lightLogo;
    if (logo.getAttribute('src') !== src) logo.setAttribute('src', src);
  }
  function paintTheme() {
    var dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
    themeBtn.setAttribute('aria-pressed', String(dark));
    paintLogo();
  }
  function setTheme(t, persist) {
    root.dataset.theme = t;
    if (persist) { try { localStorage.setItem('impulse-theme', t); } catch (e) {} }
    paintTheme();
  }
  themeBtn.addEventListener('click', function (e) {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduce) { setTheme(next, true); return; }
    var r = themeBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var vt = document.startViewTransition(function () { setTheme(next, true); });
    vt.ready.then(function () {
      root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
  });
  /* Sigue el tema del sistema mientras la persona no haya elegido uno */
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var saved = null; try { saved = localStorage.getItem('impulse-theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
  });
  paintTheme();

  /* ---------- 2 · Texto dividido en palabras (títulos) ---------- */
  function splitWords(el, cls) {
    var words = [], i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w;
            if (cls === 'w') { w = document.createElement('span'); w.className = 'w'; w.textContent = part; words.push(w); }
            else {
              w = document.createElement('span'); w.className = 'split-w';
              var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
              w.appendChild(inner);
            }
            frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
    return words;
  }
  if (!reduce) $$('[data-split]').forEach(function (el) { el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); splitWords(el); $$('.split-w', el).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); }); });
  var manifesto = $('[data-words]');
  var mWords = manifesto && !reduce ? splitWords(manifesto, 'w') : [];

  /* ---------- 3 · Revelado al hacer scroll ---------- */
  function stagger(container, sel) {
    $$(sel, container).forEach(function (el, i) { el.style.transitionDelay = Math.min(i * 0.08, 0.5) + 's'; });
  }
  stagger(document, '#servicesBento > [data-reveal]');
  stagger(document, '#plansGrid > [data-reveal]');
  stagger(document, '#aboutList > [data-reveal]');
  var revealTargets = $$('[data-reveal], [data-split], .svc');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add('in');
        io.unobserve(t);
        setTimeout(function () { t.style.transitionDelay = ''; }, 1600);
        if (t.id === 'compareBox' || t.querySelector && t.querySelector('#compareBox')) demoCompare();
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (t) { io.observe(t); });
  } else {
    revealTargets.forEach(function (t) { t.classList.add('in'); });
  }

  /* ---------- 4 · Encabezado: tamaño, ocultar, color por sección, sección activa ---------- */
  var toneSections = $$('[data-tone]');
  var bar = $('#progressBar');
  var lastY = scrollY, ticking = false;
  var parallaxEls = $$('[data-parallax]');
  var timeline = $('#timeline'), tlSteps = timeline ? $$('.tl-step', timeline) : [];
  var waFloat = $('#waFloat'), quoteSec = $('#cotizar'), closingSec = $('#contacto'), heroSec = $('#inicio');

  function onScroll() {
    ticking = false;
    var y = scrollY, vh = innerHeight, docH = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (docH > 0 ? y / docH : 0) + ')';

    var menuOpen = document.body.classList.contains('menu-open');
    header.classList.toggle('scrolled', y > 20);
    if (!menuOpen) header.classList.toggle('hide', y > 500 && y > lastY + 4 && !header.contains(document.activeElement));
    if (y < lastY - 4) header.classList.remove('hide');
    lastY = y;

    /* color del encabezado según la sección que tiene debajo */
    var hb = header.offsetHeight * 0.6, dark = false;
    for (var i = 0; i < toneSections.length; i++) {
      var r = toneSections[i].getBoundingClientRect();
      if (r.top <= hb && r.bottom > hb) { dark = toneSections[i].getAttribute('data-tone') === 'dark'; break; }
    }
    if (header.classList.contains('on-dark') !== dark) { header.classList.toggle('on-dark', dark); paintLogo(); }

    /* manifiesto: palabras que se encienden */
    if (mWords.length) {
      var mr = manifesto.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (vh * 0.85 - mr.top) / (mr.height + vh * 0.3)));
      var n = Math.round(p * mWords.length);
      for (var k = 0; k < mWords.length; k++) mWords[k].classList.toggle('on', k < n);
    }

    /* parallax sutil (solo escritorio y sin movimiento reducido) */
    if (!reduce && !isMobile()) {
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var f = parseFloat(el.getAttribute('data-parallax')) || 0;
        el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * f).toFixed(1) + 'px,0)';
      });
    }

    /* línea de tiempo de la metodología */
    if (timeline) {
      var tr = timeline.getBoundingClientRect();
      var tp = Math.min(1, Math.max(0, (vh * 0.6 - tr.top) / tr.height));
      timeline.style.setProperty('--tl', reduce ? 1 : tp.toFixed(3));
      tlSteps.forEach(function (s) { s.classList.toggle('active', reduce || s.getBoundingClientRect().top < vh * 0.6); });
    }

    /* botón flotante: visible fuera de la portada, del cotizador y del cierre */
    var hideWa = heroSec.getBoundingClientRect().bottom > vh * 0.2 ||
      inView(quoteSec, vh) || inView(closingSec, vh) || menuOpen;
    waFloat.classList.toggle('show', !hideWa);
  }
  function inView(el, vh) { var r = el.getBoundingClientRect(); return r.top < vh * 0.8 && r.bottom > vh * 0.2; }
  function requestTick() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  addEventListener('scroll', requestTick, { passive: true });
  addEventListener('resize', requestTick);
  onScroll();

  /* sección activa en la navegación */
  var navLinks = $$('[data-nav]');
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) navIO.observe(s); });
  }

  /* ---------- 5 · Menú móvil (foco atrapado, Escape, animación) ---------- */
  var menu = $('#mobileMenu'), menuBtn = $('#menuToggle'), lastFocus = null;
  function focusables() { return [menuBtn].concat($$('a,button', menu)); }
  function openMenu() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('open'); }); });
    document.body.classList.add('menu-open');
    header.classList.remove('hide');
    header.classList.add('on-dark');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú');
    paintLogo();
    setTimeout(function () { var a = $('a', menu); if (a) a.focus(); }, 300);
  }
  function closeMenu(restore) {
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, reduce ? 0 : 760);
    onScroll(); paintLogo();
    if (restore !== false) (lastFocus || menuBtn).focus();
  }
  menuBtn.addEventListener('click', function () { menu.classList.contains('open') ? closeMenu() : openMenu(); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { closeMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
    if (e.key === 'Tab') {
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener('resize', function () { if (innerWidth > 900 && menu.classList.contains('open')) closeMenu(false); });

  /* ---------- 6 · Video de portada (carga diferida, pausa fuera de pantalla) ---------- */
  var hv = $('#heroVideo'), heroPause = $('#heroPause'), userPaused = false, heroLoaded = false;
  function paintHeroBtn() {
    var p = hv.paused;
    heroPause.textContent = p ? 'Reproducir' : 'Pausar';
    heroPause.setAttribute('aria-label', (p ? 'Reproducir' : 'Pausar') + ' video de portada');
  }
  function loadHero() {
    if (heroLoaded) return;
    heroLoaded = true;
    var mobile = isMobile();
    if (mobile) hv.poster = hv.dataset.posterMobile;
    hv.src = mobile ? hv.dataset.srcMobile : hv.dataset.srcDesktop;
    hv.load();
  }
  function playHero() { if (!heroLoaded) loadHero(); var p = hv.play(); if (p && p.catch) p.catch(function () {}); }
  if (isMobile()) hv.poster = hv.dataset.posterMobile;
  hv.addEventListener('play', paintHeroBtn);
  hv.addEventListener('pause', paintHeroBtn);
  heroPause.addEventListener('click', function () {
    if (hv.paused) { userPaused = false; playHero(); } else { userPaused = true; hv.pause(); }
  });
  if (reduce || lowData) {
    userPaused = true; paintHeroBtn();
  } else {
    var startHero = function () { if (!userPaused) playHero(); };
    if (document.readyState === 'complete') setTimeout(startHero, 200);
    else addEventListener('load', function () { setTimeout(startHero, 200); });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      if (!heroLoaded) return;
      if (en[0].isIntersecting) { if (!userPaused) playHero(); } else hv.pause();
    }, { threshold: 0.15 }).observe(hv);
  }
  paintHeroBtn();

  /* videos de servicios: se cargan y reproducen solo cuando son visibles */
  var lazyVids = $$('video[data-lazy-video]');
  if ('IntersectionObserver' in window && !reduce && !lowData) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.dataset.loaded) { $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else v.pause();
      });
    }, { threshold: 0.25 });
    lazyVids.forEach(function (v) { vio.observe(v); });
  }

  /* ---------- 7 · Diálogos (showreel, caso, privacidad) ---------- */
  function openDialog(d) {
    if (typeof d.showModal !== 'function') { d.setAttribute('open', ''); return; }
    d.showModal();
    document.body.style.overflow = 'hidden';
  }
  $$('dialog.modal').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
      if (e.target.closest('[data-close-case]')) d.close();
    });
    d.addEventListener('close', function () {
      document.body.style.overflow = '';
      $$('video', d).forEach(function (v) { v.pause(); });
    });
  });
  var reelDialog = $('#reelDialog'), reelVideo = $('#reelVideo');
  $('#openReel').addEventListener('click', function () {
    var src = $('source', reelVideo);
    if (!src.src) { src.src = src.dataset.src; reelVideo.load(); }
    openDialog(reelDialog);
    reelVideo.muted = false;
    var p = reelVideo.play(); if (p && p.catch) p.catch(function () {});
  });
  reelVideo.addEventListener('play', function () { I.track('showreel_reproducido', { origen: 'portada' }); });
  $('#openPrivacy').addEventListener('click', function () {
    if (I.analitica && I.analitica.activa) { $('#privacyAnalytics').hidden = false; $('#resetConsent').hidden = false; }
    openDialog($('#privacyDialog'));
  });
  $('#resetConsent').addEventListener('click', function () { I.analitica.reiniciar(); });

  /* ---------- 8 · Portafolio (carrusel horizontal) ---------- */
  var car = $('#workCarousel'), track = $('#workTrack');
  var prev = $('#workPrev'), nextB = $('#workNext'), counter = $('#workCounter'), prog = $('#workProgress');
  function visibleCards() { return $$('.project', track).filter(function (c) { return !c.classList.contains('is-hidden'); }); }
  function currentIndex() {
    var cards = visibleCards(), mid = car.getBoundingClientRect().left + car.clientWidth / 2, best = 0, bestD = Infinity;
    cards.forEach(function (c, i) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
    return best;
  }
  function paintCarousel() {
    var cards = visibleCards(), i = currentIndex(), n = cards.length || 1;
    counter.textContent = I.util.pad(i + 1) + ' / ' + I.util.pad(n);
    prog.style.transform = 'scaleX(' + ((i + 1) / n) + ')';
    prev.disabled = i === 0;
    nextB.disabled = i >= n - 1;
  }
  function goCard(i) {
    var cards = visibleCards();
    if (!cards[i]) return;
    var c = cards[i];
    car.scrollTo({ left: c.offsetLeft - (car.clientWidth - c.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { goCard(currentIndex() - 1); I.track('portafolio_interaccion', { accion: 'anterior' }); });
  nextB.addEventListener('click', function () { goCard(currentIndex() + 1); I.track('portafolio_interaccion', { accion: 'siguiente' }); });
  var carTick = false;
  car.addEventListener('scroll', function () { if (!carTick) { carTick = true; requestAnimationFrame(function () { carTick = false; paintCarousel(); }); } }, { passive: true });
  car.addEventListener('keydown', function (e) {
    if (e.target !== car) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goCard(currentIndex() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goCard(currentIndex() - 1); }
  });
  /* arrastre con mouse (en táctil se usa el desplazamiento nativo) */
  var drag = null;
  car.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button,a,video')) return;
    drag = { x: e.clientX, left: car.scrollLeft, moved: false };
  });
  addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; car.classList.add('dragging'); }
    car.scrollLeft = drag.left - dx;
  });
  addEventListener('pointerup', function () {
    if (!drag) return;
    var moved = drag.moved; drag = null;
    car.classList.remove('dragging');
    if (moved) { goCard(currentIndex()); I.track('portafolio_interaccion', { accion: 'arrastre' }); }
  });
  /* filtros por categoría */
  $('#workFilters').addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (!b) return;
    var f = b.getAttribute('data-filter');
    $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    $$('.project', track).forEach(function (c) {
      c.classList.toggle('is-hidden', f !== 'Todos' && c.getAttribute('data-cats').split('|').indexOf(f) < 0);
    });
    car.scrollTo({ left: 0 });
    paintCarousel();
    I.track('portafolio_interaccion', { accion: 'filtro', categoria: f });
  });
  /* video bajo demanda y caso de estudio */
  track.addEventListener('click', function (e) {
    var play = e.target.closest('[data-play]');
    if (play) {
      var box = play.parentNode, v = document.createElement('video');
      v.src = play.getAttribute('data-video'); v.controls = true; v.playsInline = true; v.autoplay = true;
      v.poster = ($('img', box) || {}).src || '';
      v.setAttribute('aria-label', 'Video del proyecto');
      var img = $('img', box); if (img) img.remove();
      play.remove();
      box.appendChild(v);
      v.play().catch(function () {});
      v.addEventListener('play', function () { I.track('showreel_reproducido', { origen: 'portafolio' }); }, { once: true });
      I.track('portafolio_interaccion', { accion: 'video', proyecto: play.getAttribute('data-play') });
    }
  });
  var caseDialog = $('#caseDialog'), caseBody = $('#caseBody');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-case]');
    if (!b) return;
    var id = b.getAttribute('data-case');
    caseBody.innerHTML = I.renderCase(id);
    caseDialog.scrollTop = 0;
    openDialog(caseDialog);
    I.track('portafolio_interaccion', { accion: 'caso', proyecto: id });
  });
  paintCarousel();
  addEventListener('resize', paintCarousel);

  /* ---------- 9 · Comparador antes/después ---------- */
  var cmpBox = $('#compareBox'), cmpRange = $('#compareRange'), demoDone = false;
  function setPos(v) {
    v = Math.max(0, Math.min(100, v));
    cmpBox.style.setProperty('--pos', v + '%');
    cmpRange.value = Math.round(v);
    cmpRange.setAttribute('aria-valuetext', Math.round(100 - v) + ' % visible del después');
  }
  cmpRange.addEventListener('input', function () { cmpBox.classList.remove('animating'); setPos(+cmpRange.value); });
  var cmpDrag = false;
  function posFromEvent(e) { var r = cmpBox.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
  $$('img', cmpBox).forEach(function (im) { im.draggable = false; });
  cmpBox.addEventListener('dragstart', function (e) { e.preventDefault(); });
  cmpBox.addEventListener('pointerdown', function (e) {
    if (e.button > 0) return;
    e.preventDefault();
    cmpDrag = true; cmpBox.classList.remove('animating');
    try { cmpBox.setPointerCapture(e.pointerId); } catch (err) {}
    setPos(posFromEvent(e));
  });
  cmpBox.addEventListener('pointermove', function (e) { if (cmpDrag) setPos(posFromEvent(e)); });
  ['pointerup', 'pointercancel'].forEach(function (t) { cmpBox.addEventListener(t, function () { if (cmpDrag) I.track('portafolio_interaccion', { accion: 'comparador' }); cmpDrag = false; }); });
  function demoCompare() {
    if (demoDone || reduce) return;
    demoDone = true;
    cmpBox.classList.add('animating');
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(82); }, 500);
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(18); }, 1700);
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(50); }, 2900);
    setTimeout(function () { cmpBox.classList.remove('animating'); }, 4100);
  }
  setPos(50);

  /* ---------- 10 · Servicios y planes → cotizador ---------- */
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-quote-service]');
    if (s) {
      var id = s.getAttribute('data-quote-service');
      I.track('servicio_consultado', { servicio: id });
      I.quote.preselect({ servicio: id, origen: 'servicio' });
      return;
    }
    var p = e.target.closest('[data-quote-plan]');
    if (p) {
      I.track('cta_click', { ubicacion: 'plan_' + p.getAttribute('data-quote-plan') });
      I.quote.preselect({ colaboracion: p.getAttribute('data-quote-plan'), origen: 'plan' });
    }
  });
  $$('details[data-service]').forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) I.track('servicio_consultado', { servicio: d.getAttribute('data-service'), accion: 'detalle' }); });
  });

  /* ---------- 11 · FAQ (acordeón accesible) ---------- */
  $('#faqList').addEventListener('click', function (e) {
    var q = e.target.closest('.acc-q');
    if (!q) return;
    var item = q.closest('.acc-item'), open = q.getAttribute('aria-expanded') !== 'true';
    q.setAttribute('aria-expanded', String(open));
    item.classList.toggle('open', open);
  });

  /* ---------- 12 · Mensaje rápido por WhatsApp (funcionalidad original) ---------- */
  var form = $('#contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#name').value.trim(), message = $('#message').value.trim();
    var okN = name.length > 0, okM = message.length > 0;
    $('#name').setAttribute('aria-invalid', String(!okN)); $('#nameError').hidden = okN;
    $('#message').setAttribute('aria-invalid', String(!okM)); $('#messageError').hidden = okM;
    if (!okN || !okM) { (okN ? $('#message') : $('#name')).focus(); return; }
    window.open(I.waUrl('Hola, soy ' + name + '.\n\n' + message), '_blank', 'noopener,noreferrer');
    $('#formNote').textContent = 'WhatsApp se ha abierto con tu mensaje listo para enviar.';
    I.track('whatsapp_click', { ubicacion: 'mensaje_rapido' });
  });

  /* ---------- 13 · Botones magnéticos y cursor (solo escritorio) ---------- */
  if (finePointer && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var m = e.target.closest && e.target.closest('.magnetic');
      $$('.magnetic.is-mag').forEach(function (el) { if (el !== m) { el.style.translate = ''; el.classList.remove('is-mag'); } });
      if (!m) return;
      var r = m.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.3;
      m.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      m.classList.add('is-mag');
    }, { passive: true });

    var cur = document.createElement('div');
    cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cur);
    var cx = -100, cy = -100, tx = -100, ty = -100, running = false;
    function loop() {
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) requestAnimationFrame(loop); else running = false;
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      cur.classList.add('on');
      var t = e.target;
      cur.classList.toggle('drag', !!(t.closest && t.closest('.carousel, .compare-box')) && !t.closest('button,a'));
      cur.classList.toggle('hover', !!(t.closest && t.closest('a,button,label,summary,input,select,textarea')));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
  }

  /* ---------- 14 · Varios ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
