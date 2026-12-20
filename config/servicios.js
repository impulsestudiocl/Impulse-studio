/* =====================================================================
   SERVICIOS
   - activo: false → el servicio no se muestra, no aparece en los
     cotizadores ni puede ser recomendado por el diagnóstico.
   - visual: 'video' | 'grilla' | 'paleta' → demostración de la tarjeta.
   - Textos bilingües { es, en }.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.servicios = [
  {
    /* V2.5: lo que el estudio más ha hecho (ver config/impulsadas.js) */
    id: 'web',
    activo: true,
    numero: '01',
    etiqueta: { es: 'Web', en: 'Web' },
    nombre: { es: 'Páginas web', en: 'Websites' },
    resumen: {
      es: 'Sitios a medida para negocios locales: catálogo de productos, pedidos y consultas por WhatsApp, y una portada que muestra lo mejor de tu marca.',
      en: 'Custom websites for local businesses: product catalogue, orders and enquiries via WhatsApp, and a home page that shows your brand at its best.'
    },
    problema: {
      es: 'Tu negocio no tiene página, o la que tiene se ve antigua, no se adapta al celular y no ayuda a que te escriban.',
      en: 'Your business has no website, or the one it has looks dated, doesn\'t work well on phones and doesn\'t help people get in touch.'
    },
    beneficios: [
      { es: 'Tus productos ordenados y fáciles de encontrar', en: 'Your products organised and easy to find' },
      { es: 'Consultas directas por WhatsApp desde cada producto', en: 'Direct WhatsApp enquiries from every product' },
      { es: 'Se ve bien en celular, tableta y computador', en: 'Looks good on phone, tablet and desktop' }
    ],
    paraQuien: {
      es: 'Comercios y emprendimientos locales, como joyerías, pastelerías o tiendas, que quieren vender y recibir consultas en línea.',
      en: 'Local shops and small businesses, such as jewellers, bakeries or stores, that want to sell and receive enquiries online.'
    },
    entregables: [
      { es: 'Sitio web a medida', en: 'Custom website' },
      { es: 'Catálogo de productos', en: 'Product catalogue' },
      { es: 'Pedidos y consultas por WhatsApp', en: 'Orders and enquiries via WhatsApp' },
      { es: 'Versión para celular', en: 'Mobile version' }
    ],
    visual: 'web'
  },
  {
    id: 'video',
    activo: false,
    numero: '02',
    etiqueta: { es: 'Movimiento', en: 'Motion' },
    nombre: { es: 'Edición de video', en: 'Video editing' },
    resumen: {
      es: 'Reels, Shorts y piezas audiovisuales con ritmo, intención y una historia que engancha desde el primer segundo.',
      en: 'Reels, Shorts and video pieces with rhythm, intent and a story that hooks from the very first second.'
    },
    problema: {
      es: 'Tienes material grabado, pero los videos no retienen a quien los ve o no reflejan el nivel de tu negocio.',
      en: 'You have footage, but your videos don\'t hold attention or don\'t reflect the level of your business.'
    },
    beneficios: [
      { es: 'Ritmo pensado para redes', en: 'Pacing designed for social media' },
      { es: 'Una historia clara de principio a fin', en: 'A clear story from start to finish' },
      { es: 'Formato listo para publicar', en: 'Ready-to-post formats' }
    ],
    paraQuien: {
      es: 'Negocios y marcas que quieren comunicar en video de forma constante y con identidad propia.',
      en: 'Businesses and brands that want to communicate through video consistently, with their own identity.'
    },
    entregables: [
      { es: 'Reels', en: 'Reels' },
      { es: 'Shorts', en: 'Shorts' },
      { es: 'Piezas audiovisuales', en: 'Video pieces' }
    ],
    visual: 'video'
  },
  {
    id: 'contenido',
    activo: false,
    numero: '03',
    etiqueta: { es: 'Dirección', en: 'Direction' },
    nombre: { es: 'Contenido digital', en: 'Digital content' },
    resumen: {
      es: 'Ordenamos tus ideas y construimos una línea visual consistente para que tu perfil tenga sentido de principio a fin.',
      en: 'We organise your ideas and build a consistent visual line so your profile makes sense from top to bottom.'
    },
    problema: {
      es: 'Publicas sin un hilo conductor: cada pieza se ve distinta y el perfil no transmite quién eres.',
      en: 'You post without a common thread: every piece looks different and your profile doesn\'t say who you are.'
    },
    beneficios: [
      { es: 'Perfil coherente y reconocible', en: 'A coherent, recognisable profile' },
      { es: 'Ideas ordenadas antes de publicar', en: 'Ideas organised before posting' },
      { es: 'Menos improvisación', en: 'Less improvisation' }
    ],
    paraQuien: {
      es: 'Negocios con redes activas que necesitan orden, o perfiles nuevos que quieren empezar bien.',
      en: 'Businesses with active accounts that need order, or new profiles that want to start on the right foot.'
    },
    entregables: [
      { es: 'Línea visual', en: 'Visual line' },
      { es: 'Orden de ideas', en: 'Content planning' },
      { es: 'Perfil coherente', en: 'Coherent profile' }
    ],
    visual: 'grilla'
  },
  {
    id: 'marca',
    activo: false,
    numero: '04',
    etiqueta: { es: 'Identidad', en: 'Identity' },
    nombre: { es: 'Imagen de marca', en: 'Brand image' },
    resumen: {
      es: 'Paletas, tipografías y recursos gráficos que reflejan la personalidad de tu negocio y lo diferencian.',
      en: 'Palettes, typefaces and graphic assets that reflect your business\'s personality and set it apart.'
    },
    problema: {
      es: 'Tu marca no tiene una imagen definida, o la que tiene ya no representa lo que tu negocio es hoy.',
      en: 'Your brand has no defined look, or the one it has no longer represents what your business is today.'
    },
    beneficios: [
      { es: 'Una imagen que se reconoce', en: 'A look people recognise' },
      { es: 'Coherencia en cada punto de contacto', en: 'Consistency at every touchpoint' },
      { es: 'Diferenciación frente a la competencia', en: 'Differentiation from competitors' }
    ],
    paraQuien: {
      es: 'Emprendimientos que comienzan y negocios que necesitan un nuevo comienzo visual.',
      en: 'New ventures, and businesses that need a fresh visual start.'
    },
    entregables: [
      { es: 'Paletas', en: 'Palettes' },
      { es: 'Tipografías', en: 'Typography' },
      { es: 'Recursos gráficos', en: 'Graphic assets' }
    ],
    visual: 'paleta'
  },
  {
    /* PENDIENTE DE VALIDAR: aparece en los textos originales ("Estrategia social")
       y en el showreel ("Estrategias digitales"). Cambia activo a true cuando
       confirmes que es un servicio independiente. */
    id: 'estrategia',
    activo: false,
    numero: '05',
    etiqueta: { es: 'Estrategia', en: 'Strategy' },
    nombre: { es: 'Estrategia social', en: 'Social strategy' },
    resumen: {
      es: 'Definimos qué decir, a quién y por qué canal, para que cada publicación tenga un propósito.',
      en: 'We define what to say, to whom and on which channel, so every post has a purpose.'
    },
    problema: { es: 'Publicas con frecuencia, pero sin objetivos claros.', en: 'You post often, but without clear goals.' },
    beneficios: [
      { es: 'Objetivos definidos', en: 'Defined goals' },
      { es: 'Mensajes alineados', en: 'Aligned messages' },
      { es: 'Decisiones con sentido', en: 'Decisions that make sense' }
    ],
    paraQuien: { es: 'Negocios que quieren dar dirección a su presencia en redes.', en: 'Businesses that want direction for their social presence.' },
    entregables: [{ es: 'Estrategia de contenidos', en: 'Content strategy' }],
    visual: 'grilla'
  }
];
