/* =====================================================================
   «Después» en movimiento
   Grabación corta de la página real encima de su captura, en el comparador
   antes/después. Se carga al acercarse y se pausa fuera de pantalla.
   Con «reducir movimiento» o ahorro de datos queda la captura fija.
   Configuración: atributo data-vivo-src en index.html.
   ===================================================================== */
(function () {
  var box = document.querySelector('[data-vivo-src]');
  if (!box || !('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahorro = navigator.connection && navigator.connection.saveData;
  if (reduce || ahorro) return;
  var v = null;
  new IntersectionObserver(function (entries) {
    var cerca = entries[entries.length - 1].isIntersecting;
    if (!cerca) { if (v) v.pause(); return; }
    if (!v) {
      v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.tabIndex = -1;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.disablePictureInPicture = true;
      v.className = 'vt-clip';
      v.addEventListener('playing', function () { v.classList.add('listo'); box.classList.add('listo'); });
      v.src = box.getAttribute('data-vivo-src');
      box.appendChild(v);
    }
    var p = v.play(); if (p) p.catch(function () {});
  }, { rootMargin: '100px 0px' }).observe(box);
})();
