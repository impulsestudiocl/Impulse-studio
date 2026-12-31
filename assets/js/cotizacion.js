/* =====================================================================
   PÁGINA DE UNA COTIZACIÓN · /cotizacion/
     #<identificador>        la cotización, su pago y el comprobante
     #webpay=<sesión>        el resultado de un pago sin cotización
     ?webpay=test#<id>       lo mismo, con pagos en el simulador de Transbank
     ?webpay=validar         compra real de $50 que pide Transbank (equipo)
   Todo llega del servidor (supabase/functions/webpay): aquí no se calcula nada.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE, $ = I.util.$, esc = I.util.esc, money = I.dinero;
  var caja = $('#ct');
  if (!caja) return;
  var query = new URLSearchParams(location.search).get('webpay'), prueba = query === 'test';
  var estado = { tipo: 'espera' }, revisiones = 0;

  /* Los textos de esta página están aquí para no cargarlos en la portada */
  var T = {
    es: {
      espera: 'Buscando tu cotización…',
      titulo: 'Cotización', tituloPagina: 'Cotización {folio} · Impulse Studio', fecha: 'Preparada por Impulse Studio el {x}.',
      detalle: 'Lo que pediste', incluye: 'Ver qué incluye cada plan y servicio',
      total: 'Total', estimado: 'Total estimado', subtotal: 'Subtotal', desde: 'desde {x}', porCotizar: 'por cotizar',
      mes: 'Mantención {x}: {precio} al mes, aparte del total.',
      notaDesde: 'Los valores «desde» son estimados. Antes de empezar te damos el precio final por escrito.',
      notaFalta: 'Lo que está por cotizar no viene sumado: te damos su precio antes de empezar.',
      pagarTitulo: 'Comienza con {x}', pagarTexto: 'Pagas la primera mitad con Webpay, en la página de Transbank. La otra mitad la pagas por transferencia cuando apruebas el resultado.',
      mitades: '{a} para comenzar y {b} por transferencia cuando apruebas el resultado.', gratis: 'Gratis', pagadoMitad: 'El plazo de tu plan empieza a correr cuando tengamos también todo tu material.',
      pagar: 'Pagar {x} con Webpay', abriendo: 'Abriendo Webpay…',
      legal: 'Al pagar aceptas nuestras {a}. Tienes 10 días para {b}, mientras no hayamos empezado el trabajo.', legalA: 'condiciones', legalB: 'arrepentirte',
      prueba: 'Modo de prueba. Usa las tarjetas de prueba de Transbank: no se hace ningún cobro.',
      noAbrio: 'No pudimos abrir Webpay y no se hizo ningún cobro. Vuelve a intentarlo o escríbenos por WhatsApp.',
      limite: 'Hubo varios intentos seguidos. Espera un rato o escríbenos por WhatsApp.',
      rechazado: 'Webpay rechazó el pago y no se hizo ningún cobro. Revisa los datos, prueba con otra tarjeta o escríbenos.',
      anulado: 'El pago no se completó y no se hizo ningún cobro. Puedes volver a intentarlo cuando quieras.',
      pagado: 'Pago recibido', pagadoTexto: 'Te escribiremos para dejar por escrito la fecha de entrega y pedirte tus textos, fotos y accesos. Guarda este comprobante.',
      pagadoSolo: 'Guarda este comprobante.', imprimir: 'Imprimir el comprobante',
      proceso: 'Estamos confirmando tu pago', procesoTexto: 'Suele tardar unos segundos. No vuelvas a pagar: si el cobro se hizo, aparecerá aquí. Si en unos minutos sigue igual, escríbenos con la orden {orden}.', revisar: 'Revisar de nuevo',
      sigue: 'Qué sigue', pasos: ['Te respondemos por correo o WhatsApp y resolvemos tus dudas.', 'Dejamos por escrito qué incluye, el precio final y la fecha de entrega.', 'Pagas la primera mitad y comenzamos.'],
      wa: 'Escribir por WhatsApp', waMsg: 'Tengo una pregunta sobre mi cotización {folio}.',
      nada: 'No encontramos esta cotización', nadaTexto: 'Revisa que el enlace esté completo: es el que te enviamos por correo. Si sigue sin aparecer, escríbenos y la buscamos por su número.',
      nadaPrueba: 'Para probar un pago, pide una cotización en la portada, abre su enlace y agrega ?webpay=test antes del signo #.',
      error: 'No pudimos cargar tu cotización', errorTexto: 'Puede ser tu conexión. No se perdió nada: vuelve a intentarlo en un momento.', reintentar: 'Volver a intentar', inicio: 'Ir al inicio',
      orden: 'Tu pago', sinOrden: 'No pudimos identificar el pago', sinOrdenTexto: 'Abre el enlace de tu cotización, que te enviamos por correo, para ver si el pago quedó registrado. No pagues de nuevo sin revisarlo.',
      filas: { comercio: 'Comercio', monto: 'Monto pagado', saldo: 'Queda por pagar al aprobar, por transferencia', tipo: 'Tipo de pago', cuotas: 'Cuotas', tarjeta: 'Tarjeta', fecha: 'Fecha', autorizacion: 'Código de autorización', orden: 'Orden de compra' },
      termina: 'terminada en {x}',
      tipos: { VD: 'Débito', VP: 'Prepago', VN: 'Crédito, sin cuotas', VC: 'Crédito, en cuotas', SI: 'Crédito, cuotas sin interés', S2: 'Crédito, cuotas sin interés', NC: 'Crédito, cuotas sin interés' }
    },
    en: {
      espera: 'Looking for your quote…',
      titulo: 'Quote', tituloPagina: 'Quote {folio} · Impulse Studio', fecha: 'Prepared by Impulse Studio on {x}.',
      detalle: 'What you asked for', incluye: 'See what each plan and service includes',
      total: 'Total', estimado: 'Estimated total', subtotal: 'Subtotal', desde: 'from {x}', porCotizar: 'to be quoted',
      mes: '{x} maintenance: {precio} a month, separate from the total.',
      notaDesde: '“From” prices are estimates. We give you the final price in writing before starting.',
      notaFalta: 'What is still to be quoted is not in this sum: we give you its price before starting.',
      pagarTitulo: 'Start with {x}', pagarTexto: 'You pay the first half with Webpay, on Transbank’s own page. You pay the other half by bank transfer when you approve the result.',
      mitades: '{a} to start and {b} by bank transfer when you approve the result.', gratis: 'Free', pagadoMitad: 'Your plan’s delivery time starts running once we also have all your material.',
      pagar: 'Pay {x} with Webpay', abriendo: 'Opening Webpay…',
      legal: 'By paying you accept our {a}. You have 10 days to {b}, as long as we have not started the work.', legalA: 'terms', legalB: 'change your mind',
      prueba: 'Test mode. Use Transbank’s test cards: no charge is made.',
      noAbrio: 'We couldn’t open Webpay and you were not charged. Try again or write to us on WhatsApp.',
      limite: 'There were several attempts in a row. Wait a while or write to us on WhatsApp.',
      rechazado: 'Webpay declined the payment and you were not charged. Check the details, try another card or write to us.',
      anulado: 'The payment was not completed and you were not charged. You can try again whenever you like.',
      pagado: 'Payment received', pagadoTexto: 'We will write to you to agree on the delivery date in writing and ask for your texts, photos and access details. Keep this receipt.',
      pagadoSolo: 'Keep this receipt.', imprimir: 'Print the receipt',
      proceso: 'We are confirming your payment', procesoTexto: 'It usually takes a few seconds. Don’t pay again: if you were charged, it will show here. If nothing changes in a few minutes, write to us with order {orden}.', revisar: 'Check again',
      sigue: 'What happens next', pasos: ['We reply by email or WhatsApp and answer your questions.', 'We put in writing what is included, the final price and the delivery date.', 'You pay the first half and we start.'],
      wa: 'Write on WhatsApp', waMsg: 'I have a question about my quote {folio}.',
      nada: 'We couldn’t find this quote', nadaTexto: 'Check that the link is complete: it is the one we emailed you. If it still doesn’t show, write to us and we will look it up by its number.',
      nadaPrueba: 'To test a payment, request a quote on the home page, open its link and add ?webpay=test before the # sign.',
      error: 'We couldn’t load your quote', errorTexto: 'It may be your connection. Nothing was lost: try again in a moment.', reintentar: 'Try again', inicio: 'Go to the home page',
      orden: 'Your payment', sinOrden: 'We couldn’t identify the payment', sinOrdenTexto: 'Open the link to your quote, which we emailed you, to see whether the payment was recorded. Don’t pay again without checking.',
      filas: { comercio: 'Merchant', monto: 'Amount paid', saldo: 'Due when you approve the result, by bank transfer', tipo: 'Payment type', cuotas: 'Instalments', tarjeta: 'Card', fecha: 'Date', autorizacion: 'Authorization code', orden: 'Order number' },
      termina: 'ending in {x}',
      tipos: { VD: 'Debit', VP: 'Prepaid', VN: 'Credit, no instalments', VC: 'Credit, in instalments', SI: 'Credit, interest-free instalments', S2: 'Credit, interest-free instalments', NC: 'Credit, interest-free instalments' }
    }
  };
  function t(k, vars) {
    var s = T[I.lang][k];
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function dia(f, hora) { return new Date(f).toLocaleString(I.lang === 'en' ? 'en-US' : 'es-CL', hora ? { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Santiago' } : { dateStyle: 'long', timeZone: 'America/Santiago' }); }
  function titular(texto, folio) { return '<h1 class="display ct-titulo">' + esc(texto) + (folio ? ' <span>' + esc(folio) + '</span>' : '') + '<span class="punto">.</span></h1>'; }
  function whatsapp(clase, folio) {
    var texto = I.L(I.sitio.whatsapp.saludo) + (folio ? ' ' + t('waMsg', { folio: folio }) : '');
    return '<a class="' + clase + '" href="' + esc(I.waUrl(texto)) + '" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-label="cotizacion">' + esc(t('wa')) + '</a>';
  }

  /* ---------- el detalle ---------- */
  function detalle(c) {
    var extras = I.precios.extras, notas = [], logo = I.precios.logoGratis;
    if (c.mensual) notas.push(t('mes', { x: I.L(c.mensual), precio: money(c.mensual.precio) }));
    if (c.pendiente) notas.push(t('notaFalta'));
    if (c.desde) notas.push(t('notaDesde'));
    if (logo && c.lineas.some(function (l) { return l.id === logo.extra && l.monto === 0; })) notas.push(I.L(logo.nota));
    c.lineas.forEach(function (l) { var x = extras.filter(function (e) { return e.id === l.id; })[0]; if (x && x.costoExterno) notas.push(I.L(x.costoExterno)); });
    return '<section class="ct-detalle" aria-labelledby="ctDetalle"><h2 class="h3" id="ctDetalle">' + esc(t('detalle')) + '</h2>' +
      '<ul class="lineas">' + c.lineas.map(function (l) {
        var v = l.monto == null ? t('porCotizar') : l.monto === 0 ? t('gratis') : l.desde ? t('desde', { x: money(l.monto) }) : money(l.monto);
        return '<li><span>' + esc(I.L(l)) + '</span><span>' + esc(v) + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="total"><span>' + esc(t(c.desde ? 'estimado' : c.total && c.pendiente ? 'subtotal' : 'total')) + '</span><strong>' + esc(!c.total ? t('porCotizar') : c.desde ? t('desde', { x: money(c.total) }) : money(c.total)) + '</strong></p>' +
      (c.anticipo ? '<p class="cot-nota">' + esc(t('mitades', { a: money(c.anticipo), b: money(c.saldo) })) + '</p>' : '') +
      notas.map(function (n) { return '<p class="cot-nota">' + esc(n) + '</p>'; }).join('') +
      '<p><a class="btn-texto" href="../condiciones/#planes">' + esc(t('incluye')) + '</a></p></section>';
  }

  /* ---------- el pago ---------- */
  function comprobante(p, folio) {
    var f = T[I.lang].filas, tipo = T[I.lang].tipos[p.tipo];
    var filas = [
      [f.comercio, I.sitio.empresa.razonSocial], [f.monto, money(p.monto)], [f.saldo, p.saldo ? money(p.saldo) : ''],
      [f.tipo, tipo], [f.cuotas, p.cuotas > 1 ? p.cuotas : ''], [f.tarjeta, p.tarjeta ? t('termina', { x: p.tarjeta }) : ''],
      [f.fecha, p.fecha ? dia(p.fecha, true) : ''], [f.autorizacion, p.autorizacion], [f.orden, p.orden]
    ].filter(function (v) { return v[1]; });
    return '<h2 class="h3">' + esc(t('pagado')) + '</h2><p>' + esc(t(folio ? 'pagadoTexto' : 'pagadoSolo')) + (p.saldo ? ' ' + esc(t('pagadoMitad')) : '') + '</p>' +
      '<dl class="ct-recibo">' + filas.map(function (v) { return '<div><dt>' + esc(v[0]) + '</dt><dd>' + esc(v[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="envio"><button class="btn" type="button" data-imprimir>' + esc(t('imprimir')) + '</button>' + whatsapp('btn-texto', folio) + '</div>';
  }
  function enProceso(p, folio) {
    return '<h2 class="h3">' + esc(t('proceso')) + '</h2><p>' + esc(t('procesoTexto', { orden: p.orden })) + '</p>' +
      '<div class="envio"><button class="btn" type="button" data-revisar>' + esc(t('revisar')) + '</button>' + whatsapp('btn-texto', folio) + '</div>';
  }
  function noCobrado(p) { return p.estado === 'failed' ? t('rechazado') : t('anulado'); }
  function panel(c) {
    var p = c.pago, aviso = p && (p.estado === 'failed' || p.estado === 'cancelled') ? '<p class="ct-aviso">' + esc(noCobrado(p)) + '</p>' : '';
    if (p && p.estado === 'paid') return comprobante(p, c.folio);
    if (p && p.estado === 'processing') return enProceso(p, c.folio);
    /* Sin «anticipo», la función publicada es anterior y cobraría el total: no se ofrece pagar */
    if (c.pagar && c.anticipo) {
      var x = money(c.anticipo), cuotas = I.webpay.cuotas(c.anticipo);
      return aviso + '<h2 class="h3">' + esc(t('pagarTitulo', { x: x })) + '</h2><p>' + esc(t('pagarTexto')) + (cuotas ? ' ' + esc(cuotas) : '') + '</p>' +
        '<button class="btn" type="button" data-pagar>' + esc(t('pagar', { x: x })) + '</button><p class="estado" id="ctEstado" role="status"></p>' +
        '<p class="cot-nota">' + esc(t('legal')).replace('{a}', '<a class="enlace" href="../condiciones/">' + esc(t('legalA')) + '</a>').replace('{b}', '<a class="enlace" href="../condiciones/#retracto">' + esc(t('legalB')) + '</a>') + '</p>' + whatsapp('btn-texto', c.folio);
    }
    return aviso + '<h2 class="h3">' + esc(t('sigue')) + '</h2><ol class="ct-pasos">' + T[I.lang].pasos.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ol>' + whatsapp('btn', c.folio);
  }

  /* ---------- pantallas ---------- */
  var pantallas = {
    espera: function () { return '<p class="lead ct-espera" role="status">' + esc(t('espera')) + '</p>'; },
    nada: function () {
      return titular(t('nada')) + '<p class="lead">' + esc(t(prueba ? 'nadaPrueba' : 'nadaTexto')) + '</p><div class="envio">' + whatsapp('btn') + '<a class="btn-texto" href="../">' + esc(t('inicio')) + '</a></div>';
    },
    error: function () {
      return titular(t('error')) + '<p class="lead">' + esc(t('errorTexto')) + '</p><div class="envio"><button class="btn" type="button" data-revisar>' + esc(t('reintentar')) + '</button>' + whatsapp('btn-texto') + '</div>';
    },
    sinOrden: function () {
      return titular(t('sinOrden')) + '<p class="lead">' + esc(t('sinOrdenTexto')) + '</p><div class="envio">' + whatsapp('btn') + '<a class="btn-texto" href="../">' + esc(t('inicio')) + '</a></div>';
    },
    cotizacion: function (c) {
      return titular(t('titulo'), c.folio) + '<p class="lead">' + esc(t('fecha', { x: dia(c.fecha) })) + '</p>' +
        '<div class="ct-grid' + (c.pago ? ' con-pago' : '') + '">' + detalle(c) + '<section class="ct-panel">' + (prueba && !c.live ? '<p class="ct-aviso">' + esc(t('prueba')) + '</p>' : '') + panel(c) + '</section></div>';
    },
    orden: function (p) {
      return titular(p.validacion ? 'Compra de prueba de $50' : t('orden')) + '<div class="ct-panel ct-solo">' +
        (p.live ? '' : '<p class="ct-aviso">' + esc(t('prueba')) + '</p>') +
        (p.estado === 'paid' ? comprobante(p) : p.estado === 'processing' ? enProceso(p) : '<p>' + esc(p.estado === 'pending' ? t('sinOrdenTexto') : noCobrado(p)) + '</p>' + whatsapp('btn')) + '</div>';
    },
    /* Solo la usa el equipo: por eso va únicamente en español */
    validar: function (abierta) {
      return titular('Compra de prueba de $50') + '<p class="lead">Transbank pide una compra real antes de abrir las ventas. Se hace una sola vez y es un cobro verdadero.</p>' +
        (abierta ? '<form class="ct-validar" id="ctValidar" novalidate><div class="field"><label for="ctCodigo">Código temporal del equipo</label><input id="ctCodigo" type="password" autocomplete="off" spellcheck="false" aria-describedby="ctEstado"></div><button class="btn" type="submit">Pagar $50 con Webpay</button><p class="estado" id="ctEstado" role="status"></p></form>' :
          '<p class="ct-aviso">Ahora no está habilitada. En Supabase, WEBPAY_MODE debe decir «validacion» y WEBPAY_VALIDATION_PASS tener el código temporal. La guía está en WEBPAY.md.</p>');
    }
  };
  function pintar() {
    caja.innerHTML = pantallas[estado.tipo](estado.datos);
    caja.setAttribute('aria-busy', String(estado.tipo === 'espera'));
    if (estado.tipo === 'cotizacion') document.title = t('tituloPagina', { folio: estado.datos.folio });
  }
  function mostrar(tipo, datos) { estado = { tipo: tipo, datos: datos }; pintar(); }

  /* ---------- pedir los datos ---------- */
  function cargar(callado) {
    var clave = location.hash.slice(1), sesion = /^webpay=(.*)$/.exec(clave), UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
    if (query === 'validar' && !clave) {
      I.webpay.llamar({ action: 'availability' }).then(function (r) { mostrar('validar', r.validation === true); }, function () { mostrar('error'); });
      return;
    }
    if (!UUID.test(sesion ? sesion[1] : clave)) { mostrar(sesion ? 'sinOrden' : 'nada'); return; }
    if (!callado) mostrar('espera');
    I.webpay.llamar({ action: sesion ? 'status' : 'cotizacion', id: sesion ? sesion[1] : clave }).then(function (r) {
      /* Los pagos del simulador solo se muestran en el modo de prueba */
      if (!sesion && !r.live && !prueba) { r.pago = null; r.pagar = false; }
      mostrar(sesion ? 'orden' : 'cotizacion', r);
      if ((sesion ? r : r.pago || {}).estado === 'processing' && revisiones++ < 3) setTimeout(function () { cargar(true); }, 4000);
    }, function (e) { mostrar(e.estado === 404 ? 'nada' : 'error'); });
  }

  /* ---------- pagar ---------- */
  function irAWebpay(boton, pedido, errores) {
    var texto = boton.textContent, aviso = $('#ctEstado');
    boton.disabled = true; boton.setAttribute('aria-busy', 'true'); boton.textContent = t('abriendo'); aviso.textContent = '';
    I.webpay.llamar(pedido).then(I.webpay.abrir).catch(function (e) {
      if (e.estado === 409 && !errores) { cargar(); return; } /* ya se pagó en otra pestaña */
      boton.disabled = false; boton.removeAttribute('aria-busy'); boton.textContent = texto;
      aviso.className = 'estado mal'; aviso.textContent = (errores && errores[e.estado]) || t(e.estado === 429 ? 'limite' : 'noAbrio');
    });
  }
  caja.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-revisar')) { revisiones = 0; cargar(); }
    if (b.hasAttribute('data-imprimir')) window.print();
    if (b.hasAttribute('data-pagar')) { irAWebpay(b, { action: 'pagar', id: location.hash.slice(1) }); I.track('pago_iniciado', { plan: I.L(estado.datos.lineas[0]) }); }
  });
  caja.addEventListener('submit', function (e) {
    e.preventDefault();
    var c = $('#ctCodigo');
    if (!c.value.trim()) { c.focus(); return; }
    irAWebpay($('.btn', e.target), { action: 'validate50', pass: c.value.trim(), confirm: 50 }, {
      403: 'Ese código no es correcto.',
      409: 'Ese código ya se usó, o la prueba ya está aprobada. Revisa los pagos en Supabase antes de crear otro código.'
    });
  });

  addEventListener('hashchange', function () { revisiones = 0; cargar(); });
  /* Al volver atrás desde Webpay, el navegador puede mostrar la página tal como quedó */
  addEventListener('pageshow', function (e) { if (e.persisted) cargar(true); });
  I.onLang(pintar);
  cargar();
})();
