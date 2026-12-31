# Registro de cambios

## V10 · 2026-12-30 · Pago en dos mitades y plazos a la vista

- El total se paga mitad para comenzar, con Webpay, y mitad al aprobar, por transferencia. Cambia en planes, preguntas, condiciones, cotización, correos, Webpay y comprobantes.
- Plazos: Landing 3 días hábiles, Negocio 5 y Prime 7, desde la primera mitad y todo el material.
- Prime: hasta 500 productos, los primeros 30 cargados por el estudio, con control de stock.
- Logo básico gratis en Negocio y Prime para los primeros 5 clientes. Mantención Media suma renovaciones y resumen de visitas.
- Extras: 10 a la vista y el resto en «Ver más».
- Portada: WhatsApp bajo el botón principal y Solucar Más primero en el carrusel. El formulario pide el WhatsApp.
- Selvática se abre dentro del sitio. Páginas nuevas para joyerías y barberías.
- Sale toda la decoración de Navidad.

## V9 · 2026-12-30 · Vuelve el diseño anterior, con Webpay

- El sitio recupera la portada, los proyectos, el antes y después, los planes y el formulario de la V7.
- Se conservan el pago con Webpay (planes, resumen, formulario y `/cotizacion/`), el pago único, las cotizaciones con número y las condiciones al día.
- La página de cada cotización usa el mismo estilo que las condiciones.
- Salen la sección de reels y la página propia de Solucar Más: su caso está completo en la portada. Instagram y TikTok siguen en el pie.
- Las etiquetas «Antes» y «Después» ya no las oculta un bloqueador de publicidad.

## V8.2 · 2026-12-30 · Pagar con Webpay desde la portada

- Cada plan, el resumen de la cotización y el formulario ofrecen pagar con Webpay. Al enviar los datos se abre Transbank de inmediato y la cotización guarda el comprobante.
- Se puede seguir pidiendo la cotización sin pagar. El pago aparece solo si el servidor confirma que está abierto y el precio es fijo.

## V8.1 · 2026-12-30 · Pago único

- El cliente paga el total de una sola vez, antes de comenzar. Se retiran los anticipos del 50% de los planes, el cotizador, la cotización, Webpay, los correos, las preguntas y las condiciones.

## V8 · 2026-12-30 · Más clara, más liviana y con pago por cotización

- **Portada:** el titular ocupa el ancho, abajo dice qué hacemos, para quién, desde cuánto y con cuánto se comienza. Sin pantalla de carga, barra de avance, cursor propio ni títulos que aparecen al bajar.
- **Solucar Más:** caso destacado en la portada y página propia, con capturas nuevas de la tienda publicada.
- **Planes:** cada uno muestra su precio y las dos mitades. El detalle y la comparación se abren aparte.
- **Cotizador:** plan, extras y mantención en un solo recorrido, con el total y la primera mitad siempre a la vista.
- **Cotización con número:** al enviarla, el cliente recibe un número y un enlace para volver a verla en `/cotizacion/`.
- **Webpay por cotización:** el pago de la primera mitad se hace desde esa página y queda unido a ella. El monto sale de la base de datos, no se paga dos veces y el comprobante llega por correo.
- **Reels:** «Ideas en movimiento» muestra cinco videos con el reproductor oficial de TikTok, que se carga solo al abrir uno. Instagram y TikTok quedan enlazados en el pie y en los datos para Google.
- **Google:** título, descripción e imagen para compartir nuevos, datos estructurados de la empresa, los planes y el caso.
- **Navidad:** gorro, cinta y árbol se cargan solo en diciembre.
- **Limpieza:** se retiran la versión experimental, las tres páginas conceptuales antiguas y los videos, imágenes, estilos y código que ya nadie usaba. Todo sigue en el historial de Git.

## V7 · 2026-12-21 · Oferta definitiva, condiciones y fundadores

