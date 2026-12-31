/* =====================================================================
   PÁGINAS POR RUBRO (config/rubros.js), con el encabezado, el pie y los
   estilos de plantilla-legal.html. Las usa herramientas/generar.js.
   ===================================================================== */
'use strict';

module.exports = function (I, { esc, peso, DOM, plantilla }) {
  const S = I.sitio, P = I.precios, W = S.whatsapp;
  const duo = (v) => '<span data-l="es">' + esc(v.es) + '</span><span data-l="en" lang="en">' + esc(v.en) + '</span>';
  const par = (es, en) => duo({ es, en });
  const cambiar = (s, a, b) => { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error('plantilla-legal.html cambió: ' + a); return s.replace(a, () => b); };
  const buscar = (lista, id) => { const x = lista.find((y) => y.id === id); if (!x) throw new Error('config/rubros.js: no existe «' + id + '» en config/precios.js'); return x; };
  const wa = (texto) => 'https://wa.me/' + W.numero + '?text=' + encodeURIComponent(texto);
  const lista = (l) => '<ul>' + l.map((x) => '<li>' + duo(x) + '</li>').join('') + '</ul>';

  return I.rubros.map((r) => {
    const planes = r.planes.map((id) => buscar(P.planes, id)), otra = I.rubros.find((x) => x !== r), g = P.logoGratis;
    const mitad = (n) => Math.floor(n / 2), en = (n) => 'CLP ' + n.toLocaleString('en-US');
    const plan = (p) => '\n          <div class="lg-item"><h3>' + duo(p.nombre) + ' <b>' + peso(p.precio) + '</b></h3><p>' +
      par(peso(mitad(p.precio)) + ' para comenzar y ' + peso(p.precio - mitad(p.precio)) + ' al aprobar. Lista en ' + p.plazo + ' días hábiles.',
        en(mitad(p.precio)) + ' to start and ' + en(p.precio - mitad(p.precio)) + ' on approval. Ready in ' + p.plazo + ' business days.') + '</p>' + lista(p.incluye) + '</div>';
    const extra = (x) => '\n          <div class="lg-item"><h3>' + duo(x.nombre) + ' <b>' + (x.desde ? par('desde ', 'from ') : '') + peso(x.precio) + '</b></h3>' + (x.simple ? '<p>' + duo(x.simple) + '</p>' : '') +
      (g.activo && x.id === g.extra && r.planes.some((id) => g.planes.includes(id)) ? '<p>' + duo(g.nota) + '</p>' : '') + '</div>';
    const m = r.muestra;
    const cuerpo = `<main class="lg-wrap ru" id="contenido">
  <div class="lg-inicio">
    <h1>${duo(r.h1)}</h1>
    <p class="lg-intro">${duo(r.intro)}</p>
    <p class="ru-acciones"><a class="ru-btn" href="../#precios">${par('Ver planes y cotizar', 'See plans and get a quote')}</a> <a data-l="es" href="${esc(wa(r.whatsapp.es))}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a><a data-l="en" lang="en" href="${esc(wa(r.whatsapp.en))}" target="_blank" rel="noopener">Message us on WhatsApp</a></p>
  </div>${m ? `
  <figure class="ru-muestra"><img src="../${m.imagen}" alt="${esc(m.alt.es)}" width="${m.ancho}" height="${m.alto}" decoding="async"><figcaption>${duo(m.pie)}</figcaption></figure>` : ''}
  <div class="lg-texto">
      <section><h2>${duo(r.puntos.titulo)}</h2>${lista(r.puntos.lista)}${r.puntos.nota ? '<p>' + duo(r.puntos.nota) + '</p>' : ''}</section>
      <section><h2>${par('Planes que te sirven', 'Plans that suit you')}</h2>
        <div class="lg-items">${planes.map(plan).join('')}
        </div>
        <p>${par('El plazo corre desde que pagas la primera mitad y nos mandas todo tu material.', 'The time runs from when you pay the first half and send us all your material.')}</p></section>
      <section><h2>${par('Lo que puedes sumar', 'What you can add')}</h2>
        <div class="lg-items">${r.extras.map((id) => extra(buscar(P.extras, id))).join('')}
        </div></section>
      <section><h2>${par('¿Conversamos?', 'Shall we talk?')}</h2>
        <p>${par('Cuéntanos de tu negocio y te respondemos con una cotización.', 'Tell us about your business and we will reply with a quote.')} <a href="mailto:${esc(S.correo)}">${esc(S.correo)}</a></p></section>
  </div>
</main>`;
    const url = DOM + r.ruta + '/';
    const T = {
      TITULO: r.titulo.es, TITULO_EN: r.titulo.en, DESC: r.desc.es, URL: url, OG: DOM + 'assets/img/og-impulse-studio-2.jpg',
      EMPRESA: S.empresa.razonSocial, ANIO: String(new Date().getFullYear()), OTRA: '../' + otra.ruta + '/', OTRA_T: duo(otra.enlace),
      LD: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: r.h1.es, description: r.desc.es, url, areaServed: 'CL', provider: { '@type': 'Organization', name: S.nombre, url: DOM },
        offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre.es, price: String(p.precio), priceCurrency: 'CLP' })) }).replace(/</g, '\\u003c')
    };
    let html = cambiar(plantilla, /<!-- Generado por[^\n]*/, '<!-- Generado por herramientas/generar.js · textos en config/rubros.js, precios en config/precios.js -->');
    html = cambiar(html, /<main[\s\S]*<\/main>/, cuerpo);
    /* Estas páginas no llevan índice */
    html = cambiar(html, ",ix=d.getElementById('lgIndice')", '');
    html = cambiar(html, /ix\.open=[^\n]*\nix\.addEventListener[^\n]*\n/, '\n');
    html = html.replace(/{{([A-Z0-9_]+)}}/g, (x, k) => { if (!(k in T)) throw new Error('Falta ' + k); return k === 'OTRA_T' || k === 'LD' ? T[k] : esc(T[k]); });
    return { ruta: r.ruta, html };
  });
};
