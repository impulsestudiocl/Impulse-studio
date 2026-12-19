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
     porUnidad: true = se puede elegir cantidad (+ / −).
     soloPlanes: planes donde se ofrece (sin este campo = todos).
   - especial: trabajo que siempre se cotiza (no se suma al total).
   - objetivos: atajos «¿Qué quieres lograr?» que sugieren extras.
   - mantenciones: planes mensuales opcionales.
   - condiciones: notas que se muestran bajo el resumen.

   Textos bilingües: { es: '…', en: '…' }.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.precios = {
  moneda: "CLP",
  planes: [
    {
      id: "landing",
      nombre: { es: "Landing", en: "Landing" },
      precio: 129990,
      tono: "claro",
      para: { es: "Para empezar y recibir consultas.", en: "To get started and receive enquiries." },
      destacados: [
        { es: "1 página con hasta 5 secciones", en: "1 page with up to 5 sections" },
        { es: "Diseño personalizado", en: "Custom design" },
        { es: "Dominio y hosting por 1 año", en: "Domain and hosting for 1 year" },
        { es: "Botón de WhatsApp y formulario", en: "WhatsApp button and contact form" }
      ],
      incluye: [
        { es: "1 página con hasta 5 secciones", en: "1 page with up to 5 sections" },
        { es: "Diseño personalizado", en: "Custom design" },
        { es: "Dominio y hosting por 1 año", en: "Domain and hosting for 1 year" },
        { es: "Se adapta a celular, tablet y computador", en: "Works on phone, tablet and computer" },
        { es: "Botón de WhatsApp y formulario", en: "WhatsApp button and contact form" },
        { es: "Redes sociales y Google Maps", en: "Social media and Google Maps" },
        { es: "SEO básico (que Google entienda tu web)", en: "Basic SEO (so Google understands your site)" },
        { es: "2 rondas de modificaciones", en: "2 rounds of revisions" }
      ],
      incluyeExtras: []
    },
    {
      id: "negocio",
      nombre: { es: "Negocio", en: "Business" },
      precio: 249990,
      tono: "medio",
      recomendado: true,
      para: { es: "Para mostrar bien tu empresa y lo que ofreces.", en: "To present your company and what you offer." },
      destacados: [
        { es: "Todo lo de Landing", en: "Everything in Landing" },
        { es: "Hasta 5 páginas", en: "Up to 5 pages" },
        { es: "Catálogo simple de hasta 20 productos", en: "Simple catalogue with up to 20 products" },
        { es: "3 rondas de modificaciones", en: "3 rounds of revisions" }
      ],
      incluye: [
        { es: "Todo lo de Landing", en: "Everything in Landing" },
        { es: "Hasta 5 páginas", en: "Up to 5 pages" },
        { es: "Catálogo simple de hasta 20 productos, con consulta por WhatsApp", en: "Simple catalogue with up to 20 products and WhatsApp enquiries" },
        { es: "Google Analytics (cuántos te visitan y desde dónde)", en: "Google Analytics (how many visit you and from where)" },
        { es: "3 rondas de modificaciones", en: "3 rounds of revisions" }
      ],
      incluyeExtras: []
    },
    {
      id: "tienda",
      nombre: { es: "Tienda", en: "Store" },
      precio: 449990,
      tono: "oscuro",
      para: { es: "Para vender y cobrar por internet.", en: "To sell and get paid online." },
      destacados: [
        { es: "Todo lo de Negocio", en: "Everything in Business" },
        { es: "30 productos cargados", en: "30 products uploaded" },
        { es: "Carrito y pago con Webpay", en: "Cart and Webpay payments" },
        { es: "Panel de productos y pedidos", en: "Product and order panel" }
      ],
      incluye: [
        { es: "Todo lo de Negocio", en: "Everything in Business" },
        { es: "30 productos cargados", en: "30 products uploaded" },
        { es: "Carrito de compras", en: "Shopping cart" },
        { es: "Pago con tarjeta por Webpay", en: "Card payments through Webpay" },
        { es: "Panel para administrar productos y ver pedidos", en: "Panel to manage products and view orders" },
        { es: "Capacitación de uso", en: "Training on how to use it" },
        { es: "4 rondas de modificaciones", en: "4 rounds of revisions" }
      ],
      incluyeExtras: []
    }
  ],
  categorias: [
    {
      id: "extras",
      nombre: { es: "Extras", en: "Extras" }
    }
  ],
  extras: [
    {
      id: "pagina",
      categoria: "extras",
      precio: 15000,
      porUnidad: true,
      nombre: { es: "Página adicional", en: "Extra page" },
      simple: { es: "Una página aparte dentro de tu sitio, con su propio enlace.", en: "A separate page on your site, with its own link." }
    },
    {
      id: "productos10",
      categoria: "extras",
      precio: 15000,
      porUnidad: true,
      nombre: { es: "Carga de 10 productos adicionales", en: "Upload of 10 extra products" },
      simple: { es: "Subimos 10 productos más, con foto, descripción y precio.", en: "We upload 10 more products, with photo, description and price." },
      soloPlanes: [
        "negocio",
        "tienda"
      ]
    },
    {
      id: "logo",
      categoria: "extras",
      precio: 40000,
      nombre: { es: "Diseño de logotipo", en: "Logo design" },
      simple: { es: "El símbolo de tu marca, listo para tu web, redes y local.", en: "Your brand's symbol, ready for your website, social media and shop." }
    },
    {
      id: "seo",
      categoria: "extras",
      precio: 50000,
      nombre: { es: "SEO avanzado inicial", en: "Advanced initial SEO" },
      simple: { es: "Que tu negocio aparezca más arriba cuando lo buscan en Google.", en: "Your business shows up higher when people search on Google." }
    },
    {
      id: "reservas",
      categoria: "extras",
      precio: 50000,
      nombre: { es: "Sistema de reservas", en: "Booking system" },
      simple: { es: "Tus clientes reservan hora o mesa desde la web, sin llamar.", en: "Customers book a time or table online, without calling." }
    },
    {
      id: "multidioma",
      categoria: "extras",
      precio: 40000,
      nombre: { es: "Sitio multidioma", en: "Multilingual site" },
      simple: { es: "Tu web en otro idioma, para turistas o clientes de afuera.", en: "Your site in another language, for tourists or customers abroad." }
    },
    {
      id: "inventario",
      categoria: "extras",
      precio: 50000,
      nombre: { es: "Gestión de inventario", en: "Inventory management" },
      simple: { es: "Lleva la cuenta de tu stock y avisa cuando algo se agota.", en: "Keeps track of your stock and warns you when something sells out." },
      soloPlanes: [
        "tienda"
      ]
    },
    {
      id: "despacho",
      categoria: "extras",
      precio: 80000,
      nombre: { es: "Integración con empresa de despacho", en: "Shipping company integration" },
      simple: { es: "Tu tienda se conecta con la empresa de envíos para calcular y coordinar despachos.", en: "Your store connects with the courier to calculate and arrange deliveries." },
      soloPlanes: [
        "tienda"
      ]
    }
  ],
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
    { es: "Precios totales en pesos chilenos, con impuestos incluidos.", en: "Total prices in Chilean pesos, taxes included." },
    { es: "Planes y extras son pagos únicos. La mantención es mensual y opcional.", en: "Plans and add-ons are one-off payments. Maintenance is monthly and optional." },
    { es: "El precio cubre lo que aparece en el plan. Si necesitas algo más, lo cotizamos antes de empezar.", en: "The price covers what is listed in the plan. Anything else is quoted before we start." },
    { es: "El dominio y el hosting están incluidos el primer año; después se renuevan aparte.", en: "Domain and hosting are included for the first year and renewed separately afterwards." },
    { es: "Las comisiones de Webpay y los servicios externos los cobra cada proveedor.", en: "Webpay fees and external services are charged by each provider." },
    { es: "Cada mantención incluye una cantidad limitada de trabajo al mes, definida en la cotización.", en: "Each maintenance plan includes a limited amount of work per month, defined in the quote." }
  ],
  especial: {
    nombre: { es: "Experiencia 3D", en: "3D Experience" },
    precio: 790000,
    texto: { es: "Tu producto en 3D, con animaciones al bajar, como Selvática. Cada proyecto se cotiza.", en: "Your product in 3D with scroll animations, like Selvática. Each project is quoted." }
  }
};
