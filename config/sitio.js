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

  /* Datos legales: aparecen en el pie, en /condiciones/, en /privacidad/ y en los datos para Google.
     Falta agregar aquí el domicilio si deciden publicarlo. */
  empresa: { razonSocial: 'Impulse Studio SpA', rut: '78.580.608-5', pais: 'Chile' },

  /* Dirección pública del sitio, con https:// y barra final.
     Si cambia, ejecuta «node herramientas/generar.js» para actualizar
     sitemap.xml, robots.txt, etiquetas canónicas y las demás páginas. */
  dominio: 'https://impulsestudio.cl/',

  whatsapp: {
    numero: '56999438916',          // Solo dígitos, con código de país (56 = Chile)
    visible: '+56 9 9943 8916',     // Cómo se muestra el número en la página
    saludo: { es: 'Hola, Impulse Studio.', en: 'Hi, Impulse Studio.' }
  },

  /* Correo oficial (aparece en contacto, menús, pie, cotizadores,
     diagnóstico y datos estructurados). Vacío = se oculta en todo el sitio. */
  correo: 'contacto@impulsestudio.cl',

  /* Envío directo de solicitudes (cotización rápida y detallada).
     Usa la Edge Function «enviar-solicitud» de Supabase: guarda la
     solicitud, avisa al equipo y envía una confirmación a la persona.
     - activo: false = el sitio vuelve a funcionar solo con WhatsApp y correo.
     - url: dirección pública de la función (no es una clave secreta).
     Antes de publicar con activo: true, configura el proveedor de correo
     en Supabase (ver supabase/README-CORREOS.md). */
  envioDirecto: {
    activo: true,
    url: 'https://dgugjibnqyubtoczsgqb.supabase.co/functions/v1/enviar-solicitud'
  },

  /* Redes sociales. Completa la URL para que aparezca el enlace.
     No se muestran perfiles sin URL confirmada. */
  redes: [
    { red: 'Instagram', url: 'https://www.instagram.com/impulsestudiocl/' },
    { red: 'TikTok',    url: 'https://www.tiktok.com/@impulsestudiocl' },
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

  /* Portada: secciones que se pueden ocultar sin borrarlas (true = visible). */
  portada: {
    antesDespues: true,   // antes y después de Selvática (herramientas/comparador.html)
    faq: true,            // preguntas frecuentes
    faqVisibles: 6        // cuántas se ven antes de «Ver más»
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
