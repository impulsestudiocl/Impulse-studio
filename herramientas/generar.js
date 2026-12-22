#!/usr/bin/env node
/* =====================================================================
   GENERADOR · ejecútalo después de editar config/ (requiere Node.js,
   sin dependencias):   node herramientas/generar.js

   Crea o actualiza:
   - index.html: título y descripción (config/textos.js), dirección canónica,
     datos para Google, planes, preguntas, fundadores, galería y vitrina
   - condiciones/ y privacidad/ (config/legales.js y config/precios.js)
   - assets/css/sitio.css: los estilos que usa la portada en un archivo
   - proyectos/<id>/index.html (config/proyectos.js)
   - sitemap.xml y robots.txt
   No modifica nada más.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r+\n?/g, '\n');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); console.log('  ✓', f); };

/* ---------- cargar configuración en un contexto aislado ---------- */
const sandbox = { window: {}, console };
sandbox.window.IMPULSE = {};
sandbox.IMPULSE = sandbox.window.IMPULSE;
sandbox.global = sandbox;
vm.createContext(sandbox);
['config/sitio.js', 'config/textos.js', 'config/servicios.js', 'config/proyectos.js', 'config/videos.js', 'config/precios.js', 'config/contenido.js', 'config/galeria.js', 'config/legales.js'].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
const I = sandbox.IMPULSE;
const TX = I.textos;
I.lang = 'es';
I.L = (v, l) => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[l || I.lang] != null ? v[l || I.lang] : v.es) : (v == null ? '' : v);
I.t = (k, vars) => { const e = TX.ui[k]; let s = e ? (e[I.lang] != null ? e[I.lang] : e.es) : k; if (vars) Object.keys(vars).forEach((x) => { s = s.split('{' + x + '}').join(vars[x]); }); return s; };
I.servicio = (id) => (I.servicios || []).find((s) => s.id === id);
I.proyecto = (id) => (I.proyectos || []).find((p) => p.id === id);
I.urlProyecto = (id) => 'proyectos/' + id + '/';
['assets/js/vistas.js', 'assets/js/proyecto.js'].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));

