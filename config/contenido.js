/* =====================================================================
   PREGUNTAS FRECUENTES · ESTUDIO · EQUIPO · TESTIMONIOS
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

/* ---------- Preguntas frecuentes ----------
   Resumen de las condiciones completas (config/legales.js → /condiciones/). Si cambias pago,
   garantía, rondas o cancelación aquí, cámbialo también allá. activo: false → la oculta. */
IMPULSE.faq = [
  { activo: true,
    pregunta: { es: "¿El precio publicado es el total?", en: "Is the published price the total?" },
    respuesta: { es: "Sí. El precio que ves es lo que pagas por todo lo que aparece en el plan. Los valores que dicen «desde» son estimados: te damos el precio final por escrito antes de empezar.",
                 en: "Yes. The price you see is what you pay for everything listed in the plan. Prices that say «from» are estimates: we give you the final price in writing before starting." } },
  { activo: true,
    pregunta: { es: "¿Cómo se paga?", en: "How do I pay?" },
    respuesta: { es: "Pagas la mitad para comenzar y la otra mitad cuando apruebas el resultado. La primera la puedes pagar con Webpay y la segunda es por transferencia. No hay cobros sorpresa: cualquier cosa que no esté en tu cotización se conversa y se cotiza primero.",
                 en: "You pay half to start and the other half when you approve the result. You can pay the first with Webpay, and the second is by bank transfer. There are no surprise charges: anything outside your quote is discussed and quoted first." } },
  { activo: true,
    pregunta: { es: "¿Qué garantía tengo?", en: "What warranty do I get?" },
    respuesta: { es: "Durante 60 días desde la entrega corregimos gratis los errores de nuestro desarrollo, como un botón o un formulario que falla o una parte que no se ve bien. Las funciones nuevas y los cambios de diseño se cotizan aparte.",
                 en: "For 60 days after delivery we fix, at no cost, any error caused by our development, such as a button or form that fails or a part that doesn't display properly. New features and design changes are quoted separately." } },
  { activo: true,
    pregunta: { es: "¿Cuánto demora mi página?", en: "How long will my website take?" },
    respuesta: { es: "Impulse Landing, 3 días hábiles; Impulse Negocio, 5; Impulse Prime, 7. El plazo corre desde que pagas la primera mitad y nos mandas todo tu material: textos, fotos, logo y accesos. La fecha queda por escrito en tu cotización.",
                 en: "Impulse Landing, 3 business days; Impulse Business, 5; Impulse Prime, 7. The time runs from when you pay the first half and send us all your material: texts, photos, logo and access details. The date is written in your quote." } },
  { activo: true,
    pregunta: { es: "¿Qué necesitan de mí?", en: "What do you need from me?" },
    respuesta: { es: "Tu logo, fotos, textos y los datos de tu negocio. Si todavía no tienes logo, puedes sumarlo como extra: es gratis para los primeros 5 clientes de Negocio y Prime, a cambio de tu permiso para mostrar la página y un video con tu opinión real.",
                 en: "Your logo, photos, texts and business details. If you do not have a logo yet, you can add one as an extra: it is free for the first 5 Business and Prime clients, in exchange for permission to show the website and a video with your honest opinion." } },
  { activo: true,
    pregunta: { es: "¿Puedo pedir cambios?", en: "Can I ask for changes?" },
    respuesta: { es: "Sí. Cada plan trae rondas de modificaciones: 2 en Impulse Landing, 3 en Impulse Negocio y 4 en Impulse Prime. En cada ronda nos mandas todos tus ajustes juntos.",
                 en: "Yes. Each plan includes revision rounds: 2 in Impulse Landing, 3 in Impulse Business and 4 in Impulse Prime. In each round you send us all your changes together." } },
  { activo: true,
    pregunta: { es: "¿Qué pasa con el dominio y el hosting?", en: "What about the domain and hosting?" },
    respuesta: { es: "El dominio es tu dirección, como tunegocio.cl, y el hosting es el lugar donde vive tu web. Los dos vienen incluidos el primer año y el dominio queda a tu nombre. Antes de contratar te decimos cuánto cuesta renovarlos; con mantención Media o Completa, la renovación va incluida.",
                 en: "The domain is your address, like yourbusiness.cl, and hosting is where your site lives. Both are included for the first year and the domain is in your name. Before you sign up, we tell you how much it costs to renew them; with Standard or Full maintenance, renewal is included." } },
  { activo: true,
    pregunta: { es: "¿La página queda siendo mía?", en: "Is the website mine?" },
    respuesta: { es: "Sí. Cuando apruebas el resultado y pagas la segunda mitad, te entregamos el sitio hecho para ti y todos los accesos.",
                 en: "Yes. When you approve the result and pay the second half, we hand over the site made for you and all the access details." } },
  { activo: true,
    pregunta: { es: "¿La mantención es obligatoria?", en: "Is maintenance mandatory?" },
    respuesta: { es: "No. Es mensual, opcional y sin permanencia: la sumas cuando quieras y la terminas cuando quieras.",
                 en: "No. It is monthly, optional and has no minimum term: add it whenever you like and stop whenever you like." } },
  { activo: true,
    pregunta: { es: "¿Y si decido cancelar?", en: "What if I decide to cancel?" },
    respuesta: { es: "Pagas solo el trabajo hecho hasta ese momento y los gastos que hayas autorizado, como el dominio. Si pagaste más que eso, te devolvemos la diferencia.",
                 en: "You pay only for the work done up to that point and any costs you authorised, such as the domain. If you paid more than that, we refund the difference." } },
  { activo: true,
    pregunta: { es: "Ya tengo una web. ¿Me pueden ayudar?", en: "I already have a website. Can you help?" },
    respuesta: { es: "Sí. En Planes elige «Ya tengo una web» y pide una revisión, más velocidad o funciones nuevas, sin contratar un plan.",
                 en: "Yes. In Plans choose «I already have one» and ask for a review, more speed or new features, without buying a plan." } }
];

