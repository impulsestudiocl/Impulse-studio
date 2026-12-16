# Navidad 2026 (V3.1)

- **Fechas:** `config/navidad.js` → `enabled`, `start`, `end` (hora de Santiago). Fuera de esas fechas no se ve nada navideño.
- **Vista previa fuera de fecha:** agrega `?navidad=1` a la dirección.
- **Qué incluye:**
  - Árbol animado junto a la vitrina de la portada (en `index.html`, bloque `.vt-tree` con `data-navidad`).
  - Guirnalda de luces en el fondo de la página: cuelga bajo el encabezado, baja por los costados y cruza entre secciones; se dibuja al bajar y termina al llegar a «¿Tienes un proyecto diferente?» (`assets/js/navidad.js`).
- **Estilos:** `assets/css/navidad.css`.
- **Apagar la campaña:** `enabled: false` en `config/navidad.js`.
