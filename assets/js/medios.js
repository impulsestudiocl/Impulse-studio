/* =====================================================================
   MEDIOS · video de portada 16:9, reproductor de reels, galería
   inmersiva y comparador de video. Un solo video con sonido a la vez;
   todo se carga bajo demanda.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var V = I.videos || {};
  var esc = I.util.esc, L = I.L, t = I.t, $ = I.util.$, $$ = I.util.$$, pad = I.util.pad;
  var reduce = I.reduce;
  var conn = navigator.connection || {};
  var lowData = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));
  var isMobile = function () { return window.innerWidth <= 760; };
  function fmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + pad(s % 60); }
  function playSafe(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  /* Pausa cualquier otro video con sonido cuando uno empieza (uno a la vez) */
  document.addEventListener('play', function (e) {
    var cur = e.target;
    if (!cur || cur.tagName !== 'VIDEO' || cur.muted) return;
    $$('video').forEach(function (v) { if (v !== cur && !v.paused && !v.muted) v.pause(); });
  }, true);

  /* =================== 1 · Portada =================== */
  var hv = $('#heroVideo'), heroPause = $('#heroPause'), frame = $('#heroFrame');
  if (hv) {
    var list = V.portada || [], idx = 0, userPaused = false, loaded = false, rotateTimer = null;
    function src(i) { var v = list[i] || {}; return isMobile() ? (v.movil || v.escritorio) : (v.escritorio || v.movil); }
    function poster(i) { var v = list[i] || {}; return isMobile() ? (v.posterMovil || v.poster) : (v.poster || v.posterMovil); }
    function paintBtn() {
      var p = hv.paused;
      heroPause.textContent = p ? t('play') : t('pause');
      heroPause.setAttribute('aria-label', t(p ? 'playHero' : 'pauseHero'));
    }
    function setItem(i) {
      idx = i;
      hv.poster = poster(i);
      hv.setAttribute('aria-label', L((list[i] || {}).alt));
      /* el primer póster ya viene en el CSS (así no espera al JS y no retrasa el LCP) */
      var glow = $('#heroGlow'); if (glow) glow.style.backgroundImage = i ? 'url("' + poster(i) + '")' : '';
    }
    function load() { if (loaded) return; loaded = true; hv.src = src(idx); hv.loop = list.length < 2; hv.load(); }
    function play() { load(); playSafe(hv); }
    function rotate() {
      if (list.length < 2 || reduce) return;
      clearTimeout(rotateTimer);
      rotateTimer = setTimeout(function () {
        if (hv.paused) return rotate();
        frame.classList.add('swap');
        setTimeout(function () {
          setItem((idx + 1) % list.length);
          hv.src = src(idx); hv.load(); playSafe(hv);
          frame.classList.remove('swap');
          rotate();
        }, 500);
      }, (V.duracion || 8) * 1000);
    }
    setItem(0);
    hv.addEventListener('play', function () { paintBtn(); rotate(); });
    hv.addEventListener('pause', paintBtn);
    heroPause.addEventListener('click', function () {
      if (hv.paused) { userPaused = false; play(); } else { userPaused = true; hv.pause(); }
    });
    if (reduce || lowData) { userPaused = true; }
    else {
      var start = function () { if (!userPaused) play(); };
      if (document.readyState === 'complete') setTimeout(start, 200); else addEventListener('load', function () { setTimeout(start, 200); });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        if (!loaded) return;
        if (en[0].isIntersecting) { if (!userPaused) playSafe(hv); } else hv.pause();
      }, { threshold: 0.15 }).observe(hv);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) hv.pause(); else if (loaded && !userPaused) playSafe(hv); });
    paintBtn();
    I.onLang(function () { paintBtn(); setItem(idx); renderChapters(); });

    /* Capítulos bajo la portada + barra de progreso (V2.3).
       La portada y el showreel comparten la misma línea de tiempo. */
    var hc = $('#heroChapters'), hp = $('#heroProgress'), chap = V.reels || [];
    function renderChapters() {
      if (!hc || !chap.length) return;
      hc.innerHTML = chap.map(function (r, i) {
        return '<li><button class="hc" type="button" data-reel-open="' + esc(r.id) + '" data-label="portada_capitulo">' +
          '<span class="hc-bar" aria-hidden="true"><i></i></span>' +
          '<span class="hc-n" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<span class="hc-t">' + esc(L(r.titulo)) + '</span>' +
          '<span class="hc-d">' + fmt(r.inicio) + '–' + fmt(r.fin) + '</span></button></li>';
      }).join('');
      hc.hidden = (((I.sitio || {}).portada || {}).capitulos === false); /* V2.5 */
      if (hp) hp.innerHTML = '<span class="hp-fill"></span>' + chap.slice(1).map(function (r) {
        return '<span class="hp-mark" style="left:' + (r.inicio / chap[chap.length - 1].fin * 100).toFixed(2) + '%"></span>';
      }).join('');
    }
    renderChapters();
    hv.addEventListener('timeupdate', function () {
      if (!chap.length) return;
      var now = hv.currentTime, end = chap[chap.length - 1].fin || hv.duration || 1;
      var fill = hp && hp.querySelector('.hp-fill');
      if (fill) fill.style.transform = 'scaleX(' + Math.min(1, now / end).toFixed(4) + ')';
      if (!hc) return;
      $$('li', hc).forEach(function (li, i) {
        var r = chap[i], p = Math.min(1, Math.max(0, (now - r.inicio) / (r.fin - r.inicio)));
        li.classList.toggle('on', now >= r.inicio && now < r.fin);
        var bar = li.querySelector('.hc-bar i'); if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      });
    });
  }

  /* =================== 2 · Reproductor de reels =================== */
  var dlg = $('#reelsDialog'), rv = $('#reelsVideo');
  var reels = V.reels || [];
  if (dlg && rv && reels.length) {
    var cur = 0, origin = '', mutedPref = false, continuous = false;
    var shell = $('#reelsShell'), prog = $('#reelsProgress');
    prog.innerHTML = reels.map(function () { return '<span><i></i></span>'; }).join('');
    var bars = $$('i', prog);
    var info = { title: $('#reelsTitle'), desc: $('#reelsDesc'), meta: $('#reelsMeta'), cat: $('#reelsCat'), count: $('#reelsCount'), proj: $('#reelsProject') };

    function paintInfo() {
      var r = reels[cur], s = I.servicio(r.servicio), p = I.proyecto(r.proyecto);
      info.title.textContent = L(r.titulo);
      info.desc.textContent = L(r.descripcion);
      info.cat.textContent = L(r.categoria);
      info.count.textContent = pad(cur + 1) + ' / ' + pad(reels.length);
      info.meta.innerHTML = (s ? '<span>' + esc(t('service')) + ': <b>' + esc(L(s.nombre)) + '</b></span>' : '') +
        (p ? '<span>' + esc(t('project')) + ': <b>' + esc(p.titulo) + '</b>' + (p.conceptual ? ' · ' + esc(t('conceptual')) : '') + '</span>' : '');
      info.proj.hidden = !p;
      if (p) info.proj.href = I.urlProyecto(p.id);
      $('#reelsPrev').disabled = cur === 0;
      $('#reelsNext').disabled = cur === reels.length - 1;
      bars.forEach(function (b, i) { b.style.transform = 'scaleX(' + (i < cur ? 1 : 0) + ')'; });
      rv.setAttribute('aria-label', L(r.titulo));
    }
    function paintCtl() {
      dlg.classList.toggle('is-paused', rv.paused);
      dlg.classList.toggle('is-muted', rv.muted);
      $('#reelsPlay').setAttribute('aria-label', t(rv.paused ? 'play' : 'pause'));
      $('#reelsMute').setAttribute('aria-label', t(rv.muted ? 'unmute' : 'mute'));
    }
    function go(i, opts) {
      opts = opts || {};
      if (i < 0 || i >= reels.length) return;
      var r = reels[i], same = rv.getAttribute('src') === r.video;
      cur = i;
      dlg.classList.toggle('is-wide', (r.formato || V.formato) === '16:9');
      shell.classList.add('switching');
      paintInfo();
      var startAt = function () {
        /* usa el capítulo vigente: si el usuario avanzó antes de que cargaran los metadatos, manda el último */
        var rc = reels[cur];
        try { rv.currentTime = rc.inicio || 0; } catch (e) {}
        if (opts.autoplay !== false) playSafe(rv);
        setTimeout(function () { shell.classList.remove('switching'); }, reduce ? 0 : 220);
      };
      if (!same) {
        rv.poster = r.poster || '';
        rv.src = r.video;
        rv.load();
        rv.addEventListener('loadedmetadata', startAt, { once: true });
      } else if (rv.readyState < 1) rv.addEventListener('loadedmetadata', startAt, { once: true });
      else if (!opts.seamless) startAt();
      else shell.classList.remove('switching');
      I.track('video_reproducido', { video: r.id, origen: origin || 'reels' });
    }
    function open(id, opts) {
      opts = opts || {};
      origin = opts.origen || '';
      continuous = !!opts.continuo;
      var i = Math.max(0, reels.map(function (r) { return r.id; }).indexOf(id));
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
      rv.muted = mutedPref;
      go(i);
      paintCtl();
      setTimeout(function () { $('#reelsPlay').focus(); }, 50);
    }
    I.openReel = open;

    rv.addEventListener('timeupdate', function () {
      var r = reels[cur]; if (!r) return;
      var dur = (r.fin || rv.duration) - (r.inicio || 0), p = Math.min(1, Math.max(0, (rv.currentTime - (r.inicio || 0)) / dur));
      bars[cur].style.transform = 'scaleX(' + p + ')';
      $('#reelsTime').textContent = fmt(rv.currentTime - (r.inicio || 0)) + ' / ' + fmt(dur);
      if (r.fin && rv.currentTime >= r.fin - 0.05) {
        if (cur < reels.length - 1 && reels[cur + 1].video === r.video && Math.abs(reels[cur + 1].inicio - r.fin) < 0.2) go(cur + 1, { seamless: true });
        else if (cur < reels.length - 1) go(cur + 1);
        else { rv.pause(); try { rv.currentTime = r.inicio || 0; } catch (e) {} }
      }
    });
    rv.addEventListener('ended', function () { if (cur < reels.length - 1) go(cur + 1); });
    ['play', 'pause', 'volumechange'].forEach(function (ev) { rv.addEventListener(ev, paintCtl); });

    function toggle() { if (rv.paused) playSafe(rv); else rv.pause(); }
    function mute() { rv.muted = !rv.muted; mutedPref = rv.muted; }
    function full() {
      var el = shell;
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
      else if (rv.webkitEnterFullscreen) rv.webkitEnterFullscreen();
    }
    $('#reelsPlay').addEventListener('click', toggle);
    $('#reelsTap').addEventListener('click', toggle);
    $('#reelsMute').addEventListener('click', mute);
    $('#reelsFull').addEventListener('click', full);
    $('#reelsPrev').addEventListener('click', function () { go(cur - 1); });
    $('#reelsNext').addEventListener('click', function () { go(cur + 1); });
    $('#reelsQuote').addEventListener('click', function () {
      var r = reels[cur];
      dlg.close();
      I.track('cta_click', { ubicacion: 'reel_' + r.id });
      if (I.quote) I.quote.preselect({ servicio: r.servicio, origen: 'reel', nota: t('similarTo', { p: L(r.titulo) }) });
      else location.href = './?servicios=' + encodeURIComponent(r.servicio) + (r.proyecto ? '&proyecto=' + encodeURIComponent(r.proyecto) : '') + '#cotizar';
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.target.closest('a,input')) return;
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
      else if (k === ' ' && !e.target.closest('button')) { e.preventDefault(); toggle(); }
      else if (k === 'm' || k === 'M') mute();
      else if (k === 'f' || k === 'F') full();
    });
    /* gestos táctiles */
    var ts = null;
    shell.addEventListener('touchstart', function (e) { ts = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
    shell.addEventListener('touchend', function (e) {
      if (!ts) return;
      var dx = e.changedTouches[0].clientX - ts.x, dy = e.changedTouches[0].clientY - ts.y; ts = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 50) return;
      if (Math.abs(dy) > Math.abs(dx)) go(cur + (dy < 0 ? 1 : -1)); else go(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    dlg.addEventListener('close', function () { rv.pause(); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); document.body.style.overflow = ''; });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-reel-open]');
      if (b) { e.preventDefault(); open(b.getAttribute('data-reel-open'), { origen: b.closest('#trabajo') ? 'portafolio' : (b.closest('#servicios') ? 'servicios' : (b.closest('#inicio') ? 'portada' : 'pagina')) }); }
    });
    var badge = $('#openReel');
    if (badge) badge.addEventListener('click', function () { mutedPref = false; open(reels[0].id, { origen: 'portada', continuo: true }); });
    I.onLang(function () { if (dlg.open) paintInfo(); paintCtl(); });
  }

  /* =================== 3 · Galería inmersiva =================== */
  var gd = $('#galleryDialog');
  if (gd) {
    var items = [], gi = 0, zoom = 1, pan = { x: 0, y: 0 }, gOrigin = '';
    var img = $('#galleryImg'), stage = $('#galleryStage');
    function applyZoom() {
      img.style.transform = 'translate(' + pan.x + 'px,' + pan.y + 'px) scale(' + zoom + ')';
      gd.classList.toggle('zoomed', zoom > 1);
      $('#galleryZoom').textContent = zoom > 1 ? '－' : '＋';
      $('#galleryZoom').setAttribute('aria-label', t(zoom > 1 ? 'zoomOut' : 'zoomIn'));
    }
    function show(i) {
      gi = (i + items.length) % items.length;
      var it = items[gi];
      zoom = 1; pan = { x: 0, y: 0 }; applyZoom();
      gd.classList.add('switching');
      var pre = new Image();
      pre.onload = pre.onerror = function () {
        img.src = it.src; img.alt = it.alt || '';
        requestAnimationFrame(function () { gd.classList.remove('switching'); });
      };
      pre.src = it.src;
      $('#galleryCaption').textContent = it.caption || '';
      $('#galleryCount').textContent = (gi + 1) + ' / ' + items.length;
      $('#galleryDots').innerHTML = items.length > 1 ? items.map(function (x, k) {
        return '<button type="button" class="' + (k === gi ? 'on' : '') + '" data-gdot="' + k + '" aria-label="' + esc(t('imageN', { n: k + 1 })) + '"' + (k === gi ? ' aria-current="true"' : '') + '></button>';
      }).join('') : '';
      $('#galleryPrev').hidden = $('#galleryNext').hidden = items.length < 2;
    }
    I.gallery = {
      open: function (list, start, origin) {
        items = list || []; if (!items.length) return;
        gOrigin = origin || '';
        if (typeof gd.showModal === 'function') gd.showModal(); else gd.setAttribute('open', '');
        document.body.style.overflow = 'hidden';
        show(start || 0);
        I.track('galeria_abierta', { origen: gOrigin });
      }
    };
    $('#galleryPrev').addEventListener('click', function () { show(gi - 1); });
    $('#galleryNext').addEventListener('click', function () { show(gi + 1); });
    $('#galleryZoom').addEventListener('click', function () { zoom = zoom > 1 ? 1 : 2.2; pan = { x: 0, y: 0 }; applyZoom(); });
    $('#galleryDots').addEventListener('click', function (e) { var d = e.target.closest('[data-gdot]'); if (d) show(+d.getAttribute('data-gdot')); });
    img.addEventListener('dblclick', function (e) { zoom = zoom > 1 ? 1 : 2.2; pan = { x: 0, y: 0 }; applyZoom(); });
    gd.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(gi + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(gi - 1); }
      else if (e.key === '+' || e.key === '=') { zoom = Math.min(4, zoom + 0.6); applyZoom(); }
      else if (e.key === '-') { zoom = Math.max(1, zoom - 0.6); if (zoom === 1) pan = { x: 0, y: 0 }; applyZoom(); }
    });
    var gp = null, lastTap = 0;
    stage.addEventListener('pointerdown', function (e) {
      gp = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false };
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    stage.addEventListener('pointermove', function (e) {
      if (!gp) return;
      var dx = e.clientX - gp.x, dy = e.clientY - gp.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) gp.moved = true;
      if (zoom > 1) { pan.x = gp.px + dx; pan.y = gp.py + dy; applyZoom(); }
    });
    stage.addEventListener('pointerup', function (e) {
      if (!gp) return;
      var dx = e.clientX - gp.x, moved = gp.moved; gp = null;
      if (zoom === 1 && moved && Math.abs(dx) > 50) { show(gi + (dx < 0 ? 1 : -1)); return; }
      if (!moved && e.pointerType === 'touch') {
        var now = Date.now();
        if (now - lastTap < 320) { zoom = zoom > 1 ? 1 : 2.2; pan = { x: 0, y: 0 }; applyZoom(); }
        lastTap = now;
      }
    });
    stage.addEventListener('wheel', function (e) {
      if (!e.ctrlKey) return; e.preventDefault();
      zoom = Math.max(1, Math.min(4, zoom - e.deltaY * 0.01)); if (zoom === 1) pan = { x: 0, y: 0 }; applyZoom();
    }, { passive: false });
    gd.addEventListener('click', function (e) { if (e.target === gd || e.target.closest('[data-close]')) gd.close(); });
    gd.addEventListener('close', function () { document.body.style.overflow = ''; });

    /* Disparadores: [data-gallery-open="grupo"] o elementos [data-gallery="grupo"] */
    function group(name) {
      if (name === 'comparador') {
        return [{ src: 'assets/img/antes-despues/selvatica-antes.webp', alt: t('cmpAltBeforeShort'), caption: t('before') + ' · ' + t('cmpCapBefore') },
                { src: 'assets/img/antes-despues/selvatica-despues.webp', alt: t('cmpAltAfterShort'), caption: t('after') + ' · ' + t('cmpCapAfter') }];
      }
      return $$('[data-gallery="' + name + '"]').map(function (el) {
        return { src: el.getAttribute('data-full') || el.getAttribute('src'), alt: el.getAttribute('alt') || '', caption: el.getAttribute('data-caption') || '' };
      });
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gallery-open]');
      if (b) { I.gallery.open(group(b.getAttribute('data-gallery-open')), +(b.getAttribute('data-gallery-index') || 0), b.getAttribute('data-gallery-open')); return; }
      var el = e.target.closest('[data-gallery]');
      if (el && el.tagName === 'IMG') { var g = el.getAttribute('data-gallery'); I.gallery.open(group(g), $$('[data-gallery="' + g + '"]').indexOf(el), g); }
    });
    document.addEventListener('keydown', function (e) {
      var el = e.target.closest && e.target.closest('[data-gallery]');
      if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); }
    });
  }

  /* =================== 4 · Comparador de video =================== */
  var vc = $('#vCompare'), vb = $('#vBefore'), va = $('#vAfter');
  if (vc && vb && va && V.comparador) {
    var vLoaded = false, playing = false;
    function loadVC() {
      if (vLoaded) return; vLoaded = true;
      vb.poster = V.comparador.poster || ''; va.poster = V.comparador.posterDespues || '';
      vb.src = V.comparador.antes; va.src = V.comparador.despues;
      vb.load(); va.load();
    }
    function paintVC() { $('#vcPlay').textContent = playing ? t('pause') : t('play'); }
    function playVC() { loadVC(); playing = true; Promise.all([vb.play(), va.play()].map(function (p) { return p && p.catch ? p.catch(function () {}) : p; })); paintVC(); }
    function pauseVC() { playing = false; vb.pause(); va.pause(); paintVC(); }
    vb.addEventListener('timeupdate', function () {
      if (Math.abs(va.currentTime - vb.currentTime) > 0.12) { try { va.currentTime = vb.currentTime; } catch (e) {} }
      $('#vcTime').textContent = fmt(vb.currentTime) + ' / ' + fmt(vb.duration || 8);
    });
    $('#vcPlay').addEventListener('click', function () { playing ? pauseVC() : playVC(); I.track('comparador_interaccion', { tipo: 'video', accion: playing ? 'reproducir' : 'pausar' }); });
    $('#vcRestart').addEventListener('click', function () { loadVC(); vb.currentTime = 0; va.currentTime = 0; playVC(); I.track('comparador_interaccion', { tipo: 'video', accion: 'reiniciar' }); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { if (!en[0].isIntersecting && playing) pauseVC(); }, { threshold: 0.1 }).observe(vc);
    I.videoCompare = { activate: function () { loadVC(); if (!reduce && !lowData) playVC(); }, pause: pauseVC };
    I.onLang(paintVC);
  }
})();
