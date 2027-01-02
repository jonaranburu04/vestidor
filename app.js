import * as M from './motor.js';
import * as B from './datos.js';
import * as F from './foto.js';
const { TIPOS, COLORES, OCASIONES, ZONAS, JOYAS, zona, esJoya } = M, { MUESTRA } = B;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const may = (t) => t[0].toUpperCase() + t.slice(1), min = (t) => t[0].toLowerCase() + t.slice(1);

/* ---------- iconos ---------- */
const I = {
  baja: 'M6 9.5l6 6 6-6', izq: 'M14.5 5.5L8 12l6.5 6.500', mas: 'M12 5v14M5 12h14', ok: 'M5 12.500l4.500 4.500L19 7.500', cruz: 'M6.500 6.500l11 11M17.500 6.500l-11 11',
  corazon: 'M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z',
  cambia: 'M19.500 11a7.600 7.600 0 0 0-13.700-3.500L4 9.500M4 5v4.500h4.500M4.500 13a7.600 7.600 0 0 0 13.700 3.500l1.800-2M20 19v-4.500h-4.500',
  azar: 'M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.700 0 2.900-1.200 3.900-2.800M13.500 9.700C14.500 8.200 15.700 7 17.500 7H21M18.500 4.500L21 7l-2.500 2.500M18.500 14.500L21 17l-2.500 2.500',
  armario: 'M7.500 3h9A3.500 3.500 0 0 1 20 6.500v9a3.500 3.500 0 0 1-3.500 3.500h-9A3.500 3.500 0 0 1 4 15.500v-9A3.500 3.500 0 0 1 7.500 3zM12 3v16M9.500 10v2M14.500 10v2M7 19v2M17 19v2',
  percha: 'M12 9.500V8.200c1.600-.3 2.300-1.300 2.300-2.400A2.300 2.300 0 0 0 9.700 5.800M12 9.500l8.600 6.300c1.100.9.500 2.700-.9 2.700H4.300c-1.400 0-2-1.800-.9-2.700z',
  joyero: 'M7.500 4h9l4 5-8.500 11L3.500 9zM3.500 9h17M9.500 9l2.500 10.500L14.500 9 12 4z',
  guardados: 'M6.500 4h11v16L12 15.800 6.500 20z', lapiz: 'M5 19l.8-3.800L16 5l3 3L8.800 18.200zM13.800 7.200l3 3',
  ajustes: 'M4 7.500h9M17 7.500h3M4 16.500h3M11 16.500h9M15 5.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 14.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  camara: 'M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 0 1 1 1v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18V9a1 1 0 0 1 1-1zM12 9.900a3.400 3.400 0 1 0 0 6.800 3.400 3.400 0 0 0 0-6.800z',
  galeria: 'M6.500 4.500h11a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zM4 16l4.500-4.500 4 4 2.500-2.500 5 4.500M15.500 7.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z',
  lavar: 'M6.500 3.500h11A1.500 1.500 0 0 1 19 5v14a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19V5a1.500 1.500 0 0 1 1.500-1.500zM12 9.200a4.300 4.300 0 1 0 0 8.600 4.300 4.300 0 0 0 0-8.600zM8 6.300h2M8.200 14c2.500-1.500 5 1.300 7.600-.4',
  compartir: 'M12 14V3.500M8.500 6.500L12 3l3.500 3.500M8 10H6.500A1.500 1.500 0 0 0 5 11.500v7A1.500 1.500 0 0 0 6.500 20h11a1.500 1.500 0 0 0 1.500-1.500v-7a1.500 1.500 0 0 0-1.500-1.500H16',
  entra: 'M12 4v11M8 11.500l4 4 4-4M5 19.500h14', sitio: 'M12 20.500s-6.500-5.600-6.500-10.700a6.500 6.500 0 0 1 13 0c0 5.100-6.500 10.700-6.500 10.700zM12 7.500a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600z', gira: 'M19.500 12A7.500 7.500 0 1 1 17 6.400L19.500 8.500M19.500 4v4.500H15', quita: 'M6 12h12', menu: 'M12 5.500v.01M12 12v.01M12 18.500v.01',
  nube: 'M7 18h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.200 11.100 3.500 3.500 0 0 0 7 18z', sol: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M18.400 5.600l-1.100 1.100M6.700 17.300l-1.100 1.100', lluvia: 'M7 15h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.200 8.100 3.500 3.500 0 0 0 7 15zM8.500 18l-.8 2M12.500 18l-.8 2M16.500 18l-.8 2', luna: 'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z',
  Diario: 'M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3', Trabajo: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', Cena: 'M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v6M8.5 20h7', Fiesta: 'M12 3l2.2 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200z', Deporte: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',
};
const ic = (n, t = 22, g = 1.8, r = 'none') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${r}" stroke="currentColor" stroke-width="${n === 'menu' ? 3 : g}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;

/* ---------- estado ---------- */
const S = { prendas: [], armarios: [], guardados: [], nombre: '', arm: '', ocas: 'Diario', hoy: null, ciudad: null, tiempo: null, filtro: 'todo', copia: 0 };
const vistas = {}; // prendas ya enseñadas al cambiar cada zona
const dia = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };
const armario = () => S.armarios.find((a) => a.id === S.arm) || S.armarios[0];
const mias = () => S.prendas.filter((p) => p.armario === S.arm);
const prenda = (id) => S.prendas.find((p) => p.id === id);
const urls = new Map();
const url = (p) => { let u = urls.get(p.id); if (!u || u.b !== p.img) { if (u) URL.revokeObjectURL(u.u); u = { b: p.img, u: URL.createObjectURL(p.img) }; urls.set(p.id, u); } return u.u; };
const img = (p, alt = '') => `<img src="${url(p)}" alt="${esc(alt)}" draggable="false"${p.entera ? ' class="entera"' : ''}>`;
const ctx = (o = S.ocas) => ({ temp: M.tempDe(S.tiempo), lluvia: S.tiempo?.lluvia, sol: S.tiempo?.sol, ocasion: o });
let reloj; function avisa(t, ms = 3200) { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove('ver'), ms); }
const falla = (e) => { console.error(e); avisa(e?.name === 'QuotaExceededError' ? 'El móvil no tiene espacio. Libera un poco y vuelve a intentarlo.' : 'No se ha podido guardar. Vuelve a intentarlo.', 4500); };

/* ---------- moverse ---------- */
let N = { v: 'conjuntos' }, vuelve = null;
const calla = () => $('#aviso').classList.remove('ver');
function ir(n) { calla(); history.pushState(n, ''); N = n; pinta(); }
function cambiaA(n) { history.replaceState(n, ''); N = n; pinta(); }
const atras = (k = 1) => new Promise((r) => { vuelve = r; history.go(-k); });
addEventListener('popstate', (e) => { N = e.state || { v: 'conjuntos' }; if ((N.v === 'foto' && !X) || (N.v === 'ficha' && !E)) { N = { v: 'armario' }; history.replaceState(N, ''); } pinta(); const r = vuelve; vuelve = null; r?.(); });
const hoja = (h, mas = {}) => ir({ ...N, ...mas, h });
let ultima = '', ultimaHoja = '', foco;
function pinta(forzado) {
  const k = N.v + (N.id || ''), nueva = k !== ultima;
  if (nueva || forzado !== 'hoja') { if (nueva && ultima === 'armario') alto = scrollY; $('#app').innerHTML = VISTAS[N.v](); if (nueva) scrollTo(0, N.v === 'armario' ? alto : 0); ultima = k; PUESTA[N.v]?.(); }
  const H = $('#hoja');
  if (N.h) {
    if (!ultimaHoja) foco = document.activeElement?.dataset?.a; const s = $('.hoja')?.scrollTop;
    H.className = ultimaHoja === N.h ? 'quieta' : ''; H.innerHTML = `<button class="velo" data-a="cierra" aria-label="Cerrar"></button><div class="hoja" role="dialog" aria-modal="true" tabindex="-1">${HOJAS[N.h]()}</div>`;
    $('#app').inert = true; document.body.style.overflow = 'hidden'; if (ultimaHoja === N.h) $('.hoja').scrollTop = s; else $('.hoja').focus({ preventScroll: true });
  } else if (ultimaHoja) { H.innerHTML = ''; $('#app').inert = false; document.body.style.overflow = ''; if (foco) $(`#app [data-a="${foco}"]`)?.focus({ preventScroll: true }); }
  ultimaHoja = N.h || '';
}
let alto = 0;

