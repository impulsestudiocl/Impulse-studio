/* =====================================================================
   PREGUNTAS FRECUENTES · ESTUDIO · EQUIPO · TESTIMONIOS
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

/* ---------- Preguntas frecuentes ----------
   Las respuestas evitan comprometer plazos, garantías o políticas no
   confirmadas. REVÍSALAS. activo: false → oculta hasta confirmarla. */
IMPULSE.faq = [
  { activo: true,
    pregunta: { es: "¿El precio publicado es el total?", en: "Is the published price the total?" },
    respuesta: { es: "Sí. Incluye impuestos y todo lo que aparece en el plan. Si necesitas algo más, te lo cotizamos antes de empezar.",
                 en: "Yes. It includes taxes and everything listed in the plan. Anything else is quoted before we start." } },
  { activo: true,
    pregunta: { es: "¿Qué pasa con el dominio y el hosting?", en: "What about the domain and hosting?" },
    respuesta: { es: "El dominio es tu dirección, como tunegocio.cl, y el hosting es el lugar donde vive tu web. Los dos están incluidos el primer año. Después se renuevan aparte. El dominio queda registrado a tu nombre.",
                 en: "The domain is your address, like yourbusiness.cl, and hosting is where your site lives. Both are included for the first year and renewed separately afterwards. The domain is registered in your name." } },
  { activo: true,
    pregunta: { es: "¿Cuánto demora mi página?", en: "How long will my website take?" },
    respuesta: { es: "Depende del plan y de cuándo tengamos tus textos y fotos. Acordamos la fecha de entrega en la cotización, antes de empezar.",
                 en: "It depends on the plan and on when we receive your texts and photos. We agree on the delivery date in the quote, before starting." } },
  { activo: true,
    pregunta: { es: "¿Qué necesitan de mí?", en: "What do you need from me?" },
    respuesta: { es: "Tu logo, fotos, textos y los datos de tu negocio. Si todavía no tienes logo, puedes sumarlo como extra.",
                 en: "Your logo, photos, texts and business details. If you do not have a logo yet, you can add one as an extra." } },
  { activo: true,
    pregunta: { es: "¿Puedo pedir cambios?", en: "Can I ask for changes?" },
    respuesta: { es: "Sí. Cada plan trae rondas de modificaciones: 2 en Impulse Landing, 3 en Impulse Negocio y 4 en Impulse Prime.",
                 en: "Yes. Each plan includes revision rounds: 2 in Impulse Landing, 3 in Impulse Business and 4 in Impulse Prime." } },
  { activo: true,
    pregunta: { es: "¿La mantención es obligatoria?", en: "Is maintenance mandatory?" },
    respuesta: { es: "No. El plan es un pago único y la mantención es opcional. Puedes sumarla cuando quieras.",
                 en: "No. The plan is a one-off payment and maintenance is optional. You can add it whenever you like." } },
  { activo: true,
    pregunta: { es: "¿Cómo se paga y qué garantía tengo?", en: "How do I pay and what warranty do I get?" },
    respuesta: { es: "Depende de tu proyecto. La forma de pago, el plazo y la garantía quedan por escrito en tu cotización, antes de empezar.",
                 en: "It depends on your project. Payment method, timeline and warranty are written in your quote before we start." } },
  { activo: true,
    pregunta: { es: "Ya tengo una web. ¿Me pueden ayudar?", en: "I already have a website. Can you help?" },
    respuesta: { es: "Sí. En Planes elige «Ya tengo una web» y pide una revisión, más velocidad o funciones nuevas, sin contratar un plan.",
                 en: "Yes. In Plans choose \"I already have one\" and ask for a review, more speed or new features, without buying a plan." } }
];

/* ---------- El estudio y el equipo ----------
   Misión, visión y filosofía provienen del sitio original.
   «historia» y «equipo» quedan vacíos: complétalos con información real.
   La sección de fundadores se muestra sola cuando hay foto de los dos juntos
   (fotoGrupal, horizontal, 1600 px o más) o cuando cada persona de «equipo» tiene
   su retrato (vertical, 800 px o más). Solo fotos reales. Vista previa: ?equipo=ver */
IMPULSE.estudio = {
  historia: '', /* COMPLETAR: { es: '…', en: '…' } */
  mision: {
    es: 'Crear páginas web y tiendas online con personalidad propia, fáciles de usar y hechas para vender.',
    en: 'Creating websites and online stores with their own personality, easy to use and made to sell.'
  },
  vision: {
    es: 'Que tu negocio no solo se vea bien: que se sienta propio, conecte con las personas correctas y permanezca en su memoria.',
    en: 'For your business not just to look good, but to feel like your own, connect with the right people and stay in their memory.'
  },
  filosofia: {
    es: 'Un enfoque flexible y cercano, pensado para negocios que quieren crecer sin perder su esencia.',
    en: 'A flexible, hands-on approach for businesses that want to grow without losing their essence.'
  },
  fotoGrupal: '', /* ej.: 'assets/img/equipo/fundadores.webp' */
  equipo: [
    { nombre: 'Alonso Romero', rol: { es: 'Cofundador · Dirección comercial y estrategia', en: 'Co-founder · Sales and strategy' }, foto: '' },
    { nombre: 'Cristóbal', rol: { es: 'Cofundador · Dirección creativa y tecnológica', en: 'Co-founder · Creative and technology direction' }, foto: '' }
    /* Formato completo (SOLO con datos reales):
    { nombre: 'Nombre Apellido',
      rol: { es: 'Dirección creativa', en: 'Creative direction' },
      especialidades: [{ es: 'Edición', en: 'Editing' }],
      foto: 'assets/img/equipo/nombre.webp',
      enlaces: [{ red: 'Instagram', url: 'https://instagram.com/...' }] },
    */
  ]
};

/* ---------- Testimonios ----------
   La sección permanece OCULTA mientras esta lista esté vacía.
   Agrega solo testimonios reales y con autorización. */
IMPULSE.testimonios = [
  /* { nombre: '', empresa: '', texto: { es: '', en: '' }, servicio: 'video', proyecto: '' } */
];
