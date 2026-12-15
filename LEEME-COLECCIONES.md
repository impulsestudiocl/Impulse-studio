# Impulse Studio — Colecciones web (borrador comercial)

Esta entrega modifica el proyecto original extraído de `Selvatica-redisenada.zip`. No se ha publicado ni cambiado ningún repositorio remoto.

## Cambios
- Portada enfocada en diseño web y acceso al catálogo; se conserva showreel, logo, comparador, servicios y formularios existentes.
- Cinco referencias comerciales filtrables; tres usan capturas del proyecto original y enlaces ya presentes en su configuración. Café Mun y La Madriguera muestran composiciones realizadas con sus recursos adjuntos, no capturas ni demos navegables.
- Cuatro planes de lanzamiento referenciales en CLP, más consulta de mantenimiento. Los precios son propuestas, no tarifas aprobadas.
- Las llamadas a cotizar rellenan el campo de mensaje de la cotización rápida y seleccionan el servicio web; no envían nada automáticamente.
- Traducción de las nuevas secciones y metadatos; dominio canónico sincronizado con CNAME.
- CSS separado para colecciones y JS separado para la interacción.

## Abrir
Extrae el ZIP y abre `index.html` dentro de `Impulse-studio-main`. Para probar con servidor local: ejecuta `python -m http.server 8000` en esa carpeta y abre `http://localhost:8000`. Para integrar en Git, copia el contenido a una rama de revisión.

## Antes de publicar
1. Confirma autorización de las marcas y derechos de los recursos, especialmente de las propuestas de muestra. El archivo original ya contiene una lista con su propio campo `autorizado`; no se verificaron esas autorizaciones de forma independiente.
2. Confirma precios, impuestos, alcance y canales de contacto. Los precios se editan en `index.html` y las traducciones correspondientes en `config/textos.js`.
3. Si dispones de enlaces a las demos de Café Mun y La Madriguera, sustituye sus composiciones/enlaces de referencia; no se inventaron URLs.
4. Prueba el formulario real, el comparador, los videos y los cambios de idioma/tema en tu navegador, incluidos teléfonos. No se hicieron envíos ni pruebas de backend en esta sesión.
5. Revisa las condiciones del alojamiento para uso comercial.

## Validación de esta entrega
Se comprobó la sintaxis de JavaScript, estructura HTML, rutas locales, traducciones nuevas y comportamiento de filtro/precarga mediante pruebas aisladas. Chromium del entorno bloqueó las navegaciones locales, así que no se realizó una prueba visual end-to-end ni Lighthouse.
