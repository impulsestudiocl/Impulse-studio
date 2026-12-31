/* =====================================================================
   PÁGINAS POR RUBRO · /paginas-web-para-joyerias/ y /paginas-web-para-barberias/
   Después de cambiar algo aquí: node herramientas/generar.js
   - planes y extras: identificadores de config/precios.js. Los precios y los
     plazos salen de ahí, no se escriben en este archivo.
   - muestra: captura de un proyecto. Decir siempre si es conceptual.
   - Solo prometer lo que está en config/precios.js. La reserva por barbero no
     existe todavía: no ofrecerla.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.rubros = [
  {
    ruta: 'paginas-web-para-joyerias', enlace: { es: 'Joyerías', en: 'Jewellers' },
    titulo: { es: 'Páginas web para joyerías · Impulse Studio', en: 'Websites for jewellers · Impulse Studio' },
    desc: { es: 'Páginas web y tiendas online para joyerías en Chile: catálogo con fotos grandes, material y talla de cada pieza, WhatsApp y pago con Webpay. Precios a la vista.', en: 'Websites and online stores for jewellers in Chile: catalogue with large photos, material and size of each piece, WhatsApp and Webpay. Clear prices.' },
    h1: { es: 'Páginas web para joyerías', en: 'Websites for jewellers' },
    intro: { es: 'Tus piezas en grande, con su material, su talla y su precio, y una forma clara de comprarlas o preguntar por ellas.', en: 'Your pieces shown large, with their material, size and price, and a clear way to buy them or ask about them.' },
    whatsapp: { es: 'Hola, tengo una joyería y quiero una página web.', en: 'Hi, I have a jewellery shop and I want a website.' },
    muestra: {
      imagen: 'assets/img/galeria/orion.webp', ancho: 1280, alto: 800,
      alt: { es: 'Página de Orión: un anillo de oro con un zafiro ovalado sobre fondo oscuro', en: 'Orión page: a gold ring with an oval sapphire on a dark background' },
      pie: { es: 'Orión es un proyecto conceptual de Impulse Studio.', en: 'Orión is a concept project by Impulse Studio.' }
    },
    puntos: {
      titulo: { es: 'Lo que necesita tu joyería', en: 'What your jewellery shop needs' },
      lista: [
        { es: 'Fotos grandes, para ver el detalle de cada pieza.', en: 'Large photos, to see the detail of each piece.' },
        { es: 'Material, medidas y talla en la ficha de cada producto.', en: 'Material, measurements and size on each product page.' },
        { es: 'Un botón de WhatsApp para preguntar por una pieza o un encargo.', en: 'A WhatsApp button to ask about a piece or a custom order.' },
        { es: 'Pago con Webpay y control de stock, si quieres vender en línea.', en: 'Webpay checkout and stock control, if you want to sell online.' }
      ]
    },
    planes: ['negocio', 'tienda'], extras: ['productos10', 'inventario', 'logo']
  },
  {
    ruta: 'paginas-web-para-barberias', enlace: { es: 'Barberías', en: 'Barbershops' },
    titulo: { es: 'Páginas web para barberías · Impulse Studio', en: 'Websites for barbershops · Impulse Studio' },
    desc: { es: 'Páginas web para barberías en Chile: servicios con precio, ubicación, horario, WhatsApp y reserva de horas. Precios y plazos a la vista.', en: 'Websites for barbershops in Chile: services with prices, location, opening hours, WhatsApp and bookings. Clear prices and delivery times.' },
    h1: { es: 'Páginas web para barberías', en: 'Websites for barbershops' },
    intro: { es: 'Tus servicios, tus precios y cómo llegar, en una página que se entiende en segundos desde el celular.', en: 'Your services, your prices and how to get there, on a page people understand in seconds on their phone.' },
    whatsapp: { es: 'Hola, tengo una barbería y quiero una página web.', en: 'Hi, I have a barbershop and I want a website.' },
    puntos: {
      titulo: { es: 'Lo que necesita tu barbería', en: 'What your barbershop needs' },
      lista: [
        { es: 'Servicios con su precio y su duración.', en: 'Services with their price and duration.' },
        { es: 'Dirección, mapa y horario de atención.', en: 'Address, map and opening hours.' },
        { es: 'Fotos de tus cortes y de tu local.', en: 'Photos of your haircuts and your shop.' },
        { es: 'Un botón de WhatsApp siempre a mano.', en: 'A WhatsApp button always within reach.' }
      ],
      nota: { es: 'También puedes sumar la reserva de horas en línea. Funciona con un solo calendario para todo el local.', en: 'You can also add online bookings. They work with a single calendar for the whole shop.' }
    },
    planes: ['landing', 'negocio'], extras: ['reservas', 'logo', 'seo']
  }
];
