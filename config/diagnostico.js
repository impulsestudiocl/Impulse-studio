/* =====================================================================
   DIAGNÓSTICO DE MARCA (orientativo)
   Herramienta de reglas simples y visibles: cada respuesta suma puntos a
   uno o más servicios y agrega una razón. No es una auditoría profesional
   ni usa inteligencia artificial. No pide datos personales.

   - tipo: 'unica' | 'multiple'
   - si: condición para mostrar la pregunta
         { pregunta: 'id', noIncluye: ['opcion'] } o { pregunta: 'id', incluye: [...] }
   - opciones[].puntos: { idServicio: puntos }   (solo cuentan servicios activos)
   - opciones[].razon: texto que explica la recomendación
   - umbral: puntos mínimos para «Recomendado»; con menos (≥1) aparece
     como «También podría ayudarte».
   - modalidad: reglas para sugerir una modalidad del cotizador.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

(function () {
  function o(es, en) { return { es: es, en: en }; }

  IMPULSE.diagnostico = {
    umbral: 3,
    preguntas: [
      { id: 'etapa', tipo: 'unica', texto: o('¿En qué etapa está tu negocio?', 'What stage is your business at?'),
        opciones: [
          { id: 'idea',      texto: o('Es una idea o está por lanzarse', 'It\'s an idea or about to launch'), puntos: { marca: 2 }, razon: o('Una marca nueva parte con ventaja si su identidad está definida desde el inicio.', 'A new brand starts ahead if its identity is defined from day one.') },
          { id: 'inicio',    texto: o('Está comenzando (menos de un año)', 'It\'s just starting (under a year)'), puntos: { marca: 1, contenido: 1 }, razon: o('En los primeros meses conviene ordenar la imagen y el contenido antes de crecer.', 'In the first months it pays to organise your image and content before growing.') },
          { id: 'activo',    texto: o('Funciona y tiene clientes', 'It\'s running and has customers'), puntos: {} },
          { id: 'renovar',   texto: o('Tiene trayectoria y quiere renovarse', 'It\'s established and wants a refresh'), puntos: { marca: 2 }, razon: o('Buscas renovarte: una actualización de imagen marca ese nuevo comienzo.', 'You want a refresh: an updated image marks that new start.') }
        ] },
      { id: 'identidad', tipo: 'unica', texto: o('¿Tu marca tiene una identidad visual definida?', 'Does your brand have a defined visual identity?'),
        ayuda: o('Logotipo, colores y tipografías que usas siempre.', 'A logo, colours and typefaces you always use.'),
        opciones: [
          { id: 'completa',  texto: o('Sí, completa', 'Yes, a complete one'), puntos: {} },
          { id: 'logo',      texto: o('Solo tengo logotipo', 'I only have a logo'), puntos: { marca: 2 }, razon: o('Tienes logotipo, pero sin paleta ni tipografías la marca se ve distinta en cada pieza.', 'You have a logo, but without a palette or typefaces the brand looks different in every piece.') },
          { id: 'no',        texto: o('No, todavía no', 'Not yet'), puntos: { marca: 3 }, razon: o('Aún no hay identidad visual: es la base para todo lo demás.', 'There\'s no visual identity yet: it\'s the foundation for everything else.') },
          { id: 'desfasada', texto: o('Sí, pero ya no nos representa', 'Yes, but it no longer represents us'), puntos: { marca: 3 }, razon: o('Tu identidad actual ya no representa al negocio.', 'Your current identity no longer represents the business.') }
        ] },
      { id: 'presencia', tipo: 'multiple', texto: o('¿Dónde tienes presencia hoy?', 'Where are you present today?'),
        ayuda: o('Puedes elegir varias.', 'You can choose several.'),
        opciones: [
          { id: 'instagram', texto: o('Instagram', 'Instagram'), puntos: {} },
          { id: 'tiktok',    texto: o('TikTok', 'TikTok'), puntos: { video: 1 }, razon: o('Estás en TikTok, donde el video vertical es el formato principal.', 'You\'re on TikTok, where vertical video is the main format.') },
          { id: 'facebook',  texto: o('Facebook', 'Facebook'), puntos: {} },
          { id: 'youtube',   texto: o('YouTube', 'YouTube'), puntos: { video: 1 }, razon: o('Estás en YouTube, una plataforma centrada en video.', 'You\'re on YouTube, a video-first platform.') },
          { id: 'linkedin',  texto: o('LinkedIn', 'LinkedIn'), puntos: {} },
          { id: 'ninguna',   texto: o('Ninguna todavía', 'None yet'), exclusiva: true, puntos: { contenido: 2 }, razon: o('Aún no tienes redes: partir con un perfil ordenado evita rehacerlo después.', 'You have no social accounts yet: starting with an organised profile avoids redoing it later.') }
        ] },
      { id: 'frecuencia', tipo: 'unica', si: { pregunta: 'presencia', noIncluye: ['ninguna'] },
        texto: o('¿Con qué frecuencia publicas?', 'How often do you post?'),
        opciones: [
          { id: 'casi-nunca', texto: o('Casi nunca', 'Hardly ever'), puntos: { contenido: 2 }, razon: o('Publicas poco: una planificación sencilla ayuda a mantener la constancia.', 'You rarely post: simple planning helps you stay consistent.') },
          { id: 'mensual',    texto: o('Algunas veces al mes', 'A few times a month'), puntos: { contenido: 1 }, razon: o('Publicas de forma irregular; ordenar las ideas facilita sostener un ritmo.', 'You post irregularly; organising ideas makes a steady rhythm easier.') },
          { id: 'semanal',    texto: o('Todas las semanas', 'Every week'), puntos: {} },
          { id: 'frecuente',  texto: o('Varias veces por semana', 'Several times a week'), puntos: { video: 1 }, razon: o('Publicas seguido: delegar la edición libera tiempo.', 'You post often: delegating editing frees up time.') }
        ] },
      { id: 'coherencia', tipo: 'unica', si: { pregunta: 'presencia', noIncluye: ['ninguna'] },
        texto: o('¿Tus publicaciones se ven como parte de una misma marca?', 'Do your posts look like they belong to the same brand?'),
        opciones: [
          { id: 'si',      texto: o('Sí, se nota una línea', 'Yes, there\'s a clear line'), puntos: {} },
          { id: 'a-veces', texto: o('A veces', 'Sometimes'), puntos: { contenido: 2 }, razon: o('Tus publicaciones son coherentes solo a veces: una línea visual lo resuelve.', 'Your posts are only sometimes consistent: a visual line fixes that.') },
          { id: 'no',      texto: o('No, cada una se ve distinta', 'No, each one looks different'), puntos: { contenido: 3, marca: 1 }, razon: o('Cada publicación se ve distinta y el perfil no se reconoce como un todo.', 'Each post looks different and the profile doesn\'t read as a whole.') }
        ] },
      { id: 'material', tipo: 'unica', texto: o('¿Tienes material audiovisual?', 'Do you have video footage?'),
        opciones: [
          { id: 'sin-editar', texto: o('Sí, mucho sin editar', 'Yes, lots of unedited footage'), puntos: { video: 3 }, razon: o('Tienes material grabado sin editar: es contenido listo para aprovechar.', 'You have unedited footage: it\'s content ready to be used.') },
          { id: 'algo',       texto: o('Algo de material', 'Some footage'), puntos: { video: 2 }, razon: o('Tienes algo de material que puede convertirse en Reels o Shorts.', 'You have some footage that could become Reels or Shorts.') },
          { id: 'quiero',     texto: o('No, pero quiero usar video', 'No, but I want to use video'), puntos: { video: 2 }, razon: o('Quieres empezar a comunicar en video.', 'You want to start communicating through video.') },
          { id: 'no',         texto: o('No lo necesito por ahora', 'I don\'t need it for now'), puntos: {} }
        ] },
      { id: 'objetivo', tipo: 'unica', texto: o('¿Qué quieres lograr principalmente?', 'What do you mainly want to achieve?'),
        opciones: [
          { id: 'reconocimiento', texto: o('Que reconozcan mi marca', 'Brand recognition'), puntos: { marca: 2 }, razon: o('Tu objetivo es que te reconozcan: eso empieza por una imagen consistente.', 'Your goal is recognition: that starts with a consistent image.') },
          { id: 'contar',         texto: o('Contar mejor lo que hago', 'Tell people better what I do'), puntos: { video: 2 }, razon: o('Quieres explicar mejor lo que haces; el video es el formato que más lo facilita.', 'You want to explain what you do better; video makes that easiest.') },
          { id: 'constancia',     texto: o('Publicar con constancia', 'Post consistently'), puntos: { contenido: 2 }, razon: o('Buscas constancia: ordenar ideas y publicaciones es el primer paso.', 'You want consistency: organising ideas and posts is the first step.') },
          { id: 'profesional',    texto: o('Verme más profesional', 'Look more professional'), puntos: { marca: 1, contenido: 1 }, razon: o('Quieres una imagen más profesional en todos tus canales.', 'You want a more professional image across all your channels.') }
        ] },
      { id: 'publico', tipo: 'unica', texto: o('¿Tienes claro a quién le hablas?', 'Do you know who you\'re talking to?'),
        opciones: [
          { id: 'si',   texto: o('Sí, muy claro', 'Yes, very clearly'), puntos: {} },
          { id: 'mas-o-menos', texto: o('Más o menos', 'More or less'), puntos: { contenido: 1 }, razon: o('Definir mejor a quién le hablas ordena el tono de tus publicaciones.', 'Defining your audience better shapes the tone of your posts.') },
          { id: 'no',   texto: o('No lo tengo definido', 'Not defined'), puntos: { contenido: 1 }, razon: o('Aún no defines a tu público: lo conversamos al ordenar el contenido.', 'You haven\'t defined your audience yet: we\'ll work on it while organising content.') }
        ] },
      { id: 'dificultad', tipo: 'multiple', texto: o('¿Qué te cuesta más hoy?', 'What\'s hardest for you right now?'),
        ayuda: o('Puedes elegir varias.', 'You can choose several.'),
        opciones: [
          { id: 'tiempo',     texto: o('Tiempo para editar videos', 'Time to edit videos'), puntos: { video: 2 }, razon: o('Te falta tiempo para editar.', 'You lack time to edit.') },
          { id: 'que-publicar', texto: o('Saber qué publicar', 'Knowing what to post'), puntos: { contenido: 2 }, razon: o('Te cuesta decidir qué publicar.', 'It\'s hard to decide what to post.') },
          { id: 'profesional', texto: o('Que se vea profesional', 'Making it look professional'), puntos: { marca: 2 }, razon: o('Te cuesta lograr un acabado profesional.', 'It\'s hard to achieve a professional finish.') },
          { id: 'empezar',    texto: o('No sé por dónde empezar', 'I don\'t know where to start'), puntos: { marca: 1, contenido: 1 }, razon: o('No sabes por dónde empezar: conviene ordenar primero la base.', 'You don\'t know where to start: it\'s best to organise the basics first.') }
        ] }
    ],

    /* Sugerencia de modalidad (opcional). La primera regla que se cumpla gana. */
    modalidad: [
      { si: { pregunta: 'frecuencia', incluye: ['semanal', 'frecuente'] }, colaboracion: 'mensual',
        razon: o('Publicas con frecuencia: una colaboración mensual mantiene el ritmo.', 'You post often: a monthly collaboration keeps the pace.') },
      { si: { pregunta: 'objetivo', incluye: ['constancia'] }, colaboracion: 'mensual',
        razon: o('Buscas constancia: una colaboración mensual ayuda a sostenerla.', 'You want consistency: a monthly collaboration helps sustain it.') },
      { si: { pregunta: 'etapa', incluye: ['idea', 'renovar'] }, colaboracion: 'puntual',
        razon: o('Un proyecto puntual de identidad es un buen punto de partida.', 'A one-off identity project is a good starting point.') }
    ]
  };
})();
