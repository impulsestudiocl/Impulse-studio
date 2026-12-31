// =====================================================================
// IMPULSE STUDIO · Edge Function «enviar-solicitud»
// Recibe el formulario del sitio, lo guarda en public.impulse_solicitudes
// y envía dos correos: el aviso al equipo y la copia a la persona.
//
// Si viene una cotización armada en el sitio, la vuelve a calcular con su
// propia lista de precios. Cuando coincide, le da un número (IS-XXXXX) y la
// guarda: de ahí lee la función «webpay» el monto que se paga. Una cotización
// guardada mantiene su precio aunque después cambie la lista.
//
// También la llama «webpay», con { pago: orden }, para enviar el comprobante
// cuando Transbank confirma un pago.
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

const SITIO = "https://impulsestudio.cl";
const CORREO_OFICIAL = "contacto@impulsestudio.cl"; // el que ven los clientes y recibe los avisos
const CUENTA_GMAIL = "impulse.studio.cl@gmail.com"; // cuenta que envía por Gmail (no cambiar sin cambiar la contraseña de aplicación)
const WHATSAPP_VISIBLE = "+56 9 9943 8916";
const WHATSAPP_URL = "https://wa.me/56999438916";
const PROVEEDOR = env("CORREO_PROVEEDOR").toLowerCase();
const EQUIPO = env("CORREO_EQUIPO", CORREO_OFICIAL);
const ORIGENES = env(
  "ORIGENES_PERMITIDOS",
  SITIO,
).split(",").map((s) => s.trim().replace(/\/$/, "")).filter(Boolean);

// Límites anti-abuso (por hora / por día)
const MAX_POR_IP_HORA = 5;
const MAX_POR_CORREO_HORA = 3;
const MAX_GLOBAL_DIA = 150; // muy por debajo del límite diario de Gmail
const MIN_TIEMPO_MS = 3000; // nadie lee, escribe y envía en menos que esto: es un robot
const MIN_REPETIDA = 10; // la misma solicitud dentro de estos minutos no se vuelve a enviar

