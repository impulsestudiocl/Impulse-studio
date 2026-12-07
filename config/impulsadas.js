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
     nombre: 'Nombre de la marca',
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
];