- El gorro del logotipo ahora es verde y el titular de la portada queda sin estrella.
- **Experiencia 360° retirada:** página, plan, demo y textos. Su dirección antigua lleva a los planes. Queda completa en el historial de Git.
- **Servicios:** cada uno dice qué incluye y hasta dónde llega. Mantenciones con 30 minutos, 1 hora y 2 horas de cambios al mes.
- **Condiciones comerciales y privacidad:** dos páginas nuevas en español e inglés, enlazadas desde el pie, los planes y el formulario. Garantía técnica de 60 días.
- **Fundadores:** sección con su foto, cargos y estudios. Datos de Impulse Studio SpA en el pie y en las páginas legales.
- **Solucar Más:** el caso explica el desafío, la solución y las funciones. Las propuestas conceptuales van rotuladas.
- **Cotizador:** separa lo fijo, lo estimado y lo que falta cotizar. El mismo total llega al formulario, a WhatsApp, al correo y al servidor.
- **Formulario:** una acción principal y WhatsApp como alternativa. Confirma solo si el servidor confirma y no envía dos veces lo mismo.
- **Servidor:** calcula el total por su cuenta, detecta montos cambiados y frena robots y repeticiones (falta desplegarlo).
- **Velocidad:** la portada deja de cargar siete archivos y los estilos que ya no usa.

Los cambios de la V5 y la V6 están en el historial de Git.

## V4.2 · 2026-12-20 · Nuevos planes y pago con Webpay en cuotas

- **Planes:** Impulse Landing $99.990, Impulse Negocio $179.990 (recomendado) e Impulse Prime $299.990, con descripciones en palabras simples (ES/EN).
- **Sin cobros dobles:** Negocio trae Catálogo y Webpay; Prime además trae Carrito, Gestión de pedidos, Correos automatizados y Panel administrativo. En el cotizador aparecen como «Incluido».
- **Lanzamiento:** apagado, porque el precio normal de Landing ya es $99.990.
- **Webpay Plus:** `config/precios.js → pago.webpay`. `modo: "produccion"` muestra «Pagar con Webpay»; las cuotas se muestran solo con `cuotas.activo: true`. El comprobante muestra las cuotas. Nueva migración `20261220000100_webpay_cuotas.sql` y catálogos de Webpay y PayPal regenerados.

## V4.1 · 2026-12-20 · Correcciones de la auditoría cruzada

- **Cotizador:** Webpay y chatbot se eligen en una sola versión; si el plan ya trae la básica, la mejora cuesta la diferencia. Guarda la selección durante la visita, tiene «Empezar de nuevo» y muestra el ahorro al sugerir un plan.
- **Lanzamiento:** botón propio para la Landing de $99.990, sujeto a confirmación manual. Ya no pide reseña a cambio.
- **Extras:** listas más cortas con «Ver las opciones»; los servicios para webs existentes van aparte.
- **Formulario:** el título cambia según el plan. La confirmación por correo usa un mensaje fijo (hay que desplegar `enviar-solicitud`).
- **Cursor:** solo sobre la vitrina y el comparador. **WhatsApp:** pasa a la barra del cotizador en celular.
- **SEO:** las tres páginas antiguas corrigen sus enlaces y salen del buscador y del mapa del sitio.
- **Velocidad y accesibilidad:** capturas más livianas en celular y lista de extras legible para lectores de pantalla.

## V4.0 · 2026-12-19 · Planes nuevos y dominio corregido

- **Planes:** Landing $129.990, Negocio $249.990 y Tienda $449.990, precio total con dominio y hosting del primer año. Experiencia 3D desde $790.000, siempre a cotizar.
- **Extras:** 25 opciones en 4 categorías; las que dependen de otras se suman solas. El 3D va en su propia tarjeta.
- **Precios de extras:** Webpay estándar $50.000 y Gestión de pedidos $110.000, para que Tienda no salga más cara que armarla por partes.
- **Celular:** planes compactos, extras y mantención plegables, formularios y pie más cortos.
- **Rendimiento:** la vitrina y el comparador usan grabaciones cortas (`assets/video/vitrina/`) en vez de páginas completas; cambio de tema directo; modo liviano en equipos modestos.
- **Mantención:** Básica, Media y Completa, mismos precios.
- **Dominio:** canonical, Open Graph, sitemap y robots usan impulsestudio.cl.
- **Portada:** botón hacia los planes. **Nueva sección** de preguntas frecuentes.
- **Webpay:** el catálogo se genera con `node herramientas/catalogo-webpay.cjs`; después hay que desplegar la función `webpay` en Supabase.

## V3.3 · 2026-12-16 · Portada móvil con identidad propia y luces más vivas

