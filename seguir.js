// Minibia SEGUIR JM — v1.6.4 (18-12-2026): el corte de compartir-pestaña solo en LADY; Don puede volver a usar «Tapada» (tapado/minimizado no pinta el juego y no ve a Lady).
// v1.6.3 (18-12-2026, CEO «libérame a tope Lady»): en Lady el botón es MODO DRAGÓN: con ON mata del todo la caza de larvas (Worker, mapa de calor, rastro de 8.000 pasos que se reescribía en cada paso) y no la deja volver.
// v1.6.2 (18-12-2026, CEO «Lady va súper lagueada»): GRABAR CUEVA APAGADO en Lady (búsqueda de posición en el hilo del juego = tirones). Se rehará en un Worker.
// v1.6.1 (18-12-2026, CEO: «quítame lo de compartiendo, revienta el juego»): corta el compartir-pestaña (Tapada) al cargar y cada 5 s.
// v1.6.0 (18-12-2026): (1) GRABAR CUEVA ligero: escucha cuándo el juego guarda un trozo de minimapa (IndexedDB 'minimap') y solo busca la posición en ESE trozo; luego sigue con búsquedas de 3 casillas. (2) Loot: ya no necesita el título «Loot List»: vale cualquier casilla/interruptor visible cuya fila diga un objeto del Cave Dragon.
// v1.5.0 (18-12-2026, lista del CEO): el botón deja la Loot List como él quiere para CAVE DRAGONS — marca SI, desmarca NO, y no toca ningún objeto que no suelte el Cave Dragon.
// v1.4.0 (18-12-2026): con Settings → Automations → Loot List abierto sale un botón «✅ MARCAR TODO EL LOOT» que marca todas las casillas sin marcar de esa lista.
// v1.3.1 (18-12-2026): APAGADA la búsqueda global de posición de Lady (comía un núcleo y el PC iba lento).
// v1.3.0 (18-12-2026): Don pega AL MISMO bicho que Lady: el más herido de Battle (el que ella está bajando); cambia si otro está 10 puntos más bajo.
// v1.2.0 (18-12-2026): F8 HMM al bicho marcado cuando su vida en Battle baja del 25% (el dragón huye), en Lady y en Don, cada 2 s.
// v1.1.0 (18-12-2026): si al llegar a donde la vio sigue sin verla, usa la escalera de mano (clic derecho en su casilla) y luego la cuerda (F5 + su casilla); a los 20 s sin ella, pitido y quieto.
// v1.0.0 (18-12-2026, CEO: dragones en party, «que vaya encima de ella, no al lado»).
// En DON RASCADITAS: sigue a Lady Flow y se pone en SU MISMA casilla; si sale un bicho en Battle y no tiene objetivo, F1 (ataca al más cercano).
//   Si Lady desaparece de pantalla (escalera/agujero), va a la última casilla donde la vio.
// En LADY FLOW: no toca nada; solo intenta saber su posición (minimapa vs mapa guardado del juego) y la apunta para aprender la cueva.
// Botón abajo a la derecha: SEGUIR ON/OFF (se guarda). No envía nada fuera.
(() => {
  const VER = '1.6.4';
  if (window.__jmSeguir && window.__jmSeguir.stop) { try { window.__jmSeguir.stop(); } catch (e) {} }
  const LIDER = 'Lady Flow', YO_FOLLOW = 'Don Rascaditas';
  const S = window.__jmSeguir = { VER, log: [], on: localStorage.getItem('__jmSeguirOn') !== '0', pos: null, n: { paso: 0, clic: 0, atk: 0 } };
  S.L = m => { S.log.push(new Date().toTimeString().slice(0, 8) + ' ' + m); if (S.log.length > 60) S.log.shift(); };
  const charName = () => { const e = document.querySelector('.character-select-row.selected .character-select-name'); return e ? e.textContent.trim() : ''; };
  const KC = { F1: 112, F5: 116, F8: 119, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
  const press = k => { const o = { key: k, code: k, keyCode: KC[k], which: KC[k], bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
  function clickAt(el, x, y) {
    const pv = (t, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
    const ev = (t, b) => el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, view: window }));
    pv('pointerdown', 1); ev('mousedown', 1); setTimeout(() => { pv('pointerup', 0); ev('mouseup', 0); ev('click', 0); }, 50);
  }
  const screenClick = (dx, dy) => { const s = document.getElementById('screen'); const r = s.getBoundingClientRect(); const T = r.width / 15; clickAt(s, r.x + (7.5 + dx) * T, r.y + (5.5 + dy) * T); };
  const last = {}; const cd = (k, ms) => { const t = Date.now(); if (t - (last[k] || 0) < ms) return false; last[k] = t; return true; };

  // dónde está Lady respecto a mí, en casillas (por las etiquetas de nombre que pinta el juego)
  function offset(yo, otro) {
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === yo), b = all.find(e => e.textContent.trim() === otro); if (!a) return null; if (!b) return { fuera: true };
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return { dx: Math.round((rb.x + rb.width / 2 - ra.x - ra.width / 2) / T), dy: Math.round((rb.y - ra.y) / T) };
  }
  const battle = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && getComputedStyle(w).display !== 'none');
  const nm = w => ((w.querySelector('.battle-window-target-title') || {}).textContent || w.textContent || '').trim();
  const esJugador = w => /\b(Lady Flow|Don Rascaditas|Matadorr|Best Mage)\b/.test(w.textContent) || /\[\d{1,4}\]/.test(w.textContent) || !!w.querySelector('[class*=skull],[class*=party],[class*=guild]');

  let visto = null, busca = null;
  function usar() {   // «usar» la casilla propia: clic derecho (escalera de mano)
    const sc = document.getElementById('screen'); if (!sc) return; const r = sc.getBoundingClientRect(), T = r.width / 15, x = r.x + 7.5 * T, y = r.y + 5.5 * T;
    const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2, view: window };
    sc.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons: 2, pointerId: 1, pointerType: 'mouse', isPrimary: true })); sc.dispatchEvent(new MouseEvent('mousedown', { ...o, buttons: 2 }));
    setTimeout(() => { sc.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true })); sc.dispatchEvent(new MouseEvent('mouseup', { ...o, buttons: 0 })); sc.dispatchEvent(new MouseEvent('contextmenu', { ...o, buttons: 0 })); }, 50);
  }
  function pita() { try { const a = new AudioContext(), g = a.createGain(); g.gain.value = 0.15; g.connect(a.destination); [0, 0.35].forEach(d => { const os = a.createOscillator(); os.frequency.value = 740; os.connect(g); os.start(a.currentTime + d); os.stop(a.currentTime + d + 0.2); }); } catch (e) {} }
  function seguir() {
    const o = offset(YO_FOLLOW, LIDER); if (!o) return;
    // pegar: bicho en Battle y sin objetivo → F1
    const ms = battle().filter(w => !esJugador(w)), tg = ms.find(w => /red/i.test(w.style.border || ''));
    const pcOf = w => { const hb = w.querySelector('.battle-window-target-stats-bar.health'); const v = hb ? parseFloat(hb.style.width) : NaN; return isNaN(v) ? 100 : v; };
    const herido = ms.slice().sort((a, b) => pcOf(a) - pcOf(b))[0];
    if (herido && (!tg ? true : pcOf(herido) <= pcOf(tg) - 10) && herido !== tg && cd('atk', 1500)) {
      if (!tg && pcOf(herido) >= 100) { press('F1'); S.n.atk++; S.L('ataco al más cercano (' + nm(herido) + ')'); }
      else { const r = herido.getBoundingClientRect(); clickAt(herido, r.x + r.width / 2, r.y + r.height / 2); S.n.atk++; S.L('al de Lady → ' + nm(herido) + ' al ' + pcOf(herido) + '%'); }
    }
    if (o.fuera) {
      const t = Date.now();
      if (visto && t - visto.t < 8000 && cd('perdida', 1500)) { screenClick(visto.dx, visto.dy); S.n.clic++; S.L('Lady fuera de vista → voy a donde estaba (' + visto.dx + ',' + visto.dy + ')'); visto = null; busca = { t, f: 0 }; return; }
      if (!busca) return;
      const dt = t - busca.t;
      if (busca.f === 0 && dt > 3000) { busca.f = 1; usar(); S.L('sigue sin verla → uso la escalera de mano (clic derecho en mi casilla)'); }
      else if (busca.f === 1 && dt > 6000) { busca.f = 2; press('F5'); setTimeout(() => screenClick(0, 0), 250); S.L('sigue sin verla → cuerda F5 en mi casilla'); }
      else if (busca.f === 2 && dt > 20000) { busca.f = 3; pita(); S.L('⚠ 20 s sin ver a Lady → me quedo quieto, ven a por mí'); }
      return;
    }
    if (busca) S.L('Lady otra vez a la vista'); busca = null;
    visto = { dx: o.dx, dy: o.dy, t: Date.now() };
    if (!o.dx && !o.dy) return;                                       // encima de ella: perfecto
    if (Math.abs(o.dx) <= 1 && Math.abs(o.dy) <= 1) {                 // pegada: un paso con flechas
      if (cd('paso', 250)) { press(o.dx > 0 ? 'ArrowRight' : o.dx < 0 ? 'ArrowLeft' : o.dy > 0 ? 'ArrowDown' : 'ArrowUp'); S.n.paso++; }
      return;
    }
    if (cd('clic', 500)) { screenClick(o.dx, o.dy); S.n.clic++; }    // lejos: clic en su casilla y anda el juego
  }

  /* ---------- LADY: posición para aprender la cueva ---------- */
  const M = new Map(); let mapaT = 0;
  async function loadMap() {
    const db = await new Promise((r, j) => { const q = indexedDB.open('game'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });
    const all = await new Promise(r => { const q = db.transaction('minimap', 'readonly').objectStore('minimap').getAll(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
    M.clear(); for (const a of all) M.set(String(a.chunk), a.data); mapaT = Date.now();
  }
  const px = (x, y, z) => { const d = M.get(Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.' + z); if (!d) return -1; const i = ((y % 128) * 128 + (x % 128)) * 4; return (d.data[i] << 16) | (d.data[i + 1] << 8) | d.data[i + 2]; };
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });
  const samp = (st = 2) => { const mm = document.getElementById('minimap'); if (!mm) return []; cx.drawImage(mm, 0, 0); const d = cx.getImageData(0, 0, 160, 160).data; const o = []; for (let v = 0; v < 160; v += st) for (let u = 0; u < 160; u += st) { const i = (v * 160 + u) * 4; if (d[i + 3] < 255) continue; const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (!a || a === 0xff0000 || a === 0xffff00) continue; o.push([u - 80, v - 80, a]); } return o; };
  function prueba(Sm, x, y, z, tope) { let ok = 0, mal = 0; for (const [du, dv, a] of Sm) { const q = px(x + du, y + dv, z); if (q <= 0) continue; if (q === a) ok++; else if (++mal > tope) return 0; } const n = ok + mal; return n > 50 ? ok / n : 0; }
  function local(p, rad, zs) { const Sm = samp(4); let b = { sc: 0 }; for (const z of zs) for (let x = p.x - rad; x <= p.x + rad; x++) for (let y = p.y - rad; y <= p.y + rad; y++) { const sc = prueba(Sm, x, y, z, Sm.length * 0.1); if (sc > b.sc) b = { x, y, z, sc }; } return b; }
  // el juego guarda el minimapa por trozos de 128x128: si guarda uno, estamos en él
  const hot = new Map();
  try {
    const P = IDBObjectStore.prototype;
    if (!P.__jmHook) { const op = P.put; P.put = function (v) { try { if (this.name === 'minimap' && v) { const f = window.__jmSeguir && window.__jmSeguir._mm; if (f) { if (v.chunk != null && v.data) f(String(v.chunk), v.data); else if (arguments[1] != null) f(String(arguments[1]), v.data || v); } } } catch (e) {} return op.apply(this, arguments); }; P.__jmHook = 1; }
  } catch (e) {}
  S._mm = (k, d) => { M.set(k, d); hot.set(k, Date.now()); };
  let buscando = false;
  async function global() {
    if (buscando) return; buscando = true;
    try {
      if (!mapaT) await loadMap();
      const Sm = samp(); if (Sm.length < 150) return;
      const pre = Sm.filter((_, i) => i % Math.max(1, Math.floor(Sm.length / 60)) === 0);
      const keys = [...hot.entries()].filter(([, t]) => Date.now() - t < 180000).map(([k]) => k);
      if (!keys.length) { if (Date.now() - (last.avisoHot || 0) > 60000) { last.avisoHot = Date.now(); S.L('esperando a que el juego guarde el minimapa de esta zona…'); } return; }
      let b = { sc: 0 };
      for (const k of keys) {
        const [cX, cY, z] = k.split('.').map(Number);
        for (let x = cX * 128; x < cX * 128 + 128; x++) { for (let y = cY * 128; y < cY * 128 + 128; y++) {
          let ok = 0, mal = 0; for (const [du, dv, a] of pre) { const q = px(x + du, y + dv, z); if (q <= 0) continue; if (q === a) ok++; else if (++mal > 4) break; }
          if (mal > 4 || ok < 25) continue;
          const sc = prueba(Sm, x, y, z, Sm.length * 0.1); if (sc > b.sc) b = { x, y, z, sc };
        } if (x % 16 === 15) await new Promise(r => setTimeout(r, 0)); }
      }
      if (b.sc > 0.9) { S.pos = b; S.L('posición ' + b.x + ',' + b.y + ',' + b.z + ' (' + Math.round(b.sc * 100) + '%)'); }
    } catch (e) { S.L('error buscando: ' + e); } finally { buscando = false; last.global = Date.now(); }
  }
  function rastro() {
    if (!S.pos) { if (Date.now() - (last.global || 0) > 20000) global(); return; }
    let b = local(S.pos, 3, [S.pos.z]); if (b.sc < 0.85) b = local(S.pos, 10, [S.pos.z - 1, S.pos.z, S.pos.z + 1]);
    if (b.sc < 0.85) { S.pos = null; S.L('me he perdido → busco otra vez'); return; }
    if (b.x !== S.pos.x || b.y !== S.pos.y || b.z !== S.pos.z) {
      try { const T = JSON.parse(localStorage.getItem('__jmCueva') || '[]'); T.push([Date.now(), b.x, b.y, b.z]); if (T.length > 20000) T.splice(0, T.length - 20000); localStorage.setItem('__jmCueva', JSON.stringify(T)); localStorage.setItem('__jmCuevaPos', [b.x, b.y, b.z].join(',')); } catch (e) {}
    }
    S.pos = b;
  }

  /* ---------- botón ---------- */
  const bt = document.createElement('div');
  bt.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff';
  const pinta = () => { const yo = charName(); bt.style.display = yo === YO_FOLLOW || yo === LIDER ? '' : 'none'; bt.textContent = (yo === LIDER ? '🐉 MODO DRAGÓN ' : '👣 SEGUIR A LADY ') + (S.on ? 'ON' : 'OFF') + (yo === LIDER && S.pos ? ' · ' + S.pos.x + ',' + S.pos.y + ',' + S.pos.z : ''); bt.style.background = S.on ? '#1a7f37' : '#8a1c1c'; };
  bt.onclick = () => { S.on = !S.on; localStorage.setItem('__jmSeguirOn', S.on ? '1' : '0'); S.L(S.on ? 'ON' : 'OFF'); pinta(); };
  document.body.appendChild(bt);

  // HMM al que huye: bicho marcado (borde rojo) con su barra de vida en Battle <= 25%
  function hmm() {
    const t = battle().find(w => /red/i.test(w.style.border || '')); if (!t || esJugador(t)) return;
    const hb = t.querySelector('.battle-window-target-stats-bar.health'); const pc = hb ? parseFloat(hb.style.width) : NaN;
    if (pc > 0 && pc <= 25 && cd('hmm', 2000)) { press('F8'); S.n.hmm = (S.n.hmm || 0) + 1; S.L('HMM F8 → ' + nm(t) + ' al ' + pc + '%'); }
  }
  // LOOT LIST: contenedor visible que dice «Loot List» y tiene casillas
  const lb = document.createElement('div');
  lb.style.cssText = 'position:fixed;right:8px;bottom:40px;z-index:2147483001;font:bold 13px system-ui,sans-serif;padding:6px 12px;border-radius:6px;cursor:pointer;background:#b8860b;color:#fff;display:none';
  document.body.appendChild(lb);
  const CAJA = 'input[type=checkbox],[role=checkbox],[role=switch],[aria-checked]';
  function lootPanel() { return document.body; }
  const marcado = x => x.matches('input') ? x.checked : x.getAttribute('aria-checked') != null ? x.getAttribute('aria-checked') === 'true' : /\b(checked|active|on|selected|enabled)\b/i.test(x.className || '');
  function casillas() { return [...document.querySelectorAll(CAJA)].filter(x => (x.offsetParent || (x.parentElement && x.parentElement.offsetParent)) && !x.closest('#battle-window')); }
  const SI = ['gold coin', 'small ruby', 'green dragon scale', 'burst arrow', 'knight legs', 'dragon hammer', 'serpent sword', 'knight armor', 'small diamond', 'dragonbone staff', 'dragon shield', 'royal helmet', 'cave dragon shield', 'cave dragon trophy'];
  const NO = ['dragon ham', 'steel shield', 'crossbow', 'longsword', 'steel helmet', 'broadsword', 'plate legs', 'double axe', 'wand of dragonbreath', 'life crystal'];
  const norm = t => String(t || '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  function nombreDe(x) {   // texto de la fila de la casilla (la fila más pequeña que tenga texto)
    if (x.id) { const l = document.querySelector('label[for="' + x.id + '"]'); if (l && norm(l.textContent)) return norm(l.textContent); }
    let e = x; for (let i = 0; i < 4 && e; i++) { e = e.parentElement; if (e && norm(e.textContent) && e.querySelectorAll(CAJA).length === 1) return norm(e.textContent); }
    return '';
  }
  const TODOS = [...SI, ...NO].sort((a, b) => b.length - a.length);
  const quiero = n => { if (!n || n.length > 60) return null; const h = TODOS.find(t => (' ' + n + ' ').includes(' ' + t + ' ') || (' ' + n + ' ').includes(' ' + t + 's ')); return h ? SI.includes(h) : null; };
  function plan(c) { const r = []; for (const x of casillas(c)) { const q = quiero(nombreDe(x)); if (q !== null && marcado(x) !== q) r.push([x, q]); } return r; }
  function pintaLoot() { const c = lootPanel(); if (!c) { lb.style.display = 'none'; return; } const cs = casillas(c), vistos = cs.filter(x => quiero(nombreDe(x)) !== null).length; if (!vistos) { lb.style.display = 'none'; return; } const p = plan(c).length; lb.style.display = ''; lb.textContent = p ? '🐉 LOOT CAVE DRAGON: cambiar ' + p + ' (de ' + vistos + ' encontrados)' : '🐉 LOOT CAVE DRAGON: listo (' + vistos + ' de 24)'; }
  lb.onclick = () => { const c = lootPanel(); if (!c) return; let n = 0; for (const [x, q] of plan(c)) { x.click(); if (x.matches('input') && x.checked !== q) { x.checked = q; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } n++; } S.L('loot cave dragon: cambiadas ' + n); try { localStorage.setItem('__jmLootMarcado', new Date().toISOString() + ' ' + n); } catch (e) {} pintaLoot(); };
  function sinCompartir() { if (charName() !== LIDER) return; for (const k of Object.keys(window)) { if (!/viva/i.test(k)) continue; const v = window[k]; if (v && typeof v.getTracks === 'function') { const vivos = v.getTracks().filter(t => t.readyState === 'live'); if (vivos.length) { vivos.forEach(t => t.stop()); S.L('compartir pestaña cortado (' + k + ')'); } } } }
  sinCompartir();
  function libera() {   // Lady en dragones: fuera la caza de larvas entera
    const lf = window.__LF; if (!lf) return;
    try { if (lf.setPaused) lf.setPaused(true); } catch (e) {}
    try { if (lf.worker && lf.worker.terminate) lf.worker.terminate(); } catch (e) {}
    try { if (lf.stop) lf.stop(); } catch (e) {}
    try { Object.defineProperty(lf, 'worker', { configurable: true, get() { return {}; }, set(w) { try { w.terminate(); } catch (e) {} } }); } catch (e) {}
    try { if (lf.walk) lf.walk.on = false; } catch (e) {}
    document.querySelectorAll('canvas').forEach(c => { if (c.style.position === 'fixed' && c.style.pointerEvents === 'none' && c.width === 160) c.remove(); });
    window.__LF = null; S.L('modo dragón: caza de larvas apagada del todo');
  }
  let ocupado = false;
  async function tick() {
    if (ocupado) return; ocupado = true;
    try { const yo = charName(); if (yo === YO_FOLLOW || yo === LIDER) hmm(); if (S.on) { if (yo === YO_FOLLOW) seguir(); else if (yo === LIDER && cd('libera', 3000)) libera(); } if (cd('pinta', 1000)) pinta(); if (cd('loot', 2500)) pintaLoot(); if (cd('viva', 5000)) sinCompartir(); }
    catch (e) { S.err = String(e); } finally { ocupado = false; }
  }
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => { w.terminate(); bt.remove(); lb.remove(); };
  S.L('v' + VER + ' activa'); console.log('[Minibia Seguir JM] v' + VER + ' activa');
})();
