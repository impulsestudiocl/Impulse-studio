/* =====================================================================
   PÁGINAS IMPULSADAS (V2.3)
   Perfiles o sitios reales que el estudio ha impulsado.
   La sección «Páginas impulsadas» de la portada y su enlace en el menú
   aparecen SOLOS cuando esta lista tenga al menos un elemento con
   autorizado: true. Mientras esté vacía, no se muestra nada.

   Reglas:
   - Solo trabajos reales y con autorización del cliente para mostrarlos.
   - «resultados» solo con cifras medidas y verificables (o déjalo vacío).
   - Las capturas van en assets/img/impulsadas/ (WebP, ~800 px de ancho).
     Perfiles de redes: captura vertical del perfil (9:16 o similar).
     Sitios web: captura horizontal de la página de inicio (16:10).
   - Si el trabajo tiene página propia, agrega el proyecto en
     config/proyectos.js y pon su id en «proyecto»; luego ejecuta
     node herramientas/generar.js.

   Ejemplo (descomenta y completa con datos reales):

   {
     id: 'nombre-marca',
     nombre: { es: 'Rubro (se muestra en vez del nombre de la marca)', en: 'Industry' },
     rubro: { es: 'Cafetería', en: 'Coffee shop' },
     tipo: 'instagram',            // instagram | tiktok | facebook | youtube | linkedin | web
     url: 'https://www.instagram.com/usuario/',
     captura: 'assets/img/impulsadas/nombre-marca.webp',
     alt: { es: 'Perfil de Instagram de …', en: '… Instagram profile' },
     servicios: ['contenido', 'video'],   // ids de config/servicios.js
     periodo: { es: '2026', en: '2026' },
     resumen: { es: 'Qué hicimos, en una frase.', en: 'What we did, in one sentence.' },
     resultados: [],               // p. ej. [{ dato: '+35 %', texto: { es: 'alcance en 3 meses', en: 'reach in 3 months' } }]
     proyecto: '',                 // id en config/proyectos.js si tiene página propia
     autorizado: true
   }
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.impulsadas = [
  {
    id: 'selvatica',
    nombre: { es: 'Perfumería', en: 'Perfumery' },
    rubro: { es: 'Concepto de marca', en: 'Brand concept' },
    tipo: 'web',
    url: 'https://impulsestudiocl.github.io/Selvatica/',
    captura: 'assets/img/impulsadas/selvatica.webp',
    alt: { es: 'Portada del sitio de una perfumería', en: 'Perfumery website home page' },
    servicios: [],
    periodo: { es: '2026', en: '2026' },
    resumen: { es: 'Landing de perfume con frasco renderizado en 3D que gira, se abre y rocía con el scroll.', en: 'Perfume landing page with a 3D-rendered bottle that turns, opens and sprays as you scroll.' },
    resultados: [],
    proyecto: '',
    boton: { es: 'Explorar interfaz', en: 'Explore interface' },  // abre la página en un visor ampliado (assets/js/interfaz.js)
    autorizado: true
  },
  {
    id: 'ramces',
    nombre: { es: 'Joyería', en: 'Jewellery store' },
    rubro: { es: 'Santiago centro', en: 'Santiago, Chile' },
    tipo: 'web',
    url: 'https://impulsestudiocl.github.io/joyer-a-ramces/',
    captura: 'assets/img/impulsadas/ramces.webp',
    alt: { es: 'Portada del sitio de una joyería', en: 'Jewellery store website home page' },
    servicios: [],
    periodo: { es: '2026', en: '2026' },
    resumen: { es: 'Catálogo en línea de joyas en oro y plata, con consultas directas por WhatsApp.', en: 'Online catalogue of gold and silver jewellery, with direct WhatsApp enquiries.' },
    resultados: [],
    proyecto: '',
    boton: { es: 'Explorar interfaz', en: 'Explore interface' },  // abre la página en un visor ampliado (assets/js/interfaz.js)
    autorizado: true
  },
  {
    id: 'dejavu',
    nombre: { es: 'Pastelería', en: 'Bakery' },
    rubro: { es: 'Maipú', en: 'Maipú, Chile' },
    tipo: 'web',
    url: 'https://impulsestudiocl.github.io/deja-vu/',
    captura: 'assets/img/impulsadas/dejavu.webp',
    alt: { es: 'Portada del sitio de una pastelería', en: 'Bakery website home page' },
    servicios: [],
    periodo: { es: '2026', en: '2026' },
    resumen: { es: 'Sitio con productos, galería y un formulario para encargar tortas por WhatsApp.', en: 'Site with products, gallery and a form to order cakes via WhatsApp.' },
    resultados: [],
    proyecto: '',
    boton: { es: 'Explorar interfaz', en: 'Explore interface' },  // abre la página en un visor ampliado (assets/js/interfaz.js)
    autorizado: true
  },
  {
    id: 'solucar',
    nombre: { es: 'Automotriz', en: 'Automotive' },
    rubro: { es: 'Repuestos · Chile', en: 'Car parts · Chile' },
    tipo: 'web',
    url: 'https://solucarmas.cl/',
    captura: 'assets/img/impulsadas/solucar.webp',
    alt: { es: 'Portada del sitio de una automotriz', en: 'Automotive website home page' },
    servicios: [],
    periodo: '',
    resumen: { es: 'Tienda de repuestos con cotización por patente y pago en línea.', en: 'Car parts store with quotes by licence plate and online payment.' },
    resultados: [],
    proyecto: '',
    boton: { es: 'Explorar interfaz', en: 'Explore interface' },  // abre la página en un visor ampliado (assets/js/interfaz.js)
    autorizado: true
  }
];

