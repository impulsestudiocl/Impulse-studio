// =====================================================================
// IMPULSE STUDIO · Edge Function «enviar-solicitud»
// Recibe una solicitud del sitio (cotización rápida o detallada),
// la guarda en public.impulse_solicitudes y envía dos correos reales:
//   1) aviso al equipo (responder = correo del cliente)
//   2) confirmación al cliente (responder = correo del equipo)
// Si viene una cotización armada en el sitio, vuelve a calcular el total con su
// propia lista de precios y lo escribe en los dos correos.
//
// Ninguna clave vive en el repositorio. Se configuran como «secrets»
// de la función en Supabase (ver supabase/README-CORREOS.md):
//   CORREO_PROVEEDOR      'gmail' (recomendado, sin dominio) o 'resend'
//   GMAIL_USUARIO         cuenta que envía (por defecto, el correo oficial)
//   GMAIL_CLAVE_APP       contraseña de aplicación de Google (16 letras)
//   RESEND_API_KEY        solo si CORREO_PROVEEDOR = 'resend'
//   RESEND_REMITENTE      ej.: 'Impulse Studio <hola@tudominio.cl>'
//   CORREO_EQUIPO         a quién llega el aviso (por defecto, el oficial)
//   ORIGENES_PERMITIDOS   orígenes que pueden llamar, separados por coma
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los entrega Supabase solo.
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6.9.16";

const env = (k: string, d = "") => (Deno.env.get(k) ?? d).trim();

const CORREO_OFICIAL = "contacto@impulsestudio.cl"; // el que ven los clientes y recibe los avisos
const CUENTA_GMAIL = "impulse.studio.cl@gmail.com"; // cuenta que envía por Gmail (no cambiar sin cambiar la contraseña de aplicación)
const WHATSAPP_VISIBLE = "+56 9 9943 8916";
const WHATSAPP_URL = "https://wa.me/56999438916";
const PROVEEDOR = env("CORREO_PROVEEDOR").toLowerCase();
const EQUIPO = env("CORREO_EQUIPO", CORREO_OFICIAL);
const ORIGENES = env(
  "ORIGENES_PERMITIDOS",
  "https://impulsestudio.cl",
).split(",").map((s) => s.trim().replace(/\/$/, "")).filter(Boolean);

// Límites anti-abuso (por hora / por día)
const MAX_POR_IP_HORA = 5;
const MAX_POR_CORREO_HORA = 3;
const MAX_GLOBAL_DIA = 150; // muy por debajo del límite diario de Gmail
const MIN_TIEMPO_MS = 3000; // nadie lee, escribe y envía en menos que esto: es un robot
const MIN_REPETIDA = 10; // la misma solicitud dentro de estos minutos no se vuelve a enviar

const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
  auth: { persistSession: false },
});

function cors(origin: string | null): Record<string, string> {
  const ok = origin && ORIGENES.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin! : ORIGENES[0] ?? "",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8" },
  });
}

function proveedorListo(): boolean {
  if (PROVEEDOR === "gmail") return !!env("GMAIL_CLAVE_APP");
  if (PROVEEDOR === "resend") return !!env("RESEND_API_KEY") && !!env("RESEND_REMITENTE");
  return false;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const limpio = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max) : "";
const unaLinea = (v: unknown, max: number) => limpio(v, max).replace(/\s+/g, " ");
const CORREO_RE = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[a-z]{2,24}$/i;

async function sha256(s: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(h)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------- envío ----------
type Correo = { para: string; asunto: string; texto: string; html: string; responderA: string };

let transporte: ReturnType<typeof nodemailer.createTransport> | null = null;
async function enviar(c: Correo): Promise<void> {
  if (PROVEEDOR === "gmail") {
    const usuario = env("GMAIL_USUARIO", CUENTA_GMAIL);
    transporte ??= nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465, // Supabase bloquea 25 y 587; 465 (SSL) está permitido
      secure: true,
      auth: { user: usuario, pass: env("GMAIL_CLAVE_APP").replace(/\s+/g, "") },
    });
    await transporte.sendMail({
      from: { name: "Impulse Studio", address: usuario },
      to: c.para,
      replyTo: c.responderA,
      subject: c.asunto,
      text: c.texto,
      html: c.html,
    });
    return;
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("RESEND_REMITENTE"),
      to: [c.para],
      reply_to: c.responderA,
      subject: c.asunto,
      text: c.texto,
      html: c.html,
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
}

