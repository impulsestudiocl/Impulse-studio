/* =====================================================================
   PROYECTOS · galería y vitrina de la portada
   Después de cambiar algo aquí: node herramientas/generar.js
   (escribe la galería y la vitrina dentro de index.html).

   Para agregar un proyecto, copia un bloque y cambia sus datos:
   - activo: false lo retira de toda la página sin borrar sus archivos.
   - tipo: 'conceptual' o 'cliente'.
   - imagen / movil: captura de 1280×800 y de 600×750 (assets/img/galeria).
   - clip / clipMovil: grabación corta que empieza en esa misma captura.
     Se reproduce una vez al elegir el proyecto. Opcional.
   - vista: segunda vista del mismo proyecto. Con comparador: true muestra
     el antes y después de Selvática.
   - enlaces: visor: true lo abre dentro del sitio, sin mostrar la dirección.
   - caso: cuenta el proyecto en tres partes (desafío, solución y funciones). Solo para clientes
     reales y solo con funciones comprobadas en el sitio publicado. Opcional.
   - galeria: false = solo aparece en la vitrina de la portada, no en Proyectos.
   - demo: página completa que se abre en el visor desde la vitrina.
   - vitrina: su muestra en la portada (assets/img/vitrina/<imagen>.webp).
     Sin este dato no aparece ahí. La de orden 1 es la imagen principal:
     si cambia, actualizar también el «preload» al inicio de index.html.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.galeria = [
  {
    id: 'orion', activo: true, galeria: false, tipo: 'conceptual',
    nombre: 'Orión', rubro: { es: 'Joyería', en: 'Jewellery' },
    texto: { es: 'Catálogo de joyas con visualización interactiva y fichas de producto detalladas.', en: 'A jewellery catalogue with interactive viewing and detailed product pages.' },
    imagen: 'assets/img/galeria/orion.webp', movil: 'assets/img/galeria/orion-movil.webp',
    clip: 'assets/video/galeria/orion.mp4', clipMovil: 'assets/video/galeria/orion-movil.mp4',
    alt: { es: 'Página de Orión: un solitario de oro con zafiro gira al bajar y aparecen su material, peso y talla', en: 'Orión page: a gold ring with a sapphire turns as you scroll and its material, weight and size appear' },
    vista: {
      ver: { es: 'Ver catálogo', en: 'See catalogue' },
      imagen: 'assets/img/galeria/orion-2.webp', movil: 'assets/img/galeria/orion-2-movil.webp',
      alt: { es: 'Catálogo de Orión con buscador, filtros y fotos de las joyas', en: 'Orión catalogue with search, filters and photos of the jewellery' }
    },
    /* Sin enlace: la demo publicada (joyer-a-ramces) muestra teléfono y dirección de una joyería real.
       Una Orión ficticia más llamativa quedó guardada en la rama respaldo-orion-nueva (demos/orion). */
    enlaces: [],
    vitrina: { orden: 2, imagen: 'ramces', alt: { es: 'Página de inicio de Orión, una joyería: fondo azul noche y unos aros de oro con perla', en: 'Orión home page, a jewellery shop: midnight blue background and gold pearl earrings' } }
  },
  {
    id: 'selvatica', activo: true, galeria: false, tipo: 'conceptual', demo: 'https://impulsestudiocl.github.io/Selvatica/',
    nombre: 'Selvática', rubro: { es: 'Perfumería', en: 'Perfume' },
    texto: { es: 'Una página para descubrir la fragancia: el frasco gira y se abre al bajar.', en: 'A page to discover the fragrance: the bottle turns and opens as you scroll.' },
    imagen: 'assets/img/galeria/selvatica.webp', movil: 'assets/img/galeria/selvatica-movil.webp',
    clip: 'assets/video/galeria/selvatica.mp4', clipMovil: 'assets/video/galeria/selvatica-movil.mp4',
    alt: { es: 'Página de Selvática: el frasco verde gira y se abre mientras aparecen las notas de la fragancia', en: 'Selvática page: the green bottle turns and opens while the fragrance notes appear' },
    vista: { comparador: true, ver: { es: 'Ver transformación', en: 'See the transformation' } },
    enlaces: [
      { texto: { es: 'Recorrer el sitio', en: 'Browse the site' }, url: 'https://impulsestudiocl.github.io/Selvatica/', visor: true }
    ],
    vitrina: { orden: 1, imagen: 'selvatica', alt: { es: 'Página de inicio de Selvática, una perfumería: el nombre en letras finas y un frasco verde al centro', en: 'Selvática home page, a perfume brand: the name in thin letters and a green bottle in the centre' } }
  },
  {
    id: 'solucar', activo: true, tipo: 'cliente',
    nombre: 'Solucar Más', rubro: { es: 'Comercio electrónico', en: 'E-commerce' },
    texto: { es: 'Una plataforma para encontrar repuestos por patente, explorar productos y gestionar compras en línea.', en: 'A platform to find car parts by licence plate, browse products and manage purchases online.' },
    imagen: 'assets/img/galeria/solucar.webp', movil: 'assets/img/galeria/solucar-movil.webp',
    clip: 'assets/video/galeria/solucar.mp4', clipMovil: 'assets/video/galeria/solucar-movil.mp4',
    alt: { es: 'Página de Solucar Más: buscador de repuestos por patente y productos del catálogo', en: 'Solucar Más page: car parts search by licence plate and catalogue products' },
    vista: {
      ver: { es: 'Ver la tienda', en: 'See the store' },
      imagen: 'assets/img/galeria/solucar-2.webp', movil: 'assets/img/galeria/solucar-2-movil.webp',
      alt: { es: 'Tienda de Solucar Más con categorías, buscador y repuestos con su precio', en: 'Solucar Más store with categories, search and parts with their prices' }
    },
    /* Solo funciones comprobadas en solucarmas.cl el 21-12-2026. El panel interno y los correos no se
       pueden ver desde afuera, por eso no se nombran. Sin resultados ni cifras hasta tenerlos medidos. */
    caso: {
      desafio: { es: 'Vender repuestos por internet a personas que saben qué auto tienen, pero no el código de la pieza que buscan.', en: 'Selling car parts online to people who know what car they drive, but not the code of the part they need.' },
      solucion: { es: 'Una tienda que parte por la patente: identifica el vehículo, muestra lo que hay y, si la pieza no está en el catálogo, la cotiza.', en: 'A store that starts with the licence plate: it identifies the car, shows what is available and, if the part is not in the catalogue, quotes it.' },
      funciones: [
        { es: 'Búsqueda por patente, nombre o código', en: 'Search by licence plate, name or code' },
        { es: 'Catálogo con categorías y filtro por vehículo', en: 'Catalogue with categories and a filter by car' },
        { es: 'Asistente para quien no sabe qué pieza necesita', en: 'A guide for people who don’t know which part they need' },
        { es: 'Carrito y pago integrado con Webpay Plus', en: 'Cart and Webpay Plus checkout' },
        { es: 'Retiro en tienda o despacho', en: 'Store pickup or delivery' },
        { es: 'Cuenta con compras y vehículos guardados', en: 'Customer account with purchases and saved cars' }
      ]
    },
    enlaces: [
      { texto: { es: 'Recorrer el sitio aquí', en: 'Browse the site here' }, url: 'https://solucarmas.cl/', visor: true },
      { texto: { es: 'Abrir solucarmas.cl', en: 'Open solucarmas.cl' }, url: 'https://solucarmas.cl/' }
    ]
  },

  /* ---------- Retirados por ahora. Sus archivos se conservan. ---------- */
  {
    id: 'madriguera', activo: false, tipo: 'conceptual',
    nombre: 'La Madriguera', rubro: { es: 'Cafetería', en: 'Coffee shop' },
    texto: { es: 'Una carta interactiva: cada café muestra qué lleva, capa por capa.', en: 'An interactive menu: each coffee shows what is in it, layer by layer.' },
    imagen: 'assets/img/proyectos-v5/madriguera.webp',
    alt: { es: 'Carta de La Madriguera con una lámina de las capas de un cappuccino', en: 'La Madriguera menu with the layers of a cappuccino' },
    enlaces: [{ texto: { es: 'Recorrer el sitio', en: 'Browse the site' }, url: 'https://impulsestudiocl.github.io/Madriguera-Premium/', visor: true }],
    vitrina: { orden: 3, imagen: 'madriguera', alt: { es: 'Página de inicio de La Madriguera, un café de especialidad', en: 'La Madriguera home page, a speciality coffee shop' } }
  },
  {
    id: 'dejavu', activo: false, tipo: 'conceptual',
    nombre: 'Déjà vu', rubro: { es: 'Pastelería', en: 'Bakery' },
    texto: { es: 'Un formulario para armar la torta y enviar el pedido por WhatsApp.', en: 'A form to build a cake and send the order on WhatsApp.' },
    imagen: 'assets/img/proyectos-v5/dejavu.webp',
    alt: { es: 'Formulario de Déjà vu para armar una torta', en: 'Déjà vu form to build a cake' },
    enlaces: [],
    vitrina: { orden: 4, imagen: 'dejavu', alt: { es: 'Página de inicio de Déjà vu, una pastelería', en: 'Déjà vu home page, a bakery' } }
  }
];
