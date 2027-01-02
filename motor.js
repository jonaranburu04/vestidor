// Lógica del vestidor: colores, tipos de prenda y conjuntos. Sin pantalla ni red.
export const OCASIONES = ['Diario', 'Trabajo', 'Cena', 'Fiesta', 'Deporte'];
export const ZONAS = { arriba: 'Arriba', abajo: 'Abajo', vestido: 'Vestidos', abrigo: 'Abrigos', zapatos: 'Zapatos', bolso: 'Bolsos', accesorio: 'Accesorios', anillo: 'Anillos', pendientes: 'Pendientes', colgante: 'Colgantes' };
export const JOYAS = ['anillo', 'pendientes', 'colgante'];
export const esJoya = (p) => JOYAS.includes(TIPOS[p.tipo].z);
const D = 'Diario', T = 'Trabajo', C = 'Cena', F = 'Fiesta', P = 'Deporte';
// n: nombre, z: zona, g: género, p: plural, a: abriga (1 fresca, 2 entretiempo, 3 abrigada), o: ocasiones
export const TIPOS = {
  camiseta: { n: 'Camiseta', z: 'arriba', g: 'f', a: 1, o: [D, P] },
  top: { n: 'Top', z: 'arriba', g: 'm', a: 1, o: [D, C, F] },
  camisa: { n: 'Camisa', z: 'arriba', g: 'f', a: 2, o: [D, T, C] },
  jersey: { n: 'Jersey', z: 'arriba', g: 'm', a: 3, o: [D, T, C] },
  sudadera: { n: 'Sudadera', z: 'arriba', g: 'f', a: 3, o: [D, P] },
  cardigan: { n: 'Cárdigan', z: 'arriba', g: 'm', a: 2, o: [D, T, C] },
  pantalon: { n: 'Pantalón', z: 'abajo', g: 'm', a: 2, o: [D, T, C, F] },
  vaquero: { n: 'Vaquero', z: 'abajo', g: 'm', a: 2, o: [D, C] },
  falda: { n: 'Falda', z: 'abajo', g: 'f', a: 2, o: [D, T, C, F] },
  short: { n: 'Short', z: 'abajo', g: 'm', a: 1, o: [D] },
  mallas: { n: 'Mallas', z: 'abajo', g: 'f', p: 1, a: 2, o: [P] },
  vestido: { n: 'Vestido', z: 'vestido', g: 'm', a: 1, o: [D, C, F] },
  mono: { n: 'Mono', z: 'vestido', g: 'm', a: 2, o: [D, T, C, F] },
  chaqueta: { n: 'Chaqueta', z: 'abrigo', g: 'f', a: 2, o: [D, T, C, F] },
  abrigo: { n: 'Abrigo', z: 'abrigo', g: 'm', a: 3, o: [D, T, C, F] },
  zapatillas: { n: 'Zapatillas', z: 'zapatos', g: 'f', p: 1, a: 2, o: [D, P] },
  botas: { n: 'Botas', z: 'zapatos', g: 'f', p: 1, a: 3, o: [D, T, C, F] },
  zapatos: { n: 'Zapatos', z: 'zapatos', g: 'm', p: 1, a: 2, o: [D, T, C] },
  tacones: { n: 'Tacones', z: 'zapatos', g: 'm', p: 1, a: 1, o: [T, C, F] },
  sandalias: { n: 'Sandalias', z: 'zapatos', g: 'f', p: 1, a: 1, o: [D, C] },
  bolso: { n: 'Bolso', z: 'bolso', g: 'm', a: 0, o: [D, T, C, F] },
  mochila: { n: 'Mochila', z: 'bolso', g: 'f', a: 0, o: [D, P] },
  gafas: { n: 'Gafas', z: 'accesorio', g: 'f', p: 1, a: 1, o: [D, T] },
  bufanda: { n: 'Bufanda', z: 'accesorio', g: 'f', a: 3, o: [D, T, C] },
  gorro: { n: 'Gorro', z: 'accesorio', g: 'm', a: 3, o: [D, P] },
  cinturon: { n: 'Cinturón', z: 'accesorio', g: 'm', a: 0, o: [D, T, C] },
  anillo: { n: 'Anillo', z: 'anillo', g: 'm', a: 0, o: [D, T, C, F] },
  pendientes: { n: 'Pendientes', z: 'pendientes', g: 'm', p: 1, a: 0, o: [D, T, C, F] },
  colgante: { n: 'Colgante', z: 'colgante', g: 'm', a: 0, o: [D, T, C, F] },
  joya: { n: 'Otra joya', z: 'accesorio', g: 'f', a: 0, o: [T, C, F] },
  otro: { n: 'Otra cosa', z: 'accesorio', g: 'f', a: 0, o: [D] },
};
// m/f/pl: cómo se escribe el color. neu: combina con todo.
export const COLORES = {
  negro: { h: '#1d1d1f', m: 'negro', f: 'negra', s: 1, neu: 1 },
  gris: { h: '#8b8d90', m: 'gris', f: 'gris', s: 'grises', neu: 1 },
  blanco: { h: '#fbfbfb', m: 'blanco', f: 'blanca', s: 1, neu: 1 },
  crudo: { h: '#ebe3cd', m: 'crudo', f: 'cruda', s: 1, neu: 1 },
  beige: { h: '#cdb698', m: 'beige', f: 'beige', s: 'beige', neu: 1 },
  camel: { h: '#ab8049', m: 'camel', f: 'camel', s: 'camel', neu: 1 },
  marron: { h: '#54361f', m: 'marrón', f: 'marrón', s: 'marrones', neu: 1 },
  marino: { h: '#232f4c', m: 'azul marino', f: 'azul marino', s: 'azul marino', neu: 1 },
  azul: { h: '#3b669e', m: 'azul', f: 'azul', s: 'azules' },
  celeste: { h: '#a8c5e6', m: 'azul claro', f: 'azul claro', s: 'azul claro' },
  verde: { h: '#3f8a5b', m: 'verde', f: 'verde', s: 'verdes' },
  caqui: { h: '#6d7048', m: 'caqui', f: 'caqui', s: 'caqui', neu: 1 },
  burdeos: { h: '#5b2029', m: 'burdeos', f: 'burdeos', s: 'burdeos' },
  rojo: { h: '#c4262e', m: 'rojo', f: 'roja', s: 1 },
  rosa: { h: '#e7a9b6', m: 'rosa', f: 'rosa', s: 'rosas' },
  morado: { h: '#8567a8', m: 'morado', f: 'morada', s: 1 },
  naranja: { h: '#e07b35', m: 'naranja', f: 'naranja', s: 'naranjas' },
  dorado: { h: '#cfa64a', m: 'dorado', f: 'dorada', s: 1, neu: 1, metal: 1 },
  plateado: { h: '#bcc0c6', m: 'plateado', f: 'plateada', s: 1, neu: 1, metal: 1 },
  amarillo: { h: '#ecc94b', m: 'amarillo', f: 'amarilla', s: 1 },
};
export const zona = (p) => TIPOS[p.tipo].z;
export function nombre(tipo, color, estampado) {
  const t = TIPOS[tipo], c = COLORES[color]; if (tipo === 'otro') return 'Mi prenda';
  let k = c[t.g]; if (t.p) k = c.s === 1 ? k + 's' : c.s;
  return t.n + ' ' + k + (estampado ? ' estampad' + (t.g === 'f' ? 'a' : 'o') + (t.p ? 's' : '') : '');
}

