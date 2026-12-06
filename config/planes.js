/* =====================================================================
   PLANES Y MODALIDADES
   - No hay precios oficiales: el botón siempre dice "Solicitar cotización".
   - Si en el futuro defines tarifas, completa "precio" (ej.: 'Desde $150.000').
   - colaboracion: id que se preselecciona en el cotizador
     ('puntual' | 'mensual' | 'largo' | 'indefinido').
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.planes = [
  {
    id: 'proyecto',
    nombre: 'Proyecto individual',
    descripcion: 'Una necesidad concreta, resuelta de principio a fin.',
    incluye: ['Un servicio o una pieza específica', 'Dirección creativa del proyecto', 'Revisión antes de la entrega'],
    contenido: 'Según el alcance acordado',
    modalidad: 'Pago por proyecto',
    precio: '',
    destacado: false,
    colaboracion: 'puntual'
  },
  {
    id: 'mensual',
    nombre: 'Plan mensual',
    descripcion: 'Presencia constante, con una línea visual que se mantiene mes a mes.',
    incluye: ['Edición de video y/o contenido digital', 'Línea visual consistente', 'Planificación con tu equipo'],
    contenido: 'Cantidad mensual definida en la cotización',
    modalidad: 'Colaboración mensual',
    precio: '',
    destacado: true,
    colaboracion: 'mensual'
  },
  {
    id: 'crecimiento',
    nombre: 'Plan de crecimiento',
    descripcion: 'Para marcas que quieren evolucionar su imagen y su contenido a la vez.',
    incluye: ['Imagen de marca', 'Contenido digital', 'Edición de video'],
    contenido: 'Definido según objetivos',
    modalidad: 'Colaboración a largo plazo',
    precio: '',
    destacado: false,
    colaboracion: 'largo'
  },
  {
    id: 'personalizado',
    nombre: 'Plan personalizado',
    descripcion: '¿Tu proyecto no encaja en ninguna caja? Lo diseñamos contigo.',
    incluye: ['Combinación libre de servicios', 'Ritmo de trabajo a tu medida'],
    contenido: 'A medida',
    modalidad: 'Por definir juntos',
    precio: '',
    destacado: false,
    colaboracion: 'indefinido'
  }
];
