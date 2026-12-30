/* =====================================================================
   MEDICIÓN OPCIONAL (Google Analytics 4)
   main.js carga este archivo solo si config/sitio.js → analitica.ga4Id
   tiene un ID. Google Analytics se pide recién cuando la persona acepta.
   Los clics hacia WhatsApp o el correo son intención, no una venta: solo
   «cotizacion_solicitada» con verificada:true es una solicitud recibida.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, cfg = I.sitio.analitica, KEY = 'impulse-consent', activa = false;
  function cargar() {
    activa = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4Id);
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4Id);
    document.head.appendChild(s);
  }
  I.track = function (nombre, datos) { if (activa) window.gtag('event', nombre, datos || {}); };

  function preguntar() {
    var en = I.lang === 'en', c = document.createElement('div');
    c.className = 'consent'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', en ? 'Measurement' : 'Medición');
    c.innerHTML = '<p>' + (en ? 'May we measure how this page is used? It helps us improve it. We don’t use advertising.' : '¿Nos permites medir cómo se usa la página? Nos ayuda a mejorarla. No usamos publicidad.') + '</p>' +
      '<div><button class="btn btn-chico" type="button" value="granted">' + (en ? 'Accept' : 'Aceptar') + '</button><button class="btn-texto" type="button" value="denied">' + (en ? 'Decline' : 'Rechazar') + '</button></div>';
    c.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      try { localStorage.setItem(KEY, b.value); } catch (err) {}
      if (b.value === 'granted') cargar();
      c.remove();
    });
    document.body.appendChild(c);
  }

  var elegido = null;
  try { elegido = localStorage.getItem(KEY); } catch (e) {}
  if (elegido === 'granted' || cfg.pedirConsentimiento === false) cargar();
  else if (elegido !== 'denied') preguntar();
})();
