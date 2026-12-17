global.window = global;
require('../config/precios.js');
const { planes, extras } = IMPULSE.precios;
const rows = [...planes, ...extras].map(({id,nombre,precio,porUnidad,incluyeExtras}) =>
  ({id,name:nombre.es,price:precio,max:porUnidad?20:1,included:planes.some(p=>p.id===id)?incluyeExtras||[]:undefined}));
require('node:fs').writeFileSync(__dirname+'/../supabase/functions/paypal/catalog.js',
  '// Generado con node herramientas/catalogo-paypal.cjs\nexport default '+JSON.stringify(rows,null,2)+';\n');
