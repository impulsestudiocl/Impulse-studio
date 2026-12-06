/* =====================================================================
   COTIZADOR
   - preguntas: preguntas condicionales por servicio (clave = id del servicio).
     tipo: 'unica' (una opción) | 'multiple' (varias opciones)
   - presupuestos: rangos orientativos. NO son precios oficiales.
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.cotizador = {
  colaboracion: [
    { id: 'puntual',    nombre: 'Proyecto puntual',            detalle: 'Una necesidad concreta' },
    { id: 'mensual',    nombre: 'Colaboración mensual',        detalle: 'Contenido constante' },
    { id: 'largo',      nombre: 'Colaboración a largo plazo',  detalle: 'Crecer juntos' },
    { id: 'indefinido', nombre: 'Todavía no lo tengo definido', detalle: 'Lo vemos juntos' }
  ],

  preguntas: {
    video: [
      { id: 'cantidad',    texto: '¿Cuántos videos necesitas?', tipo: 'unica',    opciones: ['1 video', '2 a 4', '5 a 10', 'Más de 10', 'No lo sé aún'] },
      { id: 'duracion',    texto: 'Duración aproximada',        tipo: 'unica',    opciones: ['Menos de 30 s', '30 a 60 s', '1 a 3 min', 'Más de 3 min'] },
      { id: 'plataforma',  texto: '¿Dónde se publicarán?',      tipo: 'multiple', opciones: ['Instagram', 'TikTok', 'YouTube', 'Otra'] },
      { id: 'formato',     texto: 'Formato',                    tipo: 'unica',    opciones: ['Vertical 9:16', 'Horizontal 16:9', 'Cuadrado', 'No lo sé'] },
      { id: 'subtitulos',  texto: '¿Necesitas subtítulos?',     tipo: 'unica',    opciones: ['Sí', 'No', 'No lo sé'] },
      { id: 'animaciones', texto: '¿Textos o gráficos animados?', tipo: 'unica',  opciones: ['Sí', 'No', 'No lo sé'] },
      { id: 'material',    texto: '¿Tienes el material grabado?', tipo: 'unica',  opciones: ['Sí, todo', 'Una parte', 'Aún no'] }
    ],
    contenido: [
      { id: 'redes',      texto: '¿En qué redes?',              tipo: 'multiple', opciones: ['Instagram', 'TikTok', 'Facebook', 'LinkedIn', 'Otra'] },
      { id: 'estado',     texto: '¿Cómo está tu perfil hoy?',   tipo: 'unica',    opciones: ['Es nuevo', 'Activo, pero desordenado', 'Activo y quiero mejorarlo'] },
      { id: 'necesidad',  texto: '¿Qué necesitas?',             tipo: 'multiple', opciones: ['Línea visual', 'Ordenar ideas y publicaciones', 'Diseño de publicaciones'] },
      { id: 'frecuencia', texto: 'Frecuencia de publicación deseada', tipo: 'unica', opciones: ['Algunas veces al mes', 'Semanal', 'Varias veces por semana', 'Por definir'] }
    ],
    marca: [
      { id: 'tipo',       texto: '¿Qué tipo de proyecto es?',   tipo: 'unica',    opciones: ['Marca nueva', 'Rediseño de una marca existente'] },
      { id: 'piezas',     texto: '¿Qué necesitas?',             tipo: 'multiple', opciones: ['Logotipo', 'Paleta de colores', 'Tipografías', 'Recursos gráficos', 'Manual de identidad', 'Aplicaciones gráficas'] }
    ],
    estrategia: [
      { id: 'objetivo',   texto: 'Objetivo principal',          tipo: 'unica',    opciones: ['Más visibilidad', 'Más consultas', 'Ordenar la comunicación', 'Otro'] }
    ]
  },

  presupuestos: [
    'Menos de $100.000 CLP',
    'Entre $100.000 y $250.000 CLP',
    'Entre $250.000 y $500.000 CLP',
    'Más de $500.000 CLP',
    'Presupuesto por definir'
  ],

  fechas: ['Lo antes posible', 'Durante este mes', 'En 1 a 3 meses', 'Sin fecha definida'],

  mediosContacto: ['WhatsApp', 'Correo electrónico', 'Llamada telefónica']
};
