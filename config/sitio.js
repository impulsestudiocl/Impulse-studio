/* =====================================================================
   IMPULSE STUDIO · CONFIGURACIÓN GENERAL
   Edita este archivo para cambiar datos de contacto, dominio, redes,
   calendario, Navidad y analítica. Después de editar:
   node herramientas/generar.js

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

  /* Correo oficial: contacto, menú, pie, formularios y datos para Google. */
  correo: 'contacto@impulsestudio.cl',

  /* Envío directo de solicitudes. Usa la Edge Function «enviar-solicitud»
     de Supabase: guarda la solicitud, avisa al equipo y envía una
     confirmación a la persona (ver supabase/README-CORREOS.md).
     - activo: false = el formulario queda solo con WhatsApp y correo.
     - url: dirección pública de la función (no es una clave secreta). */
  envioDirecto: {
    activo: true,
    url: 'https://dgugjibnqyubtoczsgqb.supabase.co/functions/v1/enviar-solicitud'
  },

  /* Redes sociales oficiales. Aparecen en el pie, en «Ideas en movimiento»
     y en los datos para Google. Solo perfiles confirmados. */
  redes: [
    { red: 'Instagram', url: 'https://www.instagram.com/impulsestudiocl/', usuario: '@impulsestudiocl' },
    { red: 'TikTok', url: 'https://www.tiktok.com/@impulsestudiocl', usuario: '@impulsestudiocl' }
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

  /* Cuántas preguntas frecuentes se ven antes de «Ver más». */
  preguntasVisibles: 6,

  /* Gorro en el logo, guirnalda y árbol en los planes. Se encienden solos
     todos los años entre estas fechas (mes-día). Fuera de fecha no se carga
     nada. Para verlos antes: agrega ?navidad=1 a la dirección. */
  navidad: { activa: true, desde: '12-01', hasta: '12-31' },

  /* Analítica (Google Analytics 4). Vacío = no se carga ningún rastreador.
     Con un ID (G-XXXXXXXXXX) la página pide consentimiento antes de cargarlo. */
  analitica: {
    ga4Id: '',
    pedirConsentimiento: true
  }
};
