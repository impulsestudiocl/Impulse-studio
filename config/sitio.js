/* =====================================================================
   IMPULSE STUDIO · CONFIGURACIÓN GENERAL
   Edita este archivo para cambiar datos de contacto, redes y analítica.
   Todo campo vacío ('') se oculta automáticamente en la página.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.sitio = {
  nombre: 'Impulse Studio',
  lema: 'Ideas que se hacen notar',
  ubicacion: 'Chile',

  /* Dominio definitivo, con https:// y barra final.
     Mientras esté vacío no se generan etiquetas canónicas desde JS.
     Recuerda actualizar también sitemap.xml, robots.txt y la etiqueta
     <link rel="canonical"> comentada en index.html. */
  dominio: '',

  whatsapp: {
    numero: '56999438916',          // Solo dígitos, con código de país (56 = Chile)
    visible: '+56 9 9943 8916',     // Cómo se muestra el número en la página
    saludo: 'Hola, Impulse Studio.' // Inicio de los mensajes rápidos
  },

  /* Correo oficial. Déjalo vacío si aún no existe: se oculta. */
  correo: '',

  /* Redes sociales. Completa la URL para que aparezca el enlace. */
  redes: [
    { red: 'Instagram', url: '' },
    { red: 'TikTok',    url: '' },
    { red: 'YouTube',   url: '' },
    { red: 'LinkedIn',  url: '' }
  ],

  /* Analítica (Google Analytics 4). Vacío = no se carga ningún rastreador.
     Si agregas un ID (formato G-XXXXXXXXXX), la página pedirá consentimiento
     antes de cargar Google Analytics. */
  analitica: {
    ga4Id: '',
    pedirConsentimiento: true
  }
};
