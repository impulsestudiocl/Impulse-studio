/* =====================================================================
   IMPULSE STUDIO · PLANES, EXTRAS Y MANTENCIONES
   Datos del cotizador interactivo de la sección «Precios» (#precios).
   Todos los valores son en pesos chilenos (CLP) y son precios «desde».

   - planes: planes de desarrollo web (pago único).
     tono: color de la tarjeta ('claro', 'medio' u 'oscuro').
     incluyeExtras: ids de extras que el plan ya trae; en el cotizador
     aparecen como «Incluido» y no se cobran de nuevo.
   - extras: servicios adicionales (pago único), agrupados por categoría.
     simple: explicación en palabras simples, para quien no sabe de webs.
     porUnidad: true = se puede elegir cantidad (+ / −).
   - objetivos: atajos «¿Qué quieres lograr?» que sugieren extras.
   - mantenciones: planes mensuales opcionales.
   - condiciones: notas que se muestran bajo el resumen.

   Textos bilingües: { es: '…', en: '…' }.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.precios = {
  moneda: 'CLP',

  planes: [
    {
      id: 'basico',
      nombre: { es: 'Impulse Básico', en: 'Impulse Basic' },
      precio: 80000,
      tono: 'claro',
      para: { es: 'Para emprendedores y pequeños negocios.', en: 'For entrepreneurs and small businesses.' },
      destacados: [
        { es: 'Landing page de hasta 5 secciones', en: 'Landing page with up to 5 sections' },
        { es: 'Diseño personalizado', en: 'Custom design' },
        { es: 'Botón de WhatsApp y formulario', en: 'WhatsApp button and contact form' },
        { es: '2 rondas de modificaciones', en: '2 rounds of revisions' }
      ],
      incluye: [
        { es: 'Landing page de hasta 5 secciones', en: 'Landing page with up to 5 sections' },
        { es: 'Diseño personalizado', en: 'Custom design' },
        { es: 'Adaptación a celulares, tablets y computadores', en: 'Works on phones, tablets and computers' },
        { es: 'Botón de WhatsApp', en: 'WhatsApp button' },
        { es: 'Formulario de contacto', en: 'Contact form' },
        { es: 'Integración con redes sociales', en: 'Social media integration' },
        { es: 'Google Maps', en: 'Google Maps' },
        { es: 'SEO básico (que Google entienda tu web)', en: 'Basic SEO (so Google understands your site)' },
        { es: '2 rondas de modificaciones', en: '2 rounds of revisions' }
      ],
      incluyeExtras: []
    },
    {
      id: 'semiprime',
      nombre: { es: 'Semi-Prime', en: 'Semi-Prime' },
      precio: 180000,
      tono: 'medio',
      recomendado: true,
      para: { es: 'Para profesionalizar tu presencia digital.', en: 'To make your online presence professional.' },
      destacados: [
        { es: 'Todo lo de Impulse Básico', en: 'Everything in Impulse Basic' },
        { es: 'Hasta 5 páginas independientes', en: 'Up to 5 separate pages' },
        { es: 'Catálogo de hasta 20 productos', en: 'Catalogue with up to 20 products' },
        { es: 'Panel para administrar tus productos', en: 'Panel to manage your products' }
      ],
      incluye: [
        { es: 'Todo lo incluido en Impulse Básico', en: 'Everything in Impulse Basic' },
        { es: 'Hasta 5 páginas independientes', en: 'Up to 5 separate pages' },
        { es: 'Catálogo de hasta 20 productos', en: 'Catalogue with up to 20 products' },
        { es: 'Buscador y filtros de productos', en: 'Product search and filters' },
        { es: 'Panel de administración de productos', en: 'Product admin panel' },
        { es: 'Google Analytics (cuántos te visitan y desde dónde)', en: 'Google Analytics (how many visit you and from where)' },
        { es: 'Animaciones personalizadas', en: 'Custom animations' },
        { es: 'Optimización de rendimiento', en: 'Performance optimisation' },
        { es: 'Capacitación de uso', en: 'Training on how to use it' },
        { es: '3 rondas de modificaciones en total', en: '3 rounds of revisions in total' }
      ],
      incluyeExtras: ['catalogo', 'velocidad']
    },
    {
      id: 'elite',
      nombre: { es: 'Impulse Elite', en: 'Impulse Elite' },
      precio: 400000,
      tono: 'oscuro',
      para: { es: 'Para vender directamente por internet.', en: 'To sell directly online.' },
      destacados: [
        { es: 'Todo lo de Semi-Prime', en: 'Everything in Semi-Prime' },
        { es: 'Catálogo de hasta 50 productos', en: 'Catalogue with up to 50 products' },
        { es: 'Carrito de compras y Webpay', en: 'Shopping cart and Webpay' },
        { es: 'Inventario, pedidos y cupones', en: 'Inventory, orders and coupons' }
      ],
      incluye: [
        { es: 'Todo lo incluido en Semi-Prime', en: 'Everything in Semi-Prime' },
        { es: 'Catálogo de hasta 50 productos', en: 'Catalogue with up to 50 products' },
        { es: 'Carrito de compras', en: 'Shopping cart' },
        { es: 'Integración Webpay estándar (pago con tarjeta)', en: 'Standard Webpay integration (card payments)' },
        { es: 'Gestión de inventario', en: 'Inventory management' },
        { es: 'Gestión de pedidos', en: 'Order management' },
        { es: 'Correos automáticos', en: 'Automatic emails' },
        { es: 'Cupones de descuento', en: 'Discount coupons' },
        { es: 'Configuración básica de despachos', en: 'Basic shipping setup' },
        { es: '4 rondas de modificaciones en total', en: '4 rounds of revisions in total' }
      ],
      incluyeExtras: ['catalogo', 'velocidad', 'webpay', 'carrito', 'inventario', 'pedidos', 'correos']
    }
  ],

  categorias: [
    { id: 'diseno', nombre: { es: 'Diseño', en: 'Design' } },
    { id: 'comercio', nombre: { es: 'Vender en línea', en: 'Sell online' } },
    { id: 'funciones', nombre: { es: 'Funciones', en: 'Features' } },
    { id: 'optimizacion', nombre: { es: 'Google y velocidad', en: 'Google & speed' } }
  ],

  extras: [
    /* Diseño y contenido */
    { id: 'seccion', categoria: 'diseno', precio: 10000, porUnidad: true,
      nombre: { es: 'Sección adicional', en: 'Extra section' },
      simple: { es: 'Un bloque más en tu página, como «Nosotros», «Preguntas» u «Opiniones».', en: 'One more block on your page, like "About us", "FAQ" or "Reviews".' } },
    { id: 'pagina', categoria: 'diseno', precio: 15000, porUnidad: true,
      nombre: { es: 'Página adicional', en: 'Extra page' },
      simple: { es: 'Una página aparte dentro de tu sitio, con su propio enlace.', en: 'A separate page on your site, with its own link.' } },
    { id: 'banner', categoria: 'diseno', precio: 15000, porUnidad: true,
      nombre: { es: 'Banner personalizado', en: 'Custom banner' },
      simple: { es: 'Una imagen grande para destacar una oferta o novedad.', en: 'A large image to highlight an offer or news.' } },
    { id: 'animaciones', categoria: 'diseno', precio: 30000,
      nombre: { es: 'Animaciones avanzadas', en: 'Advanced animations' },
      simple: { es: 'Movimientos y efectos al bajar por la página que la hacen memorable.', en: 'Motion and effects as you scroll that make the page memorable.' } },
    { id: 'logo', categoria: 'diseno', precio: 40000,
      nombre: { es: 'Diseño de logotipo', en: 'Logo design' },
      simple: { es: 'El símbolo de tu marca, listo para tu web, redes y local.', en: 'Your brand\'s symbol, ready for your website, social media and shop.' } },
    { id: 'modelado3d', categoria: 'diseno', precio: 30000, porUnidad: true,
      nombre: { es: 'Modelado 3D por producto', en: '3D model per product' },
      simple: { es: 'Convertimos tu producto en un objeto 3D, como el frasco de Selvática.', en: 'We turn your product into a 3D object, like the Selvática bottle.' } },
    { id: 'visor3d', categoria: 'diseno', precio: 60000,
      nombre: { es: 'Visor interactivo 3D', en: 'Interactive 3D viewer' },
      simple: { es: 'Tus clientes giran y miran el producto en 3D desde la web.', en: 'Customers turn and inspect the product in 3D on your site.' } },

    /* Comercio electrónico */
    { id: 'catalogo', categoria: 'comercio', precio: 50000,
      nombre: { es: 'Catálogo digital básico', en: 'Basic digital catalogue' },
      simple: { es: 'Una vitrina con tus productos, fotos y precios.', en: 'A showcase with your products, photos and prices.' } },
    { id: 'productos10', categoria: 'comercio', precio: 15000, porUnidad: true,
      nombre: { es: 'Carga de 10 productos adicionales', en: 'Upload of 10 extra products' },
      simple: { es: 'Subimos 10 productos más, con foto, descripción y precio.', en: 'We upload 10 more products, with photo, description and price.' } },
    { id: 'webpay', categoria: 'comercio', precio: 30000,
      nombre: { es: 'Integración Webpay estándar', en: 'Standard Webpay integration' },
      simple: { es: 'Que te paguen con tarjeta de débito o crédito en tu web.', en: 'Get paid by debit or credit card on your site.' } },
    { id: 'webpayMedida', categoria: 'comercio', precio: 100000,
      nombre: { es: 'Integración Webpay a medida', en: 'Custom Webpay integration' },
      simple: { es: 'Pagos con tarjeta ajustados a una forma de cobro especial de tu negocio.', en: 'Card payments adapted to a special way your business charges.' } },
    { id: 'carrito', categoria: 'comercio', precio: 50000,
      nombre: { es: 'Carrito de compras', en: 'Shopping cart' },
      simple: { es: 'Tus clientes juntan varios productos y pagan todo de una vez.', en: 'Customers gather several products and pay for everything at once.' } },
    { id: 'inventario', categoria: 'comercio', precio: 50000,
      nombre: { es: 'Gestión de inventario', en: 'Inventory management' },
      simple: { es: 'Lleva la cuenta de tu stock y avisa cuando algo se agota.', en: 'Keeps track of your stock and warns you when something sells out.' } },
    { id: 'pedidos', categoria: 'comercio', precio: 80000,
      nombre: { es: 'Gestión de pedidos', en: 'Order management' },
      simple: { es: 'Un panel para ver, preparar y seguir cada compra que llega.', en: 'A panel to see, prepare and follow every order.' } },
    { id: 'despacho', categoria: 'comercio', precio: 80000,
      nombre: { es: 'Integración con empresa de despacho', en: 'Shipping company integration' },
      simple: { es: 'Tu tienda se conecta con la empresa de envíos para calcular y coordinar despachos.', en: 'Your store connects with the courier to calculate and arrange deliveries.' } },

    /* Funcionalidades e integraciones */
    { id: 'reservas', categoria: 'funciones', precio: 50000,
      nombre: { es: 'Sistema de reservas', en: 'Booking system' },
      simple: { es: 'Tus clientes reservan hora o mesa desde la web, sin llamar.', en: 'Customers book a time or table online, without calling.' } },
    { id: 'panel', categoria: 'funciones', precio: 80000,
      nombre: { es: 'Panel administrativo personalizado', en: 'Custom admin panel' },
      simple: { es: 'Un panel hecho a tu medida para manejar lo que tu negocio necesite.', en: 'A panel made for you to manage whatever your business needs.' } },
    { id: 'login', categoria: 'funciones', precio: 50000,
      nombre: { es: 'Registro e inicio de sesión', en: 'Sign-up and log-in' },
      simple: { es: 'Tus clientes crean una cuenta para guardar sus datos y pedidos.', en: 'Customers create an account to save their details and orders.' } },
    { id: 'cotizador', categoria: 'funciones', precio: 60000,
      nombre: { es: 'Cotizador automático', en: 'Automatic quote builder' },
      simple: { es: 'Tus clientes calculan un precio solos, como en esta misma página.', en: 'Customers work out a price on their own, just like on this page.' } },
    { id: 'chatbot', categoria: 'funciones', precio: 30000,
      nombre: { es: 'Chatbot básico', en: 'Basic chatbot' },
      simple: { es: 'Un asistente que responde las preguntas frecuentes a toda hora.', en: 'An assistant that answers common questions around the clock.' } },
    { id: 'chatbotIA', categoria: 'funciones', precio: 100000,
      nombre: { es: 'Chatbot con inteligencia artificial', en: 'AI chatbot' },
      simple: { es: 'Un asistente que conversa y responde con la información de tu negocio.', en: 'An assistant that chats and answers using your business information.' } },
    { id: 'correos', categoria: 'funciones', precio: 30000,
      nombre: { es: 'Correos automatizados', en: 'Automated emails' },
      simple: { es: 'Correos que se envían solos: confirmaciones, avisos o recordatorios.', en: 'Emails that send themselves: confirmations, notices or reminders.' } },
    { id: 'multidioma', categoria: 'funciones', precio: 40000,
      nombre: { es: 'Sitio multidioma', en: 'Multilingual site' },
      simple: { es: 'Tu web en otro idioma, para turistas o clientes de afuera.', en: 'Your site in another language, for tourists or customers abroad.' } },

    /* Optimización y posicionamiento */
    { id: 'auditoria', categoria: 'optimizacion', precio: 20000,
      nombre: { es: 'Auditoría web', en: 'Website audit' },
      simple: { es: 'Revisamos tu web actual y te decimos qué mejorar y por qué.', en: 'We review your current site and tell you what to improve and why.' } },
    { id: 'velocidad', categoria: 'optimizacion', precio: 30000,
      nombre: { es: 'Optimización de velocidad', en: 'Speed optimisation' },
      simple: { es: 'Tu web carga más rápido, sobre todo en celulares.', en: 'Your site loads faster, especially on phones.' } },
    { id: 'seo', categoria: 'optimizacion', precio: 50000,
      nombre: { es: 'SEO avanzado inicial', en: 'Advanced initial SEO' },
      simple: { es: 'Que tu negocio aparezca más arriba cuando lo buscan en Google.', en: 'Your business shows up higher when people search on Google.' } },
    { id: 'migracion', categoria: 'optimizacion', precio: 30000,
      nombre: { es: 'Migración de sitio web', en: 'Website migration' },
      simple: { es: 'Pasamos tu web actual a una nueva sin perder contenido.', en: 'We move your current site to a new one without losing content.' } }
  ],

  /* «¿Qué quieres lograr?»: cada objetivo sugiere los extras que lo resuelven */
  objetivos: [
    { id: 'vender', nombre: { es: 'Vender por internet', en: 'Sell online' }, extras: ['catalogo', 'carrito', 'webpay', 'inventario', 'pedidos'],
      texto: { es: 'Para vender por internet necesitas una vitrina con tus productos, un carrito, pago con tarjeta y control de stock y pedidos.', en: 'To sell online you need a product showcase, a cart, card payments and stock and order control.' } },
    { id: 'google', nombre: { es: 'Aparecer en Google', en: 'Show up on Google' }, extras: ['seo', 'velocidad'],
      texto: { es: 'Para que te encuentren en Google trabajamos cómo Google lee tu web (eso es el SEO) y que cargue rápido.', en: 'To be found on Google we work on how Google reads your site (that is SEO) and on loading speed.' } },
    { id: 'reservas', nombre: { es: 'Recibir reservas', en: 'Take bookings' }, extras: ['reservas', 'correos'],
      texto: { es: 'Tus clientes reservan solos desde la web y reciben un correo de confirmación.', en: 'Customers book on their own and get a confirmation email.' } },
    { id: 'atender', nombre: { es: 'Responder 24/7', en: 'Reply 24/7' }, extras: ['chatbot'],
      texto: { es: 'Un asistente responde las preguntas frecuentes aunque tú no estés conectado.', en: 'An assistant answers common questions even when you are offline.' } },
    { id: 'idiomas', nombre: { es: 'Clientes de afuera', en: 'Customers abroad' }, extras: ['multidioma'],
      texto: { es: 'Tu web en más de un idioma, para turistas o clientes de otros países.', en: 'Your site in more than one language, for tourists or customers in other countries.' } },
    { id: '3d', nombre: { es: 'Mostrar en 3D', en: 'Show in 3D' }, extras: ['modelado3d', 'visor3d'],
      texto: { es: 'Convertimos tu producto en un modelo 3D que el cliente puede girar en la web.', en: 'We turn your product into a 3D model customers can rotate on your site.' } }
  ],

  mantenciones: [
    {
      id: 'basico', nombre: { es: 'Básico', en: 'Basic' }, precio: 15000,
      incluye: [
        { es: 'Monitoreo del sitio', en: 'Site monitoring' },
        { es: 'Copias de seguridad', en: 'Backups' },
        { es: 'Soporte técnico básico', en: 'Basic technical support' },
        { es: 'Cambios menores acotados', en: 'Limited minor changes' }
      ]
    },
    {
      id: 'semiprime', nombre: { es: 'Semi-Prime', en: 'Semi-Prime' }, precio: 30000,
      incluye: [
        { es: 'Todo lo de Básico', en: 'Everything in Basic' },
        { es: 'Actualización de contenido', en: 'Content updates' },
        { es: 'Carga limitada de productos', en: 'Limited product uploads' },
        { es: 'Revisión de rendimiento', en: 'Performance review' }
      ]
    },
    {
      id: 'prime', nombre: { es: 'Prime', en: 'Prime' }, precio: 60000,
      incluye: [
        { es: 'Todo lo de Semi-Prime', en: 'Everything in Semi-Prime' },
        { es: 'Soporte prioritario', en: 'Priority support' },
        { es: 'Mantención de integraciones', en: 'Integration maintenance' },
        { es: 'Revisión de la tienda online', en: 'Online store check-ups' },
        { es: 'Seguimiento de errores técnicos', en: 'Technical error tracking' }
      ]
    }
  ],

  condiciones: [
    { es: 'Planes y extras son pagos únicos. La mantención es mensual y opcional.', en: 'Plans and add-ons are one-off payments. Maintenance is monthly and optional.' },
    { es: 'Son valores desde: el precio final depende de la complejidad del proyecto.', en: 'Prices are starting points: the final price depends on the project\'s complexity.' },
    { es: 'Dominio, hosting, licencias, servicios externos y comisiones de plataformas de pago se cotizan aparte.', en: 'Domain, hosting, licences, external services and payment platform fees are quoted separately.' },
    { es: 'Los desarrollos especiales se cotizan según lo que necesites.', en: 'Special developments are quoted based on what you need.' },
    { es: 'Cada mantención incluye una cantidad limitada de trabajo al mes, definida en la cotización.', en: 'Each maintenance plan includes a limited amount of work per month, defined in the quote.' },
    { es: 'Los impuestos aplicables se detallan en la cotización.', en: 'Applicable taxes are detailed in the quote.' }
  ]
};
