/* =====================================================================
   TEXTOS
   - meta: título y descripción de la portada para Google. {desde} se
     reemplaza por el precio del plan más barato.
   - en: la versión en inglés de los textos de index.html. La clave es el
     data-i18n de cada elemento; el español se edita en index.html.
   - ui: textos que escribe el código (avisos, formulario, cotizador), en
     los dos idiomas.
   Planes y extras: config/precios.js · Preguntas: config/contenido.js ·
   Proyectos: config/proyectos.js · Condiciones: config/legales.js
   Después de editar: node herramientas/generar.js
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.textos = {
  meta: {
    es: {
      titulo: 'Diseño de páginas web y tiendas online en Chile · Impulse Studio',
      descripcion: 'Diseñamos páginas web y tiendas online a medida para negocios de Chile. Planes desde {desde}, con dominio y hosting por un año. Se paga una sola vez.'
    },
    en: {
      titulo: 'Web design and online stores in Chile · Impulse Studio',
      descripcion: 'We design custom websites and online stores for businesses in Chile. Plans from {desde}, with domain and hosting for one year. You pay just once.'
    }
  },

  en: {
    skip: 'Skip to content',
    logoHome: 'Impulse Studio, go to home',
    navMain: 'Main navigation', navSecondary: 'Secondary navigation', menu: 'Menu',
    navWork: 'Work', navPricing: 'Plans', navProcess: 'How we work', navAbout: 'About us', navFaq: 'FAQ', navContact: 'Contact',
    langSwitch: 'ES: switch language to Spanish', langName: 'Español',
    ctaQuote: 'Get a quote', meetCta: 'Book a meeting',

    heroTitle: 'Ideas that <br class="solo-movil">get noticed<span class="punto">.</span>',
    heroWhat: 'Custom websites and online stores for businesses in Chile',
    heroLead: 'We take care of the design, the development, the domain and the first year of hosting. You get a website ready to serve customers.',
    heroPlans: 'See plans from <span data-monto="desde"></span>',
    heroWa: 'Message us on WhatsApp',
    heroOnce: 'You pay for your website just once. Monthly maintenance is optional.',
    muLabel: 'Websites designed by Impulse Studio', muPick: 'Choose a website',

    csTitle: 'From licence plate to part<span class="punto">.</span>',
    csLead: 'Solucar Más sells car parts online. We built them a store that starts with the one thing everybody knows about their car: the licence plate.',
    csCta: 'See the full case', csVisit: 'Visit solucarmas.cl',

    cmpTitle: 'Before and after<span class="punto">.</span>',
    cmpIntro: 'Selvática is a concept project of ours. It is the same perfume shop with a common template and with a custom design. Drag the line to compare.',
    cmpAltBefore: 'Before: generic page of the perfume shop, with a gold free-shipping banner, a photo with text on top and cards with emojis',
    cmpAltAfter: 'After: Selvática page, with a black background, the name in fine letters and the green 3D bottle in the centre',
    cmpRange: 'Comparison position between before and after', before: 'Before', after: 'After',

    pxTitle: 'Plans with the price upfront<span class="punto">.</span>',
    pxIntro: 'The price you see is the total. You pay it just once, before we start.',
    pxWebpay: 'You can do it right here with Webpay, by debit, credit or prepaid card.',
    pxCompare: 'Compare the three plans', pxOwn: 'Already have a website? See how we can improve it',
    pxTrust: '<li><b>60-day warranty</b> We fix errors in our development at no cost.</li><li><b>The domain is in your name</b> And once the payment is complete you get the site with all its access details.</li><li><b>Everything in writing</b> Price, scope and delivery date, before we start. <a class="enlace" href="condiciones/" data-legal>Read the terms</a></li>',

    procTitle: 'How we work<span class="punto">.</span>',
    procIntro: 'No jargon, no surprises: you know what happens at each stage, what we need from you and when you pay.',
    procSteps: '<li><div><h3 class="display">We talk</h3><p>You tell us what you sell, who you sell to and what your website needs to do. We recommend the plan that really fits and send you the quote in writing.</p></div><p>On WhatsApp or video call</p></li>' +
      '<li><div><h3 class="display">We design</h3><p>Before writing any code we show you how your site will look, and we adjust it with you in the revision rounds of your plan.</p></div><p>You pay the full amount and we start</p></li>' +
      '<li><div><h3 class="display">We build</h3><p>We bring the design to life: fast, easy to use on a phone and ready to be found on Google.</p></div><p>You try it on your phone and on your computer</p></li>' +
      '<li><div><h3 class="display">We launch</h3><p>When you approve the result, we put your website online and hand over the access details. If you like, we look after it every month with maintenance.</p></div><p>With a 60-day technical warranty</p></li>',

    tmTitle: 'Two founders. One vision<span class="punto">.</span>',
    tmText: 'We are Cristóbal and Alonso, the founders of Impulse Studio. We combine design, technology and strategy to help businesses grow online. You work directly with us, from the first conversation until your website is live.',
    tmLegal: 'We are a registered company: Impulse Studio SpA, tax ID (RUT) 78.580.608-5.',

    rlTitle: 'Ideas in motion<span class="punto">.</span>',
    rlIntro: 'On our social media we post animations and design tests made in the studio.',
    rlPlay: 'Watch the video: ',

    faqTitle: 'Before we start<span class="punto">.</span>',
    faqAsk: 'Can’t find your answer?', faqWa: 'Message us on WhatsApp', faqTerms: 'Read the full terms',

    quoteTitle: 'Tell us about your project<span class="punto">.</span>',
    quoteIntro: 'Write to us even if you don’t know which plan you need yet. We reply by email with a proposal and the price in writing.',
    quoteWa: 'I’d rather talk on WhatsApp',
    qfName: 'Your name', qfNameErr: 'Please enter your name.',
    qfEmail: 'Your email', qfEmailErr: 'Check the email: that’s where we reply.',
    qfPhone: 'Your WhatsApp', optional: '(optional)',
    qfIdeaErr: 'Tell us in one line what you need.',
    qfConsent: 'I authorise Impulse Studio to store this information to reply to me.', qfConsentLink: 'See how we look after it',
    qfConsentErr: 'We need your permission to store the request.',
    sendDirect: 'Send request', sendWa: 'Send via WhatsApp', sendMail: 'Prepare an email', copyRequest: 'Copy the request',

    ftTitle: 'Ready for your brand to get noticed?', ftCta: 'See plans and prices', ftWa: 'or message us on WhatsApp',
    footTag: 'Ideas with intent. Brands with personality.', footExplore: 'Explore',
    terms: 'Terms', privacy: 'Privacy', backTop: 'Back to top', waFloat: 'Message us on WhatsApp', close: 'Close',

    privacyDialog: 'How we look after your data',
    privacy1: 'This site doesn’t use advertising cookies or measure your visit. What you write in the form and your quote stay in your browser until you decide to send them.',
    privacyDirect: 'When you press “Send request” we store your name, your email, your WhatsApp if you entered it and your request, so we can reply. We don’t sell your data or use it for advertising, and you can ask us to delete it by writing to contacto@impulsestudio.cl.',
    privacy2: 'If you accept measurement, we use Google Analytics 4 to understand, in aggregate, how the page is used. You can change your decision at any time.',
    privacyReset: 'Change my measurement choice', privacyFull: 'Read the full policy'
  },

  ui: {
    /* encabezado, ventanas y avisos */
    themeDark: { es: 'Activar modo oscuro', en: 'Switch to dark mode' },
    themeLight: { es: 'Activar modo claro', en: 'Switch to light mode' },
    menuOpen: { es: 'Abrir menú', en: 'Open menu' },
    menuClose: { es: 'Cerrar menú', en: 'Close menu' },
    close: { es: 'Cerrar', en: 'Close' },
    copy: { es: 'Copiar', en: 'Copy' },
    copyEmail: { es: 'Copiar el correo', en: 'Copy the email address' },
    emailCopied: { es: 'Correo copiado.', en: 'Email copied.' },
    copyFail: { es: 'No se pudo copiar. Selecciona el texto y cópialo.', en: 'Couldn’t copy. Select the text and copy it.' },
    cmpValue: { es: 'Se ve el {n} % del después', en: '{n}% of the after view is visible' },
    muPausa: { es: 'Pausar', en: 'Pause' },
    muSigue: { es: 'Reanudar', en: 'Play' },
    verEn: { es: 'Ver en {red}', en: 'Watch on {red}' },

    /* cotizador (assets/js/precios.js) */
    cotExtrasTitulo: { es: 'Suma lo que necesites', en: 'Add what you need' },
    cotExtrasNota: { es: 'Es opcional: el plan ya funciona por sí solo. Si un extra necesita otro, lo sumamos y te avisamos.', en: 'It’s optional: the plan already works on its own. If an extra needs another one, we add it and let you know.' },
    cotPropia: { es: 'Mejorar una web que ya existe', en: 'Improve an existing website' },
    cotPropiaTitulo: { es: '¿Qué quieres hacer con tu web?', en: 'What do you want to do with your website?' },
    cotPropiaNota: { es: 'Elige uno o más servicios. No necesitas contratar un plan.', en: 'Choose one or more services. You don’t need to buy a plan.' },
    cotPropiaVacia: { es: 'Elige un servicio para ver tu total.', en: 'Choose a service to see your total.' },
    cotIncluido: { es: 'Incluido en tu plan', en: 'Included in your plan' },
    cotAlcance: { es: 'Qué incluye', en: 'What it includes' },
    cotCadaUno: { es: 'c/u', en: 'each' },
    cotDiferencia: { es: 'por la mejora', en: 'for the upgrade' },
    cotCantidad: { es: 'Cantidad: {x}', en: 'Quantity: {x}' },
    cotMenos: { es: 'Quitar uno', en: 'Remove one' },
    cotMas: { es: 'Agregar uno', en: 'Add one' },
    cotUno: { es: '1 elegido', en: '1 selected' },
    cotVarios: { es: '{n} elegidos', en: '{n} selected' },
    cotCuidado: { es: 'Mantención mensual', en: 'Monthly maintenance' },
    cotCuidadoResumen: { es: 'Cuidamos tu web cada mes, sin permanencia', en: 'We look after your site every month, no minimum term' },
    cotSinCuidado: { es: 'Sin mantención', en: 'No maintenance' },
    cotCuidadoDespues: { es: 'Puedes sumarla más adelante, cuando tu web ya esté publicada.', en: 'You can add it later, once your website is live.' },
    cotAlMes: { es: '{x} al mes', en: '{x} a month' },
    cotTitulo: { es: 'Tu cotización', en: 'Your quote' },
    cotTotal: { es: 'Total', en: 'Total' },
    cotEstimado: { es: 'Total estimado', en: 'Estimated total' },
    cotSubtotal: { es: 'Subtotal', en: 'Subtotal' },
    cotDesde: { es: 'desde {x}', en: 'from {x}' },
    cotPorCotizar: { es: 'por cotizar', en: 'to be quoted' },
    cotNotaDesde: { es: 'Los valores «desde» son estimados. Antes de empezar te damos el precio final por escrito.', en: '“From” prices are estimates. We give you the final price in writing before starting.' },
    cotNotaFalta: { es: 'Lo que está por cotizar no viene sumado: te damos su precio antes de empezar.', en: 'What is still to be quoted is not in this sum: we give you its price before starting.' },
    cotMes: { es: 'Mantención {x}: {precio} al mes, aparte del total.', en: '{x} maintenance: {precio} a month, separate from the total.' },
    cotSeguir: { es: 'Solicitar esta cotización', en: 'Request this quote' },
    cotWa: { es: 'Seguir por WhatsApp', en: 'Continue on WhatsApp' },
    cotReset: { es: 'Empezar de nuevo', en: 'Start over' },
    cotVacia: { es: 'Cotización reiniciada.', en: 'Quote cleared.' },
    cotSinPagar: { es: 'Solicitar sin pagar', en: 'Request without paying' },
    pagarWebpay: { es: 'Pagar {x} con Webpay', en: 'Pay {x} with Webpay' },
    cotMejor: { es: 'Con estos extras te conviene {plan}, que ya incluye {lista}.', en: 'With these extras, {plan} is the better deal: it already includes {lista}.' },
    cotAhorro: { es: 'Ahorras {x}.', en: 'You save {x}.' },
    cotCambiar: { es: 'Cambiar a {plan}', en: 'Switch to {plan}' },
    cotCambiaste: { es: 'Ahora tu cotización es con {plan}.', en: 'Your quote is now with {plan}.' },
    cotReemplaza: { es: '{x} reemplaza a {y}: no se cobran los dos.', en: '{x} replaces {y}: you only pay for one.' },
    cotNecesita: { es: '{x} necesita también: {lista}. Ya lo sumamos.', en: '{x} also needs: {lista}. We added it.' },
    cotBarraSeguir: { es: 'Continuar', en: 'Continue' },
    cotMsgPlan: { es: 'Me interesa el plan {plan} ({precio}).', en: 'I am interested in the {plan} plan ({precio}).' },
    cotMsgExtras: { es: 'Extras:', en: 'Extras:' },
    cotMsgPropia: { es: 'Ya tengo una web y necesito:', en: 'I already have a website and I need:' },
    cmpTitulo: { es: 'Comparar planes', en: 'Compare plans' },
    cmpQue: { es: 'Qué incluye', en: 'What it includes' },
    cmpSi: { es: 'Incluido', en: 'Included' },
    cmpNo: { es: 'No incluido', en: 'Not included' },
    cmpExtra: { es: 'Se suma por {x}', en: 'Add for {x}' },

    /* formulario (assets/js/contacto.js) */
    qfMsg: { es: '¿Qué necesitas?', en: 'What do you need?' },
    qfMsgPh: { es: 'Cuéntanos de tu negocio y qué te gustaría que hiciera tu web.', en: 'Tell us about your business and what you would like your website to do.' },
    qfMas: { es: '¿Algo más que debamos saber?', en: 'Anything else we should know?' },
    qfMasPh: { es: 'Nombre de tu negocio, fechas, páginas que te gustan…', en: 'Your business name, dates, pages you like…' },
    qfPropiaPh: { es: 'Pega el enlace de tu web y cuéntanos qué quieres mejorar.', en: 'Paste the link to your website and tell us what you want to improve.' },
    qfCambiar: { es: 'Cambiar', en: 'Change' },
    qfQuitar: { es: 'Quitar', en: 'Remove' },
    consulta: { es: 'Consulta general', en: 'General enquiry' },
    msgHola: { es: 'Hola, soy {name}.', en: 'Hi, I’m {name}.' },
    msgNota: { es: 'Mensaje:', en: 'Message:' },
    mailAsunto: { es: 'Cotización para {name}', en: 'Quote for {name}' },
    mailAbierto: { es: 'Se abrió tu aplicación de correo con el mensaje listo. Si no se abrió, escríbenos a {mail}.', en: 'Your email app opened with the message ready. If it didn’t, write to {mail}.' },
    waAbierto: { es: 'Termina de enviar tu mensaje en WhatsApp.', en: 'Finish sending your message on WhatsApp.' },
    copiada: { es: 'Solicitud copiada.', en: 'Request copied.' },
    qfSinPagar: { es: 'Enviar sin pagar', en: 'Send without paying' },
    qfPago: { es: 'El pago se hace en la página de Transbank. Al pagar aceptas nuestras {a} y tienes 10 días para {b}, mientras no hayamos empezado el trabajo.', en: 'You pay on Transbank’s own page. By paying you accept our {a} and have 10 days to {b}, as long as we have not started the work.' },
    qfPagoA: { es: 'condiciones', en: 'terms' },
    qfPagoB: { es: 'arrepentirte', en: 'change your mind' },
    abriendoWebpay: { es: 'Abriendo Webpay…', en: 'Opening Webpay…' },
    errWebpay: { es: 'No pudimos abrir Webpay y no se hizo ningún cobro. Puedes pagar desde tu cotización.', en: 'We couldn’t open Webpay and you were not charged. You can pay from your quote.' },
    enviando: { es: 'Enviando…', en: 'Sending…' },
    okTitulo: { es: 'Recibimos tu solicitud', en: 'We received your request' },
    okCorreo: { es: 'Te enviamos una copia a {mail}. Si no la ves, revisa la carpeta de spam. Te respondemos por ese correo.', en: 'We sent a copy to {mail}. If you can’t see it, check your spam folder. We will reply to that address.' },
    okSinCorreo: { es: 'No pudimos enviarte la copia por correo, pero ya la tenemos y te responderemos a {mail}.', en: 'We couldn’t email you the copy, but we have your request and will reply to {mail}.' },
    okFolio: { es: 'Este es el número de tu cotización:', en: 'This is your quote number:' },
    okVer: { es: 'Ver mi cotización', en: 'See my quote' },
    okPagar: { es: 'Ver mi cotización y pagar con Webpay', en: 'See my quote and pay with Webpay' },
    okOtra: { es: 'Enviar otra solicitud', en: 'Send another request' },
    errLimite: { es: 'Recibimos varias solicitudes seguidas desde aquí. Espera un rato o escríbenos por WhatsApp.', en: 'We received several requests in a row from here. Please wait a while or write to us on WhatsApp.' },
    errDatos: { es: 'Revisa tu nombre, tu correo y el mensaje, y vuelve a intentarlo.', en: 'Check your name, email and message, and try again.' },
    errGeneral: { es: 'No pudimos enviar la solicitud. Tus datos siguen aquí: vuelve a intentarlo, o mándala por WhatsApp o por correo.', en: 'We couldn’t send the request. Your details are still here: try again, or send it via WhatsApp or email.' },

    /* reunión */
    meetIntro: { es: 'Cuéntanos cómo prefieres conversar y te proponemos horarios. Nada se agenda solo: lo confirmamos contigo.', en: 'Tell us how you’d like to talk and we’ll suggest times. Nothing is booked automatically: we confirm it with you.' },
    meetIntroCal: { es: 'Elige un horario en el calendario o, si prefieres, mándanos tus datos y te proponemos opciones.', en: 'Pick a time in the calendar or, if you prefer, send us your details and we’ll suggest options.' },
    meetMode: { es: '¿Cómo prefieres conversar?', en: 'How would you like to talk?' },
    meetWhen: { es: 'Horario preferido', en: 'Preferred time' },
    meetName: { es: 'Tu nombre', en: 'Your name' },
    meetNameErr: { es: 'Escribe tu nombre.', en: 'Please enter your name.' },
    meetTopic: { es: '¿De qué quieres conversar?', en: 'What would you like to talk about?' },
    optional: { es: '(opcional)', en: '(optional)' },
    meetTopicPh: { es: 'Ej.: quiero renovar la web de mi cafetería', en: 'E.g. I want to refresh my coffee shop’s website' },
    meetOpenCal: { es: 'Abrir el calendario', en: 'Open the calendar' },
    meetHello: { es: 'Hola, soy {name}. Me gustaría agendar una reunión con Impulse Studio.', en: 'Hi, I’m {name}. I’d like to book a meeting with Impulse Studio.' },
    meetSubject: { es: 'Reunión con {name}', en: 'Meeting with {name}' },
    sendWa: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
    sendMail: { es: 'Preparar un correo', en: 'Prepare an email' },

    /* Webpay y página de cotización */
    wpCuotas: { es: 'Con tarjeta de crédito, hasta {n} cuotas de {x}.', en: 'By credit card, up to {n} instalments of {x}.' },
    wpCuotasSi: { es: 'Con tarjeta de crédito, hasta {n} cuotas sin interés de {x}.', en: 'By credit card, up to {n} interest-free instalments of {x}.' }
  }
};
