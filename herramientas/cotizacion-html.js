/* =====================================================================
   PÁGINA DE UNA COTIZACIÓN · /cotizacion/#<identificador>
   Está vacía: assets/js/cotizacion.js pide la cotización al servidor y la
   dibuja. No se ofrece a los buscadores. Lo usa generar.js.
   ===================================================================== */
'use strict';

module.exports = function (I, esc, partes) {
  const base = '../', S = I.sitio;
  const cuerpo = `
  <div class="wrap ct" id="ct" aria-busy="true">
    <p class="lead ct-espera" data-en="Looking for your quote…">Buscando tu cotización…</p>
    <noscript><p>Para ver tu cotización se necesita JavaScript. También puedes escribirnos a <a class="enlace" href="mailto:${esc(S.correo)}">${esc(S.correo)}</a>.</p></noscript>
  </div>
`;
  return {
    ruta: 'cotizacion',
    html: partes.documento({
      base, cuerpo, pagina: 'cotizacion', noindex: true, url: S.dominio + 'cotizacion/',
      antes: ['config/precios.js'], scripts: ['assets/js/webpay.js', 'assets/js/cotizacion.js'],
      titulo: 'Tu cotización · Impulse Studio', tituloEn: 'Your quote · Impulse Studio',
      descripcion: 'El detalle de tu cotización con Impulse Studio y el estado de tu pago.', descripcionEn: 'The details of your quote with Impulse Studio and the status of your payment.'
    })
  };
};