- **Portada:** suma una firma del estudio y una presentación de la vitrina más cuidada en celular.
- **Luces navideñas:** más presencia, brillo y densidad en escritorio; una mini-guirnalda bajo el encabezado y tiras más cortas junto a los bordes en móvil.
- **Móvil:** se integraron los ajustes de portada, cotizador y controles táctiles que estaban bloqueados por marcadores de conflicto.

## V3.2 · 2026-12-16 · Navidad más festiva

- Luces: en vez de una guirnalda ordenada, tiras sueltas al azar por el fondo de toda la página (hasta el pie), con destellos sueltos. Cada tira se dibuja y se enciende al aparecer. No pasan sobre textos ni contenido.
- Regalitos esparcidos por la página que aparecen y flotan suavemente.
- Árbol de la portada más grande, con brillo y leve balanceo.
- Gorro navideño en el logo: encabezado (`logo-gorro-claro.png` / `logo-gorro-oscuro.png`) y pie (`gorro.webp`, cae sobre la O al armarse el logo).

## V3.1 · 2026-12-16 · Vitrina en vivo, planes en verdes y Navidad nueva

- **Vitrina:** cada muestra carga la página real con sus animaciones (ventana y teléfono), de a una y después de que la portada cargó. La captura queda debajo mientras carga. En pantallas chicas solo la ventana va en vivo; con «reducir movimiento» o ahorro de datos quedan las capturas.
- **Planes:** se llaman Impulse Básico, Semi-Prime e Impulse Elite; cada tarjeta tiene su verde (claro, medio y oscuro). Mantenciones: Básico, Semi-Prime y Prime.
- **Extras:** cada uno tiene una explicación en palabras simples y las categorías tienen nombres más claros. Nuevo atajo «¿No sabes qué elegir? Dinos qué quieres lograr»: cada objetivo (vender por internet, aparecer en Google, recibir reservas…) explica qué hace falta, marca los extras y permite agregarlos con un clic.
- **Antes y después:** el comparador es más chico y cabe en la pantalla; se quitó «Ver en pantalla completa».
- **Cómo trabajamos:** título en verde.
- **Cotizar:** título en una línea; se quitaron «30 segundos» y «6 pasos · 2 minutos».
- **Pie:** llamado final, columna de planes, texto del estudio y el **logo real** (`assets/img/marca/logo-pie.png`) que se arma por sus dos mitades, con una luz que recorre la línea de corte, un brillo periódico y un resplandor que sigue al cursor (`assets/js/pie.js`).
- **Navidad** (`config/navidad.js`, `assets/css/navidad.css`, `assets/js/navidad.js`): árbol animado junto a la vitrina y una guirnalda de luces en el fondo de la página que se dibuja al bajar, como el túnel de La Madriguera. Reemplaza las luces fijas anteriores.

## V3.0 · 2026-12-15 · Rework de la base

Pedido: la página se veía saturada. Se limpia la base; lo navideño se retoma después.

- **Portada:** el showreel se reemplaza por una **vitrina** con muestras de Selvática, Orión (joyería), La Madriguera y Déjà vu. Cambia cada 3 s en bucle, se pausa al pasar el cursor y tiene botón de pausa. Son capturas, no enlaces (`assets/img/vitrina/`, `assets/js/vitrina.js`). El titular «Ideas que se hacen notar» va en un solo color y en dos líneas; se quitan la oferta y los botones bajo el texto.
- **Precios (`#precios`):** cotizador interactivo con 3 planes (Impulse Start, Pro y Elite), extras por categoría y mantención mensual opcional. Calcula el total «desde», marca como «Incluido» lo que el plan ya trae, sugiere un plan superior cuando sale más conveniente y lleva el resumen al formulario. Datos en `config/precios.js`, lógica en `assets/js/precios.js`. El título «Regálale a tu marca un nuevo comienzo» va en un solo color y en dos líneas.
- **Antes y después:** ahora compara Selvática (plantilla genérica vs. diseño a medida), con capturas nuevas y el «después» en vivo.
- **Cómo trabajamos:** textos nuevos, sin numeración.
- **Cotizar:** el título pasa a «¿Tienes un proyecto diferente?». El formulario y el envío por Supabase no cambian.
- **Eliminado de la portada:** Navidad (luces, gorro, ofertas), Proyectos, «Un plan para cada etapa», Servicios y «Hablemos». Los archivos de Navidad siguen en el repositorio, sin cargarse.
- **Modo claro:** fondo blanco en toda la página (antes se veía gris por el crema y el grano de papel). Todas las secciones siguen el tema elegido; solo el pie queda oscuro.
- Estilos nuevos en `assets/css/rework.css` (se carga al final).

