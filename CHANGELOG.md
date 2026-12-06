# Registro de cambios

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
