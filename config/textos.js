/* =====================================================================
   TEXTOS E IDIOMAS
   - meta: título y descripción de la página principal por idioma
           (el español también se escribe en index.html con generar.js).
   - en:   traducción al inglés de los textos fijos del HTML (atributo
           data-i18n="clave"). El español vive en el propio HTML.
   - ui:   textos de la interfaz generada con JavaScript, en ambos idiomas.
   Para corregir una traducción, edita solo este archivo.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.textos = {
  meta: {
    es: { title: 'Diseño de páginas web y tiendas online en Chile · Impulse Studio',
          description: 'Diseñamos páginas web y tiendas online a medida para pequeños negocios en Chile. Planes desde $99.990, con dominio y hosting por un año. Cotiza en línea.' },
    en: { title: 'Web design and online stores in Chile · Impulse Studio',
          description: 'We design custom websites and online stores for small businesses in Chile. Plans from CLP 99,990, with domain and hosting for one year. Get a quote online.' }
  },

  en: {
    skip: 'Skip to content', menu: 'Menu', logoHome: 'Impulse Studio, go to home', navMain: 'Main navigation', navSecondary: 'Secondary navigation',
    navWork: 'Projects', navServices: 'Services', navProcess: 'Process', navDiagnosis: 'Check-up', navPlans: 'Plans', navContact: 'Contact',
    megaWorkToggle: 'Preview projects', megaServicesToggle: 'Preview services', langSwitch: 'ES: switch language to Spanish', langName: 'Español',
    ctaQuote: 'Get a quote', featuredProjects: 'Featured projects', meetCta: 'Book a meeting', meetK: 'Meeting',
    heroKicker: 'Made to fit · Independent Chilean studio', heroL1: 'Ideas that', heroL2: 'get', heroL3: 'noticed.', heroRec: 'Showreel',
    heroLead: 'Websites, video and content for businesses that want to stand out.',
    heroCta: 'Quote your project', heroWork: 'See projects', directContact: 'Direct contact', scroll: 'Scroll', scrollCue: 'Scroll to learn about the studio',
    showreelOpen: 'Watch showreel · with sound · 0:40', heroChapters: 'Showreel chapters', badgeText: 'Watch showreel · with sound · 0:40 · ', pause: 'Pause', play: 'Play', restart: 'Restart',
    ribbon: '<span>Video editing</span><span>Digital content</span><span>Brand image</span><span>Reels &amp; Shorts</span><span>Visual line</span><span>Identity</span><span>Video editing</span><span>Digital content</span><span>Brand image</span><span>Reels &amp; Shorts</span><span>Visual line</span><span>Identity</span>',
    manKicker: 'Our view', manTitle: 'It\'s not about posting more. It\'s about <em>saying something better.</em>',
    manBody: 'A visual eye plus strategy, so your brand is seen, feels like your own and is remembered.',
    workKicker: 'Portfolio', workTitle: 'Projects<span class="accent">.</span>', filterLabel: 'Filter projects by category', prevProject: 'Previous project', nextProject: 'Next project',
    workNote: '<strong>Concept</strong>: a studio exploration, not a client commission.',
    reelsKicker: 'Reels', reelsTitle: 'The showreel, chapter by chapter', reelsNote: 'Three parts of the same vertical video. It only plays when you choose it.',
    cmpKicker: 'Before and after', cmpTitle: 'Before and <span class="accent">after.</span>', cmpMode: 'Comparison type', cmpImage: 'Image', cmpVideo: 'Video',
    cmpHint: 'Drag the handle to compare the same profile before and after working on its identity.',
    cmpList: '<li><span><b>Jewellery takes centre stage.</b> Product photos without backgrounds, instead of a shop photo under a colour filter.</span></li><li><span><b>An organised catalogue.</b> Collections by type and metal, with search.</span></li><li><span><b>Direct enquiries.</b> Every piece has its own WhatsApp button.</span></li><li><span><b>A jeweller\'s look.</b> Midnight blue, gold and elegant typography.</span></li>',
    cmpMore: 'What changed', cmpIntro: 'A jewellery store: their previous website and the one we designed. Drag to compare.', navImp: 'Boosted', impTitle: 'Projects<span class="accent">.</span>', impIntro: 'Real websites we have designed and published.', cmpNote: 'Concept example taken from our showreel. Figures visible in the mockup are part of the simulation, not measured results.',
    cmpAltBefore: 'Before: the jewellery store\'s previous website, with a shop photo under a yellow filter and the name on top',
    cmpAltAfter: 'After: the jewellery store\'s new website, with a midnight blue background, gold headline and gold earrings as the focus',
    before: 'Before', after: 'After', cmpRange: 'Comparison position between before and after', cmpZoom: 'View full screen ⤢',
    vcNote: 'Two 8-second clips from the concept showreel, played in sync and without sound.',
    svcKicker: 'Solutions for your brand', svcTitle: 'Services<span class="accent">.</span>', svcIntro: 'Three disciplines that strengthen each other. Pick one or combine them: every service takes you straight to the quote form.',
    procKicker: 'Methodology', procTitle: 'How we <span class="accent">work.</span>', procIntro: 'A collaborative, transparent journey adapted to your project\'s real goals, so you know what to expect at every stage.',
    procSteps: '<li data-reveal><span>01</span><h3>We talk</h3><p>Your business, your audience and what you want to achieve.</p></li><li data-reveal><span>02</span><h3>We propose</h3><p>A clear creative direction, before producing anything.</p></li><li data-reveal><span>03</span><h3>We create</h3><p>Videos, posts or identity, with your feedback.</p></li><li data-reveal><span>04</span><h3>We deliver</h3><p>Everything ready to publish and, if you continue, we keep improving it.</p></li>',
    diagKicker: 'Free · 2 minutes', diagTitle: 'Brand <span class="outline">check-up.</span>', diagIntro: 'A few short questions and we\'ll tell you where to start.',
    diagNote: 'Guidance only: it uses simple rules, it isn\'t a professional audit or artificial intelligence. It doesn\'t ask for personal data.',
    plansKicker: 'Ways to work', plansTitle: 'Choose how we <span class="outline">work together.</span>', plansIntro: 'Every project is different, so we quote to measure. Pick the arrangement closest to what you need.',
    aboutKicker: 'The studio', aboutTitle: 'An independent <span class="accent">creative studio.</span>', teamTitle: 'Meet the team',
    testiKicker: 'Trust', testiTitle: 'What <span class="accent">our clients say.</span>',
    faqKicker: 'Before we start', faqTitle: 'Frequently asked <span class="outline">questions.</span>', faqTitlePlain: 'FAQ', faqAsk: 'Can\'t find your answer?', faqWa: 'Message us on WhatsApp',
    quoteKicker: 'Quote', quoteTitle: 'Get a <span class="accent">quote.</span>', quoteMode: 'Quote type',
    quoteIntro: 'Tell us what you need and we will reply by email.',
    quickTime: '30 seconds', quickName: 'Quick quote', quickDesc: 'Service, optional budget and a short idea.',
    fullTime: '6 steps · 2 minutes', fullName: 'Detailed quote', fullDesc: 'Details per service for a more accurate proposal.',
    qfName: 'Your name', qfNamePh: 'What\'s your name?', qfNameErr: 'Please enter your name.', qfService: 'Service', qfBudget: 'Indicative budget', optional: '(optional)',
    qfIdea: 'Tell us your idea', qfIdeaPh: 'What would you like to create?', qfIdeaErr: 'Briefly tell us your idea.',
    sendWa: 'Send via WhatsApp', sendMail: 'Prepare email', copyRequest: 'Copy request',
    qfNote: 'WhatsApp or your email app will open with the message ready. You decide whether to send it.',
    closeKicker: 'Contact', closeTitle: 'Let\'s talk<span class="accent">.</span>', ccTitle: 'Write to us directly', ccNote: 'We reply through the channel you choose.',
    footTag: 'Ideas with intent. Brands with personality.', footExplore: 'Explore', footQuote: 'Online quote', country: 'Chile', privacy: 'Privacy', backTop: 'Back to top ↑',
    waFloat: 'Message us on WhatsApp', playPause: 'Play or pause', closePlayer: 'Close player', fullscreen: 'Full screen',
    requestSimilar: 'Request something similar', viewProject: 'View project', prevReel: 'Previous reel', nextReel: 'Next reel', reelsKeys: 'Use ↑ ↓ or swipe',
    gallery: 'Gallery', zoomIn: 'Zoom in', closeGallery: 'Close gallery', prevImage: 'Previous image', nextImage: 'Next image', close: 'Close',
    privacy1: 'This site doesn\'t use advertising cookies or measure your visit. What you write in the form and your quote stay in your browser until you decide to send them.',
    privacyDirect: 'When you press “Send request” we store your name, email and request so we can reply. We don\'t sell your data or use it for advertising, and you can ask us to delete it by writing to contacto@impulsestudio.cl.',
    privacy2: 'If you accept measurement, we use Google Analytics 4 to understand, in aggregate, how the page is used. You can change your decision at any time.',
    privacyReset: 'Change my measurement choice', privacy3: 'Your theme and language preferences are stored in your browser.',
    /* páginas de proyectos */
    pBack: '← All projects', pShare: 'Share', pCopyLink: 'Copy link', pQuoteSimilar: 'Quote something similar', pNext: 'Next project', pPrev: 'Previous project',
    pMore: 'More projects', pWatch: 'Watch the reel'
  },

  ui: {
    menuOpen: { es: 'Abrir menú', en: 'Open menu' },
    menuClose: { es: 'Cerrar menú', en: 'Close menu' },
    themeDark: { es: 'Activar modo oscuro', en: 'Switch to dark mode' },
    themeLight: { es: 'Activar modo claro', en: 'Switch to light mode' },
    play: { es: 'Reproducir', en: 'Play' }, pause: { es: 'Pausar', en: 'Pause' },
    playHero: { es: 'Reproducir video de portada', en: 'Play cover video' }, pauseHero: { es: 'Pausar video de portada', en: 'Pause cover video' },
    mute: { es: 'Silenciar', en: 'Mute' }, unmute: { es: 'Activar sonido', en: 'Unmute' },
    zoomIn: { es: 'Acercar imagen', en: 'Zoom in' }, zoomOut: { es: 'Alejar imagen', en: 'Zoom out' },
    imageN: { es: 'Imagen {n}', en: 'Image {n}' },
    email: { es: 'Correo', en: 'Email' }, copy: { es: 'Copiar', en: 'Copy' }, copyEmail: { es: 'Copiar correo', en: 'Copy email address' },
    emailCopied: { es: 'Correo copiado', en: 'Email copied' }, copied: { es: 'Copiado', en: 'Copied' }, linkCopied: { es: 'Enlace copiado', en: 'Link copied' },
    copyFail: { es: 'No se pudo copiar automáticamente. Selecciona y copia el texto.', en: 'Couldn\'t copy automatically. Please select and copy the text.' },
    orWriteTo: { es: 'o escríbenos a', en: 'or email us at' },
    share: { es: 'Compartir', en: 'Share' },
    of: { es: 'de', en: 'of' }, slide: { es: 'diapositiva', en: 'slide' }, and: { es: ' y ', en: ' and ' },
    conceptual: { es: 'conceptual', en: 'concept' }, conceptualProject: { es: 'Proyecto conceptual', en: 'Concept project' },
    viewProject: { es: 'Ver proyecto', en: 'View project' }, watchReel: { es: 'Ver reel', en: 'Watch reel' }, impVisit: { es: 'Visitar sitio', en: 'Visit site' }, impProfile: { es: 'Ver perfil', en: 'View profile' },
    project: { es: 'Proyecto', en: 'Project' }, service: { es: 'Servicio', en: 'Service' },
    megaWorkKicker: { es: 'Proyectos', en: 'Projects' }, megaWorkText: { es: 'Casos y exploraciones del estudio, cada uno con su propia página.', en: 'Studio cases and explorations, each with its own page.' },
    megaWorkAll: { es: 'Ver todos los proyectos', en: 'See all projects' },
    megaSvcKicker: { es: 'Servicios', en: 'Services' }, megaSvcText: { es: 'Tres disciplinas que se combinan según lo que necesita tu marca.', en: 'Three disciplines combined around what your brand needs.' },
    megaSvcDiag: { es: '¿No sabes cuál? Haz el diagnóstico', en: 'Not sure which? Try the check-up' },
    featuredProjects: { es: 'Proyectos destacados', en: 'Featured projects' },
    gridAlt: { es: 'Grilla de publicaciones con una línea visual coherente', en: 'Post grid with a consistent visual line' },
    gridLabel: { es: 'De improvisado a coherente', en: 'From improvised to coherent' },
    swCream: { es: 'Crema', en: 'Cream' }, swInk: { es: 'Tinta', en: 'Ink' }, swGreen: { es: 'Verde', en: 'Green' }, swLight: { es: 'Luz', en: 'Light' },
    typeSystem: { es: 'Sistema tipográfico', en: 'Type system' },
    includes: { es: 'Incluye', en: 'Includes' }, seeDetail: { es: 'Ver en detalle', en: 'See details' }, faqMore: { es: 'Ver {n} preguntas más', en: 'See {n} more questions' }, faqMoreOne: { es: 'Ver una pregunta más', en: 'See one more question' },
    solves: { es: 'Qué resuelve', en: 'What it solves' }, benefits: { es: 'Beneficios', en: 'Benefits' }, forWhom: { es: 'Para quién', en: 'Who it\'s for' },
    quoteThis: { es: 'Cotizar este servicio', en: 'Quote this service' },
    notSure: { es: '¿No sabes por dónde empezar?', en: 'Not sure where to start?' },
    doDiagnosis: { es: 'Haz el diagnóstico', en: 'Try the check-up' }, orQuote: { es: 'o cotiza directo', en: 'or get a quote' },
    content: { es: 'Contenido', en: 'Content' }, mode: { es: 'Modalidad', en: 'Arrangement' }, requestQuote: { es: 'Solicitar cotización', en: 'Request a quote' },
    mission: { es: 'Misión', en: 'Mission' }, vision: { es: 'Visión', en: 'Vision' }, philosophy: { es: 'Filosofía', en: 'Philosophy' },
    specialties: { es: 'Especialidades', en: 'Specialties' }, base: { es: 'Base', en: 'Based in' },
    cmpValue: { es: '{n} % visible del después', en: '{n}% of the after view visible' },
    cmpAltBeforeShort: { es: 'Página anterior de la joyería', en: 'Jewellery store previous website' }, cmpAltAfterShort: { es: 'Página nueva de la joyería', en: 'Jewellery store new website' },
    cmpCapBefore: { es: 'página anterior de la joyería', en: 'the jewellery store\'s previous website' },
    cmpCapAfter: { es: 'página que diseñamos para la joyería', en: 'the website we designed for the jewellery store' },
    before: { es: 'Antes', en: 'Before' }, after: { es: 'Después', en: 'After' },
    /* cotizadores */
    stServices: { es: 'Servicios', en: 'Services' }, stMode: { es: 'Modalidad', en: 'Arrangement' }, stDetails: { es: 'Detalles', en: 'Details' },
    stBudget: { es: 'Presupuesto', en: 'Budget' }, stContact: { es: 'Contacto', en: 'Contact' }, stSummary: { es: 'Resumen', en: 'Summary' },
    qProgress: { es: 'Progreso del cotizador', en: 'Quote progress' }, stepOf: { es: 'Paso {n} de {total}', en: 'Step {n} of {total}' },
    back: { es: 'Atrás', en: 'Back' }, continue: { es: 'Continuar', en: 'Continue' }, seeSummary: { es: 'Ver resumen', en: 'See summary' },
    qWhat: { es: '¿Qué necesitas?', en: 'What do you need?' }, qWhatHelp: { es: 'Elige uno o varios servicios.', en: 'Choose one or more services.' },
    qHow: { es: '¿Cómo quieres trabajar?', en: 'How would you like to work?' }, qHowHelp: { es: 'Elige la modalidad que más se acerque. Si no lo sabes, no hay problema.', en: 'Choose the closest arrangement. If you\'re not sure, that\'s fine.' },
    qMore: { es: 'Cuéntanos un poco más', en: 'Tell us a bit more' }, qMoreHelp: { es: 'Responde solo lo que sepas: todo es opcional y nos ayuda a preparar una propuesta más precisa.', en: 'Answer only what you know: it\'s all optional and helps us prepare a more accurate proposal.' },
    chooseSeveral: { es: '(puedes elegir varias)', en: '(you can choose several)' },
    qBudget: { es: 'Presupuesto orientativo', en: 'Indicative budget' }, qBudgetHelp: { es: 'Es solo una referencia para proponerte algo realista. No es un precio oficial ni una cotización definitiva.', en: 'It\'s only a reference so we can propose something realistic. It\'s not an official price or a final quote.' },
    qContact: { es: 'Plazos y contacto', en: 'Timing and contact' }, qContactHelp: { es: 'Solo lo necesario para responderte.', en: 'Only what we need to reply.' },
    yourName: { es: 'Tu nombre', en: 'Your name' }, nameErr: { es: 'Escribe tu nombre (mínimo 2 letras).', en: 'Enter your name (at least 2 letters).' },
    brand: { es: 'Marca o empresa', en: 'Brand or company' }, optional: { es: '(opcional)', en: '(optional)' },
    date: { es: 'Fecha estimada', en: 'Estimated date' }, selectOption: { es: 'Selecciona una opción', en: 'Select an option' },
    prefContact: { es: 'Medio de contacto preferido', en: 'Preferred contact method' }, prefers: { es: 'Prefiere', en: 'Prefers' },
    yourEmail: { es: 'Tu correo electrónico', en: 'Your email' }, emailErr: { es: 'Escribe un correo válido.', en: 'Enter a valid email.' },
    phone: { es: 'Teléfono de contacto', en: 'Contact phone' }, phoneErr: { es: 'Escribe un teléfono válido (al menos 8 dígitos).', en: 'Enter a valid phone (at least 8 digits).' },
    moreInfo: { es: 'Información adicional', en: 'Additional information' }, moreInfoPh: { es: 'Referencias, objetivos, enlaces a tus redes…', en: 'References, goals, links to your accounts…' },
    qReady: { es: 'Tu solicitud está lista', en: 'Your request is ready' }, qReadyHelp: { es: 'Revisa el resumen. Puedes editar cualquier respuesta antes de enviarla.', en: 'Review the summary. You can edit any answer before sending.' },
    sServices: { es: 'Servicios', en: 'Services' }, sMode: { es: 'Modalidad', en: 'Arrangement' }, sDetails: { es: 'Detalles', en: 'Details' },
    sBudget: { es: 'Presupuesto orientativo', en: 'Indicative budget' }, sContact: { es: 'Contacto', en: 'Contact' },
    noDetails: { es: 'Sin detalles adicionales', en: 'No additional details' }, notGiven: { es: 'No indicada', en: 'Not specified' }, edit: { es: 'Editar', en: 'Edit' },
    sendWa: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' }, sendMail: { es: 'Preparar correo', en: 'Prepare email' },
    copyRequest: { es: 'Copiar solicitud', en: 'Copy request' }, startOver: { es: 'Empezar de nuevo', en: 'Start over' },
    qSendNote: { es: 'Se abrirá WhatsApp ({wa}) o tu aplicación de correo ({mail}) con este resumen listo. Tú decides si lo envías. Los rangos de presupuesto son orientativos.', en: 'WhatsApp ({wa}) or your email app ({mail}) will open with this summary ready. You decide whether to send it. Budget ranges are indicative.' },
    waQuoteHello: { es: 'Hola, Impulse Studio. Quiero solicitar una cotización.', en: 'Hi, Impulse Studio. I\'d like to request a quote.' },
    origin: { es: 'Origen', en: 'Origin' },
    generatedFull: { es: 'Solicitud generada con el cotizador detallado del sitio web', en: 'Request generated with the website\'s detailed quote form' },
    generatedQuick: { es: 'Enviado desde la cotización rápida del sitio web', en: 'Sent from the website\'s quick quote' },
    generatedMeet: { es: 'Solicitud de reunión desde el sitio web', en: 'Meeting request from the website' },
    mailSubjectQuote: { es: 'Solicitud de cotización · Impulse Studio', en: 'Quote request · Impulse Studio' },
    mailSubjectQuick: { es: 'Cotización rápida de {name}', en: 'Quick quote from {name}' },
    mailSubjectMeet: { es: 'Solicitud de reunión de {name}', en: 'Meeting request from {name}' },
    mailSubjectDiag: { es: 'Mi diagnóstico de marca', en: 'My brand check-up' },
    waOpened: { es: 'WhatsApp se abrió con tu solicitud. Si no se abrió, usa «Copiar solicitud» y envíala al {wa}.', en: 'WhatsApp opened with your request. If it didn\'t, use “Copy request” and send it to {wa}.' },
    waOpenedShort: { es: 'Termina de enviar tu mensaje en WhatsApp.', en: 'Finish sending your message on WhatsApp.' },
    qfIdeaL: { es: 'Cuéntanos tu idea', en: 'Tell us your idea' }, qfIdeaP: { es: '¿Qué te gustaría crear?', en: 'What would you like to create?' },
    qfMore: { es: '¿Algo más que debamos saber? (opcional)', en: 'Anything else we should know? (optional)' },
    qfMoreP: { es: 'Nombre de tu negocio, fechas, páginas que te gustan…', en: 'Your business name, dates, pages you like…' },
    qfOwnP: { es: 'Pega el enlace de tu web y cuéntanos qué quieres mejorar.', en: 'Paste the link to your website and tell us what you want to improve.' },
    generalEnquiry: { es: 'Consulta general', en: 'General enquiry' }, clientNote: { es: 'Mensaje', en: 'Message' },
    mailOpened: { es: 'Se abrió tu aplicación de correo con el mensaje listo. Si no se abrió, escríbenos a {mail}.', en: 'Your email app opened with the message ready. If it didn\'t, write to {mail}.' },
    requestCopied: { es: 'Solicitud copiada al portapapeles.', en: 'Request copied to clipboard.' },
    errService: { es: 'Elige al menos un servicio para continuar.', en: 'Choose at least one service to continue.' },
    errMode: { es: 'Elige una modalidad (puedes marcar «Todavía no lo tengo definido»).', en: 'Choose an arrangement (you can pick “I haven\'t decided yet”).' },
    errBudget: { es: 'Elige un rango orientativo o «Presupuesto por definir».', en: 'Choose an indicative range or “Budget to be defined”.' },
    errFields: { es: 'Revisa los campos marcados.', en: 'Please check the highlighted fields.' },
    similarTo: { es: 'Algo similar a «{p}»', en: 'Something similar to “{p}”' },
    fromDiagnosis: { es: 'Desde el diagnóstico de marca', en: 'From the brand check-up' },
    severalServices: { es: 'Varios servicios', en: 'Several services' }, notSureYet: { es: 'Aún no lo sé', en: 'Not sure yet' },
    noBudget: { es: 'Prefiero no indicarlo', en: 'I\'d rather not say' },
    quickHello: { es: 'Hola, soy {name}.', en: 'Hi, I\'m {name}.' }, budgetRef: { es: 'Presupuesto orientativo', en: 'Indicative budget' },
    /* reunión */
    calendar: { es: 'el calendario', en: 'the calendar' },
    meetIntro: { es: 'Cuéntanos cómo prefieres conversar. Te enviaremos opciones de horario por el medio que elijas: aún no tenemos una agenda en línea.', en: 'Tell us how you\'d like to talk. We\'ll send you time options through the channel you choose: we don\'t have an online calendar yet.' },
    meetIntroCal: { es: 'Elige un horario directamente en el calendario o, si prefieres, envíanos tus datos y te proponemos opciones.', en: 'Pick a time directly in the calendar or, if you prefer, send us your details and we\'ll suggest options.' },
    meetMode: { es: 'Modalidad', en: 'Format' }, meetWhen: { es: 'Horario preferido', en: 'Preferred time' },
    meetTopic: { es: 'Tema de la reunión', en: 'Meeting topic' }, meetTopicPh: { es: 'Ej.: quiero renovar la imagen de mi cafetería', en: 'E.g. I want to refresh my coffee shop\'s image' },
    meetOpenCal: { es: 'Abrir {p}', en: 'Open {p}' },
    meetNote: { es: 'No se agenda nada automáticamente: confirmamos el horario contigo.', en: 'Nothing is booked automatically: we confirm the time with you.' },
    meetHello: { es: 'Hola, soy {name}. Me gustaría agendar una reunión con Impulse Studio.', en: 'Hi, I\'m {name}. I\'d like to book a meeting with Impulse Studio.' },
    /* diagnóstico */
    dgIntroBig: { es: '¿Por dónde empezar con tu marca?', en: 'Where should your brand start?' },
    dgP1: { es: 'Hasta {n} preguntas de opción múltiple', en: 'Up to {n} multiple-choice questions' },
    dgP2: { es: 'Recomendaciones con sus razones', en: 'Recommendations with their reasons' },
    dgP3: { es: 'Sin datos personales', en: 'No personal data' },
    dgStart: { es: 'Comenzar diagnóstico', en: 'Start the check-up' }, dgProgress: { es: 'Progreso del diagnóstico', en: 'Check-up progress' },
    dgSeeResult: { es: 'Ver resultado', en: 'See result' }, dgErr: { es: 'Elige una opción para continuar.', en: 'Choose an option to continue.' },
    dgResult: { es: 'Tu resultado', en: 'Your result' },
    dgLead: { es: 'Te sugerimos empezar por {s}.', en: 'We suggest starting with {s}.' },
    dgLeadSoft: { es: 'No vemos una prioridad fuerte, pero esto podría ayudarte:', en: 'We don\'t see a strong priority, but this could help:' },
    dgNone: { es: 'Tus respuestas no muestran una necesidad clara. Conversemos sobre tu caso.', en: 'Your answers don\'t show a clear need. Let\'s talk about your case.' },
    dgRecommended: { es: 'Recomendado', en: 'Recommended' }, dgAlso: { es: 'También podría ayudarte', en: 'Could also help' },
    dgPoints: { es: 'Puntos según tus respuestas', en: 'Points from your answers' }, pts: { es: 'pts', en: 'pts' },
    dgWhy: { es: 'Por qué lo sugerimos', en: 'Why we suggest it' }, dgModal: { es: 'Modalidad sugerida', en: 'Suggested arrangement' },
    dgHow: { es: 'Cómo calculamos esto', en: 'How we calculate this' },
    dgHowText: { es: 'Cada respuesta suma puntos a uno o más servicios. Con {u} puntos o más, el servicio aparece como «Recomendado». Es una guía simple, no una evaluación profesional.', en: 'Each answer adds points to one or more services. With {u} points or more, a service shows as “Recommended”. It\'s a simple guide, not a professional assessment.' },
    dgQ: { es: 'Pregunta', en: 'Question' }, dgA: { es: 'Tu respuesta', en: 'Your answer' }, dgPts: { es: 'Suma', en: 'Adds' },
    dgQuote: { es: 'Cotizar con estas recomendaciones', en: 'Get a quote with these suggestions' }, dgTalk: { es: 'Conversemos tu caso', en: 'Let\'s discuss your case' },
    dgSendWa: { es: 'Enviar al estudio por WhatsApp', en: 'Send to the studio via WhatsApp' }, dgSendMail: { es: 'Enviar por correo', en: 'Send by email' },
    dgRestart: { es: 'Repetir', en: 'Start again' },
    dgDisclaimer: { es: 'Resultado orientativo basado en reglas simples. No reemplaza una conversación ni una auditoría profesional.', en: 'Guidance-only result based on simple rules. It doesn\'t replace a conversation or a professional audit.' },
    dgMsgHello: { es: 'Hola, Impulse Studio. Hice el diagnóstico de marca en su sitio web.', en: 'Hi, Impulse Studio. I did the brand check-up on your website.' },
    dgShareHello: { es: 'Mi diagnóstico de marca con Impulse Studio:', en: 'My brand check-up with Impulse Studio:' },
    dgShareTitle: { es: 'Diagnóstico de marca · Impulse Studio', en: 'Brand check-up · Impulse Studio' },
    dgMyAnswers: { es: 'Mis respuestas', en: 'My answers' },
    dgGenerated: { es: 'Generado con el diagnóstico orientativo del sitio web', en: 'Generated with the website\'s guidance check-up' },
    /* páginas de proyectos */
    pPresentation: { es: 'Presentación', en: 'Overview' }, pContext: { es: 'Contexto', en: 'Context' }, pChallenge: { es: 'Desafío', en: 'Challenge' },
    pProposal: { es: 'Propuesta creativa', en: 'Creative proposal' }, pProcess: { es: 'Proceso', en: 'Process' }, pIdentity: { es: 'Identidad visual', en: 'Visual identity' },
    pMaterial: { es: 'Material producido', en: 'Produced material' }, pGallery: { es: 'Galería', en: 'Gallery' }, pResult: { es: 'Resultado', en: 'Outcome' },
    pMeasured: { es: 'Resultados medidos', en: 'Measured results' }, pServices: { es: 'Servicios aplicados', en: 'Services involved' },
    pCompare: { es: 'Antes y después', en: 'Before and after' },
    pConceptNote: { es: 'Proyecto conceptual: exploración creativa del estudio, sin cliente ni resultados comerciales asociados.', en: 'Concept project: a creative exploration by the studio, with no client or commercial results attached.' },
    pCaseStudy: { es: 'Caso de estudio', en: 'Case study' },
    pWantThis: { es: '¿Quieres algo así para tu marca?', en: 'Want something like this for your brand?' },
    pQuoteSimilar: { es: 'Cotizar algo similar', en: 'Quote something similar' },
    pShareText: { es: '{p} · proyecto de Impulse Studio', en: '{p} · an Impulse Studio project' },
    pOpenImage: { es: 'Abrir imagen en pantalla completa', en: 'Open image full screen' },
    pAllProjects: { es: 'Todos los proyectos', en: 'All projects' }, pCopyLink: { es: 'Copiar enlace', en: 'Copy link' },
    pPrev: { es: 'Proyecto anterior', en: 'Previous project' }, pNext: { es: 'Siguiente proyecto', en: 'Next project' },
    pMore: { es: 'Más proyectos', en: 'More projects' }, meetCtaUi: { es: 'Agendar una reunión', en: 'Book a meeting' },
    /* Envío directo (assets/js/envio.js) */
    dSend: { es: 'Enviar solicitud', en: 'Send request' },
    /* Webpay (assets/js/contacto.js y webpay.js) */
    qfSinPagar: { es: 'Enviar sin pagar', en: 'Send without paying' },
    pagarWebpay: { es: 'Pagar {x} con Webpay', en: 'Pay {x} with Webpay' },
    qfPago: { es: 'El pago se hace en la página de Transbank. Al pagar aceptas nuestras {a} y tienes 10 días para {b}, mientras no hayamos empezado el trabajo.', en: 'You pay on Transbank’s own page. By paying you accept our {a} and have 10 days to {b}, as long as we have not started the work.' },
    qfPagoA: { es: 'condiciones', en: 'terms' }, qfPagoB: { es: 'arrepentirte', en: 'change your mind' },
    abriendoWebpay: { es: 'Abriendo Webpay…', en: 'Opening Webpay…' },
    errWebpay: { es: 'No pudimos abrir Webpay y no se hizo ningún cobro. Puedes pagar desde tu cotización.', en: 'We couldn’t open Webpay and you were not charged. You can pay from your quote.' },
    okTitulo: { es: 'Recibimos tu solicitud', en: 'We received your request' }, okFolio: { es: 'Este es el número de tu cotización:', en: 'This is your quote number:' },
    okVer: { es: 'Ver mi cotización', en: 'See my quote' }, okPagar: { es: 'Ver mi cotización y pagar con Webpay', en: 'See my quote and pay with Webpay' }, okOtra: { es: 'Enviar otra solicitud', en: 'Send another request' },
    wpCuotas: { es: 'Con tarjeta de crédito, hasta {n} cuotas de {x}.', en: 'By credit card, up to {n} instalments of {x}.' },
    wpCuotasSi: { es: 'Con tarjeta de crédito, hasta {n} cuotas sin interés de {x}.', en: 'By credit card, up to {n} interest-free instalments of {x}.' },
    dSending: { es: 'Enviando…', en: 'Sending…' },
    dSentBtn: { es: 'Solicitud enviada', en: 'Request sent' }, sendAlt: { es: 'o', en: 'or' },
    dDup: { es: 'Ya recibimos esta misma solicitud. Si quieres agregar algo, cámbiala y vuelve a enviarla.', en: 'We already received this same request. If you want to add something, change it and send it again.' },
    dEmail: { es: 'Tu correo', en: 'Your email' },
    dEmailHint: { es: '(te confirmamos ahí)', en: '(we\'ll confirm there)' },
    dEmailPh: { es: 'nombre@correo.com', en: 'name@email.com' },
    dConsent: { es: 'Acepto que Impulse Studio guarde estos datos para responder mi solicitud.', en: 'I agree that Impulse Studio may store this information to answer my request.' },
    dConsentLink: { es: 'Ver privacidad', en: 'See privacy' },
    dConsentErr: { es: 'Marca la casilla para poder enviar la solicitud.', en: 'Tick the box so we can send your request.' },
    dIntroFull: { es: 'Envíala directo desde aquí: te llega una confirmación por correo y nosotros recibimos el aviso al instante.', en: 'Send it straight from here: you get a confirmation by email and we\'re notified right away.' },
    dNoteQuick: { es: 'Te llega una confirmación a tu correo.', en: 'You will get a confirmation by email.' },
    dNoteFull: { es: 'También puedes enviarla por WhatsApp o desde tu aplicación de correo. Los rangos de presupuesto son orientativos.', en: 'You can also send it via WhatsApp or from your email app. Budget ranges are indicative.' },
    dOk: { es: 'Listo. Recibimos tu solicitud y te enviamos una confirmación a {mail}. Si no la ves, revisa la carpeta de spam.', en: 'Done. We received your request and sent a confirmation to {mail}. If you can\'t see it, check your spam folder.' },
    dOkNoCopy: { es: 'Recibimos tu solicitud, pero no pudimos enviarte la confirmación por correo. Te responderemos igual.', en: 'We received your request, but couldn\'t email you a confirmation. We\'ll still get back to you.' },
    dErrLimit: { es: 'Recibimos varias solicitudes seguidas desde aquí. Espera un rato o escríbenos por WhatsApp.', en: 'We received several requests in a row from here. Please wait a while or write to us on WhatsApp.' },
    dErrData: { es: 'Revisa tu nombre, tu correo y el mensaje, y vuelve a intentarlo.', en: 'Check your name, email and message, and try again.' },
    dErrGeneric: { es: 'No pudimos enviar la solicitud. Tus datos siguen aquí: vuelve a intentarlo o mándala por WhatsApp ({wa}) o por correo.', en: 'We couldn\'t send the request. Your details are still here: try again, or send it via WhatsApp ({wa}) or email.' }
  }
};

