/* =====================================================================
   Arma el HTML de la galería de proyectos y de la vitrina de la portada
   a partir de config/galeria.js. Lo usa herramientas/generar.js.
   Los dos idiomas quedan en el HTML (data-es / data-en); assets/js/galeria.js
   los cambia cuando la persona cambia el idioma.
   ===================================================================== */
'use strict';

module.exports = function (lista, leer) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const duo = (v) => ' data-es="' + esc(v.es) + '" data-en="' + esc(v.en) + '">' + esc(v.es);
  const alt = (v) => 'alt="' + esc(v.es) + '" data-alt-es="' + esc(v.es) + '" data-alt-en="' + esc(v.en) + '"';
  const activos = lista.filter((p) => p.activo && p.galeria !== false);
  const enVitrina = lista.filter((p) => p.activo && p.vitrina);
  const tipos = { conceptual: { es: 'Proyecto conceptual', en: 'Concept project' }, cliente: { es: 'Cliente real', en: 'Real client' } };
  const volver = { es: 'Volver', en: 'Back' };

  /* El primer proyecto se ve al llegar (carga diferida normal). Los demás guardan su imagen en
     data-src y assets/js/galeria.js la pide recién cuando hace falta. */
  const foto = (p, visible) => '<picture>' +
    (p.movil ? '<source media="(max-width:700px)" ' + (visible ? '' : 'data-') + 'srcset="' + p.movil + '" width="600" height="750">' : '') +
    '<img ' + (visible ? '' : 'data-') + 'src="' + p.imagen + '" ' + alt(p.alt) + ' width="1280" height="800" decoding="async"' + (visible ? ' loading="lazy"' : '') + '></picture>';

  const flecha = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6') + '"/></svg>';

  const enlace = (l, id) => {
    const fuera = /^https?:/.test(l.url) && !l.visor;
    return '<a href="' + esc(l.url) + '"' + (l.visor ? ' data-interfaz' : fuera ? ' target="_blank" rel="noopener"' : '') +
      ' data-track="cta_click" data-label="proyecto_' + id + '"><span' + duo(l.texto) + '</span>' + (fuera ? ' <span aria-hidden="true">↗</span>' : '') + '</a>';
  };

  const comparador = leer('herramientas/comparador.html').replace(/^<!--[^\n]*\n/, '').replace(/^/gm, '              ').trimEnd();

  /* El caso, en tres columnas: el desafío, la solución y las funcionalidades */
  const caso = (c) => !c ? '' :
    '\n            <div class="gl-case">' +
    '\n              <div><h4' + duo({ es: 'El desafío', en: 'The challenge' }) + '</h4><p' + duo(c.desafio) + '</p></div>' +
    '\n              <div><h4' + duo({ es: 'La solución', en: 'The solution' }) + '</h4><p' + duo(c.solucion) + '</p></div>' +
    '\n              <div><h4' + duo({ es: 'Las funcionalidades', en: 'What it does' }) + '</h4><ul>' + c.funciones.map((f) => '<li' + duo(f) + '</li>').join('') + '</ul></div>' +
    '\n            </div>';

  const item = (p, i) =>
    '\n          <div class="gl-item' + (i ? '' : ' is-on') + '" role="tabpanel" id="gl-' + p.id + '" aria-labelledby="glTab-' + p.id + '"' + (i ? ' inert' : '') + '>' +
    '\n            <div class="gl-media"' + (p.clip ? ' data-clip="' + p.clip + '"' : '') + (p.clipMovil ? ' data-clip-movil="' + p.clipMovil + '"' : '') + '>' +
    '\n              <div class="gl-main">' + foto(p, !i) + '</div>' +
    (p.vista ? '\n              <div class="gl-alt' + (p.vista.comparador ? ' gl-cmp compare-web' : '') + '" hidden>' +
      (p.vista.comparador ? '\n' + comparador + '\n              ' : foto(p.vista, false)) + '</div>' : '') +
    '\n            </div>' +
    '\n            <div class="gl-info">' +
    '\n              <h3>' + esc(p.nombre) + '</h3>' +
    '\n              <p class="gl-type"><span' + duo(p.rubro) + '</span> <span class="gl-kind"' + duo(tipos[p.tipo]) + '</span></p>' +
    '\n              <p class="gl-text"' + duo(p.texto) + '</p>' +
    '\n              <div class="gl-links">' + (p.enlaces || []).map((l) => enlace(l, p.id)).join('') +
    (p.vista ? '<button type="button" class="gl-ver" aria-pressed="false" aria-controls="gl-' + p.id + '"><span class="gl-ver-a"' + duo(p.vista.ver) + '</span><span class="gl-ver-b" hidden' + duo(volver) + '</span></button>' : '') +
    '</div>' +
    '\n            </div>' + caso(p.caso) +
    '\n          </div>';

  const galeria = '\n      <div class="gl' + (activos.length < 2 ? ' gl-solo' : '') + '" id="galeria" tabindex="-1">' +
    '\n        <div class="gl-bar">' +
    '\n          <div class="gl-tabs" role="tablist" aria-labelledby="wkTitle">' +
    activos.map((p, i) => '<button type="button" role="tab" id="glTab-' + p.id + '" aria-controls="gl-' + p.id + '" aria-selected="' + !i + '"' + (i ? ' tabindex="-1"' : '') + '>' + esc(p.nombre) + '</button>').join('') + '</div>' +
    '\n        </div>' +
    '\n        <div class="gl-step">' +
    '<button type="button" data-gl="-1" aria-label="Proyecto anterior" data-aria-es="Proyecto anterior" data-aria-en="Previous project">' + flecha(-1) + '</button>' +
    '<span class="gl-pos" aria-hidden="true">1 / ' + activos.length + '</span>' +
    '<button type="button" data-gl="1" aria-label="Proyecto siguiente" data-aria-es="Proyecto siguiente" data-aria-en="Next project">' + flecha(1) + '</button></div>' +
    '\n        <div class="gl-body">' + activos.map(item).join('') +
    '\n        </div>' +
    '\n      </div>\n      ';

  const vt = enVitrina.sort((a, b) => a.vitrina.orden - b.vitrina.orden);
  const slides = vt.map((p, i) => {
    const im = 'assets/img/vitrina/' + p.vitrina.imagen;
    return '\n              <figure class="vt-slide' + (i ? '' : ' is-on') + '" id="vtSlide' + i + '" role="group" aria-roledescription="diapositiva" aria-label="' + (i + 1) + ' / ' + vt.length + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
      '<img src="' + im + '.webp" srcset="' + im + '-780.webp 780w, ' + im + '.webp 1440w" sizes="(max-width:760px) 88vw, (max-width:1100px) 80vw, 720px" ' + alt(p.vitrina.alt) +
      ' width="1440" height="900" decoding="async" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + '></figure>';
  }).join('') + '\n              ';
  const phones = vt.map((p, i) => '\n              <div class="vt-phone-shot' + (i ? '' : ' is-on') + '"><img src="assets/img/vitrina/' + p.vitrina.imagen + '-movil.webp" alt="" width="390" height="844" decoding="async" loading="lazy"></div>').join('') + '\n              ';
  const tabs = vt.map((p, i) => '\n            <button class="vt-tab" type="button" role="tab" id="vtTab' + i + '" aria-controls="vtSlide' + i + '" aria-selected="' + !i + '"' + (i ? ' tabindex="-1"' : '') +
    ' data-vt="' + i + '" data-tipo="' + p.tipo + '" data-brand="' + esc(p.nombre) + '"' + (p.demo ? ' data-demo="' + esc(p.demo) + '"' : '') + '><span class="vt-tab-name"' + duo(p.rubro) + '</span><span class="vt-tab-bar" aria-hidden="true"><i></i></span></button>').join('') + '\n            ';

  const primero = vt[0].demo ? vt[0] : null;
  const abrir = primero ? '<a class="vt-open" href="' + esc(primero.demo) + '" data-interfaz data-sin-enlace data-titulo="' + esc(primero.nombre) + '" data-track="cta_click" data-label="vitrina_recorrer"><span class="vt-open-es">Recorrer </span><span class="vt-open-en" hidden>Browse </span><b>' + esc(primero.nombre) + '</b> <span aria-hidden="true">→</span></a>' : '';
  return { galeria, slides, phones, tabs, abrir, total: vt.length };
};