const CLAVE = env("SUPABASE_SERVICE_ROLE_KEY");
const db = createClient(env("SUPABASE_URL"), CLAVE, {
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
    {"id":"landing","es":"Impulse Landing","en":"Impulse Landing","precio":99990,"incluye":[],"gratis":[]},
    {"id":"negocio","es":"Impulse Negocio","en":"Impulse Business","precio":179990,"incluye":["catalogo","webpay"],"gratis":["logo"]},
    {"id":"tienda","es":"Impulse Prime","en":"Impulse Prime","precio":299990,"incluye":["catalogo","webpay","carrito","inventario","pedidos","correos","panel"],"gratis":["logo"]},
  ],
  extras: [
    {"id":"seccion","es":"Sección adicional","en":"Extra section","precio":10000,"max":20,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"pagina","es":"Página adicional","en":"Extra page","precio":15000,"max":20,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"logo","es":"Diseño de logotipo básico","en":"Basic logo design","precio":10000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"animaciones","es":"Animaciones avanzadas","en":"Advanced animations","precio":20000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"banner","es":"Banner personalizado","en":"Custom banner","precio":10000,"max":20,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"catalogo","es":"Catálogo digital básico","en":"Basic digital catalogue","precio":30000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"webpay","es":"Integración Webpay estándar","en":"Standard Webpay integration","precio":50000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"carrito","es":"Carrito de compras","en":"Shopping cart","precio":50000,"max":1,"desde":false,"requiere":["catalogo","webpay"],"mejora":"","web":""},
    {"id":"productos10","es":"Carga de 10 productos adicionales","en":"Upload of 10 extra products","precio":10000,"max":20,"desde":false,"requiere":["catalogo"],"mejora":"","web":""},
    {"id":"inventario","es":"Gestión de inventario","en":"Inventory management","precio":50000,"max":1,"desde":false,"requiere":["catalogo"],"mejora":"","web":""},
    {"id":"pedidos","es":"Gestión de pedidos","en":"Order management","precio":80000,"max":1,"desde":false,"requiere":["carrito"],"mejora":"","web":""},
    {"id":"despacho","es":"Integración con empresa de despacho","en":"Shipping company integration","precio":80000,"max":1,"desde":true,"requiere":["carrito"],"mejora":"","web":""},
    {"id":"webpayMedida","es":"Integración Webpay a medida","en":"Custom Webpay integration","precio":100000,"max":1,"desde":true,"requiere":[],"mejora":"webpay","web":""},
    {"id":"reservas","es":"Sistema de reservas","en":"Booking system","precio":40000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"chatbot","es":"Chatbot básico","en":"Basic chatbot","precio":20000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"correos","es":"Correos automatizados","en":"Automated emails","precio":20000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"multidioma","es":"Sitio multidioma","en":"Multilingual site","precio":15000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"login","es":"Registro e inicio de sesión","en":"Sign-up and log-in","precio":40000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"cotizador","es":"Cotizador automático","en":"Automatic quote builder","precio":50000,"max":1,"desde":false,"requiere":[],"mejora":"","web":""},
    {"id":"panel","es":"Panel administrativo personalizado","en":"Custom admin panel","precio":80000,"max":1,"desde":true,"requiere":[],"mejora":"","web":""},
    {"id":"chatbotIA","es":"Chatbot con inteligencia artificial","en":"AI chatbot","precio":100000,"max":1,"desde":true,"requiere":[],"mejora":"chatbot","web":""},
    {"id":"seo","es":"SEO avanzado inicial","en":"Advanced initial SEO","precio":40000,"max":1,"desde":false,"requiere":[],"mejora":"","web":"tambien"},
    {"id":"auditoria","es":"Auditoría web","en":"Website audit","precio":15000,"max":1,"desde":false,"requiere":[],"mejora":"","web":"solo"},
    {"id":"velocidad","es":"Optimización de velocidad","en":"Speed optimisation","precio":30000,"max":1,"desde":true,"requiere":[],"mejora":"","web":"solo"},
    {"id":"migracion","es":"Migración de sitio web","en":"Website migration","precio":30000,"max":1,"desde":true,"requiere":[],"mejora":"","web":"tambien"},
  ],
  mantenciones: [
    {"id":"basica","es":"Básica","en":"Basic","precio":15000},
    {"id":"media","es":"Media","en":"Standard","precio":30000},
    {"id":"completa","es":"Completa","en":"Full","precio":60000},
  ],
  aCotizar: {"es":"Mejoras o funciones nuevas","en":"Improvements or new features"},
  notaGratis: {"es":"Logo gratis para los primeros 5 clientes de Negocio y Prime, a cambio de tu permiso para mostrar tu página y un video con tu opinión real.","en":"Free logo for the first 5 Business and Prime clients, in exchange for your permission to show your website and a video with your honest opinion."},
};
// CATALOGO:fin
type Nombre = { es: string; en: string };
type Item = Nombre & { id: string; precio: number };
type Catalogo = {
  planes: (Item & { incluye: string[]; gratis: string[] })[];
  extras: (Item & { max: number; desde: boolean; requiere: string[]; mejora: string; web: string })[];
  mantenciones: Item[];
  aCotizar: Nombre; notaGratis: Nombre;
};
type Linea = Nombre & { id: string; monto: number | null; desde: boolean }; // monto null = por cotizar
type Cotizacion = {
  lineas: Linea[]; total: number;
  desde: boolean; pendiente: boolean; mensual: Item | null;
  pagable: boolean; // se puede pagar en línea: un plan nuevo con precio fijo
};

/* Devuelve null si algo no calza con la lista de precios. La solicitud se recibe igual y el equipo lo ve en su correo.
   coincide: la página mostró el mismo total que se calculó aquí. */
