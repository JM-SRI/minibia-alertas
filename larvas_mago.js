// ==UserScript==
// @name         BEST MAGE — LARVAS A ESPADA (23-12-2026, CEO: «quítale a Best Mage todo lo que está haciendo y que cace, le dejo con sword»)
// Copia de larvas_ladyflow 1.2.1. Su F1 es adori gran: aquí NO se pulsa F1, se ataca con clic en la fila de Battle.
// @namespace    ladyflow
// @version      1.3.0
// @description  v1.3.0 (24-12-2026, CEO: «que no pare de moverse por la cueva, coge la ruta que tenía Lady Flow»): andar de Lady: sin esperas en los puntos, 2 s como mucho por larva que no alcanza, flechas si hay veneno, anti-atasco y ruta rápida de calcular. v1.2.3: pegado a un agujero ya no se queda clavado con «ruta: 0 puntos»: sale andando casilla a casilla. v1.2.1: buscar la posición ya no congela la pestaña (causaba «la página no responde» y Reconnecting fuera de la cueva). v1.2.0: ZONAS — detecta sola si está en larvas (Ankrahmun) o en Cyclopolis planta 8 (ruta de Matadorr/Best Mage, sin orcos ni caracol, evita escaleras y fuego); fuera de la cueva espera y se engancha al entrar. v1.1.2: si 2 veces seguidas (en 10 s) no puede quitar vida a la larva (está en otro lado), deja de atacar 6 s y sigue la ruta para acercarse. v1.1.1: zona prohibida del agujero central a 4 casillas (con 7 la ruta se quedaba en 1 punto); si la ruta sale muy corta se rehace. v1.1.0: botón PARAR/SEGUIR caza abajo a la izquierda (la cura sigue siempre); el aviso de objeto al lado ya NO para el bot (solo staff, anti-bot y te nombran). v1.0.9: con 'Reconnecting'/'You have been reconnected' sigue andando: 60 s sin hacer caso a alertas ni al aviso de staff (el chat se repinta). v1.0.8: al apartarse, solo hacia el lado contrario al agujero (nunca cruzándolo). v1.0.7: dentro de la zona del agujero se aparta SIEMPRE (también pegando), eligiendo la casilla más lejos del agujero; si no encuentra, flecha en dirección contraria. v1.0.6: nunca quieto — con 'There is no way' suelta la larva inalcanzable 3 s y sigue la ruta (o salta al siguiente punto); espera por larvas sin enganchar 4 s (antes 8); atasco a los 2 s. v1.0.5: aprende — desde la 2ª vuelta salta 2 de cada 3 vueltas los puntos donde nunca sale nada (y donde más salen espera más); agujero del centro 33164,32684 (baja a scarabs) prohibido en 7 casillas + chase fuera a ≤2 casillas; también se evita la marca de 33153,32686. v1.0.4: con una larva en Battle no sigue la ruta, va a por ella (solo si en 8 s no puede atacar a ninguna sigue andando). v1.0.3: con cualquier alerta de la extensión Alertas JM (objeto al lado, staff, anti-bot, te nombran) se queda QUIETO 2 min (sigue curando y pegando) y luego sigue solo. v1.0.2: chase SIEMPRE puesto (también cerca de agujeros); si en 2,5 s no le quita vida (bloqueado) cambia a la más cercana. v1.0.1: la lista de amigos (Chancellor en VIP) ya no dispara el QUIETO. v1.0 (13-12-2026): copia de MAGO MALO LARVAS v1.2 para Lady Flow (knight). Ataca con F1 (más cercano), chase siempre, recorre TODA la cueva de larvas de Ankrahmun (planta 8) con el mapa guardado, evita agujeros. NO cura: la curación va aparte (extensión Minibia Curación JM: F2 fluid <100, F3 exura <150, F4 utani hur maná >85). Bucles en Worker para que siga con la ventana minimizada. Graba el recorrido en localStorage "__ladyflow_trail".
// @match        https://minibia.com/play*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
/* 13-12-2026. Barra de Lady Flow: F1 atacar más cercano · F2 life fluid · F3 exura · F4 utani hur (la cura la hace la extensión Minibia Curación JM).
   Comandos consola: __LF.stop()  __LF.walk.on=false (deja de andar)
   Si no arranca la posición: __LOC.pos={x:33153,y:32684,z:8} estando en la cueva. */
