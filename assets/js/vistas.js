/* =====================================================================
   VISTAS · piezas visuales reutilizables sin acceso al DOM.
   Las usa la página principal, las páginas de proyectos y el generador
   (herramientas/generar.js), por eso no deben tocar document.
   ===================================================================== */
(function (I) {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function L(v) { return I.L ? I.L(v) : (v && typeof v === 'object' ? v.es : v || ''); }
  function en() { return I.lang === 'en'; }

  /* Maquetas de los proyectos conceptuales sin material fotográfico */
  I.mockHTML = function (kind, mini) {
    var c = mini ? ' mock-mini' : '';
    if (kind === 'cafe') {
      return '<div class="mock mock-cafe' + c + '" aria-hidden="true"><span>CAFÉ DE BARRIO</span><strong>' + (en() ? 'A good<br>day starts<br>here.' : 'Un buen<br>día empieza<br>aquí.') + '</strong><small>' + (en() ? 'COFFEE · BREAD · GATHERINGS' : 'CAFÉ · PAN · ENCUENTROS') + '</small></div>';
    }
    return '<div class="mock mock-social' + c + '" aria-hidden="true"><span>IMPULSE / SOCIAL</span><strong>Stop<br>the<br>scroll.</strong><small>' + (en() ? 'CONTENT THAT CONNECTS' : 'CONTENIDO QUE CONECTA') + '</small></div>';
  };

  /* Visual de un proyecto: póster vertical 9:16 sobre fondo difuminado, o maqueta */
  I.projectVisual = function (p, opts) {
    opts = opts || {};
    var m = p.media || {};
    if (m.tipo === 'video' || m.tipo === 'imagen') {
      var src = m.tipo === 'video' ? m.poster : m.imagen;
      return '<div class="pv-vert"><img class="pv-bg" src="' + esc(src) + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
        '<img class="pv-fg" src="' + esc(src) + '" alt="' + esc(L(m.alt)) + '" width="360" height="640" loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async"></div>';
    }
    return '<div class="mock-dots" aria-hidden="true"></div>' + I.mockHTML(m.maqueta, opts.mini);
  };
})(typeof window !== 'undefined' ? (window.IMPULSE = window.IMPULSE || {}) : global.IMPULSE);
