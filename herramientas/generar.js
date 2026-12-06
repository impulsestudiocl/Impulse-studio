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
['config/sitio.js', 'config/textos.js', 'config/servicios.js', 'config/proyectos.js', 'config/videos.js'].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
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
  '<meta property="og:image" content="' + abs('assets/img/og-impulse-studio.jpg') + '">\n' +
  '<meta name="twitter:image" content="' + abs('assets/img/og-impulse-studio.jpg') + '">\n' +
  '<!-- SEO:fin -->';
index = index.replace(/<!-- SEO:inicio[\s\S]*?<!-- SEO:fin -->/, seo);
index = index.replace(/("url": ")[^"]*(")/, '$1' + DOM + '$2')
  .replace(/("image": ")[^"]*(")/, '$1' + abs('assets/img/og-impulse-studio.jpg') + '$2')
  .replace(/("logo": ")[^"]*(")/, '$1' + abs('assets/img/marca/logo-claro-web.png') + '$2');
if (S.correo) index = index.replace(/("email": ")[^"]*(")/, '$1' + S.correo + '$2');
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
  const ogImg = p.og && fs.existsSync(path.join(ROOT, p.og)) ? p.og : 'assets/img/og-impulse-studio.jpg';
  const ld = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.titulo, headline: I.L(p.subtitulo), description: desc,
    url: url, image: abs(ogImg), inLanguage: 'es', genre: p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio',
    creator: { '@type': 'Organization', name: S.nombre, url: DOM, email: S.correo || undefined },
    about: (p.servicios || []).map((id) => I.L((I.servicio(id) || {}).nombre)).filter(Boolean)
  };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: S.nombre, item: DOM },
    { '@type': 'ListItem', position: 2, name: 'Proyectos', item: DOM + '#trabajo' },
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
  ['', ...ids.map((id) => 'proyectos/' + id + '/')].map((u, i) => '  <url>\n    <loc>' + DOM + u + '</loc>\n    <lastmod>' + today + '</lastmod>\n    <priority>' + (i ? '0.7' : '1.0') + '</priority>\n  </url>').join('\n') + '\n</urlset>\n');
write('robots.txt', 'User-agent: *\nAllow: /\n\n# Generado por herramientas/generar.js\nSitemap: ' + DOM + 'sitemap.xml\n');
console.log('Listo.');
