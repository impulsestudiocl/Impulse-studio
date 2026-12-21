#!/usr/bin/env node
/* =====================================================================
   GENERADOR · ejecútalo después de editar config/ (requiere Node.js,
   sin dependencias):   node herramientas/generar.js

   Crea o actualiza, a partir de config/sitio.js y config/proyectos.js:
   - proyectos/<id>/index.html  (una página por proyecto, con su propia
     URL, título, descripción, imagen para compartir y datos estructurados)
   - el bloque «SEO» de index.html (canónica e imágenes absolutas)
   - sitemap.xml y robots.txt
   No modifica nada más. Las imágenes para compartir de cada proyecto
   (assets/img/og/<id>.jpg) se crean con herramientas/og.js (opcional).
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); console.log('  ✓', f); };

/* ---------- cargar configuración en un contexto aislado ---------- */
const sandbox = { window: {}, console };
sandbox.window.IMPULSE = {};
sandbox.IMPULSE = sandbox.window.IMPULSE;
sandbox.global = sandbox;
vm.createContext(sandbox);
['config/sitio.js', 'config/textos.js', 'config/servicios.js', 'config/proyectos.js', 'config/videos.js', 'config/precios.js', 'config/contenido.js', 'config/galeria.js'].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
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
/* Planes y preguntas dentro del HTML: se leen sin JavaScript y coinciden siempre con config/ */
const P = I.precios, peso = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const planes = '\n        <div class="px-static">' + P.planes.map((p) => '\n          <section><h3>' + esc(p.nombre.es) + '</h3><p>' + esc(p.para.es) + '</p><p><strong>' + peso(p.precio) + '</strong> pago único</p><ul>' +
  p.incluye.map((d) => '<li>' + esc(d.es) + '</li>').join('') + '</ul></section>').join('') +
  '\n          <section><h3>' + esc(P.especial.nombre.es) + '</h3><p>' + esc(P.especial.texto.es) + '</p><p>Desde <strong>' + peso(P.especial.precio) + '</strong></p></section>' +
  '\n          <section><h3>Si ya tienes una web</h3><ul>' + P.extras.filter((e) => e.webActual).map((e) => '<li>' + esc(e.nombre.es) + ': ' + (e.desde ? 'desde ' : '') + peso(e.precio) + '</li>').join('') + '</ul></section>\n        </div>\n        ';
const put = (k, v) => { const re = new RegExp('<!-- ' + k + ':inicio -->[\\s\\S]*?<!-- ' + k + ':fin -->'); if (!re.test(index)) throw new Error('Falta la marca ' + k); index = index.replace(re, () => '<!-- ' + k + ':inicio -->' + v + '<!-- ' + k + ':fin -->'); };
put('PLANES', planes);
put('FAQ', I.faq.filter((f) => f.activo).map((f) => '\n<h3>' + esc(f.pregunta.es) + '</h3><p>' + esc(f.respuesta.es) + '</p>').join('') + '\n');
/* Galería de proyectos y vitrina de la portada (config/galeria.js) */
const gal = require('./galeria-html.js')(I.galeria, read);
put('GALERIA', gal.galeria);
put('VTSLIDES', gal.slides);
put('VTPHONES', gal.phones);
put('VTTABS', gal.tabs);
put('VTABRIR', gal.abrir);
put('COMPARADOR', '\n' + read('herramientas/comparador.html').replace(/^<!--[^\n]*\n/, '').replace(/^/gm, '        ').trimEnd() + '\n        ');

/* Ofertas con precio para Google */
const ofertas = P.planes.map((p) => '      { "@type": "Offer", "price": "' + p.precio + '", "priceCurrency": "CLP", "url": "' + DOM + '#precios", "itemOffered": { "@type": "Service", "name": "Plan ' + p.nombre.es + '", "description": ' + JSON.stringify(p.para.es) + ' } }')
  .concat('      { "@type": "Offer", "priceSpecification": { "@type": "PriceSpecification", "minPrice": "' + P.especial.precio + '", "priceCurrency": "CLP" }, "url": "' + DOM + 'experiencia-360/", "itemOffered": { "@type": "Service", "name": "' + P.especial.nombre.es + '" } }');
index = index.replace(/("itemListElement": \[\n)[\s\S]*?(\n    \]\n  \}\n\})/, (m, a, b) => a + ofertas.join(',\n') + b);

/* Estilos unidos en un archivo: menos esperas antes de mostrar la portada */
const hojas = ['styles', 'interfaz', 'natural', 'pulido', 'rework', 'navidad', 'movil-herramientas', 'movil-mejoras'];
const unido = hojas.map((h) => read('assets/css/' + h + '.css').replace(/\r/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n').trim()).join('\n');
write('assets/css/sitio.css', '/* Generado por herramientas/generar.js. Editar los originales en assets/css/ */\n' + unido + '\n');

/* Versión de cada archivo según su contenido: si cambia, el navegador lo vuelve a bajar */
const huella = (rel) => require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 8);
const versionar = (html, base) => html.replace(/((?:src|href|content)="(?:https:\/\/impulsestudio\.cl\/)?)((?:\.\.\/)?(?:assets|config)\/[^"?]+\.(?:css|js|webp|png|jpg))(\?v=[^"]*)?"/g, (m, a, u) => {
  const rel = /^https:/.test(a.split('"')[1] || '') ? u : path.posix.join(base, u);
  if (rel.includes('img/giro/')) return a + u + '"'; /* giro.js las pide por nombre: deben coincidir */
  return fs.existsSync(path.join(ROOT, rel)) ? a + u + '?v=' + huella(rel) + '"' : m;
});
index = versionar(index, '');
write('experiencia-360/index.html', versionar(read('experiencia-360/index.html'), 'experiencia-360'));
write('index.html', index);

/* ---------- 2 · páginas de proyectos ---------- */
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

/* ---------- 3 · sitemap y robots ---------- */
console.log('Sitemap y robots');
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Generado por herramientas/generar.js · no editar a mano -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ['', 'experiencia-360/'].map((u, i) => '  <url>\n    <loc>' + DOM + u + '</loc>\n    <lastmod>' + today + '</lastmod>\n    <priority>' + (i ? '0.7' : '1.0') + '</priority>\n  </url>').join('\n') + '\n</urlset>\n');
write('robots.txt', 'User-agent: *\nAllow: /\n\n# Generado por herramientas/generar.js\nSitemap: ' + DOM + 'sitemap.xml\n');
console.log('Listo.');