function cotizar(v: unknown): { cot: Cotizacion; coincide: boolean } | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const actual = o.modo === "actual";
  const plan = actual ? undefined : CATALOGO.planes.find((p) => p.id === o.plan);
  if (!actual && !plan) return null;
  const extras = (o.extras && typeof o.extras === "object" && !Array.isArray(o.extras) ? o.extras : {}) as Record<string, unknown>;
  const elegido = (id: string) => Object.hasOwn(extras, id);
  const incluido = (id: string) => !!plan?.incluye.includes(id);
  // Un requisito se cumple con el plan, con el extra básico o con su versión mejorada
  const cumple = (id: string) => incluido(id) || elegido(id) || CATALOGO.extras.some((x) => x.mejora === id && elegido(x.id));
  if (Object.keys(extras).some((id) => !CATALOGO.extras.some((x) => x.id === id))) return null;
  const lineas: Linea[] = plan ? [{ id: plan.id, es: plan.es, en: plan.en, monto: plan.precio, desde: false }] : [];
  for (const x of CATALOGO.extras) {
    if (!elegido(x.id)) continue;
    const n = extras[x.id];
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > x.max) return null;
    if (actual ? !x.web : x.web === "solo") return null;
    if (incluido(x.id) || (x.mejora && elegido(x.mejora)) || !x.requiere.every(cumple)) return null;
    // Una mejora sobre algo que el plan ya trae cuesta solo la diferencia
    const basico = x.mejora && incluido(x.mejora) ? CATALOGO.extras.find((y) => y.id === x.mejora)!.precio : 0;
    const veces = n > 1 ? ` × ${n}` : "";
    lineas.push({ id: x.id, es: x.es + veces, en: x.en + veces, monto: plan?.gratis.includes(x.id) ? 0 : (x.precio - basico) * n, desde: x.desde });
  }
  const pendiente = actual && o.porCotizar === true;
  if (pendiente) lineas.push({ id: "pedir", ...CATALOGO.aCotizar, monto: null, desde: false });
  if (!lineas.length) return null;
  const mensual = (!actual && CATALOGO.mantenciones.find((c) => c.id === o.mantencion)) || null;
  if (o.mantencion && !mensual) return null;
  const total = lineas.reduce((s, l) => s + (l.monto ?? 0), 0), desde = lineas.some((l) => l.desde);
  const fijo = total > 0 && !desde && !pendiente;
  return {
    cot: { lineas, total, desde, pendiente, mensual, pagable: fijo && !actual },
    coincide: o.total === total && (o.mensual ?? 0) === (mensual?.precio ?? 0),
  };
}

/* Número de la cotización. Sin letras ni cifras que se confundan al dictarlas (0, O, 1, I). */
const LETRAS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const nuevoFolio = () => "IS-" + Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) => LETRAS[n % 32]).join("");
/* La dirección de la cotización lleva su identificador después de #: no llega a los registros del servidor */
const enlace = (id: string, en: boolean, prueba = false) =>
  `${SITIO}/cotizacion/${en || prueba ? "?" + [en ? "lang=en" : "", prueba ? "webpay=test" : ""].filter(Boolean).join("&") : ""}#${id}`;

const peso = (n: number, en: boolean) => en ? "CLP " + n.toLocaleString("en-US") : "$" + n.toLocaleString("es-CL");
type Filas = [string, string][];
/* Mismas filas y mismos nombres que el resumen del sitio (assets/js/precios.js) */
function filasCotizacion(c: Cotizacion, en: boolean): Filas {
  const valor = (n: number | null, desde: boolean) => n === null ? (en ? "to be quoted" : "por cotizar") : n === 0 ? (en ? "Free" : "Gratis") : (desde ? (en ? "from " : "desde ") : "") + peso(n, en);
  const filas: Filas = c.lineas.map((l) => [en ? l.en : l.es, valor(l.monto, l.desde)]);
  filas.push([
    c.desde ? (en ? "Estimated total" : "Total estimado") : c.total && c.pendiente ? "Subtotal" : "Total",
    valor(c.total || null, c.desde),
  ]);
  // La misma cuenta que hace «webpay» al cobrar
  if (c.total && !c.desde && !c.pendiente) {
    const hoy = Math.floor(c.total / 2);
    filas.push([en ? "To start" : "Para comenzar", peso(hoy, en)], [en ? "When you approve the result, by bank transfer" : "Al aprobar el resultado, por transferencia", peso(c.total - hoy, en)]);
  }
  if (c.mensual) filas.push([en ? `${c.mensual.en} maintenance, separate from the total` : `Mantención ${c.mensual.es}, aparte del total`, peso(c.mensual.precio, en) + (en ? " a month" : " al mes")]);
  return filas;
}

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
const enTexto = (filas: Filas) => filas.map(([k, v]) => `${k}: ${v}`).join("\n");
const tabla = (filas: Filas) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;margin:0 0 16px;border-collapse:collapse">${filas.map(([k, v]) =>
    `<tr><td style="padding:7px 12px 7px 0;border-bottom:1px solid #dedbd0;vertical-align:top">${esc(k)}</td><td style="padding:7px 0;border-bottom:1px solid #dedbd0;text-align:right;font-weight:600;vertical-align:top">${esc(v)}</td></tr>`).join("")}</table>`;
const parrafo = (t: string) => `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">${esc(t)}</p>`;
const chico = (t: string) => `<p style="font-size:12px;line-height:1.5;color:#575b51;margin:0">${esc(t)}</p>`;
const boton = (url: string, t: string) =>
  `<p style="margin:0 0 18px"><a href="${esc(url)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#12801a;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none">${esc(t)}</a></p>`;
