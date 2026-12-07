# Información pendiente (V2.1)

El sitio funciona sin estos datos, porque lo que falta queda oculto. Completarlos con **información real** lo hará más convincente.

## Para decidir
- [ ] **Nombre de la marca:** el logo dice «IMPULSE STUDIO» y en algunos mensajes aparece «Impulsa». El sitio usa **Impulse Studio**. Confirmar.
- [ ] **Forma de publicar** la corrección y esta versión (rama + pull request, directo a `main` o subida manual del ZIP).

## Datos de contacto y presencia (`config/sitio.js`)
- [ ] Enlaces reales de redes (Instagram, TikTok, YouTube, LinkedIn). Vacíos = ocultos.
- [ ] Enlace de agenda (Calendly, Cal.com o página de citas de Google). Sin él, las reuniones se coordinan por WhatsApp o correo.
- [ ] Dominio propio, si se contrata (después, ejecutar `node herramientas/generar.js`).
- [ ] ID de Google Analytics 4, si se quiere medir. Considerar también una política de privacidad revisada.

## Contenido real
- [ ] **Páginas que hemos impulsado**: por cada una, nombre, rubro, enlace, una captura (perfil vertical o portada del sitio), servicios realizados, período, una frase de qué se hizo y la confirmación de que el cliente autoriza mostrarla. Se cargan en `config/impulsadas.js`.
- [ ] **Proyectos reales** con autorización del cliente. Los tres actuales están marcados como conceptuales.
- [ ] Resultados medidos de esos proyectos (solo cifras verificables).
- [ ] **Equipo:** nombres, roles, fotos y enlaces (la sección está oculta hasta completarla).
- [ ] **Testimonios** reales con autorización (sección oculta mientras esté vacía).
- [ ] Más material audiovisual propio. Hoy todo sale de un único video de 810×1080; con grabaciones verticales nativas (1080×1920) la portada y los reels ganarían nitidez.
- [ ] Precios o rangos definitivos, si se quiere mostrarlos (hoy son orientativos).
- [ ] Revisión del inglés por una persona nativa o fluida.

## Técnico
- [ ] Generar las imágenes OG de nuevos proyectos (`herramientas/og.js`) o subir imágenes propias.
- [ ] Ejecutar Lighthouse y las pruebas de lector de pantalla sobre el sitio **publicado** (ver `INFORME-PRUEBAS.md`).
- [ ] **Correos automáticos (V2.4):** la función de Supabase ya está publicada, pero falta configurar el proveedor de correo (contraseña de aplicación de Gmail) antes de publicar el sitio. Ver `supabase/README-CORREOS.md`.