(function () {
'use strict';
const MON = /\b(larva|scarab|scorpion|slime|gargoyle|skeleton|mummy|ghoul|crypt|hyaena|snake|cobra|lion|rat|bat|spider|tarantula|beetle|bug|wasp|rotworm|carrion|worm|crocodile|toad|serpent|lizard|stone|golem|djinn|efreet|marid|nomad|bandit|wolf|bear|troll|orc|dwarf|elf|cyclops|minotaur|demon|dragon|ghost|zombie|vampire|banshee|bonelord|ancient|alpha)\b/i;
let FLOOR = new Set([0x996633, 0x999999]);
/* v1.2.0: ZONAS. Se elige sola según dónde esté Lady Flow (mira cada 8 s mientras no está en ninguna).
   larvas: cueva de larvas de Ankrahmun (planta 8), ruta calculada sola.
   cyclopolis: Cyclopolis de Edron, SOLO planta 8 (sin cuadrado de orcos ni caracol de los dwarf guards), ruta de Matadorr/Best Mage. */
const CYC8 = [[33180,31672],[33182,31663],[33185,31662],[33195,31661],[33194,31670],[33198,31670],[33211,31671],[33218,31657],[33216,31664],[33218,31669],[33231,31671],[33258,31685],[33271,31686],[33273,31684],[33283,31685],[33289,31695],[33291,31704],[33286,31706],[33289,31711],[33289,31717],[33303,31703],[33242,31696],[33251,31713],[33251,31707],[33255,31698],[33268,31698],[33272,31700],[33271,31709],[33272,31717],[33269,31726],[33255,31728],[33244,31727],[33240,31727],[33236,31718],[33234,31716],[33221,31714],[33217,31717],[33251,31689],[33232,31684],[33222,31685],[33215,31684],[33210,31698],[33245,31684],[33251,31674],[33237,31669],[33231,31672]];
const ZONES = {
  larvas:     { name: 'LARVAS', start: { x: 33153, y: 32684 }, rad: 60, z: 8, floor: [0x996633, 0x999999], holes: [[33153, 32686, 2], [33164, 32684, 4]], route: null },
  cyclopolis: { name: 'CYCLOPOLIS 8', start: { x: 33245, y: 31692 }, rad: 70, z: 8, floor: [0x999999, 0x996633, 0x666666], holes: null, route: CYC8,
                box: [33165, 31645, 33320, 31740] },
};
let ZN = null;
const KC = { F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F7: 118, F12: 123 };

const bar = id => { const e = document.querySelector('#' + id + ' .percentage'); const m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); return m ? { v: +m[1], max: +m[2] } : null; };
const press = k => { const kc = KC[k]; const o = { key: k, code: k, keyCode: kc, which: kc, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
const battle = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && getComputedStyle(w).display !== 'none');
const mons = () => battle().map(w => ({ w, name: ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim(), b: w.style.border || '' })).filter(e => MON.test(e.name));
const fila = e => { if (!e) return; const w = e.w || e, r = w.getBoundingClientRect(); clickAt(w, r.x + r.width / 2, r.y + r.height / 2); };
const llego = e => !((e.w || e).__jmNo > Date.now());
const targeted = () => battle().find(w => /red/i.test(w.style.border || ''));

function clickAt(el, x, y) {
  const pv = (t, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
  const ev = (t, b) => el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, view: window }));
  pv('pointerdown', 1); ev('mousedown', 1); setTimeout(() => { pv('pointerup', 0); ev('mouseup', 0); ev('click', 0); }, 50);
}
function clickMM(dx, dy) { const m = document.getElementById('minimap'); const r = m.getBoundingClientRect(); const k = r.width / 160; dx = Math.max(-75, Math.min(75, dx)); dy = Math.max(-75, Math.min(75, dy)); clickAt(m, r.x + (80.5 + dx) * k, r.y + (80.5 + dy) * k); }

