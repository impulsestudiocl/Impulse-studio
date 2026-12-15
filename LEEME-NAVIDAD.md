# Impulse Studio · Holiday Edition 2026

Edición estacional del ZIP `Impulse-Studio-Colecciones.zip`. No se publicó ni se modificó un repositorio remoto.

## Campaña
- Fecha de activación: 1–31 de diciembre de 2026, ambas inclusive, según la zona America/Santiago. El diseño habitual regresa automáticamente al comenzar el 1 de enero. La fecha se calcula en el navegador; no sustituye una validación de elegibilidad por el equipo comercial.
- Portada con acentos navideños, acceso directo a las ofertas, nueva sección comercial con ilustración SVG original, seis paquetes y un reel individual, condiciones y accesos al cotizador.
- Español e inglés; compatible con modo claro y oscuro y diseños responsivos. Sin nieve invasiva, audio automático ni nuevas dependencias externas.
- Los CTA rellenan el mensaje y seleccionan el servicio del cotizador rápido; no realizan envíos automáticos.

## Precios revisados para emprendimientos (propuesta pendiente de aprobación)
- Web Essential: desde $49.990 CLP, hasta 3 secciones sobre plantilla.
- Web Business: desde $89.990 CLP, hasta 10 productos, sin pagos integrados.
- Pack 3 reels: desde $24.990 CLP, hasta 20 segundos cada uno.
- Reel individual: desde $9.990 CLP, hasta 20 segundos.
- Identidad Express: desde $34.990 CLP, un concepto de logotipo.
- Pack redes (4 piezas): desde $19.990 CLP.
- Web Essential + 3 reels: desde $69.990 CLP.

Una ronda de ajustes; material entregado por el cliente. Los precios son referenciales, no promociones aprobadas. Dominio, alojamiento, grabación, tiendas con pagos y funciones avanzadas no incluidos. Confirmar impuestos, viabilidad, alcance y permisos antes de publicar. No se alteraron las tarifas habituales ni se añadieron descuentos ficticios.

## Comparaciones permanentes
Se añadió una sección antes de las colecciones con las capturas existentes de Ramce’s y una comparación conceptual de Selvática. La versión genérica se representa con una maqueta ilustrativa claramente identificada y una imagen de producto del ZIP original, no una captura. Se enlazan las dos versiones navegables de Selvática. No se atribuyen resultados comerciales a los ejemplos. Confirma autorización para mostrar marcas de terceros antes de publicar. La sección permanece al finalizar diciembre.

## Prueba y edición
1. Extrae la carpeta Impulse-studio-main. Abre index.html o usa `python -m http.server 8000` en esa carpeta y visita http://localhost:8000.
2. Para previsualizar fuera del periodo, añade `?navidad=1#navidad`. El aviso de vista previa informa que no está vigente y los CTA de oferta están deshabilitados.
3. Para desactivar la campaña, cambia enabled a false en config/navidad.js. La vista previa manual permanece disponible.
4. Para cambiar el año o fechas, modifica start/end en config/navidad.js y actualiza las fechas, condiciones y el nombre de campaña en index.html, config/textos.js y assets/js/navidad.js.
5. Para modificar precios, actualiza el texto y los atributos data-xmas-price en index.html y la traducción en config/textos.js. Revisa las condiciones para cada oferta.
6. Verifica los derechos sobre los proyectos de referencia y las condiciones del alojamiento antes de publicar, tal como se indica en LEEME-COLECCIONES.md.

## Validación
En la edición anterior se comprobó la sintaxis de los archivos JS, la estructura y los recursos de la nueva sección. Chromium bloquea la navegación a direcciones locales en este entorno; se reconstruyó el documento en una página de prueba con CSS, imágenes y scripts locales incrustados, sin acceso a la red. Se verificaron las seis ofertas, la preselección del servicio de video y del combo, la conservación del texto personal, la traducción al inglés, el apagado en enero y ausencia de desbordamiento horizontal a 390 px. No se verificaron los envíos del backend, la reproducción real de los videos ni el rendimiento en producción.

### Validación de esta revisión
Se comprobó la sintaxis de todos los JS, los siete precios del HTML y sus traducciones, los atributos de oferta del cotizador, las imágenes locales y las claves de traducción nuevas. La navegación del navegador de pruebas fue bloqueada por la política del entorno (ERR_BLOCKED_BY_ADMINISTRATOR); queda pendiente la prueba visual y funcional integrada en un navegador normal. No se modificó ningún repositorio remoto.
