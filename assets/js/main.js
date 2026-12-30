/* =====================================================================
   MAIN · encabezado, menú, tema, ventanas, preguntas, comparador y pie
   Sin dependencias. Lo usan todas las páginas: cada parte se activa solo
   si su elemento existe.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, $ = I.util.$, $$ = I.util.$$, t = I.t;
  var root = document.documentElement, body = document.body;
  var header = $('#siteHeader');

  /* ---------- tema ---------- */
  var tema = $('#themeToggle');
  function pintarTema() { tema.setAttribute('aria-label', t(root.dataset.theme === 'dark' ? 'themeLight' : 'themeDark')); }
  function ponerTema(nombre) { root.dataset.theme = nombre; pintarTema(); }
  tema.addEventListener('click', function () {
    I.despues(function () {
      ponerTema(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem('impulse-theme', root.dataset.theme); } catch (e) {}
    });
  });
  /* Sigue al sistema mientras la persona no haya elegido */
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var elegido = null; try { elegido = localStorage.getItem('impulse-theme'); } catch (err) {}
    if (!elegido) ponerTema(e.matches ? 'dark' : 'light');
  });
  pintarTema(); I.onLang(pintarTema);

  /* ---------- encabezado: fondo, tono de la sección y botón de WhatsApp ---------- */
  var oscuras = $$('main [data-tone="dark"], .ft'), wa = $('#waFloat');
  var espera = false;
  function menuAbierto() { return body.classList.contains('menu-abierto'); }
  function alBajar() {
    espera = false;
    var linea = header.offsetHeight * .6, alto = innerHeight;
    var oscuro = menuAbierto() || oscuras.some(function (s) { var r = s.getBoundingClientRect(); return r.top <= linea && r.bottom > linea; });
    header.classList.toggle('con-fondo', scrollY > 12);
    if (oscuro) header.setAttribute('data-tone', 'dark'); else header.removeAttribute('data-tone');
    /* WhatsApp flotante: donde no hay otro botón de WhatsApp a la vista */
    if (wa) wa.classList.toggle('ver', !menuAbierto() && !$$('#inicio, #plResumen, #cotizar, #ct, #pie').some(function (s) { var r = s.getBoundingClientRect(); return r.top < alto * .95 && r.bottom > alto * .2; }));
  }
  function pedir() { if (!espera) { espera = true; requestAnimationFrame(alBajar); } }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  alBajar();

  /* Sección actual en la navegación */
  var enlaces = $$('.nav-list a').filter(function (a) { return a.hash && a.pathname === location.pathname; });
  if (enlaces.length) {
    var mira = new IntersectionObserver(function (vistas) {
      vistas.forEach(function (v) {
        enlaces.forEach(function (a) { if (a.hash === '#' + v.target.id) { if (v.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } });
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    enlaces.forEach(function (a) { var s = $(a.hash); if (s) mira.observe(s); });
  }

  /* ---------- menú del celular ---------- */
  var menu = $('#mobileMenu'), boton = $('#menuToggle');
  function pintarMenu() { boton.setAttribute('aria-label', t(menuAbierto() ? 'menuClose' : 'menuOpen')); boton.setAttribute('aria-expanded', String(menuAbierto())); }
  function abrirMenu() {
    menu.hidden = false; menu.scrollTop = 0;
    body.classList.add('menu-abierto');
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (menuAbierto()) menu.classList.add('abierto'); }); });
    body.style.overflow = 'hidden';
    pintarMenu(); alBajar();
  }
  function cerrarMenu(volver) {
    menu.classList.remove('abierto');
    body.classList.remove('menu-abierto');
    body.style.overflow = '';
    setTimeout(function () { if (!menuAbierto()) menu.hidden = true; }, I.reduce ? 0 : 560);
    pintarMenu(); alBajar();
    if (volver) boton.focus({ preventScroll: true });
  }
  boton.addEventListener('click', function () { if (menuAbierto()) cerrarMenu(true); else abrirMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a, [data-meet]')) cerrarMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (!menuAbierto()) return;
    if (e.key === 'Escape') { e.preventDefault(); cerrarMenu(true); }
    if (e.key === 'Tab') {
      /* El foco da la vuelta entre el botón y los enlaces del menú */
      var f = [boton].concat($$('a, button', menu)), i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  matchMedia('(min-width:1001px)').addEventListener('change', function (e) { if (e.matches && menuAbierto()) cerrarMenu(false); });
  I.onLang(pintarMenu);

  /* ---------- ventanas ---------- */
  I.abrir = function (d) { d.showModal(); root.style.overflow = 'hidden'; };
  /* Se cierran con su botón, con Escape o tocando afuera */
  document.addEventListener('click', function (e) {
    var d = e.target.closest('dialog');
    if (d && (e.target === d || e.target.closest('[data-close]'))) d.close();
  });
  document.addEventListener('close', function () { root.style.overflow = ''; }, true);
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-privacy]')) {
      var mide = !!(I.sitio.analitica || {}).ga4Id;
      $('#privacyAnalytics').hidden = $('#resetConsent').hidden = !mide;
      I.abrir($('#privacyDialog'));
    }
    if (e.target.closest('#resetConsent')) { try { localStorage.removeItem('impulse-consent'); } catch (err) {} location.reload(); }
    /* Las páginas legales se abren en el idioma elegido */
    var legal = e.target.closest('a[data-legal]');
    if (legal) legal.search = I.lang === 'en' ? '?lang=en' : '';
  }, true);

  /* ---------- preguntas frecuentes ---------- */
  var preguntas = $('#faqList');
  if (preguntas) preguntas.addEventListener('click', function (e) {
    var q = e.target.closest('.fq-q'), mas = e.target.closest('.fq-mas');
    if (q) {
      var abierta = q.closest('.fq-item').classList.toggle('abierta');
      q.setAttribute('aria-expanded', String(abierta));
    }
    if (mas) { preguntas.classList.add('completa'); $('.fq-extra .fq-q', preguntas).focus(); mas.remove(); }
  });

  /* ---------- antes y después ---------- */
  var caja = $('#compareBox'), rango = $('#compareRange');
  if (caja) {
    var gesto = null, sola = false;
    var mover = function (v) {
      v = Math.max(0, Math.min(100, v));
      caja.style.setProperty('--pos', v + '%');
      rango.value = Math.round(v);
      rango.setAttribute('aria-valuetext', t('cmpValue', { n: Math.round(100 - v) }));
    };
    var seguir = function (e) { var r = caja.getBoundingClientRect(); sola = false; caja.classList.remove('sola'); mover((e.clientX - r.left) / r.width * 100); };
    rango.addEventListener('input', function () { sola = false; caja.classList.remove('sola'); mover(+rango.value); });
    caja.addEventListener('dragstart', function (e) { e.preventDefault(); });
    caja.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, sigue: e.pointerType !== 'touch' };
      caja.setPointerCapture(e.pointerId);
      if (gesto.sigue) { e.preventDefault(); seguir(e); rango.focus({ preventScroll: true }); }
    });
    caja.addEventListener('pointermove', function (e) {
      if (!gesto || gesto.id !== e.pointerId) return;
      if (!gesto.sigue) {
        /* Con el dedo: hacia el lado compara, hacia arriba o abajo desplaza la página */
        var dx = Math.abs(e.clientX - gesto.x), dy = Math.abs(e.clientY - gesto.y);
        if (dy > 8 && dy >= dx) { gesto = null; return; }
        if (dx <= 8) return;
        gesto.sigue = true;
      }
      seguir(e);
    });
    caja.addEventListener('pointerup', function (e) { if (gesto && gesto.id === e.pointerId) { seguir(e); gesto = null; I.track('comparador_interaccion'); } });
    caja.addEventListener('lostpointercapture', function () { gesto = null; });
    mover(50); I.onLang(function () { mover(+rango.value); });
    /* La primera vez se mueve sola: muestra que la línea se arrastra */
    if (!I.reduce) {
      var primera = new IntersectionObserver(function (v) {
        if (!v[0].isIntersecting) return;
        primera.disconnect(); sola = true; caja.classList.add('sola');
        [[400, 78], [1700, 26], [3000, 50]].forEach(function (p) { setTimeout(function () { if (sola) mover(p[1]); }, p[0]); });
        setTimeout(function () { sola = false; caja.classList.remove('sola'); }, 4300);
      }, { threshold: .6 });
      primera.observe(caja);
    }
  }

  /* ---------- pie: el logo se arma con sus dos mitades ---------- */
  var logo = $('#ftLogo');
  if (logo && !I.reduce) {
    if (logo.getBoundingClientRect().top > innerHeight) {
      logo.classList.add('por-armar');
      var arma = new IntersectionObserver(function (v) { if (v[0].isIntersecting) { logo.classList.remove('por-armar'); arma.disconnect(); } }, { threshold: .35 });
      arma.observe(logo);
    }
    /* Con mouse, las mitades se corren en sentidos opuestos */
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var meta = 0, va = 0, cuadro = 0;
      var paso = function () {
        va += (meta - va) * .12; logo.style.setProperty('--slice', va.toFixed(4));
        cuadro = Math.abs(meta - va) > .001 ? requestAnimationFrame(paso) : 0;
      };
      var hacia = function (v) { meta = v; if (!cuadro) cuadro = requestAnimationFrame(paso); };
      logo.addEventListener('pointermove', function (e) { var r = logo.getBoundingClientRect(); hacia(Math.max(-.6, Math.min(.6, (e.clientX - r.left) / r.width - .5))); });
      logo.addEventListener('pointerleave', function () { hacia(0); });
    }
  }
  $$('[data-anio]').forEach(function (s) { s.textContent = new Date().getFullYear(); });

  /* ---------- lo que se carga solo cuando corresponde ---------- */
  if ((I.sitio.analitica || {}).ga4Id) I.cargar('assets/js/analitica.js');
  /* Navidad (config/sitio.js → navidad). Para verla fuera de fecha: ?navidad=1 */
  var nv = I.sitio.navidad || {}, hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Santiago' }).slice(5);
  if (/[?&]navidad=1\b/.test(location.search) || (nv.activa && hoy >= nv.desde && hoy <= nv.hasta)) I.cargar('assets/js/navidad.js');
})();