// ---------- cotización: el total lo calcula el servidor ----------
// La lista sale de config/precios.js con: node herramientas/catalogo-webpay.cjs (no editar a mano)
// CATALOGO:inicio
const CATALOGO: Catalogo = {
  planes: [
    {"id":"landing","es":"Impulse Landing","en":"Impulse Landing","precio":99990,"incluye":[]},
    {"id":"negocio","es":"Impulse Negocio","en":"Impulse Business","precio":179990,"incluye":["catalogo","webpay"]},
    {"id":"tienda","es":"Impulse Prime","en":"Impulse Prime","precio":299990,"incluye":["catalogo","webpay","carrito","pedidos","correos","panel"]},
  ],
  extras: [
    {"id":"seccion","es":"Sección adicional","en":"Extra section","precio":10000,"max":20,"desde":false,"mejora":"","web":""},
    {"id":"pagina","es":"Página adicional","en":"Extra page","precio":15000,"max":20,"desde":false,"mejora":"","web":""},
    {"id":"logo","es":"Diseño de logotipo básico","en":"Basic logo design","precio":10000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"animaciones","es":"Animaciones avanzadas","en":"Advanced animations","precio":20000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"banner","es":"Banner personalizado","en":"Custom banner","precio":10000,"max":20,"desde":false,"mejora":"","web":""},
    {"id":"catalogo","es":"Catálogo digital básico","en":"Basic digital catalogue","precio":30000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"webpay","es":"Integración Webpay estándar","en":"Standard Webpay integration","precio":50000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"carrito","es":"Carrito de compras","en":"Shopping cart","precio":50000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"productos10","es":"Carga de 10 productos adicionales","en":"Upload of 10 extra products","precio":10000,"max":20,"desde":false,"mejora":"","web":""},
    {"id":"inventario","es":"Gestión de inventario","en":"Inventory management","precio":50000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"pedidos","es":"Gestión de pedidos","en":"Order management","precio":80000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"despacho","es":"Integración con empresa de despacho","en":"Shipping company integration","precio":80000,"max":1,"desde":true,"mejora":"","web":""},
    {"id":"webpayMedida","es":"Integración Webpay a medida","en":"Custom Webpay integration","precio":100000,"max":1,"desde":true,"mejora":"webpay","web":""},
    {"id":"reservas","es":"Sistema de reservas","en":"Booking system","precio":40000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"chatbot","es":"Chatbot básico","en":"Basic chatbot","precio":20000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"correos","es":"Correos automatizados","en":"Automated emails","precio":20000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"multidioma","es":"Sitio multidioma","en":"Multilingual site","precio":15000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"login","es":"Registro e inicio de sesión","en":"Sign-up and log-in","precio":40000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"cotizador","es":"Cotizador automático","en":"Automatic quote builder","precio":50000,"max":1,"desde":false,"mejora":"","web":""},
    {"id":"panel","es":"Panel administrativo personalizado","en":"Custom admin panel","precio":80000,"max":1,"desde":true,"mejora":"","web":""},
    {"id":"chatbotIA","es":"Chatbot con inteligencia artificial","en":"AI chatbot","precio":100000,"max":1,"desde":true,"mejora":"chatbot","web":""},
    {"id":"seo","es":"SEO avanzado inicial","en":"Advanced initial SEO","precio":40000,"max":1,"desde":false,"mejora":"","web":"tambien"},
    {"id":"auditoria","es":"Auditoría web","en":"Website audit","precio":15000,"max":1,"desde":false,"mejora":"","web":"solo"},
    {"id":"velocidad","es":"Optimización de velocidad","en":"Speed optimisation","precio":30000,"max":1,"desde":true,"mejora":"","web":"solo"},
    {"id":"migracion","es":"Migración de sitio web","en":"Website migration","precio":30000,"max":1,"desde":true,"mejora":"","web":"tambien"},
  ],
  mantenciones: [
    {"id":"basica","es":"Básica","en":"Basic","precio":15000},
    {"id":"media","es":"Media","en":"Standard","precio":30000},
    {"id":"completa","es":"Completa","en":"Full","precio":60000},
  ],
};
// CATALOGO:fin
type Item = { id: string; es: string; en: string; precio: number };
type Catalogo = {
  planes: (Item & { incluye: string[] })[];
  extras: (Item & { max: number; desde: boolean; mejora: string; web: string })[];
  mantenciones: Item[];
};
type Linea = { es: string; en: string; monto: number; desde: boolean };
type Cotizacion = { lineas: Linea[]; total: number; desde: boolean; pendiente: boolean; mensual: Item | null; coincide: boolean };