/* ---------- estado + badge ---------- */
let badge;
if (window.__LF && window.__LF.stop) { try { window.__LF.stop(); } catch (e) {} }
const S = window.__LF = {
  VER: "1.3.0",
  EX: 210, UH: 120, heat: {}, UTANI_MANA: 470, log: [], last: {}, atk: 0, ex: 0, uh: 0, ut: 0,
  L(m) { this.log.push(new Date().toLocaleTimeString('es-ES') + ' ' + m); if (this.log.length > 2000) this.log.shift(); if (badge) badge.textContent = 'LADY FLOW: ' + m; },
  stop() { if (this.worker) this.worker.terminate(); if (badge) badge.remove(); if (this.btn) this.btn.remove(); }
};
const cd = (k, ms) => { const t = Date.now(); if (t - (S.last[k] || 0) < ms) return false; S.last[k] = t; return true; };
// v1.2.2: F12 con cooldown y aviso configurable.
// F12 CON COOLDOWN + GANCHO DE AVISO (23-12-2026). Inerte hasta configurarlo desde consola:
//   __LF.aviso.set({ nombres: ['Fulano'], patrones: ['^pk ', 'te voy a matar'], criaturas: false, ms: 4000 })   ·   __LF.aviso.ver()   ·   __LF.aviso.prueba()
//   nombres = exactos (sin mayúsculas) · patrones = RegExp · criaturas = también dispara con cualquier bicho de Battle · ms entre 3000 y 5000.
//   Los nicks propios (los de ME en alertas.js + el personaje activo) nunca disparan: ni en Battle ni en el texto del log.
const PROPIOS = ['Matadorr', 'Best Mage', 'Lady Flow', 'Don Rascaditas'];
const teclaCd = (k, ms) => { let t0 = 0; return motivo => { const t = Date.now(); if (t - t0 < ms) return false; t0 = t; press(k); S.L('tecla ' + k + ' · ' + motivo); return true; }; };
const aviso = (() => {
  const SK = '__jmAvisoF12Mago', TECLA = 'F12', base = { ms: 4000, nombres: [], patrones: [], criaturas: false };
  const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = p => { try { return new RegExp(p, 'i'); } catch (e) { return new RegExp(esc(p), 'i'); } };
  let C = base; try { C = { ...base, ...JSON.parse(localStorage.getItem(SK) || '{}') }; } catch (e) {}
  let RES = [], dispara = () => false;
  const arma = () => { RES = (C.patrones || []).filter(Boolean).map(re); C.ms = Math.min(5000, Math.max(3000, +C.ms || 4000)); dispara = teclaCd(TECLA, C.ms); };
  const activo = () => !!((C.nombres || []).length || RES.length || C.criaturas);
  const yo = () => { const e = document.querySelector('.character-select-row.selected .character-select-name'); return e ? e.textContent.trim() : ''; };
  const propio = n => { const l = String(n || '').toLowerCase(), y = yo().toLowerCase(); return (!!y && l.includes(y)) || PROPIOS.some(p => l.includes(p.toLowerCase())); };
  const coincide = n => (C.nombres || []).some(x => String(x).trim().toLowerCase() === n.toLowerCase()) || RES.some(r => r.test(n));
  const sinPropios = t => [...PROPIOS, yo()].filter(Boolean).reduce((s, p) => s.replace(new RegExp(esc(p), 'gi'), ' '), String(t || ''));
  const scan = () => { if (!activo()) return; for (const w of battle()) {
    const n = ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim(); if (!n || propio(n)) continue;
    if (coincide(n) || (C.criaturas && MON.test(n))) { dispara('Battle: ' + n); return; } } };
  const log = e => { const k = e && e.detail && e.detail.kind, why = String((e && e.detail && e.detail.why) || ''); if (!activo() || !why || k === 'antibot') return;
    const t = sinPropios(why); if (RES.some(r => r.test(t)) || (C.nombres || []).some(x => String(x).trim() && new RegExp('\\b' + esc(String(x).trim()) + '\\b', 'i').test(t))) dispara('log ' + k + ': ' + why.slice(0, 60)); };
  arma();
  return { scan, log, ver: () => JSON.parse(JSON.stringify(C)), prueba: () => dispara('prueba'),
    set(o) { C = { ...C, ...(o || {}) }; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (e) {} arma(); S.L('aviso ' + TECLA + ': ' + (activo() ? 'ON' : 'inerte')); return this.ver(); } };
})();
window.addEventListener('jm-alerta', aviso.log);
S.aviso = aviso;
{ const st0 = S.stop; S.stop = function () { window.removeEventListener('jm-alerta', aviso.log); return st0.call(this); }; }

