/* =====================================================================
   BLOQUES DE LA PORTADA que salen de config/. Lo usa herramientas/generar.js.
   Cada función devuelve el HTML que va entre sus marcas en index.html.
   ===================================================================== */
'use strict';

module.exports = function (I, esc, partes) {
  const S = I.sitio, en = partes.en;
  const alt = (v) => 'alt="' + esc(v.es) + '" data-en-alt="' + esc(v.en) + '"';
  const PAUSA = '<svg class="i-pausa" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg><svg class="i-sigue" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const TAM = '(max-width:640px) 90vw, (max-width:1000px) 88vw, (max-width:1999px) 54vw, 900px';

  /* Ventana de la portada */
  const vitrina = () => {
    const v = I.proyectos.vitrina, on = (i) => i ? '' : ' activa', dif = (i) => i ? ' loading="lazy"' : '';
    return `
        <div class="mu" id="muestra" role="region" aria-roledescription="carrusel" aria-label="Páginas diseñadas por Impulse Studio" data-i18n-attr="aria-label:muLabel">
          <div class="mu-escena">
            <div class="mu-ventana">
              <div class="mu-barra">
                <div class="mu-tabs" role="tablist" aria-label="Elegir página" data-i18n-attr="aria-label:muPick">${v.map((p, i) => `
                  <button class="mu-tab" type="button" role="tab" id="muTab${i}" aria-controls="muFoto${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${esc(p.nombre)}<i></i></button>`).join('')}
                </div>
                <button class="mu-pausa" type="button" aria-label="Pausar">${PAUSA}</button>
              </div>
              <div class="mu-pantalla">${v.map((p, i) => `
                <div class="mu-foto${on(i)}" role="tabpanel" id="muFoto${i}" aria-labelledby="muTab${i}"${p.video ? ` data-video="assets/video/vitrina/${p.id}.mp4"` : ''}><img src="assets/img/vitrina/${p.id}.webp" srcset="assets/img/vitrina/${p.id}-780.webp 780w, assets/img/vitrina/${p.id}.webp 1440w" sizes="${TAM}" ${alt(p.alt)} width="1440" height="900" decoding="async"${i ? ' loading="lazy"' : ' fetchpriority="high"'}></div>`).join('')}
              </div>
            </div>
            <div class="mu-fono fono" aria-hidden="true">${v.map((p, i) => `
              <div class="mu-foto${on(i)}"><img src="assets/img/vitrina/${p.id}-movil.webp" srcset="assets/img/vitrina/${p.id}-movil-260.webp 260w, assets/img/vitrina/${p.id}-movil.webp 390w" sizes="(max-width:640px) 21vw, 150px" alt="" width="390" height="844" decoding="async"${dif(i)}></div>`).join('')}
            </div>
          </div>
          <div class="mu-pie">${v.map((p, i) => `
            <p${i ? '' : ' class="activa"'}><span${en(p.nota)}</span> <a class="enlace" href="${esc(p.enlace.a)}"${p.enlace.visor ? ` data-visor data-titulo="${esc(p.nombre)}"` : ''} data-track="cta_click" data-label="ventana_${p.id}"${en(p.enlace)}</a></p>`).join('')}
          </div>
        </div>
        `;
  };

  /* Solucar Más: captura y tres puntos. En el celular cada punto va con su pantalla. */
  const caso = () => {
    const c = I.proyectos.solucar, img = 'assets/img/casos/';
    return `
      <div class="cs-escena">
        <img class="cs-pc" src="${img}solucar-catalogo.webp" srcset="${img}solucar-catalogo-780.webp 780w, ${img}solucar-catalogo.webp 1440w" sizes="(max-width:1999px) 92vw, 1680px" ${alt({ es: 'Catálogo de Solucar Más en un computador: categorías, buscador, orden y productos con precio', en: 'Solucar Más catalogue on a computer: categories, search, sorting and products with prices' })} width="1440" height="900" loading="lazy" decoding="async">
        <div class="fono"><img src="${img}solucar-cotizar-movil.webp" ${alt(c.puntos[1].alt)} width="468" height="1012" loading="lazy" decoding="async"></div>
      </div>
      <ul class="cs-puntos">${c.puntos.map((p) => `
        <li><div class="fono"><img src="${img}${p.movil}.webp" ${alt(p.alt)} width="468" height="1012" loading="lazy" decoding="async"></div><h3 class="h3"${en(p.titulo)}</h3><p${en(p.texto)}</p></li>`).join('')}
      </ul>
      `;
  };

  const V1 = I.proyectos.vitrina[0].id;
  /* La primera imagen se pide junto con la página */
  const precarga = `<link rel="preload" as="image" href="assets/img/vitrina/${V1}.webp" imagesrcset="assets/img/vitrina/${V1}-780.webp 780w, assets/img/vitrina/${V1}.webp 1440w" imagesizes="${TAM}" fetchpriority="high">
`;

  /* Datos para Google: la empresa, sus fundadores, sus redes y el precio de cada plan */
  const datos = (descripcion) => {
    const U = S.dominio;
    return { '@context': 'https://schema.org', '@graph': [
      {
        '@type': 'Organization', '@id': U + '#empresa', name: S.nombre, legalName: S.empresa.razonSocial, taxID: S.empresa.rut,
        url: U, logo: U + 'assets/img/marca/logo-claro-web.png', image: U + partes.OG, slogan: S.lema.es, description: descripcion,
        email: S.correo, telephone: '+' + S.whatsapp.numero, areaServed: { '@type': 'Country', name: 'Chile' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: S.correo, telephone: '+' + S.whatsapp.numero, availableLanguage: ['es', 'en'] },
        founder: I.estudio.equipo.map((p) => ({ '@type': 'Person', name: p.nombre, jobTitle: p.cargo.es })),
        sameAs: S.redes.map((r) => r.url),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Planes', itemListElement: I.precios.planes.map((p) => ({
          '@type': 'Offer', name: p.nombre.es, price: p.precio, priceCurrency: 'CLP', url: U + '?plan=' + I.planCorto(p).toLowerCase() + '#precios',
          itemOffered: { '@type': 'Service', name: p.nombre.es, serviceType: 'Diseño y desarrollo web', description: p.para.es } })) }
      },
      { '@type': 'WebSite', '@id': U + '#sitio', url: U, name: S.nombre, inLanguage: ['es-CL', 'en'], publisher: { '@id': U + '#empresa' } }
    ] };
  };

  const planes = () => '\n        ' + I.precios.planes.map((p) => I.planTarjeta(p)).join('\n        ') + '\n        ';

  /* El primero va a la izquierda, igual que en la foto */
  const fundadores = () => {
    const E = I.estudio;
    return `
      <div>
        <img class="fu-foto" src="${E.fotoGrupal}-1536.webp" srcset="${E.fotoGrupal}-800.webp 800w, ${E.fotoGrupal}-1536.webp 1536w" sizes="(max-width:1000px) 92vw, 56vw" ${alt(E.fotoAlt)} width="1536" height="1024" loading="lazy" decoding="async">
        <ul class="fu-nombres">${E.equipo.map((p) => `
          <li><h3 class="h3">${esc(p.nombre)}</h3><p><b${en(p.cargo)}</b><span${en(p.area)}</span></p><p${en(p.estudios)}</p></li>`).join('')}
        </ul>
      </div>
      `;
  };

  const redes = () => `
          <p class="rl-redes">${S.redes.map((r) => `<a class="enlace" href="${esc(r.url)}" target="_blank" rel="me noopener" data-track="red_click" data-label="${esc(r.red)}">${esc(r.red)}</a>`).join(' ')}</p>
          `;
  const reels = () => `
      <ul class="rl-fila">${I.reels.map((r) => `
        <li><button class="rl-video" type="button" data-reel="${r.tiktok}" data-instagram="${esc(r.instagram)}" aria-haspopup="dialog"><span class="rl-tapa"><img src="assets/img/reels/${r.portada}.webp" alt="" width="540" height="960" loading="lazy" decoding="async"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg></span><span class="sr-only" data-i18n="rlPlay">Ver el video: </span><span class="rl-nombre"${en(r.titulo)}</span></button></li>`).join('')}
      </ul>
      `;

  const faqs = I.faq.filter((f) => f.activo), VISIBLES = S.preguntasVisibles;
  const faq = () => faqs.map((f, i) => `
        <div class="fq-item${i < VISIBLES ? '' : ' fq-extra'}"><h3><button class="fq-q" type="button" aria-expanded="false" aria-controls="fq${i}"><span${en(f.pregunta)}</span></button></h3><div class="fq-a" id="fq${i}"><p${en(f.respuesta)}</p></div></div>`).join('') +
    (faqs.length > VISIBLES ? `
        <button class="btn-texto fq-mas" type="button"${en({ es: 'Ver ' + (faqs.length - VISIBLES) + ' preguntas más', en: 'See ' + (faqs.length - VISIBLES) + ' more questions' })}</button>` : '') + '\n        ';

  return { VITRINA: vitrina, CASO: caso, PLANES: planes, FUNDADORES: fundadores, REDES: redes, REELS: reels, FAQ: faq, precarga, datos };
};