## V2.7 · 2026-12-12 · «Después» de Ramce's en vivo

- En el comparador, el lado «Después» muestra ahora la **página real de Ramce's Joyería con sus animaciones**, en miniatura (`assets/js/vivo.js`). No es un enlace: no recibe clics ni foco, y el deslizador sigue funcionando igual.
- Se carga solo cuando el comparador está por aparecer. Con «reducir movimiento» o ahorro de datos se queda la captura fija, que también se ve mientras la página carga.
- La dirección se cambia en `index.html` → `data-vivo-src`.

## V2.5 · 2026-12-11 · Sitio más simple y proyectos reales

Pedido: «que no sea tan enredado» y mostrar proyectos que hemos hecho.

### Proyectos reales (nuevo, justo después de la portada)
- **Ramce's Joyería**, **Déjà vu Pastelería** y **Solucar Más**, con captura de la portada, rubro, una frase y el botón «Visitar sitio». Se editan en `config/impulsadas.js`; capturas en `assets/img/impulsadas/`.
- Florería JM, Modo Joyas y Joyería Relojería Mauricio quedan fuera a pedido del usuario. Versace no se muestra porque es una marca real que no fue cliente.
- Sin cifras ni testimonios: no hay datos medidos.

### Menos secciones
- La portada pasa de 10 secciones visibles a 6: Portada, Proyectos, Servicios, Cómo trabajamos, Cotiza tu proyecto y Contacto. La página es un 33 % más corta en escritorio (de 9.914 a 6.659 px).
- Ocultas (no borradas): frase del estudio, carrusel de proyectos conceptuales, antes/después, diagnóstico de marca y preguntas frecuentes. También los botones de servicios y los capítulos bajo el video de la portada.
- Todo se vuelve a mostrar en `config/sitio.js → portada` (`estudio`, `conceptuales`, `antesDespues`, `diagnostico`, `faq`, `pildoras`, `capitulos`). Con `conceptuales: 'auto'` el carrusel conceptual vuelve solo si la lista de proyectos reales queda vacía.

### Menú
- Menú de escritorio, móvil y pie con los mismos cuatro enlaces: Proyectos, Servicios, Cómo trabajamos y Contacto, más el botón Cotizar. Sin menús desplegables ni vistas previas.

### Textos
- Portada: «Páginas web, video y contenido para negocios que quieren destacar.» (antes no mencionaba páginas web).
- Sección de proyectos: «Proyectos. Sitios reales que hemos diseñado y publicado.»

## V2.4 · 2026-12-07 · Envío directo con correos automáticos (Supabase)

- Nuevo botón **«Enviar solicitud»** en la cotización rápida y en el resumen de la cotización detallada. Pide el correo de la persona y su autorización.
- La solicitud va a la Edge Function `enviar-solicitud` de Supabase, que la guarda en `impulse_solicitudes` y envía dos correos reales: aviso al equipo y confirmación al cliente. Detalles y configuración: `supabase/README-CORREOS.md`.
- WhatsApp, «Preparar correo» y «Copiar solicitud» siguen disponibles. Si el envío falla, el sitio lo dice y ofrece esos caminos (no simula envíos).
- Texto de privacidad actualizado (ES/EN) para explicar el envío directo.
- Se desactiva con `config/sitio.js → envioDirecto.activo: false`.
- Archivos: `assets/js/envio.js` (nuevo), `assets/js/contacto.js`, `assets/js/cotizador.js`, `config/sitio.js`, `config/textos.js`, `assets/css/styles.css`, `index.html`, `herramientas/plantilla-proyecto.html` y páginas de `proyectos/` regeneradas.

## V2.3 · 2026-12-06 · Video nuevo en 16:9 e interfaces más completas

