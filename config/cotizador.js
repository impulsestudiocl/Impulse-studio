/* =====================================================================
   COTIZADORES (rápido y detallado)
   - preguntas: preguntas condicionales por servicio (clave = id del servicio).
     tipo: 'unica' | 'multiple'. Cada opción es { es, en }.
   - presupuestos: rangos orientativos. NO son precios oficiales.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

(function () {
  function o(es, en) { return { es: es, en: en }; }
  var NOSE = o('No lo sé aún', 'Not sure yet');
  var SINO = [o('Sí', 'Yes'), o('No', 'No'), o('No lo sé', 'Not sure')];

  IMPULSE.cotizador = {
    colaboracion: [
      { id: 'puntual',    nombre: o('Proyecto puntual', 'One-off project'),               detalle: o('Una necesidad concreta', 'One specific need') },
      { id: 'mensual',    nombre: o('Colaboración mensual', 'Monthly collaboration'),     detalle: o('Contenido constante', 'Steady content') },
      { id: 'largo',      nombre: o('Colaboración a largo plazo', 'Long-term collaboration'), detalle: o('Crecer juntos', 'Grow together') },
      { id: 'indefinido', nombre: o('Todavía no lo tengo definido', 'I haven\'t decided yet'), detalle: o('Lo vemos juntos', 'Let\'s figure it out together') }
    ],

    preguntas: {
      web: [
        { id: 'tiene',     texto: o('¿Ya tienes página web?', 'Do you already have a website?'), tipo: 'unica',
          opciones: [o('No, sería la primera', 'No, it would be my first'), o('Sí, pero quiero renovarla', 'Yes, but I want to redo it'), NOSE] },
        { id: 'secciones', texto: o('¿Qué necesita tener?', 'What does it need?'), tipo: 'multiple',
          opciones: [o('Catálogo de productos', 'Product catalogue'), o('Pedidos o consultas por WhatsApp', 'Orders or enquiries via WhatsApp'), o('Pago en línea', 'Online payment'), o('Formulario de contacto', 'Contact form'), o('Ubicación y horarios', 'Location and opening hours'), o('Galería de fotos', 'Photo gallery')] },
        { id: 'productos', texto: o('¿Cuántos productos mostrarías?', 'How many products would you show?'), tipo: 'unica',
          opciones: [o('Ninguno o pocos', 'None or a few'), o('Hasta 50', 'Up to 50'), o('Más de 50', 'More than 50'), NOSE] },
        { id: 'dominio',   texto: o('¿Tienes dominio propio (.cl o .com)?', 'Do you have your own domain (.cl or .com)?'), tipo: 'unica', opciones: SINO }
      ],
      video: [
        { id: 'cantidad',    texto: o('¿Cuántos videos necesitas?', 'How many videos do you need?'), tipo: 'unica',
          opciones: [o('1 video', '1 video'), o('2 a 4', '2 to 4'), o('5 a 10', '5 to 10'), o('Más de 10', 'More than 10'), NOSE] },
        { id: 'duracion',    texto: o('Duración aproximada', 'Approximate length'), tipo: 'unica',
          opciones: [o('Menos de 30 s', 'Under 30 s'), o('30 a 60 s', '30 to 60 s'), o('1 a 3 min', '1 to 3 min'), o('Más de 3 min', 'Over 3 min')] },
        { id: 'plataforma',  texto: o('¿Dónde se publicarán?', 'Where will they be posted?'), tipo: 'multiple',
          opciones: [o('Instagram', 'Instagram'), o('TikTok', 'TikTok'), o('YouTube', 'YouTube'), o('Otra', 'Other')] },
        { id: 'formato',     texto: o('Formato', 'Format'), tipo: 'unica',
          opciones: [o('Vertical 9:16', 'Vertical 9:16'), o('Horizontal 16:9', 'Horizontal 16:9'), o('Cuadrado', 'Square'), o('No lo sé', 'Not sure')] },
        { id: 'subtitulos',  texto: o('¿Necesitas subtítulos?', 'Do you need subtitles?'), tipo: 'unica', opciones: SINO },
        { id: 'animaciones', texto: o('¿Textos o gráficos animados?', 'Animated text or graphics?'), tipo: 'unica', opciones: SINO },
        { id: 'material',    texto: o('¿Tienes el material grabado?', 'Do you already have the footage?'), tipo: 'unica',
          opciones: [o('Sí, todo', 'Yes, all of it'), o('Una parte', 'Some of it'), o('Aún no', 'Not yet')] }
      ],
      contenido: [
        { id: 'redes',      texto: o('¿En qué redes?', 'Which platforms?'), tipo: 'multiple',
          opciones: [o('Instagram', 'Instagram'), o('TikTok', 'TikTok'), o('Facebook', 'Facebook'), o('LinkedIn', 'LinkedIn'), o('Otra', 'Other')] },
        { id: 'estado',     texto: o('¿Cómo está tu perfil hoy?', 'What does your profile look like today?'), tipo: 'unica',
          opciones: [o('Es nuevo', 'It\'s new'), o('Activo, pero desordenado', 'Active, but messy'), o('Activo y quiero mejorarlo', 'Active, and I want to improve it')] },
        { id: 'necesidad',  texto: o('¿Qué necesitas?', 'What do you need?'), tipo: 'multiple',
          opciones: [o('Línea visual', 'Visual line'), o('Ordenar ideas y publicaciones', 'Organise ideas and posts'), o('Diseño de publicaciones', 'Post design')] },
        { id: 'frecuencia', texto: o('Frecuencia de publicación deseada', 'Desired posting frequency'), tipo: 'unica',
          opciones: [o('Algunas veces al mes', 'A few times a month'), o('Semanal', 'Weekly'), o('Varias veces por semana', 'Several times a week'), o('Por definir', 'To be defined')] }
      ],
      marca: [
        { id: 'tipo',   texto: o('¿Qué tipo de proyecto es?', 'What kind of project is it?'), tipo: 'unica',
          opciones: [o('Marca nueva', 'New brand'), o('Rediseño de una marca existente', 'Redesign of an existing brand')] },
        { id: 'piezas', texto: o('¿Qué necesitas?', 'What do you need?'), tipo: 'multiple',
          opciones: [o('Logotipo', 'Logo'), o('Paleta de colores', 'Colour palette'), o('Tipografías', 'Typography'), o('Recursos gráficos', 'Graphic assets'), o('Manual de identidad', 'Brand guidelines'), o('Aplicaciones gráficas', 'Graphic applications')] }
      ],
      estrategia: [
        { id: 'objetivo', texto: o('Objetivo principal', 'Main goal'), tipo: 'unica',
          opciones: [o('Más visibilidad', 'More visibility'), o('Más consultas', 'More enquiries'), o('Ordenar la comunicación', 'Organise communication'), o('Otro', 'Other')] }
      ]
    },

    presupuestos: [
      o('Menos de $100.000 CLP', 'Under CLP 100,000'),
      o('Entre $100.000 y $250.000 CLP', 'CLP 100,000 to 250,000'),
      o('Entre $250.000 y $500.000 CLP', 'CLP 250,000 to 500,000'),
      o('Más de $500.000 CLP', 'Over CLP 500,000'),
      o('Presupuesto por definir', 'Budget to be defined')
    ],

    fechas: [o('Lo antes posible', 'As soon as possible'), o('Durante este mes', 'This month'), o('En 1 a 3 meses', 'In 1 to 3 months'), o('Sin fecha definida', 'No set date')],

    mediosContacto: [
      { id: 'whatsapp', nombre: o('WhatsApp', 'WhatsApp') },
      { id: 'correo',   nombre: o('Correo electrónico', 'Email') },
      { id: 'llamada',  nombre: o('Llamada telefónica', 'Phone call') }
    ]
  };
})();
