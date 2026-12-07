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

  /* Bloque reutilizable: correo + autorización + campo trampa. p = prefijo de ids */
  I.envio.bloqueHTML = function (p, correo, intro) {
    return '<div class="direct-box" data-direct-box>' +
      (intro ? '<p class="direct-intro">' + esc(intro) + '</p>' : '') +
      '<div class="field"><label for="' + p + '-email">' + esc(t('dEmail')) + ' <small>' + esc(t('dEmailHint')) + '</small></label>' +
        '<input id="' + p + '-email" name="d_email" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t('dEmailPh')) + '" value="' + esc(correo || '') + '" aria-describedby="' + p + '-email-err">' +
        '<p class="field-error" id="' + p + '-email-err" hidden>' + esc(t('emailErr')) + '</p></div>' +
      '<label class="direct-check"><input type="checkbox" id="' + p + '-ok" name="d_ok" aria-describedby="' + p + '-ok-err"> <span>' + esc(t('dConsent')) +
        ' <button class="link-btn" type="button" data-open-privacy>' + esc(t('dConsentLink')) + '</button></span></label>' +
      '<p class="field-error" id="' + p + '-ok-err" hidden>' + esc(t('dConsentErr')) + '</p>' +
      '<div class="hp-field" aria-hidden="true"><label for="' + p + '-web">Web</label><input id="' + p + '-web" name="sitio_web" tabindex="-1" autocomplete="off"></div>' +
    '</div>';
  };

  /* Lee y valida el bloque. Devuelve { correo, sitio_web } o null (y enfoca el error). */
  I.envio.leer = function (p) {
    var mail = document.getElementById(p + '-email'), ok = document.getElementById(p + '-ok');
    var web = document.getElementById(p + '-web');
    var vMail = CORREO_RE.test(mail.value.trim()), vOk = ok.checked;
    mail.setAttribute('aria-invalid', String(!vMail)); document.getElementById(p + '-email-err').hidden = vMail;
    ok.setAttribute('aria-invalid', String(!vOk)); document.getElementById(p + '-ok-err').hidden = vOk;
    if (!vMail) { mail.focus(); return null; }
    if (!vOk) { ok.focus(); return null; }
    return { correo: mail.value.trim(), sitio_web: web ? web.value : '' };
  };

  /* Envía. Resuelve con { ok, confirmacion, error } — nunca rechaza. */
  I.envio.enviar = function (datos) {
    var body = Object.assign({ idioma: I.lang, pagina: location.pathname, consentimiento: true }, datos);
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 25000) : null;
    return fetch(cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        return { ok: r.ok && j.ok === true, confirmacion: !!j.confirmacion, error: j.error || (r.ok ? '' : 'http_' + r.status) };
      });
    }).catch(function () { return { ok: false, error: 'red' }; })
      .then(function (res) { if (timer) clearTimeout(timer); return res; });
  };

  /* Texto para la persona según el resultado */
  I.envio.mensaje = function (res, correo) {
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

  /* Privacidad: muestra el párrafo del envío directo y abre el diálogo desde el bloque */
  var pd = document.getElementById('privacyDirect');
  if (pd) pd.hidden = false;
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-privacy]')) { var b = document.getElementById('openPrivacy'); if (b) b.click(); }
  });
})();
