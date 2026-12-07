# Informe de pruebas

## V2.3 (2026-12-06)

- Video revisado con ffprobe y fotogramas extraídos con ffmpeg: no se puede escuchar ni ver el video completo; el encuadre se verificó con capturas fijas cada 1 s. Audio: volumen medio −13,5 dB, pico 0 dB.
- Interacción: **21 de 21** pruebas pasan (incluye reproductor con capítulos en 16:9).
- Anchos 320 a 1920 px en la portada y las tres páginas de proyecto: sin desplazamiento horizontal ni errores. Marco 16:9 de la portada: 280×158 (320 px), 350×197 (390 px), 942×530 (1024 px), 650×365 (1440 px).
- Sección «Páginas impulsadas»: probada con datos de ejemplo solo en el navegador de pruebas (captura de demostración); en el sitio queda oculta.
- Lighthouse local, portada: móvil 85 / 100 / 100 / 100 (LCP 4,1 s, CLS 0,013); escritorio 98 / 100 / 100 / 100 (LCP 0,8 s).
- Pendiente: lo mismo que antes (Safari, teléfonos reales, sitio publicado) y revisar el audio en dispositivos reales.

---

## V2.2 minimalista (2026-12-06)

Mismo entorno que la V2.1 (Chromium con Playwright, servidor local con rangos HTTP). Nada probado aún en el sitio publicado.

- Interacción: **21 de 21** pruebas pasan (las mismas de la V2.1: correo, copiar, idioma, tema, menú desplegable, reels, galería, comparador de video, cotización rápida por WhatsApp y correo, cotización detallada, diagnóstico completo, reunión, preselección por URL y sin errores de consola).
- Anchos 320, 375, 390, 430, 768, 1024, 1440 y 1920 px en la portada y las tres páginas de proyecto: sin desplazamiento horizontal ni errores.
- Alto de la portada a 1440 px: ~9.900 px (V2.1: ~15.900 px).
- Lighthouse local, portada:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Inicio, móvil | 86 | 100 | 100 | 100 | 1,4 s | 3,9 s | 0 | 30 ms |
| Inicio, escritorio | 99 | 100 | 100 | 100 | 0,3 s | 0,8 s | 0 | 0 ms |

- Corregido en esta ronda: el nombre accesible del botón circular del showreel ahora incluye su texto visible (WCAG 2.5.3).
- Pendientes: los mismos de la V2.1 (Safari y Firefox, teléfonos reales, lectores de pantalla, sitio publicado).

---

## V2.1 (2026-12-06)

Entorno: Chromium (Playwright) en Linux, servidor local con soporte de rangos HTTP (como GitHub Pages). Lighthouse 12 con su simulación estándar de red y CPU. **Nada de esto se probó todavía sobre el sitio publicado.**

## 1. Pruebas ejecutadas

### Interacción (automatizadas, 21 de 21 pasan)
| Prueba | Resultado |
|---|---|
| Enlaces `mailto:` apuntan a impulse.studio.cl@gmail.com (5 enlaces) | ✅ |
| Botón «Copiar» deja el correo en el portapapeles | ✅ |
| Cambio a inglés: `lang`, título, encabezados, tarjetas re-renderizadas, preferencia guardada | ✅ |
| Vuelta a español | ✅ |
| Tema claro/oscuro y preferencia guardada | ✅ |
| Menú desplegable de proyectos (vista previa con 4 elementos) | ✅ |
| Reproductor de reels: abre, avanza capítulo con flecha, cierra con Esc | ✅ |
| Galería inmersiva abre | ✅ |
| Comparador de video: carga ambos clips; el deslizador mueve la división | ✅ |
| Cotización rápida → WhatsApp (número y texto correctos) | ✅ |
| Cotización rápida → correo (`mailto:` con asunto y cuerpo) | ✅ |
| Pestaña de cotización detallada | ✅ |
| Diagnóstico de marca completo (9 pasos) hasta el resultado con recomendación | ✅ |
| Diálogo de reunión | ✅ |
| Preselección por URL `?servicios=video,marca&proyecto=…#cotizar` | ✅ |
| Sin errores de consola en todo el recorrido | ✅ |

### Anchos de pantalla
320, 375, 390, 430, 768, 1024, 1440 y 1920 px, en la portada y en las tres páginas de proyecto (32 combinaciones):
- Sin desplazamiento horizontal ni errores de consola o de red en ninguna.
- Marco del video de portada: 280 a 360 px en escritorio (280×498 a 1024, 317×563 a 1440, 360×640 a 1920), siempre 9:16. En móvil es más pequeño (190 a 300 px) para no tapar el título.
- Corregido durante las pruebas: recorte del manifiesto a 320 px, tarjeta de contacto a 320 px y menú móvil (botón de idioma duplicado sobre el de cerrar; ahora se puede desplazar en pantallas bajas).

### Accesibilidad
- Teclado: el primer Tab muestra «Saltar al contenido»; luego logo, menús y botones de vista previa, todos con foco visible. Esc cierra menús, reels, galería y menú móvil.
- Movimiento reducido: el video de portada no se carga (queda el póster) y el título se muestra sin animación.
- Lighthouse, categoría accesibilidad: 100 en las páginas medidas (abajo). Corregido durante las pruebas: nombre accesible del botón de idioma (WCAG 2.5.3) y contraste de texto en miniaturas decorativas.

### Lighthouse (medido localmente)
| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Inicio, móvil | 84 | 100 | 100 | 100 | 1,4 s | 4,3 s | 0 | 40 ms |
| Inicio, escritorio | 98 | 100 | 100 | 100 | 0,3 s | 0,9 s | 0 | 0 ms |
| La Casa del Café, móvil | 90 | 100 | 100 | 100 | 1,2 s | 3,6 s | 0 | 0 ms |
| Café de Barrio, móvil | 92 | 100 | 100 | 100 | 1,2 s | 3,4 s | 0 | 0 ms |
| Impulse / Social, escritorio | 100 | 100 | 100 | 100 | 0,3 s | 0,7 s | 0 | 0 ms |

Nota: el LCP móvil de la portada (4,3 s simulado) se debe a que la entrada coreografiada espera a que carguen los scripts. Se puede bajar uniendo los scripts en un solo archivo o acortando la entrada, a costa de editabilidad o del efecto. Los valores reales en GitHub Pages pueden variar.

### Otros
- Abriendo `index.html` desde la carpeta (file://): el contenido y las páginas de proyecto funcionan; Chrome bloquea las fuentes locales en ese modo (se ven con la fuente del sistema). En el sitio publicado esto no ocurre.
- Referencias a archivos: ningún enlace del sitio apunta a un archivo inexistente.
- 404 bilingüe con enlace a la raíz correcta en *.github.io.

## 2. Pruebas pendientes (no ejecutadas)
- [ ] Todo lo anterior sobre el **sitio publicado** en GitHub Pages.
- [ ] Safari (iPhone y Mac) y Firefox: solo se probó Chromium. Revisar en especial reproducción automática del video, pantalla completa del reel y compartir.
- [ ] Dispositivos físicos (táctil real, gestos de deslizamiento y zoom de la galería).
- [ ] Lectores de pantalla (VoiceOver, NVDA, TalkBack).
- [ ] Envío real de un mensaje por WhatsApp y por correo desde un teléfono (las pruebas verifican el enlace generado, no el envío).
- [ ] Vista previa del enlace al compartir en WhatsApp, Instagram o LinkedIn (imágenes OG).
- [ ] Revisión del inglés por una persona fluida.
- [ ] Analítica con un ID real de GA4 (sin ID no se carga nada).
