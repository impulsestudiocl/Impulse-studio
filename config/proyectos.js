/* =====================================================================
   PROYECTOS / PORTAFOLIO
   Cada proyecto tiene su propia página en proyectos/<id>/ (se genera con
   «node herramientas/generar.js» a partir de este archivo).

   - conceptual: true → etiqueta «Proyecto conceptual». Cámbialo a false
     SOLO si el proyecto se realizó para un cliente real con autorización.
   - categorias: ids de IMPULSE.categoriasProyecto (filtros).
   - servicios: ids de config/servicios.js (para «Cotizar algo similar»).
   - media.tipo: 'video' | 'imagen' | 'maqueta'
   - og: imagen para compartir (1200×630). Se genera automáticamente.
   - Toda sección vacía ('' o []) se oculta. «resultados» solo con datos
     reales medidos. La arquitectura admite 4 a 6 proyectos sin cambios.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.categoriasProyecto = [
  { id: 'redes',     nombre: { es: 'Redes sociales', en: 'Social media' } },
  { id: 'video',     nombre: { es: 'Edición de video', en: 'Video editing' } },
  { id: 'identidad', nombre: { es: 'Identidad visual', en: 'Visual identity' } }
];

IMPULSE.proyectos = [
  {
    id: 'casa-del-cafe',
    conceptual: true,
    titulo: 'La Casa del Café',
    subtitulo: { es: 'Rediseño de perfil para una cafetería', en: 'Profile redesign for a coffee shop' },
    categorias: ['redes', 'video', 'identidad'],
    servicios: ['contenido', 'marca', 'video'],
    anio: '',
    seo: {
      descripcion: {
        es: 'Proyecto conceptual de Impulse Studio: de un feed improvisado a una identidad reconocible para una cafetería de especialidad. Video, línea visual y paleta.',
        en: 'Impulse Studio concept project: from an improvised feed to a recognisable identity for a specialty coffee shop. Video, visual line and palette.'
      }
    },
    og: 'assets/img/og/casa-del-cafe.jpg',
    color: '#343d2c',
    media: {
      tipo: 'video',
      poster: 'assets/img/showreel-9x16-poster.webp',
      video: 'assets/video/showreel-9x16.mp4',
      alt: { es: 'Perfil de Instagram de La Casa del Café rediseñado con una paleta verde oliva y café', en: 'La Casa del Café Instagram profile redesigned with an olive green and coffee palette' }
    },
    reel: 'cap-1', /* capítulo del reproductor de reels asociado (config/videos.js) */
    caso: {
      presentacion: {
        es: 'La pieza central de nuestro showreel: la transformación del perfil de Instagram de una cafetería de especialidad, de un feed improvisado a una identidad reconocible.',
        en: 'The centrepiece of our showreel: transforming a specialty coffee shop\'s Instagram profile from an improvised feed into a recognisable identity.'
      },
      contexto: {
        es: 'Una cafetería de barrio con buen producto, pero con una presencia digital que no lo reflejaba.',
        en: 'A neighbourhood coffee shop with a great product, but an online presence that didn\'t show it.'
      },
      desafio: {
        es: 'Fotografías de estilos distintos, destacados sin orden y una biografía poco clara. El perfil no comunicaba la calidad del lugar.',
        en: 'Photos in different styles, unorganised highlights and an unclear bio. The profile didn\'t convey the quality of the place.'
      },
      propuesta: {
        es: 'Una línea visual cálida en verde oliva, café y crema; destacados con iconografía propia; una biografía ordenada y una grilla que se lee como un todo.',
        en: 'A warm visual line in olive green, coffee and cream; highlights with their own icons; a tidy bio and a grid that reads as a whole.'
      },
      proceso: [
        { es: 'Análisis del perfil existente', en: 'Review of the existing profile' },
        { es: 'Definición de paleta y tono visual', en: 'Palette and visual tone' },
        { es: 'Diseño de destacados y piezas para la grilla', en: 'Highlights and grid pieces' },
        { es: 'Edición del video de presentación', en: 'Editing the presentation video' }
      ],
      identidad: {
        imagen: 'assets/img/paleta-cafe.webp',
        alt: { es: 'Paleta de colores definida para el proyecto, mostrada en el showreel', en: 'Colour palette defined for the project, as shown in the showreel' },
        colores: ['#343D2C', '#C5A878', '#F2EEE6', '#101114', '#B7F34A']
      },
      comparar: true, /* muestra el comparador antes/después en la página del proyecto */
      galeria: [
        { imagen: 'assets/img/comparador-antes.webp', alt: { es: 'Perfil antes del rediseño', en: 'Profile before the redesign' }, pie: { es: 'Antes: estilos mezclados y destacados sin sistema', en: 'Before: mixed styles and unstructured highlights' } },
        { imagen: 'assets/img/comparador-despues.webp', alt: { es: 'Perfil después del rediseño', en: 'Profile after the redesign' }, pie: { es: 'Después: una grilla con la misma paleta cálida', en: 'After: a grid with the same warm palette' } },
        { imagen: 'assets/img/paleta-cafe.webp', alt: { es: 'Paleta de colores del proyecto', en: 'Project colour palette' }, pie: { es: 'Paleta definida para la marca', en: 'The brand\'s palette' } },
        { imagen: 'assets/img/reel-cap3.webp', alt: { es: 'Fotograma del perfil rediseñado en el showreel', en: 'Frame of the redesigned profile in the showreel' }, pie: { es: 'Fotograma del showreel', en: 'Showreel frame' } }
      ],
      resultado: {
        es: 'Un perfil con identidad propia, coherente en cada publicación y alineado con la experiencia del local.',
        en: 'A profile with its own identity, consistent in every post and aligned with the in-store experience.'
      },
      resultados: [] /* Ej.: [{ valor: '+40%', texto: { es: 'alcance mensual', en: 'monthly reach' } }]. Solo datos reales. */
    }
  },
  {
    id: 'cafe-de-barrio',
    conceptual: true,
    titulo: 'Café de Barrio',
    subtitulo: { es: 'Una identidad con sabor', en: 'An identity with flavour' },
    categorias: ['identidad'],
    servicios: ['marca'],
    anio: '',
    seo: {
      descripcion: {
        es: 'Exploración de identidad de Impulse Studio para un café de barrio: cercano, cálido y con voz propia. Proyecto conceptual.',
        en: 'Impulse Studio identity exploration for a neighbourhood café: warm, close and with its own voice. Concept project.'
      }
    },
    og: 'assets/img/og/cafe-de-barrio.jpg',
    color: '#f3f1ea',
    media: { tipo: 'maqueta', maqueta: 'cafe' },
    caso: {
      presentacion: {
        es: 'Exploración de identidad para un café de barrio: cercano, cálido y con una voz propia.',
        en: 'Identity exploration for a neighbourhood café: warm, approachable and with its own voice.'
      },
      contexto: '',
      desafio: {
        es: 'Construir una marca que se sienta de barrio sin verse improvisada.',
        en: 'Building a brand that feels local without looking improvised.'
      },
      propuesta: {
        es: 'Tipografía serif editorial, fondo crema y un mensaje simple: «Un buen día empieza aquí».',
        en: 'Editorial serif typography, a cream background and a simple message: “A good day starts here”.'
      },
      proceso: [
        { es: 'Concepto de marca', en: 'Brand concept' },
        { es: 'Dirección visual', en: 'Visual direction' },
        { es: 'Aplicaciones gráficas', en: 'Graphic applications' }
      ],
      identidad: { colores: ['#F3F1EA', '#161914', '#8A6A4A'] },
      comparar: false,
      galeria: [],
      resultado: '',
      resultados: []
    }
  },
  {
    id: 'impulse-social',
    conceptual: true,
    titulo: 'Impulse / Social',
    subtitulo: { es: 'Contenido que destaca', en: 'Content that stands out' },
    categorias: ['redes', 'video'],
    servicios: ['video', 'contenido'],
    anio: '',
    seo: {
      descripcion: {
        es: 'Línea de contenido propia de Impulse Studio, pensada para detener el scroll. Proyecto conceptual.',
        en: 'Impulse Studio\'s own content line, designed to stop the scroll. Concept project.'
      }
    },
    og: 'assets/img/og/impulse-social.jpg',
    color: '#12801a',
    media: { tipo: 'maqueta', maqueta: 'social' },
    caso: {
      presentacion: {
        es: 'Línea de contenido propia del estudio, pensada para detener el scroll.',
        en: 'The studio\'s own content line, designed to stop the scroll.'
      },
      contexto: '',
      desafio: {
        es: 'En un feed saturado, la mayoría de las publicaciones se pasan por alto en menos de un segundo.',
        en: 'In a crowded feed, most posts get skipped in under a second.'
      },
      propuesta: {
        es: 'Tipografía de alto impacto, verde de marca y mensajes cortos: «Stop the scroll».',
        en: 'High-impact typography, brand green and short messages: “Stop the scroll”.'
      },
      proceso: [
        { es: 'Concepto', en: 'Concept' },
        { es: 'Diseño de piezas', en: 'Piece design' },
        { es: 'Edición de Reels', en: 'Reels editing' }
      ],
      identidad: { colores: ['#12801A', '#F3F1EA', '#121410'] },
      comparar: false,
      galeria: [],
      resultado: '',
      resultados: []
    }
  }
];
