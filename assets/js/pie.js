/* =====================================================================
   PIE DE PÁGINA · logo animado
   - Al aparecer, el logo real se arma con sus dos mitades (la de arriba
     entra desde la izquierda y la de abajo desde la derecha) y una luz
     verde recorre la línea de corte. Después, un brillo lo cruza cada
     tanto (CSS en rework.css).
   - Con mouse: las mitades se desplazan en sentidos opuestos según el
     cursor y un resplandor verde lo sigue por el pie.
   - Con «reducir movimiento» el logo aparece armado y quieto.
   ===================================================================== */
(function () {
  'use strict';
  var logo = document.getElementById('ftLogo');
  var foot = document.getElementById('pie');
  if (!logo || !foot) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { logo.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(logo);
  } else {
    logo.classList.add('is-in');
  }

  if (reduce || !(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches)) return;

  var target = 0, current = 0, raf = 0;
  function step() {
    raf = 0;
    current += (target - current) * 0.12;
    logo.style.setProperty('--slice', current.toFixed(4));
    if (Math.abs(target - current) > 0.001) raf = requestAnimationFrame(step);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(step); }

  foot.addEventListener('pointermove', function (e) {
    var r = foot.getBoundingClientRect();
    foot.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    foot.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    var lr = logo.getBoundingClientRect();
    target = Math.max(-0.6, Math.min(0.6, (e.clientX - lr.left) / lr.width - 0.5));
    kick();
  });
  foot.addEventListener('pointerenter', function () { foot.classList.add('is-hover'); });
  foot.addEventListener('pointerleave', function () { foot.classList.remove('is-hover'); target = 0; kick(); });
})();