/* ---------- conjunto de ahora ---------- */
const clave = () => S.arm + '|' + S.ocas;
const ids = (c) => Object.fromEntries(Object.entries(c).filter((x) => x[1]).map(([z, p]) => [z, p.id]));
const fijaHoy = (c) => { S.hoy.m[clave()] = ids(c); B.ponAjuste('hoy', S.hoy).catch(console.error); return c; };
function conjunto() {
  if (S.hoy?.fecha !== dia()) S.hoy = { fecha: dia(), m: {} };
  const g = S.hoy.m[clave()], ps = mias(), c = {}; let faltan = !g;
  for (const z in g) { const p = prenda(g[z]); if (p && p.armario === S.arm && !p.lavar && zona(p) === z) c[z] = p; else faltan = true; }
  if (!faltan && (c.vestido || (c.arriba && c.abajo))) return c;
  if (c.vestido) { delete c.arriba; delete c.abajo; }
  const n = M.propone(ps, ctx(), { fijas: c }); return n && fijaHoy(n);
}
const firma = (c) => Object.values(ids(c)).sort().join();
const guardado = (c) => S.guardados.find((g) => Object.values(g.ids).sort().join() === firma(c));

/* ---------- pantallas ---------- */
const barra = () => `<nav class="barra" aria-label="Secciones"><button data-a="tab" data-v="armario"${N.v === 'armario' ? ' aria-current="page"' : ''}>${ic('armario', 24, N.v === 'armario' ? 2.1 : 1.6)}Armario</button><button class="mas" data-a="mas" aria-label="Añadir prenda"><span style="display:grid;place-items:center">${ic('mas', 28, 2)}</span></button><button data-a="tab" data-v="conjuntos"${N.v !== 'armario' ? ' aria-current="page"' : ''}>${ic('percha', 24, N.v !== 'armario' ? 2.1 : 1.6)}Conjuntos</button></nav>`;
const ORDEN = ['vestido', 'arriba', 'abajo', 'zapatos', 'bolso', 'abrigo', 'accesorio', ...JOYAS];
const CORTO = { zapatos: 'Zapatos', bolso: 'Bolso', abrigo: 'Abrigo', accesorio: 'Accesorio', anillo: 'Anillo', pendientes: 'Pendientes', colgante: 'Colgante' };
const QUE = { arriba: 'la parte de arriba', abajo: 'la parte de abajo', vestido: 'el vestido', abrigo: 'el abrigo', zapatos: 'los zapatos', bolso: 'el bolso', accesorio: 'el accesorio', anillo: 'el anillo', pendientes: 'los pendientes', colgante: 'el colgante' };
const puesta = (c, z, boton) => c[z] ? (boton ? `<button class="puesta z-${z}" data-a="elige" data-z="${z}" aria-label="${esc(c[z].nombre)}: elegir otra del armario">${img(c[z])}</button>` : `<span class="puesta z-${z}">${img(c[z])}</span>`) : '';
const puestas = (c, boton) => { const j = JOYAS.filter((z) => c[z]); return ['abrigo', 'abajo', 'arriba', 'vestido', 'bolso', 'zapatos', 'accesorio'].map((z) => puesta(c, z, boton)).join('') + (j.length ? `<div class="joyas">${j.map((z) => puesta(c, z, boton)).join('')}</div>` : ''); };
const modoEscena = (c) => (c.abrigo ? ' capa' : '') + (JOYAS.some((z) => c[z]) ? ' conJoyas' : '');
function textoTiempo() {
  if (!S.ciudad) return `${ic('sitio', 18)}Poner mi ciudad`; if (!S.tiempo) return `${ic('nube', 18)}${esc(S.ciudad.nombre)}`;
  return `${ic(S.tiempo.icono, 18)}${Math.round(S.tiempo.grados)}° ${esc(S.tiempo.texto)}`;
}
const saludo = (c) => `<div class="saludo${S.nombre.length > 8 ? ' largo' : ''}"><h1>Hola,<br>${esc(S.nombre)}</h1><button class="tiempo" data-a="ciudad">${textoTiempo()}</button>${c ? `<button class="otro" data-a="otro">Otro conjunto ${ic('cambia', 17, 2)}</button>` : ''}</div>`;
const GIRO = '<span class="girando"><i></i></span>';
const cofre = (L) => `<button class="cofre" data-a="joyero"><span><b>Joyero</b><small>${L.length ? (L.length === 1 ? '1 joya' : L.length + ' joyas') : 'Anillos, pendientes y colgantes'}</small></span><span class="cofrehuecos">${[0, 1, 2].map((i) => `<i>${L[i] ? img(L[i]) : ''}</i>`).join('')}</span></button>`;
const VISTAS = {
  joyero() {
    const L = mias().filter(esJoya).sort((a, b) => b.creada - a.creada);
    return `<header class="titulo azul"><button class="redondo" data-a="atras" aria-label="Volver">${ic('izq')}</button><div><h1>Joyero</h1><p>${esc(armario().nombre)}</p></div></header><div class="bandejas">${JOYAS.map((z) => { const J = L.filter((p) => zona(p) === z); return `<section><h2>${ZONAS[z]}</h2><div class="bandeja">${J.map((p) => `<button data-a="prenda" data-id="${esc(p.id)}" aria-label="${esc(p.nombre)}">${img(p)}${p.pend ? GIRO : p.revisar ? '<span class="marca nueva">Revisar</span>' : ''}</button>`).join('')}<button class="nuevo" data-a="masJoya" data-t="${z}" aria-label="Añadir ${ZONAS[z].toLowerCase()}">${ic('mas', 24, 1.8)}</button>${'<i></i>'.repeat((3 - (J.length + 1) % 3) % 3)}</div></section>`; }).join('')}</div><div class="pie" style="height:calc(24px + var(--abajo))"></div>`;
  },
  conjuntos() {
    const c = conjunto(), ps = mias(), g = c && guardado(c);
    const tope = `<div class="tope"><button class="armario" data-a="armarios" aria-label="Cambiar de armario, ahora ${esc(armario().nombre)}"><span>${esc(armario().nombre)}</span>${ic('baja', 18, 2)}</button>${S.guardados.length ? `<button class="redondo" data-a="guardados" aria-label="Conjuntos guardados">${ic('guardados')}</button>` : ''}${c ? `<button class="redondo" data-a="guarda" aria-pressed="${!!g}" aria-label="Guardar este conjunto">${ic('corazon', 22, 1.8, g ? 'currentColor' : 'none')}</button>` : ''}</div>`;
    if (!c) {
      const hay = (z) => ps.some((p) => zona(p) === z), lavan = ps.some((p) => p.lavar) && hay('arriba') && hay('abajo'), paso = (si, t) => `<li class="${si ? 'si' : ''}"><i>${si ? ic('ok', 15, 2.6) : ''}</i>${t}</li>`;
      return `<section class="portada azul">${tope}<div class="escena">${saludo()}<div class="vacio">${lavan ? '<p>Lo que necesito para un conjunto está para lavar. En la ficha de cada prenda puedes decirme que ya está limpia.</p>' : `<p>Mete algo de ropa en ${esc(armario().nombre)} y te propongo el primer conjunto.</p><ul class="pasos">${paso(hay('arriba') || hay('vestido'), 'Algo de arriba, o un vestido')}${paso(hay('abajo') || hay('vestido'), 'Algo de abajo')}${paso(hay('zapatos'), 'Unos zapatos')}</ul>`}</div></div></section><div style="padding:22px 16px"><button class="boton" style="width:100%" data-a="${lavan ? 'tab' : 'mas'}" data-v="armario">${lavan ? 'Ver el armario' : 'Añadir una prenda'}</button></div><div class="pie"></div>${barra()}`;
    }
    const zs = ORDEN.filter((z) => c[z]), huecos = Object.keys(CORTO).filter((z) => !c[z] && ps.some((p) => zona(p) === z));
    return `<section class="portada azul">${tope}<div class="escena${modoEscena(c)}">${puestas(c, 1)}${saludo(c)}</div></section>
<div class="ocasiones" role="group" aria-label="Ocasión">${OCASIONES.map((o) => `<button data-a="ocasion" data-o="${o}" aria-pressed="${S.ocas === o}"><span>${ic(o, 26, 1.7)}</span>${o}</button>`).join('')}</div>
<div class="fila"><h2>Cambia una prenda</h2><button class="enlace" data-a="sorpresa">${ic('azar', 18)}Sorpréndeme</button></div>
<div class="cambios">${zs.map((z) => `<button class="cambio" data-a="cambia" data-z="${z}" aria-label="Cambiar ${QUE[z]} por otra opción">${img(c[z])}<i>${ic('cambia', 16, 2.1)}</i></button>`).join('')}${huecos.map((z) => `<button class="cambio hueco" data-a="elige" data-z="${z}" aria-label="Añadir ${QUE[z]}">${ic('mas', 20, 2)}${CORTO[z]}</button>`).join('')}</div><div class="pie"></div>${barra()}`;
  },
  armario() {
    const todas = mias().sort((a, b) => b.creada - a.creada), ps = todas.filter((p) => !esJoya(p)), jo = todas.filter(esJoya), zs = Object.keys(ZONAS).filter((z) => ps.some((p) => zona(p) === z)); if (S.filtro !== 'todo' && !zs.includes(S.filtro)) S.filtro = 'todo';
    const L = S.filtro === 'todo' ? ps : ps.filter((p) => zona(p) === S.filtro);
    return `<header class="cabeza azul"><div><p>El Vestidor de ${esc(S.nombre)}</p><button class="armario" data-a="armarios" aria-label="Cambiar de armario, ahora ${esc(armario().nombre)}"><span>${esc(armario().nombre)}</span>${ic('baja', 20, 2)}</button></div><button class="redondo" data-a="ajustes" aria-label="Ajustes">${ic('ajustes')}</button></header>
${zs.length ? `<div class="filtros" role="group" aria-label="Tipo de prenda">${['todo', ...zs].map((z) => `<button data-a="filtro" data-z="${z}" aria-pressed="${S.filtro === z}">${z === 'todo' ? 'Todo' : ZONAS[z]}</button>`).join('')}</div><div class="rejilla">${S.filtro === 'todo' ? cofre(jo) : ''}${L.map((p) => `<button class="tarjeta${p.lavar ? ' lavando' : ''}" data-a="prenda" data-id="${esc(p.id)}"><span class="foto">${img(p)}</span>${p.pend ? GIRO : p.revisar ? '<span class="marca nueva">Revisar</span>' : p.lavar ? '<span class="marca">Para lavar</span>' : ''}<b>${esc(p.nombre)}</b></button>`).join('')}</div>` : `<div class="nada"><h2>Aquí irá tu ropa</h2><p>Haz una foto a una prenda y la guardo sin el fondo.</p><button class="boton" data-a="mas">Añadir la primera</button></div><div class="rejilla">${cofre(jo)}</div>`}<div class="pie" style="height:calc(var(--barra) + 50px)"></div>${barra()}`;
  },
  prenda() {
    const p = prenda(N.id); if (!p) return ''; const con = M.combinaCon(S.prendas.filter((q) => q.armario === p.armario), p);
    return `<section class="grande azul"><div class="tope"><button class="redondo blanco" data-a="atras" aria-label="Volver">${ic('izq')}</button><button class="redondo blanco" data-a="edita" aria-label="Editar">${ic('lapiz')}</button></div>${img(p, p.nombre)}</section><div class="cuerpo"><div><h1>${esc(p.nombre)}</h1><p>${esc(p.ocasiones.join(', ') || 'Sin ocasión')}</p></div>
${con.length ? `<div><h2>Combina con</h2><div class="cuatro">${con.map((q) => `<button data-a="prenda" data-id="${esc(q.id)}" aria-label="${esc(q.nombre)}">${img(q)}</button>`).join('')}</div></div>` : ''}
${esJoya(p) ? '' : `<button class="interruptor" role="switch" aria-checked="${!!p.lavar}" data-a="lavar">${ic('lavar', 24)}<span>Está para lavar<small>No saldrá en los conjuntos. Vuelve sola a los 4 días.</small></span><i></i></button>`}
${p.revisar ? `<div class="revisa"><h2>${p.entera ? 'No he podido quitarle el fondo' : '¿Ha quedado bien?'}</h2><div class="par"><button class="boton linea" data-a="retoca">${p.entera ? 'Volver a probar' : 'Retocar'}</button><button class="boton" data-a="visto">${p.entera ? 'Dejarla así' : 'Sí, está bien'}</button></div></div>` : ''}${p.entera && !p.revisar ? '<button class="boton durazno" data-a="quitaFondo">Quitar el fondo</button>' : ''}<div class="par"><button class="boton linea" data-a="otraFoto">Cambiar foto</button><button class="boton" data-a="conEsta">Hacer conjunto</button></div></div>`;
  },
  guardados() {
    const L = S.guardados.filter((g) => Object.values(g.ids).some(prenda)).sort((a, b) => b.creado - a.creado);
    return `<header class="titulo azul"><button class="redondo" data-a="atras" aria-label="Volver">${ic('izq')}</button><h1>Conjuntos guardados</h1></header>${L.length ? `<div class="rejilla">${L.map((g) => { const c = Object.fromEntries(Object.entries(g.ids).map(([z, id]) => [z, prenda(id)]).filter((x) => x[1])); return `<button class="tarjeta" data-a="ponte" data-id="${esc(g.id)}"><span class="mini${modoEscena(c)}">${puestas(c)}</span><b>${esc(g.ocasion || 'Sorpresa')}</b></button>`; }).join('')}</div>` : '<div class="nada"><p>Todavía no has guardado ninguno. Toca el corazón cuando un conjunto te guste.</p></div>'}<div class="pie"></div>`;
  },
  foto() {
    const pr = X.estado === 'previa';
    return `<header class="titulo azul"><button class="redondo" data-a="atras" aria-label="Volver">${ic('izq')}</button><h1>${pr ? 'Así queda' : 'Quitar el fondo'}</h1></header><div class="cuerpo" style="gap:14px">
${pr ? `<div class="tarjeta" style="padding:7px"><span class="foto" style="margin:0;aspect-ratio:1;padding:24px"><img id="sale" alt="Prenda recortada"></span></div><button class="boton" data-a="usar">Usar esta</button><button class="enlace centro" data-a="gira">${ic('gira', 18)}Girarla si no está de pie</button><div class="par"><button class="boton linea" data-a="repite">Repetir la foto</button><button class="boton linea" data-a="deGaleria">Elegir de la galería</button></div><p class="nota">¿No te convence? Busca la prenda con Google Lens, guarda la foto de la tienda y elígela de la galería. Mejor sin modelo.</p>` : ''}
<p id="ayuda">${X.ayuda}</p><div class="fotoarea" id="area"><canvas id="lona" aria-label="Tu foto"></canvas><canvas id="capa" hidden></canvas></div>
${pr ? `${X.fix ? `<div class="par"><button class="boton linea" data-a="sobra" aria-pressed="${X.modo === 'no'}">Esto sobra</button><button class="boton linea" data-a="falta" aria-pressed="${X.modo === 'si'}">Falta esto</button></div>` : ''}<button class="enlace centro" data-a="afina">No ha cogido la prenda: señalarla yo</button>` : ''}${X.fallo ? '<button class="boton linea" data-a="copiaDatos">Copiar los datos del fallo</button>' : ''}<button class="enlace centro" data-a="entera">Usar la foto con su fondo</button></div>`;
  },
  ficha() {
    const sel = (si) => `aria-pressed="${!!si}"`;
    return `<section class="grande azul" style="height:clamp(230px,34dvh,320px)"><div class="tope"><button class="redondo blanco" data-a="atras" aria-label="Volver">${ic('izq')}</button></div><img src="${E.url}" alt=""${E.entera ? ' class="entera"' : ''}></section><div class="cuerpo"><label><span class="campo">Nombre</span><input class="texto" id="nom" maxlength="40" autocomplete="off" enterkeyhint="done" value="${esc(E.nombre)}"></label>
${grupos().map(([z, n, ts]) => `<div><h2>${E.todos ? n : 'Qué es'}</h2><div class="fichas">${ts.map(([t, d]) => `<button data-a="tipo" data-t="${t}" ${sel(E.tipo === t)}>${d.n}</button>`).join('')}${E.todos ? '' : '<button data-a="todos" style="background:none;text-decoration:underline;text-underline-offset:4px">Es otra cosa</button>'}</div></div>`).join('')}
<div><h2>${esJoya(E) ? 'Metal o color' : 'Color'}: ${COLORES[E.color].m}</h2><div class="colores">${Object.entries(COLORES).sort((a, b) => esJoya(E) ? !!b[1].metal - !!a[1].metal : 0).map(([k, c]) => `<button data-a="color" data-c="${k}" ${sel(E.color === k)} aria-label="${may(c.m)}"><i style="background:${c.h}"></i></button>`).join('')}</div></div>
${esJoya(E) ? '' : `<button class="interruptor" role="switch" aria-checked="${E.estampado}" data-a="estampado"><span>Estampada<small>Rayas, flores o dibujos</small></span><i></i></button>`}
<div><h2>Para qué te la pones</h2><div class="fichas">${OCASIONES.map((o) => `<button data-a="eoc" data-o="${o}" ${sel(E.ocasiones.includes(o))}>${o}</button>`).join('')}</div></div>
${esJoya(E) || TIPOS[E.tipo].z === 'bolso' ? '' : `<div><h2>Cuánto abriga</h2><div class="fichas">${['Fresca', 'Entretiempo', 'Abrigada'].map((n, i) => `<button data-a="abriga" data-n="${i + 1}" ${sel(E.abriga === i + 1)}>${n}</button>`).join('')}</div></div>`}
${S.armarios.length > 1 ? `<div><h2>En qué armario está</h2><div class="fichas">${S.armarios.map((a) => `<button data-a="earm" data-id="${esc(a.id)}" ${sel(E.armario === a.id)}>${esc(a.nombre)}</button>`).join('')}</div></div>` : ''}
<button class="boton" data-a="guardaPrenda">${E.nueva ? 'Guardar en mi vestidor' : 'Guardar cambios'}</button>${E.nueva ? '' : '<button class="peligro" data-a="borraPrenda">Eliminar esta prenda</button>'}</div>`;
  },
  primera() {
    if (P.paso === 'instala') {
      const ios = P.ios;
      return `<section class="primera azul"><img src="iconos/192.png" alt=""><h1>Primero, ponla en tu pantalla de inicio</h1><p>Así se abre como una app, con su icono y a pantalla completa. Hazlo antes de meter ropa.</p>${P.pide ? '' : `<ol>${(ios ? [['compartir', 'Pulsa Compartir en Safari. Si no lo ves, está dentro de los tres puntos.'], ['mas', 'Elige «Añadir a pantalla de inicio».'], ['ok', 'Deja activado «Abrir como app web», si aparece, y pulsa Añadir.']] : [['menu', 'Abre el menú del navegador.'], ['entra', 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».'], ['ok', 'Ábrela desde su icono.']]).map(([i, t]) => `<li>${ic(i, 24)}${t}</li>`).join('')}</ol>`}<div class="abajo">${P.pide ? '<button class="boton durazno" data-a="instala">Instalar</button>' : ''}<button class="enlace" data-a="sinInstalar">Seguir sin instalar</button></div></section>`;
    }
    return `<form class="primera azul" id="alta"><img src="iconos/192.png" alt=""><h1>El Vestidor de…</h1><label><span class="campo">Tu nombre</span><input class="texto" name="n" required maxlength="16" autocomplete="off" value="Angela"></label><label><span class="campo">Tu primer armario</span><input class="texto" name="a" required maxlength="24" autocomplete="off" value="Mi casa"></label><p>Después podrás añadir más.</p><div class="abajo"><button class="boton durazno">Empezar</button></div></form>`;
  },
};
const PUESTA = { foto: dibujaFoto };
const grupos = () => { const de = (...z) => Object.entries(TIPOS).filter((t) => z.includes(t[1].z)), j = ['joyas', 'Joyas', de(...JOYAS)]; if (!E.todos) return [esJoya(E) ? j : ['', '', de(TIPOS[E.tipo].z)]]; return [...Object.entries(ZONAS).filter(([z]) => !JOYAS.includes(z)).map(([z, n]) => [z, n, de(z)]), j]; };
const opcion = (a, i, t, s, x = '') => `<button class="opcion" data-a="${a}" ${x}>${ic(i, 24)}<span>${t}${s ? `<small>${s}</small>` : ''}</span></button>`;
const HOJAS = {
  mas: () => `<h2>${N.para ? 'Cambiar foto' : N.joya ? 'Añadir ' + { anillo: 'un anillo', pendientes: 'unos pendientes', colgante: 'un colgante' }[N.joya] : 'Añadir prenda'}</h2><p>${N.para ? 'Conserva su nombre y sus datos.' : N.joya ? 'Ponla sobre un papel liso que contraste, de cerca y con buena luz.' : `Se guarda en ${esc(armario().nombre)}, recortada y sin fondo.`}</p>${opcion('camara', 'camara', 'Hacer una foto', N.joya ? 'De cerca y sin sombras' : 'Entera, con margen y luz de día')}${opcion('galeria', 'galeria', 'Elegir de la galería', N.para ? 'Tuya o de la web de la tienda' : 'Puedes elegir varias a la vez')}`,
  armarios: () => `<h2>Mis armarios</h2><p>Los conjuntos salen del armario elegido.</p>${S.armarios.map((a) => { const n = S.prendas.filter((p) => p.armario === a.id).length; return `<div class="linea2">${opcion('ponArmario', 'armario', esc(a.nombre), n === 1 ? '1 prenda' : n + ' prendas', `data-id="${esc(a.id)}" aria-pressed="${a.id === S.arm}"`)}<button class="redondo" data-a="nombraArmario" data-id="${esc(a.id)}" aria-label="Editar ${esc(a.nombre)}">${ic('lapiz')}</button></div>`; }).join('')}<button class="opcion sola" data-a="nuevoArmario">${ic('mas', 24, 2)}<span>Añadir armario</span></button>`,
  unArmario: () => { const a = S.armarios.find((x) => x.id === N.arm); return `<h2>${a ? 'Editar armario' : 'Nuevo armario'}</h2><form id="fArmario" style="display:grid;gap:12px"><label><span class="campo">Nombre</span><input class="texto" name="a" required maxlength="24" autocomplete="off" placeholder="Casa de mis padres" value="${esc(a?.nombre)}"></label><button class="boton">${a ? 'Guardar' : 'Añadir'}</button></form>${a && S.armarios.length > 1 ? '<button class="peligro" data-a="borraArmario">Eliminar armario</button>' : ''}`; },
  elige() {
    const c = conjunto() || {}, cuerpo = N.z === 'arriba' || N.z === 'vestido', L = M.candidatas(mias(), N.z, c, ctx()), a = c[N.z], opc = a && !['arriba', 'abajo', 'vestido'].includes(N.z);
    return `<h2>Elige ${QUE[N.z]}</h2><p>De ${esc(armario().nombre)}. Primero, lo que mejor va con lo demás${S.ocas ? ' para ' + { Diario: 'diario', Trabajo: 'trabajar', Cena: 'una cena', Fiesta: 'una fiesta', Deporte: 'hacer deporte' }[S.ocas] : ''}.</p>
${cuerpo && mias().some((p) => zona(p) === 'vestido') ? `<div class="fichas">${['arriba', 'vestido'].map((z) => `<button data-a="eligeZona" data-z="${z}" aria-pressed="${N.z === z}" style="${N.z === z ? '' : 'background:var(--hueso)'}">${ZONAS[z]}</button>`).join('')}</div>` : ''}
${L.length ? `<div class="tres">${L.map((p) => `<button class="pieza${p.lavar ? ' lavando' : ''}" data-a="escoge" data-id="${esc(p.id)}" aria-pressed="${p.id === a?.id}"><span class="foto">${img(p)}</span>${p.lavar ? '<span class="marca">Para lavar</span>' : ''}${esc(p.nombre)}</button>`).join('')}</div>` : '<p>Todavía no tienes nada de este tipo aquí.</p>'}
${a ? `<div style="display:grid;gap:8px;margin-top:8px">${opcion('cambiaHoja', 'cambia', 'Que la app ponga otra')}${JOYAS.includes(N.z) ? '' : opcion('aLavar', 'lavar', esc(a.nombre) + ' está para lavar', 'La quito del conjunto y pongo otra')}${opc ? opcion('sinEsto', 'quita', 'Ir sin ' + CORTO[N.z].toLowerCase()) : ''}</div>` : ''}`;
  },
  ciudad: () => `<h2>¿Dónde estás?</h2><p>Solo la uso para mirar el tiempo que hace.</p><form id="fCiudad" style="display:grid;gap:12px"><input class="texto" name="c" required autocomplete="off" aria-label="Ciudad" placeholder="Escribe tu ciudad" value="${esc(S.ciudad?.gps ? '' : S.ciudad?.nombre)}"><button class="boton">Buscar</button></form><div id="sitios" style="display:grid;gap:8px"></div>${opcion('ubica', 'sitio', 'Usar mi ubicación')}`,
  ajustes: () => `<h2>Ajustes</h2>${opcion('verNombre', 'lapiz', 'Nombre', esc(S.nombre))}${opcion('ciudad', 'sitio', 'Ciudad', esc(S.ciudad?.nombre || 'Sin poner'))}${opcion('copia', 'compartir', 'Guardar una copia', S.copia ? 'Última: ' + new Date(S.copia).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' }) : 'Por si cambias o pierdes el móvil')}${opcion('recupera', 'entra', 'Recuperar una copia', 'Añade la ropa de ese archivo a la que ya tienes')}${S.diag ? opcion('copiaDatos', 'galeria', 'Copiar datos del recorte', 'Por si algo falla con las fotos') : ''}<p class="nota" style="margin-top:6px">Tu ropa y tus fotos están solo en este móvil. ${MUESTRA ? 'Esta es la versión con ropa de ejemplo.' : 'Si borras la app, se borran también.'} El tiempo es de Open-Meteo.</p>`,
  nombre: () => `<h2>¿Cómo te llamas?</h2><form id="fNombre" style="display:grid;gap:12px"><input class="texto" name="n" aria-label="Nombre" required maxlength="16" autocomplete="off" value="${esc(S.nombre)}"><button class="boton">Guardar</button></form>`,
  copiaLista: () => `<h2>Tu copia está lista</h2><p>${S.prendas.length} prendas. Guárdala fuera del móvil, por ejemplo en iCloud o en Drive.</p><button class="boton" data-a="llevaCopia">Guardar el archivo</button>`,
  borra: () => `<h2>¿Eliminar esta prenda?</h2><p>${esc(prenda(N.id)?.nombre)} desaparece del vestidor y de tus conjuntos guardados.</p><div class="par"><button class="boton linea" data-a="cierra">Conservarla</button><button class="boton" style="background:var(--granate)" data-a="borraYa">Eliminar</button></div>`,
  borrador: () => `<h2>Se quedó una foto a medias</h2><p>La app se cerró mientras recortaba. ¿Qué hago con ella?</p>${opcion('bReintenta', 'cambia', 'Volver a intentarlo')}${opcion('bEntera', 'galeria', 'Usarla sin recortar')}${opcion('bFuera', 'cruz', 'Descartarla')}`,
};

/* ---------- foto ---------- */
let X = null, E = null, P = {};
async function empiezaFoto(blob, para, joya = para && esJoya(prenda(para)) ? prenda(para).tipo : undefined) {
  try { X = { blob, para, joya, lona: await F.abreFoto(blob), estado: 'toca', ayuda: '', giros: 0 }; } catch { X = null; return avisa('No puedo abrir esa foto. Prueba con otra.'); }
  let liso; try { liso = F.fondoLiso(X.lona); } catch (e) { console.warn(e); }
  if (liso) Object.assign(X, { estado: 'previa', base: liso, sale: liso, ayuda: 'La foto que has elegido:' });
  N.v === 'foto' ? pinta() : ir({ v: 'foto' });
  const lona = X.lona; if (!liso) return recorta(() => F.sola(lona, joya));
}
function dibujaFoto() {
  const c = $('#lona'), k = $('#capa'); c.width = X.lona.width; c.height = X.lona.height; c.getContext('2d').drawImage(X.lona, 0, 0);
  if (X.capa) { k.width = X.capa.width; k.height = X.capa.height; k.getContext('2d').drawImage(X.capa, 0, 0); k.hidden = false; }
  if (X.estado === 'previa') $('#sale').src = X.sale.toDataURL('image/png');
  $('#area').onclick = tocaFoto;
}
function tocaFoto(e) {
  if (X.ocupada || (X.estado === 'previa' && !X.modo)) return; const r = $('#area').getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, c = X.lona, x = Math.min(c.width - 1, fx * c.width | 0), y = Math.min(c.height - 1, fy * c.height | 0), m = X.modo;
  $('#area').insertAdjacentHTML('beforeend', `<i class="punto" style="left:${fx * 100}%;top:${fy * 100}%"></i>`);
  return recorta(() => m ? F.corrige(x, y, m === 'si') : F.toca(c, x, y, X.joya));
}
const gira4 = (c, n) => { for (let i = 0; i < n % 4; i++) c = F.gira(c); return c; };
const apunta = (d) => { S.diag = `${d}\nVersión 4 · ${F.hilos()} núcleos · ${new Date().toLocaleString('es-ES')}\n${navigator.userAgent}\nMemoria: ${navigator.deviceMemory || '?'} GB`; B.ponAjuste('diag', S.diag).catch(() => {}); };
async function recorta(fn) {
  const yo = X, t0 = Date.now(), suelta = !yo.para && !yo.modo; yo.ocupada = true; yo.fallo = false; if (N.v !== 'foto') return;
  $('#area').insertAdjacentHTML('beforeend', '<div class="espera" role="status"><i></i><span></span>' + (suelta ? '<button class="boton durazno" data-a="sigue">Añadir otra mientras tanto</button>' : '') + '</div>'); $$('.cuerpo .boton:not([data-a=sigue])').forEach((b) => { b.disabled = true; }); $('#area').scrollIntoView({ block: 'nearest' });
  const t = (s) => { const q = $('.espera span'); if (q) q.textContent = s; }, para = F.progreso((v) => t(v < .9 ? `Preparando el recorte, solo la primera vez… ${Math.round(v * 100)} %` : 'Quitando el fondo… Puede tardar un poco.'));
  try {
    await B.ponAjuste('borrador', { blob: yo.blob, para: yo.para, joya: yo.joya }).catch(() => {});
    await F.prepara(); if (X !== yo && !yo.cola) return;
    const o = await fn(); if (yo.cola) return void await termina(yo.cola, o.img); if (!yo.fix && !yo.joya) yo.giros = await Promise.race([F.postura(o.img), new Promise((q) => setTimeout(() => q(0), 12000))]); apunta(`Recorte bien en ${((Date.now() - t0) / 1e3).toFixed(1)} s${o.simple ? ', sin mejorar la foto' : ''}: ${Object.entries(o.ms).map(([k, v]) => `${k} ${(v / 1e3).toFixed(1)}`).join(', ')}`);
    Object.assign(yo, { estado: 'previa', fix: true, modo: null, base: o.img, sale: gira4(o.img, yo.giros), capa: o.overlay, ayuda: 'Lo que se ve tapado es lo que quito.' });
  } catch (err) {
    console.error(err); if (yo.cola) return void await termina(yo.cola, null).catch(falla); const vacio = err.message === 'vacio'; apunta(`Fallo al ${F.fase()}: ${err.message || err}`);
    yo.ayuda = vacio ? 'No distingo bien la prenda. Tócala con el dedo.' : 'No he podido quitar el fondo. Toca la prenda para intentarlo otra vez.'; yo.fallo = !vacio; yo.modo = null;
  } finally { para(); yo.ocupada = false; if (yo.cola) procesa(); B.quita('ajustes', 'borrador').catch(() => {}); if (X === yo && N.v === 'foto') { pinta(); scrollTo(0, 0); } }
}
/* Cola: las prendas se guardan ya con su foto y el fondo se les quita de una en una, mientras ella sigue. */
const encurso = new Set(); let trabajando = false, hechas = 0;
async function encola(blob, joya, mia) {
  const lona = await F.abreFoto(blob), img = await F.aBlob(lona, true, 1120), tipo = joya || 'otro';
  const p = { id: B.nuevoId(), tipo, color: 'gris', estampado: false, nombre: 'Quitando el fondo…', ocasiones: [], abriga: 0, armario: S.arm, creada: Date.now(), lavar: 0, img, orig: img, entera: true, pend: 1, intentos: 0 };
  if (mia) encurso.add(p.id); await B.pon('prendas', p); S.prendas.push(p); return p;
}
async function termina(id, sale) {
  const p = prenda(id); encurso.delete(id); if (!p) return; const joya = esJoya(p) ? p.tipo : undefined; let c = sale;
  if (c && !joya) c = gira4(c, await F.postura(c)); const r = await F.reconoce(c || await F.abreFoto(p.orig), !c, joya);
  Object.assign(p, r, { nombre: M.nombre(r.tipo, r.color, r.estampado), ocasiones: [...TIPOS[r.tipo].o], abriga: TIPOS[r.tipo].a, entera: !c, pend: 0, revisar: 1 }); if (c) p.img = await F.aBlob(c);
  await B.pon('prendas', p); hechas++; refresca();
}
const refresca = () => { if (!N.h && ['armario', 'joyero'].includes(N.v)) { const y = scrollY, q = $('.filtros')?.scrollLeft; pinta(); scrollTo(0, y); if (q) $('.filtros').scrollLeft = q; } };
async function procesa() {
  if (trabajando) return; trabajando = true;
  try {
    for (let p; (p = S.prendas.find((x) => x.pend && !encurso.has(x.id)));) {
      let sale = null; encurso.add(p.id);
      try { if (++p.intentos < 3) { await B.pon('prendas', p); const l = await F.abreFoto(p.orig); sale = F.fondoLiso(l) || (await F.sola(l, esJoya(p), 'cola')).img; } } catch (e) { console.error(e); apunta(`Fallo en la cola al ${F.fase()}: ${e.message}`); }
      await termina(p.id, sale);
    }
    if (hechas && !encurso.size) { avisa(hechas === 1 ? 'Prenda lista. Échale un vistazo en el armario.' : `${hechas} prendas listas. Échales un vistazo en el armario.`, 4500); hechas = 0; }
  } catch (e) { falla(e); } finally { trabajando = false; }
}
async function aFicha(entera) {
  const c = entera ? X.lona : X.sale, blob = await F.aBlob(c, entera);
  if (X.para) { const p = prenda(X.para), antes = p.entera; Object.assign(p, { img: blob, entera: !!entera, revisar: 0 }); delete p.orig; if (antes && !entera) { const auto = p.nombre === M.nombre(p.tipo, p.color, p.estampado), r = await F.reconoce(c, false, X.joya); if (auto) Object.assign(p, r, { nombre: M.nombre(r.tipo, r.color, r.estampado), ocasiones: [...TIPOS[r.tipo].o], abriga: TIPOS[r.tipo].a }); } await B.pon('prendas', p); X = null; await atras(); pinta(); return avisa('Foto cambiada'); }
  if (!X.joya) avisa('Mirando qué prenda es…', 20000); const r = await F.reconoce(c, entera, X.joya); calla();
  E = { nueva: true, img: blob, entera: !!entera, url: URL.createObjectURL(blob), ...r, armario: S.arm, ocasiones: [...TIPOS[r.tipo].o], abriga: TIPOS[r.tipo].a, nombre: M.nombre(r.tipo, r.color, r.estampado) }; ir({ v: 'ficha' });
}
const renombra = () => { if (!E.suyo) E.nombre = M.nombre(E.tipo, E.color, E.estampado); };
const repintaFicha = () => { const y = scrollY; pinta(); scrollTo(0, y); };

/* ---------- el tiempo ---------- */
const CIELO = (c, dia) => c === 0 || c === 1 ? [dia ? 'sol' : 'luna', 'y despejado'] : c === 2 ? ['nube', 'y algo nublado'] : c === 3 ? ['nube', 'y nublado'] : c < 50 ? ['nube', 'con niebla'] : (c > 70 && c < 78) || c === 85 || c === 86 ? ['nube', 'con nieve'] : ['lluvia', 'con lluvia'];
async function miraTiempo(forzado) {
  if (!S.ciudad || (!forzado && S.tiempo && Date.now() - S.tiempo.hora < 18e5)) return;
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${S.ciudad.lat}&longitude=${S.ciudad.lon}&current=temperature_2m,apparent_temperature,weather_code,is_day&daily=apparent_temperature_max,precipitation_probability_max&timezone=auto&forecast_days=1`); if (!r.ok) throw Error(r.status);
    const d = await r.json(), c = d.current, [icono, texto] = CIELO(c.weather_code, c.is_day);
    S.tiempo = { hora: Date.now(), grados: c.temperature_2m, sensacion: (c.apparent_temperature + d.daily.apparent_temperature_max[0]) / 2, icono, texto, sol: c.weather_code < 2 && !!c.is_day, lluvia: icono === 'lluvia' || d.daily.precipitation_probability_max[0] > 60 };
    await B.ponAjuste('tiempo', S.tiempo); if (forzado) S.hoy = null;
  } catch (e) { console.warn('Sin el tiempo:', e.message); if (S.tiempo && Date.now() - S.tiempo.hora > 432e5) S.tiempo = null; if (forzado) avisa('Ahora no puedo mirar el tiempo. Lo intento luego.'); }
  if (N.v === 'conjuntos' && !N.h) pinta();
}
async function ponCiudad(c) { S.ciudad = c; S.tiempo = null; await B.ponAjuste('ciudad', c); await atras(); miraTiempo(true); }

/* ---------- animar ---------- */
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
function llega(zs) { if (quieto.matches) return; zs.forEach((z, i) => $$(`.escena .z-${z} img, .cambio[data-z="${z}"] img`).forEach((e) => e.animate([{ opacity: 0, transform: 'translateX(44px) rotate(3deg)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 45, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }))); }
function estrena(c, zs = Object.keys(c)) { const q = $('.cambios')?.scrollLeft; fijaHoy(c); pinta(); if (zs.length < 3 && q) $('.cambios').scrollLeft = q; llega(ORDEN.filter((z) => zs.includes(z))); }
function cambiaUna(z) {
  const c = conjunto(), v = vistas[clave() + z] ||= []; if (c[z] && !v.includes(c[z].id)) v.push(c[z].id);
  const n = M.cambia(mias(), z, c, ctx(), v); if (!n) { avisa(`No tienes otra opción${S.ocas ? ' para ' + S.ocas.toLowerCase() : ''}. Toca la prenda de arriba para elegir tú.`, 4200); return false; }
  if (v.includes(n.id)) vistas[clave() + z] = [c[z].id]; vistas[clave() + z].push(n.id); estrena({ ...c, [z]: n }, [z]); return true;
}
function avisaFalta(c) { const z = S.ocas && ['vestido', 'arriba', 'abajo', 'zapatos'].find((k) => c[k] && !c[k].ocasiones.includes(S.ocas)); if (z) avisa(`No tienes ${{ vestido: 'un vestido', arriba: 'nada de arriba', abajo: 'nada de abajo', zapatos: 'zapatos' }[z]} de ${S.ocas.toLowerCase()}. Te pongo lo que mejor va.`, 4200); }
const lava = (p, si) => { p.lavar = si ? Date.now() : 0; return B.pon('prendas', p); };

/* ---------- acciones ---------- */
let archivoCopia, puente;
const A = {
  tab: (d) => { if (N.v === d.v) return scrollTo({ top: 0, behavior: 'smooth' }); cambiaA({ v: d.v }); }, atras: () => atras(), cierra: () => atras(),
  joyero: () => ir({ v: 'joyero' }), masJoya: (d) => F.prepara().catch(() => {}) && hoja('mas', { joya: d.t }),
  mas: () => { F.prepara().catch(() => {}); hoja('mas'); }, armarios: () => hoja('armarios'), ajustes: () => hoja('ajustes'), guardados: () => ir({ v: 'guardados' }),
  ciudad: () => hoja('ciudad'), verNombre: () => hoja('nombre'),
  filtro: (d) => { S.filtro = d.z; const q = $('.filtros').scrollLeft; pinta(); $('.filtros').scrollLeft = q; if (scrollY > 90) scrollTo(0, 90); },
  ocasion: (d) => { if (S.ocas === d.o) return A.otro(); S.ocas = d.o; B.ponAjuste('ocas', d.o); pinta(); const c = conjunto(); if (c) { llega(Object.keys(c)); avisaFalta(c); } },
  otro: () => { if (!S.ocas) return A.sorpresa(); const c = conjunto(), n = M.propone(mias(), ctx(), { evita: c }); if (firma(n) === firma(c)) return avisa('Con esta ropa no me sale otro mejor. Añade más prendas o cambia una.'); estrena(n); avisaFalta(n); },
  sorpresa: () => { const a = conjunto(); S.ocas = ''; let c; for (let i = 0; i < 6; i++) { c = M.sorpresa(mias(), ctx()); if (c && firma(c) !== firma(a)) break; } if (c) estrena(c); },
  cambia: (d) => cambiaUna(d.z), elige: (d) => hoja('elige', { z: d.z }), eligeZona: (d) => cambiaA({ ...N, z: d.z }),
  cambiaHoja: async () => { const z = N.z; await atras(); cambiaUna(z); },
  escoge: async (d) => {
    const p = prenda(d.id), z = zona(p); let c = { ...conjunto() }; if (p.lavar) { await lava(p, 0); avisa('La he marcado como limpia'); }
    c[z] = p; if (z === 'vestido') { delete c.arriba; delete c.abajo; } if (z === 'arriba' || z === 'abajo') delete c.vestido;
    if (!c.vestido && !(c.arriba && c.abajo)) c = M.propone(mias(), ctx(), { fijas: c }); await atras(); if (!c) return avisa('Te falta una parte de abajo para ponértela.'); estrena(c, Object.keys(c).filter((k) => k === z || !conjunto()?.[k]));
  },
  aLavar: async () => { const z = N.z, c = conjunto(), p = c[z]; await lava(p, 1); await atras(); const n = M.cambia(mias(), z, c, ctx()); const r = { ...c }; if (n) r[z] = n; else delete r[z]; const q = r.vestido || (r.arriba && r.abajo) ? r : M.propone(mias(), ctx(), { fijas: r }); if (q) estrena(q, [z]); else pinta(); avisa(`${p.nombre}: para lavar`); },
  sinEsto: async () => { const c = { ...conjunto() }; delete c[N.z]; await atras(); estrena(c, []); },
  guarda: async () => { const c = conjunto(), g = guardado(c); if (g) { await B.quita('guardados', g.id); S.guardados = S.guardados.filter((x) => x !== g); } else { const n = { id: B.nuevoId(), ids: ids(c), armario: S.arm, ocasion: S.ocas, creado: Date.now() }; await B.pon('guardados', n); S.guardados.push(n); avisa('Conjunto guardado'); } pinta(); },
  ponte: async (d) => { const g = S.guardados.find((x) => x.id === d.id), c = Object.fromEntries(Object.entries(g.ids).map(([z, id]) => [z, prenda(id)]).filter((x) => x[1])); if (S.armarios.some((a) => a.id === g.armario)) S.arm = g.armario; S.ocas = g.ocasion; const faltan = Object.values(c).filter((p) => p.lavar || p.armario !== S.arm); await B.ponAjuste('arm', S.arm); await B.ponAjuste('ocas', S.ocas); await atras(); if (N.v !== 'conjuntos') cambiaA({ v: 'conjuntos' }); conjunto(); fijaHoy(c); pinta(); if (faltan.length) avisa(`${faltan[0].nombre} no está disponible y la he cambiado.`, 4200); },
  visto: async () => { const p = prenda(N.id); delete p.orig; p.revisar = 0; await B.pon('prendas', p); await atras(); },
  retoca: () => { const p = prenda(N.id); return empiezaFoto(p.orig || p.img, p.id); },
  sigue: async () => { const yo = X; if (!yo?.ocupada || yo.va) return; yo.va = true; const p = await encola(yo.blob, yo.joya, true); yo.cola = p.id; await B.quita('ajustes', 'borrador').catch(() => {}); if (!yo.ocupada) encurso.delete(p.id); X = null; await atras(); if (!['armario', 'joyero'].includes(N.v)) cambiaA({ v: 'armario' }); avisa('Sigue con otra. Te aviso cuando esté.'); procesa(); },
  prenda: (d) => prenda(d.id)?.pend ? avisa('Todavía le estoy quitando el fondo') : N.v === 'prenda' ? cambiaA({ v: 'prenda', id: d.id }) : ir({ v: 'prenda', id: d.id }),
  lavar: async () => { const p = prenda(N.id); await lava(p, !p.lavar); const y = scrollY; pinta(); scrollTo(0, y); },
  quitaFondo: () => { const p = prenda(N.id); return empiezaFoto(p.img, p.id); },
  otraFoto: () => hoja('mas', { para: N.id }),
  conEsta: async () => { const p = prenda(N.id); if (p.lavar) await lava(p, 0); S.arm = p.armario; if (!S.ocas || !p.ocasiones.includes(S.ocas)) S.ocas = p.ocasiones[0] || ''; const c = M.propone(mias(), ctx(), { fijas: { [zona(p)]: p } }); if (!c) return avisa('Te faltan prendas para hacer un conjunto con esta.'); B.ponAjuste('arm', S.arm); B.ponAjuste('ocas', S.ocas); await atras(); conjunto(); fijaHoy(c); cambiaA({ v: 'conjuntos' }); llega(Object.keys(c)); },
  edita: () => { const p = prenda(N.id); E = { ...p, ocasiones: [...p.ocasiones], url: url(p), suyo: p.nombre !== M.nombre(p.tipo, p.color, p.estampado) }; ir({ v: 'ficha' }); },
  tipo: (d) => { E.tipo = d.t; E.ocasiones = [...TIPOS[d.t].o]; E.abriga = TIPOS[d.t].a; E.todos = false; renombra(); repintaFicha(); }, todos: () => { E.todos = true; repintaFicha(); },
  color: (d) => { E.color = d.c; renombra(); repintaFicha(); }, estampado: () => { E.estampado = !E.estampado; renombra(); repintaFicha(); }, abriga: (d) => { E.abriga = +d.n; repintaFicha(); }, earm: (d) => { E.armario = d.id; repintaFicha(); },
  eoc: (d) => { E.ocasiones = OCASIONES.filter((o) => o === d.o ? !E.ocasiones.includes(o) : E.ocasiones.includes(o)); repintaFicha(); },
  guardaPrenda: async () => {
    const { nueva, url: u, suyo, todos, ...p } = E; p.nombre = p.nombre.trim() || M.nombre(p.tipo, p.color, p.estampado); if (nueva) Object.assign(p, { id: B.nuevoId(), creada: Date.now(), lavar: 0 });
    await B.pon('prendas', p); navigator.storage?.persist?.().catch(() => {}); const i = S.prendas.findIndex((q) => q.id === p.id); i < 0 ? S.prendas.push(p) : S.prendas[i] = p; E = null;
    if (nueva) { X = null; URL.revokeObjectURL(u); await atras(2); S.filtro = 'todo'; alto = 0; if (N.v === 'joyero') pinta(); else if (N.v !== 'armario' || N.h) cambiaA({ v: 'armario' }); else pinta(); scrollTo(0, 0); avisa(`Guardada en ${S.armarios.find((a) => a.id === p.armario).nombre}`); } else { await atras(); avisa('Cambios guardados'); }
  },
  borraPrenda: () => hoja('borra', { id: E.id }),
  borraYa: async () => { const id = N.id; await B.quita('prendas', id); S.prendas = S.prendas.filter((p) => p.id !== id); for (const g of S.guardados.filter((g) => Object.values(g.ids).includes(id))) await B.quita('guardados', g.id); S.guardados = S.guardados.filter((g) => !Object.values(g.ids).includes(id)); const u = urls.get(id); if (u) { URL.revokeObjectURL(u.u); urls.delete(id); } E = null; await atras(3); avisa('Eliminada'); },
  camara: () => $('#camara').click(), galeria: () => $('#galeria').click(), deGaleria: () => $('#galeria').click(), repite: () => $('#camara').click(),
  gira: () => { if (X.ocupada) return; X.giros++; X.sale = gira4(X.base, X.giros); $('#sale').src = X.sale.toDataURL('image/png'); }, afina: () => { Object.assign(X, { estado: 'toca', sale: null, ayuda: 'Toca la prenda con el dedo. Yo quito el resto.', capa: null }); pinta(); scrollTo(0, 0); },
  sobra: () => modo('no'), falta: () => modo('si'), usar: () => unaVez(() => aFicha(false)), entera: () => unaVez(() => aFicha(true)),
  ponArmario: async (d) => { S.arm = d.id; S.filtro = 'todo'; alto = 0; await B.ponAjuste('arm', d.id); await atras(); scrollTo(0, 0); },
  nuevoArmario: () => cambiaA({ ...N, h: 'unArmario', arm: '' }), nombraArmario: (d) => cambiaA({ ...N, h: 'unArmario', arm: d.id }),
  borraArmario: async () => { const id = N.arm; if (S.prendas.some((p) => p.armario === id)) return avisa('Primero cambia su ropa a otro armario, desde la ficha de cada prenda.', 4500); await B.quita('armarios', id); S.armarios = S.armarios.filter((a) => a.id !== id); if (S.arm === id) { S.arm = S.armarios[0].id; await B.ponAjuste('arm', S.arm); } await atras(); avisa('Armario eliminado'); },
  ubica: () => { if (!navigator.geolocation) return avisa('Este móvil no me deja. Escribe tu ciudad.'); avisa('Buscando dónde estás…', 12000); navigator.geolocation.getCurrentPosition((g) => { calla(); ponCiudad({ nombre: 'Mi ubicación', gps: true, lat: g.coords.latitude.toFixed(1), lon: g.coords.longitude.toFixed(1) }).catch(falla); }, () => avisa('No tengo permiso para verla. Escribe tu ciudad.'), { timeout: 11000, maximumAge: 36e5 }); },
  sitio: (d) => ponCiudad({ nombre: d.n, lat: d.lat, lon: d.lon }),
  copia: async () => { avisa('Preparando la copia…', 60000); try { archivoCopia = new File([await B.copia()], `vestidor-${new Date().toISOString().slice(0, 10)}.vestidor`, { type: 'application/octet-stream' }); } finally { calla(); } cambiaA({ ...N, h: 'copiaLista' }); },
  llevaCopia: async () => {
    const f = { files: [archivoCopia] }; if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare?.(f)) { try { await navigator.share(f); } catch (e) { if (e.name === 'AbortError') return; throw e; } }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(archivoCopia); a.download = archivoCopia.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
    S.copia = Date.now(); await B.ponAjuste('copia', S.copia); await atras(); avisa('Copia guardada');
  },
  copiaDatos: async () => { await navigator.clipboard.writeText(S.diag); avisa('Copiado'); },
  recupera: () => $('#archivo').click(),
  instala: async () => { puente.prompt(); const r = await puente.userChoice; if (r.outcome === 'accepted') avisa('Lista. Ábrela desde su icono.', 6000); }, sinInstalar: async () => { await B.ponAjuste('sinInstalar', 1); S.armarios.length ? cambiaA({ v: 'conjuntos' }) : (P.paso = 'nombre', pinta()); },
  bReintenta: () => borrador((b) => empiezaFoto(b.blob, b.para, b.joya)), bEntera: () => borrador(async (b) => { await empiezaFoto(b.blob, b.para, b.joya); await aFicha(true); }), bFuera: () => borrador(() => {}),
};
const modo = (m) => { X.modo = m; X.ayuda = m === 'no' ? 'Toca en la foto lo que sobra.' : 'Toca en la foto la parte que falta.'; pinta(); $('#ayuda').scrollIntoView({ block: 'center' }); };
const borrador = async (fn) => { const b = await B.ajuste('borrador'); await B.quita('ajustes', 'borrador'); await atras(); if (b) await fn(b); };
let liado = false; const unaVez = async (fn) => { if (liado) return; liado = true; try { await fn(); } finally { liado = false; } };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; Promise.resolve().then(() => A[b.dataset.a](b.dataset)).catch(falla); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && N.h) atras(); });
document.addEventListener('input', (e) => { if (e.target.id === 'nom') { E.nombre = e.target.value; E.suyo = !!e.target.value.trim(); } });
document.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target, d = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim()])); if (Object.values(d).some((v) => !v)) return avisa('Escribe algo primero'); document.activeElement?.blur();
  (async () => {
    if (f.id === 'alta') { S.nombre = may(d.n); const a = { id: B.nuevoId(), nombre: d.a, creado: Date.now() }; await B.ponAjuste('nombre', S.nombre); await B.pon('armarios', a); S.armarios = [a]; S.arm = a.id; await B.ponAjuste('arm', a.id); navigator.storage?.persist?.().catch(() => {}); titulo(); cambiaA({ v: 'conjuntos' }); }
    if (f.id === 'fNombre') { S.nombre = may(d.n); await B.ponAjuste('nombre', S.nombre); titulo(); await atras(2); }
    if (f.id === 'fArmario') { let a = S.armarios.find((x) => x.id === N.arm); if (a) a.nombre = d.a; else { a = { id: B.nuevoId(), nombre: d.a, creado: Date.now() }; S.armarios.push(a); S.arm = a.id; S.filtro = 'todo'; await B.ponAjuste('arm', a.id); } await B.pon('armarios', a); await atras(); }
    if (f.id === 'fCiudad') {
      const q = $('#sitios'); q.textContent = 'Buscando…'; try { const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(d.c)}&count=4&language=es`), L = (await r.json()).results || []; q.innerHTML = L.length ? L.map((x) => opcion('sitio', 'sitio', esc(x.name), esc([x.admin1, x.country].filter(Boolean).join(', ')), `data-n="${esc(x.name)}" data-lat="${+x.latitude.toFixed(1)}" data-lon="${+x.longitude.toFixed(1)}"`)).join('') : '<p>No la encuentro. Revisa cómo está escrita.</p>'; } catch { q.textContent = 'No hay conexión. Inténtalo luego.'; }
    }
  })().catch(falla);
});
for (const id of ['camara', 'galeria']) $('#' + id).onchange = async (e) => { const fs = [...e.target.files], f = fs[0]; e.target.value = ''; if (!f) return; const para = N.v === 'foto' ? X?.para : N.para, joya = N.v === 'foto' ? X?.joya : N.joya; if (N.h) await atras(); if (fs.length > 1 && !para) { if (N.v === 'foto') { X = null; await atras(); } if (!['armario', 'joyero'].includes(N.v)) cambiaA({ v: 'armario' }); let n = 0; for (const q of fs) try { await encola(q, joya); n++; refresca(); } catch (x) { console.error(x); if (x.name === 'QuotaExceededError') { falla(x); break; } } avisa(n ? `${n} fotos en marcha. Puedes seguir a lo tuyo.` : 'No puedo abrir esas fotos.'); return procesa(); } await empiezaFoto(f, para, joya); };
$('#archivo').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; avisa('Recuperando…', 60000); try { const n = await B.restaura(f, (p) => TIPOS[p.tipo] && COLORES[p.color] && Array.isArray(p.ocasiones) && typeof p.id === 'string'); await carga(); if (N.h) await atras(); pinta(); avisa(n === 1 ? '1 prenda recuperada' : `${n} prendas recuperadas`); } catch (x) { console.error(x); avisa(x.message === 'incompleta' ? 'Esa copia está incompleta. Prueba con otra.' : 'Ese archivo no es una copia del vestidor.'); } };
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); puente = e; P.pide = true; if (N.v === 'primera') pinta(); });

