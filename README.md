# Impulse Studio · Sitio web V2.0

Sitio estático (HTML, CSS y JavaScript, sin frameworks ni dependencias) listo para GitHub Pages o cualquier hosting estático.

## Estructura

```
index.html                 Página principal (todas las secciones)
404.html                   Página de error personalizada
config/                    ← AQUÍ se edita el contenido
  sitio.js                 WhatsApp, correo, redes, dominio, Google Analytics
  servicios.js             Servicios (activar/desactivar, textos, beneficios)
  proyectos.js             Portafolio y casos de estudio
  planes.js                Planes y modalidades (sin precios por defecto)
  cotizador.js             Preguntas por servicio, rangos de presupuesto, fechas
  contenido.js             Preguntas frecuentes, estudio/equipo, testimonios
assets/
  css/styles.css           Sistema visual completo (variables al inicio)
  js/analitica.js          Medición opcional con consentimiento
  js/render.js             Construye secciones a partir de /config
  js/cotizador.js          Cotizador guiado → WhatsApp
  js/main.js               Animaciones, navegación, carrusel, comparador, menú
  fonts/                   Anton e Inter (locales, licencia OFL)
  img/                     Logos, póster, antes/después, imagen para redes
  video/                   Showreel optimizado (portada, móvil y completo)
github.mp4                 Showreel original sin modificar (ya no se carga en la página)
favicon.svg, favicon-32.png, apple-touch-icon.png, site.webmanifest
robots.txt, sitemap.xml, .nojekyll
```

## Cómo editar lo más común

| Quiero cambiar…                  | Archivo                                   |
|----------------------------------|-------------------------------------------|
| Número de WhatsApp               | `config/sitio.js` → `whatsapp.numero` y `whatsapp.visible` |
| Correo oficial / redes sociales  | `config/sitio.js` (vacío = oculto)         |
| Activar Google Analytics 4       | `config/sitio.js` → `analitica.ga4Id`      |
| Servicios                        | `config/servicios.js`                      |
| Proyectos y casos de estudio     | `config/proyectos.js`                      |
| Planes / precios                 | `config/planes.js`                         |
| Rangos de presupuesto            | `config/cotizador.js` → `presupuestos`     |
| Preguntas frecuentes             | `config/contenido.js` → `faq`              |
| Equipo, historia, testimonios    | `config/contenido.js`                      |
| Colores, tipografías, espaciados | `assets/css/styles.css` → bloque `:root`   |

Reglas que respeta el sitio:

- Un campo vacío se oculta; no aparece "relleno" visible.
- La sección de testimonios no se muestra mientras la lista esté vacía.
- Los proyectos con `conceptual: true` llevan la etiqueta «Proyecto conceptual».
- Los rangos de presupuesto se presentan como orientativos, nunca como precios.
- Sin ID de analítica no se carga ningún script externo. Con ID, se pide consentimiento antes.

## Publicar en GitHub Pages

1. Sube **todo el contenido de esta carpeta** a la raíz del repositorio, **conservando las carpetas** `assets/` y `config/` (incluido `.nojekyll`).
   ⚠️ Si usas «Add file → Upload files» en GitHub, arrastra las carpetas completas, no los archivos sueltos: si los archivos quedan todos en la raíz, la página se verá sin estilos ni imágenes.
2. En GitHub: *Settings → Pages → Build and deployment → Deploy from a branch* → rama `main`, carpeta `/ (root)` → *Save*.
3. En uno o dos minutos el sitio queda en `https://impulsestudiocl.github.io/impulse-studio-web/`.
4. Si usas un dominio propio: configúralo en *Settings → Pages → Custom domain*, y actualiza
   `config/sitio.js` (`dominio`), `sitemap.xml`, `robots.txt` y la etiqueta canónica comentada en `index.html`.

Para probarlo en tu computador: abre una terminal en esta carpeta y ejecuta `python3 -m http.server 8000`, luego visita `http://localhost:8000`.
(Abrir `index.html` con doble clic también funciona, pero algunos navegadores limitan los videos así.)

## Información pendiente de completar

- [ ] Confirmar nombre de marca: «Impulse Studio» (logo) o «Impulsa Studio».
- [ ] Correo oficial y enlaces de redes sociales (`config/sitio.js`).
- [ ] Confirmar si «Estrategia social» es un servicio independiente (`config/servicios.js`, `activo`).
- [ ] Confirmar si «La Casa del Café» es un cliente real. Si lo es y hay autorización: `conceptual: false` y resultados medidos.
- [ ] Revisar las respuestas de las preguntas frecuentes y confirmar la modalidad de trabajo (remota/presencial; hoy está oculta).
- [ ] Historia del estudio, integrantes del equipo y fotos (`config/contenido.js`).
- [ ] Testimonios reales con autorización.
- [ ] Precios, si en algún momento se quieren publicar (`config/planes.js`).
- [ ] ID de Google Analytics 4, si se quiere medir.
- [ ] Dominio definitivo.

## Licencias de terceros

Fuentes Anton e Inter: SIL Open Font License 1.1 (uso comercial permitido). No hay otras dependencias.