/* Impulse Collections: traducciones comerciales */
Object.assign(IMPULSE.textos.en, {
  "navCollections": "Collections",
  "navPricing": "Web plans",
  "heroLead": "We create custom websites and online stores so your customers can find you, message you and buy from you.",
  "heroCta": "Explore designs",
  "heroWork": "Get a quote",
  "impIntro": "Selected work and design concepts from our studio. Explore our sites and discover our approach.",
  "selvaticaDemo": "View site",
  "selvaticaSector": "Perfumery & cosmetics",
  "selvaticaDesc": "Storytelling, a hero product and immersive animations.",
  "selvaticaQuote": "I want this design",
  "dejavuDemo": "View site",
  "dejavuSector": "Bakeries & pastry shops",
  "dejavuDesc": "Product showcase and personalised orders.",
  "dejavuQuote": "I want this design",
  "essentialType": "Business website",
  "essentialFrom": "From / CLP",
  "essentialPrice": "149,990",
  "essentialFeature0": "Up to 5 sections",
  "essentialFeature1": "Mobile layout",
  "essentialFeature2": "Contact and location",
  "essentialAsk": "Request proposal",
  "businessType": "Business showcase",
  "businessFrom": "From / CLP",
  "businessPrice": "299,990",
  "businessFeature0": "Catalogue or interactive menu",
  "businessFeature1": "Up to 30 products",
  "businessFeature2": "Basic SEO and forms",
  "businessAsk": "Request proposal",
  "signatureType": "Bespoke web design",
  "signatureFrom": "From / CLP",
  "signaturePrice": "599,990",
  "signatureFeature0": "Custom art direction",
  "signatureFeature1": "Storytelling and animations",
  "signatureFeature2": "Advanced interaction by scope",
  "signatureAsk": "Request proposal",
  "ecommerceType": "Online store",
  "ecommerceFrom": "From / CLP",
  "ecommercePrice": "799,990",
  "ecommerceFeature0": "Catalogue and cart",
  "ecommerceFeature1": "Payment integration",
  "ecommerceFeature2": "Management by scope",
  "ecommerceAsk": "Request proposal",
  "pricingTitle": "A plan for<br>every stage<span class=\"accent\">.</span>",
  "pricingIntro": "Choose a starting point. We tailor the scope and final proposal to your business needs.",
  "pricingNote": "Indicative launch prices, subject to quotation and confirmation. Hosting, domain, applicable taxes, content and external services are specified in the proposal.",
  "careTitle": "Your website does not end at launch.",
  "careDesc": "Ask about maintenance, support and monthly updates tailored to your needs.",
  "careCta": "Ask about maintenance"
});

