/* =====================================================================
   SERVICIOS
   - activo: false  → el servicio no se muestra ni aparece en el cotizador.
   - visual: 'video' | 'grilla' | 'paleta'  → demostración visual de la tarjeta.
   - Los textos se basan en el contenido original del sitio. Revísalos.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.servicios = [
  {
    id: 'video',
    activo: true,
    numero: '01',
    etiqueta: 'Movimiento',
    nombre: 'Edición de video',
    resumen: 'Reels, Shorts y piezas audiovisuales con ritmo, intención y una historia que engancha desde el primer segundo.',
    problema: 'Tienes material grabado, pero los videos no retienen a quien los ve o no reflejan el nivel de tu negocio.',
    beneficios: ['Ritmo pensado para redes', 'Una historia clara de principio a fin', 'Formato listo para publicar'],
    paraQuien: 'Negocios y marcas que quieren comunicar en video de forma constante y con identidad propia.',
    entregables: ['Reels', 'Shorts', 'Piezas audiovisuales'],
    visual: 'video'
  },
  {
    id: 'contenido',
    activo: true,
    numero: '02',
    etiqueta: 'Dirección',
    nombre: 'Contenido digital',
    resumen: 'Ordenamos tus ideas y construimos una línea visual consistente para que tu perfil tenga sentido de principio a fin.',
    problema: 'Publicas sin un hilo conductor: cada pieza se ve distinta y el perfil no transmite quién eres.',
    beneficios: ['Perfil coherente y reconocible', 'Ideas ordenadas antes de publicar', 'Menos improvisación'],
    paraQuien: 'Negocios con redes activas que necesitan orden, o perfiles nuevos que quieren empezar bien.',
    entregables: ['Línea visual', 'Orden de ideas', 'Perfil coherente'],
    visual: 'grilla'
  },
  {
    id: 'marca',
    activo: true,
    numero: '03',
    etiqueta: 'Identidad',
    nombre: 'Imagen de marca',
    resumen: 'Paletas, tipografías y recursos gráficos que reflejan la personalidad de tu negocio y lo diferencian.',
    problema: 'Tu marca no tiene una imagen definida, o la que tiene ya no representa lo que tu negocio es hoy.',
    beneficios: ['Una imagen que se reconoce', 'Coherencia en cada punto de contacto', 'Diferenciación frente a la competencia'],
    paraQuien: 'Emprendimientos que comienzan y negocios que necesitan un nuevo comienzo visual.',
    entregables: ['Paletas', 'Tipografías', 'Recursos gráficos'],
    visual: 'paleta'
  },
  {
    /* PENDIENTE DE VALIDAR: aparece en los textos originales ("Estrategia social")
       y en el showreel ("Estrategias digitales"). Cambia activo a true cuando
       confirmes que es un servicio independiente. */
    id: 'estrategia',
    activo: false,
    numero: '04',
    etiqueta: 'Estrategia',
    nombre: 'Estrategia social',
    resumen: 'Definimos qué decir, a quién y por qué canal, para que cada publicación tenga un propósito.',
    problema: 'Publicas con frecuencia, pero sin objetivos claros.',
    beneficios: ['Objetivos definidos', 'Mensajes alineados', 'Decisiones con sentido'],
    paraQuien: 'Negocios que quieren dar dirección a su presencia en redes.',
    entregables: ['Estrategia de contenidos'],
    visual: 'grilla'
  }
];
