/* =====================================================================
   NAVIDAD · gorro en el logo y en el pie, cinta y árbol sobre los planes
   Lo carga assets/js/main.js solo en las fechas de config/sitio.js →
   navidad (o con ?navidad=1). El resto del año no se descarga nada.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, $ = I.util.$;
  var CINTA = '<svg class="nv-cinta" viewBox="0 0 1440 150" preserveAspectRatio="none" fill="none"><defs><linearGradient id="nvLarga" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse"><stop style="stop-color:var(--nv-c1)"/><stop offset=".3" stop-color="#3fcf47"/><stop offset=".62" style="stop-color:var(--nv-c3)"/><stop offset="1" stop-color="#12801a"/></linearGradient></defs><path d="M-30 62C120 18 230 118 380 92S610 20 760 58 980 128 1110 86 1290 30 1470 74" stroke="url(#nvLarga)" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
  var ARBOL = '<svg class="nv-arbol" viewBox="40 0 480 470" fill="none" focusable="false"><defs><linearGradient id="nvOro" x1="260" y1="27" x2="300" y2="90" gradientUnits="userSpaceOnUse"><stop stop-color="#fbe7a1"/><stop offset="1" stop-color="#e8a93a"/></linearGradient><linearGradient id="nvCinta" x1="100" y1="60" x2="440" y2="440" gradientUnits="userSpaceOnUse"><stop style="stop-color:var(--nv-c1)"/><stop offset=".38" stop-color="#3fcf47"/><stop offset=".7" style="stop-color:var(--nv-c3)"/><stop offset="1" stop-color="#12801a"/></linearGradient><radialGradient id="nvHalo"><stop stop-color="#3fcf47" stop-opacity=".22"/><stop offset="1" stop-color="#3fcf47" stop-opacity="0"/></radialGradient><radialGradient id="nvBrillo"><stop stop-color="#ffe7a3" stop-opacity=".9"/><stop offset="1" stop-color="#ffe7a3" stop-opacity="0"/></radialGradient></defs><ellipse class="t-halo" cx="280" cy="230" rx="220" ry="205" fill="url(#nvHalo)"/><ellipse cx="280" cy="427" rx="150" ry="16" fill="#000" opacity=".28"/><circle class="t-star-glow" cx="280" cy="57" r="46" fill="url(#nvBrillo)"/><path class="t-star" d="M280 27l8 22 23 8-23 8-8 22-8-22-23-8 23-8z" fill="url(#nvOro)"/><path class="t-spiral" pathLength="1" d="M280 91C258 124 234 151 202 166c44 7 96-6 130-31-6 33-71 74-160 93 65 13 151-5 195-47-14 48-99 93-228 116 95 15 193-11 244-53-12 50-107 99-244 120 105 15 204-4 282-57" stroke="url(#nvCinta)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="t-balls"><circle cx="228" cy="164" r="6" fill="#d7263d"/><circle cx="305" cy="193" r="6" fill="#f4c95d"/><circle cx="168" cy="232" r="5" fill="#f4c95d"/><circle cx="318" cy="228" r="5" fill="#d7263d"/><circle cx="211" cy="270" r="7" fill="#d7263d"/><circle cx="344" cy="273" r="6" fill="#f4c95d"/><circle cx="275" cy="320" r="7" fill="#d7263d"/><circle cx="262" cy="118" r="3.5" fill="#f3f1ea"/></g><g class="t-sparks" stroke="#cfe6c6" stroke-width="1.6" stroke-linecap="round"><path d="M104 174v18m-9-9h18"/><path d="M443 87v20m-10-10h20"/><path d="M475 202v14m-7-7h14"/><path d="M80 340v18m-9-9h18"/><path d="M363 72v12m-6-6h12"/></g><g class="t-gift"><g transform="translate(170 348)"><rect y="14" width="100" height="65" rx="3" fill="#d7263d"/><rect x="-4" width="108" height="19" rx="3" fill="#b81e32"/><path d="M50 0v79" stroke="#f3f1ea" stroke-width="11"/><path d="M50 1C12-1 12-33 30-23c12 7 20 24 20 24Zm0 0c37-1 38-34 20-24C58-16 50 1 50 1Z" stroke="#f3f1ea" stroke-width="3"/></g></g><g class="t-gift t-gift-b"><g transform="translate(278 372)"><rect y="11" width="83" height="43" rx="3" fill="#efede5"/><rect x="-3" width="89" height="15" rx="3" fill="#f3f1ea"/><path d="M42 0v54" stroke="#12801a" stroke-width="9"/><path d="M42 1C14-1 14-24 28-17c8 4 14 18 14 18Zm0 0c28-1 28-24 14-17C48-13 42 1 42 1Z" stroke="#12801a" stroke-width="3"/></g></g></svg>';
  var BOLAS = [['r', 15, 58], ['o', 33, 49], ['r', 55, 40], ['o', 71, 52]]; /* color, izquierda %, arriba % */

  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = I.ruta('assets/css/navidad.css');
  css.onload = adornar;
  document.head.appendChild(css);

  function pieza(clase, html) { var d = document.createElement('div'); d.className = clase; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html || ''; return d; }
  function adornar() {
    $('.logo').appendChild(pieza('nv-gorro'));
    var pie = $('#ftLogo');
    if (pie) pie.appendChild(pieza('nv-gorro-pie', '<img src="' + I.ruta('assets/img/marca/gorro.webp') + '" alt="" loading="lazy" decoding="async">'));
    var planes = $('#precios');
    if (!planes) return;
    planes.classList.add('con-navidad');
    planes.insertBefore(pieza('nv', '<div class="nv-arriba">' + CINTA + BOLAS.map(function (b) { return '<i class="nv-bola nv-' + b[0] + '" style="left:' + b[1] + '%;top:' + b[2] + '%"></i>'; }).join('') + '</div>'), planes.firstChild);
    $('.cabeza', planes).appendChild(pieza('nv-caja', ARBOL));
    /* El trazo se dibuja una vez, al llegar a los planes */
    new IntersectionObserver(function (v, o) { if (v[0].isIntersecting) { planes.classList.add('nv-ver'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe(planes);
  }
})();