const bloque = (t: string) =>
  `<pre style="white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:14px;line-height:1.55;background:#f3f1ea;border-radius:6px;padding:14px;margin:0 0 14px">${esc(t)}</pre>`;
/* Un correo por partes: cada una en texto y en HTML */
type Parte = [texto: string, html: string];
const correo = (c: { para: string; asunto: string; titulo: string; responderA: string }, partes: (Parte | false)[]): Correo => {
  const p = partes.filter((x): x is Parte => !!x);
  return { para: c.para, responderA: c.responderA, asunto: c.asunto.slice(0, 180), texto: [c.titulo, ...p.map((x) => x[0])].join("\n\n"), html: marco(esc(c.titulo), p.map((x) => x[1]).join("\n")) };
};
const frase = (t: string): Parte => [t, parrafo(t)];
const conCondiciones = (t: string, en: boolean, ancla = ""): Parte => {
  const url = `${SITIO}/condiciones/${en ? "?lang=en" : ""}${ancla}`;
  return [`${t} ${url}`, `<p style="font-size:14px;line-height:1.6;margin:0 0 16px">${esc(t)} <a href="${url}" style="color:#0d6614">impulsestudio.cl/condiciones</a></p>`];
};

type Guardada = { id: string; folio: string | null; cotizacion: Cotizacion | null };

function correoEquipo(s: Registro, g: Guardada, armada: boolean, coincide: boolean): Correo {
  const datos = ([
    ["Cotización", g.folio ?? ""], ["Nombre", s.nombre], ["Correo", s.correo], ["WhatsApp", s.telefono ?? ""],
    ["Pide", s.servicio ?? ""], ["Idioma", s.idioma === "en" ? "Inglés" : ""],
  ] as Filas).filter(([, v]) => v);
  // Sin número: la página mostró algo que no calza con nuestra lista. Se avisa antes de responder.
  const aviso = !armada || coincide ? "" : "Ojo: la cotización que vio esta persona no coincide con la lista de precios del servidor, así que no se le dio número. Revísala antes de responder.";
  const cot = g.cotizacion ? filasCotizacion(g.cotizacion, false) : [];
  return correo({ para: EQUIPO, responderA: s.correo, titulo: `Nueva solicitud de ${s.nombre}`, asunto: ["Nueva solicitud", g.folio, s.nombre, s.servicio].filter(Boolean).join(" · ") }, [
    [enTexto(datos), tabla(datos)],
    !!aviso && [aviso, `<p style="font-size:14px;margin:0 0 16px;color:#a02c17;font-weight:600">${aviso}</p>`],
    cot.length > 0 && [enTexto(cot), tabla(cot)],
    !!g.folio && [enlace(g.id, false), boton(enlace(g.id, false), "Ver la cotización")],
    [s.resumen, bloque(s.resumen)],
    ["Responde este correo para escribirle directamente. ID: " + g.id, chico("Responde este correo para escribirle directamente. ID: " + g.id)],
  ]);
}

/* Mensaje fijo: no repite nombre ni texto escrito en el formulario. Así nadie puede usar este correo
   para enviar contenido propio a la dirección de otra persona. La cotización sí va, porque sus nombres
   y precios salen de nuestra lista. */
