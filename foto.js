// De la foto a la prenda recortada. Todo ocurre en el móvil.
import { analizaColor, tipoDe, metalDe } from './motor.js';
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const ctx = (c) => c.getContext('2d', { willReadFrequently: true });
let W, listo, tipos, avance = 0, num = 0, faseUlt = 'descargar'; const oyen = new Set(), espera = new Map();
export const progreso = (f) => { oyen.add(f); f(avance); return () => oyen.delete(f); };
const pasa = (v) => { avance = v; oyen.forEach((f) => f(v)); };
const nucleos = () => self.crossOriginIsolated && localStorage.hilos !== '1' ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
export const hilos = nucleos;
function apaga(motivo) { W?.terminate(); W = null; listo = null; for (const q of espera.values()) q.ko(Error(motivo)); espera.clear(); }
function pide(que, canal, foto, args, tope = 120000) {
  return new Promise((ok, ko) => {
    const n = ++num; let t; const vivo = () => { clearTimeout(t); t = setTimeout(() => { if (nucleos() > 1) localStorage.hilos = '1'; apaga('no responde'); }, tope); }; vivo();
    const fin = (f) => (v) => { clearTimeout(t); espera.delete(n); f(v); }; espera.set(n, { ok: fin(ok), ko: fin(ko), vivo }); W.postMessage({ n, que, canal, foto, args }, foto ? [foto] : []);
  });
}
async function arranca(h) {
  W = new Worker(new URL('./recorte.js', import.meta.url), { type: 'module' });
  W.onmessage = ({ data: d }) => { if (d.avance !== undefined) { pasa(d.avance * .9); espera.forEach((q) => q.vivo()); return; } espera.forEach((q) => q.vivo()); const q = espera.get(d.n); if (!q) return; if (d.error) { faseUlt = d.fase; q.ko(Error(d.error)); } else q.ok(d.r); };
  W.onerror = (e) => { e.preventDefault?.(); apaga(e.message || 'el recorte se ha cerrado'); };
  await pide('init', '', null, [h], 45000);
}
// Varios núcleos a la vez si el móvil deja; si no, con uno.
export function prepara() {
  return listo ||= (async () => { const h = nucleos(); try { await arranca(h); } catch (e) { if (h === 1) throw e; console.warn('Con un solo núcleo:', e.message); W?.terminate(); localStorage.hilos = '1'; const yo = listo; await arranca(1); listo = yo; } pasa(1); clasifica(lienzo(8, 8)).catch(() => {}); })().catch((e) => { listo = null; pasa(0); throw e; });
}
export async function abreFoto(blob) {
  const i = new Image(), u = URL.createObjectURL(blob); i.src = u; try { await i.decode(); } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); }
  const k = Math.min(1, 1120 / Math.max(i.naturalWidth, i.naturalHeight)), c = lienzo(Math.max(1, i.naturalWidth * k | 0), Math.max(1, i.naturalHeight * k | 0)), g = ctx(c); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return c;
}
export function gira(c) { const o = lienzo(c.height, c.width), g = ctx(o); g.translate(o.width / 2, o.height / 2); g.rotate(Math.PI / 2); g.drawImage(c, -c.width / 2, -c.height / 2); return o; }
const pasaCanvas = (b) => { const c = lienzo(b.width, b.height); ctx(c).drawImage(b, 0, 0); b.close(); return c; };
const lienzos = async (p) => { const r = await p; return { ...r, img: pasaCanvas(r.img), overlay: pasaCanvas(r.overlay) }; };
export const sola = async (c, joya, canal = 'foto') => { await prepara(); return lienzos(pide('auto', canal, await createImageBitmap(c), [!!joya])); };
export const toca = async (c, x, y, joya) => { await prepara(); return lienzos(pide('start', 'foto', await createImageBitmap(c), [x, y, !!joya])); };
export const corrige = (x, y, mas) => lienzos(pide('fix', 'foto', null, [x, y, mas]));
export const fase = () => faseUlt;

