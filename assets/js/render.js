/* =====================================================================
   RENDER · construye las secciones a partir de los archivos de /config
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var sitio = I.sitio || {};
  var wa = sitio.whatsapp || {};

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  I.util = { esc: esc, pad: pad };

  I.waUrl = function (text) {
    var base = 'https://wa.me/' + (wa.numero || '');
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  };

  I.serviciosActivos = function () { return (I.servicios || []).filter(function (s) { return s.activo; }); };

  /* ---------- contacto: WhatsApp, correo, redes ---------- */
  function renderContact() {
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = I.waUrl(wa.saludo || '');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('[data-wa-visible]').forEach(function (s) { s.textContent = wa.visible || ''; });

    if (sitio.correo) {
      var mail = $('#mailLink');
      if (mail) { mail.href = 'mailto:' + sitio.correo; mail.textContent = sitio.correo; mail.hidden = false; }
      var li = document.createElement('li');
      li.innerHTML = '<a href="mailto:' + esc(sitio.correo) + '">' + esc(sitio.correo) + '</a>';
      $('#footerContact').appendChild(li);
    }
    var socials = (sitio.redes || []).filter(function (r) { return r.url; });
    var ul = $('#footerSocials');
    if (ul) {
      ul.innerHTML = socials.map(function (r) {
        return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.red) + ' ↗</a></li>';
      }).join('');
      ul.hidden = !socials.length;
    }
  }

  /* ---------- servicios (bento) ---------- */
  function visualFor(s) {
    if (s.visual === 'video') {
      return '<div class="svc-visual"><video muted loop playsinline preload="none" data-lazy-video poster="assets/img/showreel-poster-movil.webp" aria-hidden="true" tabindex="-1">' +
        '<source data-src="assets/video/portada-loop-movil.mp4" type="video/mp4"></video></div>';
    }
    if (s.visual === 'grilla') {
      return '<div class="svc-visual">' +
        '<img src="assets/img/grilla-antes.webp" alt="" width="532" height="250" loading="lazy" decoding="async">' +
        '<img class="g-after" src="assets/img/grilla-despues.webp" alt="Grilla de publicaciones con una línea visual coherente" width="532" height="250" loading="lazy" decoding="async">' +
        '<span class="g-label" aria-hidden="true">De improvisado a coherente</span></div>';
    }
    if (s.visual === 'paleta') {
      return '<div class="svc-visual" aria-hidden="true">' +
        '<span class="swatch" style="background:#f3f1ea;color:#121410">Crema</span>' +
        '<span class="swatch" style="background:#121410;color:#f3f1ea;outline:1px solid #2d3229">Tinta</span>' +
        '<span class="swatch" style="background:#12801a;color:#fff">Verde</span>' +
        '<span class="swatch" style="background:#3fcf47;color:#0b0d0a">Luz</span>' +
        '<div class="type-spec"><b>Aa</b><span>Sistema tipográfico</span></div></div>';
    }
    return '';
  }

  function renderServices() {
    var box = $('#servicesBento');
    if (!box) return;
    var html = I.serviciosActivos().map(function (s, i) {
      var cls = ['video', 'grilla', 'paleta'].indexOf(s.visual) > -1 && i < 3 ? 'svc-' + s.visual : 'svc-extra';
      return '<article class="svc ' + cls + '" id="servicio-' + esc(s.id) + '" data-reveal>' +
        (cls === 'svc-extra' ? '' : visualFor(s)) +
        '<div class="svc-body">' +
          '<div class="svc-top"><span>' + esc(s.numero) + ' — ' + esc(s.etiqueta) + '</span></div>' +
          '<h3>' + esc(s.nombre) + '</h3>' +
          '<p class="svc-sum">' + esc(s.resumen) + '</p>' +
          '<ul class="svc-tags" aria-label="Incluye">' + (s.entregables || []).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' +
          '<details data-service="' + esc(s.id) + '"><summary>Ver en detalle</summary><div class="svc-detail">' +
            '<div><b>Qué resuelve</b>' + esc(s.problema) + '</div>' +
            '<div><b>Beneficios</b><ul>' + (s.beneficios || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' +
            '<div><b>Para quién</b>' + esc(s.paraQuien) + '</div>' +
          '</div></details>' +
          '<button class="btn btn-sm magnetic" type="button" data-quote-service="' + esc(s.id) + '">Cotizar ' + esc(s.nombre.toLowerCase()) + ' <span class="arrow" aria-hidden="true">↗</span></button>' +
        '</div></article>';
    }).join('');
    html += '<article class="svc svc-cta" data-reveal><p>¿No sabes por dónde empezar?</p>' +
      '<a class="btn btn-sm magnetic" href="#cotizar" data-track="cta_click" data-label="bento_cotizar">Arma tu solicitud <span class="arrow" aria-hidden="true">↗</span></a></article>';
    box.innerHTML = html;
  }

  /* ---------- portafolio ---------- */
  function mockHTML(kind) {
    if (kind === 'cafe') {
      return '<div class="mock mock-cafe" aria-hidden="true"><span>CAFÉ DE BARRIO</span><strong>Un buen<br>día empieza<br>aquí.</strong><small>CAFÉ · PAN · ENCUENTROS</small></div>';
    }
    return '<div class="mock mock-social" aria-hidden="true"><span>IMPULSE / SOCIAL</span><strong>Stop<br>the<br>scroll.</strong><small>CONTENIDO QUE CONECTA</small></div>';
  }
  I.mockHTML = mockHTML;

  function renderProjects() {
    var track = $('#workTrack'), filters = $('#workFilters');
    if (!track) return;
    var list = I.proyectos || [];
    track.innerHTML = list.map(function (p, i) {
      var m = p.media || {}, visual;
      if (m.tipo === 'video') {
        visual = '<img src="' + esc(m.poster) + '" alt="' + esc(m.alt) + '" width="810" height="1080" loading="lazy" decoding="async">' +
          '<button class="chip-btn p-play" type="button" data-play="' + esc(p.id) + '" data-video="' + esc(m.video) + '">▶ Reproducir video</button>';
      } else if (m.tipo === 'imagen') {
        visual = '<img src="' + esc(m.imagen) + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">';
      } else {
        visual = '<div class="mock-dots" aria-hidden="true"></div>' + mockHTML(m.maqueta);
      }
      return '<li class="project" data-cats="' + esc((p.categorias || []).join('|')) + '" data-index="' + i + '" aria-roledescription="diapositiva" aria-label="' + (i + 1) + ' de ' + list.length + ': ' + esc(p.titulo) + '">' +
        '<div class="project-visual">' + (p.conceptual ? '<span class="p-badge">Proyecto conceptual</span>' : '') + visual + '</div>' +
        '<div class="project-info"><div><span class="project-num">' + pad(i + 1) + ' /</span><h3>' + esc(p.titulo) + '</h3>' +
        '<p>' + esc(p.subtitulo) + ' · ' + esc((p.servicios || []).join(' · ')) + '</p></div>' +
        '<button class="btn-line project-open" type="button" data-case="' + esc(p.id) + '">Ver caso <span aria-hidden="true">↗</span></button></div></li>';
    }).join('');

    var cats = ['Todos'].concat(I.categoriasProyecto || []);
    filters.innerHTML = cats.map(function (c, i) {
      return '<button class="filter" type="button" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>';
    }).join('');
  }

  /* ---------- caso de estudio ---------- */
  I.renderCase = function (id) {
    var p = (I.proyectos || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return '';
    var c = p.caso || {}, m = p.media || {};
    function block(title, content) { return content ? '<section class="case-block"><h3>' + title + '</h3><div>' + content + '</div></section>' : ''; }
    function para(t) { return t ? '<p>' + esc(t) + '</p>' : ''; }
    var media = m.tipo === 'video'
      ? '<video controls playsinline preload="metadata" poster="' + esc(m.poster) + '"><source src="' + esc(m.video) + '" type="video/mp4"></video>'
      : (m.tipo === 'imagen' ? '<img src="' + esc(m.imagen) + '" alt="' + esc(m.alt) + '">' : mockHTML(m.maqueta));
    var gallery = (c.material || []).length ? '<div class="case-gallery">' + c.material.map(function (g) {
      return '<figure><img src="' + esc(g.imagen) + '" alt="' + esc(g.alt) + '" loading="lazy"><figcaption>' + esc(g.pie) + '</figcaption></figure>';
    }).join('') + '</div>' : '';
    var identidad = c.identidad ? '<div class="case-gallery"><figure><img src="' + esc(c.identidad.imagen) + '" alt="' + esc(c.identidad.alt) + '" loading="lazy"></figure></div>' : '';
    var stats = (c.resultados || []).length ? '<div class="case-stats">' + c.resultados.map(function (r) {
      return '<div><strong>' + esc(r.valor) + '</strong>' + esc(r.texto) + '</div>';
    }).join('') + '</div>' : '';
    var proceso = (c.proceso || []).length ? '<ol>' + c.proceso.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '';

    return '<header class="case-hero">' +
        '<p class="kicker">' + (p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio') + '</p>' +
        '<h2 id="caseTitle">' + esc(p.titulo) + '</h2>' +
        '<p class="case-sub">' + esc(p.subtitulo) + '</p>' +
        '<ul class="case-tags">' + (p.servicios || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '</header>' +
      '<div class="case-media">' + media + '</div>' +
      block('Presentación', para(c.presentacion)) +
      block('Contexto', para(c.contexto)) +
      block('Desafío', para(c.desafio)) +
      block('Propuesta creativa', para(c.propuesta)) +
      block('Proceso', proceso) +
      block('Identidad visual', identidad) +
      block('Material producido', gallery) +
      block('Resultado', para(c.resultado)) +
      block('Resultados medidos', stats) +
      (p.conceptual ? '<p class="note">Proyecto conceptual: exploración creativa del estudio, sin cliente ni resultados comerciales asociados.</p>' : '') +
      '<div class="case-cta"><p><strong>¿Quieres algo así para tu marca?</strong></p>' +
      '<a class="btn" href="#cotizar" data-close-case data-track="cta_click" data-label="caso_' + esc(p.id) + '">Cotizar un proyecto similar <span class="arrow" aria-hidden="true">↗</span></a></div>';
  };

  /* ---------- planes ---------- */
  function renderPlans() {
    var box = $('#plansGrid');
    if (!box) return;
    box.innerHTML = (I.planes || []).map(function (p, i) {
      return '<article class="plan' + (p.destacado ? ' featured' : '') + '" data-reveal>' +
        '<span class="plan-num">' + pad(i + 1) + '</span>' +
        '<h3>' + esc(p.nombre) + '</h3>' +
        '<p class="plan-desc">' + esc(p.descripcion) + '</p>' +
        '<ul class="plan-list">' + (p.incluye || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="plan-meta"><span><b>Contenido:</b> ' + esc(p.contenido) + '</span><span><b>Modalidad:</b> ' + esc(p.modalidad) + '</span></div>' +
        (p.precio ? '<p class="plan-price">' + esc(p.precio) + '</p>' : '') +
        '<button class="btn btn-sm magnetic" type="button" data-quote-plan="' + esc(p.colaboracion) + '" data-plan-name="' + esc(p.nombre) + '">Solicitar cotización <span class="arrow" aria-hidden="true">↗</span></button>' +
      '</article>';
    }).join('');
  }

  /* ---------- estudio / equipo / testimonios ---------- */
  function renderAbout() {
    var e = I.estudio || {};
    var hist = $('#aboutHistory');
    if (hist && e.historia) { hist.textContent = e.historia; hist.hidden = false; }
    var rows = [['Misión', e.mision], ['Visión', e.vision], ['Filosofía', e.filosofia],
      ['Especialidades', I.serviciosActivos().map(function (s) { return s.nombre; }).join(' · ')],
      ['Base', sitio.ubicacion]].filter(function (r) { return r[1]; });
    $('#aboutList').innerHTML = rows.map(function (r) { return '<div data-reveal><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');

    var team = (e.equipo || []).filter(function (m) { return m && m.nombre; });
    var tg = $('#teamGrid');
    if (team.length && tg) {
      tg.innerHTML = team.map(function (m) {
        return '<figure class="member" data-reveal>' + (m.foto ? '<img src="' + esc(m.foto) + '" alt="' + esc(m.nombre) + '" loading="lazy">' : '') +
          '<h3>' + esc(m.nombre) + '</h3><p>' + esc(m.rol) + (m.especialidades ? ' · ' + esc(m.especialidades.join(', ')) : '') + '</p>' +
          (m.enlaces || []).filter(function (l) { return l.url; }).map(function (l) { return '<a class="link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.red) + '</a> '; }).join('') +
          '</figure>';
      }).join('');
      tg.hidden = false;
    }

    var testi = (I.testimonios || []).filter(function (t) { return t && t.texto && t.nombre; });
    if (testi.length) {
      $('#testiGrid').innerHTML = testi.map(function (t) {
        return '<figure class="testi" data-reveal><blockquote>«' + esc(t.texto) + '»</blockquote><figcaption><strong>' + esc(t.nombre) + '</strong>' +
          (t.empresa ? ' · ' + esc(t.empresa) : '') + (t.servicio ? '<br>' + esc(t.servicio) : '') + '</figcaption></figure>';
      }).join('');
      $('#testimonios').hidden = false;
    }
  }

  /* ---------- FAQ + datos estructurados ---------- */
  function renderFaq() {
    var box = $('#faqList');
    if (!box) return;
    var items = (I.faq || []).filter(function (f) { return f.activo; });
    box.innerHTML = items.map(function (f, i) {
      return '<div class="acc-item" data-reveal><h3><button class="acc-q" type="button" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' +
        '<span>' + esc(f.pregunta) + '</span><span class="acc-icon" aria-hidden="true"></span></button></h3>' +
        '<div class="acc-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '"><div><p>' + esc(f.respuesta) + '</p></div></div></div>';
    }).join('');
    var ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(function (f) {
      return { '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } };
    }) };
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  renderContact();
  renderServices();
  renderProjects();
  renderPlans();
  renderAbout();
  renderFaq();
})();
