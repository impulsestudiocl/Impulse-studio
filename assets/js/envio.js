/* =====================================================================
   ENVÍO DIRECTO · solicitud → Supabase (Edge Function) → correos reales
   - Se activa en config/sitio.js → envioDirecto (activo + url).
   - La función guarda la solicitud y envía: aviso al equipo y
     confirmación a la persona. No hay claves en este archivo: la URL
     de la función es pública y la función se protege sola (origen
     permitido, límites por hora, campo trampa y validación).
   - Si está desactivado, el sitio funciona igual que antes (WhatsApp,
     correo o copiar solicitud).
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var cfg = (I.sitio || {}).envioDirecto || {};
  var esc = I.util.esc, t = I.t;
  var CORREO_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,24}$/i;

  var activo = !!(cfg.activo && /^https:\/\//.test(cfg.url || ''));
  I.envio = { activo: activo };
  if (!activo) return;

  /* Bloque reutilizable: correo + WhatsApp + autorización + campo trampa. p = prefijo de ids */
  I.envio.bloqueHTML = function (p, correo, tel, intro) {
    return '<div class="direct-box" data-direct-box>' +
      (intro ? '<p class="direct-intro">' + esc(intro) + '</p>' : '') +
      '<div class="field"><label for="' + p + '-email">' + esc(t('dEmail')) + ' <small>' + esc(t('dEmailHint')) + '</small></label>' +
        '<input id="' + p + '-email" name="d_email" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t('dEmailPh')) + '" value="' + esc(correo || '') + '" aria-describedby="' + p + '-email-err">' +
        '<p class="field-error" id="' + p + '-email-err" hidden>' + esc(t('emailErr')) + '</p></div>' +
      '<div class="field"><label for="' + p + '-tel">' + esc(t('dTel')) + '</label>' +
        '<input id="' + p + '-tel" name="d_tel" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" required placeholder="' + esc(t('dTelPh')) + '" value="' + esc(tel || '') + '" aria-describedby="' + p + '-tel-err">' +
        '<p class="field-error" id="' + p + '-tel-err" hidden>' + esc(t('dTelErr')) + '</p></div>' +
      '<label class="direct-check"><input type="checkbox" id="' + p + '-ok" name="d_ok" aria-describedby="' + p + '-ok-err"> <span>' + esc(t('dConsent')) +
        ' <button class="link-btn" type="button" data-open-privacy>' + esc(t('dConsentLink')) + '</button></span></label>' +
      '<p class="field-error" id="' + p + '-ok-err" hidden>' + esc(t('dConsentErr')) + '</p>' +
      '<div class="hp-field" aria-hidden="true"><label for="' + p + '-web">Web</label><input id="' + p + '-web" name="sitio_web" tabindex="-1" autocomplete="off"></div>' +
    '</div>';
  };

  I.envio.telefono = function (v) { var n = v.replace(/\D/g, '').length; return /^\+?[\d\s().-]+$/.test(v.trim()) && n >= 8 && n <= 15; };

  /* Lee y valida el bloque. Devuelve { correo, telefono, sitio_web } o null (y enfoca el error). */
  I.envio.leer = function (p) {
    var mail = document.getElementById(p + '-email'), ok = document.getElementById(p + '-ok'), tel = document.getElementById(p + '-tel');
    var web = document.getElementById(p + '-web');
    var vMail = CORREO_RE.test(mail.value.trim()), vTel = I.envio.telefono(tel.value), vOk = ok.checked;
    mail.setAttribute('aria-invalid', String(!vMail)); document.getElementById(p + '-email-err').hidden = vMail;
    tel.setAttribute('aria-invalid', String(!vTel)); document.getElementById(p + '-tel-err').hidden = vTel;
    ok.setAttribute('aria-invalid', String(!vOk)); document.getElementById(p + '-ok-err').hidden = vOk;
    if (!vMail) { mail.focus(); return null; }
    if (!vTel) { tel.focus(); return null; }
    if (!vOk) { ok.focus(); return null; }
    var trampa = web ? web.value : '';
    if (web) web.value = ''; /* si la llenó el navegador y no un robot, el segundo intento pasa */
    return { correo: mail.value.trim(), telefono: tel.value.trim(), sitio_web: trampa };
  };

  /* Envía. Resuelve con { ok, confirmacion, repetida, cotizacion, error } — nunca rechaza.
     Solo hay éxito si el servidor lo confirma: una respuesta sin el dato «confirmacion» no cuenta.
     Si repite la misma solicitud, el servidor devuelve la cotización que ya tenía. */
  I.envio.enviar = function (datos) {
    var body = Object.assign({ idioma: I.lang, pagina: location.pathname, consentimiento: true, tiempo: Math.round(performance.now()) }, datos);
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 25000) : null;
    return fetch(cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var ok = r.ok && j.ok === true && typeof j.confirmacion === 'boolean';
        return { ok: ok, confirmacion: j.confirmacion === true, repetida: j.repetida === true, cotizacion: (ok && j.cotizacion) || null, error: j.error || (ok ? '' : 'http_' + r.status) };
      });
    }).catch(function () { return { ok: false, error: 'red' }; })
      .then(function (res) { if (timer) clearTimeout(timer); return res; });
  };

  /* Texto para la persona según el resultado */
  I.envio.mensaje = function (res, correo) {
    if (res.repetida) return t('dDup');
    if (res.ok) return res.confirmacion ? t('dOk', { mail: correo }) : t('dOkNoCopy');
    if (res.error === 'limite') return t('dErrLimit');
    if (res.error === 'validacion') return t('dErrData');
    return t('dErrGeneric', { wa: ((I.sitio || {}).whatsapp || {}).visible || '' });
  };

  /* Estado «enviando» de un botón */
  I.envio.ocupado = function (btn, on) {
    if (!btn) return;
    if (on) { btn.setAttribute('data-label', btn.innerHTML); btn.innerHTML = esc(t('dSending')); btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    else { btn.innerHTML = btn.getAttribute('data-label') || btn.innerHTML; btn.disabled = false; btn.removeAttribute('aria-busy'); }
  };

})();
