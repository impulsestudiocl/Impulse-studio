# Navidad 2026 (V3.4)

- **Fechas:** `config/navidad.js` → `enabled`, `start`, `end` (hora de Santiago). Fuera de esas fechas no se ve nada navideño.
- **Vista previa fuera de fecha:** agrega `?navidad=1` a la dirección.
- **Qué incluye:**
  - Árbol animado junto a la vitrina de la portada (en `index.html`, bloque `.vt-tree` con `data-navidad`).
  - Guirnaldas horizontales entre secciones, con luces de cuatro colores y brillo gradual. La cantidad de curvas y luces se adapta al ancho disponible (`assets/js/navidad.js`).
- **Estilos:** `assets/css/navidad.css`.
- **Apagar la campaña:** `enabled: false` en `config/navidad.js`.
