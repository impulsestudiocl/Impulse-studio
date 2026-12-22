/* =====================================================================
   RENDER · preguntas frecuentes, redes y datos para Google desde /config
   Se vuelve a ejecutar al cambiar de idioma.
   Planes, cotizador y pie: precios.js. Galería: herramientas/galeria-html.js.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var esc = I.util.esc, $ = I.util.$, $$ = I.util.$$, L = I.L, t = I.t;
  var sitio = I.sitio || {}, portada = sitio.portada || {};

  /* ---------- FAQ + datos estructurados ---------- */
  function renderFaq() {
    var box = $('#faqList'); if (!box) return;
    var items = (I.faq || []).filter(function (f) { return f.activo; });
    box.innerHTML = items.map(function (f, i) {
      return '<div class="acc-item" data-reveal><h3><button class="acc-q" type="button" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' +
        '<span>' + esc(L(f.pregunta)) + '</span><span class="acc-icon" aria-hidden="true"></span></button></h3>' +
        '<div class="acc-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '"><div><p>' + esc(L(f.respuesta)) + '</p></div></div></div>';
    }).join('');
    var max = portada.faqVisibles || 4;
    var extra = box.querySelectorAll('.acc-item');
    if (extra.length > max) {
      for (var k = max; k < extra.length; k++) extra[k].hidden = true;
      var more = document.createElement('button');
      more.type = 'button'; more.className = 'btn-line faq-more'; more.id = 'faqMore';
      more.textContent = t(extra.length - max === 1 ? 'faqMoreOne' : 'faqMore', { n: extra.length - max });
      more.addEventListener('click', function () {
        for (var j = max; j < extra.length; j++) extra[j].hidden = false;
        var q = extra[max].querySelector('.acc-q'); if (q) q.focus();
        more.remove();
      });
      box.appendChild(more);
    }
    var ld = { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: I.lang, mainEntity: items.map(function (f) {
      return { '@type': 'Question', name: L(f.pregunta), acceptedAnswer: { '@type': 'Answer', text: L(f.respuesta) } };
    }) };
    var s = $('#ldFaq');
    if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ldFaq'; document.head.appendChild(s); }
    s.textContent = JSON.stringify(ld);
  }

  /* ---------- redes y datos de la organización ---------- */
  function renderSocialsAndLd() {
    var socials = (sitio.redes || []).filter(function (r) { return r.url; });
    var ul = $('#footerSocials');
    if (ul) {
      ul.innerHTML = socials.map(function (r) { return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.red) + '</a></li>'; }).join('');
      ul.hidden = !socials.length;
    }
    var ld = $('#ldOrg');
    if (ld) {
      try {
        var o = JSON.parse(ld.textContent);
        if (sitio.correo) o.email = sitio.correo; else delete o.email;
        if (sitio.dominio) o.url = sitio.dominio;
        if (socials.length) o.sameAs = socials.map(function (r) { return r.url; }); else delete o.sameAs;
        ld.textContent = JSON.stringify(o);
      } catch (e) {}
    }
  }

  /* ---------- secciones que se pueden ocultar desde config/sitio.js ---------- */
  function aplicarSecciones() {
    var mapa = { 'antes-despues': portada.antesDespues !== false, faq: portada.faq !== false };
    Object.keys(mapa).forEach(function (id) {
      var sec = document.getElementById(id); if (!sec) return;
      sec.hidden = !mapa[id];
      /* enlaces del menú, menú móvil y pie que apuntan a una sección oculta */
      $$('a[href="#' + id + '"]').forEach(function (a) { var li = a.closest('li'); if (li && !sec.contains(li)) li.hidden = !mapa[id]; });
    });
  }

  function renderAll(again) {
    renderFaq(); renderSocialsAndLd(); aplicarSecciones();
    if (again) $$('#faqList [data-reveal]').forEach(function (el) { el.classList.add('in'); });
    document.dispatchEvent(new CustomEvent('impulse:rendered', { detail: { again: !!again } }));
  }
  renderAll(false);
  I.onLang(function () { renderAll(true); });
})();