/* ---------- localizador (minimapa vs mapa guardado en IndexedDB) ---------- */
const L = window.__LOC = { map: new Map(), pos: null };
async function loadMap() {
  const db = await new Promise((r, j) => { const q = indexedDB.open('game'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });
  const all = await new Promise(r => { const q = db.transaction('minimap', 'readonly').objectStore('minimap').getAll(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
  for (const a of all) L.map.set(String(a.chunk), a.data);
}
L.px = (x, y, z) => { const d = L.map.get(Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.' + z); if (!d) return -1; const i = ((y % 128) * 128 + (x % 128)) * 4; return (d.data[i] << 16) | (d.data[i + 1] << 8) | d.data[i + 2]; };
const cv = document.createElement('canvas'); cv.width = 160; cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });
L.samp = () => { cx.drawImage(document.getElementById('minimap'), 0, 0); const d = cx.getImageData(0, 0, 160, 160).data; const o = []; for (let v = 0; v < 160; v += 2) for (let u = 0; u < 160; u += 2) { const i = (v * 160 + u) * 4; if (d[i + 3] < 255) continue; const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (!a || a === 0xff0000 || a === 0xffff00) continue; o.push([u - 80, v - 80, a]); } return o; };
// v1.2.1: mismo resultado que antes sin congelar la pestaña. El trozo de mapa se copia una vez a una matriz y cada casilla se descarta en cuanto ya no puede llegar al 90 %.
L.zona = (x0, y0, w, h, z) => {
  const o = new Int32Array(w * h).fill(-1);
  for (let cy = Math.floor(y0 / 128); cy * 128 < y0 + h; cy++) for (let cx = Math.floor(x0 / 128); cx * 128 < x0 + w; cx++) {
    const c = L.map.get(cx + '.' + cy + '.' + z); if (!c) continue; const d = c.data;
    const xa = Math.max(x0, cx * 128), xb = Math.min(x0 + w, cx * 128 + 128), ya = Math.max(y0, cy * 128), yb = Math.min(y0 + h, cy * 128 + 128);
    for (let y = ya; y < yb; y++) { let i = ((y - cy * 128) * 128 + xa - cx * 128) * 4, j = (y - y0) * w + xa - x0; for (let x = xa; x < xb; x++, i += 4, j++) o[j] = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; }
  }
  return o;
};
L.loc = (p0, rad, zs) => {
  const Sm = L.samp(), m = Sm.length, w = 2 * rad + 161, off = new Int32Array(m), col = new Int32Array(m), tope = m * 0.1 + 1e-6; let b = { sc: -1 };
  for (let i = 0; i < m; i++) { const [du, dv, a] = Sm[i]; off[i] = (dv + 80) * w + du + 80; col[i] = a; }
  for (const z of zs) { const M = L.zona(p0.x - rad - 80, p0.y - rad - 80, w, w, z);
    for (let ix = 0; ix <= 2 * rad; ix++) for (let iy = 0; iy <= 2 * rad; iy++) { const base = iy * w + ix; let ok = 0, mal = 0;
      for (let i = 0; i < m; i++) { const q = M[base + off[i]]; if (q <= 0) continue; if (q === col[i]) ok++; else if (++mal > tope) break; }
      const n = ok + mal, sc = n > 50 ? ok / n : 0; if (sc > b.sc) b = { x: p0.x - rad + ix, y: p0.y - rad + iy, z, sc, n }; } }
  return b;
};

/* ---------- recorrido de toda la cueva (v1.2: puntos que cubren TODA la zona alcanzable, sin pisar agujeros) ---------- */
S.HOLES = [];   // v1.1.1: radio 4 (con 7 la parte este de la cueva quedaba aislada y la ruta salía de 1 punto)   // agujeros amarillos [x,y,radio prohibido]; el de arriba-dcha ni asomarse
S.danger = (x, y, extra = 0) => S.HOLES.some(h => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y)) <= h[2] + extra);
const walk = (x, y) => FLOOR.has(L.px(x, y, 8)) && !S.danger(x, y) && (!ZN || !ZN.box || (x >= ZN.box[0] && y >= ZN.box[1] && x <= ZN.box[2] && y <= ZN.box[3]));
const K = (x, y) => x + ',' + y, DIRS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function path(s, g) {
  const D = new Set([K(s.x, s.y)]), P = new Map(), q = [[s.x, s.y]], G = K(g[0], g[1]); let h = 0;
  while (h < q.length) { const [x, y] = q[h++]; if (K(x, y) === G) break;
    for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, kk = K(nx, ny); if (D.has(kk) || !walk(nx, ny)) continue; if (ax && ay && (!walk(x + ax, y) || !walk(x, y + ay))) continue; D.add(kk); P.set(kk, [x, y]); q.push([nx, ny]); } }
  if (!P.has(G)) return null; const out = []; let c = G; while (c && c !== K(s.x, s.y)) { out.unshift(c.split(',').map(Number)); const p = P.get(c); c = p && p.join(','); } return out;
}
// v1.2.3: siguiente casilla para salir de la zona prohibida de un agujero. Prueba sin acercarse a 1 casilla; si no hay paso, solo evita el agujero.
function amplio(x0, y0) {   // v1.2.4: ¿hay sitio para andar desde aquí? Corta a las 60 casillas (calcular la ruta entera aquí congelaba la pestaña)
  const D = new Set([K(x0, y0)]), q = [[x0, y0]]; let h = 0;
  while (h < q.length && q.length < 60) { const [x, y] = q[h++]; for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, k = K(nx, ny); if (D.has(k) || !walk(nx, ny) || (ax && ay && (!walk(nx, y) || !walk(x, ny)))) continue; D.add(k); q.push([nx, ny]); } }
  return q.length >= 60;
}
function salida(s) {
  const hd = (x, y) => Math.min(99, ...S.HOLES.map(h => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y))));
  for (const min of [2, 1]) {
    const ok = (x, y) => FLOOR.has(L.px(x, y, 8)) && hd(x, y) >= min, P = new Map([[K(s.x, s.y), null]]), q = [[s.x, s.y]]; let h = 0;
    while (h < q.length && q.length < 600) { const [x, y] = q[h++];
      if (walk(x, y) && amplio(x, y)) { let c = [x, y], a; while ((a = P.get(K(c[0], c[1]))) && !(a[0] === s.x && a[1] === s.y)) c = a; return a ? c : null; }
      for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, k = K(nx, ny); if (P.has(k) || !ok(nx, ny) || (ax && ay && (!ok(nx, y) || !ok(x, ny)))) continue; P.set(k, [x, y]); q.push([nx, ny]); } }
  }
  return null;
}
function buildTour(s) {
  /* v-rapida 15-12: misma ruta exacta, sin congelar la pestaña (antes hasta 115 s en scarabs -> Reconnecting) */
  const wc = new Map(), wk = (x, y) => { const k = K(x, y); let v = wc.get(k); if (v === undefined) { v = !!walk(x, y); wc.set(k, v); } return v; };
  const D = new Set([K(s.x, s.y)]), q = [[s.x, s.y]]; let h = 0;
  while (h < q.length) { const [x, y] = q[h++]; for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, kk = K(nx, ny); if (D.has(kk) || !wk(nx, ny)) continue; if (ax && ay && (!wk(x + ax, y) || !wk(x, y + ay))) continue; D.add(kk); q.push([nx, ny]); } }
  const n = q.length; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of q) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  const gw = x1 - x0 + 11, gh = y1 - y0 + 7, gi = (x, y) => (y - y0 + 3) * gw + (x - x0 + 5);
  const un = new Uint8Array(gw * gh), cnt = new Int32Array(gw * gh), idx = new Int32Array(n);
  for (let i = 0; i < n; i++) { idx[i] = gi(q[i][0], q[i][1]); un[idx[i]] = 1; }
  for (let i = 0; i < n; i++) { const b = idx[i]; for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) cnt[b + dy * gw + dx]++; }
  const pts = [], min = 6; let left = n;
  while (left) { let bi = -1, bc = -1; for (let i = 0; i < n; i++) { const b = idx[i]; if (un[b] && cnt[b] > bc) { bc = cnt[b]; bi = i; } }
    if (bc < min) break; pts.push([q[bi][0], q[bi][1]]); const c0 = idx[bi];
    for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) { const c = c0 + dy * gw + dx; if (!un[c]) continue; un[c] = 0; left--; for (let ey = -3; ey <= 3; ey++) for (let ex = -5; ex <= 5; ex++) cnt[c + ey * gw + ex]--; } }
  const ord = []; let cur = [s.x, s.y]; while (pts.length) { let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(p[0] - cur[0]) + Math.abs(p[1] - cur[1]); if (d < bd) { bd = d; bi = i; } }); cur = pts.splice(bi, 1)[0]; ord.push(cur); }
  return ord;
}
function setZone(k, p) {
  ZN = ZONES[k]; FLOOR = new Set(ZN.floor); L.pos = p; S.zone = k;
  if (ZN.holes) S.HOLES = ZN.holes.map(h => h.slice());
  else { S.HOLES = []; const b = ZN.box; for (let x = b[0]; x <= b[2]; x++) for (let y = b[1]; y <= b[3]; y++) { const c = L.px(x, y, ZN.z); if (c === 0xffff00 || c === 0xff6600 || c === 0xff3300) S.HOLES.push([x, y, 1]); } }   // escaleras/agujeros (amarillo) y fuego/lava (naranja/rojo): 1 casilla de margen
  W.wp = []; W.i = 0; W.laps = 0; W.path = null; S.heat = {}; S.lost = 0;
  S.L('zona: ' + ZN.name + ' (' + p.x + ',' + p.y + ') · ' + S.HOLES.length + ' casillas prohibidas');
}
function findZone() { for (const k in ZONES) { const z = ZONES[k]; const p = L.loc(z.start, z.rad, [z.z]); if (p.sc >= 0.9) { setZone(k, p); return true; } } return false; }
const W = S.walk = { on: true, wp: [], i: 0, path: null, clickT: null, lastPos: null, stuckSince: Date.now(), lastClick: 0, trail: [], laps: 0 };
const screenClick = (dx, dy) => { const s = document.getElementById('screen'); const r = s.getBoundingClientRect(); const T = r.width / 15; clickAt(s, r.x + (7.5 + dx) * T, r.y + (5.5 + dy) * T); };
S.rope = () => { press('F5'); setTimeout(() => screenClick(0, 0), 250); S.L('¡caído a la 9! rope F5'); };
S.staffUntil = 0;
new MutationObserver(list => { for (const r of list) { const t = [r.target, ...r.addedNodes].map(n => (n && n.textContent) || '').find(x => x.length < 200 && /reconnecting|reconnected|there is no way|you cannot walk here/i.test(x)) || ''; if (t.length < 200 && /reconnecting|you have been reconnected/i.test(t)) { if (Date.now() > (S.reconUntil || 0) - 50000) S.L('reconectando → sigo andando'); S.reconUntil = Date.now() + 60000; S.staffUntil = 0; } if (t.length < 200 && /there is no way|you cannot walk here/i.test(t)) { S.noway = Date.now(); return; } } }).observe(document.body, { childList: true, subtree: true, characterData: true });
window.addEventListener('jm-alerta', e => { const k = e.detail && e.detail.kind; if ((Date.now() < (S.reconUntil || 0) || Date.now() < (window.__jmQuietUntil || 0)) && k !== 'antibot') return; if (/god|antibot|nombre/.test(k)) { S.staffUntil = Date.now() + 120000; S.L('⚠ ALERTA ' + k + ' — QUIETO 2 min (sigue curando y pegando). Para seguir ya: __LF.go()'); } });
S.go = () => { S.staffUntil = 0; S.L('sigo'); };
const STAFF = /\b(GOD\s*Minibia|Chancellor|Gamemaster)\b/i;
new MutationObserver(list => { for (const r of list) for (const n of r.addedNodes) { if (n.nodeType === 1 ? n.closest('#friend-window, .window.vip, [id*=friend]') : (n.parentElement && n.parentElement.closest('#friend-window, [id*=friend]'))) continue; const t = n.textContent || ''; if (/✕/.test(t)) continue; if (Date.now() < (S.reconUntil || 0)) continue; if (t.length < 400 && STAFF.test(t) && !/LADY FLOW/.test(t)) { S.staffUntil = Date.now() + 120000; S.L('⚠ STAFF: ' + t.slice(0, 80) + ' — QUIETO 2 min'); } } }).observe(document.body, { childList: true, subtree: true });

