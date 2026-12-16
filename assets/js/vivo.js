/* =====================================================================
   V2.7 · «Después» en vivo
   Muestra la página real (con sus animaciones) dentro del comparador
   antes/después, en miniatura. No es un enlace: no recibe clics ni foco.
   - Se carga solo cuando el comparador está por aparecer en pantalla.
   - En pantallas chicas, con «reducir movimiento» o con ahorro de datos
     se queda la captura fija.
   - Si la página no carga, también se queda la captura fija.
   Configuración: atributo data-vivo-src en index.html.
   ===================================================================== */
(function () {
  var box = document.querySelector('[data-vivo-src]');
  if (!box) return;
  var src = box.getAttribute('data-vivo-src');
  var ANCHO = parseInt(box.getAttribute('data-vivo-ancho'), 10) || 1440;
  var ALTO = Math.round(ANCHO * 10 / 16);

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahorro = navigator.connection && navigator.connection.saveData;
  var small = window.matchMedia && window.matchMedia('(max-width: 760px), (max-width: 1000px) and (pointer: coarse)').matches;
  if (!src || small || reduce || ahorro) return;

  var frame = null;
  function escalar() {
    if (!frame) return;
    frame.style.transform = 'scale(' + (box.clientWidth / ANCHO) + ')';
  }

  function cargar() {
    frame = document.createElement('iframe');
    frame.src = src;
    frame.title = box.getAttribute('data-vivo-titulo') || '';
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('scrolling', 'no');
    /* puede ejecutar sus animaciones, pero no navegar esta página ni abrir ventanas */
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.width = ANCHO;
    frame.height = ALTO;
    frame.className = 'cmp-vivo-frame';
    frame.addEventListener('load', function () {
      /* pequeña espera para que la página pinte su primera escena */
      setTimeout(function () { box.classList.add('listo'); }, 400);
    });
    box.appendChild(frame);
    escalar();
    if (window.ResizeObserver) new ResizeObserver(escalar).observe(box);
    else window.addEventListener('resize', escalar);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); cargar(); }
    }, { rootMargin: '400px 0px' });
    io.observe(box);
  } else {
    cargar();
  }
})();
