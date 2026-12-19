// Minibia SEGUIR JM — v2.1.0 (19-12-2026, CEO: «desarrolla algo para que me siga Don Rascaditas cíclicamente a Lady Flow y haga lo mismo, subir escaleras, etc.»).
// SOLO en DON RASCADITAS. En Lady no hace NADA (ni graba, ni localiza, ni apaga su caza): cero lag.
// Botón abajo a la derecha en Don: «👣 SEGUIR A LADY» ON/OFF. Empieza en OFF (de noche Don va solo en scarabs).
//   ON: se pone en la MISMA casilla que Lady. Si hay bicho, pega al más herido (el que está bajando Lady); F8 HMM si huye (≤25%).
//   ESCALERAS: recuerda hacia dónde andaba Lady. Si desaparece de pantalla:
//     1) va a la casilla donde la vio + un paso más en su dirección (la escalera / el agujero);
//     2) a los 3 s, clic derecho en su casilla y en la de delante (escalera de mano);
//     3) a los 6 s, cuerda F5 en su casilla y en la de delante;
//     4) de 9 a 17 s, prueba las 4 casillas de alrededor (escalera de lado);
//     5) a los 25 s sin ella: pitido y quieto («ven a por mí»).
//   Con Seguir ON hay que tener la CAZA de Don en OFF (si no, su bot le lleva por su ruta) y su ventana a la vista.
(() => {
  const VER = '2.1.0';
  if (window.__jmSeguir && window.__jmSeguir.stop) { try { window.__jmSeguir.stop(); } catch (e) {} }
  const LIDER = 'Lady Flow', YO = 'Don Rascaditas', KEY = '__jmSeguir2On';
  const S = window.__jmSeguir = { VER, log: [], on: localStorage.getItem(KEY) === '1', n: { paso: 0, clic: 0, atk: 0, esc: 0, hmm: 0 } };
  S.L = m => { S.log.push(new Date().toTimeString().slice(0, 8) + ' ' + m); if (S.log.length > 60) S.log.shift(); };
  const charName = () => { const e = document.querySelector('.character-select-row.selected .character-select-name'); return e ? e.textContent.trim() : ''; };
  const KC = { F1: 112, F5: 116, F8: 119, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
  const press = k => { const o = { key: k, code: k, keyCode: KC[k], which: KC[k], bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
  function clickAt(el, x, y, der) {
    const btn = der ? 2 : 0, bs = der ? 2 : 1;
    const pv = (t, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: btn, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
    const ev = (t, b) => el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: btn, buttons: b, view: window }));
    pv('pointerdown', bs); ev('mousedown', bs);
    setTimeout(() => { pv('pointerup', 0); ev('mouseup', 0); ev(der ? 'contextmenu' : 'click', 0); }, 50);
  }
  const casilla = (dx, dy, der) => { const s = document.getElementById('screen'); if (!s) return; const r = s.getBoundingClientRect(); const T = r.width / 15; clickAt(s, r.x + (7.5 + dx) * T, r.y + (5.5 + dy) * T, der); };
  const last = {}; const cd = (k, ms) => { const t = Date.now(); if (t - (last[k] || 0) < ms) return false; last[k] = t; return true; };

  // dónde está Lady respecto a mí, en casillas (etiquetas de nombre que pinta el juego)
  function offset() {
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === YO), b = all.find(e => e.textContent.trim() === LIDER); if (!a) return null; if (!b) return { fuera: true };
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return { dx: Math.round((rb.x + rb.width / 2 - ra.x - ra.width / 2) / T), dy: Math.round((rb.y - ra.y) / T) };
  }
  const battle = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && getComputedStyle(w).display !== 'none');
  const nm = w => ((w.querySelector('.battle-window-target-title') || {}).textContent || w.textContent || '').trim();
  const esJugador = w => /\b(Lady Flow|Don Rascaditas|Matadorr|Best Mage)\b/.test(w.textContent) || /\[\d{1,4}\]/.test(w.textContent) || !!w.querySelector('[class*=skull],[class*=party],[class*=guild]');
  const pcOf = w => { const hb = w.querySelector('.battle-window-target-stats-bar.health'); const v = hb ? parseFloat(hb.style.width) : NaN; return isNaN(v) ? 100 : v; };
  function pita() { try { const a = new AudioContext(), g = a.createGain(); g.gain.value = 0.15; g.connect(a.destination); [0, 0.35].forEach(d => { const os = a.createOscillator(); os.frequency.value = 740; os.connect(g); os.start(a.currentTime + d); os.stop(a.currentTime + d + 0.2); }); } catch (e) {} }

  function pegar() {
    const ms = battle().filter(w => !esJugador(w)); if (!ms.length) return;
    const tg = ms.find(w => /red/i.test(w.style.border || ''));
    if (tg) { const pc = pcOf(tg); if (pc > 0 && pc <= 25 && cd('hmm', 2000)) { press('F8'); S.n.hmm++; S.L('HMM F8 → ' + nm(tg) + ' al ' + pc + '%'); } }
    const herido = ms.slice().sort((a, b) => pcOf(a) - pcOf(b))[0];
    if (herido && herido !== tg && (!tg || pcOf(herido) <= pcOf(tg) - 10) && cd('atk', 1500)) {
      if (!tg && pcOf(herido) >= 100) { press('F1'); S.n.atk++; S.L('ataco al más cercano (' + nm(herido) + ')'); }
      else { const r = herido.getBoundingClientRect(); clickAt(herido, r.x + r.width / 2, r.y + r.height / 2); S.n.atk++; S.L('al de Lady → ' + nm(herido) + ' al ' + pcOf(herido) + '%'); }
    }
  }

  let visto = null, dir = { dx: 0, dy: 1 }, busca = null;
  const sg = v => v > 0 ? 1 : v < 0 ? -1 : 0;
  function perdida() {
    const t = Date.now();
    if (!busca) {
      if (!visto || t - visto.t > 8000) return;
      // 1) a donde la vi + un paso más en su dirección (ahí está la escalera/agujero)
      const x = visto.dx + dir.dx, y = visto.dy + dir.dy;
      casilla(x, y); S.n.esc++; S.L('Lady desaparece → voy a (' + x + ',' + y + '), su dirección ' + dir.dx + ',' + dir.dy);
      busca = { t, f: 0, d: { ...dir } }; visto = null; return;
    }
    const dt = t - busca.t, d = busca.d;
    if (busca.f === 0 && dt > 3000) { busca.f = 1; casilla(0, 0, true); setTimeout(() => casilla(d.dx, d.dy, true), 600); S.L('sin verla → escalera de mano (mi casilla y la de delante)'); }
    else if (busca.f === 1 && dt > 6000) { busca.f = 2; press('F5'); setTimeout(() => casilla(0, 0), 250); setTimeout(() => { press('F5'); setTimeout(() => casilla(d.dx, d.dy), 250); }, 1200); S.L('sin verla → cuerda F5 (mi casilla y la de delante)'); }
    else if (busca.f >= 2 && busca.f <= 5 && dt > 9000 + (busca.f - 2) * 2000) {
      const L = [[d.dy, -d.dx], [-d.dy, d.dx], [d.dx, d.dy], [-d.dx, -d.dy]][busca.f - 2]; busca.f++;
      casilla(L[0], L[1]); S.L('sin verla → pruebo la casilla (' + L[0] + ',' + L[1] + ')');
    }
    else if (busca.f === 6 && dt > 25000) { busca.f = 7; pita(); S.L('⚠ 25 s sin ver a Lady → me quedo quieto, ven a por mí'); }
  }

  function seguir() {
    const o = offset(); if (!o) return;
    pegar();
    if (o.fuera) return perdida();
    if (busca) S.L('Lady otra vez a la vista (' + Math.round((Date.now() - busca.t) / 1000) + ' s)');
    busca = null;
    if (o.dx || o.dy) dir = { dx: sg(o.dx), dy: sg(o.dy) };     // hacia dónde se ha ido Lady
    visto = { dx: o.dx, dy: o.dy, t: Date.now() };
    if (!o.dx && !o.dy) return;                                   // encima de ella
    if (Math.abs(o.dx) <= 1 && Math.abs(o.dy) <= 1) {
      if (cd('paso', 250)) { press(o.dx > 0 ? 'ArrowRight' : o.dx < 0 ? 'ArrowLeft' : o.dy > 0 ? 'ArrowDown' : 'ArrowUp'); S.n.paso++; }
      return;
    }
    if (cd('clic', 500)) { casilla(o.dx, o.dy); S.n.clic++; }
  }

  const bt = document.createElement('div');
  bt.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const pinta = () => { bt.style.display = charName() === YO ? '' : 'none'; bt.textContent = '👣 SEGUIR A LADY ' + (S.on ? 'ON' : 'OFF') + (S.on && busca ? ' · buscándola' : ''); bt.style.background = S.on ? '#1a7f37' : '#8a1c1c'; };
  bt.onclick = () => { S.on = !S.on; localStorage.setItem(KEY, S.on ? '1' : '0'); busca = null; visto = null; S.L(S.on ? 'ON' : 'OFF'); pinta(); };
  document.body.appendChild(bt);

  let ocupado = false;
  function tick() {
    if (ocupado) return; ocupado = true;
    try { if (S.on && charName() === YO) seguir(); if (cd('pinta', 1000)) pinta(); }
    catch (e) { S.err = String(e); } finally { ocupado = false; }
  }
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => { w.terminate(); bt.remove(); };
  S.L('v' + VER + ' activa'); console.log('[Minibia Seguir JM] v' + VER + ' activa (solo Don)');
})();
