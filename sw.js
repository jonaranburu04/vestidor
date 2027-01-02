// Cada vez que se cambie algo de la app hay que subir este número: así llega sola a los móviles.
const VERSION = '4';
const APP = 'app-' + VERSION, IA = 'ia-1';
const FIJOS = ['./', 'app.css', 'app.js', 'motor.js', 'datos.js', 'foto.js', 'recorte.js', 'manifest.webmanifest', 'fuente/instrument-sans.woff2', 'iconos/180.png', 'iconos/192.png'];
const raiz = new URL('./', location).href;
self.addEventListener('install', (e) => e.waitUntil(caches.open(APP).then((c) => c.addAll(FIJOS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== APP && n !== IA).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
// Estas cabeceras dejan usar varios núcleos del móvil a la vez: el fondo se quita bastante antes.
const sella = (r) => { if (!r || r.type === 'opaque' || !r.body) return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'require-corp'); h.set('Cross-Origin-Resource-Policy', 'same-origin'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(raiz)) return;
  const r = u.href.slice(raiz.length).split(/[?#]/)[0];
  if (r === '' || r === 'index.html') return e.respondWith(caches.open(APP).then((c) => c.match('./')).then((m) => m || fetch(e.request)).then(sella));
  if (FIJOS.includes(r)) return e.respondWith(caches.open(APP).then((c) => c.match(r)).then((m) => m || fetch(e.request)).then(sella));
  // Lo que usa el recorte pesa mucho: se descarga una vez y se queda en el móvil.
  if (r.startsWith('prueba/lib/') || r.startsWith('ia/')) e.respondWith(caches.open(IA).then(async (c) => { const m = await c.match(r); if (m) return m; const f = await fetch(e.request); if (f.status === 200) { const k = f.clone(); e.waitUntil(c.put(r, k).catch(() => {})); } return f; }).then(sella));
});
