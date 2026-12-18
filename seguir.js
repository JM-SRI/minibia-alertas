// Minibia SEGUIR JM — v1.7.2 (18-12-2026): búsqueda en todo el mapa ACOTADA: solo los trozos que contienen el color más raro del minimapa actual (y sus vecinos); si falla, no reintenta hasta 5 min.
// v1.7.1 (18-12-2026): si en 45 s el juego no guarda minimapa, el Worker busca en TODO el mapa guardado (fuera del juego). Mientras no hay posición, el estado va en el latido (campo p).
// v1.7.0 (18-12-2026, CEO «ve grabando todo el hunt»): GRABAR la cueva otra vez, pero la búsqueda de posición va en un Worker aparte (fuera del hilo del juego). La página solo copia el minimapa (160x160) una vez por segundo.
// v1.6.4 (18-12-2026): el corte de compartir-pestaña solo en LADY; Don puede volver a usar «Tapada» (tapado/minimizado no pinta el juego y no ve a Lady).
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
  const VER = '1.7.2';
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

  /* ---------- LADY: posición para aprender la cueva (v1.7.0: todo el cálculo en un Worker) ---------- */
  const WK = `
    const M = new Map(), hot = new Map(); let pos = null, listo = false, ultG = 0, espera = 15000; const t0 = Date.now();
    const px = (x, y, z) => { const d = M.get(Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.' + z); if (!d) return -1; const i = ((y % 128) * 128 + (x % 128)) * 4; return (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; };
    function prueba(Sm, x, y, z, tope) { let ok = 0, mal = 0; for (let i = 0; i < Sm.length; i += 3) { const q = px(x + Sm[i], y + Sm[i + 1], z); if (q <= 0) continue; if (q === Sm[i + 2]) ok++; else if (++mal > tope) return 0; } const n = ok + mal; return n > 50 ? ok / n : 0; }
    function local(Sm, p, rad, zs) { let b = { sc: 0 }; const t = Sm.length / 3 * 0.1; for (const z of zs) for (let x = p.x - rad; x <= p.x + rad; x++) for (let y = p.y - rad; y <= p.y + rad; y++) { const sc = prueba(Sm, x, y, z, t); if (sc > b.sc) b = { x, y, z, sc }; } return b; }
    function global(Sm) {
      const pre = []; const paso = Math.max(1, Math.floor(Sm.length / 3 / 60)); for (let i = 0; i < Sm.length; i += 3 * paso) pre.push(Sm[i], Sm[i + 1], Sm[i + 2]);
      let ks = [...hot.entries()].filter(([, t]) => Date.now() - t < 300000).map(([k]) => k); if (!ks.length) { if (Date.now() - t0 < 45000) return { sc: 0, espera: 1 }; const cnt = new Map(); for (let i = 2; i < Sm.length; i += 3) cnt.set(Sm[i], (cnt.get(Sm[i]) || 0) + 1);
        const raros = [...cnt.entries()].filter(([, n]) => n >= 3).sort((a, b) => a[1] - b[1]).slice(0, 2).map(([c]) => c);
        const cand = new Set();
        for (const [k, d] of M) { let ok = 0; for (const c of raros) { const r = (c >> 16) & 255, g = (c >> 8) & 255, bl = c & 255; for (let i = 0; i < d.length; i += 4) if (d[i] === r && d[i + 1] === g && d[i + 2] === bl) { ok++; break; } } if (ok === raros.length) { const [a, b2, z] = k.split('.').map(Number); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const kk = (a + dx) + '.' + (b2 + dy) + '.' + z; if (M.has(kk)) cand.add(kk); } } }
        ks = [...cand]; postMessage({ log: 'busco en ' + ks.length + ' de ' + M.size + ' trozos' }); }
      let b = { sc: 0 }; const t = Sm.length / 3 * 0.1;
      for (const k of ks) { const [cX, cY, z] = k.split('.').map(Number);
        for (let x = cX * 128; x < cX * 128 + 128; x++) for (let y = cY * 128; y < cY * 128 + 128; y++) {
          let ok = 0, mal = 0; for (let i = 0; i < pre.length; i += 3) { const q = px(x + pre[i], y + pre[i + 1], z); if (q <= 0) continue; if (q === pre[i + 2]) ok++; else if (++mal > 4) break; }
          if (mal > 4 || ok < 25) continue; const sc = prueba(Sm, x, y, z, t); if (sc > b.sc) b = { x, y, z, sc }; } }
      return b;
    }
    (async () => { try { const db = await new Promise((r, j) => { const q = indexedDB.open('game'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });
      const all = await new Promise(r => { const q = db.transaction('minimap', 'readonly').objectStore('minimap').getAll(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
      for (const a of all) M.set(String(a.chunk), a.data && a.data.data ? a.data.data : a.data); listo = true; postMessage({ log: 'mapa cargado: ' + M.size + ' trozos' }); } catch (e) { listo = true; postMessage({ log: 'sin mapa guardado: ' + e }); } })();
    onmessage = e => { const m = e.data;
      if (m.k) { M.set(m.k, m.d); hot.set(m.k, Date.now()); return; }
      if (!m.s || !listo) return; const Sm = m.s; if (Sm.length < 450) return;
      if (pos) { let b = local(Sm, pos, 3, [pos.z]); if (b.sc < 0.85) b = local(Sm, pos, 10, [pos.z - 1, pos.z, pos.z + 1]); if (b.sc < 0.85) { pos = null; postMessage({ log: 'me he perdido → busco otra vez' }); return; } pos = b; postMessage({ pos }); return; }
      if (Date.now() - ultG < espera) return; ultG = Date.now(); const b = global(Sm); espera = b.sc > 0.9 || b.espera ? 15000 : 300000;
      if (b.sc > 0.9) { pos = b; postMessage({ pos, log: 'posición ' + b.x + ',' + b.y + ',' + b.z }); } else if (b.espera) postMessage({ log: 'esperando a que el juego guarde el minimapa de esta zona…' });
    };`;
  let wk = null, pend = [];
  function arrancaWk() { if (wk) return; wk = new Worker(URL.createObjectURL(new Blob([WK], { type: 'text/javascript' }))); wk.onmessage = e => { const m = e.data; if (m.log) { S.L(m.log); if (!S.pos) try { localStorage.setItem('__jmCuevaPos', 'estado: ' + m.log.slice(0, 80)); } catch (x) {} } if (m.pos) { const b = m.pos, p0 = S.pos; S.pos = b; if (!p0 || p0.x !== b.x || p0.y !== b.y || p0.z !== b.z) pend.push([Date.now(), b.x, b.y, b.z]); } }; }
  try {
    const P = IDBObjectStore.prototype;
    if (!P.__jmHook) { const op = P.put; P.put = function (v) { try { if (this.name === 'minimap' && v) { const f = window.__jmSeguir && window.__jmSeguir._mm; if (f) { const k = v.chunk != null ? String(v.chunk) : arguments[1] != null ? String(arguments[1]) : null; const d = v.data && v.data.data ? v.data.data : v.data || v; if (k) f(k, d); } } } catch (e) {} return op.apply(this, arguments); }; P.__jmHook = 1; }
  } catch (e) {}
  S._mm = (k, d) => { if (wk) try { wk.postMessage({ k, d: new Uint8ClampedArray(d) }); } catch (e) {} };
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });
  function rastro() {
    arrancaWk(); const mm = document.getElementById('minimap'); if (!mm) return;
    cx.drawImage(mm, 0, 0); const d = cx.getImageData(0, 0, 160, 160).data; const o = [];
    for (let v = 0; v < 160; v += 2) for (let u = 0; u < 160; u += 2) { const i = (v * 160 + u) * 4; if (d[i + 3] < 255) continue; const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (!a || a === 0xff0000 || a === 0xffff00) continue; o.push(u - 80, v - 80, a); }
    const s = Int32Array.from(o); wk.postMessage({ s }, [s.buffer]);
    if (pend.length && cd('guarda', 5000)) { try { let T = JSON.parse(localStorage.getItem('__jmCueva') || '[]'); const k = +(localStorage.getItem('__jmCuevaEnv') || 0); T = T.slice(Math.min(k, T.length)).concat(pend); pend = []; localStorage.setItem('__jmCueva', JSON.stringify(T.slice(-5000))); localStorage.setItem('__jmCuevaEnv', '0'); if (S.pos) localStorage.setItem('__jmCuevaPos', [S.pos.x, S.pos.y, S.pos.z].join(',')); } catch (e) {} }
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
    try { const yo = charName(); if (yo === YO_FOLLOW || yo === LIDER) hmm(); if (S.on) { if (yo === YO_FOLLOW) seguir(); else if (yo === LIDER) { if (cd('libera', 3000)) libera(); if (cd('rastro', 1000)) rastro(); } } if (cd('pinta', 1000)) pinta(); if (cd('loot', 2500)) pintaLoot(); if (cd('viva', 5000)) sinCompartir(); }
    catch (e) { S.err = String(e); } finally { ocupado = false; }
  }
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => { w.terminate(); if (wk) wk.terminate(); bt.remove(); lb.remove(); };
  S.L('v' + VER + ' activa'); console.log('[Minibia Seguir JM] v' + VER + ' activa');
})();