### Video
- Se reemplazó el video por el nuevo showreel (`Gg.mp4`). Verificado con ffprobe: 40,35 s, H.264 + audio AAC estéreo, 28,4 MB, guardado como 1080×1080 con píxeles no cuadrados (SAR 9:16), es decir, se ve **vertical 9:16** (≈ 608×1080).
- Salida **16:9** sin deformar ni recortar: el cuadro vertical va completo al centro, sobre un fondo liso #111111 igual al negro del propio video, con bordes fundidos. Nada se agranda: la altura es la original o menor.
  - `showreel-16x9.mp4`: 1280×720, con sonido, 2,4 MB. Lo usan la portada (sin sonido) y el reproductor (con sonido): se descarga una sola vez.
  - `portada-16x9-movil.mp4`: 640×360, sin audio, 0,5 MB.
- Peso total de video del sitio: de ~5,0 MB (V2.2) a ~3,5 MB.
- El video anterior (9:16) y el original nuevo quedan en `respaldo-fuera-del-sitio/`, fuera de lo que se publica.

### Interfaz
- Portada con **marco horizontal 16:9**, barra de progreso con marcas de capítulo y el botón circular «Ver showreel · con sonido».
- **Capítulos bajo el video** (El punto de partida · El proceso · El perfil transformado): muestran el avance en vivo y abren el reproductor en ese capítulo.
- **Servicios con íconos** bajo el texto de la portada, enlazados a cada servicio.
- **Metodología con íconos** y una línea verde que avanza al aparecer cada paso.
- **Reproductor horizontal**: se adapta a 16:9 (escritorio, tableta y móvil, con pantalla completa).

### Estructura lista para «Páginas que hemos impulsado»
- Nuevo `config/impulsadas.js`. Cada página lleva nombre, rubro, red o sitio, enlace, captura, servicios, período, resumen, resultados (solo medidos) y enlace opcional a una página de proyecto.
- La sección, su enlace en el menú y en el pie **aparecen solos** cuando hay al menos una página con `autorizado: true`. Mientras la lista esté vacía, no se muestra nada.
- Tarjetas con marco de teléfono (redes) o de navegador (sitios web).

## V2.2 · 2026-12-06 · Versión minimalista

Pedido: «la página está demasiado sobrecargada; más minimalista». La portada pasa de unos 15.900 px a unos 9.900 px de alto en escritorio (−38 %). **No se eliminó ninguna función**: lo que dejó de verse quedó plegado, movido o se reactiva desde `config/sitio.js → portada`.

### Se quitó de la vista (decoración y repeticiones)
- Cinta animada de servicios bajo la portada.
- Fila de contacto de la portada (WhatsApp y correo siguen en el encabezado móvil, el botón flotante, Contacto y el pie).
- Indicador «Desliza», etiqueta «Showreel», marca «9:16», contorno girado tras el video, grano y luz ambiental de fondo.
- Efecto de botones «magnéticos», parallax, resaltado palabra por palabra del manifiesto, contador animado de la metodología y resplandor del cierre.
- Etiquetas pequeñas sobre casi todos los títulos y textos de introducción repetidos.
- Botones duplicados de cotización en el cierre (la sección Cotizar está justo arriba).
- Lista de servicios bajo cada proyecto del carrusel (sigue en la página del proyecto).

### Se movió o se plegó
- **Reels por capítulos:** la franja salió de la portada. El reproductor sigue intacto y se abre desde el botón circular del video, «Ver reel» en el proyecto y en el servicio de video.
- **Antes y después:** la lista de mejoras y la nota quedan dentro de «Qué cambió».
- **Servicios:** tres columnas iguales con nombre y una línea. Entregables, beneficios y «para quién» quedan en «Ver en detalle». Se quitó la tarjeta extra de «¿No sabes por dónde empezar?» (el diagnóstico viene a continuación).
- **Metodología:** de 7 pasos a 4 (Conversamos, Proponemos, Creamos, Entregamos), en una fila.
- **Planes / modalidades:** fuera de la portada; las modalidades siguen como paso 2 de la cotización detallada. Se reactiva con `portada.planes: true`.
- **El estudio:** la sección aparece sola cuando haya equipo real (`portada.nosotros`).
- **Preguntas frecuentes:** 4 visibles y «Ver 5 preguntas más».
- **Filtros del portafolio:** aparecen solos desde 6 proyectos (`portada.filtrosDesde`).
- **Menú:** de 6 a 4 enlaces (Proyectos, Servicios, Diagnóstico, Contacto) más «Cotizar».
- **Fondos:** una sola base crema; solo Proyectos, Contacto y el pie van en negro.

