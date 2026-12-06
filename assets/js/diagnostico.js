/* =====================================================================
   DIAGNÓSTICO DE MARCA · preguntas breves → recomendaciones con reglas
   visibles (config/diagnostico.js). Sin datos personales, sin IA.
   ===================================================================== */
(function () {
  'use strict';
  var I = window.IMPULSE = window.IMPULSE || {};
  var D = I.diagnostico || {};
  var esc = I.util.esc, L = I.L, t = I.t, pad = I.util.pad;
  var app = document.getElementById('diagApp');
  if (!app || !(D.preguntas || []).length) { if (app) app.closest('section').hidden = true; return; }

  var KEY = 'impulse-diagnostico';
  var st = load() || { pos: -1, r: {} };
  function load() { try { var s = JSON.parse(sessionStorage.getItem(KEY)); return s && s.r ? s : null; } catch (e) { return null; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  function cond(c) {
    if (!c) return true;
    var v = st.r[c.pregunta]; v = v == null ? [] : (Array.isArray(v) ? v : [v]);
    if (c.noIncluye) return !c.noIncluye.some(function (x) { return v.indexOf(x) > -1; });
    if (c.incluye) return c.incluye.some(function (x) { return v.indexOf(x) > -1; });
    return true;
  }
  function visible() { return D.preguntas.filter(function (q) { return cond(q.si); }); }
  function answered(q) { var v = st.r[q.id]; return Array.isArray(v) ? v.length > 0 : v != null; }

  /* ---------- cálculo ---------- */
  function compute() {
    var activos = I.serviciosActivos().map(function (s) { return s.id; });
    var score = {}, reasons = {}, trail = [];
    activos.forEach(function (id) { score[id] = 0; reasons[id] = []; });
    visible().forEach(function (q) {
      var v = st.r[q.id]; if (v == null) return;
      (Array.isArray(v) ? v : [v]).forEach(function (oid) {
        var o = q.opciones.filter(function (x) { return x.id === oid; })[0]; if (!o) return;
        var pts = [];
        Object.keys(o.puntos || {}).forEach(function (sid) {
          if (activos.indexOf(sid) < 0) return;
          score[sid] += o.puntos[sid];
          pts.push('+' + o.puntos[sid] + ' ' + L(I.servicio(sid).nombre));
          if (o.razon && reasons[sid].indexOf(L(o.razon)) < 0) reasons[sid].push(L(o.razon));
        });
        trail.push({ q: L(q.texto), a: L(o.texto), pts: pts.join(', ') });
      });
    });
    var ranked = activos.slice().sort(function (a, b) { return score[b] - score[a]; });
    var modal = (D.modalidad || []).filter(function (m) { return cond(m.si); })[0] || null;
    return {
      top: ranked.filter(function (id) { return score[id] >= (D.umbral || 3); }),
      also: ranked.filter(function (id) { return score[id] > 0 && score[id] < (D.umbral || 3); }),
      score: score, reasons: reasons, trail: trail, modal: modal
    };
  }

  /* ---------- vistas ---------- */
  function intro() {
    return '<div class="dg-intro"><p class="dg-big">' + esc(t('dgIntroBig')) + '</p>' +
      '<ul class="dg-points"><li>' + esc(t('dgP1', { n: D.preguntas.length })) + '</li><li>' + esc(t('dgP2')) + '</li><li>' + esc(t('dgP3')) + '</li></ul>' +
      '<button class="btn magnetic" type="button" data-dg="start">' + esc(t('dgStart')) + ' <span class="arrow" aria-hidden="true">→</span></button></div>';
  }
  function question(i) {
    var qs = visible(), q = qs[i], v = st.r[q.id], multi = q.tipo === 'multiple';
    var pct = Math.round((i) / qs.length * 100);
    return '<div class="dg-top"><span class="dg-count">' + pad(i + 1) + ' / ' + pad(qs.length) + '</span>' +
      '<div class="dg-bar" role="progressbar" aria-label="' + esc(t('dgProgress')) + '" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + i + '"><span style="width:' + pct + '%"></span></div></div>' +
      '<fieldset class="dg-q"><legend tabindex="-1">' + esc(L(q.texto)) + '</legend>' +
      (q.ayuda ? '<p class="q-help">' + esc(L(q.ayuda)) + '</p>' : (multi ? '<p class="q-help">' + esc(t('chooseSeveral')) + '</p>' : '')) +
      '<div class="options">' + q.opciones.map(function (o) {
        var on = multi ? (v || []).indexOf(o.id) > -1 : v === o.id;
        return '<label class="opt"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="dg-' + esc(q.id) + '" value="' + esc(o.id) + '"' + (on ? ' checked' : '') + (o.exclusiva ? ' data-exclusive' : '') + '><span>' + esc(L(o.texto)) + '</span></label>';
      }).join('') + '</div></fieldset>' +
      '<p class="q-error" role="alert" hidden></p>' +
      '<div class="dg-nav"><button class="q-back" type="button" data-dg="back">← ' + esc(t('back')) + '</button>' +
      '<button class="btn btn-sm" type="button" data-dg="next">' + esc(i === qs.length - 1 ? t('dgSeeResult') : t('continue')) + ' <span class="arrow" aria-hidden="true">→</span></button></div>';
  }
  function serviceCard(id, res, primary) {
    var s = I.servicio(id);
    return '<li class="dg-rec' + (primary ? ' is-top' : '') + '"><div class="dg-rec-head"><span class="dg-tag">' + esc(primary ? t('dgRecommended') : t('dgAlso')) + '</span>' +
      '<b>' + esc(L(s.nombre)) + '</b><span class="dg-pts" title="' + esc(t('dgPoints')) + '">' + res.score[id] + ' ' + esc(t('pts')) + '</span></div>' +
      '<p>' + esc(L(s.resumen)) + '</p>' +
      (res.reasons[id].length ? '<p class="dg-why">' + esc(t('dgWhy')) + '</p><ul class="dg-reasons">' + res.reasons[id].map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
  }
  function result() {
    var res = compute();
    var none = !res.top.length && !res.also.length;
    var lead = none ? t('dgNone') : (res.top.length ? t('dgLead', { s: res.top.map(function (id) { return L(I.servicio(id).nombre); }).join(t('and')) }) : t('dgLeadSoft'));
    return '<div class="dg-result"><p class="kicker">' + esc(t('dgResult')) + '</p><h3 tabindex="-1">' + esc(lead) + '</h3>' +
      '<ul class="dg-recs">' + res.top.map(function (id) { return serviceCard(id, res, true); }).join('') + res.also.map(function (id) { return serviceCard(id, res, false); }).join('') + '</ul>' +
      (res.modal ? '<p class="dg-modal"><b>' + esc(t('dgModal')) + ':</b> ' + esc(L(((I.cotizador || {}).colaboracion || []).filter(function (c) { return c.id === res.modal.colaboracion; })[0].nombre)) + ' — ' + esc(L(res.modal.razon)) + '</p>' : '') +
      '<details class="dg-how"><summary>' + esc(t('dgHow')) + '</summary><p>' + esc(t('dgHowText', { u: D.umbral || 3 })) + '</p><table><thead><tr><th>' + esc(t('dgQ')) + '</th><th>' + esc(t('dgA')) + '</th><th>' + esc(t('dgPts')) + '</th></tr></thead><tbody>' +
        res.trail.map(function (r) { return '<tr><td>' + esc(r.q) + '</td><td>' + esc(r.a) + '</td><td>' + esc(r.pts || '—') + '</td></tr>'; }).join('') + '</tbody></table></details>' +
      '<div class="dg-actions">' +
        '<button class="btn magnetic" type="button" data-dg="quote">' + esc(none ? t('dgTalk') : t('dgQuote')) + ' <span class="arrow" aria-hidden="true">↗</span></button>' +
        '<a class="btn-line" href="' + esc(I.waUrl(shareText(res, true))) + '" target="_blank" rel="noopener noreferrer" data-dg="wa">' + esc(t('dgSendWa')) + '</a>' +
        (I.correo ? '<a class="btn-line" href="' + esc(I.mailUrl(t('mailSubjectDiag'), shareText(res, true))) + '" data-dg="mail">' + esc(t('dgSendMail')) + '</a>' : '') +
        '<button class="btn-line" type="button" data-dg="share">' + esc(t('share')) + '</button>' +
        '<button class="btn-line" type="button" data-dg="copy">' + esc(t('copy')) + '</button>' +
        '<button class="btn-line" type="button" data-dg="restart">' + esc(t('dgRestart')) + '</button>' +
      '</div><p class="note" id="dgStatus" role="status">' + esc(t('dgDisclaimer')) + '</p></div>';
  }
  function shareText(res, toStudio) {
    var lines = [toStudio ? t('dgMsgHello') : t('dgShareHello'), ''];
    if (res.top.length) lines.push(t('dgRecommended') + ': ' + res.top.map(function (id) { return L(I.servicio(id).nombre); }).join(', '));
    if (res.also.length) lines.push(t('dgAlso') + ': ' + res.also.map(function (id) { return L(I.servicio(id).nombre); }).join(', '));
    if (res.modal) lines.push(t('dgModal') + ': ' + L(((I.cotizador || {}).colaboracion || []).filter(function (c) { return c.id === res.modal.colaboracion; })[0].nombre));
    lines.push('', t('dgMyAnswers') + ':');
    res.trail.forEach(function (r) { lines.push('- ' + r.q + ' ' + r.a); });
    lines.push('', '(' + t('dgGenerated') + ')');
    if (!toStudio) lines.push(I.urlAbs('#diagnostico'));
    return lines.join('\n');
  }

  function render() {
    var qs = visible();
    if (st.pos >= qs.length) st.pos = qs.length;
    app.innerHTML = st.pos < 0 ? intro() : (st.pos < qs.length ? question(st.pos) : result());
    app.classList.toggle('is-result', st.pos >= qs.length);
  }
  function focusHead() { var h = app.querySelector('legend[tabindex], h3[tabindex]'); if (h) h.focus({ preventScroll: true }); var r = app.getBoundingClientRect(); if (r.top < 0) app.scrollIntoView({ behavior: I.reduce ? 'auto' : 'smooth', block: 'start' }); }
  function read() {
    var q = visible()[st.pos]; if (!q) return;
    var ins = app.querySelectorAll('input[name="dg-' + q.id + '"]:checked');
    st.r[q.id] = q.tipo === 'multiple' ? [].map.call(ins, function (i) { return i.value; }) : (ins[0] ? ins[0].value : null);
    save();
  }

  app.addEventListener('change', function (e) {
    var inp = e.target;
    if (inp.type === 'checkbox' && inp.checked) {
      var group = app.querySelectorAll('input[name="' + inp.name + '"]');
      if (inp.hasAttribute('data-exclusive')) [].forEach.call(group, function (g) { if (g !== inp) g.checked = false; });
      else [].forEach.call(group, function (g) { if (g.hasAttribute('data-exclusive')) g.checked = false; });
    }
    read();
  });
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dg]'); if (!b) return;
    var a = b.getAttribute('data-dg'), qs = visible();
    if (a === 'start') { st.pos = 0; save(); render(); focusHead(); I.track('diagnostico_iniciado', {}); }
    else if (a === 'next') {
      read();
      var q = qs[st.pos];
      if (!answered(q)) { var er = app.querySelector('.q-error'); er.textContent = t('dgErr'); er.hidden = false; var f = app.querySelector('input'); if (f) f.focus(); return; }
      st.pos++; save(); render(); focusHead();
      if (st.pos >= visible().length) {
        var res = compute();
        I.track('diagnostico_completado', { recomendados: res.top.join(','), adicionales: res.also.join(',') });
        res.top.concat(res.also).forEach(function (id) { I.track('servicio_recomendado', { servicio: id, nivel: res.top.indexOf(id) > -1 ? 'principal' : 'adicional' }); });
      }
    }
    else if (a === 'back') { read(); st.pos = Math.max(-1, st.pos - 1); save(); render(); focusHead(); }
    else if (a === 'restart') { st = { pos: 0, r: {} }; save(); render(); focusHead(); }
    else if (a === 'quote') {
      var r2 = compute(), list = r2.top.length ? r2.top : r2.also;
      I.track('cta_click', { ubicacion: 'diagnostico_cotizar' });
      I.quote.preselect({ servicios: list, reemplazar: true, colaboracion: r2.modal ? r2.modal.colaboracion : '', origen: 'diagnostico', nota: t('fromDiagnosis') });
    }
    else if (a === 'copy') { I.copy(shareText(compute(), false)).then(function (ok) { document.getElementById('dgStatus').textContent = ok ? t('copied') : t('copyFail'); }); }
    else if (a === 'share') { I.share({ title: t('dgShareTitle'), text: shareText(compute(), false) }, 'diagnostico'); }
    else if (a === 'wa') { I.track('whatsapp_click', { ubicacion: 'diagnostico' }); }
    else if (a === 'mail') { I.track('email_click', { ubicacion: 'diagnostico' }); }
  });
  app.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); var n = app.querySelector('[data-dg="next"]'); if (n) n.click(); }
  });

  render();
  I.onLang(render);
})();
