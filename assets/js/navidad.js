/* Guirnaldas horizontales entre secciones. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (root.dataset.holiday !== 'active' && root.dataset.holiday !== 'preview') return;

  var brand = document.getElementById('brandLogo');
  if (brand) {
    brand.dataset.lightLogo = 'assets/img/marca/logo-gorro-claro.png?v=2';
    brand.dataset.darkLogo = 'assets/img/marca/logo-gorro-oscuro.png?v=2';
    brand.setAttribute('width', '600');
    brand.setAttribute('height', '139');
    brand.classList.add('con-gorro');
    var header = document.getElementById('siteHeader');
    var dark = root.dataset.theme === 'dark' || (header && header.classList.contains('on-dark')) || document.body.classList.contains('menu-open');
    brand.setAttribute('src', dark ? brand.dataset.darkLogo : brand.dataset.lightLogo);
  }

  var colors = [
    ['#fff870','#ffd600','#b67b00'],
    ['#83ff93','#00cf46','#006931'],
    ['#ff8683','#ff1128','#a50019'],
    ['#ffca63','#ff7900','#bf3800']
  ];

  function svg(name, attributes) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attributes).forEach(function (key) {
      node.setAttribute(key, attributes[key]);
    });
    return node;
  }

  function gradient(defs, id, attributes, stops) {
    var gradient = svg('radialGradient', Object.assign({id:id}, attributes));
    stops.forEach(function (stop) {
      gradient.appendChild(svg('stop', {offset:stop[0], 'stop-color':stop[1], 'stop-opacity':stop[2]}));
    });
    defs.appendChild(gradient);
    return 'url(#' + id + ')';
  }

  function lamp(defs, id, palette) {
    var glow = gradient(defs, id+'-light', {}, [
      [0,palette[0],.95],[.32,palette[1],.55],[.65,palette[1],.16],[1,palette[1],0]
    ]);
    var glass = gradient(defs, id+'-glass', {cx:'.42',cy:'.44',r:'.58'}, [
      [0,palette[0],1],[.6,palette[1],1],[1,palette[2],1]
    ]);
    var group = svg('g',{id:id});
    group.append(
      svg('ellipse',{cx:0,cy:15,rx:21,ry:23,fill:glow}),
      svg('path',{d:'M-4 6H4C9 12 6 21 0 24C-6 21-9 12-4 6Z',fill:glass}),
      svg('path',{d:'M-3 10Q-4.4 12-3.6 15M3.9 15Q3.6 18 1.5 20',fill:'none',stroke:'white','stroke-width':1.5,'stroke-linecap':'round',opacity:.9}),
      svg('path',{d:'M-3 0Q0-2 3 0L4.4 6.5H-4.4Z',fill:'#242329'}),
      svg('path',{d:'M-1.7 1L-2.4 5',stroke:'#77747a','stroke-width':1.2})
    );
    defs.appendChild(group);
  }

  function draw(layer, index, width) {
    var compact = width <= 600;
    var scale = compact ? .84 : 1.1;
    var dip = Math.min(51, width * .085);
    var spans = Math.max(1, Math.round(width / 700));
    var span = width / spans;
    var count = Math.max(5, Math.round(span / (compact ? 44 : 67)));
    var id = 'xm-' + index + '-';
    var defs = svg('defs', {});
    colors.forEach(function (palette, n) { lamp(defs, id+n, palette); });
    var wire = svg('path', {class:'xm-wire'});
    var cable = 'M0 3';
    var bulbs = document.createDocumentFragment();
    // El cable y los casquillos comparten los mismos puntos de la parábola.
    for (var j = 0; j < spans; j++) {
      var depth = dip * ((j + index) % 2 ? .86 : 1);
      var previous = 3;
      for (var i = 0; i <= count; i++) {
        var t = i === count ? 1 : (i+.5)/count;
        var x = span * (j+t);
        var y = 3 + 4 * depth * t * (1-t);
        var dx = span / count * (i === 0 || i === count ? .5 : 1);
        cable += ' Q' + (x-dx/2) + ' ' + ((previous+y)/2+3) + ' ' + x + ' ' + y;
        previous = y;
        if (i === count) break;
        var n = j * count + i;
        var angle = Math.atan(4*depth*(1-2*t)/span)*180/Math.PI + 5*Math.sin(n*4+index);
        var bulb = svg('use', {
          href:'#'+id+((index+n)%colors.length),
          transform:'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')'
        });
        bulb.style.animationDelay = (-3.6 + (n%12)*.3)+'s';
        bulbs.appendChild(bulb);
      }
    }
    wire.setAttribute('d', cable);
    layer.replaceChildren(defs, wire, bulbs);
  }

  var layers = Array.from(document.querySelectorAll('#contenido > section, #pie'), function (section) {
    section.classList.add('xm-host');
    var layer = svg('svg', {class:'xm-layer', 'data-navidad':'', 'aria-hidden':'true', focusable:'false'});
    section.prepend(layer);
    return layer;
  });
  function layout() {
    layers.forEach(function (layer, index) {
      var width = layer.clientWidth;
      if (!width || Number(layer.dataset.width) === width) return;
      layer.dataset.width = width;
      draw(layer, index, width);
    });
  }
  layout();
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); });
    });
    layers.forEach(function (layer) { seen.observe(layer); });
  }
  if (window.ResizeObserver) {
    var observer = new ResizeObserver(layout);
    layers.forEach(function (layer) { observer.observe(layer); });
  } else {
    window.addEventListener('resize', layout);
  }
})();
