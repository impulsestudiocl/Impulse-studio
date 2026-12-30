/* =====================================================================
   PÁGINA DE UNA COTIZACIÓN · /cotizacion/#<identificador>
   Usa el mismo encabezado y pie que condiciones y privacidad
   (plantilla-legal.html). Está vacía: assets/js/cotizacion.js pide la
   cotización al servidor y la dibuja. No se ofrece a los buscadores.
   ===================================================================== */
'use strict';

module.exports = function (I, { esc, DOM, plantilla }) {
  const S = I.sitio;
  const T = {
    TITULO: 'Tu cotización · ' + S.nombre, TITULO_EN: 'Your quote · ' + S.nombre,
    DESC: 'El detalle de tu cotización con Impulse Studio y el estado de tu pago.', URL: DOM + 'cotizacion/',
    OG: DOM + 'assets/img/og-impulse-studio-2.jpg', EMPRESA: S.empresa.razonSocial, ANIO: String(new Date().getFullYear()),
    OTRA: '../condiciones/', OTRA_T: '<span data-l="es">Condiciones</span><span data-l="en" lang="en">Terms</span>'
  };
  const cuerpo = `<main class="lg-wrap ct" id="contenido">
  <div id="ct" aria-busy="true">
    <p class="ct-espera"><span data-l="es">Buscando tu cotización…</span><span data-l="en" lang="en">Looking for your quote…</span></p>
    <noscript><p>Para ver tu cotización se necesita JavaScript. También puedes escribirnos a <a href="mailto:${esc(S.correo)}">${esc(S.correo)}</a>.</p></noscript>
  </div>
</main>`;
  const guiones = ['config/sitio.js', 'config/textos.js', 'config/precios.js', 'assets/js/nucleo.js', 'assets/js/analitica.js', 'assets/js/webpay.js', 'assets/js/cotizacion.js'];
  const cambiar = (s, a, b) => { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error('plantilla-legal.html cambió: ' + a); return s.replace(a, () => b); };
  let html = plantilla;
  html = cambiar(html, /<!-- Generado por[^\n]*/, '<!-- Generado por herramientas/generar.js · textos en assets/js/cotizacion.js -->');
  html = cambiar(html, '<meta name="robots" content="index, follow">\n<link rel="canonical" href="{{URL}}">', '<meta name="robots" content="noindex">');
  html = cambiar(html, '<script type="application/ld+json">{{LD}}</script>', '<link rel="stylesheet" href="../assets/css/cotizacion.css">');
  html = cambiar(html, /<main[\s\S]*<\/main>/, cuerpo);
  html = cambiar(html, '<button class="lg-btn" type="button" id="lgIdioma">', '<button class="lg-btn" type="button" data-lang-toggle>');
  /* El idioma lo maneja nucleo.js, igual que en la portada; aquí queda solo el botón de tema */
  html = cambiar(html, /<script>\n\(function\(d\)[\s\S]*?<\/script>/, `<script>
document.getElementById('lgTema').onclick=function(){var r=document.documentElement,t=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('impulse-theme',t)}catch(e){}};
</script>
` + guiones.map((g) => `<script src="../${g}" defer></script>`).join('\n'));
  html = html.replace(/{{([A-Z0-9_]+)}}/g, (m, k) => { if (!(k in T)) throw new Error('Falta ' + k); return k === 'OTRA_T' ? T[k] : esc(T[k]); });
  return { ruta: 'cotizacion', html };
};
