/* Un solo cable recorre la portada, los márgenes y el pie de la página. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (root.dataset.holiday !== 'active' && root.dataset.holiday !== 'preview') return;

  var brand = document.getElementById('brandLogo');
  if (brand) {
    brand.dataset.lightLogo = 'assets/img/marca/logo-gorro-claro.png';
    brand.dataset.darkLogo = 'assets/img/marca/logo-gorro-oscuro.png';
    brand.setAttribute('width', '600');
    brand.setAttribute('height', '139');
    brand.classList.add('con-gorro');
    var header = document.getElementById('siteHeader');
    var dark = root.dataset.theme === 'dark' || (header && header.classList.contains('on-dark')) || document.body.classList.contains('menu-open');
    brand.setAttribute('src', dark ? brand.dataset.darkLogo : brand.dataset.lightLogo);
  }

  var colors = ['#eeac39', '#d75147', '#f5cb79', '#41936a'];
  function svg(name, attributes) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attributes).forEach(function (key) {
      node.setAttribute(key, attributes[key]);
    });
    return node;
  }

  function bulbShape(id) {
    var shape = svg('g', {id: id});
    shape.appendChild(svg('circle', {class: 'xm-halo', cx: 0, cy: 8, r: 12, fill: 'url(#' + id + '-halo)'}));
    shape.appendChild(svg('path', {class: 'xm-glass', d: 'M-2.2 3h4.4c1 1.8 1.9 3.9 1.7 6.1-.2 2.5-2.3 5-3.9 6.1-1.6-1.1-3.7-3.6-3.9-6.1C-4.1 6.9-3.2 4.8-2.2 3Z'}));
    shape.appendChild(svg('path', {class: 'xm-glint', d: 'M-1.6 6.2q-1 2.3-.4 3.8'}));
    shape.appendChild(svg('rect', {class: 'xm-cap', x: -2.5, y: -1.3, width: 5, height: 5, rx: 1.2}));
    return shape;
  }

  function bulb(id, x, y, angle, scale, color) {
    return svg('use', {
      href: '#' + id, color: color,
      transform: 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') rotate(' + angle.toFixed(1) + ') scale(' + scale + ')'
    });
  }

  function draw(layer, index, width) {
    var compact = width <= 600;
    var margin = compact ? 5 : Math.min(22, width * .014);
    var direction = index % 2 === 0 ? 1 : -1;
    var start = direction === 1 ? margin : width - margin;
    var end = width - start;
    function x(fraction) { return start + (end - start) * fraction; }

    var id = 'xm-bulb-' + index;
    var defs = svg('defs', {});
    var halo = svg('radialGradient', {id: id + '-halo'});
    halo.appendChild(svg('stop', {offset: 0, 'stop-color': '#ffdc8c', 'stop-opacity': .8}));
    halo.appendChild(svg('stop', {offset: 1, 'stop-color': '#ffdc8c', 'stop-opacity': 0}));
    defs.appendChild(halo);
    defs.appendChild(bulbShape(id));
    var pegY = compact ? 6 : 9;
    var endY = compact ? 11 : 16;
    var dip = compact ? 44 : Math.min(85, width * .073);
    var middle = x(index % 2 === 0 ? .59 : .53);
    var cable = 'M' + start + ' ' + pegY;
    if (compact) {
      cable += ' Q' + x(.54) + ' ' + dip + ' ' + end + ' ' + endY;
    } else {
      cable += ' Q' + ((start + middle) / 2) + ' ' + dip + ' ' + middle + ' ' + pegY;
      cable += ' Q' + ((middle + end) / 2) + ' ' + (dip * .73) + ' ' + end + ' ' + endY;
    }

    // El tramo vertical crece con la sección al abrir planes o formularios.
    var step = compact ? 134 : 170;
    var patternWidth = 32;
    var pattern = svg('pattern', {
      id: 'xm-edge-' + index, patternUnits: 'userSpaceOnUse',
      x: end - patternWidth / 2, y: endY, width: patternWidth, height: step * 2,
      viewBox: '0 0 ' + patternWidth + ' ' + step * 2
    });
    [0, 1].forEach(function (n) {
      pattern.appendChild(bulb(id, patternWidth / 2, step * (.5 + n), direction * 32, compact ? .7 : .85, colors[(index + n) % colors.length]));
    });
    defs.appendChild(pattern);
    var wire = svg('path', {class: 'xm-wire', d: cable});
    layer.replaceChildren(defs, svg('line', {class: 'xm-wire', x1: start, x2: start, y1: 0, y2: pegY}), wire,
      svg('line', {class: 'xm-wire xm-edge', x1: end, x2: end, y1: endY, y2: '100%'}),
      svg('rect', {x: end - patternWidth / 2, y: endY, width: patternWidth, height: '100%', fill: 'url(#xm-edge-' + index + ')'}));

    var length = wire.getTotalLength();
    var count = Math.max(3, Math.round(length / (compact ? 38 : 62)));
    for (var i = 0; i < count; i++) {
      var distance = length * (i + .5) / count;
      var point = wire.getPointAtLength(distance);
      var next = wire.getPointAtLength(distance + 1);
      var tilt = Math.atan2((next.y - point.y) * direction, Math.abs(next.x - point.x)) * 90 / Math.PI;
      layer.appendChild(bulb(id, point.x, point.y, tilt, compact ? .87 : 1, colors[(index + i) % colors.length]));
    }
    var pegs = compact ? [start, end] : [start, middle, end];
    pegs.forEach(function (cx) {
      layer.appendChild(svg('circle', {class: 'xm-peg', cx: cx, cy: cx === end ? endY : pegY, r: compact ? 2 : 2.5}));
    });
  }

  var layers = Array.from(document.querySelectorAll('#contenido > section, #pie'), function (section) {
    section.classList.add('xm-host');
    var layer = svg('svg', {class: 'xm-layer', 'data-navidad': '', 'aria-hidden': 'true', focusable: 'false'});
    section.prepend(layer);
    return layer;
  });
  var lastWidth = 0;
  function layout() {
    var width = root.clientWidth;
    if (!width || width === lastWidth) return;
    lastWidth = width;
    layers.forEach(function (layer, index) { draw(layer, index, width); });
  }
  layout();
  if (window.ResizeObserver) {
    new ResizeObserver(layout).observe(root);
  } else {
    window.addEventListener('resize', layout);
  }
})();
