/* =====================================================================
   PÁGINA DE UN CASO · /proyectos/solucar-mas/
   Textos en config/proyectos.js → solucar.caso. Lo usa generar.js.
   ===================================================================== */
'use strict';

module.exports = function (I, esc, partes) {
  const S = I.sitio, P = I.proyectos.solucar, C = P.caso, en = partes.en;
  const base = '../'.repeat(C.ruta.split('/').length), url = S.dominio + C.ruta + '/';
  const alt = (v) => 'alt="' + esc(v.es) + '" data-en-alt="' + esc(v.en) + '"';
  const duo = (es, ing) => en({ es, en: ing });

  /* Computador con el celular encima. En pantallas chicas queda solo el celular. */
  const escena = (carpeta, pc, movil, texto, carga, video) => `
      <div class="ca-escena">
        <div class="ca-pc"><img src="${base}assets/img/${carpeta}/${pc}.webp" srcset="${base}assets/img/${carpeta}/${pc}-780.webp 780w, ${base}assets/img/${carpeta}/${pc}.webp 1440w" sizes="(max-width:1999px) 92vw, 1680px" ${alt(texto)} width="1440" height="900" ${carga}>${video ? `<div data-vivo-src="${base}assets/video/vitrina/${pc}.mp4" aria-hidden="true"></div>` : ''}</div>
        <div class="fono"><img src="${base}assets/img/casos/${movil}.webp" ${alt(texto)} width="468" height="1012" ${carga}></div>
      </div>`;
  const PRIMERO = 'fetchpriority="high" decoding="async"', LUEGO = 'loading="lazy" decoding="async"';

  const cuerpo = `
  <div class="ca-cab" data-tone="dark">
    <div class="wrap">
      <nav class="ruta" aria-label="Ruta"><a href="${base}"${duo('Inicio', 'Home')}</a> <a href="${base}#proyectos"${duo('Proyectos', 'Work')}</a></nav>
      <h1><span class="display ca-nombre">${esc(P.nombre)}<span class="punto">.</span></span> <span class="ca-bajada"${en(C.bajada)}</span></h1>
      <dl class="ca-datos">${C.datos.map((d) => `
        <div><dt${en(d.que)}</dt><dd${en(d.dato)}</dd></div>`).join('')}
        <div><dt${duo('Sitio', 'Website')}</dt><dd><a class="enlace" href="${P.url}" target="_blank" rel="noopener" data-track="cta_click" data-label="caso_visitar">${esc(P.visible)}</a></dd></div>
      </dl>${escena('vitrina', 'solucar', P.puntos[0].movil, I.proyectos.vitrina[0].alt, PRIMERO, true)}
    </div>
  </div>

  <div class="wrap ca-texto">
    <section><h2 class="h3"${duo('El desafío', 'The challenge')}</h2><p${en(C.desafio)}</p></section>
    <section><h2 class="h3"${duo('La solución', 'The solution')}</h2><p${en(C.solucion)}</p></section>
  </div>
${C.escenas.map((e) => `
  <section class="wrap ca-parte">${escena('casos', e.pc, e.movil, e.alt, LUEGO)}
    <div class="cabeza"><h2 class="display h2"><span${en(e.titulo)}</span><span class="punto">.</span></h2><p class="lead"${en(e.texto)}</p></div>
  </section>`).join('\n')}

  <section class="wrap ca-incluye">
    <h2 class="h3"${duo('También incluye', 'It also includes')}</h2>
    <ul class="guiones">${C.incluye.map((x) => '<li' + en(x) + '</li>').join('')}</ul>
  </section>

  <section class="sec-gris ca-cierre">
    <div class="wrap cabeza">
      <h2 class="display h2"><span${duo('Una tienda para tu negocio', 'A store for your business')}</span><span class="punto">.</span></h2>
      <div>
        <p class="lead"${en(C.cierre)}</p>
        <p class="ca-acciones"><a class="btn" href="${base}?plan=prime#precios" data-track="cta_click" data-label="caso_prime"${duo('Ver Impulse Prime', 'See Impulse Prime')}</a> <a class="enlace" href="${base}#cotizar" data-track="cta_click" data-label="caso_cotizar"${duo('Cuéntanos tu proyecto', 'Tell us about your project')}</a></p>
      </div>
    </div>
  </section>
`;

  return {
    ruta: C.ruta, fecha: C.fecha,
    html: partes.documento({
      base, url, cuerpo, pagina: 'caso', scripts: ['assets/js/vivo.js'],
      titulo: C.tituloPagina.es, tituloEn: C.tituloPagina.en, descripcion: C.descripcion.es, descripcionEn: C.descripcion.en,
      datos: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebPage', '@id': url, url, name: P.nombre, description: C.descripcion.es, inLanguage: 'es-CL', dateModified: C.fecha,
          isPartOf: { '@id': S.dominio + '#sitio' }, primaryImageOfPage: S.dominio + 'assets/img/vitrina/solucar.webp',
          about: { '@type': 'WebSite', name: P.nombre, url: P.url, creator: { '@id': S.dominio + '#empresa', '@type': 'Organization', name: S.nombre, url: S.dominio } } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: S.dominio },
          { '@type': 'ListItem', position: 2, name: P.nombre, item: url }] }
      ] }
    })
  };
};
