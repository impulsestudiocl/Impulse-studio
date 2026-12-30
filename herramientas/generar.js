#!/usr/bin/env node
/* =====================================================================
   GENERADOR · ejecútalo después de editar config/, assets/css o
   index.html (requiere Node.js, sin dependencias):
       node herramientas/generar.js

   Crea o actualiza:
   - index.html: lo que está entre las marcas <!-- X:inicio --> y
     <!-- X:fin --> (datos para Google, encabezado, planes, preguntas,
     fundadores, reels y pie). Lo demás se edita a mano.
   - proyectos/solucar-mas/, cotizacion/, condiciones/ y privacidad/
   - assets/css/sitio.css (portada) e interior.css (las otras páginas)
   - sitemap.xml y robots.txt
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r+\n?/g, '\n');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); console.log('  ✓', f); };

/* ---------- configuración, en un contexto aislado ---------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const caja = { window: {} };
const I = caja.window.IMPULSE = caja.IMPULSE = { lang: 'es', util: { esc } };
vm.createContext(caja);
['config/sitio.js', 'config/textos.js', 'config/precios.js', 'config/contenido.js', 'config/proyectos.js', 'config/reels.js', 'config/legales.js', 'assets/js/plan.js'].forEach((f) => vm.runInContext(read(f), caja, { filename: f }));
I.L = (v) => (v && typeof v === 'object' ? v[I.lang] ?? v.es : v ?? '');

const S = I.sitio, DOM = S.dominio;
if (!/^https:\/\/.+\/$/.test(DOM)) { console.error('✗ Define el dominio en config/sitio.js, con https:// y barra final'); process.exit(1); }
const partes = require('./partes-html.js')(I, esc);
const inicio = require('./inicio-html.js')(I, esc, partes);

/* ---------- estilos ---------- */
const huella = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
/* ?v= según el contenido del archivo: si cambia, el navegador lo vuelve a pedir */
const versionar = (html, base) => html.replace(/((?:src|href)=")([^":?]*(?:assets|config)\/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"/g, (m, a, u) => a + u + '?v=' + huella(path.posix.join(base, u)) + '"');
/* Une las hojas y deja solo las reglas que esas páginas usan */
const estilos = (salida, hojas, html, scripts) => {
  const css = hojas.map((h) => read('assets/css/' + h + '.css').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');
  write('assets/css/' + salida, '/* Generado por herramientas/generar.js. Editar ' + hojas.map((h) => h + '.css').join(' y ') + ' */\n' + require('./css.js')(css, html.concat(scripts.map(read))) + '\n');
};
const scriptsDe = (html) => [...html.matchAll(/<script src="(?:\.\.\/)*([^"?]+)/g)].map((m) => m[1]);

/* ---------- portada ---------- */
console.log('Portada');
let index = read('index.html');
const poner = (marca, html) => {
  const re = new RegExp('<!-- ' + marca + ':inicio -->[\\s\\S]*?<!-- ' + marca + ':fin -->');
  if (!re.test(index)) throw new Error('Falta la marca ' + marca + ' en index.html');
  index = index.replace(re, () => '<!-- ' + marca + ':inicio -->' + html + '<!-- ' + marca + ':fin -->');
};
const minimo = Math.min(...I.precios.planes.map((p) => p.precio));
const meta = (l) => { const m = I.textos.meta[l]; I.lang = l; const d = m.descripcion.replace('{desde}', I.dinero(minimo)); I.lang = 'es'; return { titulo: m.titulo, descripcion: d }; };
const es = meta('es'), en = meta('en');
poner('META', partes.meta({ titulo: es.titulo, descripcion: es.descripcion, url: DOM, datos: inicio.datos(es.descripcion) }) + inicio.precarga);
poner('ENCABEZADO', partes.encabezado(''));
['VITRINA', 'CASO', 'PLANES', 'FUNDADORES', 'REDES', 'REELS', 'FAQ'].forEach((m) => poner(m, inicio[m]()));
poner('PIE', partes.pie(''));
index = index.replace(/<body[^>]*>/, () => '<body data-page="inicio" data-en-titulo="' + esc(en.titulo) + '" data-en-descripcion="' + esc(en.descripcion) + '">')
  .replace(/(<span data-monto="desde">)[^<]*/g, (m, a) => a + I.dinero(minimo))
  .replace(/(<span data-monto="mitad">)[^<]*/g, (m, a) => a + I.dinero(I.anticipo(minimo)));
estilos('sitio.css', ['base', 'inicio'], [index], scriptsDe(index).concat('assets/js/navidad.js', 'assets/js/analitica.js'));
write('index.html', versionar(index, ''));

/* ---------- caso, cotización y páginas legales ---------- */
console.log('Páginas interiores');
const interiores = [require('./caso-html.js')(I, esc, partes), require('./cotizacion-html.js')(I, esc, partes)];
estilos('interior.css', ['base', 'paginas'], interiores.map((p) => p.html), [...new Set(interiores.flatMap((p) => scriptsDe(p.html)))].concat('assets/js/navidad.js', 'assets/js/analitica.js'));
const legales = require('./legales-html.js')(I, { esc, DOM, OG: partes.OG, plantilla: read('herramientas/plantilla-legal.html') });
const paginas = interiores.concat(legales);
paginas.forEach((p) => write(p.ruta + '/index.html', versionar(p.html, p.ruta)));

/* ---------- sitemap y robots ---------- */
console.log('Buscadores');
const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Santiago' });
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Generado por herramientas/generar.js -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [{ ruta: '', fecha: hoy }].concat(paginas.filter((p) => p.fecha).map((p) => ({ ruta: p.ruta + '/', fecha: p.fecha })))
    .map((u) => '  <url><loc>' + DOM + u.ruta + '</loc><lastmod>' + u.fecha + '</lastmod></url>').join('\n') + '\n</urlset>\n');
/* Los documentos internos del repositorio quedan fuera de los buscadores.
   /cotizacion/ no va aquí: lleva noindex, y para leerlo el buscador tiene que poder entrar. */
write('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /*.md$\nDisallow: /herramientas/\nDisallow: /supabase/\n\nSitemap: ' + DOM + 'sitemap.xml\n');
console.log('Listo.');
