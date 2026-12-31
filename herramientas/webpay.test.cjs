/* =====================================================================
   PRUEBAS · de la cotización al comprobante de pago
     node --test herramientas/webpay.test.cjs      (Node 22.13 o superior)
   No usan red, ni la base real, ni credenciales de producción.
   ===================================================================== */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const mundo = require('./webpay-simulado.cjs');

const NEGOCIO = { modo: 'nueva', plan: 'negocio', extras: { logo: 1, pagina: 2 }, mantencion: 'basica', porCotizar: false, total: 209990, mensual: 15000 };
const PRODUCCION = { WEBPAY_MODE: 'live', WEBPAY_LIVE_CODE: '597012345678', WEBPAY_LIVE_KEY: 'llave-de-prueba' };
const CODIGO = 'a1b2c3d4e5f60718293a4b5c6d7e8f90';
const huella = (t) => createHash('sha256').update(t).digest('hex');
/* Deja aprobada la compra de $50 del comercio, como si ya se hubiera hecho */
const validar = (m) => m.tablas.impulse_webpay.push({ buy_order: 'IV1', session_id: 'x', token_hash: 'x', amount: 50, live: true, state: 'paid', cart: { kind: 'validation', merchant: huella(m.entorno.WEBPAY_LIVE_CODE) } });
/* Cotiza, paga y vuelve. Devuelve el mundo, la cotización y la orden. */
async function comprar(m, como) {
  const { cotizacion } = await m.solicitar(NEGOCIO);
  const orden = await m.webpay({ action: 'pagar', id: cotizacion.id });
  m.transbank.pagar(orden.token, como);
  return { cotizacion, orden, destino: await m.volver({ token_ws: orden.token }) };
}

test('el servidor calcula la cotización, le da un número y la manda por correo', async () => {
  const m = mundo(), r = await m.solicitar(NEGOCIO);
  assert.equal(r.ok, true); assert.equal(r.confirmacion, true);
  assert.match(r.cotizacion.folio, /^IS-[2-9A-HJ-NP-Z]{5}$/); assert.equal(r.cotizacion.pagable, true);
  const [fila] = m.tablas.impulse_solicitudes, c = fila.cotizacion;
  assert.equal(c.total, 209990);
  assert.deepEqual(c.lineas.map((l) => [l.es, l.monto]), [['Impulse Negocio', 179990], ['Página adicional × 2', 30000], ['Diseño de logotipo básico', 0]]);
  const [equipo, cliente] = m.correos;
  assert.equal(cliente.to, 'camila@ejemplo.cl');
  for (const dato of [fila.folio, 'Total: $209.990', 'Para comenzar: $104.995', 'Al aprobar el resultado, por transferencia: $104.995', 'Diseño de logotipo básico: Gratis', 'video con tu opinión real', 'Mantención Básica, aparte del total: $15.000 al mes', 'https://impulsestudio.cl/cotizacion/#' + fila.id]) assert.ok(cliente.text.includes(dato), dato);
  assert.ok(equipo.subject.includes(fila.folio)); assert.ok(equipo.text.includes('Quiero una web.'));
  assert.ok(!cliente.text.includes('Quiero una web.') && !cliente.text.includes('Camila'), 'el correo a la persona no repite lo que se escribió en el formulario');
});

test('en inglés, el correo y el enlace van en inglés', async () => {
  const m = mundo(), r = await m.solicitar(NEGOCIO, { idioma: 'en' }), { text, subject } = m.correos[1];
  assert.equal(subject, `Your quote ${r.cotizacion.folio} · Impulse Studio`);
  for (const dato of ['Total: CLP 209,990', 'To start: CLP 104,995', 'Basic logo design: Free', '/cotizacion/?lang=en#' + r.cotizacion.id]) assert.ok(text.includes(dato), dato);
});

