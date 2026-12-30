/* =====================================================================
   PROYECTOS
   - vitrina: las páginas que se ven en la ventana de la portada.
   - solucar: el caso de Solucar Más, en la portada y en su propia página
     (/proyectos/solucar-mas/).
   Solo va lo que se puede comprobar en el sitio del cliente. Un proyecto
   que no es de un cliente se presenta siempre como conceptual.

   Imágenes: assets/img/vitrina/<id>.webp (1440×900), <id>-780.webp,
   <id>-movil.webp (390×844) y <id>-movil-260.webp (260×563). Video
   opcional, sin sonido y de pocos segundos: assets/video/vitrina/<id>.mp4.
   Después de editar: node herramientas/generar.js
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.proyectos = {
  vitrina: [
    {
      id: 'solucar', nombre: 'Solucar Más', video: true,
      nota: { es: 'Cliente de Impulse Studio.', en: 'Impulse Studio client.' },
      enlace: { a: 'proyectos/solucar-mas/', es: 'Ver el caso', en: 'See the case' },
      alt: {
        es: 'Portada de Solucar Más: un buscador de repuestos por patente y cuatro productos del catálogo',
        en: 'Solucar Más home page: a car parts search by licence plate and four catalogue products'
      }
    },
    {
      id: 'selvatica', nombre: 'Selvática', video: true,
      nota: { es: 'Proyecto conceptual.', en: 'Concept project.' },
      /* visor: la página se recorre en una ventana, sin salir del sitio */
      enlace: { a: 'https://impulsestudiocl.github.io/Selvatica/', visor: true, es: 'Recorrer la página', en: 'Browse the page' },
      alt: {
        es: 'Portada de Selvática, una perfumería: fondo negro, el nombre en letras finas y un frasco verde al centro',
        en: 'Selvática home page, a perfume brand: black background, the name in thin letters and a green bottle in the centre'
      }
    }
  ],

  solucar: {
    nombre: 'Solucar Más',
    url: 'https://solucarmas.cl/',
    visible: 'solucarmas.cl',
    /* Los tres puntos de la portada. movil: captura que los acompaña en el celular */
    puntos: [
      {
        movil: 'solucar-inicio-movil',
        alt: { es: 'Solucar Más en el celular: buscador por patente', en: 'Solucar Más on a phone: search by licence plate' },
        titulo: { es: 'Encuentra sin saber el código', en: 'Find it without the part code' },
        texto: { es: 'Se busca por patente, por nombre o por código. Quien no sabe qué pieza necesita avanza paso a paso.', en: 'People search by licence plate, name or code. Those who don’t know which part they need are guided step by step.' }
      },
      {
        movil: 'solucar-cotizar-movil',
        alt: { es: 'Solucar Más en el celular: formulario para cotizar un repuesto', en: 'Solucar Más on a phone: form to request a part' },
        titulo: { es: 'Cotiza lo que no está', en: 'Quotes what isn’t listed' },
        texto: { es: 'Si la pieza no aparece, el cliente la pide con su patente y el equipo responde con disponibilidad y precio.', en: 'If a part isn’t there, customers request it with their plate and the team replies with availability and price.' }
      },
      {
        movil: 'solucar-catalogo-movil',
        alt: { es: 'Solucar Más en el celular: catálogo con categorías y precios', en: 'Solucar Más on a phone: catalogue with categories and prices' },
        titulo: { es: 'Vende en línea', en: 'Sells online' },
        texto: { es: 'Catálogo, carrito y pago con Webpay Plus, con retiro en tienda o despacho.', en: 'Catalogue, cart and Webpay Plus checkout, with store pickup or delivery.' }
      }
    ],

    /* La página del caso: /proyectos/solucar-mas/ */
    caso: {
      ruta: 'proyectos/solucar-mas',
      fecha: '2026-12-30',
      tituloPagina: { es: 'Solucar Más, tienda online de repuestos para autos · Impulse Studio', en: 'Solucar Más, an online car parts store · Impulse Studio' },
      descripcion: { es: 'Así diseñamos y desarrollamos solucarmas.cl: búsqueda por patente, cotización de repuestos, catálogo y pago con Webpay Plus.', en: 'How we designed and built solucarmas.cl: search by licence plate, quotes for car parts, catalogue and Webpay Plus checkout.' },
      bajada: { es: 'Una tienda de repuestos para autos que parte por la patente', en: 'A car parts store that starts with the licence plate' },
      datos: [
        { que: { es: 'Rubro', en: 'Industry' }, dato: { es: 'Repuestos para autos', en: 'Car parts' } },
        { que: { es: 'Qué hicimos', en: 'What we did' }, dato: { es: 'Diseño y desarrollo de la tienda', en: 'Store design and development' } },
        { que: { es: 'Pagos', en: 'Payments' }, dato: { es: 'Webpay Plus', en: 'Webpay Plus' } }
      ],
      desafio: { es: 'Vender repuestos por internet a personas que saben qué auto tienen, pero no el código de la pieza que buscan.', en: 'Selling parts online to people who know which car they have, but not the code of the part they need.' },
      solucion: { es: 'Una tienda que parte por la patente. Con ella identifica el auto y muestra lo que le sirve. También se busca por nombre o por código, y quien no sabe qué pieza necesita responde unas preguntas que lo guían.', en: 'A store that starts with the licence plate. It identifies the car and shows what fits it. People can also search by name or code, and those who don’t know which part they need answer a few questions that guide them.' },
      escenas: [
        {
          pc: 'solucar-cotizar', movil: 'solucar-cotizar-movil',
          alt: { es: 'Formulario de Solucar Más para cotizar un repuesto con la patente del auto', en: 'Solucar Más form to request a part using the car’s licence plate' },
          titulo: { es: 'Cotiza lo que no está', en: 'Quotes what isn’t listed' },
          texto: { es: 'Ninguna tienda tiene todo publicado. Cuando una pieza no aparece, el cliente deja su patente y lo que busca, y el equipo de Solucar Más le responde con disponibilidad y precio. Una búsqueda sin resultado también puede terminar en una venta.', en: 'No store lists everything. When a part doesn’t show up, customers leave their plate and what they need, and the Solucar Más team replies with availability and price. A search with no results can still end in a sale.' }
        },
        {
          pc: 'solucar-catalogo', movil: 'solucar-catalogo-movil',
          alt: { es: 'Catálogo de Solucar Más: categorías, buscador, orden y productos con precio', en: 'Solucar Más catalogue: categories, search, sorting and products with prices' },
          titulo: { es: 'Vende en línea', en: 'Sells online' },
          texto: { es: 'El catálogo se ordena por categoría y se filtra por vehículo. Los productos se pueden comparar o guardar como favoritos, y el carrito cobra con Webpay Plus.', en: 'The catalogue is sorted by category and filtered by vehicle. Products can be compared or saved as favourites, and the cart takes payments with Webpay Plus.' }
        }
      ],
      incluye: [
        { es: 'Retiro en tienda, Blue Express o despacho en la Región Metropolitana', en: 'Store pickup, Blue Express or delivery in the Santiago region' },
        { es: 'Atención para talleres y flotas', en: 'Service for workshops and fleets' },
        { es: 'Contacto directo por WhatsApp', en: 'Direct contact on WhatsApp' },
        { es: 'Pensada para comprar desde el celular', en: 'Designed for buying on a phone' },
        { es: 'Modo claro y modo oscuro', en: 'Light and dark mode' }
      ],
      /* Qué parte de esto trae un plan y qué se cotiza aparte */
      cierre: { es: 'El carrito, el pago con Webpay y el panel para manejar tus productos vienen con Impulse Prime. Una función propia de tu negocio, como la búsqueda por patente, se cotiza aparte.', en: 'The cart, Webpay payments and the panel to manage your products come with Impulse Prime. A feature unique to your business, like the search by licence plate, is quoted separately.' }
    }
  }
};
