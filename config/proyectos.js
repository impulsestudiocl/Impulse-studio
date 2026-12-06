/* =====================================================================
   PROYECTOS / PORTAFOLIO
   - conceptual: true → se muestra la etiqueta "Proyecto conceptual".
     Cámbialo a false SOLO si el proyecto se realizó para un cliente real
     y tienes autorización para mostrarlo.
   - categorias: se usan para los filtros del portafolio.
   - media.tipo: 'video' | 'imagen' | 'maqueta'
   - caso: secciones del caso de estudio. Toda sección vacía ('' o [])
     se oculta. "resultados" solo debe llenarse con datos reales medidos.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.categoriasProyecto = ['Redes sociales', 'Edición de video', 'Identidad visual'];

IMPULSE.proyectos = [
  {
    id: 'casa-del-cafe',
    conceptual: true,
    titulo: 'La Casa del Café',
    subtitulo: 'Rediseño de perfil para una cafetería',
    categorias: ['Redes sociales', 'Edición de video', 'Identidad visual'],
    servicios: ['Contenido digital', 'Imagen de marca', 'Edición de video'],
    anio: '',
    media: {
      tipo: 'video',
      poster: 'assets/img/showreel-poster.webp',
      video: 'assets/video/showreel-completo.mp4',
      alt: 'Perfil de Instagram de La Casa del Café rediseñado con una paleta verde oliva y café'
    },
    caso: {
      presentacion: 'La pieza central de nuestro showreel: la transformación del perfil de Instagram de una cafetería de especialidad, de un feed improvisado a una identidad reconocible.',
      contexto: 'Una cafetería de barrio con buen producto, pero con una presencia digital que no lo reflejaba.',
      desafio: 'Fotografías de estilos distintos, destacados sin orden y una biografía poco clara. El perfil no comunicaba la calidad del lugar.',
      propuesta: 'Una línea visual cálida en verde oliva, café y crema; destacados con iconografía propia; una biografía ordenada y una grilla que se lee como un todo.',
      proceso: ['Análisis del perfil existente', 'Definición de paleta y tono visual', 'Diseño de destacados y piezas para la grilla', 'Edición del video de presentación'],
      identidad: { imagen: 'assets/img/paleta-cafe.webp', alt: 'Paleta de colores definida para el proyecto, mostrada en el showreel' },
      material: [
        { imagen: 'assets/img/comparador-antes.webp', alt: 'Perfil antes del rediseño', pie: 'Antes' },
        { imagen: 'assets/img/comparador-despues.webp', alt: 'Perfil después del rediseño', pie: 'Después' }
      ],
      resultado: 'Un perfil con identidad propia, coherente en cada publicación y alineado con la experiencia del local.',
      resultados: [] /* Ej.: [{ valor: '+40%', texto: 'alcance mensual' }]. Solo datos reales. */
    }
  },
  {
    id: 'cafe-de-barrio',
    conceptual: true,
    titulo: 'Café de Barrio',
    subtitulo: 'Una identidad con sabor',
    categorias: ['Identidad visual'],
    servicios: ['Dirección visual', 'Concepto de marca'],
    anio: '',
    media: { tipo: 'maqueta', maqueta: 'cafe' },
    caso: {
      presentacion: 'Exploración de identidad para un café de barrio: cercano, cálido y con una voz propia.',
      contexto: '',
      desafio: 'Construir una marca que se sienta de barrio sin verse improvisada.',
      propuesta: 'Tipografía serif editorial, fondo crema y un mensaje simple: «Un buen día empieza aquí».',
      proceso: ['Concepto de marca', 'Dirección visual', 'Aplicaciones gráficas'],
      identidad: null,
      material: [],
      resultado: '',
      resultados: []
    }
  },
  {
    id: 'impulse-social',
    conceptual: true,
    titulo: 'Impulse / Social',
    subtitulo: 'Contenido que destaca',
    categorias: ['Redes sociales', 'Edición de video'],
    servicios: ['Reels', 'Edición', 'Estrategia social'],
    anio: '',
    media: { tipo: 'maqueta', maqueta: 'social' },
    caso: {
      presentacion: 'Línea de contenido propia del estudio, pensada para detener el scroll.',
      contexto: '',
      desafio: 'En un feed saturado, la mayoría de las publicaciones se pasan por alto en menos de un segundo.',
      propuesta: 'Tipografía de alto impacto, verde de marca y mensajes cortos: «Stop the scroll».',
      proceso: ['Concepto', 'Diseño de piezas', 'Edición de Reels'],
      identidad: null,
      material: [],
      resultado: '',
      resultados: []
    }
  }
];