/* Holiday campaign */
Object.assign(IMPULSE.textos.en, {
});

/* Small-business campaign and design comparisons */
Object.assign(IMPULSE.textos.en, {
  "microTitle": "Only need one reel?",
  "microDesc": "Editing one vertical video up to 20 seconds using your supplied footage.",
  "microFrom": "From",
  "microPrice": "CLP 9,990",
  "microCTA": "I want my reel",
});

/* Nombres de proyectos reemplazados por su rubro + visor de interfaz */
Object.assign(IMPULSE.textos.en, {
  "selvaticaChrome": "Perfumery",
  "dejavuChrome": "Bakery",
  "selvaticaShotAlt": "Perfumery website",
  "dejavuShotAlt": "Bakery website",
  "selvaticaDemo": "Explore interface",
  "dejavuDemo": "Explore interface",
});
Object.assign(IMPULSE.textos.en, { "xmasBrowse": "See our projects" });

Object.assign(IMPULSE.textos.en, { "reelPlain": "Watch the showreel with sound (0:40)" });

/* =====================================================================
   Rework (diciembre 2026): portada con vitrina, precios interactivos,
   antes/después con Selvática y «Cómo trabajamos» sin numeración.
   Estas claves reemplazan a las anteriores del mismo nombre.
   ===================================================================== */
