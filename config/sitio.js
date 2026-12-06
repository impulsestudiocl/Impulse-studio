/* =====================================================================
   IMPULSE STUDIO · CONFIGURACIÓN GENERAL (V2.1)
   Edita este archivo para cambiar datos de contacto, dominio, redes,
   calendario, idiomas y analítica. Todo campo vacío ('') se oculta.

   Textos bilingües: { es: 'texto en español', en: 'English text' }.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.sitio = {
  nombre: 'Impulse Studio',
  lema: { es: 'Ideas que se hacen notar', en: 'Ideas that get noticed' },
  ubicacion: { es: 'Chile', en: 'Chile' },

  /* Dirección pública del sitio, con https:// y barra final.
     Hoy es la dirección de GitHub Pages. Si contratas un dominio propio,
     cámbiala aquí y ejecuta «node herramientas/generar.js» para actualizar
     sitemap.xml, robots.txt, etiquetas canónicas y páginas de proyectos. */
  dominio: 'https://impulsestudiocl.github.io/impulse-studio-web/',

  whatsapp: {
    numero: '56999438916',          // Solo dígitos, con código de país (56 = Chile)
    visible: '+56 9 9943 8916',     // Cómo se muestra el número en la página
    saludo: { es: 'Hola, Impulse Studio.', en: 'Hi, Impulse Studio.' }
  },

  /* Correo oficial (aparece en contacto, menús, pie, cotizadores,
     diagnóstico y datos estructurados). Vacío = se oculta en todo el sitio. */
  correo: 'impulse.studio.cl@gmail.com',

  /* Redes sociales. Completa la URL para que aparezca el enlace.
     No se muestran perfiles sin URL confirmada. */
  redes: [
    { red: 'Instagram', url: '' },
    { red: 'TikTok',    url: '' },
    { red: 'YouTube',   url: '' },
    { red: 'LinkedIn',  url: '' }
  ],

  /* Agenda de reuniones.
     - url: enlace público de Calendly, Google Calendar (página de citas) u otro.
       Mientras esté vacío, la solicitud se envía por WhatsApp o correo.
     - No se muestran horarios: la disponibilidad se confirma al responder. */
  calendario: {
    url: '',
    proveedor: '',   // Ej.: 'Calendly' o 'Google Calendar'
    modalidades: [
      { id: 'video',    nombre: { es: 'Videollamada', en: 'Video call' } },
      { id: 'telefono', nombre: { es: 'Llamada telefónica', en: 'Phone call' } }
    ],
    franjas: [
      { es: 'Mañana', en: 'Morning' },
      { es: 'Tarde', en: 'Afternoon' },
      { es: 'Me adapto', en: 'I\'m flexible' }
    ]
  },

  /* Idiomas. El primero es el principal. La preferencia se guarda en el
     navegador y también se puede forzar con ?lang=en en la dirección. */
  idiomas: ['es', 'en'],

  /* Analítica (Google Analytics 4). Vacío = no se carga ningún rastreador.
     Con un ID (G-XXXXXXXXXX) la página pide consentimiento antes de cargarlo. */
  analitica: {
    ga4Id: '',
    pedirConsentimiento: true
  }
};