test('sin número si la cotización no calza con la lista de precios', async () => {
  const casos = {
    'otro total': { total: 1000 }, 'otra mantención': { mensual: 1 }, 'plan inventado': { plan: 'gratis' }, 'extra inventado': { extras: { oro: 1 } },
    'cantidad negativa': { extras: { pagina: -1 }, total: 164990 }, 'cantidad con decimales': { extras: { pagina: 0.5 }, total: 187490 }, 'dos veces algo que no se repite': { extras: { logo: 2 }, total: 179990 },
    'algo que el plan ya trae': { extras: { webpay: 1 }, total: 229990 }, 'pedidos sin carrito': { extras: { pedidos: 1 }, total: 259990 }, 'servicio de otro recorrido': { extras: { auditoria: 1 }, total: 194990 }
  };
  for (const [nombre, cambio] of Object.entries(casos)) {
    const m = mundo(), r = await m.solicitar({ ...NEGOCIO, ...cambio });
    assert.equal(r.ok, true, nombre); assert.equal(r.cotizacion, null, nombre);
    assert.equal(m.tablas.impulse_solicitudes[0].cotizacion, null, nombre);
    assert.ok(m.correos[0].text.includes('Ojo:'), nombre);
  }
});

test('un requisito se cumple con el plan, con el extra o con su versión mejorada', async () => {
  const casos = [
    [{ plan: 'landing', extras: { catalogo: 1, webpay: 1, carrito: 1 } }, 229990, true],
    [{ plan: 'negocio', extras: { carrito: 1, pedidos: 1 } }, 309990, true],
    [{ plan: 'landing', extras: { catalogo: 1, webpayMedida: 1, carrito: 1 } }, 279990, false], // «desde»
    [{ plan: 'negocio', extras: { webpayMedida: 1 } }, 229990, false] // el plan trae el básico: se cobra la diferencia
  ];
  for (const [cambio, total, pagable] of casos) {
    const r = await mundo().solicitar({ ...NEGOCIO, mantencion: '', mensual: 0, ...cambio, total });
    assert.equal(r.cotizacion?.pagable, pagable, JSON.stringify(cambio));
  }
});

test('cada plan se paga en dos mitades y el logo cuesta solo en Landing', async () => {
  const casos = [['landing', {}, 99990, 49995], ['negocio', {}, 179990, 89995], ['tienda', {}, 299990, 149995], ['landing', { logo: 1 }, 109990, 54995], ['tienda', { logo: 1 }, 299990, 149995]];
  for (const [plan, extras, total, mitad] of casos) {
    const m = mundo(), r = await m.solicitar({ ...NEGOCIO, plan, extras, mantencion: '', mensual: 0, total });
    const ver = await m.webpay({ action: 'cotizacion', id: r.cotizacion.id });
    assert.deepEqual([ver.total, ver.anticipo, ver.saldo], [total, mitad, mitad], plan);
    assert.equal((await m.webpay({ action: 'pagar', id: r.cotizacion.id })).monto, mitad, plan);
  }
  const m = mundo(), r = await m.solicitar({ ...NEGOCIO, plan: 'tienda', extras: { inventario: 1 }, total: 349990 });
  assert.equal(r.cotizacion, null, 'Prime ya trae el control de stock');
});

test('una cotización pagada entera antes del 50/50 no muestra un saldo', async () => {
  const m = mundo(), { cotizacion } = await comprar(m);
  const [fila] = m.tablas.impulse_webpay; fila.amount = 209990; fila.cart = { kind: 'total', merchant: fila.cart.merchant, total: 209990 };
  const ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
  assert.deepEqual([ver.pago.estado, ver.pago.monto, ver.pago.saldo, ver.anticipo, ver.saldo, ver.pagar], ['paid', 209990, null, null, null, false]);
});

test('las consultas sin cotización se reciben igual', async () => {
  const m = mundo(), r = await m.solicitar(undefined);
  assert.equal(r.ok, true); assert.equal(r.cotizacion, null);
  assert.ok(!m.correos[0].text.includes('Ojo:')); assert.equal(m.correos[1].subject, 'Recibimos tu solicitud · Impulse Studio');
});

test('la misma solicitud dos veces devuelve la misma cotización y no repite correos', async () => {
  const m = mundo(), a = await m.solicitar(NEGOCIO), b = await m.solicitar(NEGOCIO);
  assert.deepEqual(b.cotizacion, a.cotizacion); assert.equal(m.correos.length, 2);
});