function correoCliente(s: Registro, g: Guardada): Correo {
  const en = s.idioma === "en", c = g.folio ? g.cotizacion : null, url = enlace(g.id, en);
  const titulo = c ? (en ? `Your quote ${g.folio}` : `Tu cotización ${g.folio}`) : en ? "We received your request" : "Recibimos tu solicitud";
  const pagar = !!c?.pagable && env("WEBPAY_MODE") === "live";
  const filas = c ? filasCotizacion(c, en) : [];
  return correo({ para: s.correo, responderA: EQUIPO, titulo, asunto: `${titulo} · Impulse Studio` }, [
    frase(en ? "Hi," : "Hola:"),
    frase(en
      ? "Thanks for writing to Impulse Studio. We received your request and will reply personally by email or WhatsApp."
      : "Gracias por escribir a Impulse Studio. Recibimos tu solicitud y te responderemos personalmente por correo o WhatsApp."),
    !!c && [enTexto(filas), tabla(filas)],
    !!c?.lineas.some((l) => l.monto === 0) && frase(en ? CATALOGO.notaGratis.en : CATALOGO.notaGratis.es),
    !!c && [(en ? "See your quote: " : "Ver tu cotización: ") + url, boton(url, en ? "See my quote" : "Ver mi cotización")],
    pagar && frase(en ? "If you like, you can also pay the first half there with Webpay." : "Si quieres, ahí también puedes pagar la primera mitad con Webpay."),
    !!c && conCondiciones(en
      ? "We confirm the scope, the final price and the delivery date in writing before starting. Our terms:"
      : "Antes de empezar te confirmamos por escrito qué incluye, el precio final y la fecha de entrega. Nuestras condiciones:", en),
    frase(en
      ? `If you need to add something, just reply to this email or write to us on WhatsApp (${WHATSAPP_VISIBLE}).`
      : `Si quieres agregar algo, responde este correo o escríbenos por WhatsApp (${WHATSAPP_VISIBLE}).`),
    [
      en ? "You received this message because you used the form on our website. If it wasn't you, you can ignore it." : "Recibes este mensaje porque usaste el formulario de nuestro sitio. Si no fuiste tú, puedes ignorarlo.",
      chico(en ? "You received this message because you used the form on our website. If it wasn't you, you can ignore it." : "Recibes este mensaje porque usaste el formulario de nuestro sitio. Si no fuiste tú, puedes ignorarlo."),
    ],
  ]);
}

