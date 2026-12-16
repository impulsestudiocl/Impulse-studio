/* =====================================================================
   NAVIDAD 2026 · decoración de fondo
   - Tiras de luces sueltas, al azar y desordenadas por el fondo de toda
     la página (de arriba hasta el pie). Cada tira se enciende al aparecer.
   - Destellos sueltos (luces desenfocadas) y regalitos esparcidos.
   - Gorro navideño en el logo del encabezado.
   Va detrás del contenido y no sigue la pantalla. El azar es fijo
   (semilla), así la decoración no cambia de lugar al recargar.
   Solo con html[data-holiday="active"|"preview"] (config/navidad.js).
   ===================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  var mode = root.dataset.holiday;
  if (mode !== 'active' && mode !== 'preview') return;
  if (!document.createElementNS || !window.requestAnimationFrame) return;

  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#ffcf5a', '#ff4f63', '#4fdc6e', '#fff0c2', '#5fb4ff', '#ff8ad8'];
  var GIFTS = [ /* caja, tapa, cinta */
    ['#e23345', '#c22536', '#fff3d6'], ['#2fa83a', '#23862d', '#ffd166'], ['#f4efe4', '#ddd6c6', '#d7263d'],
    ['#f2b632', '#d99a1c', '#1f7a2a'], ['#3d7bd9', '#2c62b5', '#ffffff'], ['#b73ad1', '#9227ab', '#ffe28a']
  ];

  /* ---------- gorro en el logo del encabezado ---------- */
  var brand = document.getElementById('brandLogo');
  if (brand) {
    brand.dataset.lightLogo = 'assets/img/marca/logo-gorro-claro.png';
    brand.dataset.darkLogo = 'assets/img/marca/logo-gorro-oscuro.png';
    brand.setAttribute('width', '600'); brand.setAttribute('height', '139');
    brand.classList.add('con-gorro');
    var header = document.getElementById('siteHeader');
    var dark = root.dataset.theme === 'dark' || (header && header.classList.contains('on-dark')) || document.body.classList.contains('menu-open');
    brand.setAttribute('src', dark ? brand.dataset.darkLogo : brand.dataset.lightLogo);
  }

  /* ---------- azar con semilla ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function absTop(node) { return node.getBoundingClientRect().top + window.scrollY; }

  /* Capas: una para el fondo general y una dentro de cada sección con fondo
     propio (cotizar y pie), para que las luces lleguen hasta abajo. */
  var layers = [];
  function makeLayer(host) {
    var svg = el('svg', { class: 'xm-layer', 'aria-hidden': 'true', focusable: 'false' });
    if (host) { host.classList.add('xm-host'); host.insertBefore(svg, host.firstChild); }
    else document.body.insertBefore(svg, document.body.firstChild);
    return { host: host, svg: svg };
  }
  layers.push(makeLayer(null));
  ['cotizar', 'pie'].forEach(function (id) { var h = document.getElementById(id); if (h) layers.push(makeLayer(h)); });

  var groups = [];

  function defsFor(svg) {
    var defs = el('defs', {});
    COLORS.forEach(function (c, i) {
      var g = el('radialGradient', { id: 'xmG' + i });
      g.appendChild(el('stop', { offset: '0', 'stop-color': c, 'stop-opacity': '.9' }));
      g.appendChild(el('stop', { offset: '1', 'stop-color': c, 'stop-opacity': '0' }));
      defs.appendChild(g);
    });
    GIFTS.forEach(function (g, i) {
      var s = el('symbol', { id: 'xmGift' + i, viewBox: '0 0 40 40' });
      s.appendChild(el('rect', { x: '5', y: '17', width: '30', height: '21', rx: '3', fill: g[0] }));
      s.appendChild(el('rect', { x: '3', y: '12', width: '34', height: '8', rx: '2', fill: g[1] }));
      s.appendChild(el('rect', { x: '17.5', y: '12', width: '5', height: '26', fill: g[2] }));
      s.appendChild(el('path', { d: 'M20 12c-7 0-10-7-5.5-7.5C17.5 4 20 12 20 12Zm0 0c7 0 10-7 5.5-7.5C22.5 4 20 12 20 12Z', fill: 'none', stroke: g[2], 'stroke-width': '2.4', 'stroke-linejoin': 'round' }));
      defs.appendChild(s);
    });
    svg.appendChild(defs);
  }

  /* ---------- armado ---------- */
  function build() {
    var W = root.clientWidth, H = root.scrollHeight, small = W < 900;
    var R = rng(2026);
    groups = [];
    layers.forEach(function (L) {
      L.top = L.host ? absTop(L.host) : 0;
      L.h = L.host ? L.host.offsetHeight : H;
      L.svg.textContent = '';
      L.svg.setAttribute('width', W); L.svg.setAttribute('height', L.h);
      L.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + L.h);
      defsFor(L.svg);
    });
    /* cada elemento va a la capa de la sección con fondo propio que lo contiene */
    function layerAt(y) {
      for (var i = layers.length - 1; i > 0; i--) if (y >= layers[i].top && y < layers[i].top + layers[i].h) return layers[i];
      return layers[0];
    }
    function add(node, y) { var L = layerAt(y); node.setAttribute('data-y', y); L.svg.appendChild(node); return L; }
    function side() {
      if (small) {
        var edge = W * 0.18;
        return R() < 0.5 ? R() * edge : W - edge + R() * edge;
      }
      return R() < 0.62 ? (R() < 0.5 ? R() * W * 0.2 : W - R() * W * 0.2) : R() * W;
    }
    /* zonas ocupadas: las luces y regalos no tocan ninguna letra ni se pegan a ellas.
       Cada línea de texto de la página reserva un margen amplio a su alrededor;
       la decoración solo va en el medio cuando ese espacio está vacío. */
    var obst = [], sy = window.scrollY, PAD = small ? 26 : 48;
    function block(r, pad) {
      if (r.width && r.height) obst.push([r.left - pad, r.top + sy - pad, r.right + pad, r.bottom + sy + pad]);
    }
    ['contenido', 'pie'].forEach(function (id) {
      var host = document.getElementById(id);
      if (!host) return;
      var walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) { return /\S/.test(n.nodeValue) && !n.parentNode.closest('svg, [hidden], noscript, script') ? 1 : 3; }
      });
      var range = document.createRange(), tn;
      while ((tn = walker.nextNode())) {
        range.selectNodeContents(tn);
        var rects = range.getClientRects();
        for (var j = 0; j < rects.length; j++) block(rects[j], PAD);
      }
    });
    document.querySelectorAll('.hv-copy, .px-head, .pr-head, .pr-steps, .compare-copy, .quote-head, .ft-cta, .vitrina, .vt-tree, .px-plans, .px-sum, .quote-card, .compare-box, .px-goal-card, input, select, textarea, .btn, #pie .ft-logo').forEach(function (n) {
      block(n.getBoundingClientRect(), small ? 14 : 24);
    });
    function free(x0, y0, x1, y1) {
      for (var i = 0; i < obst.length; i++) {
        var o = obst[i];
        if (x0 < o[2] && x1 > o[0] && y0 < o[3] && y1 > o[1]) return false;
      }
      return true;
    }

    var hh = (document.getElementById('siteHeader') || {}).offsetHeight || 76;
    var band = small ? 520 : 680;
    for (var y = hh; y < H - 40; y += band) {
      /* tiras de luces sueltas */
      var ns = small ? 2 : 3;
      for (var s = 0; s < ns; s++) {
        var x0, y0, x1, y1, x2, y2, x3, y3, len, ok = false;
        for (var tries = 0; tries < 40 && !ok; tries++) {
          x0 = side(); y0 = y + R() * band;
          var ang = R() * Math.PI * 2;
          len = small ? 110 + R() * 100 : 220 + R() * 240;
          if (small) {
            var leftSide = x0 < W / 2, edgeMin = leftSide ? 4 : W * 0.74, edgeMax = leftSide ? W * 0.26 : W - 4;
            x3 = Math.max(edgeMin, Math.min(edgeMax, x0 + Math.cos(ang) * len * 0.45));
            y3 = y0 + (R() - 0.5) * len * 0.7;
          } else {
            x3 = Math.max(6, Math.min(W - 6, x0 + Math.cos(ang) * len)); y3 = y0 + Math.sin(ang) * len * 0.6;
          }
          var nx = -(y3 - y0), ny = x3 - x0, nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
          var w1 = (R() - 0.5) * len * 0.7, w2 = (R() - 0.5) * len * 0.7;
          x1 = x0 + (x3 - x0) / 3 + nx * w1; y1 = y0 + (y3 - y0) / 3 + ny * w1 + len * 0.12;
          x2 = x0 + (x3 - x0) * 2 / 3 + nx * w2; y2 = y0 + (y3 - y0) * 2 / 3 + ny * w2 + len * 0.12;
          ok = y0 > hh && free(Math.min(x0, x1, x2, x3) - 8, Math.min(y0, y1, y2, y3) - 8, Math.max(x0, x1, x2, x3) + 8, Math.max(y0, y1, y2, y3) + 20);
        }
        if (!ok) continue;
        var d = 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' C' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' ' + x3.toFixed(1) + ' ' + y3.toFixed(1);
        var top = Math.min(y0, y1, y2, y3);
        var L = layerAt(y0);
        var g = el('g', { class: 'xm-strand' });
        var tr = el('g', { transform: 'translate(0 ' + (-L.top) + ')' });
        var wire = el('path', { d: d, class: 'xm-wire', pathLength: '1' });
        tr.appendChild(wire);
        L.svg.appendChild(g); g.appendChild(tr);
        var total = wire.getTotalLength(), i = 0;
        for (var t = 10 + R() * 12; t < total - 6; t += (small ? 22 : 30) + R() * 14) {
          var p = wire.getPointAtLength(t), c = (R() * COLORS.length) | 0;
          var b = el('g', {
            class: 'xb', transform: 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ((R() - 0.5) * 70).toFixed(0) + ')',
            style: '--c:' + COLORS[c] + ';--i:' + i + ';--d:' + (R() * 2.6).toFixed(2) + 's;--t:' + (1.8 + R() * 2).toFixed(2) + 's'
          });
          b.appendChild(el('circle', { class: 'xb-glow', cx: '0', cy: '8', r: small ? '12' : '16', fill: 'url(#xmG' + c + ')' }));
          b.appendChild(el('rect', { class: 'xb-cap', x: '-2.3', y: '-1', width: '4.6', height: '4.2', rx: '1' }));
          b.appendChild(el('path', { class: 'xb-bulb', d: 'M0 3c-3.3 0-4.5 3.1-4.5 5.5 0 3.1 2.2 5.7 4.5 5.7s4.5-2.6 4.5-5.7C4.5 6.1 3.3 3 0 3Z' }));
          tr.appendChild(b); i++;
        }
        groups.push({ node: g, y: top, on: false });
      }
      /* destellos sueltos */
      var nb = small ? 3 : 6;
      for (var k = 0; k < nb; k++) {
        var by = y + R() * band, bxp = R() * W, bc = (R() * COLORS.length) | 0, Lb = layerAt(by);
        if (!free(bxp - 10, by - 10, bxp + 10, by + 10)) continue;
        var dot = el('circle', {
          class: 'xm-bokeh', cx: bxp.toFixed(1), cy: (by - Lb.top).toFixed(1), r: (4 + R() * (small ? 8 : 14)).toFixed(1),
          fill: 'url(#xmG' + bc + ')', style: '--d:' + (R() * 4).toFixed(2) + 's;--t:' + (2.5 + R() * 3).toFixed(2) + 's'
        });
        Lb.svg.appendChild(dot);
      }
      /* regalitos */
      var ng = small ? 1 : 2;
      for (var q = 0; q < ng; q++) {
        var size = small ? 22 + R() * 16 : 30 + R() * 28, gx, gy, gok = false;
        for (var gt = 0; gt < 40 && !gok; gt++) {
          gx = Math.max(4, Math.min(W - size - 4, side())); gy = y + R() * band;
          gok = gy > hh && free(gx, gy, gx + size, gy + size);
        }
        if (!gok) continue;
        var Lg = layerAt(gy);
        var gift = el('g', { class: 'xm-gift', transform: 'translate(' + gx.toFixed(1) + ' ' + (gy - Lg.top).toFixed(1) + ')' });
        var inner = el('g', { class: 'xm-gift-in', style: '--r:' + ((R() - 0.5) * 36).toFixed(0) + 'deg;--d:' + (R() * 3).toFixed(2) + 's;--t:' + (3.5 + R() * 2.5).toFixed(2) + 's' });
        inner.appendChild(el('use', { href: '#xmGift' + ((R() * GIFTS.length) | 0), width: size.toFixed(1), height: size.toFixed(1) }));
        gift.appendChild(inner);
        Lg.svg.appendChild(gift);
        groups.push({ node: gift, y: gy, on: false });
      }
    }
    onScroll();
  }

  /* ---------- encender al aparecer ---------- */
  function onScroll() {
    var limit = window.scrollY + window.innerHeight * 0.92;
    for (var i = 0; i < groups.length; i++) {
      if (!groups[i].on && (reduce || groups[i].y < limit)) { groups[i].on = true; groups[i].node.classList.add('is-on'); }
    }
  }

  var timer = 0, lastW = 0, lastH = 0;
  function rebuild() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (root.clientWidth === lastW && root.scrollHeight === lastH) return;
      lastW = root.clientWidth; lastH = root.scrollHeight; build();
    }, 200);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', rebuild);
  if (window.ResizeObserver) new ResizeObserver(rebuild).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
  window.addEventListener('load', rebuild);
  lastW = root.clientWidth; lastH = root.scrollHeight;
  build();
  /* los títulos entran animados: se vuelve a medir cuando ya quedaron en su lugar */
  setTimeout(build, 2800);
})();