test('un trabajo sobre una web que ya existe tiene número, pero no se paga en línea', async () => {
  const m = mundo(), r = await m.solicitar({ modo: 'actual', plan: '', extras: { auditoria: 1 }, mantencion: '', porCotizar: true, total: 15000, mensual: 0 });
  assert.equal(r.cotizacion.pagable, false);
  assert.ok(m.correos[1].text.includes('Mejoras o funciones nuevas: por cotizar\nSubtotal: $15.000'));
  assert.equal((await m.webpay({ action: 'pagar', id: r.cotizacion.id })).error, 'por_confirmar');
  const ver = await m.webpay({ action: 'cotizacion', id: r.cotizacion.id });
  assert.equal(ver.pagar, false); assert.equal(ver.anticipo, null);
});

test('Webpay cobra la primera mitad guardada, no lo que diga el navegador', async () => {
  const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO);
  const orden = await m.webpay({ action: 'pagar', id: cotizacion.id, amount: 1, total: 2 });
  assert.equal(orden.monto, 104995); assert.equal(orden.live, false);
  const pedido = m.transbank.pedidos[0];
  assert.equal(pedido.cuerpo.amount, 104995); assert.equal(pedido.host, 'https://webpay3gint.transbank.cl');
  assert.match(pedido.cuerpo.buy_order, new RegExp('^' + cotizacion.folio + '-[0-9a-f]{12}$')); assert.ok(pedido.cuerpo.buy_order.length <= 26);
  const [fila] = m.tablas.impulse_webpay;
  assert.equal(fila.solicitud_id, cotizacion.id); assert.ok(!JSON.stringify(fila).includes(orden.token), 'el token no se guarda');
});

test('un pago aprobado queda unido a la cotización y manda los dos comprobantes', async () => {
  const m = mundo(), { cotizacion, orden, destino } = await comprar(m, { tipo: 'SI', cuotas: 3 });
  assert.equal(destino, 'https://impulsestudio.cl/cotizacion/?webpay=test#' + cotizacion.id);
  const ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
  assert.equal(ver.pagar, false);
  assert.deepEqual({ ...ver.pago, fecha: undefined }, { estado: 'paid', monto: 104995, saldo: 104995, orden: orden.orden, live: false, autorizacion: '1213', fecha: undefined, tipo: 'SI', cuotas: 3, tarjeta: '6623', validacion: false });
  assert.ok(!JSON.stringify(ver).includes('camila') && !JSON.stringify(m.tablas.impulse_webpay).includes(orden.token), 'ni datos personales ni token');
  const [equipo, cliente] = m.correos.slice(2);
  assert.equal(m.correos.length, 4); assert.equal(cliente.to, 'camila@ejemplo.cl');
  for (const c of [equipo, cliente]) for (const dato of ['[Prueba]', 'Monto pagado: $104.995', 'Queda por pagar al aprobar, por transferencia: $104.995', 'primera mitad', orden.orden, '1213', 'terminada en 6623', 'cuotas sin interés', 'Cuotas: 3', 'no se hizo ningún cobro']) assert.ok((c.subject + c.text).includes(dato), dato);
  // Volver a cargar la dirección de retorno no repite nada
  assert.equal(await m.volver({ token_ws: orden.token }), destino); assert.equal(m.correos.length, 4);
  assert.equal((await m.webpay({ action: 'pagar', id: cotizacion.id })).error, 'pagada');
});

test('rechazo, anulación, tiempo agotado y error del formulario no cobran y dejan reintentar', async () => {
  const rechazo = mundo(), r = await comprar(rechazo, { rechazada: true });
  let ver = await rechazo.webpay({ action: 'cotizacion', id: r.cotizacion.id });
  assert.equal(ver.pago.estado, 'failed'); assert.equal(ver.pagar, true); assert.equal(rechazo.correos.length, 2);

  const vueltas = {
    anula: (o, f) => ({ TBK_TOKEN: o.token, TBK_ORDEN_COMPRA: o.orden, TBK_ID_SESION: f.session_id }),
    tiempo: (o, f) => ({ TBK_ORDEN_COMPRA: o.orden, TBK_ID_SESION: f.session_id }),
    formulario: (o, f) => ({ token_ws: o.token, TBK_TOKEN: o.token, TBK_ORDEN_COMPRA: o.orden, TBK_ID_SESION: f.session_id })
  };
  for (const [nombre, datos] of Object.entries(vueltas)) {
    const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO), orden = await m.webpay({ action: 'pagar', id: cotizacion.id });
    assert.ok((await m.volver(datos(orden, m.tablas.impulse_webpay[0]))).endsWith('#' + cotizacion.id), nombre);
    ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
    assert.equal(ver.pago.estado, 'cancelled', nombre); assert.equal(ver.pagar, true, nombre);
    assert.ok(!m.transbank.pedidos.some((p) => p.metodo === 'PUT'), nombre + ': no se confirma');
  }
});