Object.assign(IMPULSE.textos.en, {
  navPricing: 'Plans', navCompare: 'Before & after', navProcess: 'How we work', navContact: 'Contact', footQuote: 'Online quote',
  heroTitle: 'Ideas that get<br>noticed.',
  vtLabel: 'Websites designed by Impulse Studio', vtPick: 'Choose a website', vtPause: 'Pause the showcase',
  vtPerfume: 'Perfumery', vtJewel: 'Jewellery', vtCoffee: 'Coffee shop', vtBakery: 'Bakery',
  pxTitle: 'Give your brand a fresh start.',
  cmpTitle: 'Before and after<span class="accent">.</span>',
  cmpIntro: 'A perfume brand: a page made from a generic template and the one we designed from scratch. Drag to compare.',
  cmpList: '<li><span><b>The product takes centre stage.</b> A bottle that turns and opens as you scroll, instead of a photo with text on top.</span></li>' +
    '<li><span><b>An identity of its own.</b> Black, jungle green and a fine typeface, instead of flat gold and emojis.</span></li>' +
    '<li><span><b>Less noise.</b> No free-shipping banners, carts or help pop-ups competing for attention.</span></li>' +
    '<li><span><b>A story to explore.</b> The fragrance, the campaign, the bottle and the sizes unfold as you scroll.</span></li>',
  cmpAltBefore: 'Before: generic page of the perfume brand, with a gold free-shipping banner, a photo with text on top and cards with emojis',
  cmpAltAfter: 'After: Selvática\'s page, with a black background, the name in fine letters and the green 3D bottle in the centre',
  procTitle: 'How we work<span class="accent">.</span>',
  procIntro: 'No jargon, no surprises: you know what happens at each stage and what we need from you.',
  procSteps: '<li><div><h3>We talk</h3><p>You tell us what you sell, who you sell to and what your website needs to do. We recommend the plan that really fits.</p></div><span class="pr-tag">On WhatsApp or video call</span></li>' +
    '<li><div><h3>We design</h3><p>Before writing any code we show you how your site will look, and we fine-tune it with you until it feels like your brand.</p><figure class="pr-fig pr-logos"><img src="assets/img/proceso/logo-antes.webp" width="480" height="77" loading="lazy" alt="Previous Impulse Studio logo"><img src="assets/img/marca/logo-claro.webp" width="480" height="86" loading="lazy" alt="Current Impulse Studio logo"><figcaption>Our own logo, before and after we fixed it.</figcaption></figure></div><span class="pr-tag">Revision rounds based on your plan</span></li>' +
    '<li><div><h3>We build</h3><p>We bring the design to life: fast, easy to use on a phone and ready to be found on Google.</p><figure class="pr-fig"><img src="assets/img/proceso/giro.webp" width="1200" height="284" loading="lazy" alt="The Selvática bottle at eight angles"><figcaption>Eight of the 48 images that make the Selvática bottle spin.</figcaption></figure></div><span class="pr-tag">Phone, tablet and computer</span></li>' +
    '<li><div><h3>We launch</h3><p>We put your website online, ready for customers. If you like, we look after it every month with a maintenance plan.</p></div><span class="pr-tag">Optional maintenance</span></li>',
  navWork: 'Projects', heroWork: 'See client work',
  wkTitle: 'Made for clients.',
  cmpIntro2: 'Selvática is a concept project by the studio. It is the same perfume brand, first with a common template and then with a custom design. Drag the line to compare.',
  vtNote: 'Concept projects by our studio.',
  tmTitle: 'Two founders. One vision.', tmText: 'We are Cristóbal and Alonso, the founders of Impulse Studio. We combine design, technology and strategy to help businesses grow online. You work directly with us, from the first conversation until your website is live.',
  quoteTitle: 'Have a different project?'
});
Object.assign(IMPULSE.textos.ui, {
  cmpAltBeforeShort: { es: 'Página genérica de la perfumería', en: 'Generic page of the perfume brand' },
  cmpAltAfterShort: { es: 'Página de Selvática diseñada por Impulse Studio', en: 'Selvática page designed by Impulse Studio' },
  cmpCapBefore: { es: 'página genérica, hecha con una plantilla', en: 'a generic page made from a template' },
  cmpCapAfter: { es: 'página que diseñamos para Selvática', en: 'the page we designed for Selvática' }
});