/* ---------- El estudio y el equipo ----------
   Misión, visión y filosofía provienen del sitio original.
   «historia» queda vacía: complétala con información real.
   La sección «Dos fundadores. Una visión.» la arma herramientas/generar.js con «equipo»
   (el primero va a la izquierda, igual que en la foto) y «fotoGrupal». Solo fotos reales. */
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
  /* Foto real de los dos (3:2): fundadores-800.webp y fundadores-1536.webp, sin retocar.
     Se escribe sin tamaño ni extensión. Vacío = la sección se ve sin foto. */
  fotoGrupal: 'assets/img/equipo/fundadores',
  fotoAlt: { es: 'Cristóbal Acharán, a la izquierda, y Alonso Romero, a la derecha, con poleras negras de Impulse Studio', en: 'Cristóbal Acharán, on the left, and Alonso Romero, on the right, wearing black Impulse Studio T-shirts' },
  equipo: [
    { nombre: 'Cristóbal Acharán', cargo: { es: 'Cofundador', en: 'Co-founder' }, area: { es: 'Diseño y desarrollo tecnológico', en: 'Design and technology' }, estudios: { es: 'Estudiante de Ingeniería Civil en Informática', en: 'Computer engineering student' } },
    { nombre: 'Alonso Romero', cargo: { es: 'Cofundador', en: 'Co-founder' }, area: { es: 'Estrategia y desarrollo comercial', en: 'Strategy and business development' }, estudios: { es: 'Estudiante de Derecho', en: 'Law student' } }
  ]
};

/* ---------- Testimonios ----------
   La sección permanece OCULTA mientras esta lista esté vacía.
   Agrega solo testimonios reales y con autorización. */
IMPULSE.testimonios = [
  /* { nombre: '', empresa: '', texto: { es: '', en: '' }, servicio: 'video', proyecto: '' } */
];