// ---------- comprobante de un pago con Webpay ----------
type Pago = {
  buy_order: string; amount: number; live: boolean; solicitud_id: string | null; cart: { balance?: number } | null;
  authorization: string | null; paid_at: string | null; installments: number; payment_type: string | null; card_last4: string | null;
};
const SIN_INTERES = { es: "Crédito, cuotas sin interés", en: "Credit, interest-free instalments" };
const TIPOS_PAGO: Record<string, Nombre> = {
  VD: { es: "Débito", en: "Debit" }, VP: { es: "Prepago", en: "Prepaid" }, VN: { es: "Crédito, sin cuotas", en: "Credit, no instalments" }, VC: { es: "Crédito, en cuotas", en: "Credit, in instalments" },
  SI: SIN_INTERES, S2: SIN_INTERES, NC: SIN_INTERES,
};
/* Mismas filas y nombres que el comprobante de la página (assets/js/cotizacion.js) */
function filasPago(p: Pago, folio: string, en: boolean): Filas {
  const tipo = TIPOS_PAGO[p.payment_type ?? ""];
  return ([
    [en ? "Merchant" : "Comercio", "Impulse Studio SpA"],
    [en ? "Quote" : "Cotización", folio],
    [en ? "Amount paid" : "Monto pagado", peso(p.amount, en)],
    [en ? "Due when you approve the result, by bank transfer" : "Queda por pagar al aprobar, por transferencia", p.cart?.balance ? peso(p.cart.balance, en) : ""],
    [en ? "Payment type" : "Tipo de pago", tipo ? (en ? tipo.en : tipo.es) : ""],
    [en ? "Instalments" : "Cuotas", p.installments > 1 ? String(p.installments) : ""],
    [en ? "Card" : "Tarjeta", p.card_last4 ? (en ? "ending in " : "terminada en ") + p.card_last4 : ""],
    [en ? "Date" : "Fecha", p.paid_at ? new Date(p.paid_at).toLocaleString(en ? "en-US" : "es-CL", { dateStyle: "long", timeStyle: "short", timeZone: "America/Santiago" }) : ""],
    [en ? "Authorization code" : "Código de autorización", p.authorization ?? ""],
    [en ? "Order number" : "Orden de compra", p.buy_order],
  ] as Filas).filter(([, v]) => v);
}
async function avisarPago(orden: string): Promise<boolean> {
  const { data: p } = await db.from("impulse_webpay").select("*").eq("buy_order", orden).eq("state", "paid").maybeSingle();
  if (!p?.solicitud_id) return false;
  const { data: s } = await db.from("impulse_solicitudes").select("*").eq("id", p.solicitud_id).maybeSingle();
  if (!s) return false;
  const mitad = !!p.cart?.balance; // los pagos anteriores al 50/50 fueron por el total
  const en = s.idioma === "en", prueba = p.live ? "" : "[Prueba] ", url = enlace(s.id, en, !p.live);
  const sinCobro = (ingles: boolean): Parte | false => !p.live && frase(ingles ? "This is a test: no charge was made." : "Es una prueba: no se hizo ningún cobro.");
  const quien = ([["Nombre", s.nombre], ["Correo", s.correo], ["WhatsApp", s.telefono ?? ""], ["Pide", s.servicio ?? ""]] as Filas).filter(([, v]) => v);
  const envios = await Promise.allSettled([
    enviar(correo({ para: EQUIPO, responderA: s.correo, titulo: `${s.nombre} pagó ${mitad ? "la primera mitad" : "su cotización"}`, asunto: `${prueba}Pago recibido · ${s.folio} · ${peso(p.amount, false)} · ${s.nombre}` }, [
      sinCobro(false),
      [enTexto(quien), tabla(quien)],
      [enTexto(filasPago(p, s.folio, false)), tabla(filasPago(p, s.folio, false))],
      [enlace(s.id, false, !p.live), boton(enlace(s.id, false, !p.live), "Ver la cotización")],
    ])),
    enviar(correo({ para: s.correo, responderA: EQUIPO, titulo: en ? "We received your payment" : "Recibimos tu pago", asunto: `${prueba}${en ? "We received your payment" : "Recibimos tu pago"} · ${s.folio} · Impulse Studio` }, [
      sinCobro(en),
      frase(en ? "Hi," : "Hola:"),
      frase(en
        ? `We received ${mitad ? "the first half" : "the payment"} for your project. We will write to you to agree on the delivery date in writing and ask for your texts, photos and access details.${mitad ? " Your plan's delivery time starts running once we have all your material." : ""}`
        : `Recibimos ${mitad ? "la primera mitad" : "el pago"} de tu proyecto. Te escribiremos para dejar por escrito la fecha de entrega y pedirte tus textos, fotos y accesos.${mitad ? " El plazo de tu plan empieza a correr cuando tengamos todo tu material." : ""}`),
      [enTexto(filasPago(p, s.folio, en)), tabla(filasPago(p, s.folio, en))],
      [(en ? "See your quote and receipt: " : "Ver tu cotización y comprobante: ") + url, boton(url, en ? "See my quote" : "Ver mi cotización")],
      conCondiciones(en ? "If you change your mind, this is your right of withdrawal:" : "Si te arrepientes, este es tu derecho a retracto:", en, "#retracto"),
      frase(en ? `Any questions? Reply to this email or write to us on WhatsApp (${WHATSAPP_VISIBLE}).` : `¿Tienes dudas? Responde este correo o escríbenos por WhatsApp (${WHATSAPP_VISIBLE}).`),
    ])),
  ]);
  envios.forEach((e, i) => { if (e.status === "rejected") console.error("comprobante", orden, i ? "cliente" : "equipo", String(e.reason).slice(0, 300)); });
  return envios.every((e) => e.status === "fulfilled");
}

