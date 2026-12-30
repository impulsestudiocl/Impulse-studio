/* =====================================================================
   REELS · los videos que se ven en «Ideas en movimiento»
   - portada: assets/img/reels/<portada>.webp (540×960).
   - tiktok: número del video en TikTok (el final de su dirección). Se
     reproduce con el reproductor oficial, que se carga solo al abrirlo.
   - instagram: código del reel (lo que va después de /reel/).
   Para sumar uno, copia un bloque y ponlo primero. Con cinco basta.
   Después de editar: node herramientas/generar.js
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.reels = [
  { portada: 'pizzeria', tiktok: '7722951692437802247', instagram: 'DhV8dZXRfwz',
    titulo: { es: 'Tomás hace una pizza increíble y nadie lo encuentra', en: 'Tomás makes an amazing pizza and nobody can find him' } },
  { portada: 'percepcion', tiktok: '7722728260668247317', instagram: 'DhRxZBhMUQg',
    titulo: { es: 'Mismo producto, mismo precio, distinta percepción', en: 'Same product, same price, different perception' } },
  { portada: 'santiago', tiktok: '7723120135560498453', instagram: 'DhXHQLtRbpE',
    titulo: { es: 'Santiago de cabeza: una página que se mueve al bajar', en: 'Santiago upside down: a page that moves as you scroll' } },
  { portada: 'audifonos', tiktok: '7722922364593278229', instagram: 'DhVv0wUxB-y',
    titulo: { es: 'Las ideas no tienen límites', en: 'Ideas have no limits' } },
  { portada: 'dulce-tomas', tiktok: '7722729011410947349', instagram: 'DhS7TqhMyzh',
    titulo: { es: '¿Y si te va tan bien como a Tomás?', en: 'What if you did as well as Tomás?' } }
];
