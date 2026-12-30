/* =====================================================================
   VENTANA DE LA PORTADA · config/proyectos.js → vitrina
   Muestra un trabajo y pasa al siguiente a los pocos segundos.
   - Se detiene con el cursor encima, con el foco dentro, fuera de la
     pantalla o con el botón de pausa. Quien elige una pestaña manda.
   - La grabación de cada página se carga después de la portada, encima de
     su captura. Con menos movimiento o ahorro de datos queda la captura.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, $$ = I.util.$$;
  var caja = document.getElementById('muestra');
  if (!caja) return;
  var DURA = 5500;
  var tabs = $$('.mu-tab', caja), fotos = $$('.mu-pantalla .mu-foto', caja), fonos = $$('.mu-fono .mu-foto', caja), notas = $$('.mu-pie p', caja);
  var pausa = caja.querySelector('.mu-pausa');
  var n = tabs.length, cual = 0, va = 0, antes = 0;
  var detenida = I.reduce, encima = false, foco = false, visible = false, videos = false;

  function corre() { return !detenida && !encima && !foco && visible && !document.hidden; }
  function mostrar(i, persona) {
    i = (i + n) % n;
    tabs.forEach(function (tab, k) {
      var on = k === i;
      tab.setAttribute('aria-selected', String(on)); tab.tabIndex = on ? 0 : -1;
      tab.style.setProperty('--p', 0);
      [fotos[k], fonos[k], notas[k]].forEach(function (el) { el.classList.toggle('activa', on); });
    });
    cual = i; va = 0;
    if (persona) { detenida = true; pintarPausa(); I.track('portafolio_interaccion', { proyecto: tabs[i].textContent }); }
    clips(true);
  }
  function pintarPausa() {
    pausa.setAttribute('aria-label', I.t(detenida ? 'muSigue' : 'muPausa'));
    caja.classList.toggle('en-pausa', detenida);
  }
  function clips(desdeCero) {
    if (!videos) return;
    fotos.forEach(function (f, k) {
      var v = f.querySelector('video');
      if (k === cual && !v && f.dataset.video) {
        v = document.createElement('video');
        v.muted = v.playsInline = v.loop = true; v.className = 'clip'; v.tabIndex = -1;
        v.setAttribute('aria-hidden', 'true');
        v.addEventListener('playing', function () { v.classList.add('listo'); });
        v.src = f.dataset.video;
        f.appendChild(v);
      }
      if (!v) return;
      if (k !== cual || !visible || document.hidden) { v.pause(); return; }
      if (desdeCero) v.currentTime = 0;
      v.play().catch(function () {});
    });
  }
  function paso(ahora) {
    var dt = Math.min(ahora - (antes || ahora), 500);
    antes = ahora;
    if (corre()) {
      va += dt;
      if (va >= DURA) mostrar(cual + 1);
      else tabs[cual].style.setProperty('--p', (va / DURA).toFixed(3));
    }
    if (visible) requestAnimationFrame(paso); else antes = 0;
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { mostrar(i, true); });
    tab.addEventListener('keydown', function (e) {
      var a = { ArrowRight: cual + 1, ArrowLeft: cual - 1, Home: 0, End: n - 1 }[e.key];
      if (a === undefined) return;
      e.preventDefault(); mostrar(a, true); tabs[cual].focus();
    });
  });
  /* La pausa detiene el cambio de pestaña y también la grabación */
  pausa.addEventListener('click', function () {
    detenida = !detenida; pintarPausa();
    var v = fotos[cual].querySelector('video');
    if (v) { if (detenida) v.pause(); else v.play().catch(function () {}); }
  });
  caja.addEventListener('pointerenter', function (e) { encima = e.pointerType === 'mouse'; });
  caja.addEventListener('pointerleave', function () { encima = false; });
  caja.addEventListener('focusin', function (e) { foco = e.target !== pausa && e.target.matches(':focus-visible'); });
  caja.addEventListener('focusout', function () { foco = false; });

  /* En el celular también se pasa deslizando */
  var toque = null, escena = caja.querySelector('.mu-escena');
  escena.addEventListener('touchstart', function (e) { toque = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  escena.addEventListener('touchend', function (e) {
    if (!toque) return;
    var dx = e.changedTouches[0].clientX - toque.clientX, dy = e.changedTouches[0].clientY - toque.clientY;
    toque = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(cual + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  new IntersectionObserver(function (v) {
    var estaba = visible;
    visible = v[0].isIntersecting;
    if (visible && !estaba) requestAnimationFrame(paso);
    clips(false);
  }, { threshold: .2 }).observe(caja);
  document.addEventListener('visibilitychange', function () { clips(false); });
  I.onLang(pintarPausa); pintarPausa();
  if (!I.sinVideo) {
    var listo = function () { setTimeout(function () { videos = true; clips(true); }, 600); };
    if (document.readyState === 'complete') listo(); else addEventListener('load', listo);
  }
})();