/* ---------- color ---------- */
const lin = (v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const fx = (t) => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
export function lab(r, g, b) {
  r = lin(r); g = lin(g); b = lin(b);
  const x = fx((.4124 * r + .3576 * g + .1805 * b) / .95047), y = fx(.2126 * r + .7152 * g + .0722 * b), z = fx((.0193 * r + .1192 * g + .9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const LC = Object.fromEntries(Object.entries(COLORES).map(([k, c]) => [k, lab(...hex(c.h))]));
// La luz cambia mucho en una foto; el tono, menos.
const dist = (a, b) => Math.hypot((a[0] - b[0]) * .7, a[1] - b[1], a[2] - b[2]);
export function colorDe(l) { let m = 1e9, k = 'negro'; for (const n in LC) { if (COLORES[n].metal) continue; const d = dist(l, LC[n]); if (d < m) { m = d; k = n; } } return k; }
// Oro o plata, según lo cálido que sea el brillo.
export function metalDe(px) { let b = 0, n = 0; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) { b += lab(px[i], px[i + 1], px[i + 2])[2]; n++; } return n && b / n > 13 ? 'dorado' : 'plateado'; }
// px: RGBA. Devuelve color dominante y si es estampada.
export function analizaColor(px) {
  const P = []; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 220) P.push(lab(px[i], px[i + 1], px[i + 2]));
  if (!P.length) return { color: 'gris', estampado: false };
  const o = [...P].sort((a, b) => a[0] - b[0]); let c = [.12, .5, .88].map((q) => o[o.length * q | 0]), n = [];
  for (let it = 0; it < 10; it++) {
    const s = c.map(() => [0, 0, 0, 0]);
    for (const p of P) { let b = 0, m = 1e9; c.forEach((k, i) => { const d = dist(p, k); if (d < m) { m = d; b = i; } }); s[b][3]++; for (let j = 0; j < 3; j++) s[b][j] += p[j]; }
    n = s.map((x) => x[3] / P.length); c = s.map((x, i) => x[3] ? x.slice(0, 3).map((v) => v / x[3]) : c[i]);
  }
  const por = {}; c.forEach((l, i) => { const k = colorDe(l); por[k] = (por[k] || 0) + n[i]; });
  const r = c.map((l, i) => ({ l, n: n[i] })).filter((x) => x.n > .2).sort((a, b) => b.n - a.n);
  const estampado = r.some((a) => r.some((b) => dist(a.l, b.l) > 36));
  // media de la prenda lisa; en las estampadas, el color que más ocupa
  const media = [0, 1, 2].map((j) => P.reduce((s, p) => s + p[j], 0) / P.length);
  return { color: estampado ? Object.entries(por).sort((a, b) => b[1] - a[1])[0][0] : colorDe(media), estampado };
}

/* ---------- qué prenda es ---------- */
const IA = {
  camiseta: ['jersey'], jersey: ['wool'], sudadera: ['sweatshirt'], cardigan: ['cardigan'], camisa: ['lab coat', 'vestment', 'Windsor tie', 'pajama'], top: ['maillot', 'brassiere', 'bikini'],
  vaquero: ['jean'], falda: ['overskirt', 'miniskirt', 'hoopskirt'], vestido: ['gown', 'abaya'], short: ['swimming trunks'], abrigo: ['trench coat', 'fur coat'], chaqueta: ['suit'],
  zapatillas: ['running shoe'], botas: ['cowboy boot'], zapatos: ['Loafer', 'clog'], sandalias: ['sandal'], bolso: ['mailbag', 'purse', 'bucket', 'punching bag'], mochila: ['backpack'],
  gafas: ['sunglass', 'sunglasses'], bufanda: ['stole', 'feather boa'], gorro: ['cowboy hat', 'sombrero', 'bonnet', 'bathing cap'], joya: ['necklace'], cinturon: ['buckle'],
};
// forma: { ar: ancho/alto, piernas: 0..1, asa: 0..1 }
export function tipoDe(cats, { ar, piernas, asa }, color) {
  const s = {}; for (const t in IA) s[t] = cats.reduce((a, c) => a + (IA[t].includes(c.n) ? c.p : 0), 0);
  const mas = (v, ...ts) => ts.forEach((t) => { s[t] = (s[t] || 0) + v; });
  const torso = ['camiseta', 'top', 'camisa', 'jersey', 'sudadera', 'cardigan', 'chaqueta', 'abrigo'], pie = ['zapatillas', 'botas', 'zapatos', 'sandalias', 'tacones'], bajo = ['vaquero', 'pantalon', 'mallas', 'short', 'falda', 'vestido', 'mono'];
  if (color === 'blanco' || color === 'celeste') { s.camisa += s.chaqueta; s.chaqueta = 0; }
  if (s.vaquero < .35) s.vaquero *= .2;
  if (piernas > .55 && ar < .85) { mas(.3, 'pantalon'); mas(.25, 'vaquero'); mas(-.6, ...torso, ...pie, 'falda', 'vestido', 'bolso'); if (ar < .42) mas(.15, 'mallas'); }
  else if (ar < .5) { mas(.3, 'vestido'); mas(.1, 'abrigo'); mas(-.4, 'camiseta', 'top', 'camisa', 'jersey', 'sudadera', 'cardigan', 'chaqueta', ...pie, 'vaquero', 'short'); }
  else if (ar < .68) { mas(.25, 'falda'); mas(.1, 'vestido', 'abrigo'); mas(-.3, 'camiseta', 'camisa', 'jersey', 'cardigan', 'vaquero', 'pantalon'); }
  else { mas(-.5, 'vestido', 'pantalon', 'vaquero', 'mallas'); mas(-.3, 'falda'); mas(.08, 'camiseta', 'camisa', 'jersey'); }
  if (asa > .25 && ar > .5 && ar < 1.5) { mas(.35, 'bolso'); mas(-.3, ...torso); }
  if (ar > 1.3) { mas(-.5, ...torso, ...bajo); mas(.1, 'zapatos', 'zapatillas'); }
  return Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
}

/* ---------- combinar ---------- */
const tono = (k) => Math.atan2(LC[k][2], LC[k][1]) * 180 / Math.PI;
export function combina(a, b) {
  const A = COLORES[a.color], B = COLORES[b.color]; let v;
  if (A.metal && B.metal) v = a.color === b.color ? 1 : .3;
  else if (A.metal || B.metal) v = .85 + (a.color === 'dorado' || b.color === 'dorado' ? ['marron', 'camel', 'beige', 'crudo', 'burdeos', 'negro', 'caqui', 'verde'] : ['gris', 'celeste', 'azul', 'marino', 'negro', 'blanco', 'rosa', 'morado']).some((k) => k === a.color || k === b.color) * .1;
  else if (A.neu && B.neu) v = a.color === b.color ? (a.color === 'negro' || a.color === 'blanco' ? .75 : .6) : .82;
  else if (A.neu || B.neu) v = .9;
  else if (a.color === b.color) v = .6;
  else { let d = Math.abs(tono(a.color) - tono(b.color)); if (d > 180) d = 360 - d; v = d < 35 ? .7 : d > 150 ? .5 : .25; }
  const par = [a.color, b.color].sort().join();
  if (par === 'marino,negro' || par === 'marron,negro') v -= .22;
  if (par === 'burdeos,rojo' || par === 'naranja,rojo' || par === 'rojo,rosa') v -= .2;
  if (a.estampado && b.estampado) v -= .45;
  return v;
}
const pide = (t) => t >= 25 ? 1 : t >= 19 ? 1.5 : t >= 12 ? 2.3 : 3;
const MES = [8, 10, 13, 15, 19, 25, 29, 28, 24, 18, 12, 8];
export const tempDe = (tiempo) => tiempo ? tiempo.sensacion : MES[new Date().getMonth()];
const libre = (p) => !p.lavar && !p.pend;
const dist3 = (a, w) => a > w ? (a - w) * .38 : (w - a) * .28;
const PESO = { 'abajo,arriba': 1, 'abrigo,arriba': .6, 'abajo,abrigo': .45, 'abajo,zapatos': .6, 'bolso,zapatos': .5, 'arriba,bolso': .4, 'arriba,zapatos': .3, 'vestido,zapatos': .8, 'bolso,vestido': .6, 'abrigo,vestido': .8, 'abrigo,zapatos': .3, 'abrigo,bolso': .3, 'accesorio,arriba': .3, 'accesorio,vestido': .3, 'abrigo,accesorio': .3 };
for (const j of ['anillo', 'pendientes', 'colgante']) for (const [z, k] of [['anillo', .3], ['pendientes', .3], ['colgante', .3], ['arriba', .15], ['vestido', .2], ['bolso', .1]]) if (j !== z) PESO[[j, z].sort().join()] = k;
// Nota de un conjunto { zona: prenda }
export function nota(c, ctx) {
  const ps = Object.entries(c).filter((x) => x[1]), t = ctx.temp, w = pide(t); let s = 0, n = 0, m = 0;
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const k = PESO[[ps[i][0], ps[j][0]].sort().join()]; if (k) { s += combina(ps[i][1], ps[j][1]) * k; n += k; } }
  const vivos = new Set(ps.map((x) => x[1].color).filter((k) => !COLORES[k].neu)); if (vivos.size > 2) m += .3 * (vivos.size - 2);
  for (const [z, p] of ps) {
    if (ctx.ocasion && !p.ocasiones.includes(ctx.ocasion)) m += z === 'abrigo' ? .25 : .9;
    if (z === 'arriba' || z === 'vestido') m += dist3(p.abriga, c.abrigo ? Math.min(w, 2.6) : w);
    if (z === 'abajo') m += p.abriga === 1 && t < 18 ? .7 : p.abriga === 3 && t > 24 ? .5 : 0;
    if (z === 'zapatos') m += (p.tipo === 'sandalias' && t < 19 ? .9 : 0) + (p.abriga === 3 && t > 23 ? .5 : 0) + (ctx.lluvia ? (p.tipo === 'botas' ? -.15 : p.tipo === 'zapatos' || p.tipo === 'tacones' ? .2 : p.tipo === 'sandalias' ? .6 : 0) : 0);
    if (z === 'abrigo') m += Math.abs(p.abriga - (t < 12 ? 3 : 2)) * .35;
  }
  return (n ? s / n : .7) - m;
}
const ordena = (L, f) => L.map((p) => ({ p, s: f(p) })).sort((a, b) => b.s - a.s);
const deZona = (ps, z) => ps.filter((p) => zona(p) === z && libre(p));
function completa(c, ps, ctx, azar) {
  const pon = (z, filtro = () => true) => { if (c[z]) return; const L = deZona(ps, z).filter(filtro); if (L.length) c[z] = ordena(L, (p) => nota({ ...c, [z]: p }, ctx) + azar() * .12)[0].p; };
  const va = (p) => !ctx.ocasion || p.ocasiones.includes(ctx.ocasion);
  if (ctx.temp < 18) pon('abrigo', (p) => ctx.ocasion !== 'Deporte' || va(p));
  pon('zapatos'); pon('bolso', va);
  pon('accesorio', (p) => va(p) && ((p.tipo === 'gafas' && ctx.sol && ctx.temp > 13) || ((p.tipo === 'bufanda' || p.tipo === 'gorro') && ctx.temp < 9)));
  for (const j of JOYAS) pon(j, va);
  return c;
}
// fijas: prendas que no se tocan. evita: conjunto anterior, para no repetirlo.
export function propone(ps, ctx, { fijas = {}, evita = {}, azar = Math.random } = {}) {
  const bases = [], A = fijas.arriba ? [fijas.arriba] : deZona(ps, 'arriba'), B = fijas.abajo ? [fijas.abajo] : deZona(ps, 'abajo');
  if (fijas.vestido) bases.push({ ...fijas });
  else {
    for (const a of A) for (const b of B) bases.push({ ...fijas, arriba: a, abajo: b });
    if (!fijas.arriba && !fijas.abajo) for (const v of deZona(ps, 'vestido')) bases.push({ ...fijas, vestido: v });
  }
  if (!bases.length) return null;
  const rep = (c) => Object.keys(c).reduce((s, z) => s + (!fijas[z] && evita[z] && c[z]?.id === evita[z].id ? 1 : 0), 0);
  const top = ordena(bases, (c) => nota(c, ctx) + azar() * .22 - rep(c) * .35).slice(0, 12);
  return ordena(top.map((x) => completa({ ...x.p }, ps, ctx, azar)), (c) => nota(c, ctx) + azar() * .1 - rep(c) * .2)[0].p;
}
// Al azar, pero sin disparates: una prenda por zona y nada de sandalias con frío.
export function sorpresa(ps, ctx, azar = Math.random) {
  const w = pide(ctx.temp), ok = (p) => zona(p) === 'abajo' || zona(p) === 'bolso' ? !(p.abriga === 1 && ctx.temp < 15) : Math.abs(p.abriga - w) < 1.6 || (ctx.temp < 18 && p.abriga >= 2);
  const uno = (z) => { const L = deZona(ps, z), M = L.filter(ok), Q = M.length ? M : L; return Q[azar() * Q.length | 0]; };
  const c = {}, a = uno('arriba'), b = uno('abajo'), v = uno('vestido');
  if (v && (!(a && b) || azar() < .25)) c.vestido = v; else if (a && b) { c.arriba = a; c.abajo = b; } else return null;
  for (const z of ['zapatos', 'bolso']) { const x = uno(z); if (x) c[z] = x; }
  if (ctx.temp < 18) { const x = uno('abrigo'); if (x) c.abrigo = x; }
  for (const j of JOYAS) { const L = deZona(ps, j), m = JOYAS.map((k) => c[k]).find((q) => q && COLORES[q.color].metal), M = m ? L.filter((q) => q.color === m.color) : L, x = (M.length ? M : L)[azar() * (M.length || L.length) | 0]; if (x) c[j] = x; }
  return c;
}
// Todas las prendas de una zona, de la que mejor encaja a la que peor.
export const candidatas = (ps, z, c, ctx) => { const r = { ...c }; if (z === 'vestido') { delete r.arriba; delete r.abajo; } if (z === 'arriba' || z === 'abajo') delete r.vestido; return ordena(ps.filter((p) => zona(p) === z && !p.pend), (p) => nota({ ...r, [z]: p }, ctx) - (libre(p) ? 0 : 5)).map((x) => x.p); };
// Cambia una sola prenda según color, tiempo y ocasión. vistas: ids ya enseñados en esta zona.
export function cambia(ps, z, c, ctx, vistas = []) {
  const actual = c[z]?.id, L = candidatas(ps, z, c, ctx).filter((p) => libre(p) && p.id !== actual);
  const va = ctx.ocasion ? L.filter((p) => p.ocasiones.includes(ctx.ocasion)) : L;
  if (!va.length) return null;
  return va.find((p) => !vistas.includes(p.id)) || va.find((p) => p.id !== vistas.at(-1)) || va[0];
}
export function combinaCon(ps, p, n = 4) {
  const z = zona(p), con = { arriba: ['abajo', 'zapatos', 'bolso', 'abrigo'], abajo: ['arriba', 'zapatos', 'bolso', 'abrigo'], vestido: ['zapatos', 'bolso', 'abrigo'], zapatos: ['abajo', 'arriba', 'bolso', 'vestido'], bolso: ['zapatos', 'arriba', 'abrigo', 'abajo'], abrigo: ['arriba', 'abajo', 'zapatos', 'bolso'], accesorio: ['arriba', 'abrigo', 'abajo', 'bolso'] }[z] || [...JOYAS.filter((j) => j !== z), 'vestido', 'arriba', 'bolso'];
  const oc = (q) => q.ocasiones.filter((o) => p.ocasiones.includes(o)).length * .06;
  const L = con.map((k) => ordena(ps.filter((q) => zona(q) === k && q.id !== p.id && !q.pend), (q) => combina(p, q) + oc(q) + (p.ocasiones.some((o) => q.ocasiones.includes(o)) ? 0 : -1)).filter((x) => x.s > .3).map((x) => x.p)), r = [];
  for (let i = 0; r.length < n && i < 4; i++) for (const l of L) if (l[i] && r.length < n) r.push(l[i]);
  return r;
}