test('con dos pestañas abiertas, solo se confirma un pago', async () => {
  const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO);
  const [a, b] = [await m.webpay({ action: 'pagar', id: cotizacion.id }), await m.webpay({ action: 'pagar', id: cotizacion.id })];
  m.transbank.pagar(a.token); m.transbank.pagar(b.token);
  await m.volver({ token_ws: a.token }); await m.volver({ token_ws: b.token });
  assert.equal(m.transbank.pedidos.filter((p) => p.metodo === 'PUT').length, 1);
  assert.equal(m.transbank.porToken.get(b.token).status, 'INITIALIZED');
  assert.deepEqual(m.tablas.impulse_webpay.map((o) => o.state), ['paid', 'cancelled']);
});

test('si se corta la conexión al confirmar, se resuelve al volver a mirar la cotización', async () => {
  const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO), orden = await m.webpay({ action: 'pagar', id: cotizacion.id });
  m.transbank.pagar(orden.token); m.transbank.caido = true;
  assert.ok((await m.volver({ token_ws: orden.token })).endsWith('#' + cotizacion.id));
  let ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
  assert.equal(ver.pago.estado, 'processing'); assert.equal(ver.pagar, false); assert.ok(!JSON.stringify(ver).includes(orden.token));
  assert.equal((await m.webpay({ action: 'pagar', id: cotizacion.id })).error, 'pagada', 'no se paga dos veces mientras se confirma');
  m.transbank.caido = false;
  ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
  assert.equal(ver.pago.estado, 'paid'); assert.equal(m.correos.length, 4); assert.equal(m.tablas.impulse_webpay[0].cart.token, undefined);
});

test('si falla el correo del comprobante, el pago queda igual', async () => {
  const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO), orden = await m.webpay({ action: 'pagar', id: cotizacion.id });
  m.funciones.enviar = async () => { throw Error('sin correo'); };
  m.transbank.pagar(orden.token); await m.volver({ token_ws: orden.token });
  assert.equal((await m.webpay({ action: 'cotizacion', id: cotizacion.id })).pago.estado, 'paid');
});

test('las ventas reales se abren solo en «live» y con la compra de $50 aprobada', async () => {
  const sinValidar = mundo(PRODUCCION), { cotizacion } = await sinValidar.solicitar(NEGOCIO);
  assert.equal((await sinValidar.webpay({ action: 'availability' })).sales, false);
  assert.equal((await sinValidar.webpay({ action: 'cotizacion', id: cotizacion.id })).pagar, false);
  assert.equal((await sinValidar.webpay({ action: 'pagar', id: cotizacion.id })).error, 'cerrado');
  assert.ok(sinValidar.transbank.pedidos.length === 0);

  const m = mundo(PRODUCCION); validar(m);
  assert.deepEqual(await m.webpay({ action: 'availability' }), { estado: 200, mitad: true, sales: true, validation: false });
  const { cotizacion: c, destino } = await comprar(m);
  assert.equal(destino, 'https://impulsestudio.cl/cotizacion/#' + c.id);
  assert.equal(m.transbank.pedidos[0].host, 'https://webpay3g.transbank.cl'); assert.equal(m.transbank.pedidos[0].comercio, '597012345678');
  assert.ok(m.correos[1].text.includes('ahí también puedes pagar la primera mitad con Webpay')); assert.ok(!m.correos.some((x) => (x.subject + x.text).includes('rueba')));

  // Otro código de comercio no hereda la validación
  m.entorno.WEBPAY_LIVE_CODE = '597087654321';
  assert.equal((await m.webpay({ action: 'availability' })).sales, false);
});

