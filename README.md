# Impulse Studio · Sitio web V2.3

Sitio estático (HTML, CSS y JavaScript sin frameworks ni dependencias), bilingüe ES/EN, listo para GitHub Pages o cualquier hosting estático. También funciona abriendo `index.html` directamente desde la carpeta (file://), salvo lo que el navegador bloquea en ese modo (por ejemplo, copiar al portapapeles en algunos navegadores).

Documentos que acompañan esta versión:

- `CHANGELOG.md`: qué cambió en cada versión (la V2.2 detalla qué se quitó o se movió).
- `PENDIENTES.md`: información real que falta para completar el sitio.
- `INFORME-PRUEBAS.md`: pruebas ejecutadas y pruebas pendientes.

## Estructura

```
index.html                    Página principal
404.html                      Error 404 bilingüe (calcula la raíz en *.github.io)
proyectos/<id>/index.html     Página propia de cada proyecto (GENERADA, ver más abajo)
config/                       ← AQUÍ se edita el contenido
  sitio.js                    Correo, WhatsApp, redes, dominio, calendario, analítica, idiomas
  textos.js                   Metadatos SEO e interfaz en inglés y español
  servicios.js                Servicios (activo: true/false)
  proyectos.js                Portafolio y casos de estudio (+ categorías)
  videos.js                   Video de portada, showreel, reels (capítulos) y comparador
  planes.js                   Planes y modalidades (sin precios)
  cotizador.js                Preguntas, presupuestos orientativos, medios de contacto
  diagnostico.js              Preguntas, puntajes y reglas del diagnóstico de marca
  impulsadas.js               Páginas que hemos impulsado (vacío = sección oculta)
  contenido.js                FAQ, estudio, equipo (vacío), testimonios (vacío)
assets/
  css/styles.css              Sistema visual (variables en :root)
  js/nucleo.js                Idioma, utilidades, correo, copiar, compartir, avisos
  js/vistas.js                Visuales reutilizables de proyectos
  js/render.js                Construye secciones desde /config
  js/cotizador.js             Cotización detallada (6 pasos) → WhatsApp o correo
  js/contacto.js              Cotización rápida y solicitud de reunión
  js/diagnostico.js           Diagnóstico de marca
  js/medios.js                Video de portada, reproductor de reels, galería, comparador de video
  js/proyecto.js              Contenido de las páginas de proyecto
  js/analitica.js             Medición opcional con consentimiento
  js/main.js                  Animaciones, navegación, menús, carrusel, comparador de imagen
  fonts/                      Anton e Inter locales (licencia OFL)
  img/                        Logos, pósters, capturas, imágenes OG
  video/                      Videos 9:16 optimizados
herramientas/                 Generador de páginas y de imágenes OG (no se usan en el navegador)
favicon.svg, favicon-32.png, apple-touch-icon.png, site.webmanifest
robots.txt, sitemap.xml (generados), .nojekyll
```

El video original (`github.mp4`, 810×1080) y los archivos que ya no se usan están **fuera del sitio**, en la carpeta `respaldo-fuera-del-sitio/` que acompaña al ZIP. No la subas al repositorio del sitio.

## Cómo editar lo más común

| Quiero cambiar…                            | Archivo |
|--------------------------------------------|---------|
| Correo, WhatsApp                           | `config/sitio.js` → `correo`, `whatsapp` |
| Redes sociales (vacío = oculto)            | `config/sitio.js` → `redes` |
| Enlace de agenda (Calendly, Cal.com…)      | `config/sitio.js` → `calendario.url` (vacío = se coordina por WhatsApp o correo) |
| Qué secciones muestra la portada (planes, estudio, FAQ visibles, filtros) | `config/sitio.js` → `portada` |
| Dominio definitivo                         | `config/sitio.js` → `dominio`, y luego ejecutar el generador |
| Google Analytics 4                         | `config/sitio.js` → `analitica.ga4Id` |
| Textos de la interfaz o traducciones       | `config/textos.js` (`en` = textos fijos, `ui` = textos de los componentes) |
| Servicios                                  | `config/servicios.js` |
| Proyectos y casos                          | `config/proyectos.js`, y luego ejecutar el generador |
| Video de portada, reels, comparador        | `config/videos.js` |
| Páginas que hemos impulsado               | `config/impulsadas.js` (instrucciones dentro del archivo) |
| Preguntas y puntajes del diagnóstico       | `config/diagnostico.js` |
| Presupuestos orientativos                  | `config/cotizador.js` → `presupuestos` |
| FAQ, equipo, testimonios                   | `config/contenido.js` |
| Colores, tipografías, espaciados           | `assets/css/styles.css` → `:root` |

Todo texto visible se escribe como `{ es: '…', en: '…' }`. Si falta `en`, se muestra el español.

Reglas que respeta el sitio:

- Un campo vacío se oculta: no hay relleno visible ni enlaces a recursos inexistentes.
- **Equipo** y **testimonios** no se muestran mientras sus listas estén vacías. Complétalos solo con datos reales.
- Los proyectos con `conceptual: true` llevan la etiqueta «Proyecto conceptual» en tarjetas, reels y páginas.
- `resultados` de un proyecto se muestra solo si tiene datos medidos y reales.
- Los presupuestos son rangos orientativos, nunca precios.
- **No hay envío automático de correos.** Los formularios abren WhatsApp o el programa de correo de la persona con el mensaje ya escrito, y ella decide si lo envía. Para envío directo desde la página haría falta un servicio externo (por ejemplo Formspree o un backend propio), que no está configurado.

## Páginas de proyecto (generador)

Cada proyecto de `config/proyectos.js` tiene su página en `proyectos/<id>/` con título, descripción, Open Graph y datos estructurados propios. Después de cambiar proyectos, el dominio o la plantilla, ejecuta:

```bash
node herramientas/generar.js     # requiere Node.js 18 o superior, sin instalar nada más
```

El generador actualiza `proyectos/*/index.html`, el bloque SEO de `index.html`, `sitemap.xml` y `robots.txt`.

Imágenes para redes (1200×630) de cada proyecto: `herramientas/og.js` (requiere Playwright). Es opcional: también puedes poner tu propia imagen en `assets/img/og/<id>.jpg`.

## Idiomas

- Botón ES/EN en el encabezado, en el menú móvil y en el pie. La preferencia se guarda en el navegador (`impulse-lang`).
- `?lang=en` en la URL abre el sitio en inglés (útil para compartir).
- Ambos idiomas usan las mismas URL, por eso no se declaran `hreflang` separados. Los buscadores indexan la versión en español.

## Medición (analítica)

Sin `ga4Id` no se carga ningún script externo. Con `ga4Id`, se pide consentimiento y GA4 se carga solo si la persona acepta. Todos los eventos pasan por `IMPULSE.track()` y también se emiten como evento del navegador `impulse:track` (útil para depurar o conectar otra herramienta).

**Importante:** `whatsapp_click`, `email_click`, `cotizacion_solicitada` y `reunion_solicitada` registran un **clic de intención** (llevan `verificada: false`). No prueban que el mensaje se haya enviado. Una conversión verificada solo puede contarse cuando el mensaje llega (por ejemplo, anotando en tu bandeja o CRM los contactos que vienen del sitio).

Eventos: `whatsapp_click`, `email_click`, `email_copiado`, `cta_click`, `cotizacion_rapida_abierta`, `cotizador_abierto`, `cotizacion_solicitada`, `cotizacion_copiada`, `diagnostico_iniciado`, `diagnostico_completado`, `servicio_recomendado`, `proyecto_visto`, `video_reproducido`, `contenido_compartido`, `reunion_abierta`, `reunion_solicitada`, `comparador_interaccion`, `galeria_abierta`, `idioma_cambiado`, `servicio_consultado`, `portafolio_interaccion`.

## Publicar en GitHub Pages

1. Sube **todo el contenido de esta carpeta** a la raíz del repositorio **conservando las carpetas** (`assets/`, `config/`, `proyectos/`, `herramientas/`) y el archivo `.nojekyll`.
   ⚠️ Con «Add file → Upload files» arrastra las **carpetas completas**. Si los archivos quedan sueltos en la raíz, la página se verá sin estilos ni imágenes (lo que pasó con la V2.0). Alternativa más segura: GitHub Desktop o `git` desde la terminal.
2. *Settings → Pages → Deploy from a branch* → rama `main`, carpeta `/ (root)` → *Save*.
3. En uno o dos minutos: `https://impulsestudiocl.github.io/impulse-studio-web/`.
4. Si el repositorio tiene **otro nombre**, cambia `dominio` en `config/sitio.js` y ejecuta `node herramientas/generar.js` antes de subir, porque las URL canónicas, Open Graph y el sitemap dependen de eso.
5. Comprueba: portada con video, una página de proyecto (por ejemplo `proyectos/casa-del-cafe/`), cambio de idioma y una cotización de prueba.

## Decisiones técnicas

- **Sin GSAP, Lenis ni sonidos de interfaz.** Las animaciones usan CSS e IntersectionObserver (0 KB extra, sin licencias, y respetan «reducir movimiento»). El desplazamiento suave artificial (Lenis) interfiere con teclado, lectores de pantalla y el desplazamiento nativo del móvil. Los sonidos de interfaz no aportan valor comercial y suelen molestar; el único audio es el del showreel, siempre a pedido de la persona.
- **Video 16:9 sin deformar.** El showreel original es vertical (9:16). Para mostrarlo en 16:9 se centra completo sobre un fondo liso del mismo negro del video, con bordes fundidos; no se recorta ni se agranda. Si en el futuro graban en horizontal, basta reemplazar los archivos de `assets/video/`.
- **Rendimiento:** el video de portada se carga de forma diferida, se pausa fuera de pantalla o con la pestaña oculta, y no se reproduce con «ahorro de datos» o «reducir movimiento» (queda el póster).