type Registro = {
  tipo: "rapida"; // la tabla lo pide; antes había también un formulario detallado
  nombre: string; correo: string; telefono: string | null; servicio: string | null; resumen: string;
  idioma: "es" | "en"; pagina: string | null; ip_hash: string;
};

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "metodo" }, 405, origin);
  // «webpay» llama sin origen y con la clave de servicio, que solo existe en Supabase
  const interno = !origin && !!CLAVE && await sha256(req.headers.get("authorization") ?? "") === await sha256("Bearer " + CLAVE);
  if (!interno && !ORIGENES.includes((origin ?? "").replace(/\/$/, ""))) return json({ ok: false, error: "origen" }, 403, origin);

  const crudo = await req.text();
  if (crudo.length > 20000) return json({ ok: false, error: "tamano" }, 413, origin);
  let b: Record<string, unknown>;
  try { b = JSON.parse(crudo); } catch { return json({ ok: false, error: "formato" }, 400, origin); }
  if (interno) { const ok = await avisarPago(unaLinea(b.pago, 40)); return json({ ok }, ok ? 200 : 502, origin); }

  // Trampas para robots: un campo oculto que una persona nunca completa y un envío imposible de rápido.
  // Se responde error, no éxito: si le pasara a una persona, el sitio le ofrece reintentar o WhatsApp.
  if (limpio(b.sitio_web, 200)) return json({ ok: false, error: "robot" }, 400, origin);
  if (typeof b.tiempo === "number" && b.tiempo < MIN_TIEMPO_MS) return json({ ok: false, error: "robot" }, 400, origin);

  const s: Registro = {
    tipo: "rapida",
    nombre: unaLinea(b.nombre, 120),
    correo: unaLinea(b.correo, 254).toLowerCase(),
    telefono: unaLinea(b.telefono, 40) || null,
    servicio: unaLinea(b.servicio, 300) || null,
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
    const { data: previas, error: errPrev } = await db.from("impulse_solicitudes").select("id,folio,cotizacion,resumen,correo_cliente")
      .eq("correo", s.correo).eq("correo_equipo", "enviado").gte("creado_en", new Date(Date.now() - MIN_REPETIDA * 60_000).toISOString());
    if (errPrev) throw errPrev;
    const igual = (previas ?? []).find((p: { resumen: string }) => p.resumen === s.resumen);
    if (igual) return json({ ok: true, repetida: true, confirmacion: igual.correo_cliente === "enviado", cotizacion: publica(igual) }, 200, origin);
  } catch (e) {
    console.error("conteo", e);
    return json({ ok: false, error: "servidor" }, 500, origin);
  }

  const armada = !!b.seleccion, calculo = cotizar(b.seleccion), coincide = !!calculo?.coincide;
  let g: Guardada | null = null;
  for (let intento = 0; intento < 5 && !g; intento++) {
    const { data, error } = await db.from("impulse_solicitudes")
      .insert({ ...s, folio: coincide ? nuevoFolio() : null, cotizacion: coincide ? calculo!.cot : null }).select("id,folio,cotizacion").single();
    if (data) g = data;
    else if (error?.code !== "23505") { console.error("insertar", error); break; } // 23505: ese número ya existe, se prueba con otro
  }
  if (!g) return json({ ok: false, error: "servidor" }, 500, origin);

  let equipo = false, cliente = false;
  const fallas: string[] = [];
  try { await enviar(correoEquipo(s, g, armada, coincide)); equipo = true; } catch (e) { fallas.push("equipo: " + String(e).slice(0, 300)); }
  try { await enviar(correoCliente(s, g)); cliente = true; } catch (e) { fallas.push("cliente: " + String(e).slice(0, 300)); }
  if (fallas.length) console.error("envio", fallas);

  await db.from("impulse_solicitudes").update({
    correo_equipo: equipo ? "enviado" : "error",
    correo_cliente: cliente ? "enviado" : "error",
    error_detalle: fallas.join("\n") || null,
  }).eq("id", g.id);

  // Si el aviso al equipo falló, la solicitud no llegó a nadie: se informa como error
  // para que el sitio ofrezca WhatsApp o correo. (Queda guardada en la tabla igual.)
  if (!equipo) return json({ ok: false, error: "envio", guardada: true }, 502, origin);
  return json({ ok: true, confirmacion: cliente, cotizacion: publica(g) }, 200, origin);
});

/* Lo que el sitio necesita para mostrar el número y enlazar la cotización */
function publica(g: Guardada) {
  return g.folio ? { id: g.id, folio: g.folio, pagable: !!g.cotizacion?.pagable } : null;
}
