/* =====================================================================
   VENTANAS · se arman recién cuando alguien las abre
   - <a data-visor data-titulo="…">: recorre la página de un proyecto sin
     salir del sitio.
   - <button data-reel="número">: reproduce un video con el reproductor
     oficial de TikTok, que se carga solo en ese momento.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, t = I.t, esc = I.util.esc;
  var CERRAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var d;

  function ventana(clase, titulo, cuerpo) {
    if (!d) {
      d = document.createElement('dialog');
      /* Al cerrarla queda vacía: el video y la página dejan de cargar */
      d.addEventListener('close', function () { d.innerHTML = ''; });
      document.body.appendChild(d);
    }
    d.className = 'modal ' + clase;
    d.setAttribute('aria-label', titulo);
    d.innerHTML = '<div class="modal-bar"><h2>' + esc(titulo) + '</h2><button class="redondo" type="button" data-close aria-label="' + esc(t('close')) + '">' + CERRAR + '</button></div>' + cuerpo;
    I.abrir(d);
  }

  document.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    var visor = e.target.closest('a[data-visor]'), reel = e.target.closest('[data-reel]');
    if (visor) {
      e.preventDefault();
      var nombre = visor.getAttribute('data-titulo');
      ventana('visor', nombre, '<iframe src="' + esc(visor.href) + '" title="' + esc(nombre) + '" referrerpolicy="no-referrer"></iframe>');
    }
    if (reel) {
      var titulo = reel.querySelector('.rl-nombre').textContent, id = reel.getAttribute('data-reel');
      ventana('rl-ventana', titulo,
        '<iframe src="https://www.tiktok.com/player/v1/' + esc(id) + '?autoplay=1&amp;rel=0&amp;description=0&amp;music_info=0" title="' + esc(titulo) + '" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>' +
        '<div class="rl-pie">' + I.sitio.redes.map(function (r) {
          var url = r.red === 'Instagram' ? 'https://www.instagram.com/reel/' + reel.getAttribute('data-instagram') + '/' : r.url + '/video/' + id;
          return '<a class="enlace" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(t('verEn', { red: r.red })) + '</a>';
        }).join('') + '</div>');
      I.track('video_reproducido', { video: titulo });
    }
  });
})();
