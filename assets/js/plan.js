/* =====================================================================
   PLAN · montos y tarjetas de los planes
   La misma plantilla la usan herramientas/generar.js (el HTML que ya
   viene en la página) y el cotizador (al cambiar de idioma o de plan).
   ===================================================================== */
(function (I) {
  'use strict';
  var T = {
    es: { total: 'pago único', recomendado: 'Recomendado', elegido: 'Elegido', todo: 'Ver todo lo que incluye', elegir: 'Elegir {plan}', ver: 'Ver mi cotización', pagar: 'Pagar con Webpay' },
    en: { total: 'one-time payment', recomendado: 'Recommended', elegido: 'Selected', todo: 'See everything included', elegir: 'Choose {plan}', ver: 'See my quote', pagar: 'Pay with Webpay' }
  };
  function t(k) { return T[I.lang === 'en' ? 'en' : 'es'][k]; }
  function esc(s) { return I.util.esc(s); }
  function lista(items) { return items.map(function (v) { return '<li>' + esc(I.L(v)) + '</li>'; }).join(''); }

  I.dinero = function (n) { return I.lang === 'en' ? 'CLP ' + n.toLocaleString('en-US') : '$' + n.toLocaleString('es-CL'); };
  I.planCorto = function (p) { return I.L(p.nombre).replace('Impulse ', ''); };
  I.planMarca = function (elegido) { return t(elegido ? 'elegido' : 'recomendado'); };
  I.planBoton = function (p, elegido) { return elegido ? t('ver') : t('elegir').replace('{plan}', I.planCorto(p)); };
  I.planTarjeta = function (p) {
    return '<article class="pl-card tono-' + esc(p.tono) + (p.recomendado ? ' recomendado' : '') + '" data-plan="' + esc(p.id) + '">' +
      '<span class="pl-rec"' + (p.recomendado ? '' : ' hidden') + '>' + esc(I.planMarca(false)) + '</span>' +
      '<h3 class="pl-nombre display">' + esc(I.L(p.nombre)) + '</h3>' +
      '<p class="pl-para">' + esc(I.L(p.para)) + '</p>' +
      '<p class="pl-precio"><strong>' + esc(I.dinero(p.precio)) + '</strong> <span>' + esc(t('total')) + '</span></p>' +
      '<ul class="pl-lista guiones">' + lista(p.destacados) + '</ul>' +
      '<details class="pl-todo"><summary>' + esc(t('todo')) + '<span class="sr-only">: ' + esc(I.L(p.nombre)) + '</span></summary><ul class="guiones">' + lista(p.incluye) + '</ul></details>' +
      '<button class="btn pl-elegir" type="button" data-elegir="' + esc(p.id) + '">' + esc(I.planBoton(p, false)) + '</button>' +
      '<button class="btn-texto pl-pagar" type="button" data-pagar-plan="' + esc(p.id) + '" hidden>' + esc(t('pagar')) + '<span class="sr-only">: ' + esc(I.L(p.nombre)) + '</span></button>' +
    '</article>';
  };
})(window.IMPULSE = window.IMPULSE || {});
