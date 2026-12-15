/* Impulse Studio · versión experimental «Vitrina». Sin dependencias. */
(function () {
  'use strict';

  var sitio = (window.IMPULSE && IMPULSE.sitio) || {};
  var WSP = 'https://wa.me/' + ((sitio.whatsapp && sitio.whatsapp.numero) || '56999438916') + '?text=';
  var CORREO = sitio.correo || 'impulse.studio.cl@gmail.com';
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Entrada de la portada */
  requestAnimationFrame(function () { document.documentElement.classList.add('cargado'); });

  /* ---------- Portada: el rubro cambia junto con la página de fondo ---------- */
  (function portada() {
    var palabras = ['joyería', 'pastelería', 'perfumería', 'tienda de repuestos'];
    var DURACION = 5200;
    var seccion = $('.portada');
    var rubro = $('#rubro');
    var imgs = $$('.escena-img');
    var items = $$('.indice-item');
    var pausa = $('#pausaPortada');
    var actual = 0, reloj = null, pausado = quieto;

    seccion.style.setProperty('--duracion', DURACION + 'ms');

    function mostrar(i) {
      actual = (i + palabras.length) % palabras.length;
      imgs.forEach(function (img, k) {
        if (k === actual && img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; }
        img.classList.toggle('es-activa', k === actual);
      });
      // quitar y volver a marcar reinicia la barra de progreso
      items.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      seccion.offsetWidth;
      items[actual].setAttribute('aria-pressed', 'true');
      if (quieto) { rubro.textContent = palabras[actual]; return; }
      rubro.classList.add('estirando');
      setTimeout(function () { rubro.textContent = palabras[actual]; rubro.classList.remove('estirando'); }, 320);
    }
    function programar() {
      clearTimeout(reloj);
      if (pausado) return;
      var sig = imgs[(actual + 1) % imgs.length];
      if (sig.dataset.src) { sig.src = sig.dataset.src; delete sig.dataset.src; }
      reloj = setTimeout(function () { mostrar(actual + 1); programar(); }, DURACION);
    }
    function fijarPausa(valor) {
      pausado = valor;
      seccion.classList.toggle('en-pausa', valor);
      pausa.setAttribute('aria-pressed', String(valor));
      pausa.textContent = valor ? 'Reanudar' : 'Pausar';
      mostrar(actual);
      programar();
    }

    items.forEach(function (b, k) {
      b.addEventListener('click', function () { mostrar(k); programar(); });
    });
    pausa.addEventListener('click', function () { fijarPausa(!pausado); });
    // Detener el ciclo cuando la portada no se ve
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        if (pausado) return;
        if (e[0].isIntersecting) programar(); else clearTimeout(reloj);
      }).observe(seccion);
    }
    if (quieto) fijarPausa(true); else programar();
  })();

  /* ---------- Enlaces que escriben el mensaje de WhatsApp ---------- */
  $$('[data-wsp]').forEach(function (a) {
    a.href = WSP + encodeURIComponent(a.dataset.wsp);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Pizarra: días que quedan (hora de Chile) ---------- */
  (function pizarra() {
    var dias = $('#diasRestantes');
    if (!dias || !window.ImpulseHoliday) return;
    var cfg = window.ImpulseHoliday.config;
    var hoy = new Intl.DateTimeFormat('en-CA', { timeZone: cfg.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    var n = Math.round((Date.parse(cfg.end) - Date.parse(hoy)) / 864e5) + 1; // incluye el día de hoy
    if (n < 1) n = 0;
    dias.textContent = n;
    $('#diasTexto').textContent = n === 1 ? 'último día para aprovecharlos' : 'días para aprovecharlos';
  })();

  /* ---------- Proyectos: la página sigue al cursor ---------- */
  (function seguidor() {
    var img = $('#seguidor');
    if (!img || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var x = 0, y = 0, tx = 0, ty = 0, anim = null;
    // a la derecha del cursor, sin salirse de la ventana
    var medio = 0;
    function destino(cx) { return Math.min(cx + medio + 56, window.innerWidth - medio - 16); }
    function paso() {
      x += (tx - x) * (quieto ? 1 : .18);
      y += (ty - y) * (quieto ? 1 : .18);
      img.style.transform = 'translate3d(' + (x - medio) + 'px,' + (y - img.offsetHeight / 2) + 'px,0)';
      anim = Math.abs(tx - x) + Math.abs(ty - y) > .5 ? requestAnimationFrame(paso) : null;
    }
    $$('.fila').forEach(function (fila) {
      fila.addEventListener('pointerenter', function (e) {
        img.src = fila.dataset.img;
        medio = img.offsetWidth / 2;
        x = tx = destino(e.clientX); y = ty = e.clientY;
        img.classList.add('visible');
        paso();
      });
      fila.addEventListener('pointermove', function (e) {
        tx = destino(e.clientX); ty = e.clientY;
        if (!anim) anim = requestAnimationFrame(paso);
      });
      fila.addEventListener('pointerleave', function () { img.classList.remove('visible'); });
    });
  })();

  /* ---------- Visor de páginas en vivo y showreel ---------- */
  (function visores() {
    var visor = $('#visor'), marco = $('#visorMarco');
    var reel = $('#reel'), video = $('#reelVideo');

    $$('[data-visor]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (typeof visor.showModal !== 'function') { window.open(b.dataset.visor, '_blank', 'noopener'); return; }
        $('#visorTitulo').textContent = b.dataset.visorTitulo;
        $('#visorNueva').href = b.dataset.visor;
        marco.src = b.dataset.visor;
        visor.showModal();
      });
    });
    $$('[data-abrir-reel]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (typeof reel.showModal !== 'function') { window.open(video.querySelector('source').src, '_blank', 'noopener'); return; }
        reel.showModal();
        video.play().catch(function () {});
      });
    });
    [visor, reel].forEach(function (d) {
      d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-cerrar')) d.close(); });
    });
    visor.addEventListener('close', function () { marco.src = 'about:blank'; });
    reel.addEventListener('close', function () { video.pause(); });
  })();

  /* ---------- Antes y después ---------- */
  $$('.deslizador').forEach(function (d) {
    var control = $('.deslizador-control', d);
    control.addEventListener('input', function () { d.style.setProperty('--pos', control.value + '%'); });
  });

  (function pestanas() {
    var tabs = $$('.pestanas [role="tab"]');
    var videos = $$('.videos-par video');
    function elegir(tab, enfocar) {
      tabs.forEach(function (t) {
        var si = t === tab;
        t.setAttribute('aria-selected', String(si));
        t.tabIndex = si ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !si;
      });
      if (enfocar) tab.focus();
      var esVideo = tab.id === 'tab-video';
      videos.forEach(function (v) {
        if (esVideo && !quieto) { v.currentTime = 0; v.play().catch(function () {}); } else v.pause();
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { elegir(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); elegir(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    // Mantener los dos videos alineados
    if (videos.length === 2) {
      videos[0].addEventListener('timeupdate', function () {
        if (Math.abs(videos[1].currentTime - videos[0].currentTime) > .25) videos[1].currentTime = videos[0].currentTime;
      });
    }
  })();

  /* ---------- Filtro de plantillas ---------- */
  (function filtros() {
    var botones = $$('.filtros button');
    var fichas = $$('.ficha');
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filtro;
        botones.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        fichas.forEach(function (fi) { fi.hidden = f !== 'todas' && fi.dataset.grupo !== f; });
      });
    });
  })();

  /* ---------- Armador del mensaje ---------- */
  (function armador() {
    var form = $('#armador');
    if (!form) return;
    var vista = $('#mensajeVista'), wsp = $('#enviarWsp'), correo = $('#enviarCorreo');
    function texto() {
      var necesito = form.elements.necesito.value;
      var negocio = form.elements.negocio.value.trim();
      var plazo = form.elements.plazo.value;
      return 'Hola Impulse Studio, necesito ' + necesito +
        (negocio ? ' para ' + negocio : '') + '. Lo necesito ' + plazo + '.';
    }
    function actualizar() {
      var t = texto();
      vista.textContent = t;
      wsp.href = WSP + encodeURIComponent(t);
      correo.href = 'mailto:' + CORREO + '?subject=' + encodeURIComponent('Cotización desde la web') + '&body=' + encodeURIComponent(t);
    }
    form.addEventListener('input', actualizar);
    form.addEventListener('submit', function (e) { e.preventDefault(); wsp.click(); });
    actualizar();
  })();

  /* ---------- Botón fijo en móvil (aparece al dejar la portada) ---------- */
  (function barraMovil() {
    var barra = $('#barraMovil'), portada = $('.portada'), cotizar = $('#cotizar');
    if (!barra || !('IntersectionObserver' in window)) return;
    var enPortada = true, enCotizar = false;
    function pintar() { barra.classList.toggle('visible', !enPortada && !enCotizar); }
    new IntersectionObserver(function (e) { enPortada = e[0].isIntersecting; pintar(); }, { threshold: .15 }).observe(portada);
    new IntersectionObserver(function (e) { enCotizar = e[0].isIntersecting; pintar(); }).observe(cotizar);
  })();
})();
