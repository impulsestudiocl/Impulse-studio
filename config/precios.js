/* =====================================================================
   IMPULSE STUDIO · PLANES, EXTRAS Y MANTENCIONES
   Datos del cotizador interactivo de la sección «Precios» (#precios).
   Todos los valores son en pesos chilenos (CLP) y son precios totales, con impuestos incluidos.

   - planes: planes de desarrollo web (pago único).
     tono: color de la tarjeta ('claro', 'medio' u 'oscuro').
     incluyeExtras: ids de extras que el plan ya trae; en el cotizador
     aparecen como «Incluido» y no se cobran de nuevo.
   - extras: servicios adicionales (pago único), agrupados por categoría.
     simple: explicación en palabras simples, para quien no sabe de webs.
     desde: true = precio estimado: se muestra «Desde» y se confirma antes de empezar.
     porUnidad: true = se puede elegir cantidad (+ / −).
     paginasExtra: páginas que el plan trae sobre Landing (para comparar planes).
     requiere: ids de extras que necesita; se agregan solos si el plan no los trae.
     mejora: id del extra que reemplaza. No se pueden elegir los dos; si el plan ya
     trae el básico, se descuenta su valor.
     webActual: servicio para quien ya tiene una web. 'solo' = solo en ese recorrido;
     'tambien' = en los dos (web nueva y web actual).
     costoExterno: gasto que no cobra el estudio; se avisa en todos los resúmenes.
   - aCotizar: lo que se puede pedir para una web que ya existe, sin precio fijo.
     detalle: qué incluye el servicio; se muestra en «Ya tengo una web». CONFIRMAR con los fundadores.
   - comparacion: filas de «Comparar planes». true = incluido, false = no incluido,
     { extra: id } = se puede sumar si el plan no lo trae.
   - lanzamiento: oferta con cupos; se confirma a mano. activo: false la quita.
   - especial: trabajo que siempre se cotiza (no se suma al total).
     enlace: página con el ejemplo.
   - objetivos: atajos «¿Qué quieres lograr?» que sugieren extras.
   - mantenciones: planes mensuales opcionales.
   - condiciones: notas que se muestran bajo el resumen.
     soloPlan: true = no aplica a quien ya tiene una web.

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
      tono: "oscuro",
      para: { es: "Una tienda online completa: carrito, pagos, pedidos y correos de compra.", en: "A complete online store: cart, payments, orders and purchase emails." },
      destacados: [
        { es: "Todo lo de Negocio", en: "Everything in Business" },
        { es: "Carrito con Webpay y 30 productos", en: "Cart with Webpay and 30 products" },
        { es: "Panel para tus productos y pedidos", en: "Panel for your products and orders" },
        { es: "Capacitación y 4 rondas de modificaciones", en: "Training and 4 rounds of revisions" }
      ],
      incluye: [
        { es: "Todo lo que trae Impulse Negocio", en: "Everything in Impulse Business" },
        { es: "Catálogo con hasta 30 productos", en: "Catalogue with up to 30 products" },
        { es: "Carrito de compras: tus clientes juntan varios productos y pagan todo de una vez", en: "Shopping cart: customers gather several products and pay for everything at once" },
        { es: "Webpay conectado al carrito, para pagar con débito o crédito", en: "Webpay connected to the cart, for debit or credit card payments" },
        { es: "Panel administrativo con base de datos: agregas, editas y ordenas tus productos tú mismo", en: "Admin panel with a database: you add, edit and organise your products yourself" },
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
        "pedidos",
        "correos",
        "panel"
      ]
    }
  ],
  comparacion: [
    { nombre: { es: "Páginas", en: "Pages" }, landing: { es: "1, con hasta 5 secciones", en: "1, with up to 5 sections" }, negocio: { es: "Hasta 5", en: "Up to 5" }, tienda: { es: "Hasta 5", en: "Up to 5" } },
    { nombre: { es: "Productos", en: "Products" }, landing: { extra: "catalogo" }, negocio: { es: "Catálogo de hasta 20", en: "Catalogue of up to 20" }, tienda: { es: "Catálogo de hasta 30", en: "Catalogue of up to 30" } },
    { nombre: { es: "Dominio y hosting, primer año", en: "Domain and hosting, first year" }, landing: true, negocio: true, tienda: true },
    { nombre: { es: "WhatsApp, formulario y Google Maps", en: "WhatsApp, form and Google Maps" }, landing: true, negocio: true, tienda: true },
    { nombre: { es: "Cobro con tarjeta por Webpay", en: "Card payments through Webpay" }, landing: { extra: "webpay" }, negocio: true, tienda: true },
    { nombre: { es: "Cómo compra tu cliente", en: "How your customer buys" }, landing: { es: "Te escribe o te llama", en: "Messages or calls you" }, negocio: { es: "Paga un producto o servicio a la vez", en: "Pays for one product or service at a time" }, tienda: { es: "Junta varios productos y paga todo junto", en: "Adds several products and pays once" } },
    { nombre: { es: "Carrito de compras", en: "Shopping cart" }, landing: { extra: "carrito" }, negocio: { extra: "carrito" }, tienda: true },
    { nombre: { es: "Panel de productos y pedidos", en: "Product and order panel" }, landing: { extra: "pedidos" }, negocio: { extra: "pedidos" }, tienda: true },
    { nombre: { es: "Correos automáticos de compra", en: "Automatic purchase emails" }, landing: { extra: "correos" }, negocio: { extra: "correos" }, tienda: true },
    { nombre: { es: "Google Analytics", en: "Google Analytics" }, landing: false, negocio: true, tienda: true },
    { nombre: { es: "Capacitación de uso", en: "Training" }, landing: false, negocio: false, tienda: true },
    { nombre: { es: "Rondas de cambios", en: "Rounds of revisions" }, landing: "2", negocio: "3", tienda: "4" }
  ],
  categorias: [
    {
      id: "diseno",
      nombre: { es: "Diseño", en: "Design" }
    },
    {
      id: "comercio",
      nombre: { es: "Vender en línea", en: "Sell online" }
    },
    {
      id: "funciones",
      nombre: { es: "Funciones", en: "Features" }
    },
    {
      id: "optimizacion",
      nombre: { es: "Google y velocidad", en: "Google & speed" }
    }
  ],
  extras: [
    {
      id: "seccion",
      categoria: "diseno",
      precio: 10000,
      porUnidad: true,
      nombre: { es: "Sección adicional", en: "Extra section" },
      simple: { es: "Un bloque más en tu página, como «Nosotros», «Preguntas» u «Opiniones».", en: "One more block on your page, like \"About us\", \"FAQ\" or \"Reviews\"." }
    },
    {
      id: "pagina",
      categoria: "diseno",
      precio: 15000,
      porUnidad: true,
      nombre: { es: "Página adicional", en: "Extra page" },
      simple: { es: "Una página aparte dentro de tu sitio, con su propio enlace.", en: "A separate page on your site, with its own link." }
    },
    {
      id: "logo",
      categoria: "diseno",
      precio: 10000,
      nombre: { es: "Diseño de logotipo básico", en: "Basic logo design" },
      simple: { es: "El símbolo de tu marca, listo para tu web, redes y local.", en: "Your brand's symbol, ready for your website, social media and shop." }
    },
    {
      id: "animaciones",
      categoria: "diseno",
      precio: 20000,
      nombre: { es: "Animaciones avanzadas", en: "Advanced animations" },
      simple: { es: "Movimientos y efectos al bajar por la página que la hacen memorable.", en: "Motion and effects as you scroll that make the page memorable." }
    },
    {
      id: "banner",
      categoria: "diseno",
      precio: 10000,
      porUnidad: true,
      nombre: { es: "Banner personalizado", en: "Custom banner" },
      simple: { es: "Una imagen grande para destacar una oferta o novedad.", en: "A large image to highlight an offer or news." }
    },
    {
      id: "catalogo",
      categoria: "comercio",
      precio: 30000,
      nombre: { es: "Catálogo digital básico", en: "Basic digital catalogue" },
      simple: { es: "Una vitrina con tus productos, fotos y precios.", en: "A showcase with your products, photos and prices." }
    },
    {
      id: "webpay",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Integración Webpay estándar", en: "Standard Webpay integration" },
      simple: { es: "Que te paguen con tarjeta de débito o crédito. Sirve también en una Landing.", en: "Get paid by debit or credit card. It also works on a Landing." }
    },
    {
      id: "carrito",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Carrito de compras", en: "Shopping cart" },
      simple: { es: "Tus clientes juntan varios productos y pagan todo de una vez.", en: "Customers gather several products and pay for everything at once." },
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
      requiere: [
        "catalogo"
      ]
    },
    {
      id: "inventario",
      categoria: "comercio",
      precio: 50000,
      nombre: { es: "Gestión de inventario", en: "Inventory management" },
      simple: { es: "El stock se descuenta solo con cada venta y avisa cuando algo se agota.", en: "Stock updates itself with each sale and warns you when something sells out." },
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
      mejora: "webpay"
    },
    {
      id: "reservas",
      categoria: "funciones",
      precio: 40000,
      nombre: { es: "Sistema de reservas", en: "Booking system" },
      simple: { es: "Tus clientes reservan hora o mesa desde la web, sin llamar.", en: "Customers book a time or table online, without calling." }
    },
    {
      id: "chatbot",
      categoria: "funciones",
      precio: 20000,
      nombre: { es: "Chatbot básico", en: "Basic chatbot" },
      simple: { es: "Un asistente que responde las preguntas frecuentes a toda hora.", en: "An assistant that answers common questions around the clock." }
    },
    {
      id: "correos",
      categoria: "funciones",
      precio: 20000,
      nombre: { es: "Correos automatizados", en: "Automated emails" },
      simple: { es: "Correos que se envían solos: confirmaciones, avisos o recordatorios.", en: "Emails that send themselves: confirmations, notices or reminders." }
    },
    {
      id: "multidioma",
      categoria: "funciones",
      precio: 15000,
      nombre: { es: "Sitio multidioma", en: "Multilingual site" },
      simple: { es: "Tu web en otro idioma, para turistas o clientes de afuera.", en: "Your site in another language, for tourists or customers abroad." }
    },
    {
      id: "login",
      categoria: "funciones",
      precio: 40000,
      nombre: { es: "Registro e inicio de sesión", en: "Sign-up and log-in" },
      simple: { es: "Tus clientes crean una cuenta para guardar sus datos y pedidos.", en: "Customers create an account to save their details and orders." }
    },
    {
      id: "cotizador",
      categoria: "funciones",
      precio: 50000,
      nombre: { es: "Cotizador automático", en: "Automatic quote builder" },
      simple: { es: "Tus clientes calculan un precio solos, como aquí.", en: "Customers work out a price on their own, like here." }
    },
    {
      id: "panel",
      categoria: "funciones",
      precio: 80000,
      desde: true,
      nombre: { es: "Panel administrativo personalizado", en: "Custom admin panel" },
      simple: { es: "Un panel hecho a tu medida para manejar lo que tu negocio necesite.", en: "A panel made for you to manage whatever your business needs." }
    },
    {
      id: "chatbotIA",
      categoria: "funciones",
      precio: 100000,
      desde: true,
      nombre: { es: "Chatbot con inteligencia artificial", en: "AI chatbot" },
      simple: { es: "Conversa y responde con la información de tu negocio. El consumo mensual de la IA se paga aparte, directo al proveedor.", en: "Chats and answers with your business information. Monthly AI usage is paid separately, directly to the provider." },
      mejora: "chatbot",
      costoExterno: { es: "La instalación del chatbot con IA se paga una sola vez. El consumo mensual de la IA lo pagas directo al proveedor, con un límite de gasto que acordamos contigo.", en: "Setting up the AI chatbot is a one-off payment. You pay the monthly AI usage directly to the provider, with a spending limit we agree with you." }
    },
    {
      id: "seo",
      webActual: "tambien",
      detalle: { es: "Títulos y descripciones de cada página, datos de tu negocio para Google, mapa del sitio y alta en Search Console. Nadie puede garantizar una posición.", en: "Titles and descriptions for each page, business data for Google, sitemap and Search Console setup. Nobody can guarantee a position." },
      categoria: "optimizacion",
      precio: 40000,
      nombre: { es: "SEO avanzado inicial", en: "Advanced initial SEO" },
      simple: { es: "Preparamos tu web para que Google entienda qué vendes y dónde.", en: "We prepare your site so Google understands what you sell and where." }
    },
    {
      id: "auditoria",
      categoria: "optimizacion",
      precio: 15000,
      nombre: { es: "Auditoría web", en: "Website audit" },
      simple: { es: "Revisamos tu web actual y te decimos qué mejorar y por qué.", en: "We review your current site and tell you what to improve and why." },
      detalle: { es: "Miramos cómo se ve en celular, cuánto demora, si se entiende qué vendes y cómo aparece en Google. Recibes una lista ordenada por importancia.", en: "We look at how it works on phones, how long it takes, whether it is clear what you sell, and how it appears on Google. You get a list sorted by importance." },
      webActual: "solo"
    },
    {
      id: "velocidad",
      categoria: "optimizacion",
      precio: 30000,
      desde: true,
      nombre: { es: "Optimización de velocidad", en: "Speed optimisation" },
      simple: { es: "Para una web que ya tienes: la dejamos más rápida.", en: "For a site you already have: we make it faster." },
      detalle: { es: "Aligeramos imágenes, código y carga inicial, y te mostramos la medición de antes y de después. No prometemos una nota exacta: depende de cómo está hecha.", en: "We lighten images, code and initial load, and show you the measurement before and after. We do not promise an exact score: it depends on how the site is built." },
      webActual: "solo"
    },
    {
      id: "migracion",
      categoria: "optimizacion",
      precio: 30000,
      desde: true,
      nombre: { es: "Migración de sitio web", en: "Website migration" },
      simple: { es: "Pasamos tu web actual a una nueva sin perder contenido.", en: "We move your current site to a new one without losing content." },
      detalle: { es: "Pasamos textos, imágenes y páginas. Las tiendas, bases de datos, correos y plataformas externas se evalúan aparte, antes de empezar.", en: "We move texts, images and pages. Stores, databases, email and external platforms are assessed separately before we start." },
      webActual: "tambien"
    }
  ],
  aCotizar: {
    nombre: { es: "Mejoras o funciones nuevas", en: "Improvements or new features" },
    simple: { es: "Rediseño, reservas, Webpay u otra cosa. El precio depende de cómo está hecha tu web: te lo damos antes de empezar.", en: "Redesign, bookings, Webpay or something else. The price depends on how your site is built: we give it to you before starting." }
  },
  objetivos: [],
  mantenciones: [
    {
      id: "basica",
      nombre: { es: "Básica", en: "Basic" },
      precio: 15000,
      incluye: [
        { es: "Monitoreo del sitio", en: "Site monitoring" },
        { es: "Copias de seguridad", en: "Backups" },
        { es: "Soporte técnico básico", en: "Basic technical support" },
        { es: "Cambios menores acotados", en: "Limited minor changes" }
      ]
    },
    {
      id: "media",
      nombre: { es: "Media", en: "Standard" },
      precio: 30000,
      incluye: [
        { es: "Todo lo de Básica", en: "Everything in Basic" },
        { es: "Actualización de contenido", en: "Content updates" },
        { es: "Carga limitada de productos", en: "Limited product uploads" },
        { es: "Revisión de rendimiento", en: "Performance review" }
      ]
    },
    {
      id: "completa",
      nombre: { es: "Completa", en: "Full" },
      precio: 60000,
      incluye: [
        { es: "Todo lo de Media", en: "Everything in Standard" },
        { es: "Soporte prioritario", en: "Priority support" },
        { es: "Mantención de integraciones", en: "Integration maintenance" },
        { es: "Revisión de la tienda online", en: "Online store check-ups" },
        { es: "Seguimiento de errores técnicos", en: "Technical error tracking" }
      ]
    }
  ],
  condiciones: [
    { es: "El plazo, la forma de pago y la garantía dependen de cada proyecto y quedan por escrito en tu cotización, antes de empezar.", en: "Timeline, payment method and warranty depend on each project and are written in your quote before we start." },
    { es: "El dominio queda registrado a tu nombre.", en: "The domain is registered in your name.", soloPlan: true },
    { es: "Precios totales en pesos chilenos, con impuestos incluidos.", en: "Total prices in Chilean pesos, taxes included." },
    { es: "Planes y extras son pagos únicos. La mantención es mensual y opcional.", en: "Plans and add-ons are one-off payments. Maintenance is monthly and optional." },
    { es: "El precio cubre lo que aparece en el plan. Si necesitas algo más, lo cotizamos antes de empezar.", en: "The price covers what is listed in the plan. Anything else is quoted before we start." },
    { es: "El dominio y el hosting están incluidos el primer año; después se renuevan aparte.", en: "Domain and hosting are included for the first year and renewed separately afterwards.", soloPlan: true },
    { es: "Las comisiones de Webpay y los servicios externos los cobra cada proveedor.", en: "Webpay fees and external services are charged by each provider." },
    { es: "Lo que ya trae tu plan aparece como «Incluido» y no se cobra otra vez.", en: "Anything your plan already includes shows as \"Included\" and is never charged again." },
    { es: "Cada mantención incluye una cantidad limitada de trabajo al mes, definida en la cotización.", en: "Each maintenance plan includes a limited amount of work per month, defined in the quote.", soloPlan: true }
  ],
  especial: {
    enlace: "experiencia-360/",
    nombre: { es: "Experiencia 360°", en: "360° Experience" },
    precio: 499990,
    texto: { es: "Tus clientes giran tu producto con el dedo, como el frasco de Selvática. Cada proyecto se cotiza.", en: "Your customers spin your product with a finger, like the Selvática bottle. Each project is quoted." }
  },
  /* Pago de los planes con Webpay Plus.
     modo: 'apagado' | 'produccion'. En 'produccion' aparece el botón de pago (requiere las
     credenciales de Transbank cargadas en Supabase con WEBPAY_MODE=live).
     cuotas: se muestran solo con activo: true y Webpay en producción, y solo si tu contrato
     con Transbank las tiene habilitadas. sinInteres: true solo si Transbank las ofrece así. */
  pago: {
    webpay: {
      modo: "apagado",
      cuotas: { activo: false, maximo: 3, sinInteres: true }
    }
  },
  /* El precio normal de Landing ya es $99.990: la oferta de lanzamiento queda apagada. */
  lanzamiento: {
    activo: false,
    plan: "landing",
    precio: 99990,
    cupos: 5
  }
};
