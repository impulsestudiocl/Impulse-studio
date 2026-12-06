#!/usr/bin/env node
/* =====================================================================
   IMÁGENES PARA COMPARTIR (opcional) · node herramientas/og.js
   Crea assets/img/og/<id>.jpg (1200×630) para cada proyecto, usando
   Playwright y Chromium. Requiere: npm i -D playwright  (o tenerlo global).
   Después ejecuta node herramientas/generar.js para enlazarlas.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const sb = { window: {}, console }; sb.window.IMPULSE = {}; sb.IMPULSE = sb.window.IMPULSE; sb.global = sb;
vm.createContext(sb);
['config/sitio.js', 'config/servicios.js', 'config/proyectos.js', 'assets/js/vistas.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb));
const I = sb.IMPULSE; I.lang = 'es';
const L = (v) => (v && typeof v === 'object') ? v.es : (v || '');
const url = (p) => 'file://' + path.join(ROOT, p);

(async () => {
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(ROOT, 'assets/img/og'), { recursive: true });
  for (const p of I.proyectos) {
    const m = p.media || {};
    const visual = (m.tipo === 'video' || m.tipo === 'imagen')
      ? `<div class="ph"><img src="${url(m.tipo === 'video' ? m.poster : m.imagen)}"></div>`
      : I.mockHTML(m.maqueta).replace('class="mock', 'class="mock big');
    const html = `<!doctype html><html><head><base href="${url('')}/"><link rel="stylesheet" href="${url('assets/css/styles.css')}">
<style>
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0b0d0a;color:#efede5;font-family:Inter,sans-serif}
body::after{display:none}
.og{position:relative;display:grid;grid-template-columns:1fr 470px;height:630px}
.l{padding:64px 0 56px 72px;display:flex;flex-direction:column;justify-content:space-between}
.l img{width:250px}
.k{color:#3fcf47;font-size:15px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}
h1{font-family:Anton,sans-serif;font-weight:400;text-transform:uppercase;font-size:104px;line-height:.86;margin:14px 0 18px}
p{font-size:24px;color:#a9ad9f;margin:0;max-width:560px}
.r{position:relative;background:${p.color || '#171a15'};display:grid;place-items:center;overflow:hidden}
.ph{width:250px;aspect-ratio:9/16;border-radius:18px;overflow:hidden;transform:rotate(3deg);box-shadow:0 40px 70px -20px rgba(0,0,0,.8)}
.ph img{width:100%;height:100%;object-fit:cover}
.mock.big{width:66%!important;transform:rotate(-4deg)}
.mock.big strong{font-size:56px!important}
.mock.big span,.mock.big small{font-size:11px!important}
.bar{position:absolute;left:0;bottom:0;width:100%;height:8px;background:#3fcf47}
</style></head><body><div class="og"><div class="l"><img src="${url('assets/img/marca/logo-oscuro-web.png')}">
<div><div class="k">${p.conceptual ? 'Proyecto conceptual' : 'Caso de estudio'}</div><h1>${p.titulo}</h1><p>${L(p.subtitulo)}</p></div></div>
<div class="r">${visual}</div><div class="bar"></div></div></body></html>`;
    const tmp = path.join(ROOT, '.og-temp.html');
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    fs.unlinkSync(tmp);
    await page.waitForTimeout(250);
    const out = path.join(ROOT, 'assets/img/og', p.id + '.jpg');
    await page.screenshot({ path: out, type: 'jpeg', quality: 82 });
    console.log('  ✓', path.relative(ROOT, out));
  }
  await b.close();
})();