// Fotos de tienda con fondo liso y claro: se quita al momento, sin descargar nada.
export function fondoLiso(c) {
  const W = c.width, H = c.height, N = W * H, im = ctx(c).getImageData(0, 0, W, H), d = im.data, borde = [];
  for (let x = 0; x < W; x += 3) borde.push(x, (H - 1) * W + x); for (let y = 0; y < H; y += 3) borde.push(y * W, y * W + W - 1);
  if (borde.filter((i) => d[i * 4 + 3] < 20).length > borde.length * .6) return recorta(c);
  const med = [0, 1, 2].map((j) => borde.map((i) => d[i * 4 + j]).sort((a, b) => a - b)[borde.length >> 1]);
  const dif = (i) => Math.max(Math.abs(d[i * 4] - med[0]), Math.abs(d[i * 4 + 1] - med[1]), Math.abs(d[i * 4 + 2] - med[2]));
  if (Math.min(...med) < 205 || borde.filter((i) => dif(i) < 12).length < borde.length * .93) return null;
  const f = new Uint8Array(N), q = new Int32Array(N); let a = 0, b = 0; const mete = (i) => { if (!f[i] && dif(i) < 13) { f[i] = 1; q[b++] = i; } };
  for (let x = 0; x < W; x++) { mete(x); mete((H - 1) * W + x); } for (let y = 0; y < H; y++) { mete(y * W); mete(y * W + W - 1); }
  while (a < b) { const i = q[a++], x = i % W; if (x) mete(i - 1); if (x < W - 1) mete(i + 1); if (i >= W) mete(i - W); if (i < N - W) mete(i + W); }
  // huecos cerrados grandes del mismo fondo (el asa de un bolso)
  for (let s = 0; s < N; s++) if (!f[s] && dif(s) < 5) { const i0 = b; mete(s); let k = i0; while (k < b) { const i = q[k++], x = i % W; if (x) mete(i - 1); if (x < W - 1) mete(i + 1); if (i >= W) mete(i - W); if (i < N - W) mete(i + W); } if (b - i0 < N * .006) { for (let j = i0; j < b; j++) f[q[j]] = 2; b = i0; } }
  let n = 0; for (let i = 0; i < N; i++) if (f[i] !== 1) n++;
  if (n < N * .04 || n > N * .93) return null;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; let s = 0, t = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const X = x + u, Y = y + v; if (X >= 0 && Y >= 0 && X < W && Y < H) { t++; if (f[Y * W + X] !== 1) s++; } }
    const al = Math.min(1, Math.max(0, (s / t - .4) / .5)); if (al > 0 && al < 1) for (let j = 0; j < 3; j++) d[i * 4 + j] = (d[i * 4 + j] - med[j] * (1 - al)) / al; d[i * 4 + 3] = al * 255;
  }
  const o = lienzo(W, H); ctx(o).putImageData(im, 0, 0); return recorta(o);
}
function recorta(c) {
  const W = c.width, H = c.height, d = ctx(c).getImageData(0, 0, W, H).data, fx = new Uint32Array(W), fy = new Uint32Array(H);
  for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 40) { fx[i % W]++; fy[i / W | 0]++; }
  const lim = (v) => { let a = v.findIndex((n) => n > 1), b = v.length - 1; while (b > a && v[b] < 2) b--; return [a, b]; }, [x0, x1] = lim(fx), [y0, y1] = lim(fy);
  if (x0 < 0 || y0 < 0) return null; const o = lienzo(x1 - x0 + 1, y1 - y0 + 1); ctx(o).drawImage(c, -x0, -y0); return o;
}
export async function aBlob(c, entera, max = 900) {
  const k = Math.min(1, max / Math.max(c.width, c.height)), o = lienzo(Math.max(1, c.width * k | 0), Math.max(1, c.height * k | 0)), g = ctx(o); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, o.width, o.height);
  const b = await new Promise((r) => o.toBlob(r, entera ? 'image/jpeg' : 'image/webp', .9)); if (!b) throw Error('foto'); return b;
}
async function clasifica(c) {
  tipos ||= (async () => { const { ImageClassifier } = await import('./prueba/lib/vision_bundle.mjs'), b = new URL('./prueba/lib/vision_wasm_internal', import.meta.url).href; return ImageClassifier.createFromOptions({ wasmLoaderPath: b + '.js', wasmBinaryPath: b + '.wasm' }, { baseOptions: { modelAssetPath: new URL('./ia/tipos.tflite', import.meta.url).href }, maxResults: 12 }); })().catch((e) => { tipos = null; throw e; });
  const k = lienzo(320, 320), g = ctx(k), s = 290 / Math.max(c.width, c.height); g.fillStyle = '#fff'; g.fillRect(0, 0, 320, 320); g.drawImage(c, 160 - c.width * s / 2, 160 - c.height * s / 2, c.width * s, c.height * s);
  return (await tipos).classify(k).classifications[0].categories.map((x) => ({ n: x.categoryName, p: x.score }));
}
export function forma(c) {
  const S = 96, o = lienzo(S, S), g = ctx(o); g.drawImage(c, 0, 0, S, S); const d = g.getImageData(0, 0, S, S).data, v = (x, y) => d[(y * S + x) * 4 + 3] > 120;
  const hueco = (y) => { let a = 0, h = 0, run = 0, b = 0; for (let x = 0; x < S; x++) { if (v(x, y)) { if (a && run > 1) h = Math.max(h, run); a = 1; run = 0; b = x; } else run++; } return h; };
  let p = 0, q = 0; for (let y = 60; y < 92; y++) { const h = hueco(y); if (h > 1 && h < 55) p++; } for (let y = 6; y < 40; y++) if (hueco(y) > 12) q++;
  return { ar: c.width / c.height, piernas: p / 32, asa: q / 34 };
}
export async function reconoce(c, entera, joya) {
  const s = lienzo(90, 90), g = ctx(s); g.drawImage(c, entera ? -30 : 0, entera ? -30 : 0, entera ? 150 : 90, entera ? 150 : 90);
  if (joya) return { tipo: joya, color: metalDe(g.getImageData(0, 0, 90, 90).data), estampado: false };
  const col = analizaColor(g.getImageData(0, 0, 90, 90).data); let cats = [];
  try { cats = await Promise.race([clasifica(c), new Promise((_, ko) => setTimeout(() => ko(Error('tarda')), 20000))]); } catch (e) { console.warn('Sin reconocimiento:', e.message); }
  const tipo = entera && !cats.length ? 'camiseta' : tipoDe(cats, entera ? { ar: .9, piernas: 0, asa: 0 } : forma(c), col.color);
  if (tipo === 'vaquero' && col.color === 'gris') col.color = 'celeste';
  return { ...col, tipo };
}

// Cuántas veces girar un cuarto de vuelta para que quede de pie: la postura en la que mejor se reconoce.
const ROPA = /jersey|sweatshirt|cardigan|jean|trench|lab coat|gown|suit/;
export async function postura(c) {
  try { const n = []; for (let i = 0, k = c; i < 4; i++, k = gira(k)) { n.push((await clasifica(k)).reduce((a, x) => a + (ROPA.test(x.n) ? x.p : 0), 0)); if (!i && n[0] > .5) return 0; } const m = n.indexOf(Math.max(...n)); return m && n[m] > .4 && n[m] - n[0] > .2 ? m : 0; } catch (e) { console.warn('Sin postura:', e.message); return 0; }
}