### Se mantiene igual
Identidad, logo, paleta, «Ideas que se hacen notar», video 9:16, modo claro/oscuro, ES/EN, cotización rápida y detallada (WhatsApp o correo), diagnóstico, comparadores de imagen y video, galería, reuniones, compartir, páginas de proyecto y analítica.

## V2.1 · 2026-12-06 · Perfeccionamiento visual, audiovisual y comercial

Se perfeccionó la V2.0 corregida, sin reconstruirla: se conservan la identidad, el logo, la paleta verde/crema/negro, «Ideas que se hacen notar», el modo claro/oscuro y la compatibilidad con GitHub Pages.

### Audiovisual
- Video de portada en **9:16 exacto** (594×1056 escritorio, versión móvil aparte), sin reescalar el original: el contenido se encuadra completo sobre un fondo desenfocado del mismo video.
- Marco de portada estrecho (280 a 360 px en escritorio), con contorno de acento y resplandor; entrada coreografiada (primero el video, luego el título).
- **Reproductor de reels** inmersivo: capítulos con barras de progreso, transición continua, sonido, pantalla completa, teclado (flechas, espacio, M, F), deslizamiento táctil y «Solicitar algo similar».
- **Galería inmersiva** con zoom, arrastre, doble toque, teclado y deslizamiento.
- **Comparador antes/después en video** sincronizado, además del de imagen (pestañas Imagen / Video).
- Peso total de video: de ~6,8 MB a ~5,0 MB, incluidos los nuevos clips.
- El original `github.mp4` y los archivos descartados salen del sitio y quedan en `respaldo-fuera-del-sitio/`.

### Comercial y contacto
- Correo oficial **impulse.studio.cl@gmail.com** en encabezado móvil, portada, contacto, pie, cotizadores, reuniones y datos estructurados, con enlace `mailto:` y botón **Copiar**.
- **Cotización rápida** (nueva) y **cotización detallada** (6 pasos), ambas con envío por **WhatsApp o correo** y opción de copiar. Sin envío simulado.
- Preselección desde URL: `?servicios=video,marca&proyecto=casa-del-cafe#cotizar`.
- **Diagnóstico de marca**: 9 preguntas con lógica condicional, recomendación por puntaje, explicación transparente («Cómo calculamos esto»), y acciones (cotizar con lo recomendado, enviar al estudio, compartir, copiar).
- **Solicitud de reunión** con modalidad y franja; usa el enlace de agenda si se configura y, si no, coordina por WhatsApp o correo.
- Botones **Compartir** (Web Share o copia del enlace).

### Navegación y contenido
- Encabezado con **menús desplegables** que muestran vista previa de proyectos y servicios; indicador de sección activa.
- **Menú móvil inmersivo** con vistas previas y contacto directo.
- Títulos de sección informativos en lugar de repetir el eslogan.
- **Metodología como recorrido** con indicador del paso actual.
- Sección **Equipo** preparada y oculta hasta tener datos reales.
- **Páginas individuales de proyecto** (`proyectos/<id>/`) con URL propia, SEO, Open Graph, imagen para redes, datos estructurados, navegación anterior/siguiente y «Cotizar algo similar».
- **Bilingüe ES/EN** completo (interfaz, contenido, metadatos, 404), con preferencia guardada y `?lang=en`.

### Técnico
- Configuración centralizada en `config/` (nuevos: `textos.js`, `videos.js`, `diagnostico.js`).
- Generador `herramientas/generar.js` (páginas de proyecto, SEO, sitemap, robots) y `herramientas/og.js` (imágenes 1200×630).
- Analítica: eventos documentados; los clics hacia canales externos llevan `verificada: false` para no confundirlos con conversiones.
- 404 bilingüe que calcula la raíz del sitio en GitHub Pages.
- Corrección: en el reproductor de reels, avanzar de capítulo antes de que cargara el video volvía al inicio.

## V2.0 · 2026-12-06
Rediseño completo «nivel Awwwards»: sitio estático sin dependencias, contenido editable en `config/`, cotizador guiado a WhatsApp, showreel, modo claro/oscuro.

## V1
Rediseño inicial sobre el `index.html` original.
