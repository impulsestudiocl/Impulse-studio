/* =====================================================================
   PLANES Y MODALIDADES
   - No hay precios oficiales: el botón dice «Solicitar cotización».
   - Si defines tarifas, completa «precio» (ej.: { es: 'Desde $150.000', en: 'From CLP 150,000' }).
   - colaboracion: id que se preselecciona en el cotizador detallado.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.planes = [
  {
    id: 'proyecto',
    nombre: { es: 'Proyecto individual', en: 'Single project' },
    descripcion: { es: 'Una necesidad concreta, resuelta de principio a fin.', en: 'One specific need, solved from start to finish.' },
    incluye: [
      { es: 'Un servicio o una pieza específica', en: 'One service or a specific piece' },
      { es: 'Dirección creativa del proyecto', en: 'Creative direction for the project' },
      { es: 'Revisión antes de la entrega', en: 'Review before delivery' }
    ],
    contenido: { es: 'Según el alcance acordado', en: 'Based on the agreed scope' },
    modalidad: { es: 'Pago por proyecto', en: 'Per-project payment' },
    precio: '',
    destacado: false,
    colaboracion: 'puntual'
  },
  {
    id: 'mensual',
    nombre: { es: 'Plan mensual', en: 'Monthly plan' },
    descripcion: { es: 'Presencia constante, con una línea visual que se mantiene mes a mes.', en: 'A steady presence, with a visual line that holds month after month.' },
    incluye: [
      { es: 'Edición de video y/o contenido digital', en: 'Video editing and/or digital content' },
      { es: 'Línea visual consistente', en: 'A consistent visual line' },
      { es: 'Planificación con tu equipo', en: 'Planning with your team' }
    ],
    contenido: { es: 'Cantidad mensual definida en la cotización', en: 'Monthly volume defined in the quote' },
    modalidad: { es: 'Colaboración mensual', en: 'Monthly collaboration' },
    precio: '',
    destacado: true,
    colaboracion: 'mensual'
  },
  {
    id: 'crecimiento',
    nombre: { es: 'Plan de crecimiento', en: 'Growth plan' },
    descripcion: { es: 'Para marcas que quieren evolucionar su imagen y su contenido a la vez.', en: 'For brands that want to evolve their image and their content at the same time.' },
    incluye: [
      { es: 'Imagen de marca', en: 'Brand image' },
      { es: 'Contenido digital', en: 'Digital content' },
      { es: 'Edición de video', en: 'Video editing' }
    ],
    contenido: { es: 'Definido según objetivos', en: 'Defined by goals' },
    modalidad: { es: 'Colaboración a largo plazo', en: 'Long-term collaboration' },
    precio: '',
    destacado: false,
    colaboracion: 'largo'
  },
  {
    id: 'personalizado',
    nombre: { es: 'Plan personalizado', en: 'Custom plan' },
    descripcion: { es: '¿Tu proyecto no encaja en ninguna caja? Lo diseñamos contigo.', en: 'Doesn\'t fit any box? We design it with you.' },
    incluye: [
      { es: 'Combinación libre de servicios', en: 'Any mix of services' },
      { es: 'Ritmo de trabajo a tu medida', en: 'A working rhythm that suits you' }
    ],
    contenido: { es: 'A medida', en: 'Tailored' },
    modalidad: { es: 'Por definir juntos', en: 'To be defined together' },
    precio: '',
    destacado: false,
    colaboracion: 'indefinido'
  }
];
