// Todo se guarda dentro del móvil (IndexedDB). Nada se envía.
export const MUESTRA = new URLSearchParams(location.search).has('muestra');
const ALM = ['prendas', 'armarios', 'guardados', 'ajustes'];
let db;
export const abre = () => new Promise((ok, ko) => {
  const r = indexedDB.open(MUESTRA ? 'vestidor-muestra' : 'vestidor', 1);
  r.onupgradeneeded = () => ALM.forEach((a) => r.result.createObjectStore(a, { keyPath: 'id' }));
  r.onsuccess = () => { db = r.result; db.onversionchange = () => db.close(); ok(); }; r.onerror = () => ko(r.error);
});
const op = (a, modo, fn) => new Promise((ok, ko) => { const t = db.transaction(a, modo), r = fn(t.objectStore(a)); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => ko(t.error || Error('No se pudo guardar')); });
export const todo = (a) => op(a, 'readonly', (s) => s.getAll());
export const pon = (a, v) => op(a, 'readwrite', (s) => s.put(v));
export const quita = (a, id) => op(a, 'readwrite', (s) => s.delete(id));
export const ajuste = async (id) => (await op('ajustes', 'readonly', (s) => s.get(id)))?.v;
export const ponAjuste = (id, v) => pon('ajustes', { id, v });
export const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* Copia de seguridad: una ficha con los datos y detrás todas las fotos seguidas. */
const MARCA = 'VESTIDOR1';
export async function copia() {
  const fotos = [], prendas = (await todo('prendas')).map(({ img, orig, pend, revisar, intentos, ...p }) => { fotos.push(img); return { ...p, _n: img.size, _t: img.type }; });
  const ficha = new Blob([JSON.stringify({ prendas, armarios: await todo('armarios'), guardados: await todo('guardados'), nombre: await ajuste('nombre') })]);
  return new Blob([MARCA, String(ficha.size).padStart(12, '0'), ficha, ...fotos], { type: 'application/octet-stream' });
}
export async function restaura(f, valida) {
  if (await f.slice(0, 9).text() !== MARCA) throw Error('formato');
  const n = +(await f.slice(9, 21).text()), d = JSON.parse(await f.slice(21, 21 + n).text()); let k = 21 + n;
  const prendas = []; for (const { _n, _t, ...p } of d.prendas) { if (k + _n > f.size) throw Error('incompleta'); prendas.push({ ...p, img: new Blob([await f.slice(k, k + _n).arrayBuffer()], { type: _t }) }); k += _n; }
  const armarios = d.armarios, ps = prendas.filter(valida);
  await new Promise((ok, ko) => { const t = db.transaction(ALM, 'readwrite'); t.oncomplete = ok; t.onerror = t.onabort = () => ko(t.error); ps.forEach((p) => t.objectStore('prendas').put(p)); armarios.forEach((a) => t.objectStore('armarios').put(a)); (d.guardados || []).forEach((g) => t.objectStore('guardados').put(g)); if (d.nombre) t.objectStore('ajustes').put({ id: 'nombre', v: d.nombre }); });
  return ps.length;
}