test('«pausa» y «off» cierran las ventas, y las cotizaciones se siguen viendo', async () => {
  const m = mundo(PRODUCCION); validar(m);
  const { cotizacion } = await m.solicitar(NEGOCIO), orden = await m.webpay({ action: 'pagar', id: cotizacion.id });
  m.entorno.WEBPAY_MODE = 'pausa';
  assert.equal((await m.webpay({ action: 'pagar', id: cotizacion.id })).error, 'cerrado');
  m.transbank.pagar(orden.token); await m.volver({ token_ws: orden.token });
  m.entorno.WEBPAY_MODE = 'off';
  assert.deepEqual(await m.webpay({ action: 'availability' }), { estado: 200, mitad: true, sales: false, validation: false });
  const ver = await m.webpay({ action: 'cotizacion', id: cotizacion.id });
  assert.equal(ver.folio, cotizacion.folio); assert.equal(ver.pago.estado, 'paid', 'quien ya estaba pagando pudo terminar');
  assert.equal(await m.volver({ token_ws: orden.token }), 'https://impulsestudio.cl/cotizacion/#webpay=unknown');
});

test('la compra de $50 pide el código del equipo, usa un monto fijo y se hace una vez', async () => {
  const m = mundo({ ...PRODUCCION, WEBPAY_MODE: 'validacion', WEBPAY_VALIDATION_PASS: CODIGO });
  assert.deepEqual(await m.webpay({ action: 'availability' }), { estado: 200, mitad: true, sales: false, validation: true });
  assert.equal((await m.webpay({ action: 'validate50', pass: 'otro', confirm: 50 })).error, 'codigo');
  assert.equal((await m.webpay({ action: 'validate50', pass: CODIGO, confirm: 1 })).error, 'formato');
  const orden = await m.webpay({ action: 'validate50', pass: CODIGO, confirm: 50 });
  assert.equal(orden.monto, 50);
  assert.equal((await m.webpay({ action: 'validate50', pass: CODIGO, confirm: 50 })).error, 'usado');
  m.transbank.pagar(orden.token);
  const sesion = m.tablas.impulse_webpay[0].session_id;
  assert.equal(await m.volver({ token_ws: orden.token }), 'https://impulsestudio.cl/cotizacion/#webpay=' + sesion);
  const r = await m.webpay({ action: 'status', id: sesion });
  assert.equal(r.estado, 'paid'); assert.equal(r.validacion, true); assert.equal(m.correos.length, 0);
  m.entorno.WEBPAY_MODE = 'live';
  assert.equal((await m.webpay({ action: 'availability' })).sales, true);
});

test('origen, formato, límites y llamada interna', async () => {
  const m = mundo(), { cotizacion } = await m.solicitar(NEGOCIO);
  assert.equal((await m.webpay({ action: 'cotizacion', id: cotizacion.id }, { origin: 'https://otro.cl' })).estado, 403);
  assert.equal((await m.webpay({ action: 'cotizacion', id: "1' or 1=1" })).error, 'formato');
  assert.equal((await m.webpay({ action: 'cotizacion', id: '00000000-0000-4000-8000-000000000000' })).error, 'no_existe');
  assert.equal((await m.webpay({ action: 'nada' })).error, 'formato');
  assert.equal(await m.volver({ token_ws: 'x' }), 'https://impulsestudio.cl/cotizacion/#webpay=unknown');
  for (let i = 0; i < 10; i++) assert.ok((await m.webpay({ action: 'pagar', id: cotizacion.id })).token);
  assert.equal((await m.webpay({ action: 'pagar', id: cotizacion.id })).error, 'limite');
  // Solo «webpay», con la clave de servicio, puede pedir el envío de un comprobante
  const interna = (clave) => m.funciones.enviar(new Request('https://x/', { method: 'POST', body: '{"pago":"no-existe"}', headers: { authorization: 'Bearer ' + clave } }));
  assert.equal((await interna('otra')).status, 403); assert.equal((await interna(m.CLAVE)).status, 502);
  assert.equal((await m.solicitar(NEGOCIO, { sitio_web: 'x' })).error, 'robot'); assert.equal((await m.solicitar(NEGOCIO, { consentimiento: false })).error, 'validacion');
});
