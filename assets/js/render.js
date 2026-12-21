/* =====================================================================
   RENDER · construye las secciones a partir de /config
   Se vuelve a ejecutar al cambiar de idioma.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var esc = I.util.esc, pad = I.util.pad, $ = I.util.$, $$ = I.util.$$, L = I.L, t = I.t;
  var sitio = I.sitio || {};

  function revealNow(box) { if (box) $$('[data-reveal], .svc', box).forEach(function (el) { el.classList.add('in'); }); }

  var mockHTML = I.mockHTML, projectVisual = I.projectVisual; /* definidos en vistas.js */

  function serviceMini(s) {
    if (s.visual === 'video') return '<span class="mini-vis mini-video"><img src="assets/img/reel-cap2.webp" alt="" loading="lazy"></span>';
    if (s.visual === 'grilla') return '<span class="mini-vis mini-grid"><img src="assets/img/grilla-despues.webp" alt="" loading="lazy"></span>';
    if (s.visual === 'paleta') return '<span class="mini-vis mini-pal"><i style="background:#f3f1ea"></i><i style="background:#121410"></i><i style="background:#12801a"></i><i style="background:#3fcf47"></i></span>';
    return '<span class="mini-vis"></span>';
  }

  /* ---------- índice breve del manifiesto ---------- */
  function renderMiniIndex() {
    var ul = $('#miniIndex'); if (!ul) return;
    ul.innerHTML = I.serviciosActivos().map(function (s) {
      return '<li><a href="#servicio-' + esc(s.id) + '"><span>' + esc(s.numero) + '</span>' + esc(L(s.nombre)) + '</a></li>';
    }).join('');
  }

  /* ---------- menús editoriales del encabezado ---------- */
  function renderMega() {
    var mp = $('#megaProyectosBody');
    if (mp) {
      mp.innerHTML = '<div class="mega-intro"><p class="kicker">' + esc(t('megaWorkKicker')) + '</p><p>' + esc(t('megaWorkText')) + '</p>' +
        '<a class="btn-line" href="#trabajo">' + esc(t('megaWorkAll')) + ' →</a></div>' +
        '<ul class="mega-cards">' + (I.proyectos || []).slice(0, 4).map(function (p) {
          return '<li><a class="mega-card" href="' + esc(I.urlProyecto(p.id)) + '" data-track="proyecto_visto" data-label="menu_' + esc(p.id) + '">' +
            '<span class="mega-vis" style="--c:' + esc(p.color || '#171a15') + '">' + projectVisual(p, { mini: true }) + '</span>' +
            '<b>' + esc(p.titulo) + '</b><small>' + esc(L(p.subtitulo)) + (p.conceptual ? ' · ' + esc(t('conceptual')) : '') + '</small></a></li>';
        }).join('') + '</ul>';
    }
    var ms = $('#megaServiciosBody');
    if (ms) {
      ms.innerHTML = '<div class="mega-intro"><p class="kicker">' + esc(t('megaSvcKicker')) + '</p><p>' + esc(t('megaSvcText')) + '</p>' +
        '<a class="btn-line" href="#diagnostico">' + esc(t('megaSvcDiag')) + ' →</a></div>' +
        '<ul class="mega-cards">' + I.serviciosActivos().map(function (s) {
          return '<li><a class="mega-card" href="#servicio-' + esc(s.id) + '">' + serviceMini(s) +
            '<b>' + esc(L(s.nombre)) + '</b><small>' + esc(L(s.resumen)) + '</small></a></li>';
        }).join('') + '</ul>';
    }
    var mm = $('#mmPreviews');
    if (mm) {
      mm.innerHTML = '<p class="mm-label">' + esc(t('featuredProjects')) + '</p><ul>' + (I.proyectos || []).slice(0, 3).map(function (p) {
        return '<li><a href="' + esc(I.urlProyecto(p.id)) + '"><span class="mega-vis" style="--c:' + esc(p.color || '#171a15') + '">' + projectVisual(p, { mini: true }) + '</span><b>' + esc(p.titulo) + '</b></a></li>';
      }).join('') + '</ul>';
    }
  }

  /* ---------- servicios (bento) ---------- */
  function visualFor(s) {
    var v = (I.videos && I.videos.portada && I.videos.portada[0]) || {};
    if (s.visual === 'web') {
      /* V2.5: capturas reales de los proyectos publicados en config/impulsadas.js */
      var shots = (I.impulsadas || []).filter(function (x) { return x && x.autorizado === true && x.captura && x.tipo === 'web'; }).slice(0, 3);
      return '<div class="svc-visual svc-web-shots" aria-hidden="true">' + shots.map(function (x) {
        return '<figure class="web-shot"><span class="imp-dots"><i></i><i></i><i></i></span><img src="' + esc(x.captura) + '" alt="" width="1280" height="800" loading="lazy" decoding="async"></figure>';
      }).join('') + '</div>';
    }
    if (s.visual === 'video') {
      return '<div class="svc-visual"><video muted loop playsinline preload="none" data-lazy-video poster="' + esc(v.posterMovil || '') + '" aria-hidden="true" tabindex="-1">' +
        '<source data-src="' + esc(v.movil || '') + '" type="video/mp4"></video>' +
        '<button class="chip-btn svc-reel" type="button" data-reel-open="' + esc(((I.videos || {}).reels || [{}])[2] ? I.videos.reels[2].id : '') + '">▶ ' + esc(t('watchReel')) + '</button></div>';
    }
    if (s.visual === 'grilla') {
      return '<div class="svc-visual">' +
        '<img src="assets/img/grilla-antes.webp" alt="" width="532" height="250" loading="lazy" decoding="async">' +
        '<img class="g-after" src="assets/img/grilla-despues.webp" alt="' + esc(t('gridAlt')) + '" width="532" height="250" loading="lazy" decoding="async">' +
        '<span class="g-label" aria-hidden="true">' + esc(t('gridLabel')) + '</span></div>';
    }
    if (s.visual === 'paleta') {
      return '<div class="svc-visual" aria-hidden="true">' +
        '<span class="swatch" style="background:#f3f1ea;color:#121410">' + esc(t('swCream')) + '</span>' +
        '<span class="swatch" style="background:#121410;color:#f3f1ea;outline:1px solid #2d3229">' + esc(t('swInk')) + '</span>' +
        '<span class="swatch" style="background:#12801a;color:#fff">' + esc(t('swGreen')) + '</span>' +
        '<span class="swatch" style="background:#3fcf47;color:#0b0d0a">' + esc(t('swLight')) + '</span>' +
        '<div class="type-spec"><b>Aa</b><span>' + esc(t('typeSystem')) + '</span></div></div>';
    }
    return '';
  }
  function renderServices() {
    var box = $('#servicesBento'); if (!box) return;
    var html = I.serviciosActivos().map(function (s, i) {
      var cls = ['web', 'video', 'grilla', 'paleta'].indexOf(s.visual) > -1 && i < 4 ? 'svc-' + s.visual : 'svc-extra';
      /* V2.2 minimalista: nombre y una línea a la vista; el resto, plegado */
      return '<article class="svc ' + cls + '" id="servicio-' + esc(s.id) + '" data-reveal>' +
        (cls === 'svc-extra' ? '' : visualFor(s)) +
        '<div class="svc-body">' +
          '<h3>' + esc(L(s.nombre)) + '</h3>' +
          '<p class="svc-sum">' + esc(L(s.resumen)) + '</p>' +
          '<details data-service="' + esc(s.id) + '"><summary>' + esc(t('seeDetail')) + '</summary><div class="svc-detail">' +
            '<div><b>' + esc(t('includes')) + '</b><ul>' + (s.entregables || []).map(function (e) { return '<li>' + esc(L(e)) + '</li>'; }).join('') + '</ul></div>' +
            '<div><b>' + esc(t('solves')) + '</b>' + esc(L(s.problema)) + '</div>' +
            '<div><b>' + esc(t('benefits')) + '</b><ul>' + (s.beneficios || []).map(function (b) { return '<li>' + esc(L(b)) + '</li>'; }).join('') + '</ul></div>' +
            '<div><b>' + esc(t('forWhom')) + '</b>' + esc(L(s.paraQuien)) + '</div>' +
          '</div></details>' +
          '<button class="btn-line svc-quote" type="button" data-quote-service="' + esc(s.id) + '">' + esc(t('quoteThis')) + ' <span aria-hidden="true"></span></button>' +
        '</div></article>';
    }).join('');
    box.innerHTML = html;
  }

  /* ---------- portafolio ---------- */
  function renderProjects() {
    var track = $('#workTrack'), filters = $('#workFilters');
    if (!track) return;
    var list = I.proyectos || [];
    track.innerHTML = list.map(function (p, i) {
      var reel = p.reel ? '<button class="chip-btn p-play" type="button" data-reel-open="' + esc(p.reel) + '">▶ ' + esc(t('watchReel')) + '</button>' : '';
      return '<li class="project" data-cats="' + esc((p.categorias || []).join('|')) + '" data-index="' + i + '" aria-roledescription="' + esc(t('slide')) + '" aria-label="' + (i + 1) + ' ' + esc(t('of')) + ' ' + list.length + ': ' + esc(p.titulo) + '">' +
        '<div class="project-visual" style="--c:' + esc(p.color || '#171a15') + '">' + (p.conceptual ? '<span class="p-badge">' + esc(t('conceptualProject')) + '</span>' : '') + projectVisual(p) + reel + '</div>' +
        '<div class="project-info"><div><span class="project-num">' + pad(i + 1) + ' /</span><h3>' + esc(p.titulo) + '</h3>' +
        '<p>' + esc(L(p.subtitulo)) + '</p></div>' +
        '<a class="btn-line project-open" href="' + esc(I.urlProyecto(p.id)) + '" data-track="proyecto_visto" data-label="carrusel_' + esc(p.id) + '">' + esc(t('viewProject')) + ' <span aria-hidden="true"></span></a></div></li>';
    }).join('');
    var current = (filters.querySelector('[aria-pressed="true"]') || {}).getAttribute ? filters.querySelector('[aria-pressed="true"]').getAttribute('data-filter') : 'all';
    var cats = [{ id: 'all', nombre: { es: 'Todos', en: 'All' } }].concat(I.categoriasProyecto || []);
    filters.innerHTML = cats.map(function (c) {
      return '<button class="filter" type="button" data-filter="' + esc(c.id) + '" aria-pressed="' + (c.id === (current || 'all')) + '">' + esc(L(c.nombre)) + '</button>';
    }).join('');
    /* con pocos proyectos los filtros solo agregan ruido: aparecen solos desde 6 */
    filters.hidden = list.length < ((I.sitio && I.sitio.portada && I.sitio.portada.filtrosDesde) || 6);
    if (current && current !== 'all') $$('.project', track).forEach(function (c) { c.classList.toggle('is-hidden', c.getAttribute('data-cats').split('|').indexOf(current) < 0); });
  }

  /* ---------- reels por capítulos ---------- */
  function renderReels() {
    var ul = $('#reelsList'); if (!ul) return;
    var reels = (I.videos || {}).reels || [];
    ul.innerHTML = reels.map(function (r, i) {
      var dur = Math.round((r.fin || 0) - (r.inicio || 0));
      return '<li data-reveal><button class="reel-thumb" type="button" data-reel-open="' + esc(r.id) + '">' +
        '<span class="rt-media"><img src="' + esc(r.poster) + '" alt="" width="360" height="640" loading="lazy" decoding="async"><span class="rt-play" aria-hidden="true">▶</span>' +
        (dur ? '<span class="rt-dur">0:' + pad(dur) + '</span>' : '') + '</span>' +
        '<span class="rt-text"><small>' + pad(i + 1) + ' · ' + esc(L(r.categoria)) + '</small><b>' + esc(L(r.titulo)) + '</b></span></button></li>';
    }).join('');
    ul.closest('.reels-strip').hidden = !reels.length;
  }

  /* ---------- planes ---------- */
  function renderPlans() {
    var box = $('#plansGrid'); if (!box) return;
    var psec = $('#planes'); if (psec) psec.hidden = !((sitio.portada || {}).planes);
    box.innerHTML = (I.planes || []).map(function (p, i) {
      return '<article class="plan' + (p.destacado ? ' featured' : '') + '" data-reveal>' +
        '<span class="plan-num">' + pad(i + 1) + '</span>' +
        '<h3>' + esc(L(p.nombre)) + '</h3>' +
        '<p class="plan-desc">' + esc(L(p.descripcion)) + '</p>' +
        '<ul class="plan-list">' + (p.incluye || []).map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ul>' +
        '<div class="plan-meta"><span><b>' + esc(t('content')) + ':</b> ' + esc(L(p.contenido)) + '</span><span><b>' + esc(t('mode')) + ':</b> ' + esc(L(p.modalidad)) + '</span></div>' +
        (L(p.precio) ? '<p class="plan-price">' + esc(L(p.precio)) + '</p>' : '') +
        '<button class="btn btn-sm" type="button" data-quote-plan="' + esc(p.colaboracion) + '">' + esc(t('requestQuote')) + ' <span class="arrow" aria-hidden="true"></span></button>' +
      '</article>';
    }).join('');
  }

  /* ---------- estudio / equipo / testimonios ---------- */
  function renderAbout() {
    var e = I.estudio || {};
    var hist = $('#aboutHistory');
    if (hist) { hist.textContent = L(e.historia); hist.hidden = !L(e.historia); }
    var rows = [[t('mission'), L(e.mision)], [t('vision'), L(e.vision)], [t('philosophy'), L(e.filosofia)],
      [t('specialties'), I.serviciosActivos().map(function (s) { return L(s.nombre); }).join(' · ')],
      [t('base'), L(sitio.ubicacion)]].filter(function (r) { return r[1]; });
    var al = $('#aboutList');
    if (al) al.innerHTML = rows.map(function (r) { return '<div data-reveal><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');

    var team = (e.equipo || []).filter(function (m) { return m && m.nombre; });
    /* Se publica solo con fotos reales: la de los dos juntos o un retrato de cada uno.
       ?equipo=ver la muestra con los espacios reservados. */
    var listo = e.fotoGrupal || (team.length && team.every(function (m) { return m.foto; }));
    if (!/[?&]equipo=ver\b/.test(location.search) && !listo) team = [];
    var tg = $('#teamGrid'), tw = $('#teamWrap');
    if (tg && tw) {
      var grupo = e.fotoGrupal || !team.some(function (m) { return m.foto; });
      tg.className = 'tm-people' + (grupo ? ' is-group' : '');
      tg.innerHTML = (grupo && team.length ? '<figure class="tm-photo">' + (e.fotoGrupal ? '<img src="' + esc(e.fotoGrupal) + '" alt="' + esc(team.map(function (m) { return m.nombre; }).join(' y ')) + '" loading="lazy">' : '<span class="tm-empty">' + esc(t('photoSoon')) + '</span>') + '</figure>' : '') +
        team.map(function (m) {
          return '<div class="member">' + (!grupo ? (m.foto ? '<img src="' + esc(m.foto) + '" alt="' + esc(m.nombre) + '" loading="lazy">' : '<span class="tm-empty">' + esc(t('photoSoon')) + '</span>') : '') +
            '<h3>' + esc(m.nombre) + '</h3><p>' + esc(L(m.rol)) + '</p></div>';
        }).join('');
      tw.hidden = !team.length;
    }
    /* V2.2: la sección aparece sola cuando hay equipo real (o si portada.nosotros = true) */
    var asec = $('#nosotros'), pc = (sitio.portada || {});
    if (asec) asec.hidden = !(team.length || pc.nosotros === true);

    var testi = (I.testimonios || []).filter(function (x) { return x && L(x.texto) && x.nombre; });
    var tsec = $('#testimonios');
    if (tsec) {
      $('#testiGrid').innerHTML = testi.map(function (x) {
        var s = I.servicio(x.servicio);
        return '<figure class="testi" data-reveal><blockquote>«' + esc(L(x.texto)) + '»</blockquote><figcaption><strong>' + esc(x.nombre) + '</strong>' +
          (x.empresa ? ' · ' + esc(x.empresa) : '') + (s ? '<br>' + esc(L(s.nombre)) : '') + '</figcaption></figure>';
      }).join('');
      tsec.hidden = !testi.length;
    }
  }

  /* ---------- FAQ + datos estructurados ---------- */
  function renderFaq() {
    var box = $('#faqList'); if (!box) return;
    var items = (I.faq || []).filter(function (f) { return f.activo; });
    box.innerHTML = items.map(function (f, i) {
      return '<div class="acc-item" data-reveal><h3><button class="acc-q" type="button" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '">' +
        '<span>' + esc(L(f.pregunta)) + '</span><span class="acc-icon" aria-hidden="true"></span></button></h3>' +
        '<div class="acc-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '"><div><p>' + esc(L(f.respuesta)) + '</p></div></div></div>';
    }).join('');
    var max = (sitio.portada || {}).faqVisibles || 4;
    var extra = box.querySelectorAll('.acc-item');
    var old = document.getElementById('faqMore'); if (old) old.remove();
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

  /* ---------- V2.3 · servicios bajo la portada ---------- */
  function renderHeroPills() {
    var ul = $('#heroPills'); if (!ul) return;
    ul.innerHTML = I.serviciosActivos().map(function (s) {
      return '<li><a href="#servicio-' + esc(s.id) + '" data-track="servicio_consultado" data-label="portada_' + esc(s.id) + '">' +
        '<span class="hp-ico" aria-hidden="true">' + icon(s.id) + '</span>' + esc(L(s.nombre)) + '</a></li>';
    }).join('');
  }
  function icon(id) {
    var paths = {
      video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
      contenido: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      marca: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>',
      estrategia: '<path d="M4 19 10 13l4 4 6-8"/><path d="M15 9h5v5"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (paths[id] || paths.marca) + '</svg>';
  }
  I.iconoServicio = icon;

  /* ---------- V2.3 · páginas impulsadas (aparece sola con datos reales) ---------- */
  function renderImpulsadas() {
    var sec = $('#impulsadas'), grid = $('#impulsadasGrid');
    var items = (I.impulsadas || []).filter(function (x) { return x && x.autorizado === true && x.nombre; });
    $$('[data-needs-impulsadas]').forEach(function (el) { el.hidden = !items.length; });
    if (!sec || !grid) return;
    sec.hidden = !items.length;
    if (!items.length) { grid.innerHTML = ''; return; }
    grid.innerHTML = items.map(function (x) {
      var web = x.tipo === 'web';
      var shot = x.captura ? '<img src="' + esc(x.captura) + '" alt="' + esc(L(x.alt) || L(x.nombre)) + '" loading="lazy" decoding="async">' : '<span class="imp-empty" aria-hidden="true">' + esc(L(x.nombre).charAt(0)) + '</span>';
      var device = web
        ? '<div class="imp-browser"><span class="imp-dots" aria-hidden="true"><i></i><i></i><i></i></span><div class="imp-shot">' + shot + '</div></div>'
        : '<div class="imp-phone"><div class="imp-shot">' + shot + '</div></div>';
      var res = (x.resultados || []).filter(function (r) { return r && r.dato; });
      var svcs = (x.servicios || []).map(function (id) { var sv = I.servicio(id); return sv ? '<li>' + esc(L(sv.nombre)) + '</li>' : ''; }).join('');
      return '<article class="imp' + (web ? ' imp-web' : '') + '" data-reveal>' +
        '<div class="imp-visual">' + device + '</div>' +
        '<div class="imp-body">' +
          '<h3>' + esc(L(x.nombre)) + '</h3>' +
          (L(x.rubro) ? '<p class="imp-rubro">' + esc(L(x.rubro)) + '</p>' : '') +
          (L(x.resumen) ? '<p class="imp-sum">' + esc(L(x.resumen)) + '</p>' : '') +
          (svcs ? '<ul class="imp-svcs">' + svcs + '</ul>' : '') +
          (res.length ? '<dl class="imp-res">' + res.map(function (r) { return '<div><dt>' + esc(r.dato) + '</dt><dd>' + esc(L(r.texto)) + '</dd></div>'; }).join('') + '</dl>' : '') +
          /* V2.5: sin enlaces externos; se muestran solo las páginas */
          (x.boton && x.url ? '<a class="btn-line imp-ver" href="' + esc(x.url) + '" data-interfaz target="_blank" rel="noopener noreferrer" data-track="cta_click" data-label="impulsada_' + esc(x.id) + '">' + esc(L(x.boton)) + '</a>' : '') +
        '</div></article>';
    }).join('');
  }
  I.renderImpulsadas = renderImpulsadas;


  /* ---------- V2.5 · portada simple: oculta secciones según config/sitio.js ---------- */
  function aplicarSecciones() {
    var pc = (sitio.portada || {});
    var hayReales = (I.impulsadas || []).some(function (x) { return x && x.autorizado === true && x.nombre; });
    var conceptuales = (pc.conceptuales === 'auto' || pc.conceptuales === undefined) ? !hayReales : !!pc.conceptuales;
    var mapa = { estudio: pc.estudio !== false, trabajo: conceptuales, 'antes-despues': pc.antesDespues !== false, diagnostico: pc.diagnostico !== false, faq: pc.faq !== false };
    Object.keys(mapa).forEach(function (id) {
      var sec = document.getElementById(id); if (!sec) return;
      sec.hidden = !mapa[id];
      /* enlaces del menú, menú móvil y pie que apuntan a una sección oculta */
      $$('a[href="#' + id + '"]').forEach(function (a) { var li = a.closest('li'); if (li && !sec.contains(li)) li.hidden = !mapa[id]; });
    });
    /* «Proyectos» apunta a los proyectos reales; si no hay, al carrusel conceptual */
    $$('[data-proyectos-link]').forEach(function (a) { a.setAttribute('href', hayReales ? '#impulsadas' : '#trabajo'); });
    var pills = $('#heroPills'); if (pills) pills.hidden = pc.pildoras === false;
  }

  function renderAll(again) {
    renderMiniIndex(); renderMega(); renderHeroPills(); renderServices(); renderProjects(); renderReels(); renderImpulsadas();
    renderPlans(); renderAbout(); renderFaq(); renderSocialsAndLd(); aplicarSecciones();
    if (again) ['#servicesBento', '#impulsadasGrid', '#plansGrid', '#aboutList', '#teamGrid', '#faqList', '#reelsList', '#testiGrid'].forEach(function (s) { revealNow($(s)); });
    document.dispatchEvent(new CustomEvent('impulse:rendered', { detail: { again: !!again } }));
  }
  renderAll(false);
  I.onLang(function () { renderAll(true); });
})();
