/* Copia los precios de config/precios.js a la función «enviar-solicitud» de Supabase, que calcula
   cada cotización por su cuenta. De ahí sale también el monto que cobra Webpay.
   Ejecutar después de cambiar precios o servicios, y volver a desplegar enviar-solicitud:
     node herramientas/catalogo-webpay.cjs */
const fs = require('node:fs'), path = require('node:path');
global.window = global;
require('../config/precios.js');
const { planes, extras, mantenciones, aCotizar, logoGratis } = IMPULSE.precios;
const archivo = path.join(__dirname, '../supabase/functions/enviar-solicitud/index.ts');
const antes = fs.readFileSync(archivo, 'utf8').replace(/\r\n/g, '\n'), marcas = /\/\/ CATALOGO:inicio\n[\s\S]*?\/\/ CATALOGO:fin\n/;
if (!marcas.test(antes)) throw Error('Faltan las marcas CATALOGO en enviar-solicitud/index.ts');

const item = v => ({ id: v.id, es: v.nombre.es, en: v.nombre.en, precio: v.precio });
const lista = (nombre, filas) => '  ' + nombre + ': [\n' + filas.map(f => '    ' + JSON.stringify(f) + ',\n').join('') + '  ],\n';
const despues = antes.replace(marcas, () => '// CATALOGO:inicio\nconst CATALOGO: Catalogo = {\n' +
  lista('planes', planes.map(p => ({ ...item(p), incluye: p.incluyeExtras, gratis: logoGratis.activo && logoGratis.planes.includes(p.id) ? [logoGratis.extra] : [] }))) +
  lista('extras', extras.map(x => ({ ...item(x), max: x.porUnidad ? 20 : 1, desde: !!x.desde, requiere: x.requiere || [], mejora: x.mejora || '', web: x.webActual || '' }))) +
  lista('mantenciones', mantenciones.map(item)) +
  '  aCotizar: ' + JSON.stringify(aCotizar.nombre) + ',\n  notaGratis: ' + JSON.stringify(logoGratis.nota) + ',\n};\n// CATALOGO:fin\n');
fs.writeFileSync(archivo, despues);
console.log('enviar-solicitud: ' + (despues === antes ? 'sin cambios' : 'precios actualizados. Falta desplegarla en Supabase.'));