/* ---------- bucles ---------- */
function healAtk() {
  const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return;
  if (S.paused) return;
  const ms = mons().filter(llego);
  if (ms.length && !targeted() && Date.now() > (S.noAtkUntil || 0) && cd('ATK', 1500)) { fila(ms.find(e => !/red/i.test(e.b))); S.atk++; S.L('ataco (' + ms.map(e => e.name).join(', ') + ')'); }
}
function extras() {
  const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return; const t = Date.now();
  const wantChase = !(L.pos && S.HOLES.some(h => Math.max(Math.abs(L.pos.x - h[0]), Math.abs(L.pos.y - h[1])) <= (S.zone === 'larvas' ? 2 : 1))); // v1.0.5: perseguir siempre, salvo a 2 casillas o menos del agujero del centro (33164,32684)
  const act = document.querySelector('button.chase-mode-btn.active'); const isChase = act && !/^Stand/.test(act.title);
  if (wantChase !== isChase) { const b = document.querySelector(wantChase ? 'button.chase-mode-btn[title^="Chase"]' : 'button.chase-mode-btn[title^="Stand"]'); if (b) b.click(); }
  const tw = targeted(); if (tw && !S.wasT) S.heat[W.i] = (S.heat[W.i] || 0) + 1; S.wasT = !!tw;
  const w = targeted();
  if (w) { const hb = w.querySelector('.battle-window-target-stats-bar.health'); const key = (w.querySelector('.battle-window-target-title') || {}).textContent + '|' + (hb ? hb.style.width : '') + '|' + (L.pos ? L.pos.x + ',' + L.pos.y : '');
    if (S.tk !== key || S.tkW !== w) { S.tk = key; S.tkW = w; S.tkT = t; }
    else if (t - S.tkT > 4000) { S.tkT = t; S.tk = null; w.__jmNo = t + 8000; fila(w); W.monNoTgt = 0; W.path = null; W.clickT = null; W.lastClick = 0; S.L('no llego a esa larva → la suelto y sigo la ruta'); } }   // v1.3.0: 4 s sin moverse ni quitarle vida (otro lado del muro)
  else S.tk = null;
}
const AK = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
function arrowStep(dx, dy) {   // dx,dy = hacia dónde ir (relativo); da 1 paso con flecha
  const pos = L.pos; if (!pos) return;
  let nx = Math.sign(dx), ny = Math.sign(dy);
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) { let pp = null; try { pp = path(pos, [pos.x + dx, pos.y + dy]); } catch (e) {} if (pp && pp[0]) { nx = pp[0][0] - pos.x; ny = pp[0][1] - pos.y; } }
  if (nx && ny) { const z = 8, okx = FLOOR.has(L.px(pos.x + nx, pos.y, z)), oky = FLOOR.has(L.px(pos.x, pos.y + ny, z));
    if (okx && !oky) ny = 0; else if (oky && !okx) nx = 0; else if ((W.alt = !W.alt)) nx = 0; else ny = 0; }
  if (!nx && !ny) return;
  const k = nx > 0 ? 'ArrowRight' : nx < 0 ? 'ArrowLeft' : ny > 0 ? 'ArrowDown' : 'ArrowUp';
  KC[k] = AK[k]; press(k); W.arrowTo = [pos.x + nx, pos.y + ny, 8, Date.now()];
}
function walker() {
  if (!W.on || !L.pos || S.paused) return;
  let p = L.loc(L.pos, 3, [8]);
  if (p.sc < 0.9) { p = L.loc(L.pos, 12, [8]); if (p.sc < 0.9) { S.L('sin posición (' + p.sc.toFixed(2) + ')'); if (++S.lost >= 20) { L.pos = null; ZN = null; S.zone = null; S.L('fuera de la cueva → espero a entrar en una zona'); } return; } }
  S.lost = 0; L.pos = p; const pos = p;
  if (!W.wp.length) {
    if (ZN && ZN.route) { const ok = ZN.route.filter(q => walk(q[0], q[1])); let bi = 0, bd = 1e9; ok.forEach((q, i) => { const d = Math.abs(q[0] - pos.x) + Math.abs(q[1] - pos.y); if (d < bd) { bd = d; bi = i; } }); W.wp = ok.slice(bi).concat(ok.slice(0, bi)); }
    else W.wp = buildTour(pos);
    if (W.wp.length || cd('ruta0', 5000)) S.L('ruta: ' + W.wp.length + ' puntos'); }
  if (!W.wp.length && !S.danger(pos.x, pos.y)) return;   // v1.2.3: junto al agujero la ruta sale vacía, pero hay que seguir hasta «apartarse» o se queda clavado
  if (W.wp.length && W.wp.length < 6 && W.laps >= 2 && !(ZN && ZN.route)) { W.wp = []; W.laps = 0; W.i = 0; S.heat = {}; S.L('ruta muy corta → la rehago'); return; }   // v1.0.8: dentro de la zona del agujero no hay ruta; se reconstruye al salir
  if (!(W.i >= 0 && W.i < W.wp.length)) W.i = 0;
  if (!W.lastPos || W.lastPos.x !== pos.x || W.lastPos.y !== pos.y) { W.trail.push([Date.now(), pos.x, pos.y, 8]); W.stuckSince = Date.now(); try { localStorage.setItem('__ladyflow_trail', JSON.stringify(W.trail.slice(-8000))); } catch (e) {} }
  W.lastPos = { ...pos };
  if (Date.now() < S.staffUntil) return;
  {   // v1.3.0: ANTI-ATASCO de Lady: 4 s sin moverse y sin pegar → flecha a una casilla libre; 12 s → rehace la ruta
    const u = W.trail.length ? W.trail[W.trail.length - 1][0] : Date.now(), quieto = Date.now() - Math.max(u, W.pego || 0, W.desde || (W.desde = Date.now()));
    if (targeted()) W.pego = Date.now();
    else if (quieto > 4000 && cd('antiatasco', 900)) {
      const li = [[1,0,'ArrowRight'],[-1,0,'ArrowLeft'],[0,1,'ArrowDown'],[0,-1,'ArrowUp']].filter(([a, b]) => FLOOR.has(L.px(pos.x + a, pos.y + b, 8)) && !S.danger(pos.x + a, pos.y + b));
      if (li.length) { W.aa = ((W.aa || 0) + 1) % li.length; arrowStep(li[W.aa][0], li[W.aa][1]); S.L('quieto ' + Math.round(quieto / 1000) + ' s → flecha para desatascar'); }
      if (quieto > 12000 && cd('rehaz', 10000)) { W.wp = []; W.i = 0; W.path = null; W.clickT = null; S.L('12 s sin moverme → rehago la ruta'); return; }
    } }
  // v1.0.6: "There is no way" / "You cannot walk here" → no quedarse quieto: soltar la larva inalcanzable y seguir la ruta
  if (S.noway && Date.now() - S.noway < 1500) { S.noway = 0; S.noways = (S.noways || 0) + 1;
    if (targeted()) { fila(targeted()); S.noAtkUntil = Date.now() + 3000; W.monNoTgt = Date.now() - 8000; S.L('no way → suelto la larva y sigo'); }
    else if (W.wp.length) { if ((W.flTry || 0) < 2) { W.flTry = (W.flTry || 0) + 1; W.flechas = Date.now() + 6000; S.L('no way (veneno en el pasillo) → paso con flechas'); } else { W.flTry = 0; W.i = (W.i + 1) % W.wp.length; S.L('no way → siguiente punto ' + (W.i + 1)); } }
    W.path = null; W.clickT = null; W.stuckSince = Date.now(); W.lastClick = 0; }
  if (S.danger(pos.x, pos.y)) {   // v1.0.7: apartarse SIEMPRE, también pegando (antes no encontraba casilla y se quedaba clavado al lado del agujero)
    const h = S.HOLES.map(h => [h, Math.max(Math.abs(h[0] - pos.x), Math.abs(h[1] - pos.y))]).sort((a, b) => a[1] - b[1])[0][0];
    const hd = (x, y) => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y));
    if (Date.now() - W.lastClick <= 700) return;
    const sal = salida(pos);   // v1.2.3: primero, camino real hasta fuera de la zona (sin paredes ni pisar el agujero), de casilla en casilla
    if (sal) { W.lastClick = Date.now(); screenClick(sal[0] - pos.x, sal[1] - pos.y); S.L('⚠ zona agujero → salgo por ' + sal); return; }
    let b = null, bs = -1e9; for (let dx = -6; dx <= 6; dx++) for (let dy = -4; dy <= 4; dy++) { const x = pos.x + dx, y = pos.y + dy; if (!FLOOR.has(L.px(x, y, 8)) || hd(x, y) <= 1) continue; if (dx * (pos.x - h[0]) + dy * (pos.y - h[1]) <= 0) continue; /* solo hacia el lado contrario al agujero, nunca cruzándolo */ const sc = hd(x, y) * 3 - (Math.abs(dx) + Math.abs(dy)); if (sc > bs) { bs = sc; b = [dx, dy]; } }
    if (Date.now() - W.lastClick > 700) { W.lastClick = Date.now();
      if (b) { screenClick(b[0], b[1]); S.L('⚠ zona agujero → me aparto (' + b + ')'); }
      else { const k = Math.abs(pos.x - h[0]) >= Math.abs(pos.y - h[1]) ? (pos.x < h[0] ? 'ArrowLeft' : 'ArrowRight') : (pos.y < h[1] ? 'ArrowUp' : 'ArrowDown'); KC[k] = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[k]; press(k); S.L('⚠ agujero → flecha ' + k); } }
    return; }
  if (targeted()) { W.stuckSince = Date.now(); W.path = null; W.clickT = null; W.monNoTgt = 0; return; }
  // v1.0.4: si hay una larva en Battle, NO seguir la ruta: esperar a engancharla (F1). Solo si en 8 s no se puede atacar a ninguna, seguir andando.
  if (mons().filter(llego).length) { if (!W.monNoTgt) W.monNoTgt = Date.now(); if (Date.now() - W.monNoTgt < 2000 && Date.now() > (S.noAtkUntil || 0)) { W.stuckSince = Date.now(); W.path = null; W.clickT = null; return; } }
  else W.monNoTgt = 0;
  const g = W.wp[W.i];
  if (Math.max(Math.abs(g[0] - pos.x), Math.abs(g[1] - pos.y)) <= 2) {
    W.flechas = 0; W.flTry = 0; W.stk = 0;   // v1.3.0: sin esperas en los puntos
    W.i = (W.i + 1) % W.wp.length; if (!W.i) W.laps++;
    // v1.0.5: desde la 2ª vuelta, los puntos donde nunca ha salido nada se saltan 2 de cada 3 vueltas
    if (W.laps >= 1 && W.laps % 3 !== 0 && W.wp.some((_, j) => (S.heat[j] || 0) > 0)) { let g2 = 0; while (!(S.heat[W.i] || 0) && g2++ < W.wp.length) { W.i = (W.i + 1) % W.wp.length; if (!W.i) W.laps++; } }
    W.path = null; W.clickT = null; S.L('punto ' + (W.i + 1) + '/' + W.wp.length + ' (vuelta ' + (W.laps + 1) + ')'); return; }
  if (Date.now() - W.stuckSince > 2000) { W.path = null; W.clickT = null; W.stuckSince = Date.now(); W.stk = (W.stk || 0) + 1; if (W.stk === 1 && Date.now() > (W.flechas || 0)) { W.flechas = Date.now() + 6000; S.L('atascado → pruebo con flechas (por si hay veneno)'); } if (W.stk >= 3) { W.stk = 0; W.i = (W.i + 1) % W.wp.length; S.L('atascado → punto ' + (W.i + 1)); } return; }
  if (!W.path) W.path = path(pos, g); if (!W.path) { W.i = (W.i + 1) % W.wp.length; return; }
  let idx = 0; for (let i = 0; i < W.path.length; i++) if (W.path[i][0] === pos.x && W.path[i][1] === pos.y) idx = i + 1;
  W.path = W.path.slice(idx);
  if (Date.now() < (W.flechas || 0) && W.path.length) { if (Date.now() - W.lastClick >= 230) { arrowStep(W.path[0][0] - pos.x, W.path[0][1] - pos.y); W.lastClick = Date.now(); } return; }   // v1.3.0: pasa por encima del veneno
  let tgt = null; for (let i = 0; i < W.path.length; i++) { const [x, y] = W.path[i]; if (Math.abs(x - pos.x) > 6 || Math.abs(y - pos.y) > 4) break; tgt = W.path[i]; if (S.danger(x, y, 3) && i >= 1) break; }
  if (!tgt) { W.path = null; return; }
  const ct = W.clickT, nr = ct && Math.max(Math.abs(ct[0] - pos.x), Math.abs(ct[1] - pos.y)) <= 1;
  if (!ct || nr || Date.now() - W.lastClick > 1500) { screenClick(tgt[0] - pos.x, tgt[1] - pos.y); W.clickT = tgt; W.lastClick = Date.now(); }
}
function fallCheck() {
  if (!L.pos || S.zone !== 'larvas') return; const p8 = L.loc(L.pos, 2, [8]); if (p8.sc >= 0.9) return;
  const p9 = L.loc(L.pos, 8, [9]); if (p9.sc >= 0.9 && p9.sc > p8.sc && cd('rope', 2500)) S.rope();
}
async function boot() {
  if (!document.getElementById('minimap') || !bar('health-bar')) return setTimeout(boot, 3000);
  badge = document.createElement('div'); badge.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:2147483000;background:rgba(0,0,0,.8);color:#9f9;font:11px monospace;padding:3px 6px;border-radius:4px'; document.body.appendChild(badge);
  // v1.1.0: botón PARAR / SEGUIR caza (la cura sigue siempre). Recuerda el estado aunque recargues.
  try { S.paused = localStorage.getItem('__ladyflow_paused') === '1'; } catch (e) {}
  S.btn = document.createElement('button');
  S.btn.style.cssText = 'position:fixed;left:6px;bottom:28px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;border:2px solid #fff;color:#fff;cursor:pointer';
  const paint = () => { S.btn.textContent = S.paused ? '▶ SEGUIR CAZA' : '⏸ PARAR CAZA'; S.btn.style.background = S.paused ? '#1a7f1a' : '#a01818'; };
  S.setPaused = v => { S.paused = v; try { localStorage.setItem('__ladyflow_paused', v ? '1' : '0'); } catch (e) {} if (v && targeted()) fila(targeted()); if (!v) S.staffUntil = 0; paint(); S.L(v ? 'CAZA PARADA (la cura sigue)' : 'CAZA EN MARCHA'); };
  S.btn.onclick = e => { e.stopPropagation(); S.setPaused(!S.paused); };
  paint(); document.body.appendChild(S.btn);
  await loadMap();
  if (!findZone()) S.L('no estoy en ninguna zona de caza (larvas / Cyclopolis 8) — espero');
  const safe = f => () => { try { f(); } catch (e) { S.L('err ' + e.message); } };
  const jobs = [[safe(healAtk), 200], [safe(extras), 250], [safe(walker), 150], [() => loadMap().catch(() => {}), 60000], [safe(fallCheck), 1200], [safe(() => { if (!L.pos) findZone(); }), 8000]].map(([f, ms]) => ({ f, ms, t: 0 }));
  S.worker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),50)'], { type: 'text/javascript' })));
  S.worker.onmessage = () => { const n = Date.now(); for (const j of jobs) if (n - j.t >= j.ms) { j.t = n; j.f(); } };
  jobs.push({ f: safe(aviso.scan), ms: 500, t: 0 });   // v1.2.2: aviso F12
  S.L('ON Best Mage larvas a espada (clic en Battle)');
}
boot();
})();
