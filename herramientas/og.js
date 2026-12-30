#!/usr/bin/env node
/* =====================================================================
   IMAGEN PARA COMPARTIR (opcional) · node herramientas/og.js
   Crea la imagen que muestran WhatsApp, Instagram y Google al compartir
   el sitio (1200×630). Solo hace falta si cambian el titular o la captura
   de Solucar Más. Requiere Playwright y Chromium: npm i -D playwright
   El nombre del archivo está en herramientas/partes-html.js → OG. Al
   cambiar la imagen conviene cambiarle el número, porque las redes
   guardan la anterior durante semanas.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const SALIDA = 'assets/img/og-impulse-studio-3.jpg';
const url = (p) => pathToFileURL(path.join(RAIZ, p)).href;

const html = `<!doctype html><html lang="es"><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(${url('assets/fonts/anton-latin.woff2')})}
@font-face{font-family:Inter;font-weight:100 900;src:url(${url('assets/fonts/inter-latin-var.woff2')})}
*{box-sizing:border-box;margin:0}
body{position:relative;width:1200px;height:630px;overflow:hidden;background:#fff;color:#121410;font-family:Inter,sans-serif}
.logo{position:absolute;left:60px;top:54px;width:250px}
h1{position:absolute;left:58px;top:140px;font:400 116px/1 Anton,sans-serif;text-transform:uppercase;letter-spacing:-.01em}
h1 b{font-weight:400;color:#12801a}
p{position:absolute;left:60px;bottom:48px;font-size:25px;line-height:1.3;font-weight:600}
.panel{position:absolute;inset:0 0 0 610px;background:#121410}
.web{position:absolute;left:560px;top:112px;width:760px;border-radius:12px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.movil{position:absolute;left:968px;top:196px;width:188px;border:6px solid #0b0d0a;border-radius:26px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
</style><body><div class="panel"></div>
<img class="web" src="${url('assets/img/vitrina/solucar.webp')}">
<img class="movil" src="${url('assets/img/vitrina/solucar-movil.webp')}">
<img class="logo" src="${url('assets/img/marca/logo-claro.webp')}">
<h1>Ideas que<br>se hacen<br>notar<b>.</b></h1>
<p>Páginas web y tiendas online<br>para negocios de Chile</p></body></html>`;

(async () => {
  const navegador = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const temporal = path.join(RAIZ, '.og-temporal.html');
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    fs.writeFileSync(temporal, html);
    await pagina.goto(pathToFileURL(temporal).href, { waitUntil: 'load' });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: path.join(RAIZ, SALIDA), type: 'jpeg', quality: 86 });
    console.log('  ✓', SALIDA);
  } finally {
    fs.rmSync(temporal, { force: true });
    await navegador.close();
  }
})();
