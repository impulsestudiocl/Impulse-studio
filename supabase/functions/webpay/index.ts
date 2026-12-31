// =====================================================================
// IMPULSE STUDIO · Edge Function «webpay»
// Cobra con Webpay Plus la primera mitad de una cotización guardada. La segunda se paga por transferencia.
//
// La cotización la calcula y la guarda «enviar-solicitud» con su propia
// lista de precios. Aquí solo llega su identificador: el monto se lee de la
// base y nunca del navegador. Cada pago queda unido a su cotización, y una
// cotización se paga una sola vez (índice impulse_webpay_un_pago).
//
// Secretos de la función en Supabase (guía completa en WEBPAY.md):
//   WEBPAY_MODE             off | test | validacion | live | pausa
//   WEBPAY_LIVE_CODE        código de comercio productivo, 12 dígitos
//   WEBPAY_LIVE_KEY         llave secreta productiva
//   WEBPAY_VALIDATION_PASS  código temporal para la compra de prueba de $50
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los entrega Supabase solo.
//
// Pedidos del sitio (POST, JSON):
//   { action: 'availability' }               ¿se puede pagar hoy? «mitad» le dice al sitio cuánto cobra esta versión
//   { action: 'cotizacion', id }             detalle y estado del pago (también con los pagos apagados)
//   { action: 'pagar', id }                  crea la orden y devuelve a dónde ir
//   { action: 'status', id }                 resultado de una orden sin cotización
//   { action: 'validate50', pass, confirm }  compra real de $50 que pide Transbank
// /return recibe a la persona cuando vuelve de Webpay.
// =====================================================================
const SITIO = 'https://impulsestudio.cl';
const HORA = 3600_000, MAX_INTENTOS_HORA = 10; // órdenes por cotización
const cabeceras = {
  'Access-Control-Allow-Origin': SITIO, 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer'
};
const responder = (datos, status = 200) => Response.json(datos, { headers: cabeceras, status });
/* La vuelta de Webpay siempre termina en la página de la cotización */
const volver = (orden) => new Response(null, { status: 303, headers: { ...cabeceras, Location: SITIO + '/cotizacion/' +
  (orden && !orden.live ? '?webpay=test' : '') + '#' + (orden?.solicitud_id || 'webpay=' + (orden?.session_id || 'unknown')) } });

const huella = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), (x) => x.toString(16).padStart(2, '0')).join('');
const alAzar = (n) => crypto.randomUUID().replaceAll('-', '').slice(0, n);
const esToken = (t) => typeof t === 'string' && /^[a-zA-Z0-9_-]{32,128}$/.test(t);
const esId = (t) => typeof t === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(t);

/* Lo que se muestra de un pago. Nunca sale el token ni la tarjeta completa. */
const recibo = (o) => o && {
  estado: o.state, monto: o.amount, saldo: o.cart?.balance ?? null, orden: o.buy_order, live: o.live,
  autorizacion: o.authorization ?? null, fecha: o.paid_at ?? null, tipo: o.payment_type ?? null,
  cuotas: o.installments ?? 0, tarjeta: o.card_last4 ?? null, validacion: o.cart?.kind === 'validation'
};

