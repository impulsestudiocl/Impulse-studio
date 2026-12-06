/* =====================================================================
   VIDEOS · portada y reproductor de reels
   Todos los videos son verticales 9:16. Usa solo material propio o con
   autorización. Formato recomendado: MP4 (H.264), 1080×1920 si el
   material original lo permite (sin escalar artificialmente), sin audio
   para la portada.

   PORTADA (portada): si agregas más de un video, se alternan con un
   fundido cada «duracion» segundos. Con uno solo, se reproduce en bucle.

   REELS (reels): cada elemento es un reel. Puede ser un archivo propio
   o un capítulo de un archivo (inicio/fin en segundos), lo que permite
   mostrar varias partes de un mismo video sin descargar más datos.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.videos = {
  portada: [
    {
      escritorio: 'assets/video/portada-9x16.mp4',        // 594×1056
      movil: 'assets/video/portada-9x16-movil.mp4',       // 540×960
      poster: 'assets/img/portada-9x16-poster.webp',
      posterMovil: 'assets/img/portada-9x16-poster-movil.webp',
      alt: {
        es: 'Fragmento del showreel de Impulse Studio: perfil rediseñado de una cafetería (proyecto conceptual)',
        en: 'Impulse Studio showreel clip: redesigned coffee shop profile (concept project)'
      }
    }
    /* Ejemplo de un segundo video:
    ,{ escritorio: 'assets/video/portada-2.mp4', movil: 'assets/video/portada-2-movil.mp4',
       poster: 'assets/img/portada-2.webp', posterMovil: 'assets/img/portada-2-movil.webp',
       alt: { es: '…', en: '…' } } */
  ],
  duracion: 8,

  /* Showreel completo (con sonido) */
  showreel: {
    video: 'assets/video/showreel-9x16.mp4',
    poster: 'assets/img/showreel-9x16-poster.webp',
    duracion: '0:41'
  },

  reels: [
    {
      id: 'cap-1',
      video: 'assets/video/showreel-9x16.mp4',
      inicio: 0, fin: 12.8,
      poster: 'assets/img/reel-cap1.webp',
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
      video: 'assets/video/showreel-9x16.mp4',
      inicio: 12.8, fin: 23.2,
      poster: 'assets/img/reel-cap2.webp',
      titulo: { es: 'La propuesta', en: 'The proposal' },
      categoria: { es: 'Identidad visual', en: 'Visual identity' },
      servicio: 'marca',
      proyecto: 'casa-del-cafe',
      descripcion: {
        es: 'Nueva línea visual: paleta, destacados con iconos propios y una grilla pensada como un todo.',
        en: 'A new visual line: palette, custom highlight icons and a grid designed as a whole.'
      }
    },
    {
      id: 'cap-3',
      video: 'assets/video/showreel-9x16.mp4',
      inicio: 23.2, fin: 41.2,
      poster: 'assets/img/reel-cap3.webp',
      titulo: { es: 'El perfil transformado', en: 'The transformed profile' },
      categoria: { es: 'Edición de video', en: 'Video editing' },
      servicio: 'video',
      proyecto: 'casa-del-cafe',
      descripcion: {
        es: 'El resultado presentado en video vertical, con ritmo y gráficos animados.',
        en: 'The result presented in vertical video, with pacing and animated graphics.'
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
