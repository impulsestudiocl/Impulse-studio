/* =====================================================================
   SUPABASE, TRANSBANK Y EL CORREO, SIMULADOS EN MEMORIA
   Carga las dos Edge Functions tal como están en supabase/functions y las
   conecta entre sí, sin red. Lo usa herramientas/webpay.test.cjs.
   ===================================================================== */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { stripTypeScriptTypes } = require('node:module');
const { randomUUID } = require('node:crypto');

const SITIO = 'https://impulsestudio.cl', SUPABASE = 'https://supabase.prueba', CLAVE = 'clave-de-servicio';
const responder = (datos, status = 200) => Response.json(datos, { status });

module.exports = function (cambios = {}) {
  const entorno = {
    SUPABASE_URL: SUPABASE, SUPABASE_SERVICE_ROLE_KEY: CLAVE, WEBPAY_MODE: 'test',
    CORREO_PROVEEDOR: 'gmail', GMAIL_CLAVE_APP: 'prueba', ...cambios
  };
  const correos = [], tablas = { impulse_solicitudes: [], impulse_webpay: [] };

  /* ---------- base de datos ---------- */
  const NUEVA = {
    impulse_solicitudes: () => ({ id: randomUUID(), creado_en: new Date().toISOString(), folio: null, cotizacion: null, correo_equipo: 'pendiente', correo_cliente: 'pendiente' }),
    impulse_webpay: () => ({ state: 'pending', created_at: new Date().toISOString(), installments: 0, solicitud_id: null, card_last4: null })
  };
  const UNICAS = { impulse_solicitudes: ['folio'], impulse_webpay: ['buy_order', 'session_id', 'token_hash'] };
  const cobrada = (f) => f.state === 'processing' || f.state === 'paid';
  /* Los mismos índices únicos de las migraciones */
  function choca(tabla, fila, original) {
    const otras = tablas[tabla].filter((f) => f !== original);
    return UNICAS[tabla].some((c) => fila[c] != null && otras.some((o) => o[c] === fila[c])) ||
      (tabla === 'impulse_webpay' && fila.solicitud_id && cobrada(fila) && otras.some((o) => o.solicitud_id === fila.solicitud_id && o.live === fila.live && cobrada(o)));
  }
  function insertar(tabla, datos) {
    const fila = { ...NUEVA[tabla](), ...structuredClone(datos) };
    if (choca(tabla, fila)) return null;
    tablas[tabla].push(fila);
    return fila;
  }
  function cambiar(tabla, filas, datos) {
    if (filas.some((f) => choca(tabla, { ...f, ...datos }, f))) return null;
    filas.forEach((f) => Object.assign(f, structuredClone(datos)));
    return filas;
  }
  /* API REST de Supabase: solo los filtros que usa la función webpay */
  function rest(url, init) {
    const u = new URL(url), tabla = u.pathname.split('/').pop();
    let filas = tablas[tabla];
    for (const [campo, valor] of u.searchParams) {
      if (['select', 'order', 'limit'].includes(campo)) continue;
      const [columna, clave] = campo.split('->>');
      const leer = (f) => clave ? f[columna]?.[clave] : f[columna];
      filas = filas.filter((f) => valor === 'not.is.null' ? leer(f) != null : String(leer(f)) === valor.replace(/^eq\./, ''));
    }
    if (u.searchParams.has('order')) filas = [...filas].reverse();
    if (init.method === 'POST') { const f = insertar(tabla, JSON.parse(init.body)); filas = f && [f]; }
    if (init.method === 'PATCH') filas = cambiar(tabla, filas, JSON.parse(init.body));
    return filas ? responder(structuredClone(filas)) : responder({ code: '23505' }, 409);
  }
  /* supabase-js: solo lo que usa enviar-solicitud */
  const createClient = () => ({ from: (tabla) => {
    const filtros = [];
    let hacer = () => tablas[tabla].filter((f) => filtros.every((x) => x(f))), una = false, contar = false;
    const buscar = hacer;
    const q = {
      select: (_, o) => { contar = !!o?.count; return q; },
      insert: (d) => { hacer = () => { const f = insertar(tabla, d); return f && [f]; }; return q; },
      update: (d) => { hacer = () => cambiar(tabla, buscar(), d); return q; },
      eq: (c, v) => { filtros.push((f) => f[c] === v); return q; },
      gte: (c, v) => { filtros.push((f) => f[c] >= v); return q; },
      single: () => { una = true; return q; }, maybeSingle: () => { una = true; return q; },
      then: (bien, mal) => Promise.resolve().then(() => {
        const filas = structuredClone(hacer());
        if (!filas) return { data: null, error: { code: '23505' } };
        return contar ? { count: filas.length, error: null } : { data: una ? filas[0] ?? null : filas, error: null };
      }).then(bien, mal)
    };
    return q;
  } });

  /* ---------- Transbank ---------- */
  const transbank = {
    caido: false, pedidos: [], porToken: new Map(),
    /* Lo que hace la persona en la página de Webpay */
    pagar(token, { rechazada = false, tipo = 'VN', cuotas = 0 } = {}) { Object.assign(this.porToken.get(token), { lista: true, rechazada, tipo, cuotas }); },
    atender(url, init) {
      const token = url.split('/transactions/')[1], cuerpo = init.body && JSON.parse(init.body);
      this.pedidos.push({ metodo: init.method, host: new URL(url).origin, comercio: init.headers['Tbk-Api-Key-Id'], cuerpo });
      if (this.caido) throw new TypeError('sin conexión');
      if (init.method === 'POST') {
        const nuevo = randomUUID().replaceAll('-', '') + randomUUID().replaceAll('-', '');
        this.porToken.set(nuevo, { buy_order: cuerpo.buy_order, session_id: cuerpo.session_id, amount: cuerpo.amount, status: 'INITIALIZED' });
        return responder({ token: nuevo, url: new URL(url).origin + '/webpayserver/initTransaction' });
      }
      const t = this.porToken.get(token);
      if (init.method === 'PUT') {
        if (!t.lista || t.status !== 'INITIALIZED') return responder({ error_message: 'Invalid status for transaction' }, 422);
        Object.assign(t, { status: t.rechazada ? 'FAILED' : 'AUTHORIZED', response_code: t.rechazada ? -1 : 0, authorization_code: t.rechazada ? undefined : '1213',
          card_detail: { card_number: '6623' }, payment_type_code: t.tipo, installments_number: t.cuotas, transaction_date: new Date().toISOString() });
      }
      const { lista, rechazada, tipo, cuotas, ...visible } = t;
      return responder(visible);
    }
  };

  /* ---------- red y funciones ---------- */
  const fetch = async (url, init) => {
    url = String(url);
    if (url.startsWith(SUPABASE + '/rest/v1/')) return rest(url, init);
    if (url.startsWith(SUPABASE + '/functions/v1/enviar-solicitud')) return funciones.enviar(new Request(url, init));
    if (/^https:\/\/webpay3g(int)?\.transbank\.cl\//.test(url)) return transbank.atender(url, init);
    throw Error('Dirección inesperada: ' + url);
  };
  const nodemailer = { createTransport: () => ({ sendMail: async (c) => { correos.push(c); } }) };
  const consola = { ...console, error: () => {} };
  function cargar(nombre) {
    const ts = fs.readFileSync(path.join(__dirname, '../supabase/functions', nombre, 'index.ts'), 'utf8').replace(/^import .*$/gm, '');
    let manejador;
    const Deno = { env: { get: (k) => entorno[k] }, serve: (f) => { manejador = f; } };
    new Function('Deno', 'fetch', 'createClient', 'nodemailer', 'console', stripTypeScriptTypes(ts))(Deno, fetch, createClient, nodemailer, consola);
    return manejador;
  }
  const funciones = { enviar: cargar('enviar-solicitud'), webpay: cargar('webpay') };

  /* ---------- lo que hace el sitio ---------- */
  let visitas = 0;
  const post = (funcion, datos, headers) => funciones[funcion](new Request(SUPABASE + '/functions/v1/' + funcion, { method: 'POST', body: JSON.stringify(datos), headers: { origin: SITIO, 'content-type': 'application/json', ...headers } }));
  return {
    SITIO, CLAVE, entorno, tablas, correos, transbank, funciones, post,
    webpay: async (datos, headers) => { const r = await post('webpay', datos, headers); return { estado: r.status, ...await r.json() }; },
    solicitar: async (seleccion, mas = {}) => {
      const r = await post('enviar', { nombre: 'Camila', correo: 'camila@ejemplo.cl', resumen: 'Quiero una web.', consentimiento: true, tiempo: 9000, idioma: 'es', seleccion, ...mas }, { 'x-forwarded-for': '10.0.0.' + visitas++ });
      return { estado: r.status, ...await r.json() };
    },
    /* La persona vuelve desde Webpay. Devuelve a dónde la manda la función. */
    volver: async (datos) => (await funciones.webpay(new Request(SUPABASE + '/functions/v1/webpay/return?' + new URLSearchParams(datos)))).headers.get('location')
  };
};
