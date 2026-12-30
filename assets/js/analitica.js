/* =====================================================================
   ANALÍTICA OPCIONAL (Google Analytics 4)
   - Sin ID configurado en config/sitio.js → no se carga nada externo.
   - Con ID → se pide consentimiento; GA4 solo se carga si la persona acepta.
   - Todos los eventos pasan por IMPULSE.track(nombre, parametros).
   Eventos (ver README, sección «Medición»):
   whatsapp_click, email_click, email_copiado, cta_click,
   cotizacion_rapida_abierta, cotizador_abierto,
   cotizacion_solicitada (canal: whatsapp|correo · es un CLIC de intención,
   no una conversión verificada), cotizacion_copiada,
   diagnostico_iniciado, diagnostico_completado, servicio_recomendado,
   proyecto_visto, video_reproducido, contenido_compartido,
   reunion_solicitada, comparador_interaccion, idioma_cambiado,
   servicio_consultado, portafolio_interaccion.
   Para depurar: document.addEventListener('impulse:track', e => console.log(e.detail))
   ===================================================================== */
(function () {
  'use strict';
  var IMPULSE = window.IMPULSE = window.IMPULSE || {};
  var cfg = (IMPULSE.sitio && IMPULSE.sitio.analitica) || {};
  var KEY = 'impulse-consent';
  var gaLoaded = false;

  function getConsent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (gaLoaded || !cfg.ga4Id) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4Id, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4Id);
    document.head.appendChild(s);
  }

  var INTENT = ['whatsapp_click', 'email_click', 'cotizacion_solicitada', 'reunion_solicitada'];

  /* API pública: siempre segura de llamar */
  IMPULSE.track = function (name, params) {
    params = params || {};
    /* Clics hacia canales externos: intención, nunca conversión verificada */
    if (INTENT.indexOf(name) > -1 && params.verificada === undefined) params.verificada = false;
    try { document.dispatchEvent(new CustomEvent('impulse:track', { detail: { name: name, params: params } })); } catch (e) {}
    if (gaLoaded && window.gtag) window.gtag('event', name, params);
  };

  function showBanner() {
    var box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', IMPULSE.lang === 'en' ? 'Measurement preferences' : 'Preferencias de medición');
    var en = IMPULSE.lang === 'en';
    box.innerHTML = '<p>' + (en ? 'May we measure anonymously how this page is used? It helps us improve it. We don\'t use advertising.' : '¿Nos permites medir de forma anónima cómo se usa la página? Nos ayuda a mejorarla. No usamos publicidad.') + '</p>' +
      '<div><button class="btn btn-sm" type="button" data-c="granted">' + (en ? 'Accept' : 'Aceptar') + '</button>' +
      '<button class="btn-line" type="button" data-c="denied">' + (en ? 'Decline' : 'Rechazar') + '</button></div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      setConsent(b.getAttribute('data-c'));
      if (b.getAttribute('data-c') === 'granted') loadGA();
      box.remove();
    });
    document.body.appendChild(box);
  }

  IMPULSE.analitica = {
    activa: !!cfg.ga4Id,
    reiniciar: function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }
  };

  if (cfg.ga4Id) {
    var c = getConsent();
    if (c === 'granted' || cfg.pedirConsentimiento === false) loadGA();
    else if (c !== 'denied') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
      else showBanner();
    }
  }

  /* Delegación: cualquier elemento con data-track emite un evento al hacer clic */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) IMPULSE.track(el.getAttribute('data-track'), { ubicacion: el.getAttribute('data-label') || '', tipo: 'clic' });
  });
})();
