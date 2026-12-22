/* =====================================================================
   Arma /condiciones/ y /privacidad/ con los textos de config/legales.js.
   Precios, alcances y mantenciones salen de config/precios.js.
   Lo usa herramientas/generar.js.
   Los dos idiomas van en el HTML; la hoja de estilos muestra uno según
   el atributo lang de la página.
   ===================================================================== */
'use strict';

module.exports = function (I, { esc, peso, DOM, plantilla }) {
  const P = I.precios, S = I.sitio, E = S.empresa;
  const duo = (es, en) => '<span data-l="es">' + es + '</span><span data-l="en" lang="en">' + en + '</span>';
  const correo = (t) => t.split(S.correo).join('<a href="mailto:' + S.correo + '">' + S.correo + '</a>');
  const texto = (v) => duo(correo(esc(v.es)), correo(esc(v.en)));
  const lista = (l) => '<ul>' + l.map((v) => '<li>' + texto(v) + '</li>').join('') + '</ul>';
  const clp = (n) => 'CLP ' + n.toLocaleString('en-US'); /* igual que el cotizador en inglés */
  const precio = (e) => duo((e.desde ? 'desde ' : '') + peso(e.precio) + (e.porUnidad ? ' c/u' : ''), (e.desde ? 'from ' : '') + clp(e.precio) + (e.porUnidad ? ' each' : ''));

  const bloques = {
    planes: () => '<div class="lg-items lg-tres">' + P.planes.map((p) =>
      '<div class="lg-item"><h3>' + texto(p.nombre) + ' <b>' + duo(peso(p.precio), clp(p.precio)) + '</b></h3>' + lista(p.incluye) + '</div>').join('') + '</div>',
    mantenciones: () => '<div class="lg-items lg-tres">' + P.mantenciones.map((m) =>
      '<div class="lg-item"><h3>' + texto(m.nombre) + ' <b>' + duo(peso(m.precio) + ' <small>al mes</small>', clp(m.precio) + ' <small>a month</small>') + '</b></h3>' + lista(m.incluye) + '</div>').join('') + '</div>',
    servicios: () => P.categorias.map((c) => '<h3 class="lg-cat">' + texto(c.nombre) + '</h3><div class="lg-items">' +
      P.extras.filter((e) => e.categoria === c.id).map((e) =>
        '<div class="lg-item"><h4>' + texto(e.nombre) + ' <b>' + precio(e) + '</b></h4><p>' + texto(e.simple) + '</p>' + lista(e.alcance) + '</div>').join('') + '</div>').join('')
  };
  const parte = (x) => x.bloque ? bloques[x.bloque]() : x.lista ? lista(x.lista) : '<p>' + texto(x) + '</p>';
  const fecha = (f, l) => new Intl.DateTimeFormat(l, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(f));

  return Object.values(I.legales).map((g) => {
    const url = DOM + g.ruta + '/';
    const otra = Object.values(I.legales).find((x) => x !== g);
    const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: g.titulo.es, description: g.descripcion.es, url: url, inLanguage: 'es-CL', dateModified: g.fecha,
      publisher: { '@type': 'Organization', name: S.nombre, legalName: E.razonSocial, taxID: E.rut, url: DOM },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: S.nombre, item: DOM },
        { '@type': 'ListItem', position: 2, name: g.titulo.es, item: url }] } };
    const datos = {
      TITULO: esc(g.titulo.es + ' · ' + S.nombre), TITULO_EN: esc(g.titulo.en + ' · ' + S.nombre), DESC: esc(g.descripcion.es), URL: url, OG: DOM + 'assets/img/og-impulse-studio-2.jpg',
      LD: JSON.stringify(ld).replace(/</g, '\\u003c'),
      H1: texto(g.titulo), INTRO: texto(g.intro),
      FECHA: duo('Actualizado el ' + fecha(g.fecha, 'es-CL'), 'Updated on ' + fecha(g.fecha, 'en-US')),
      EMPRESA: esc(E.razonSocial) + ', RUT ' + E.rut + ', ' + E.pais,
      CORREO: S.correo, WA: 'https://wa.me/' + S.whatsapp.numero, WAVER: S.whatsapp.visible,
      INDICE: g.secciones.map((s) => '<li><a href="#' + s.id + '">' + texto(s.titulo) + '</a></li>').join(''),
      CUERPO: g.secciones.map((s) => '\n      <section id="' + s.id + '"><h2>' + texto(s.titulo) + '</h2>' + s.texto.map(parte).join('') + '</section>').join(''),
      OTRA: '../' + otra.ruta + '/', OTRA_T: texto(otra.titulo), ANIO: g.fecha.slice(0, 4)
    };
    const html = plantilla.replace(/{{([A-Z0-9_]+)}}/g, (m, k) => { if (!(k in datos)) throw new Error('Falta ' + k + ' en plantilla-legal.html'); return datos[k]; });
    return { ruta: g.ruta, fecha: g.fecha, html: html };
  });
};