/* ---------- arranque ---------- */
const titulo = () => { document.title = 'El Vestidor de ' + (S.nombre || 'Angela'); };
async function carga() {
  [S.prendas, S.armarios, S.guardados] = await Promise.all(['prendas', 'armarios', 'guardados'].map(B.todo)); S.armarios.sort((a, b) => a.creado - b.creado);
  for (const k of ['nombre', 'arm', 'ocas', 'hoy', 'ciudad', 'tiempo', 'copia', 'diag']) { const v = await B.ajuste(k); if (v !== undefined) S[k] = v; }
  if (!S.armarios.some((a) => a.id === S.arm)) S.arm = S.armarios[0]?.id || ''; if (S.hoy?.fecha !== dia()) S.ocas ||= 'Diario';
  for (const p of S.prendas) if (p.lavar && Date.now() - p.lavar > 3456e5) await lava(p, 0); titulo();
}
async function muestra() {
  const L = 'su jersey crudo|je vaquero azul|ca camisa blanca|ab abrigo camel|za zapatillas blanco|bu bolso burdeos|gr cardigan burdeos|pa pantalon negro|ra camiseta crudo 1|an chaqueta marron|bo botas negro|fa falda marron|cz camisa celeste|ve vestido negro|ba zapatos beige|bn bolso negro|sd sudadera gris|le mallas gris|bc bolso camel|ga gafas marron|an1 anillo dorado|an2 anillo plateado|pe1 pendientes dorado|pe2 pendientes plateado|co1 colgante dorado|co2 colgante plateado'.replace('camisa blanca', 'camisa blanco').split('|').map((x) => x.split(' '));
  const casa = { id: 'a1', nombre: 'Mi casa', creado: 1 }, padres = { id: 'a2', nombre: 'Casa de mis padres', creado: 2 }; for (const a of [casa, padres]) await B.pon('armarios', a);
  let t = Date.now(); for (const [f, tipo, color, e] of L) await B.pon('prendas', { id: 'm' + f, tipo, color, estampado: !!e, nombre: M.nombre(tipo, color, !!e), ocasiones: [...TIPOS[tipo].o], abriga: TIPOS[tipo].a, armario: 'a1', creada: t--, lavar: 0, img: await (await fetch(`muestra/${f.length > 2 ? f : f + '5'}.webp`)).blob() });
  await B.ponAjuste('nombre', 'Angela'); await B.ponAjuste('arm', 'a1');
}
(async () => {
  try { await B.abre(); } catch { $('#app').innerHTML = '<section class="primera"><h1>No puedo guardar ropa aquí</h1><p>Abre la app desde su icono, o fuera de la navegación privada.</p></section>'; return; }
  await carga(); if (MUESTRA && !S.armarios.length) { await muestra(); await carga(); }
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua), app = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  Object.assign(P, { ios, paso: !app && !MUESTRA && (ios || /Android/.test(ua)) && !await B.ajuste('sinInstalar') ? 'instala' : 'nombre' });
  cambiaA({ v: P.paso === 'instala' || !S.armarios.length ? 'primera' : 'conjuntos' });
  if (N.v === 'conjuntos') { if (await B.ajuste('borrador')) hoja('borrador'); miraTiempo(); setTimeout(procesa, 1500); }
  if ('serviceWorker' in navigator) {
    const habia = !!navigator.serviceWorker.controller, t0 = Date.now(); let ya = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if ((habia || (!self.crossOriginIsolated && !sessionStorage.nucleos)) && !ya && !X && !document.activeElement?.matches('input') && Date.now() - t0 < 15000 && !N.h && ['conjuntos', 'armario', 'primera'].includes(N.v)) { ya = true; sessionStorage.nucleos = 1; location.reload(); } });
    const r = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch((e) => console.warn(e));
    document.addEventListener('visibilitychange', () => { if (document.hidden) return; r?.update().catch(() => {}); if (S.armarios.length) { if (S.hoy?.fecha !== dia() && N.v === 'conjuntos' && !N.h) { S.ocas ||= 'Diario'; pinta(); } miraTiempo(); } });
  }
})().catch((e) => { console.error(e); avisa('Algo ha fallado al abrir. Cierra la app y vuelve a entrar.', 9000); });