const S = I.sitio;
const DOM = (S.dominio || '').replace(/\/?$/, '/');
if (!/^https?:\/\//.test(DOM)) { console.error('✗ Define IMPULSE.sitio.dominio (con https://) en config/sitio.js'); process.exit(1); }
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const abs = (p) => DOM + p.replace(/^\.?\//, '');

/* ---------- 1 · bloque SEO de index.html ---------- */
console.log('Página principal');
let index = read('index.html');
const seo = '<!-- SEO:inicio (generado por herramientas/generar.js desde config/sitio.js) -->\n' +
  '<link rel="canonical" href="' + DOM + '">\n' +
  '<meta property="og:url" content="' + DOM + '">\n' +
  '<meta property="og:image" content="' + abs('assets/img/og-impulse-studio-2.jpg') + '">\n' +
  '<meta name="twitter:image" content="' + abs('assets/img/og-impulse-studio-2.jpg') + '">\n' +
  '<!-- SEO:fin -->';
index = index.replace(/<!-- SEO:inicio[\s\S]*?<!-- SEO:fin -->/, seo);
index = index.replace(/("url": ")[^"]*(")/, '$1' + DOM + '$2')
  .replace(/("image": ")[^"]*(")/, '$1' + abs('assets/img/og-impulse-studio-2.jpg') + '$2')
  .replace(/("logo": ")[^"]*(")/, '$1' + abs('assets/img/marca/logo-claro-web.png') + '$2');
if (S.correo) index = index.replace(/("email": ")[^"]*(")/, '$1' + S.correo + '$2');
/* Título y descripción: los mismos que usa el cambio de idioma */
const META = TX.meta.es;
index = index.replace(/<title>[^<]*<\/title>/, () => '<title>' + esc(META.title) + '</title>')
  .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, (m, a, b) => a + esc(META.description) + b);
/* Planes y preguntas dentro del HTML: se leen sin JavaScript y coinciden siempre con config/ */
const P = I.precios, peso = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const planes = '\n        <div class="px-static">' + P.planes.map((p) => '\n          <section><h3>' + esc(p.nombre.es) + '</h3><p>' + esc(p.para.es) + '</p><p><strong>' + peso(p.precio) + '</strong> pago único</p><ul>' +
  p.incluye.map((d) => '<li>' + esc(d.es) + '</li>').join('') + '</ul></section>').join('') +
  '\n          <section><h3>Si ya tienes una web</h3><ul>' + P.extras.filter((e) => e.webActual).map((e) => '<li>' + esc(e.nombre.es) + ': ' + (e.desde ? 'desde ' : '') + peso(e.precio) + '</li>').join('') + '</ul></section>\n        </div>\n        ';
const put = (k, v) => { const re = new RegExp('<!-- ' + k + ':inicio -->[\\s\\S]*?<!-- ' + k + ':fin -->'); if (!re.test(index)) throw new Error('Falta la marca ' + k); index = index.replace(re, () => '<!-- ' + k + ':inicio -->' + v + '<!-- ' + k + ':fin -->'); };
put('PLANES', planes);
put('FAQ', I.faq.filter((f) => f.activo).map((f) => '\n<h3>' + esc(f.pregunta.es) + '</h3><p>' + esc(f.respuesta.es) + '</p>').join('') + '\n');
/* Fundadores (config/contenido.js → estudio). El primero va a la izquierda, igual que en la foto */
const EST = I.estudio, foto = EST.fotoGrupal, duo = (v) => ' data-es="' + esc(v.es) + '" data-en="' + esc(v.en) + '">' + esc(v.es);
put('FUNDADORES', '\n      <div class="fu-who">' +
  (foto ? '\n        <img class="fu-foto" src="' + foto + '-1536.webp" srcset="' + foto + '-800.webp 800w, ' + foto + '-1536.webp 1536w" sizes="(max-width:900px) 92vw, (max-width:1700px) 56vw, 950px" alt="' + esc(EST.fotoAlt.es) + '" data-alt-es="' + esc(EST.fotoAlt.es) + '" data-alt-en="' + esc(EST.fotoAlt.en) + '" width="1536" height="1024" loading="lazy" decoding="async">' : '') +
  '\n        <ul class="fu-names">' + EST.equipo.map((p) => '\n          <li><h3>' + p.nombre.split(' ').map((x) => '<span>' + esc(x) + '</span>').join(' ') + '</h3><p><b' + duo(p.cargo) + '</b> <span' + duo(p.area) + '</span></p>' + (p.estudios ? '<small' + duo(p.estudios) + '</small>' : '') + '</li>').join('') + '\n        </ul>\n      </div>\n      ');
/* Galería de proyectos y vitrina de la portada (config/galeria.js) */
const gal = require('./galeria-html.js')(I.galeria, read);
put('GALERIA', gal.galeria);
put('VTSLIDES', gal.slides);
put('VTPHONES', gal.phones);
put('VTTABS', gal.tabs);
put('VTABRIR', gal.abrir);
put('COMPARADOR', '\n' + read('herramientas/comparador.html').replace(/^<!--[^\n]*\n/, '').replace(/^/gm, '        ').trimEnd() + '\n        ');

/* Ofertas con precio para Google */
const ofertas = P.planes.map((p) => '      { "@type": "Offer", "price": "' + p.precio + '", "priceCurrency": "CLP", "url": "' + DOM + '#precios", "itemOffered": { "@type": "Service", "name": "Plan ' + p.nombre.es + '", "description": ' + JSON.stringify(p.para.es) + ' } }');
const reOfertas = /("itemListElement": \[\n)[\s\S]*?(\n    \]\n  \}\n\})/;
if (!reOfertas.test(index)) throw new Error('No se encontró la lista de ofertas para Google');
index = index.replace(reOfertas, (m, a, b) => a + ofertas.join(',\n') + b);

/* Estilos unidos en un archivo: menos esperas antes de mostrar la portada */
const hojas = ['styles', 'interfaz', 'natural', 'pulido', 'rework', 'navidad', 'movil-herramientas', 'movil-mejoras'];
const unido = hojas.map((h) => read('assets/css/' + h + '.css').replace(/\r/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n').trim()).join('\n');
/* Versión de cada archivo según su contenido: si cambia, el navegador lo vuelve a bajar */
const huella = (rel) => require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 8);
const versionar = (html, base) => html.replace(/((?:src|href|content)="(?:https:\/\/impulsestudio\.cl\/)?)((?:\.\.\/)?(?:assets|config)\/[^"?]+\.(?:css|js|webp|png|jpg))(\?v=[^"]*)?"/g, (m, a, u) => {
  const rel = /^https:/.test(a.split('"')[1] || '') ? u : path.posix.join(base, u);
  return fs.existsSync(path.join(ROOT, rel)) ? a + u + '?v=' + huella(rel) + '"' : m;
});
/* Solo las reglas que la portada usa, y las imágenes con la misma dirección que en el HTML: así no se bajan dos veces */
const scripts = [...index.matchAll(/<script src="([^"?]+)/g)].map((m) => read(m[1]));
const estilos = require('./css.js')(unido, [index].concat(scripts)).replace(/url\(\.\.\/(img\/[^)?]+)\)/g, (m, u) => 'url(../' + u + '?v=' + huella('assets/' + u) + ')');
write('assets/css/sitio.css', '/* Generado por herramientas/generar.js. Editar los originales en assets/css/ */\n' + estilos + '\n');
index = versionar(index, '');
write('index.html', index);

/* ---------- 2 · condiciones y privacidad ---------- */
console.log('Páginas legales');
const legales = require('./legales-html.js')(I, { esc, peso, DOM, plantilla: read('herramientas/plantilla-legal.html') });
legales.forEach((g) => write(g.ruta + '/index.html', versionar(g.html, g.ruta)));

/* ---------- 3 · páginas de proyectos ---------- */
console.log('Proyectos');
const header = fs.readFileSync(path.join(__dirname, 'plantilla-proyecto.html'), 'utf8');
const ids = [];
(I.proyectos || []).forEach((p) => {
  ids.push(p.id);
  const url = abs('proyectos/' + p.id + '/');
  const kind = p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio';
  const title = p.titulo + ' · ' + kind + ' · Impulse Studio';
  const desc = I.L(p.seo && p.seo.descripcion) || I.L(p.subtitulo);
  const ogImg = p.og && fs.existsSync(path.join(ROOT, p.og)) ? p.og : 'assets/img/og-impulse-studio-2.jpg';
  const ld = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.titulo, headline: I.L(p.subtitulo), description: desc,
    url: url, image: abs(ogImg), inLanguage: 'es', genre: p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio',
    creator: { '@type': 'Organization', name: S.nombre, url: DOM, email: S.correo || undefined },
    about: (p.servicios || []).map((id) => I.L((I.servicio(id) || {}).nombre)).filter(Boolean)
  };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: S.nombre, item: DOM },
    { '@type': 'ListItem', position: 2, name: 'Proyectos', item: DOM + '#inicio' },
    { '@type': 'ListItem', position: 3, name: p.titulo, item: url }] };
  const html = header
    .replace(/{{TITLE}}/g, esc(title))
    .replace(/{{DESC}}/g, esc(desc))
    .replace(/{{URL}}/g, esc(url))
    .replace(/{{OG}}/g, esc(abs(ogImg)))
    .replace(/{{OGALT}}/g, esc(p.titulo + ' · ' + I.L(p.subtitulo)))
    .replace(/{{ID}}/g, esc(p.id))
    .replace('{{LD}}', JSON.stringify(ld).replace(/</g, '\\u003c'))
    .replace('{{LDCRUMBS}}', JSON.stringify(crumbs).replace(/</g, '\\u003c'))
    .replace('{{CONTENT}}', I.renderProyecto(p));
  write('proyectos/' + p.id + '/index.html', html);
});

/* ---------- 4 · sitemap y robots ---------- */
console.log('Sitemap y robots');
const today = new Date().toLocaleDateString('sv-SE'); /* AAAA-MM-DD, hora local */
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Generado por herramientas/generar.js · no editar a mano -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [{ ruta: '', fecha: today }].concat(legales.map((g) => ({ ruta: g.ruta + '/', fecha: g.fecha }))).map((u) => '  <url>\n    <loc>' + DOM + u.ruta + '</loc>\n    <lastmod>' + u.fecha + '</lastmod>\n  </url>').join('\n') + '\n</urlset>\n');
/* Los documentos internos del repositorio quedan fuera de los buscadores */
write('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /*.md$\nDisallow: /herramientas/\nDisallow: /supabase/\n\n# Generado por herramientas/generar.js\nSitemap: ' + DOM + 'sitemap.xml\n');
console.log('Listo.');
