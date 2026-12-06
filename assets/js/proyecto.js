/* =====================================================================
   PÁGINA DE PROYECTO · contenido a partir de config/proyectos.js
   - IMPULSE.renderProyecto(p) es una función pura (también la usa el
     generador para dejar el HTML ya escrito, bueno para buscadores).
   - En el navegador se vuelve a dibujar al cambiar de idioma.
   ===================================================================== */
(function (I) {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  I.renderProyecto = function (p) {
    var L = I.L, t = I.t, c = p.caso || {}, m = p.media || {};
    var list = I.proyectos || [], idx = list.indexOf(p);
    var prev = list[(idx - 1 + list.length) % list.length], next = list[(idx + 1) % list.length];
    var services = (p.servicios || []).map(function (id) { return I.servicio(id); }).filter(function (s) { return s && s.activo; });
    var quoteUrl = './?servicios=' + services.map(function (s) { return s.id; }).join(',') + '&proyecto=' + p.id + '#cotizar';

    function block(id, title, content) {
      return content ? '<section class="pj-block" id="' + id + '" data-reveal><h2 class="pj-label">' + esc(title) + '</h2><div class="pj-body">' + content + '</div></section>' : '';
    }
    function para(v) { return L(v) ? '<p>' + esc(L(v)) + '</p>' : ''; }

    var media;
    if (m.tipo === 'video') {
      media = '<div class="pj-phone"><img src="' + esc(m.poster) + '" alt="' + esc(L(m.alt)) + '" width="594" height="1056" fetchpriority="high">' +
        (p.reel ? '<button class="pj-play" type="button" data-reel-open="' + esc(p.reel) + '"><span aria-hidden="true">▶</span>' + esc(t('watchReel')) + '</button>' : '') + '</div>';
    } else if (m.tipo === 'imagen') {
      media = '<div class="pj-phone"><img src="' + esc(m.imagen) + '" alt="' + esc(L(m.alt)) + '"></div>';
    } else {
      media = '<div class="pj-mock">' + I.mockHTML(m.maqueta) + '</div>';
    }

    var proceso = (c.proceso || []).length ? '<ol class="pj-steps">' + c.proceso.map(function (s, i) { return '<li><span>' + pad(i + 1) + '</span>' + esc(L(s)) + '</li>'; }).join('') + '</ol>' : '';
    var ident = c.identidad || {};
    var identidad = (ident.colores || []).length || ident.imagen ?
      ((ident.colores || []).length ? '<ul class="pj-swatches">' + ident.colores.map(function (col) { return '<li style="--sw:' + esc(col) + '"><span>' + esc(col) + '</span></li>'; }).join('') + '</ul>' : '') +
      (ident.imagen ? '<figure class="pj-figure"><img src="' + esc(ident.imagen) + '" alt="' + esc(L(ident.alt)) + '" loading="lazy" data-gallery="identidad" tabindex="0" role="button" aria-label="' + esc(t('pOpenImage')) + '"></figure>' : '') : '';
    var compare = c.comparar ? '<div class="pj-compare"><div class="compare-box" id="compareBox" style="--pos:50%">' +
      '<img class="cmp-img" src="assets/img/comparador-antes.webp" alt="' + esc(t('cmpAltBeforeShort')) + '" width="600" height="900" loading="lazy">' +
      '<div class="cmp-after"><img class="cmp-img" src="assets/img/comparador-despues.webp" alt="' + esc(t('cmpAltAfterShort')) + '" width="600" height="900" loading="lazy"></div>' +
      '<span class="cmp-tag cmp-tag-a" aria-hidden="true">' + esc(t('before')) + '</span><span class="cmp-tag cmp-tag-b" aria-hidden="true">' + esc(t('after')) + '</span>' +
      '<div class="cmp-handle" aria-hidden="true"><span>⟷</span></div>' +
      '<label class="sr-only" for="compareRange">' + esc(t('pCompare')) + '</label><input class="cmp-range" id="compareRange" type="range" min="0" max="100" value="50" step="1"></div></div>' : '';
    var galeria = (c.galeria || []).length ? '<div class="pj-gallery">' + c.galeria.map(function (g, i) {
      return '<figure><img src="' + esc(g.imagen) + '" alt="' + esc(L(g.alt)) + '" loading="lazy" decoding="async" data-gallery="proyecto" data-caption="' + esc(L(g.pie)) + '" tabindex="0" role="button" aria-label="' + esc(t('pOpenImage')) + ': ' + esc(L(g.alt)) + '"><figcaption>' + esc(L(g.pie)) + '</figcaption></figure>';
    }).join('') + '</div>' : '';
    var stats = (c.resultados || []).length ? '<div class="case-stats">' + c.resultados.map(function (r) { return '<div><strong>' + esc(r.valor) + '</strong>' + esc(L(r.texto)) + '</div>'; }).join('') + '</div>' : '';
    var svc = services.length ? '<ul class="pj-services">' + services.map(function (s) {
      return '<li><a href="./#servicio-' + esc(s.id) + '"><span>' + esc(s.numero) + '</span><b>' + esc(L(s.nombre)) + '</b><small>' + esc(L(s.resumen)) + '</small></a></li>';
    }).join('') + '</ul>' : '';

    return '<header class="pj-hero" style="--c:' + esc(p.color || '#171a15') + '">' +
        '<div class="wrap pj-hero-grid">' +
          '<div class="pj-hero-copy">' +
            '<a class="pj-back" href="./#trabajo">← ' + esc(t('pAllProjects')) + '</a>' +
            '<p class="kicker">' + esc(p.conceptual ? t('conceptualProject') : t('pCaseStudy')) + '</p>' +
            '<h1 class="pj-title">' + esc(p.titulo) + '</h1>' +
            '<p class="pj-sub">' + esc(L(p.subtitulo)) + '</p>' +
            '<ul class="case-tags">' + services.map(function (s) { return '<li>' + esc(L(s.nombre)) + '</li>'; }).join('') + (p.anio ? '<li>' + esc(p.anio) + '</li>' : '') + '</ul>' +
            '<div class="actions pj-actions">' +
              '<a class="btn magnetic" href="' + esc(quoteUrl) + '" data-track="cta_click" data-label="proyecto_' + esc(p.id) + '">' + esc(t('pQuoteSimilar')) + ' <span class="arrow" aria-hidden="true">↗</span></a>' +
              '<button class="btn-line" type="button" data-share-project>' + esc(t('share')) + '</button>' +
              '<button class="btn-line" type="button" data-copy-link>' + esc(t('pCopyLink')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="pj-hero-media">' + media + '</div>' +
        '</div>' +
      '</header>' +
      '<div class="wrap pj-content">' +
        block('presentacion', t('pPresentation'), para(c.presentacion)) +
        block('contexto', t('pContext'), para(c.contexto)) +
        block('desafio', t('pChallenge'), para(c.desafio)) +
        block('propuesta', t('pProposal'), para(c.propuesta)) +
        block('proceso', t('pProcess'), proceso) +
        block('identidad', t('pIdentity'), identidad) +
        block('antes-despues', t('pCompare'), compare) +
        block('galeria', t('pGallery'), galeria) +
        block('resultado', t('pResult'), para(c.resultado)) +
        block('resultados', t('pMeasured'), stats) +
        block('servicios', t('pServices'), svc) +
        (p.conceptual ? '<p class="note pj-note">' + esc(t('pConceptNote')) + '</p>' : '') +
        '<div class="case-cta pj-cta" data-reveal><p><strong>' + esc(t('pWantThis')) + '</strong></p><div class="actions">' +
          '<a class="btn magnetic" href="' + esc(quoteUrl) + '" data-track="cta_click" data-label="proyecto_cta_' + esc(p.id) + '">' + esc(t('pQuoteSimilar')) + ' <span class="arrow" aria-hidden="true">↗</span></a>' +
          '<button class="btn-line" type="button" data-meet data-label="proyecto_' + esc(p.id) + '">' + esc(t('meetCtaUi')) + '</button></div></div>' +
      '</div>' +
      (list.length > 1 ? '<nav class="pj-nav wrap" aria-label="' + esc(t('pMore')) + '">' +
        [[prev, t('pPrev'), 'prev'], [next, t('pNext'), 'next']].filter(function (x, i) { return i === 1 || prev !== next; }).map(function (x) {
          return '<a class="pj-nav-card ' + x[2] + '" href="' + esc(I.urlProyecto(x[0].id)) + '" data-track="proyecto_visto" data-label="nav_' + esc(x[0].id) + '">' +
            '<span class="pj-nav-vis" style="--c:' + esc(x[0].color || '#171a15') + '">' + I.projectVisual(x[0], { mini: true }) + '</span>' +
            '<span><small>' + esc(x[1]) + '</small><b>' + esc(x[0].titulo) + '</b></span></a>';
        }).join('') + '</nav>' : '');
  };

  /* ---------- en el navegador ---------- */
  if (typeof document === 'undefined') return;
  var box = document.getElementById('proyecto');
  if (!box) return;
  var id = box.getAttribute('data-id'), p = I.proyecto(id);
  if (!p) return;
  function meta() {
    I.pageMeta = I.pageMeta || {};
    ['es', 'en'].forEach(function (l) {
      I.pageMeta[l] = { title: p.titulo + ' · ' + (l === 'en' ? (p.conceptual ? 'Concept project' : 'Case study') : (p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio')) + ' · Impulse Studio', description: I.L(p.seo && p.seo.descripcion, l) };
    });
  }
  meta();
  function draw(again) {
    box.innerHTML = I.renderProyecto(p);
    if (again) Array.prototype.forEach.call(box.querySelectorAll('[data-reveal]'), function (el) { el.classList.add('in'); });
    document.dispatchEvent(new CustomEvent('impulse:rendered', { detail: { again: !!again } }));
  }
  I.onLang(function () { draw(true); });
  document.addEventListener('click', function (e) {
    var url = I.urlAbs(I.urlProyecto(p.id));
    if (e.target.closest('[data-share-project]')) I.share({ title: p.titulo + ' · Impulse Studio', text: I.t('pShareText', { p: p.titulo }), url: url }, 'proyecto_' + p.id);
    if (e.target.closest('[data-copy-link]')) { I.copy(url).then(function (ok) { I.toast(ok ? I.t('linkCopied') : I.t('copyFail')); }); I.track('contenido_compartido', { origen: 'proyecto_' + p.id, metodo: 'copiar_enlace' }); }
  });
  I.track('proyecto_visto', { proyecto: p.id, origen: 'pagina' });
  /* El HTML viene ya generado; solo se vuelve a dibujar si el idioma no es el principal */
  if (I.lang !== 'es' || !box.children.length) draw(false);
  /* aplica el título según idioma */
  if (I.lang === 'en') { document.title = I.pageMeta.en.title; }
})(typeof window !== 'undefined' ? (window.IMPULSE = window.IMPULSE || {}) : global.IMPULSE);
