/* =====================================================================
   IMPULSE STUDIO · PLANES, EXTRAS Y MANTENCIONES
   Datos de la sección «Planes» (#precios), el cotizador y las condiciones.
   Todos los valores son en pesos chilenos (CLP) y son el importe total que paga el cliente.

   - planes: planes de desarrollo web. Se pagan en dos mitades: al comenzar y al aprobar.
     plazo: días hábiles de entrega. Corren desde que se paga la primera mitad y llega todo el material.
     tono: color de la tarjeta ('claro', 'medio' u 'oscuro').
     incluyeExtras: ids de extras que el plan ya trae; en el cotizador
     aparecen como «Incluido» y no se cobran de nuevo.
   - extras: servicios adicionales, agrupados por categoría.
     simple: explicación en palabras simples, para quien no sabe de webs.
     alcance: qué incluye, qué entrega el cliente y qué queda fuera («Qué incluye» y /condiciones/).
     desde: true = precio estimado: se muestra «Desde» y se confirma antes de empezar.
     porUnidad: true = se puede elegir cantidad (+ / −).
     paginasExtra: páginas que el plan trae sobre Landing (para comparar planes).
     requiere: ids de extras que necesita; se agregan solos si el plan no los trae.
     mejora: id del extra que reemplaza. No se pueden elegir los dos; si el plan ya
     trae el básico, se descuenta su valor.
     webActual: servicio para quien ya tiene una web. 'solo' = solo en ese recorrido;
     'tambien' = en los dos (web nueva y web actual).
     costoExterno: gasto que no cobra el estudio; se avisa en todos los resúmenes.
     aLaVista (más abajo): los extras que se ven de entrada; el resto queda en «Ver más».
   - logoGratis: logo sin costo para los primeros clientes. Cuando se llenen los cupos, activo: false,
     ejecutar herramientas/generar.js y catalogo-webpay.cjs, y volver a desplegar enviar-solicitud.
   - aCotizar: lo que se puede pedir para una web que ya existe, sin precio fijo.
   - comparacion: filas de «Comparar planes». true = incluido, false = no incluido,
     { extra: id } = se puede sumar si el plan no lo trae.
   - mantenciones: planes mensuales opcionales.

   Textos bilingües: { es: '…', en: '…' }.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.precios = {
  moneda: "CLP",
  planes: [
    {
      id: "landing",
      nombre: { es: "Impulse Landing", en: "Impulse Landing" },
      precio: 99990,
      plazo: 3,
      tono: "claro",
      para: { es: "Tu negocio en una sola página, clara y bonita, para que te encuentren y te escriban.", en: "Your business on one clear, good-looking page, so people find you and get in touch." },
      destacados: [
        { es: "Una página con hasta 5 secciones", en: "One page with up to 5 sections" },
        { es: "Dominio y hosting por un año", en: "Domain and hosting for one year" },
        { es: "WhatsApp, formulario y Google Maps", en: "WhatsApp, contact form and Google Maps" },
        { es: "2 rondas de modificaciones", en: "2 rounds of revisions" }
      ],
      incluye: [
        { es: "Una página con hasta 5 secciones, por ejemplo: inicio, servicios, nosotros, opiniones y contacto", en: "One page with up to 5 sections, for example: home, services, about, reviews and contact" },
        { es: "Diseño hecho para tu marca, no una plantilla genérica", en: "A design made for your brand, not a generic template" },
        { es: "Se ve bien en celular, tablet y computador", en: "Looks good on phone, tablet and computer" },
        { es: "Dominio (tu dirección web) y hosting (donde vive tu web) por un año", en: "Domain (your web address) and hosting (where your site lives) for one year" },
        { es: "Botón de WhatsApp y formulario de contacto para recibir consultas", en: "WhatsApp button and contact form to receive enquiries" },
        { es: "Mapa de Google para que lleguen a tu local y enlaces a tus redes sociales", en: "Google map so people can find you, plus links to your social media" },
        { es: "Candado de seguridad (HTTPS) y SEO básico para que Google entienda tu web", en: "Security padlock (HTTPS) and basic SEO so Google understands your site" },
        { es: "2 rondas de modificaciones para dejarla a tu gusto", en: "2 rounds of revisions to get it just right" }
      ],
      incluyeExtras: []
    },
    {
      id: "negocio",
      paginasExtra: 4,
      nombre: { es: "Impulse Negocio", en: "Impulse Business" },
      precio: 179990,
      plazo: 5,
      tono: "medio",
      recomendado: true,
      para: { es: "Un sitio completo para mostrar tus productos y cobrar con tarjeta, sin complicarte.", en: "A complete site to show your products and take card payments, without the hassle." },
      destacados: [
        { es: "Todo lo de Landing", en: "Everything in Landing" },
        { es: "Hasta 5 páginas y catálogo de 20 productos", en: "Up to 5 pages and a 20-product catalogue" },
        { es: "Cobro con tarjeta por Webpay", en: "Card payments through Webpay" },
        { es: "3 rondas de modificaciones", en: "3 rounds of revisions" }
      ],
      incluye: [
        { es: "Todo lo que trae Impulse Landing", en: "Everything in Impulse Landing" },
        { es: "Hasta 5 páginas independientes, cada una con su propio enlace", en: "Up to 5 separate pages, each with its own link" },
        { es: "Catálogo con hasta 20 productos, con foto, descripción y precio", en: "Catalogue with up to 20 products, with photo, description and price" },
        { es: "Webpay: tus clientes pagan cada producto o servicio con débito o crédito", en: "Webpay: customers pay for each product or service by debit or credit card" },
        { es: "Google Analytics para saber cuántas personas te visitan y desde dónde", en: "Google Analytics to see how many people visit you and from where" },
        { es: "Animaciones y transiciones suaves que hacen tu web más agradable", en: "Smooth animations and transitions that make your site more pleasant" },
        { es: "3 rondas de modificaciones", en: "3 rounds of revisions" }
      ],
      incluyeExtras: [
        "catalogo",
        "webpay"
      ]
    },
    {
      id: "tienda",
      paginasExtra: 4,
      nombre: { es: "Impulse Prime", en: "Impulse Prime" },
      precio: 299990,
      plazo: 7,
      tono: "oscuro",
      para: { es: "Una tienda online completa: carrito, pagos, pedidos y correos de compra.", en: "A complete online store: cart, payments, orders and purchase emails." },
      destacados: [
        { es: "Todo lo de Negocio", en: "Everything in Business" },
        { es: "Hasta 500 productos: cargamos los primeros 30", en: "Up to 500 products: we upload the first 30" },
        { es: "Carrito con Webpay y control de stock", en: "Cart with Webpay and stock control" },
        { es: "Panel para tus productos y pedidos", en: "Panel for your products and orders" },
        { es: "Capacitación y 4 rondas de modificaciones", en: "Training and 4 rounds of revisions" }
      ],
      incluye: [
        { es: "Todo lo que trae Impulse Negocio", en: "Everything in Impulse Business" },
        { es: "Catálogo con hasta 500 productos: nosotros cargamos los primeros 30 y tú sumas el resto desde tu panel", en: "Catalogue with up to 500 products: we upload the first 30 and you add the rest from your panel" },
        { es: "Carrito de compras: tus clientes juntan varios productos y pagan todo de una vez", en: "Shopping cart: customers gather several products and pay for everything at once" },
        { es: "Webpay conectado al carrito, para pagar con débito o crédito", en: "Webpay connected to the cart, for debit or credit card payments" },
        { es: "Panel administrativo con base de datos: agregas, editas y ordenas tus productos tú mismo", en: "Admin panel with a database: you add, edit and organise your products yourself" },
        { es: "Control de stock: baja solo con cada compra y te avisa cuando algo se agota", en: "Stock control: it goes down by itself with each purchase and warns you when something sells out" },
        { es: "Gestión de pedidos: ves cada compra, su estado y los datos del cliente", en: "Order management: see every purchase, its status and the customer's details" },
        { es: "Correos automáticos de compra para ti y para tu cliente", en: "Automatic purchase emails for you and your customer" },
        { es: "Buscador y filtros para que encuentren rápido lo que buscan", en: "Search and filters so customers quickly find what they want" },
        { es: "Configuración básica de entregas: retiro, zonas y costos de envío", en: "Basic delivery setup: pickup, zones and shipping costs" },
        { es: "Capacitación para que manejes tu tienda sin depender de nadie", en: "Training so you can run your store on your own" },
        { es: "4 rondas de modificaciones", en: "4 rounds of revisions" }
      ],
      incluyeExtras: [
        "catalogo",
        "webpay",
        "carrito",
        "inventario",
        "pedidos",
        "correos",
        "panel"
      ]
    }
  ],
  comparacion: [
    { nombre: { es: "Plazo de entrega", en: "Delivery time" }, landing: { es: "3 días hábiles", en: "3 business days" }, negocio: { es: "5 días hábiles", en: "5 business days" }, tienda: { es: "7 días hábiles", en: "7 business days" } },
    { nombre: { es: "Páginas", en: "Pages" }, landing: { es: "1, con hasta 5 secciones", en: "1, with up to 5 sections" }, negocio: { es: "Hasta 5", en: "Up to 5" }, tienda: { es: "Hasta 5", en: "Up to 5" } },
    { nombre: { es: "Productos", en: "Products" }, landing: { extra: "catalogo" }, negocio: { es: "Catálogo de hasta 20", en: "Catalogue of up to 20" }, tienda: { es: "Hasta 500; cargamos los primeros 30", en: "Up to 500; we upload the first 30" } },
    { nombre: { es: "Dominio y hosting, primer año", en: "Domain and hosting, first year" }, landing: true, negocio: true, tienda: true },
    { nombre: { es: "WhatsApp, formulario y Google Maps", en: "WhatsApp, form and Google Maps" }, landing: true, negocio: true, tienda: true },
    { nombre: { es: "Cobro con tarjeta por Webpay", en: "Card payments through Webpay" }, landing: { extra: "webpay" }, negocio: true, tienda: true },
    { nombre: { es: "Cómo compra tu cliente", en: "How your customer buys" }, landing: { es: "Te escribe o te llama", en: "Messages or calls you" }, negocio: { es: "Paga un producto o servicio a la vez", en: "Pays for one product or service at a time" }, tienda: { es: "Junta varios productos y paga todo junto", en: "Adds several products and pays once" } },
    { nombre: { es: "Carrito de compras", en: "Shopping cart" }, landing: { extra: "carrito" }, negocio: { extra: "carrito" }, tienda: true },
    { nombre: { es: "Control de stock", en: "Stock control" }, landing: { extra: "inventario" }, negocio: { extra: "inventario" }, tienda: true },
    { nombre: { es: "Panel de productos y pedidos", en: "Product and order panel" }, landing: { extra: "pedidos" }, negocio: { extra: "pedidos" }, tienda: true },
    { nombre: { es: "Correos automáticos de compra", en: "Automatic purchase emails" }, landing: { extra: "correos" }, negocio: { extra: "correos" }, tienda: true },
    { nombre: { es: "Logotipo básico", en: "Basic logo" }, landing: { extra: "logo" }, negocio: { extra: "logo" }, tienda: { extra: "logo" } },
    { nombre: { es: "Google Analytics", en: "Google Analytics" }, landing: false, negocio: true, tienda: true },
    { nombre: { es: "Capacitación de uso", en: "Training" }, landing: false, negocio: false, tienda: true },
    { nombre: { es: "Rondas de cambios", en: "Rounds of revisions" }, landing: "2", negocio: "3", tienda: "4" }
  ],
  categorias: [
    {
      id: "diseno",
      nombre: { es: "Diseño", en: "Design" },
      resumen: { es: "Secciones, páginas, logo, animaciones y banners", en: "Sections, pages, logo, animations and banners" }
    },
    {
      id: "comercio",
      nombre: { es: "Vender en línea", en: "Sell online" },
      resumen: { es: "Catálogo, Webpay, carrito, pedidos y despachos", en: "Catalogue, Webpay, cart, orders and deliveries" }
    },
    {
      id: "funciones",
      nombre: { es: "Funciones", en: "Features" },
      resumen: { es: "Reservas, chatbot, otro idioma, cuentas y paneles", en: "Bookings, chatbot, another language, accounts and panels" }
    },
    {
      id: "optimizacion",
      nombre: { es: "Google y velocidad", en: "Google & speed" },
      resumen: { es: "SEO avanzado y migración de contenido", en: "Advanced SEO and content migration" }
    }
  ],
  aLaVista: ["pagina", "logo", "catalogo", "webpay", "productos10", "reservas", "chatbot", "multidioma", "seo", "animaciones"],
  logoGratis: {
    activo: true, extra: "logo", cupos: 5, planes: ["negocio", "tienda"],
    nota: { es: "Logo gratis para los primeros 5 clientes de Negocio y Prime, a cambio de tu permiso para mostrar tu página y un video con tu opinión real.", en: "Free logo for the first 5 Business and Prime clients, in exchange for your permission to show your website and a video with your honest opinion." }
  },
  extras: [
    {
      id: "seccion",
      categoria: "diseno",
      precio: 10000,
      porUnidad: true,
      nombre: { es: "Sección adicional", en: "Extra section" },
      simple: { es: "Un bloque más en tu página, como «Nosotros», «Preguntas» u «Opiniones».", en: "One more block on your page, like \"About us\", \"FAQ\" or \"Reviews\"." },
      alcance: [
        { es: "Un bloque con el texto y las imágenes que nos entregas, en el mismo estilo de tu página.", en: "One block with the text and images you send us, in the same style as your page." },
        { es: "No incluye funciones como formularios, pagos o reservas.", en: "Does not include features such as forms, payments or bookings." }
      ]
    },
    {
      id: "pagina",
      categoria: "diseno",
      precio: 15000,
      porUnidad: true,
      nombre: { es: "Página adicional", en: "Extra page" },
      simple: { es: "Una página aparte dentro de tu sitio, con su propio enlace.", en: "A separate page on your site, with its own link." },
      alcance: [
        { es: "Hasta 4 secciones, con el mismo diseño del sitio y su lugar en el menú.", en: "Up to 4 sections, with the same design as the site and its own place in the menu." },
        { es: "Tú entregas los textos y las fotos.", en: "You provide the texts and photos." }
      ]
    },
    {
      id: "logo",
      categoria: "diseno",
      precio: 10000,
      nombre: { es: "Diseño de logotipo básico", en: "Basic logo design" },
      simple: { es: "El símbolo de tu marca, listo para tu web, redes y local.", en: "Your brand's symbol, ready for your website, social media and shop." },
      alcance: [
        { es: "Una propuesta sencilla y una ronda de ajustes.", en: "One simple proposal and one round of changes." },
        { es: "Recibes los archivos para web e impresión (SVG y PNG), en versión clara y oscura.", en: "You get the files for web and print (SVG and PNG), in light and dark versions." },
        { es: "No incluye manual de marca ni el registro de la marca.", en: "Does not include a brand manual or trademark registration." }
      ]
    },
    {
      id: "animaciones",
      categoria: "diseno",
      precio: 20000,
      nombre: { es: "Animaciones avanzadas", en: "Advanced animations" },
      simple: { es: "Movimientos y efectos al bajar por la página que la hacen memorable.", en: "Motion and effects as you scroll that make the page memorable." },
      alcance: [
        { es: "Hasta 3 animaciones en una página: al bajar, al pasar el mouse o en las imágenes.", en: "Up to 3 animations on one page: on scroll, on hover or on images." },
        { es: "No incluye video ni modelos 3D.", en: "Does not include video or 3D models." }
      ]
    },
    {
      id: "banner",
      categoria: "diseno",
      precio: 10000,
      porUnidad: true,
      nombre: { es: "Banner personalizado", en: "Custom banner" },
      simple: { es: "Una imagen grande para destacar una oferta o novedad.", en: "A large image to highlight an offer or news." },
      alcance: [
        { es: "Un diseño para computador y su versión para celular, con una ronda de ajustes.", en: "One design for desktop and its phone version, with one round of changes." },
        { es: "Tú entregas las fotos y el texto de la oferta.", en: "You provide the photos and the offer text." }
      ]
    },
    {
      id: "catalogo",
      categoria: "comercio",
      precio: 30000,
      nombre: { es: "Catálogo digital básico", en: "Basic digital catalogue" },
      simple: { es: "Una vitrina con tus productos, fotos y precios.", en: "A showcase with your products, photos and prices." },
      alcance: [
        { es: "Hasta 20 productos con foto, nombre, descripción y precio.", en: "Up to 20 products with photo, name, description and price." },
        { es: "Tú entregas las fotos y los datos de cada producto; nosotros los subimos.", en: "You provide the photos and details of each product; we upload them." },
        { es: "Tus clientes preguntan por WhatsApp. Para cobrar en línea, suma Webpay.", en: "Customers ask on WhatsApp. To take payments online, add Webpay." }
      ]
    },
    {
      id: "webpay",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Integración Webpay estándar", en: "Standard Webpay integration" },
      simple: { es: "Que te paguen con tarjeta de débito o crédito. Sirve también en una Landing.", en: "Get paid by debit or credit card. It also works on a Landing." },
      alcance: [
        { es: "Webpay Plus de Transbank, para pagar un producto o servicio a la vez.", en: "Transbank's Webpay Plus, to pay for one product or service at a time." },
        { es: "Incluye las pruebas que pide Transbank para activarlo.", en: "Includes the tests Transbank requires to activate it." },
        { es: "El contrato con Transbank va a tu nombre y sus comisiones se las pagas a ellos.", en: "The Transbank contract is in your name and you pay their fees directly." }
      ]
    },
    {
      id: "carrito",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Carrito de compras", en: "Shopping cart" },
      simple: { es: "Tus clientes juntan varios productos y pagan todo de una vez.", en: "Customers gather several products and pay for everything at once." },
      alcance: [
        { es: "Agregar, quitar, cambiar cantidades y pagar todo junto con Webpay.", en: "Add, remove, change quantities and pay for everything together with Webpay." },
        { es: "Necesita catálogo y Webpay. Si tu plan no los trae, se suman solos.", en: "Needs the catalogue and Webpay. If your plan doesn't include them, they are added automatically." }
      ],
      requiere: [
        "catalogo",
        "webpay"
      ]
    },
    {
      id: "productos10",
      categoria: "comercio",
      precio: 10000,
      porUnidad: true,
      nombre: { es: "Carga de 10 productos adicionales", en: "Upload of 10 extra products" },
      simple: { es: "Subimos 10 productos más, con foto, descripción y precio.", en: "We upload 10 more products, with photo, description and price." },
      alcance: [
        { es: "Subimos 10 productos con las fotos y los datos que nos entregas.", en: "We upload 10 products with the photos and details you send us." },
        { es: "No incluye tomar ni retocar fotos, ni escribir las descripciones.", en: "Does not include taking or editing photos, or writing descriptions." }
      ],
      requiere: [
        "catalogo"
      ]
    },
    {
      id: "inventario",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Gestión de inventario", en: "Inventory management" },
      simple: { es: "Controla cuánto te queda de cada producto y avisa cuando algo se agota.", en: "Keeps track of how many units you have left and warns you when something sells out." },
      alcance: [
        { es: "Un lugar para ver y cambiar cuánto te queda de cada producto, con aviso cuando se agota.", en: "A place to see and change how many units of each product you have left, with a warning when it sells out." },
        { es: "Si vendes con Webpay, el stock baja solo con cada compra.", en: "If you sell with Webpay, stock goes down by itself with each purchase." },
        { es: "No incluye conexión con tu caja u otro sistema.", en: "Does not include connecting to your till or another system." }
      ],
      requiere: [
        "catalogo"
      ]
    },
    {
      id: "pedidos",
      categoria: "comercio",
      precio: 80000,
      nombre: { es: "Gestión de pedidos", en: "Order management" },
      simple: { es: "Un panel para ver, preparar y seguir cada compra.", en: "A panel to view, prepare and follow every order." },
      alcance: [
        { es: "Ves cada compra, los datos de quien compró y cambias su estado.", en: "See every purchase, the buyer's details, and change its status." },
        { es: "No emite boletas ni se conecta con otros sistemas.", en: "Does not issue receipts or connect to other systems." }
      ],
      requiere: [
        "carrito"
      ]
    },
    {
      id: "despacho",
      categoria: "comercio",
      precio: 80000,
      desde: true,
      nombre: { es: "Integración con empresa de despacho", en: "Shipping company integration" },
      simple: { es: "Tu tienda se conecta con la empresa de envíos para calcular y coordinar despachos.", en: "Your store connects with the courier to calculate and arrange deliveries." },
      alcance: [
        { es: "Una empresa de envíos que permita conectarse con tu tienda.", en: "One courier that allows connecting to your store." },
        { es: "La cuenta con esa empresa va a tu nombre y sus tarifas se las pagas a ellos.", en: "The courier account is in your name and you pay their rates directly." },
        { es: "El precio final depende de lo que esa empresa permita. Te lo damos por escrito antes de empezar.", en: "The final price depends on what that courier allows. We give it to you in writing before starting." }
      ],
      requiere: [
        "carrito"
      ]
    },
    {
      id: "webpayMedida",
      categoria: "comercio",
      precio: 100000,
      desde: true,
      nombre: { es: "Integración Webpay a medida", en: "Custom Webpay integration" },
      simple: { es: "Pagos con tarjeta ajustados a tu forma de cobrar. Reemplaza al Webpay estándar.", en: "Card payments adapted to how you charge. Replaces standard Webpay." },
      alcance: [
        { es: "Para cobros que no son un pago simple, como abonos o montos que cambian.", en: "For charges that are not a simple payment, such as deposits or variable amounts." },
        { es: "Depende de lo que permita tu contrato con Transbank.", en: "Depends on what your Transbank contract allows." },
        { es: "Te damos el precio final por escrito antes de empezar.", en: "We give you the final price in writing before starting." }
      ],
      mejora: "webpay"
    },
    {
      id: "reservas",
      categoria: "funciones",
      precio: 40000,
      nombre: { es: "Sistema de reservas", en: "Booking system" },
      simple: { es: "Tus clientes reservan hora o mesa desde la web, sin llamar.", en: "Customers book a time or table online, without calling." },
      alcance: [
        { es: "Un calendario con tus horarios y hasta 5 servicios. Cada reserva te llega por correo.", en: "One calendar with your hours and up to 5 services. Every booking reaches you by email." },
        { es: "No incluye cobrar la reserva ni conectarse con otra agenda.", en: "Does not include charging for the booking or connecting to another calendar." }
      ]
    },
    {
      id: "chatbot",
      categoria: "funciones",
      precio: 20000,
      nombre: { es: "Chatbot básico", en: "Basic chatbot" },
      simple: { es: "Un asistente que responde las preguntas frecuentes a toda hora.", en: "An assistant that answers common questions around the clock." },
      alcance: [
        { es: "Hasta 15 preguntas con respuestas escritas de antemano.", en: "Up to 15 questions with answers written in advance." },
        { es: "No usa inteligencia artificial: si no tiene la respuesta, ofrece tu WhatsApp.", en: "It doesn't use AI: if it doesn't have the answer, it offers your WhatsApp." }
      ]
    },
    {
      id: "correos",
      categoria: "funciones",
      precio: 20000,
      nombre: { es: "Correos automatizados", en: "Automated emails" },
      simple: { es: "Correos que se envían solos: confirmaciones, avisos o recordatorios.", en: "Emails that send themselves: confirmations, notices or reminders." },
      alcance: [
        { es: "Hasta 3 tipos de correo, por ejemplo: aviso para ti, confirmación y recordatorio.", en: "Up to 3 types of email, for example: a notice for you, a confirmation and a reminder." },
        { es: "No incluye campañas masivas.", en: "Does not include mass campaigns." }
      ]
    },
    {
      id: "multidioma",
      categoria: "funciones",
      precio: 15000,
      nombre: { es: "Sitio multidioma", en: "Multilingual site" },
      simple: { es: "Tu web en otro idioma, para turistas o clientes de afuera.", en: "Your site in another language, for tourists or customers abroad." },
      alcance: [
        { es: "Un idioma más para una página de hasta 5 secciones.", en: "One more language for a page with up to 5 sections." },
        { es: "Tú revisas y apruebas la traducción.", en: "You review and approve the translation." },
        { es: "Si tu sitio tiene más páginas, lo cotizamos aparte.", en: "If your site has more pages, we quote it separately." }
      ]
    },
    {
      id: "login",
      categoria: "funciones",
      precio: 40000,
      nombre: { es: "Registro e inicio de sesión", en: "Sign-up and log-in" },
      simple: { es: "Tus clientes crean una cuenta para guardar sus datos.", en: "Customers create an account to save their details." },
      alcance: [
        { es: "Crear una cuenta, entrar y recuperar la contraseña con el correo.", en: "Create an account, log in and recover the password by email." },
        { es: "No incluye entrar con Google ni con redes sociales.", en: "Does not include logging in with Google or social media." }
      ]
    },
    {
      id: "cotizador",
      categoria: "funciones",
      precio: 50000,
      nombre: { es: "Cotizador automático", en: "Automatic quote builder" },
      simple: { es: "Tus clientes calculan un precio solos, como aquí.", en: "Customers work out a price on their own, like here." },
      alcance: [
        { es: "Hasta 20 opciones con precio fijo. El resumen llega a tu WhatsApp o correo.", en: "Up to 20 fixed-price options. The summary reaches your WhatsApp or email." },
        { es: "Si los precios siguen reglas más complejas, lo cotizamos aparte.", en: "If your prices follow more complex rules, we quote it separately." }
      ]
    },
    {
      id: "panel",
      categoria: "funciones",
      precio: 80000,
      desde: true,
      nombre: { es: "Panel administrativo personalizado", en: "Custom admin panel" },
      simple: { es: "Un panel hecho a tu medida para manejar lo que tu negocio necesite.", en: "A panel made for you to manage whatever your business needs." },
      alcance: [
        { es: "El precio depende de los módulos que necesites, como productos, clientes o contenidos.", en: "The price depends on the modules you need, such as products, customers or content." },
        { es: "La cotización detalla cada módulo y su precio antes de empezar.", en: "The quote lists each module and its price before we start." }
      ]
    },
    {
      id: "chatbotIA",
      categoria: "funciones",
      precio: 100000,
      desde: true,
      nombre: { es: "Chatbot con inteligencia artificial", en: "AI chatbot" },
      simple: { es: "Conversa y responde con la información de tu negocio.", en: "Chats and answers with your business information." },
      alcance: [
        { es: "Responde con la información que nos entregas y ofrece hablar con una persona cuando no sabe.", en: "It answers with the information you give us and offers to talk to a person when it doesn't know." },
        { es: "El consumo mensual de la IA se paga aparte, directo al proveedor y con un tope acordado.", en: "Monthly AI usage is paid separately, directly to the provider and with an agreed limit." },
        { es: "Te damos el precio final por escrito antes de empezar.", en: "We give you the final price in writing before starting." }
      ],
      mejora: "chatbot",
      costoExterno: { es: "La instalación del chatbot con IA se paga una sola vez. El consumo mensual de la IA lo pagas directo al proveedor, con un límite de gasto que acordamos contigo.", en: "Setting up the AI chatbot is a one-off payment. You pay the monthly AI usage directly to the provider, with a spending limit we agree with you." }
    },
    {
      id: "seo",
      webActual: "tambien",
      categoria: "optimizacion",
      precio: 40000,
      nombre: { es: "SEO avanzado inicial", en: "Advanced initial SEO" },
      simple: { es: "Preparamos tu web para que Google entienda qué vendes y dónde.", en: "We prepare your site so Google understands what you sell and where." },
      alcance: [
        { es: "Títulos, descripciones, datos del negocio, mapa del sitio y alta en Search Console, hasta 5 páginas.", en: "Titles, descriptions, business data, sitemap and Search Console setup, for up to 5 pages." },
        { es: "Es una preparación técnica inicial. Nadie puede garantizar un lugar en Google.", en: "It is an initial technical setup. Nobody can guarantee a position on Google." },
        { es: "No incluye avisos pagados ni escribir artículos.", en: "Does not include paid ads or writing articles." }
      ]
    },
    {
      id: "auditoria",
      categoria: "optimizacion",
      precio: 15000,
      nombre: { es: "Auditoría web", en: "Website audit" },
      simple: { es: "Revisamos tu web actual y te decimos qué mejorar y por qué.", en: "We review your current site and tell you what to improve and why." },
      alcance: [
        { es: "Miramos cómo se ve en celular, cuánto demora, si se entiende qué vendes y cómo aparece en Google.", en: "We look at how it works on phones, how long it takes, whether it is clear what you sell and how it appears on Google." },
        { es: "Recibes una lista de mejoras ordenada por importancia, para un sitio de hasta 5 páginas.", en: "You get a list of improvements sorted by importance, for a site of up to 5 pages." },
        { es: "No incluye hacer los arreglos.", en: "Does not include making the fixes." }
      ],
      webActual: "solo"
    },
    {
      id: "velocidad",
      categoria: "optimizacion",
      precio: 30000,
      desde: true,
      nombre: { es: "Optimización de velocidad", en: "Speed optimisation" },
      simple: { es: "Para una web que ya tienes: la dejamos más rápida.", en: "For a site you already have: we make it faster." },
      alcance: [
        { es: "Aligeramos imágenes, código y carga inicial, y te mostramos la medición de antes y de después.", en: "We lighten images, code and initial load, and show you the measurement before and after." },
        { es: "No prometemos una nota exacta: depende de cómo está hecha tu web.", en: "We don't promise an exact score: it depends on how your site is built." },
        { es: "Te damos el precio final por escrito antes de empezar.", en: "We give you the final price in writing before starting." }
      ],
      webActual: "solo"
    },
    {
      id: "migracion",
      categoria: "optimizacion",
      precio: 30000,
      desde: true,
      nombre: { es: "Migración de sitio web", en: "Website migration" },
      simple: { es: "Pasamos tu web actual a una nueva sin perder contenido.", en: "We move your current site to a new one without losing content." },
      alcance: [
        { es: "Pasamos textos, imágenes y páginas.", en: "We move texts, images and pages." },
        { es: "Las tiendas, bases de datos, correos y otras plataformas se evalúan aparte.", en: "Stores, databases, email and other platforms are assessed separately." },
        { es: "Necesitamos acceso a tu sitio actual y a tu dominio.", en: "We need access to your current site and domain." }
      ],
      webActual: "tambien"
    }
  ],
  aCotizar: {
    nombre: { es: "Mejoras o funciones nuevas", en: "Improvements or new features" },
    simple: { es: "Rediseño, reservas, Webpay u otra cosa. El precio depende de cómo está hecha tu web: te lo damos por escrito antes de empezar.", en: "Redesign, bookings, Webpay or something else. The price depends on how your site is built: we give it to you in writing before starting." }
  },
  mantenciones: [
    {
      id: "basica",
      nombre: { es: "Básica", en: "Basic" },
      precio: 15000,
      incluye: [
        { es: "Revisión mensual de que tu sitio funcione", en: "Monthly check that your site works" },
        { es: "Revisión de formularios y enlaces", en: "Check of forms and links" },
        { es: "Copias de seguridad, cuando tu sitio las necesite", en: "Backups, when your site needs them" },
        { es: "Hasta 30 minutos de cambios de contenido al mes", en: "Up to 30 minutes of content changes a month" }
      ]
    },
    {
      id: "media",
      nombre: { es: "Media", en: "Standard" },
      precio: 30000,
      incluye: [
        { es: "Todo lo de Básica", en: "Everything in Basic" },
        { es: "Revisión de velocidad y rendimiento", en: "Speed and performance check" },
        { es: "Hasta 1 hora de cambios al mes por WhatsApp", en: "Up to 1 hour of changes a month, by WhatsApp" },
        { es: "Renovación de dominio y hosting incluida", en: "Domain and hosting renewal included" },
        { es: "Resumen mensual de visitas", en: "Monthly summary of visits" }
      ]
    },
    {
      id: "completa",
      nombre: { es: "Completa", en: "Full" },
      precio: 60000,
      incluye: [
        { es: "Todo lo de Media", en: "Everything in Standard" },
        { es: "Soporte prioritario: tu solicitud se atiende antes que las de los otros planes", en: "Priority support: your request is handled before those of the other plans" },
        { es: "Hasta 2 horas de cambios al mes", en: "Up to 2 hours of changes a month" }
      ]
    }
  ],
  /* Vale para las tres mantenciones */
  mantencionNota: { es: "Las horas que no uses no se acumulan. Lo nuevo, o lo que pase de ese tiempo, se cotiza aparte. La terminas cuando quieras.", en: "Unused time does not roll over. Anything new, or beyond that time, is quoted separately. You can stop whenever you like." },
  /* Resumen bajo la cotización. El texto completo está en config/legales.js (página /condiciones/) */
  condiciones: [
    { es: "Pagas la mitad para comenzar y la otra mitad, por transferencia, cuando apruebas el resultado.", en: "You pay half to start and the other half, by bank transfer, when you approve the result." },
    { es: "El plazo de tu plan corre desde que pagas la primera mitad y nos mandas todo tu material.", en: "Your plan's delivery time runs from when you pay the first half and send us all your material.", soloPlan: true },
    { es: "El precio que ves es el total que pagas, en pesos chilenos.", en: "The price you see is the total you pay, in Chilean pesos." },
    { es: "Los planes y extras se pagan una vez. La mantención es mensual, opcional y sin permanencia.", en: "Plans and add-ons are paid for once. Maintenance is monthly, optional and has no minimum term." },
    { es: "El dominio queda a tu nombre. Dominio y hosting vienen por un año, y antes de contratar te decimos cuánto cuesta renovarlos. Con mantención Media o Completa, la renovación va incluida.", en: "The domain is in your name. Domain and hosting come for one year, and we tell you the renewal cost before you sign up. With Standard or Full maintenance, renewal is included.", soloPlan: true },
    { es: "Las comisiones de Webpay y otros servicios externos los cobra cada proveedor.", en: "Webpay fees and other external services are charged by each provider." },
    { es: "Después de la entrega tienes 60 días de garantía técnica.", en: "After delivery you have a 60-day technical warranty." }
  ],
  /* Pago de la primera mitad con Webpay Plus. La segunda se paga por transferencia.
     modo: 'apagado' | 'servidor'. En 'servidor', Supabase habilita el botón solo
     con WEBPAY_MODE=live y una validación de $50 aprobada para el comercio.
     cuotas: se muestran solo con activo: true y Webpay en producción, y solo si tu contrato
     con Transbank las tiene habilitadas. sinInteres: true solo si Transbank las ofrece así. */
  pago: {
    webpay: {
      modo: "servidor",
      cuotas: { activo: false, maximo: 3, sinInteres: true }
    }
  }
};
