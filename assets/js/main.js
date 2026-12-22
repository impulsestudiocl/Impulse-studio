/* =====================================================================
   MAIN · interacción, animación y navegación (V2.1)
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
  var t = I.t;

  /* ---------- 0 · Arranque de la portada ---------- */
  var introDelay = root.classList.contains('no-intro') ? 0 : 950;
  setTimeout(function () { root.classList.add('is-ready'); }, introDelay);

  /* ---------- 1 · Tema ---------- */
  var themeBtn = $('#themeToggle'), header = $('#siteHeader');
  /* Páginas de proyectos: un solo logo que cambia de archivo. En la portada lo resuelve el CSS. */
  var logo = $('#brandLogo');
  function paintLogo() {
    if (!logo) return;
    var dark = root.dataset.theme === 'dark' || header.classList.contains('on-dark') || document.body.classList.contains('menu-open');
    var src = dark ? logo.dataset.darkLogo : logo.dataset.lightLogo;
    if (logo.getAttribute('src') !== src) logo.setAttribute('src', src);
  }
  function paintTheme() {
    paintLogo();
    var dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-label', t(dark ? 'themeLight' : 'themeDark'));
    themeBtn.setAttribute('aria-pressed', String(dark));
  }
  function setTheme(t, persist) {
    root.dataset.theme = t;
    if (persist) { try { localStorage.setItem('impulse-theme', t); } catch (e) {} }
    paintTheme();
  }
  themeBtn.addEventListener('click', function () {
    I.despues(function () {
      /* Sin transiciones mientras cambia: todos los colores pasan en un solo cuadro */
      root.classList.add('theme-switch');
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
      requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('theme-switch'); }); });
    });
  });
  /* Sigue el tema del sistema mientras la persona no haya elegido uno */
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var saved = null; try { saved = localStorage.getItem('impulse-theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
  });
  paintTheme();
  I.onLang(paintTheme);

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
  function splitHeading(el) { el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); splitWords(el); $$('.split-w', el).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); }); }
  if (!reduce) $$('[data-split]').forEach(splitHeading);
  var manifesto = $('[data-words]');
  var mWords = manifesto && !reduce ? splitWords(manifesto, 'w') : [];
  /* al cambiar de idioma, el texto se reemplaza: se vuelve a dividir */
  I.onLang(function () {
    if (reduce) return;
    $$('[data-split]').forEach(function (el) { splitHeading(el); if (el.classList.contains('in')) el.classList.add('split-done'); });
    if (manifesto) { mWords = splitWords(manifesto, 'w'); onScroll(); }
  });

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
        if (t.querySelector && t.querySelector('#compareBox')) demoCompare();
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (t) { io.observe(t); });
    document.addEventListener('impulse:rendered', function (e) { if (!e.detail.again) return; });
  } else {
    revealTargets.forEach(function (t) { t.classList.add('in'); });
  }

  /* ---------- 4 · Encabezado: tamaño, ocultar, color por sección, sección activa ---------- */
  var toneSections = $$('[data-tone]');
  var bar = $('#progressBar');
  var lastY = scrollY, ticking = false;
  var parallaxEls = $$('[data-parallax]');
  var timeline = $('#timeline'), tlSteps = timeline ? $$('.tl-step', timeline) : [];
  var journeyNum = $('#journeyNum'), journeyName = $('#journeyName'), journeyAct = -2;
  I.onLang(function () { tlSteps = timeline ? $$('.tl-step', timeline) : []; tlSteps.forEach(function (s) { s.classList.add('in'); }); journeyAct = -2; onScroll(); });
  var waFloat = $('#waFloat'), quoteSec = $('#cotizar'), closingSec = $('#contacto'), heroSec = $('#inicio');

  function onScroll() {
    ticking = false;
    var y = scrollY, vh = innerHeight, docH = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = 'scaleX(' + (docH > 0 ? y / docH : 0) + ')';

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
    if (menuOpen) dark = true;
    if (header.classList.contains('on-dark') !== dark) { header.classList.toggle('on-dark', dark); paintLogo(); }
    if (bar) bar.parentNode.classList.toggle('on-dark', dark);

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
      var act = -1;
      tlSteps.forEach(function (s, k) { var on = reduce || s.getBoundingClientRect().top < vh * 0.6; s.classList.toggle('active', on); if (on) act = k; });
      tlSteps.forEach(function (s, k) { s.classList.toggle('current', k === act); });
      if (journeyNum && act !== journeyAct) {
        journeyAct = act;
        var k2 = Math.max(0, act);
        journeyNum.textContent = I.util.pad(k2 + 1);
        var h3 = tlSteps[k2] && tlSteps[k2].querySelector('h3');
        journeyName.textContent = h3 ? h3.textContent : '';
        journeyNum.parentNode.classList.remove('tick'); void journeyNum.offsetWidth; journeyNum.parentNode.classList.add('tick');
      }
    }

    /* botón flotante: visible fuera de la portada, del cotizador y del cierre */
    if (waFloat) {
      var hideWa = (heroSec ? heroSec.getBoundingClientRect().bottom > vh * 0.2 : y < 300) ||
        (quoteSec && inView(quoteSec, vh)) || (closingSec && inView(closingSec, vh)) || menuOpen;
      waFloat.classList.toggle('show', !hideWa);
    }
  }
  function inView(el, vh) { var r = el.getBoundingClientRect(); return r.top < vh * 0.8 && r.bottom > vh * 0.2; }
  function requestTick() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  addEventListener('scroll', requestTick, { passive: true });
  addEventListener('resize', requestTick);
  onScroll();

  /* sección activa en la navegación + indicador deslizante */
  var navLinks = $$('[data-nav]'), ink = $('#navInk'), navList = $('#navList');
  function moveInk(a) {
    if (!ink || !navList) return;
    if (!a) { ink.style.opacity = '0'; return; }
    var r = a.getBoundingClientRect(), pr = navList.getBoundingClientRect();
    ink.style.opacity = '1';
    ink.style.transform = 'translateX(' + (r.left - pr.left + 12) + 'px) scaleX(' + Math.max(0, r.width - 24) / 100 + ')';
  }
  function activeLink() { return navLinks.filter(function (a) { return a.classList.contains('active'); })[0]; }
  if ('IntersectionObserver' in window && navLinks.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = '#' + en.target.id;
        var a = navLinks.filter(function (x) { return x.getAttribute('href') === id; })[0];
        if (!a) return;
        if (en.isIntersecting) {
          navLinks.forEach(function (x) { x.classList.toggle('active', x === a); if (x === a) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
          moveInk(a);
        } else if (a.classList.contains('active')) {
          a.classList.remove('active'); a.removeAttribute('aria-current'); moveInk(activeLink());
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) navIO.observe(s); });
    addEventListener('resize', function () { moveInk(activeLink()); });
    I.onLang(function () { setTimeout(function () { moveInk(activeLink()); }, 50); });
  }

  /* menús editoriales (vista previa de proyectos y servicios) */
  var megas = $$('.has-mega'), megaTimer = null;
  function closeMegas(except) {
    megas.forEach(function (li) {
      if (li === except) return;
      var b = $('.mega-toggle', li), p = $('.mega', li);
      if (b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); li.classList.remove('open'); setTimeout(function () { if (!li.classList.contains('open')) p.hidden = true; }, 260); }
    });
  }
  function openMega(li) {
    var b = $('.mega-toggle', li), p = $('.mega', li);
    closeMegas(li);
    p.hidden = false;
    requestAnimationFrame(function () { li.classList.add('open'); });
    b.setAttribute('aria-expanded', 'true');
  }
  megas.forEach(function (li) {
    var b = $('.mega-toggle', li);
    b.addEventListener('click', function () { b.getAttribute('aria-expanded') === 'true' ? closeMegas() : openMega(li); });
    if (finePointer) {
      li.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(megaTimer); megaTimer = setTimeout(function () { openMega(li); }, 120); });
      li.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(megaTimer); megaTimer = setTimeout(function () { closeMegas(); }, 220); });
    }
    li.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { e.preventDefault(); closeMegas(); b.focus(); }
    });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) closeMegas(); });
    li.addEventListener('click', function (e) { if (e.target.closest('.mega a')) closeMegas(); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-mega')) closeMegas(); });
  addEventListener('scroll', function () { if (megas.some(function (li) { return li.classList.contains('open'); }) && !header.matches(':hover')) closeMegas(); }, { passive: true });

  /* ---------- 5 · Menú móvil (foco atrapado, Escape, animación) ---------- */
  var menu = $('#mobileMenu'), menuBtn = $('#menuToggle'), lastFocus = null;
  function focusables() { return [menuBtn].concat($$('a,button', menu)); }
  function menuIsOpen() { return menuBtn.getAttribute('aria-expanded') === 'true'; }
  function paintMenuLabel() {
    menuBtn.setAttribute('aria-label', menuIsOpen() ? t('menuClose') : t('menuOpen'));
  }
  function openMenu() {
    /* Safari no enfoca los botones al tocarlos: el foco parte del botón y vuelve a él */
    menuBtn.focus({ preventScroll: true });
    lastFocus = menuBtn;
    menu.hidden = false;
    menu.removeAttribute('inert');
    menu.scrollTop = 0;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { if (menuIsOpen()) menu.classList.add('open'); });
    });
    document.body.classList.add('menu-open');
    header.classList.remove('hide');
    header.classList.add('on-dark');
    menuBtn.setAttribute('aria-expanded', 'true');
    paintMenuLabel();
    setTimeout(function () {
      var a = $('a', menu);
      if (a && menuIsOpen() && document.activeElement === lastFocus) a.focus({ preventScroll: true });
    }, reduce ? 0 : 300);
  }
  function closeMenu(restore) {
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menu.setAttribute('inert', '');
    paintMenuLabel();
    setTimeout(function () { if (!menuIsOpen()) menu.hidden = true; }, reduce ? 0 : 760);
    onScroll();
    if (restore !== false) (lastFocus || menuBtn).focus({ preventScroll: true });
  }
  I.closeMenu = closeMenu;
  paintMenuLabel();
  I.onLang(paintMenuLabel);
  menuBtn.addEventListener('click', function () { menuIsOpen() ? closeMenu() : openMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"], a[href*="proyectos/"]')) closeMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (!menuIsOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
    if (e.key === 'Tab') {
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener('resize', function () { if (innerWidth > 900 && menuIsOpen()) closeMenu(false); });

  /* ---------- 6 · Videos de servicios: se cargan y reproducen solo si son visibles ---------- */
  var vio = ('IntersectionObserver' in window && !reduce && !lowData) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) {
        if (!v.dataset.loaded) { $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else v.pause();
    });
  }, { threshold: 0.25 }) : null;
  function bindLazyVideos() { if (vio) $$('video[data-lazy-video]').forEach(function (v) { if (!v.dataset.obs) { v.dataset.obs = '1'; vio.observe(v); } }); }
  bindLazyVideos();
  document.addEventListener('impulse:rendered', bindLazyVideos);

  /* ---------- 7 · Diálogos genéricos (privacidad, reunión) ---------- */
  function openDialog(d) {
    if (typeof d.showModal !== 'function') { d.setAttribute('open', ''); return; }
    d.showModal();
    document.body.style.overflow = 'hidden';
  }
  $$('dialog.modal-small').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    d.addEventListener('close', function () { document.body.style.overflow = ''; });
  });
  $$('dialog.reels [data-close]').forEach(function (b) { b.addEventListener('click', function () { b.closest('dialog').close(); }); });
  /* Resumen de privacidad: se abre desde el formulario, sin perder lo escrito */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-open-privacy]')) return;
    if (I.analitica && I.analitica.activa) { $('#privacyAnalytics').hidden = false; $('#resetConsent').hidden = false; }
    openDialog($('#privacyDialog'));
  });
  /* Las páginas legales se abren en el idioma elegido */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-legal]');
    if (a && I.lang === 'en') a.href = a.getAttribute('href').replace(/\?.*$/, '') + '?lang=en';
    else if (a) a.href = a.getAttribute('href').replace(/\?.*$/, '');
  }, true);
  var rc = $('#resetConsent'); if (rc) rc.addEventListener('click', function () { I.analitica.reiniciar(); });

  /* ---------- 8 · Portafolio (carrusel horizontal) ---------- */
  var car = $('#workCarousel'), track = $('#workTrack');
  if (car) (function () {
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
      c.classList.toggle('is-hidden', f !== 'all' && c.getAttribute('data-cats').split('|').indexOf(f) < 0);
    });
    car.scrollTo({ left: 0 });
    paintCarousel();
    I.track('portafolio_interaccion', { accion: 'filtro', categoria: f });
  });
  paintCarousel();
  addEventListener('resize', paintCarousel);
  document.addEventListener('impulse:rendered', paintCarousel);
  })();

  /* ---------- 9 · Comparadores antes/después (imagen y video) ---------- */
  function bindCompare(box, range, kind) {
    if (!box || !range) return null;
    function setPos(v) {
      v = Math.max(0, Math.min(100, v));
      box.style.setProperty('--pos', v + '%');
      range.value = Math.round(v);
      range.setAttribute('aria-valuetext', t('cmpValue', { n: Math.round(100 - v) }));
    }
    range.addEventListener('input', function () { box.classList.remove('animating'); setPos(+range.value); });
    range.addEventListener('change', function () { I.track('comparador_interaccion', { tipo: kind, accion: 'teclado' }); });
    var gesture = null;
    function posFromEvent(e) { var r = box.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    function startDrag(e) {
      gesture.dragging = true;
      box.classList.remove('animating');
      setPos(posFromEvent(e));
    }
    $$('img', box).forEach(function (im) { im.draggable = false; });
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || gesture) return;
      gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, dragging: false };
      try { box.setPointerCapture(e.pointerId); } catch (err) {}
      if (e.pointerType !== 'touch') {
        e.preventDefault();
        startDrag(e);
        range.focus({ preventScroll: true });
      }
    });
    box.addEventListener('pointermove', function (e) {
      if (!gesture || gesture.id !== e.pointerId) return;
      if (gesture.dragging) { setPos(posFromEvent(e)); return; }
      var dx = Math.abs(e.clientX - gesture.x), dy = Math.abs(e.clientY - gesture.y);
      if (dy > 8 && dy >= dx) { gesture = null; return; }
      if (dx > 8) startDrag(e);
    });
    box.addEventListener('pointerup', function (e) {
      if (!gesture || gesture.id !== e.pointerId) return;
      startDrag(e);
      gesture = null;
      I.track('comparador_interaccion', { tipo: kind, accion: 'arrastre' });
    });
    function endGesture(e) {
      if (gesture && gesture.id === e.pointerId) gesture = null;
    }
    box.addEventListener('pointercancel', endGesture);
    box.addEventListener('lostpointercapture', endGesture);
    setPos(50);
    I.onLang(function () { setPos(+range.value); });
    return setPos;
  }
  var cmpBox = $('#compareBox'), demoDone = false;
  var setPos = bindCompare(cmpBox, $('#compareRange'), 'imagen');
  bindCompare($('#vCompare'), $('#vCompareRange'), 'video');
  function demoCompare() {
    if (demoDone || reduce || !finePointer || !setPos) return;
    demoDone = true;
    cmpBox.classList.add('animating');
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(82); }, 500);
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(18); }, 1700);
    setTimeout(function () { if (cmpBox.classList.contains('animating')) setPos(50); }, 2900);
    setTimeout(function () { cmpBox.classList.remove('animating'); }, 4100);
  }
  /* pestañas Imagen / Video */
  var cTabs = $$('#cmpTabImg, #cmpTabVid');
  function setCmpTab(b, focus) {
    cTabs.forEach(function (x) {
      var on = x === b;
      x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) b.focus();
    if (b.id === 'cmpTabVid') { if (I.videoCompare) I.videoCompare.activate(); }
    else if (I.videoCompare) I.videoCompare.pause();
    I.track('comparador_interaccion', { tipo: b.id === 'cmpTabVid' ? 'video' : 'imagen', accion: 'pestana' });
  }
  cTabs.forEach(function (b, i) {
    b.addEventListener('click', function () { setCmpTab(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setCmpTab(cTabs[(i + 1) % 2], true); }
    });
  });

  /* ---------- 10 · Servicios y planes → cotizador ---------- */
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-quote-service]');
    if (s) {
      var id = s.getAttribute('data-quote-service');
      I.track('servicio_consultado', { servicio: id });
      if (I.quickPreselect) I.quickPreselect(id);
      I.quote.preselect({ servicio: id, origen: 'servicio' });
      return;
    }
    var p = e.target.closest('[data-quote-plan]');
    if (p) {
      I.track('cta_click', { ubicacion: 'plan_' + p.getAttribute('data-quote-plan') });
      I.quote.preselect({ colaboracion: p.getAttribute('data-quote-plan'), origen: 'plan' });
    }
  });
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.matches && d.matches('details[data-service]') && d.open) I.track('servicio_consultado', { servicio: d.getAttribute('data-service'), accion: 'detalle' });
  }, true);

  /* ---------- 11 · FAQ (acordeón accesible) ---------- */
  var faqList = $('#faqList');
  if (faqList) faqList.addEventListener('click', function (e) {
    var q = e.target.closest('.acc-q');
    if (!q) return;
    var item = q.closest('.acc-item'), open = q.getAttribute('aria-expanded') !== 'true';
    q.setAttribute('aria-expanded', String(open));
    item.classList.toggle('open', open);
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
      var el = e.target;
      /* Nunca sobre texto, precios, formularios ni botones */
      cur.classList.toggle('on', !!(el.closest && el.closest('.vt-stage, .compare-box')));
      cur.classList.toggle('drag', !!(el.closest && el.closest('.carousel, .compare-box')) && !el.closest('button,a'));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
  }

  /* ---------- 14 · Varios ---------- */
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