async function atender(req) {
  const env = (k) => Deno.env.get(k)?.trim();
  const base = env('SUPABASE_URL'), clave = env('SUPABASE_SERVICE_ROLE_KEY');
  const modo = env('WEBPAY_MODE') || 'off';
  const live = modo !== 'test';
  // Las credenciales de prueba son públicas: solo sirven en el simulador de Transbank.
  const comercio = live ? env('WEBPAY_LIVE_CODE') : '597055555532';
  const secreto = live ? env('WEBPAY_LIVE_KEY') : '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
  const host = live ? 'https://webpay3g.transbank.cl' : 'https://webpay3gint.transbank.cl';
  // «pausa» no crea órdenes, pero recibe a quien ya estaba pagando.
  const abierto = !live || (['validacion', 'live', 'pausa'].includes(modo) && /^[0-9]{12}$/.test(comercio || '') && comercio !== '597055555532' && !!secreto);
  const retorno = new URL(req.url).pathname.endsWith('/return');

  /* Base de datos, por la API REST de Supabase */
  async function tabla(ruta, method = 'GET', datos) {
    const r = await fetch(base + '/rest/v1/' + ruta, {
      method, headers: { apikey: clave, Authorization: 'Bearer ' + clave, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      redirect: 'error', body: JSON.stringify(datos), signal: AbortSignal.timeout(6000)
    });
    if (!r.ok) throw Object.assign(Error('base'), { choque: r.status === 409 });
    return r.json();
  }
  const ordenes = (filtro, method, datos) => tabla('impulse_webpay?' + filtro, method, datos);
  async function transbank(method, token = '', datos) {
    const r = await fetch(host + '/rswebpaytransaction/api/webpay/v1.2/transactions' + (token && '/' + token), {
      method, headers: { 'Tbk-Api-Key-Id': comercio, 'Tbk-Api-Key-Secret': secreto, 'Content-Type': 'application/json' },
      redirect: 'error', body: JSON.stringify(datos), signal: AbortSignal.timeout(12000)
    });
    if (!r.ok) throw Error('transbank');
    return r.json();
  }

  /* Pide la transacción a Transbank y guarda la orden con la huella del token */
  async function crear(nueva) {
    const session_id = crypto.randomUUID();
    const { token, url } = await transbank('POST', '', { buy_order: nueva.buy_order, session_id, amount: nueva.amount, return_url: base + '/functions/v1/webpay/return' });
    if (!esToken(token) || new URL(url).origin !== host) throw Error('transbank');
    await ordenes('', 'POST', { ...nueva, session_id, live, token_hash: await huella(token) });
    return responder({ url, token, live, monto: nueva.amount, orden: nueva.buy_order });
  }
  /* Confirma con Transbank una orden en proceso y guarda cómo quedó.
     Si ya estaba confirmada, PUT falla y GET dice el resultado: se puede repetir sin cobrar dos veces. */
  async function confirmar(o, token) {
    let tx;
    try { tx = await transbank('PUT', token); } catch { tx = await transbank('GET', token); }
    if (tx.buy_order !== o.buy_order || tx.session_id !== o.session_id || tx.amount !== o.amount) return o;
    let cambio;
    if (tx.status === 'AUTHORIZED' && tx.response_code === 0 && tx.authorization_code) {
      const tarjeta = String(tx.card_detail?.card_number ?? '').slice(-4);
      cambio = {
        state: 'paid', authorization: tx.authorization_code, paid_at: tx.transaction_date || new Date().toISOString(),
        installments: Number.isInteger(tx.installments_number) ? tx.installments_number : 0,
        payment_type: typeof tx.payment_type_code === 'string' ? tx.payment_type_code.slice(0, 4) : null,
        card_last4: /^\d{4}$/.test(tarjeta) ? tarjeta : null
      };
    } else if (['FAILED', 'REVERSED', 'NULLIFIED'].includes(tx.status)) cambio = { state: 'failed' };
    else if (tx.status === 'INITIALIZED' && Date.now() - Date.parse(o.created_at) > HORA) cambio = { state: 'cancelled' }; // nunca se confirmó: no hay cobro
    if (!cambio) return o;
    const { token: _, ...cart } = o.cart;
    const [fila] = await ordenes('buy_order=eq.' + o.buy_order + '&state=eq.processing', 'PATCH', { ...cambio, cart });
    if (fila?.state === 'paid' && fila.solicitud_id) await avisar(base, clave, fila.buy_order);
    return fila || o;
  }
  /* Una orden que quedó en proceso (se cortó la conexión con Transbank) se vuelve a consultar al mirarla */
  const alDia = async (o) => o?.state === 'processing' && abierto && esToken(o.cart?.token) ? await confirmar(o, o.cart.token).catch(() => o) : o;

  let orden;
  try {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cabeceras });
    if (!base || !clave || (retorno && !abierto)) return retorno ? volver() : responder({ error: 'apagado' }, 503);
    const marca = abierto ? await huella(comercio) : '';
    /* Las ventas se abren solo si este mismo comercio ya aprobó la compra de $50 */
    const validado = async () => abierto && (await ordenes('select=buy_order&live=eq.true&state=eq.paid&amount=eq.50&cart->>kind=eq.validation&cart->>merchant=eq.' + marca + '&limit=1')).length > 0;
    const vende = async () => modo === 'live' && await validado();

    /* ---------- vuelta desde Webpay ---------- */
    if (retorno) {
      const datos = req.method === 'POST' ? await req.formData() : new URL(req.url).searchParams;
      const token = datos.get('token_ws') || datos.get('TBK_TOKEN'), sesion = datos.get('TBK_ID_SESION');
      if (!esToken(token) && !esId(sesion)) return volver();
      const filtro = (esToken(token) ? 'token_hash=eq.' + await huella(token) : 'session_id=eq.' + sesion) + '&live=eq.' + live, pendiente = filtro + '&state=eq.pending';
      const [fila] = await ordenes(filtro);
      if (!fila || fila.cart?.merchant !== marca) return volver();
      orden = fila;
      // Solo un pago normal vuelve con token_ws y nada más. Con los datos TBK_ la persona anuló, se le acabó el tiempo o falló el formulario.
      if (!datos.get('token_ws') || datos.get('TBK_TOKEN')) {
        if (datos.get('TBK_ORDEN_COMPRA') === orden.buy_order && sesion === orden.session_id) await ordenes(pendiente, 'PATCH', { state: 'cancelled' });
        return volver(orden);
      }
      if (orden.state === 'pending') {
        try {
          // Solo una vuelta toma la orden. El token queda en la fila mientras se confirma.
          const [tomada] = await ordenes(pendiente, 'PATCH', { state: 'processing', cart: { ...orden.cart, token } });
          orden = tomada || orden;
        } catch (e) {
          if (!e.choque) throw e;
          // Otra orden de la misma cotización ya se pagó: esta no se confirma, así que no se cobra
          await ordenes(pendiente, 'PATCH', { state: 'cancelled' });
          return volver(orden);
        }
      }
      if (orden.state === 'processing') orden = await confirmar(orden, token);
      return volver(orden);
    }

    /* ---------- pedidos del sitio ---------- */
    if (req.method !== 'POST' || req.headers.get('origin') !== SITIO) return responder({ error: 'origen' }, 403);
    const pedido = await req.json().catch(() => null);
    const accion = pedido?.action;
    if (accion === 'availability') {
      const listo = await validado();
      return responder({ mitad: true, sales: modo === 'live' && listo, validation: modo === 'validacion' && abierto && !listo && /^[a-f0-9]{32}$/i.test(env('WEBPAY_VALIDATION_PASS') || '') });
    }

    if (accion === 'cotizacion' || accion === 'pagar') {
      if (!esId(pedido.id)) return responder({ error: 'formato' }, 400);
      const [solicitud] = await tabla('impulse_solicitudes?select=id,folio,creado_en,cotizacion&cotizacion=not.is.null&id=eq.' + pedido.id);
      if (!solicitud) return responder({ error: 'no_existe' }, 404);
      const c = solicitud.cotizacion;
      const intentos = await ordenes('solicitud_id=eq.' + solicitud.id + '&live=eq.' + live + '&order=created_at.desc');
      const vigente = await alDia(intentos.find((o) => o.state === 'paid') || intentos.find((o) => o.state === 'processing'));
      const pago = ['paid', 'processing'].includes(vigente?.state) ? vigente : undefined;
      // Las mitades salen siempre del total guardado: así también sirven las cotizaciones de cuando se pagaba todo junto.
      const anticipo = Math.floor(c.total / 2), saldo = c.total - anticipo;
      const enMitades = !c.desde && !c.pendiente && anticipo > 0 && !(pago && pago.cart?.balance === undefined);
      const pagable = c.pagable === true && Number.isSafeInteger(c.total) && anticipo > 0 && !pago;
      if (accion === 'cotizacion') {
        const ultimo = vigente || intentos.find((o) => o.state !== 'pending');
        return responder({
          folio: solicitud.folio, fecha: solicitud.creado_en, lineas: c.lineas, total: c.total, anticipo: enMitades ? anticipo : null, saldo: enMitades ? saldo : null,
          desde: c.desde, pendiente: c.pendiente, mensual: c.mensual, pagable: c.pagable === true,
          pago: ultimo ? recibo(ultimo) : null, pagar: pagable && (!live || await vende()), live
        });
      }
      if (pago) return responder({ error: 'pagada' }, 409);
      if (!pagable) return responder({ error: 'por_confirmar' }, 400);
      if (live && !await vende()) return responder({ error: 'cerrado' }, 403);
      if (intentos.filter((o) => Date.now() - Date.parse(o.created_at) < HORA).length >= MAX_INTENTOS_HORA) return responder({ error: 'limite' }, 429);
      return await crear({
        buy_order: solicitud.folio + '-' + alAzar(12), amount: anticipo, solicitud_id: solicitud.id,
        cart: { kind: 'deposit', merchant: marca, total: c.total, balance: saldo }
      });
    }

    if (accion === 'status') {
      if (!esId(pedido.id)) return responder({ error: 'formato' }, 400);
      const [fila] = await ordenes('session_id=eq.' + pedido.id);
      return fila ? responder(recibo(await alDia(fila))) : responder({ error: 'no_existe' }, 404);
    }

    if (accion === 'validate50') {
      // Una orden por código temporal. El monto es fijo y no viene del navegador.
      const codigo = env('WEBPAY_VALIDATION_PASS');
      if (modo !== 'validacion' || !abierto || !/^[a-f0-9]{32}$/i.test(codigo || '') || typeof pedido.pass !== 'string' || await huella(pedido.pass) !== await huella(codigo)) return responder({ error: 'codigo' }, 403);
      if (pedido.confirm !== 50 || Object.keys(pedido).length !== 3) return responder({ error: 'formato' }, 400);
      const buy_order = 'IV' + (await huella('validation:' + marca + ':' + codigo)).slice(0, 22);
      if (await validado() || (await ordenes('select=buy_order&buy_order=eq.' + buy_order)).length) return responder({ error: 'usado' }, 409);
      return await crear({ buy_order, amount: 50, cart: { kind: 'validation', merchant: marca, total: 50 } });
    }
    return responder({ error: 'formato' }, 400);
  } catch { return retorno ? volver(orden) : responder({ error: 'servidor' }, 502); }
}

/* «enviar-solicitud» manda el comprobante a la persona y el aviso al equipo.
   Si falla, el pago ya quedó guardado: la vuelta al sitio no se detiene. */
async function avisar(base, clave, orden) {
  const envio = fetch(base + '/functions/v1/enviar-solicitud', {
    method: 'POST', headers: { Authorization: 'Bearer ' + clave, 'Content-Type': 'application/json' },
    body: JSON.stringify({ pago: orden }), signal: AbortSignal.timeout(20000)
  }).then((r) => { if (!r.ok) console.error('aviso de pago', orden, r.status); }, (e) => console.error('aviso de pago', orden, String(e)));
  if (globalThis.EdgeRuntime?.waitUntil) globalThis.EdgeRuntime.waitUntil(envio); else await envio;
}

Deno.serve(atender);
