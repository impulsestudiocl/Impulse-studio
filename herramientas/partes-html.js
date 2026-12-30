/* =====================================================================
   PARTES COMUNES · datos para Google, encabezado, menú, pie y botón de
   WhatsApp de todas las páginas. Lo usa herramientas/generar.js.
   base: camino hasta la portada ('' en la portada, '../../' en un caso).
   Textos en inglés: config/textos.js (data-i18n) o data-en.
   ===================================================================== */
'use strict';

module.exports = function (I, esc) {
  const S = I.sitio, P = I.precios;
  const clp = (n) => '<span data-clp="' + n + '">' + I.dinero(n) + '</span>';
  /* Un texto con su versión en inglés en el mismo elemento */
  const en = (v) => ' data-en="' + esc(v.en) + '">' + esc(v.es);

  /* Título, descripción, tarjeta para compartir y datos estructurados.
     Con noindex la página no se ofrece a los buscadores. */
  const OG = 'assets/img/og-impulse-studio-3.jpg';
  const meta = (p) => `
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descripcion)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${p.url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(S.nombre)}">
<meta property="og:locale" content="es_CL">
<meta property="og:url" content="${p.url}">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.descripcion)}">
<meta property="og:image" content="${S.dominio + (p.imagen || OG)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.imagenAlt || 'Impulse Studio: páginas web y tiendas online a medida, junto a la tienda de Solucar Más en un computador y un celular')}">
<meta name="twitter:card" content="summary_large_image">${p.datos ? '\n<script type="application/ld+json">' + JSON.stringify(p.datos).replace(/</g, '\\u003c') + '</script>' : ''}
`;

  /* Documento completo de una página interior */
  const documento = (p) => `<!DOCTYPE html>
<html lang="es-CL" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">${meta(p)}<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b0d0a" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${p.base}favicon.svg?v=20261221" type="image/svg+xml">
<link rel="icon" href="${p.base}favicon-32.png?v=20261221" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${p.base}apple-touch-icon.png?v=20261221">
<link rel="preload" href="${p.base}assets/fonts/anton-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${p.base}assets/fonts/inter-latin-var.woff2" as="font" type="font/woff2" crossorigin>
<script>
(function(d,l){var r=d.documentElement,t=null,i=null;
try{t=localStorage.getItem('impulse-theme');i=localStorage.getItem('impulse-lang')}catch(e){}
if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
r.dataset.theme=t;r.classList.add('js');
var m=/[?&]lang=(es|en)\\b/.exec(l.search);
if((m?m[1]:i)==='en'){r.lang='en';r.classList.add('i18n-wait');setTimeout(function(){r.classList.remove('i18n-wait')},1500)}})(document,location);
</script>
<link rel="stylesheet" href="${p.base}assets/css/interior.css">
</head>
<body data-page="${p.pagina}" data-en-titulo="${esc(p.tituloEn)}" data-en-descripcion="${esc(p.descripcionEn)}">
<!-- Generado por herramientas/generar.js. No editar aquí. -->
<a class="skip" href="#contenido" data-i18n="skip">Saltar al contenido</a>
${encabezado(p.base)}
<main id="contenido">
${p.cuerpo}
</main>
${pie(p.base)}
${['config/sitio.js', 'config/textos.js'].concat(p.antes || [], 'assets/js/plan.js', 'assets/js/nucleo.js', 'assets/js/main.js', p.scripts || []).map((s) => '<script src="' + p.base + s + '" defer></script>').join('\n')}
</body>
</html>
`;

  const NAV = [['proyectos', 'navWork', 'Proyectos'], ['precios', 'navPricing', 'Planes'], ['proceso', 'navProcess', 'Cómo trabajamos'], ['nosotros', 'navAbout', 'Nosotros'], ['faq', 'navFaq', 'Preguntas']];
  const enlaces = (base, salto) => NAV.map(([id, k, t]) => salto + '<li><a href="' + base + '#' + id + '" data-i18n="' + k + '">' + t + '</a></li>').join('');
  const logo = (base) => '<img class="logo-l" src="' + base + 'assets/img/marca/logo-claro.webp" alt="" width="480" height="86" loading="lazy"><img class="logo-d" src="' + base + 'assets/img/marca/logo-oscuro.webp" alt="" width="480" height="86" loading="lazy">'; /* lazy: el del otro tema no se descarga */

  const encabezado = (base) => `
<header class="site-header" id="siteHeader">
  <div class="wrap header-inner">
    <a class="logo" href="${base || '#inicio'}" aria-label="Impulse Studio, ir al inicio" data-i18n-attr="aria-label:logoHome">${logo(base)}</a>
    <nav class="nav" aria-label="Navegación principal" data-i18n-attr="aria-label:navMain">
      <ul class="nav-list">${enlaces(base, '\n        ')}
      </ul>
    </nav>
    <div class="header-actions">
      <button class="redondo" type="button" data-lang-toggle aria-label="EN: cambiar idioma a inglés" data-i18n-attr="aria-label:langSwitch"><span data-lang-label>EN</span></button>
      <button class="redondo" id="themeToggle" type="button" aria-label="Activar modo oscuro">
        <svg class="i-luna" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
        <svg class="i-sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="btn btn-chico header-cta" href="${base}#cotizar" data-track="cta_click" data-label="encabezado" data-i18n="ctaQuote">Cotizar</a>
      <button class="redondo menu-toggle" id="menuToggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
    </div>
  </div>
</header>

<div class="mobile-menu" id="mobileMenu" role="dialog" aria-modal="true" aria-label="Menú" data-i18n-attr="aria-label:menu" data-tone="dark" hidden>
  <div class="wrap">
    <ul class="mm-list">${enlaces(base, '\n      ')}
      <li><a href="${base}#cotizar" data-i18n="ctaQuote">Cotizar</a></li>
    </ul>
    <div class="mm-foot">
      <a href="${base}#cotizar" data-wa data-track="whatsapp_click" data-label="menu_movil">WhatsApp <span data-wa-visible></span></a>
      <span data-email-row="menu_movil"></span>${base ? '' : '\n      <button type="button" data-meet data-label="menu_movil" data-i18n="meetCta">Agendar una reunión</button>'}
    </div>
  </div>
</div>
`;

  const redes = (sep) => S.redes.map((r) => '<a href="' + esc(r.url) + '" target="_blank" rel="me noopener" data-track="red_click" data-label="' + esc(r.red) + '">' + esc(r.red) + '</a>').join(sep);

  const pie = (base) => `
<footer class="ft" id="pie" data-tone="dark">
  <div class="wrap">
${base ? '' : `    <div class="ft-cta">
      <h2 class="ft-title display" data-i18n="ftTitle">¿Listo para que tu marca se haga notar?</h2>
      <div class="ft-actions">
        <a class="btn" href="#precios" data-track="cta_click" data-label="pie_planes" data-i18n="ftCta">Ver planes y precios</a>
        <a class="ft-wa" href="#cotizar" data-wa data-track="whatsapp_click" data-label="pie"><span data-i18n="ftWa">o escríbenos por WhatsApp</span> <span data-wa-visible></span></a>
      </div>
    </div>
`}    <!-- El logo se arma con sus dos mitades (assets/js/main.js) -->
    <div class="ft-logo" id="ftLogo">
      <img class="ft-half ft-top" src="${base}assets/img/marca/logo-pie.webp" alt="Impulse Studio" width="1219" height="195" loading="lazy" decoding="async">
      <img class="ft-half ft-bot" src="${base}assets/img/marca/logo-pie.webp" alt="" width="1219" height="195" loading="lazy" decoding="async">
    </div>
    <div class="ft-grid">
      <div class="ft-marca">
        <p class="ft-tag" data-i18n="footTag">Ideas con intención. Marcas con personalidad.</p>
        <p class="ft-redes">${redes(' ')}</p>
      </div>
      <div>
        <p class="ft-label" data-i18n="navPricing">Planes</p>
        <ul>${P.planes.map((p) => '\n          <li><a href="' + (base ? base + '?plan=' + p.nombre.es.replace('Impulse ', '').toLowerCase() : '') + '#precios" data-elegir-enlace="' + p.id + '"><span' + en(p.nombre) + '</span> <small>' + clp(p.precio) + '</small></a></li>').join('')}
        </ul>
      </div>
      <nav class="ft-explorar" aria-label="Navegación secundaria" data-i18n-attr="aria-label:navSecondary">
        <p class="ft-label" data-i18n="footExplore">Explorar</p>
        <ul>${enlaces(base, '\n          ')}
        </ul>
      </nav>
      <div>
        <p class="ft-label" data-i18n="navContact">Contacto</p>
        <ul>
          <li><a href="${base}#cotizar" data-wa data-track="whatsapp_click" data-label="pie_contacto">WhatsApp <span data-wa-visible></span></a></li>
          <li data-email-row="pie"></li>${base ? '' : '\n          <li><button type="button" data-meet data-label="pie" data-i18n="meetCta">Agendar una reunión</button></li>'}
        </ul>
      </div>
    </div>
    <div class="ft-bottom">
      <p>© <span data-anio>${new Date().getFullYear()}</span> ${esc(S.empresa.razonSocial)}, RUT ${S.empresa.rut}. ${esc(S.empresa.pais)}</p>
      <a href="${base}condiciones/" data-legal data-i18n="terms">Condiciones</a>
      <a href="${base}privacidad/" data-legal data-i18n="privacy">Privacidad</a>
      <button type="button" data-lang-toggle data-i18n="langName">English</button>
      <a href="#${base ? 'contenido' : 'inicio'}" data-i18n="backTop">Volver arriba</a>
    </div>
  </div>
</footer>

<aside aria-label="WhatsApp">
  <a class="wa-float" id="waFloat" href="${base}#cotizar" data-wa data-track="whatsapp_click" data-label="flotante" aria-label="Escríbenos por WhatsApp" data-i18n-attr="aria-label:waFloat">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
  </a>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
`;

  return { meta, documento, encabezado, pie, en, clp, OG };
};
