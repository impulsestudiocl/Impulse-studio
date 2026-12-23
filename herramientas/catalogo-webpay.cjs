/* Copia los precios de config/precios.js a las funciones de Supabase, que los usan para calcular por su cuenta:
   - webpay: cobra solo si el total calza con esta lista.
   - enviar-solicitud: escribe el total en los correos y avisa si la página mostró otro.
   Ejecutar después de cambiar precios y volver a desplegar las dos funciones en Supabase. */
const fs = require('node:fs'), path = require('node:path');
global.window = global;
require('../config/precios.js');
const { planes, extras, mantenciones } = IMPULSE.precios;
const escribir = (funcion, patron, bloque) => {
  const file = path.join(__dirname, '../supabase/functions', funcion, 'index.ts');
  const src = fs.readFileSync(file, 'utf8'), crlf = src.includes('\r\n'), texto = src.replace(/\r\n/g, '\n');
  if (!patron.test(texto)) throw Error('No se reconoce la función «' + funcion + '»');
  const next = texto.replace(patron, () => bloque);
  fs.writeFileSync(file, crlf ? next.replace(/\n/g, '\r\n') : next);
  console.log(funcion + ': ' + (next === texto ? 'sin cambios' : 'actualizada'));
};

const rows = [
  ...planes.map(p => ({ id: p.id, name: p.nombre.es, price: p.precio, max: 1, included: p.incluyeExtras || [] })),
  // Los servicios con precio por confirmar y los exclusivos de webs existentes no admiten anticipo automático.
  ...extras.filter(x => !x.desde && x.webActual !== 'solo').map(x => ({
    id: x.id, name: x.nombre.es, price: x.precio, max: x.porUnidad ? 20 : 1,
    upgrade: x.mejora, requires: x.requiere
  }))
];
escribir('webpay', /^[\s\S]*?\n\];\n/, '// Generado con node herramientas/catalogo-webpay.cjs\nconst catalog = ' + JSON.stringify(rows, null, 2) + ';\n');

const item = v => ({ id: v.id, es: v.nombre.es, en: v.nombre.en, precio: v.precio });
const lista = (nombre, filas) => '  ' + nombre + ': [\n' + filas.map(f => '    ' + JSON.stringify(f) + ',\n').join('') + '  ],\n';
escribir('enviar-solicitud', /\/\/ CATALOGO:inicio\n[\s\S]*?\/\/ CATALOGO:fin\n/,
  '// CATALOGO:inicio\nconst CATALOGO: Catalogo = {\n' +
  lista('planes', planes.map(p => ({ ...item(p), incluye: p.incluyeExtras || [] }))) +
  lista('extras', extras.map(x => ({ ...item(x), max: x.porUnidad ? 20 : 1, desde: !!x.desde, mejora: x.mejora || '', web: x.webActual || '' }))) +
  lista('mantenciones', mantenciones.map(item)) + '};\n// CATALOGO:fin\n');
