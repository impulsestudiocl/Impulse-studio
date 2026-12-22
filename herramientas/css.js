/* =====================================================================
   ESTILOS DE LA PORTADA · lo usa herramientas/generar.js
   Las hojas de assets/css conservan reglas de secciones que ya no están.
   Aquí se dejan fuera de sitio.css las reglas cuya clase o id no aparece
   en index.html, en los scripts que carga ni en config/. Las hojas
   originales no se tocan: si la sección vuelve, sus estilos también.
   Se conservan los nombres que se arman por partes ('px-' + id).
   ===================================================================== */
'use strict';

/* Posición donde termina el texto entre comillas que empieza en i */
const finTexto = (s, i) => { const q = s[i]; for (i++; i < s.length && s[i] !== q; i++) if (s[i] === '\\') i++; return i; };

/* Separa en bloques de primer nivel: { antes: 'selector', dentro: 'reglas' } o { suelta: '@import …;' } */
function bloques(s) {
  const out = []; let ini = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"' || c === "'") i = finTexto(s, i);
    else if (c === ';') { out.push({ suelta: s.slice(ini, i + 1).trim() }); ini = i + 1; }
    else if (c === '{') {
      let n = 1, j = i + 1;
      for (; j < s.length && n; j++) { if (s[j] === '"' || s[j] === "'") j = finTexto(s, j); else if (s[j] === '{') n++; else if (s[j] === '}') n--; }
      if (n) throw new Error('CSS sin cerrar cerca de: ' + s.slice(ini, ini + 80));
      out.push({ antes: s.slice(ini, i).trim(), dentro: s.slice(i + 1, j - 1) }); ini = j; i = j - 1;
    }
  }
  return out;
}

/* Selectores separados por comas, sin partir los que están entre paréntesis: :is(a,b) */
function selectores(s) {
  const out = []; let n = 0, ini = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '"' || s[i] === "'") i = finTexto(s, i);
    else if (s[i] === '(' || s[i] === '[') n++;
    else if (s[i] === ')' || s[i] === ']') n--;
    else if (s[i] === ',' && !n) { out.push(s.slice(ini, i).trim()); ini = i + 1; }
  }
  return out.concat(s.slice(ini).trim());
}

/* Clases e ids que el selector exige. Lo que va dentro de :is(), :not(), :has() o [atributo] no cuenta: se conserva. */
function exige(sel) {
  let limpio = '', n = 0;
  for (const c of sel) { if (c === '(' || c === '[') n++; if (!n) limpio += c; if (c === ')' || c === ']') n--; }
  return (limpio.match(/[.#][A-Za-z_][\w-]*/g) || []).map((x) => x.slice(1));
}

/* Quita espacios que no cambian nada, sin tocar los textos entre comillas ni las url() */
const compacta = (s) => s.split(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\))/).map((p, i) => i % 2 ? p : p.replace(/\s+/g, ' ').replace(/\s*([{};])\s*/g, '$1').replace(/;}/g, '}')).join('');

module.exports = function (css, textos) {
  const palabras = new Set();
  textos.forEach((t) => (t.match(/[\w-]+/g) || []).forEach((p) => palabras.add(p)));
  const inicios = [...palabras].filter((p) => p.length > 2 && p.endsWith('-'));
  const finales = [...palabras].filter((p) => p.length > 2 && /^-[^-]/.test(p));
  const existe = (n) => palabras.has(n) || inicios.some((p) => n.startsWith(p)) || finales.some((p) => n.endsWith(p));

  const limpia = (s) => bloques(s).map((b) => {
    if (b.suelta) return b.suelta;
    if (/^@(media|supports|container|layer)\b/.test(b.antes)) { const d = limpia(b.dentro); return d ? b.antes + '{' + d + '}' : ''; }
    if (b.antes[0] === '@' || b.dentro.includes('{')) return b.antes + '{' + b.dentro + '}';
    const sel = selectores(b.antes).filter((x) => exige(x).every(existe));
    return sel.length ? sel.join(',') + '{' + b.dentro + '}' : '';
  }).filter(Boolean).join('\n');

  /* Animaciones que ya nadie usa */
  let out = limpia(css);
  const quedan = out.replace(/@keyframes\s+[\w-]+/g, '');
  out = bloques(out).filter((b) => { const k = /^@keyframes\s+([\w-]+)/.exec(b.antes || ''); return !k || palabras.has(k[1]) || new RegExp('(^|[^\\w-])' + k[1] + '($|[^\\w-])').test(quedan); })
    .map((b) => b.suelta || b.antes + '{' + b.dentro + '}').join('\n');
  return compacta(out);
};