/* Devuelve null si algo no calza con la lista de precios. La solicitud se recibe igual y el equipo lo ve en su correo. */
function cotizar(v: unknown): Cotizacion | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const actual = o.modo === "actual";
  const plan = actual ? undefined : CATALOGO.planes.find((p) => p.id === o.plan);
  if (!actual && !plan) return null;
  const extras = (o.extras && typeof o.extras === "object" && !Array.isArray(o.extras) ? o.extras : {}) as Record<string, unknown>;
  if (Object.keys(extras).some((id) => !CATALOGO.extras.some((x) => x.id === id))) return null;
  const lineas: Linea[] = plan ? [{ es: plan.es, en: plan.en, monto: plan.precio, desde: false }] : [];
  for (const x of CATALOGO.extras) {
    const n = extras[x.id];
    if (n === undefined) continue;
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > x.max) return null;
    if (actual ? !x.web : x.web === "solo") return null;
    if (plan?.incluye.includes(x.id) || (x.mejora && extras[x.mejora] !== undefined)) return null;
    // Una mejora sobre algo que el plan ya trae cuesta solo la diferencia
    const basico = x.mejora && plan?.incluye.includes(x.mejora) ? CATALOGO.extras.find((y) => y.id === x.mejora)!.precio : 0;
    const veces = n > 1 ? ` × ${n}` : "";
    lineas.push({ es: x.es + veces, en: x.en + veces, monto: (x.precio - basico) * n, desde: x.desde });
  }
  const pendiente = actual && o.porCotizar === true;
  if (!lineas.length && !pendiente) return null;
  const mensual = (!actual && CATALOGO.mantenciones.find((c) => c.id === o.mantencion)) || null;
  if (o.mantencion && !mensual) return null;
  const total = lineas.reduce((s, l) => s + l.monto, 0);
  return {
    lineas, total, pendiente, mensual, desde: lineas.some((l) => l.desde),
    coincide: o.total === total && (o.mensual ?? 0) === (mensual?.precio ?? 0),
  };
}
const peso = (n: number, en: boolean) => en ? "CLP " + n.toLocaleString("en-US") : "$" + n.toLocaleString("es-CL");
/* Mismas filas y mismos nombres que el resumen del sitio (assets/js/precios.js) */
function filasCotizacion(c: Cotizacion, en: boolean): [string, string][] {
  const desde = en ? "from " : "desde ";
  const filas: [string, string][] = c.lineas.map((l) => [en ? l.en : l.es, (l.desde ? desde : "") + peso(l.monto, en)]);
  const pend = en ? "To be quoted" : "Por cotizar";
  if (c.pendiente) filas.push([en ? "Improvements or new features" : "Mejoras o funciones nuevas", pend]);
  if (!c.total) filas.push(["Total", pend]);
  else {
    filas.push([
      c.desde ? (en ? "Estimated total" : "Total estimado") : c.pendiente ? (en ? "Confirmed subtotal" : "Subtotal confirmado") : (en ? "One-off total" : "Pago único total"),
      (c.desde ? desde : "") + peso(c.total, en) + (c.pendiente ? (en ? " + services still to be quoted" : " + servicios pendientes de cotizar") : ""),
    ]);
  }
  if (c.mensual) filas.push([(en ? "Maintenance " : "Mantención ") + (en ? c.mensual.en : c.mensual.es), peso(c.mensual.precio, en) + (en ? "/mo" : "/mes")]);
  return filas;
}
const tabla = (filas: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;margin:0 0 14px;border-collapse:collapse">${filas.map(([k, v]) =>
    `<tr><td style="padding:7px 12px 7px 0;border-bottom:1px solid #dedbd0;vertical-align:top">${esc(k)}</td><td style="padding:7px 0;border-bottom:1px solid #dedbd0;text-align:right;font-weight:600;vertical-align:top">${esc(v)}</td></tr>`).join("")}</table>`;

// ---------- plantillas ----------
function marco(titulo: string, cuerpo: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3f1ea;font-family:Inter,Segoe UI,Roboto,Arial,sans-serif;color:#121410">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f1ea;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#faf9f5;border:1px solid #cfccbf;border-radius:8px">
<tr><td style="background:#121410;color:#efede5;padding:18px 24px;border-radius:8px 8px 0 0;font-weight:700;letter-spacing:.08em;font-size:13px">IMPULSE STUDIO</td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 14px;font-size:21px;line-height:1.25">${titulo}</h1>
${cuerpo}
</td></tr>
<tr><td style="padding:14px 24px;border-top:1px solid #cfccbf;color:#575b51;font-size:12px">Impulse Studio SpA · Chile · <a href="mailto:${CORREO_OFICIAL}" style="color:#0d6614">${CORREO_OFICIAL}</a> · <a href="${WHATSAPP_URL}" style="color:#0d6614">WhatsApp ${WHATSAPP_VISIBLE}</a></td></tr>
</table></td></tr></table></body></html>`;
}
const bloque = (t: string) =>
  `<pre style="white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:14px;line-height:1.55;background:#f3f1ea;border-radius:6px;padding:14px;margin:0">${esc(t)}</pre>`;