/* V3.1 · pie de página y cotizar */
Object.assign(IMPULSE.textos.en, {
  ftTitle: 'Ready for your brand to get noticed?',
  ftCta: 'Get a quote for my website',
  ftWa: 'or message us on WhatsApp',
  ftAbout: 'Web design studio for entrepreneurs and businesses in Chile. Websites that look good, load fast and bring your products closer to new customers.',
  ftPlans: 'Plans'
});

/* Planes 2027 */
Object.assign(IMPULSE.textos.en, {
  heroKicker: '<span>Custom websites</span> <span class="hv-k2">· Chilean studio</span>', heroPlans: 'See plans from CLP 99,990',
  faqTitle: 'Before we start<span class="accent">.</span>'
});

/* V4.1 */
Object.assign(IMPULSE.textos.en, {
  navFaq: 'FAQ',
  pxIntro: 'The price you see is the total you pay. Every plan comes with domain and hosting for one year; you choose the add-ons.',
  navAbout: 'About us', terms: 'Terms', faqTerms: 'Read the full terms', privacyFull: 'Read the full policy',
  ftLegal: 'Impulse Studio SpA, Chilean tax ID (RUT) 78.580.608-5',
  cmpIntro: 'Our own demo with a fictional brand: the same perfume shop with a generic template and with a custom design. Drag to compare.'
});
