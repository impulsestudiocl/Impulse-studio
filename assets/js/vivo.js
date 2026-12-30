/* =====================================================================
   Video corto y sin sonido encima de su captura: <div data-vivo-src="…">
   Se carga al acercarse y se pausa fuera de la pantalla.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE;
  if (I.sinVideo) return;
  I.util.$$('[data-vivo-src]').forEach(function (caja) {
    var v = null;
    new IntersectionObserver(function (vistas) {
      if (!vistas[vistas.length - 1].isIntersecting) { if (v) v.pause(); return; }
      if (!v) {
        v = document.createElement('video');
        v.muted = v.loop = v.playsInline = true; v.tabIndex = -1; v.className = 'clip';
        v.addEventListener('playing', function () { v.classList.add('listo'); });
        v.src = caja.getAttribute('data-vivo-src');
        caja.appendChild(v);
      }
      v.play().catch(function () {});
    }, { rootMargin: '100px 0px' }).observe(caja);
  });
})();