function correoEquipo(s: Registro, id: string, c: Cotizacion | null, armada: boolean): Correo {
  const filas = [
    ["Tipo", s.tipo === "rapida" ? "Cotización rápida" : "Cotización detallada"],
    ["Nombre", s.nombre],
    ["Correo", s.correo],
    ["Teléfono", s.telefono ?? ""],
    ["Marca", s.marca ?? ""],
    ["Servicio", s.servicio ?? ""],
    ["Presupuesto", s.presupuesto ?? ""],
    ["Idioma", s.idioma],
  ].filter(([, v]) => v);
  // Lo que calculó el servidor. Si la página mostró otro total, se avisa antes de responder.
  const cot = c ? filasCotizacion(c, false) : [];
  const aviso = !armada ? "" : !c
    ? "Ojo: esta cotización no calza con la lista de precios del servidor. Revísala antes de responder."
    : !c.coincide ? "Ojo: la página mostró un total distinto al calculado aquí. Revisa la cotización antes de responder." : "";
  const texto = filas.map(([k, v]) => `${k}: ${v}`).join("\n") +
    (aviso ? `\n\n${aviso}` : "") +
    (cot.length ? `\n\nTotal calculado por el servidor\n${cot.map(([k, v]) => `${k}: ${v}`).join("\n")}` : "") +
    `\n\n${s.resumen}\n\nID: ${id}`;
  const html = marco(
    `Nueva solicitud de ${esc(s.nombre)}`,
    `<table role="presentation" style="font-size:14px;margin:0 0 14px">${filas.map(([k, v]) =>
      `<tr><td style="color:#575b51;padding:2px 14px 2px 0;vertical-align:top">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>
${aviso ? `<p style="font-size:14px;margin:0 0 14px;color:#a02c17;font-weight:600">${aviso}</p>\n` : ""}${cot.length ? `<p style="font-size:13px;color:#575b51;margin:0 0 4px">Total calculado por el servidor</p>\n${tabla(cot)}\n` : ""}${bloque(s.resumen)}
<p style="font-size:13px;color:#575b51;margin:14px 0 0">Responde este correo para escribirle directamente a ${esc(s.nombre)}. ID: ${id}</p>`,
  );
  return { para: EQUIPO, asunto: `Nueva solicitud · ${s.nombre}${s.servicio ? " · " + s.servicio : ""}`.slice(0, 180), texto, html, responderA: s.correo };
}

function correoCliente(s: Registro, c: Cotizacion | null): Correo {
  const en = s.idioma === "en";
  const asunto = en ? "We received your request · Impulse Studio" : "Recibimos tu solicitud · Impulse Studio";
  // Mensaje fijo: no repite nombre ni texto escrito en el formulario. Así nadie puede
  // usar este correo para enviar contenido propio a la dirección de otra persona.
  // La cotización sí va, porque sus nombres y precios salen de nuestra lista y no del formulario.
  const hola = en ? "Hi," : "Hola:";
  const p1 = en
    ? "Thanks for writing to Impulse Studio. We received your request and will reply personally by email or WhatsApp."
    : "Gracias por escribir a Impulse Studio. Recibimos tu solicitud y te responderemos personalmente por correo o WhatsApp.";
  const p3 = en
    ? `If you need to add something, just reply to this email or write to us on WhatsApp (${WHATSAPP_VISIBLE}).`
    : `Si quieres agregar algo, responde este correo o escríbenos por WhatsApp (${WHATSAPP_VISIBLE}).`;
  const p4 = en
    ? "You received this message because you used the form on our website. If it wasn't you, you can ignore it."
    : "Recibes este mensaje porque usaste el formulario de nuestro sitio. Si no fuiste tú, puedes ignorarlo.";
  const cot = c?.coincide ? filasCotizacion(c, en) : [];
  const t2 = en ? "This is what you asked us to quote:" : "Esto es lo que nos pediste cotizar:";
  const p2 = en
    ? "We confirm the scope, the final price and the delivery date in writing before starting. Our terms:"
    : "Antes de empezar te confirmamos por escrito qué incluye, el precio final y la fecha de entrega. Nuestras condiciones:";
  const url = "https://impulsestudio.cl/condiciones/" + (en ? "?lang=en" : "");
  const texto = [hola, p1, ...(cot.length ? [`${t2}\n${cot.map(([k, v]) => `${k}: ${v}`).join("\n")}`, `${p2} ${url}`] : []), p3, p4, "Impulse Studio"].join("\n\n");
  const html = marco(
    esc(en ? "We received your request" : "Recibimos tu solicitud"),
    `<p style="font-size:15px;line-height:1.6;margin:0 0 12px">${esc(hola)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px">${esc(p1)}</p>
${cot.length ? `<p style="font-size:15px;line-height:1.6;margin:0 0 6px">${esc(t2)}</p>\n${tabla(cot)}\n<p style="font-size:14px;line-height:1.6;margin:0 0 16px">${esc(p2)} <a href="${url}" style="color:#0d6614">impulsestudio.cl/condiciones</a></p>\n` : ""}<p style="font-size:15px;line-height:1.6;margin:16px 0 0">${esc(p3)}</p>
<p style="font-size:12px;color:#575b51;margin:16px 0 0">${esc(p4)}</p>`,
  );
  return { para: s.correo, asunto, texto, html, responderA: EQUIPO };
}

type Registro = {
  tipo: "rapida" | "detallada";
  nombre: string; correo: string; telefono: string | null; marca: string | null;
  servicio: string | null; presupuesto: string | null; resumen: string;
  idioma: "es" | "en"; pagina: string | null; ip_hash: string;
};

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "metodo" }, 405, origin);
  if (!origin || !ORIGENES.includes(origin.replace(/\/$/, ""))) return json({ ok: false, error: "origen" }, 403, origin);

  const crudo = await req.text();
  if (crudo.length > 20000) return json({ ok: false, error: "tamano" }, 413, origin);
  let b: Record<string, unknown>;
  try { b = JSON.parse(crudo); } catch { return json({ ok: false, error: "formato" }, 400, origin); }

  // Trampas para robots: un campo oculto que una persona nunca completa y un envío imposible de rápido.
  // Se responde error, no éxito: si le pasara a una persona, el sitio le ofrece reintentar o WhatsApp.
  if (limpio(b.sitio_web, 200)) return json({ ok: false, error: "robot" }, 400, origin);
  if (typeof b.tiempo === "number" && b.tiempo < MIN_TIEMPO_MS) return json({ ok: false, error: "robot" }, 400, origin);

  const s: Registro = {
    tipo: b.tipo === "detallada" ? "detallada" : "rapida",
    nombre: unaLinea(b.nombre, 120),
    correo: unaLinea(b.correo, 254).toLowerCase(),
    telefono: unaLinea(b.telefono, 40) || null,
    marca: unaLinea(b.marca, 120) || null,
    servicio: unaLinea(b.servicio, 300) || null,
    presupuesto: unaLinea(b.presupuesto, 120) || null,
    resumen: limpio(b.resumen, 6000),
    idioma: b.idioma === "en" ? "en" : "es",
    pagina: unaLinea(b.pagina, 300) || null,
    ip_hash: "",
  };
  const errores: string[] = [];
  if (!s.nombre) errores.push("nombre");
  if (!CORREO_RE.test(s.correo)) errores.push("correo");
  if (!s.resumen) errores.push("resumen");
  if (b.consentimiento !== true) errores.push("consentimiento");
  if (errores.length) return json({ ok: false, error: "validacion", campos: errores }, 422, origin);

  if (!proveedorListo()) return json({ ok: false, error: "correo_no_configurado" }, 503, origin);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "desconocida";
  s.ip_hash = await sha256(ip + "|" + env("SUPABASE_URL"));

  const hora = new Date(Date.now() - 3600_000).toISOString();
  const dia = new Date(Date.now() - 86400_000).toISOString();
  const contar = async (col: string | null, val: string | null, desde: string) => {
    let q = db.from("impulse_solicitudes").select("id", { count: "exact", head: true }).gte("creado_en", desde);
    if (col && val) q = q.eq(col, val);
    const { count, error } = await q;
    if (error) throw error;
    return count ?? 0;
  };
  try {
    const [porIp, porCorreo, global] = await Promise.all([
      contar("ip_hash", s.ip_hash, hora), contar("correo", s.correo, hora), contar(null, null, dia),
    ]);
    if (porIp >= MAX_POR_IP_HORA || porCorreo >= MAX_POR_CORREO_HORA || global >= MAX_GLOBAL_DIA) {
      return json({ ok: false, error: "limite" }, 429, origin);
    }
    // La misma solicitud otra vez (doble clic, página recargada): ya llegó, no se envía de nuevo.
    const { data: previas, error: errPrev } = await db.from("impulse_solicitudes").select("resumen,correo_cliente")
      .eq("correo", s.correo).eq("correo_equipo", "enviado").gte("creado_en", new Date(Date.now() - MIN_REPETIDA * 60_000).toISOString());
    if (errPrev) throw errPrev;
    const igual = (previas ?? []).find((p) => p.resumen === s.resumen);
    if (igual) return json({ ok: true, repetida: true, confirmacion: igual.correo_cliente === "enviado" }, 200, origin);
  } catch (e) {
    console.error("conteo", e);
    return json({ ok: false, error: "servidor" }, 500, origin);
  }

  const { data: fila, error: errIns } = await db.from("impulse_solicitudes").insert(s).select("id").single();
  if (errIns || !fila) { console.error("insertar", errIns); return json({ ok: false, error: "servidor" }, 500, origin); }

  let equipo = false, cliente = false;
  const fallas: string[] = [];
  const armada = !!b.seleccion, cot = cotizar(b.seleccion);
  try { await enviar(correoEquipo(s, fila.id, cot, armada)); equipo = true; } catch (e) { fallas.push("equipo: " + String(e).slice(0, 300)); }
  try { await enviar(correoCliente(s, cot)); cliente = true; } catch (e) { fallas.push("cliente: " + String(e).slice(0, 300)); }
  if (fallas.length) console.error("envio", fallas);

  await db.from("impulse_solicitudes").update({
    correo_equipo: equipo ? "enviado" : "error",
    correo_cliente: cliente ? "enviado" : "error",
    error_detalle: fallas.join("\n") || null,
  }).eq("id", fila.id);

  // Si el aviso al equipo falló, la solicitud no llegó a nadie: se informa como error
  // para que el sitio ofrezca WhatsApp o correo. (Queda guardada en la tabla igual.)
  if (!equipo) return json({ ok: false, error: "envio", guardada: true }, 502, origin);
  return json({ ok: true, confirmacion: cliente }, 200, origin);
});
