/* =====================================================================
   VIDEOS · portada y reproductor
   V2.3: el showreel es horizontal 16:9 (1280×720 en escritorio, 640×360 en
   móvil). El material original es vertical (9:16); se centra completo sobre
   un fondo desenfocado del mismo video, sin recortar ni agrandar el centro.
   Usa solo material propio o con autorización. MP4 (H.264).

   PORTADA (portada): con más de un video se alternan cada «duracion»
   segundos; con uno solo se reproduce en bucle, sin sonido.

   CAPÍTULOS (reels): partes del mismo archivo (inicio/fin en segundos).
   Aparecen bajo el video de portada y en el reproductor, sin descargar
   datos extra. «formato» puede ser '16:9' o '9:16'.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.videos = {
  formato: '16:9',
  portada: [
    {
      escritorio: 'assets/video/showreel-16x9.mp4',      // 1280×720, 40 s (el mismo archivo del showreel: se descarga una sola vez)
      movil: 'assets/video/portada-16x9-movil.mp4',      // 640×360, 40 s, sin audio
      poster: 'assets/img/showreel-16x9-poster.webp',
      posterMovil: 'assets/img/portada-16x9-poster-movil.webp',
      alt: {
        es: 'Showreel de Impulse Studio: rediseño del perfil de Instagram de una cafetería (proyecto conceptual)',
        en: 'Impulse Studio showreel: redesign of a coffee shop Instagram profile (concept project)'
      }
    }
  ],
  duracion: 8,

  /* Showreel completo (con sonido) */
  showreel: {
    video: 'assets/video/showreel-16x9.mp4',
    poster: 'assets/img/showreel-16x9-poster.webp',
    duracion: '0:40'
  },

  reels: [
    {
      id: 'cap-1',
      video: 'assets/video/showreel-16x9.mp4',
      formato: '16:9',
      inicio: 0, fin: 14,
      poster: 'assets/img/reel16-cap1.webp',
      titulo: { es: 'El punto de partida', en: 'The starting point' },
      categoria: { es: 'Diagnóstico', en: 'Diagnosis' },
      servicio: 'contenido',
      proyecto: 'casa-del-cafe',
      descripcion: {
        es: 'Un perfil con buen producto, pero con fotos de estilos distintos y destacados sin orden.',
        en: 'A profile with a great product, but mixed photo styles and unorganised highlights.'
      }
    },
    {
      id: 'cap-2',
      video: 'assets/video/showreel-16x9.mp4',
      formato: '16:9',
      inicio: 14, fin: 24,
      poster: 'assets/img/reel16-cap2.webp',
      titulo: { es: 'El proceso', en: 'The process' },
      categoria: { es: 'Identidad visual', en: 'Visual identity' },
      servicio: 'marca',
      proyecto: 'casa-del-cafe',
      descripcion: {
        es: 'Edición, paleta de colores y una línea visual pensada como un todo.',
        en: 'Editing, a colour palette and a visual line designed as a whole.'
      }
    },
    {
      id: 'cap-3',
      video: 'assets/video/showreel-16x9.mp4',
      formato: '16:9',
      inicio: 24, fin: 40.3,
      poster: 'assets/img/reel16-cap3.webp',
      titulo: { es: 'El perfil transformado', en: 'The transformed profile' },
      categoria: { es: 'Edición de video', en: 'Video editing' },
      servicio: 'video',
      proyecto: 'casa-del-cafe',
      descripcion: {
        es: 'El resultado presentado en video, con ritmo y gráficos animados.',
        en: 'The result presented on video, with pacing and animated graphics.'
      }
    }
  ],

  /* Comparador audiovisual: dos clips sincronizados de igual duración */
  comparador: {
    antes: 'assets/video/comparar-antes.mp4',
    despues: 'assets/video/comparar-despues.mp4',
    poster: 'assets/img/reel-cap1.webp',
    posterDespues: 'assets/img/reel-cap3.webp'
  }
};
