/* =====================================================================
   WEBPAY PLUS · lo que habla con la Edge Function «webpay» de Supabase
   El sitio nunca calcula ni manda montos: solo el número de la cotización.
   El pago ocurre en la página de Transbank.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE;
  var W = I.precios.pago.webpay, URL_FN = I.sitio.envioDirecto.url.replace(/enviar-solicitud$/, 'webpay');
  var consulta = null;

  I.webpay = {
    llamar: function (datos) {
      return fetch(URL_FN, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos),
        signal: AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) throw Object.assign(new Error(j.error || 'webpay'), { estado: r.status });
          return j;
        });
      });
    },
    /* ¿Se puede pagar en línea? Se pregunta una sola vez y lo decide el servidor.
       «mitad» confirma que la función publicada cobra la primera mitad: una versión anterior cobraría el
       total, así que con ella no se ofrece pagar. */
    disponible: function () {
      if (W.modo !== 'servidor') return Promise.resolve(false);
      if (!consulta) consulta = I.webpay.llamar({ action: 'availability' }).then(function (r) { return r.sales === true && r.mitad === true; }, function () { consulta = null; return false; });
      return consulta;
    },
    /* Cuotas: solo si están habilitadas en config/precios.js */
    cuotas: function (monto) {
      var c = W.cuotas, n = Math.floor(c.maximo);
      return c.activo && n > 1 ? I.t(c.sinInteres ? 'wpCuotasSi' : 'wpCuotas', { n: n, x: I.dinero(Math.ceil(monto / n)) }) : '';
    },
    /* Lleva a Webpay. Solo acepta la dirección oficial de Transbank. */
    abrir: function (orden) {
      var destino = new URL(orden.url), oficial = orden.live ? 'https://webpay3g.transbank.cl' : 'https://webpay3gint.transbank.cl';
      if (destino.origin !== oficial || !/^[a-zA-Z0-9_-]{32,128}$/.test(orden.token || '')) throw new Error('webpay');
      var f = document.createElement('form'), i = document.createElement('input');
      f.method = 'POST'; f.action = destino.href;
      i.type = 'hidden'; i.name = 'token_ws'; i.value = orden.token;
      f.appendChild(i); document.body.appendChild(f); f.submit();
    }
  };
})();
