/* Copia planes y extras de config/precios.js al cobro de Webpay.
   Ejecutar después de cambiar precios y volver a desplegar la función «webpay» en Supabase. */
const fs = require('node:fs'), path = require('node:path');
global.window = global;
require('../config/precios.js');
const { planes, extras } = IMPULSE.precios;
const rows = [
  ...planes.map(p => ({ id: p.id, name: p.nombre.es, price: p.precio, max: 1, included: p.incluyeExtras || [] })),
  ...extras.map(x => ({ id: x.id, name: x.nombre.es, price: x.precio, max: x.porUnidad ? 20 : 1, only: x.soloPlanes }))
];
const file = path.join(__dirname, '../supabase/functions/webpay/index.ts');
const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const next = src.replace(/^[\s\S]*?\n\];\n/, () => '// Generado con node herramientas/catalogo-webpay.cjs\nconst catalog = ' + JSON.stringify(rows, null, 2) + ';\n');
if (!next.includes('Deno.serve(handler)')) throw Error('No se reconoce la función de Webpay');
fs.writeFileSync(file, next);
