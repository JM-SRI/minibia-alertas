// Minibia SEGUIR JM — v2.4.0 (19-12-2026, CEO: «ponme el botón de HMM, solo a lo que se llame Dragon»).
//   BEST MAGE: 2º botón «🔮 HMM DRAGONS» (empieza OFF). ON: si en Battle hay un bicho cuyo nombre lleva «Dragon» (Dragon, Cave Dragon, Dragon Lord…),
//   lo marca (el más herido = el que pega Lady) y tira la HMM con Num* cada 2 s. A cualquier otro bicho NO le hace nada.
// v2.3.0 (19-12-2026, CEO: «yo manejo a Lady y que le sigan el resto; en Cave Dragon Best Mage a distancia»).
//   Ahora también BEST MAGE. Su botón tiene 3 posiciones: OFF → JUNTO (encima de Lady, para viajar) → DISTANCIA (2-3 casillas detrás, para cazar).
//   Best Mage NO pulsa ninguna tecla de ataque (su F8 es «exura sio Don»): solo anda y sube escaleras. Don sigue igual (encima, pega, HMM F8).
// v2.2.0 (19-12-2026, CEO: «tienes que aprender qué tipo de subida hay: flechas, clic derecho o agujerito marrón con cuerda; bajar es solo ponerte encima»).
//   APRENDE: cada vez que Lady desaparece, Don mira el minimapa alrededor (huella de la zona) y, cuando la vuelve a ver, apunta QUÉ funcionó
//   (pisar / clic derecho / cuerda / de lado) para esa huella en localStorage __jmEscaleras. La próxima vez en ese sitio usa ese método AL MOMENTO.
//   Sin aprender: primero pisar (bajar = ponerse encima), luego clic derecho, luego cuerda, luego los lados.
// v2.1.0 (19-12-2026, CEO: «desarrolla algo para que me siga Don Rascaditas cíclicamente a Lady Flow y haga lo mismo, subir escaleras, etc.»).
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
  const VER = '2.4.0';
  if (window.__jmSeguir && window.__jmSeguir.stop) { try { window.__jmSeguir.stop(); } catch (e) {} }
  const LIDER = 'Lady Flow', SEGUIDORES = { 'Don Rascaditas': { pega: true }, 'Best Mage': { pega: false, modos: true } }, KEY = '__jmSeguir2On';
  let YO = 'Don Rascaditas';
  const modo = () => { const v = localStorage.getItem(KEY) || '0'; return v === '1' ? 'junto' : v === '2' ? 'distancia' : 'off'; };
  const S = window.__jmSeguir = { VER, log: [], mem: () => JSON.parse(localStorage.getItem('__jmEscaleras') || '{}'), on: (localStorage.getItem(KEY) || '0') !== '0', n: { paso: 0, clic: 0, atk: 0, esc: 0, hmm: 0 } };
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
  // ---- memoria de escaleras: huella del minimapa (15x11 alrededor de mí) -> método que funcionó
  const cv = document.createElement('canvas'); cv.width = cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });
  function huella() {
    const mm = document.getElementById('minimap'); if (!mm) return null;
    try { cx.clearRect(0, 0, 160, 160); cx.drawImage(mm, 0, 0, 160, 160); const d = cx.getImageData(73, 75, 15, 11).data; let h = 2166136261, n = 0;
      for (let i = 0; i < d.length; i += 4) { const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (a === 0xff0000 || a === 0xffffff) continue; if (a) n++; h = Math.imul(h ^ a, 16777619) >>> 0; }
      return n > 20 ? h.toString(36) : null; } catch (e) { return null; }
  }
  const MEM = (() => { try { return JSON.parse(localStorage.getItem('__jmEscaleras') || '{}'); } catch (e) { return {}; } })();
  const apunta = (k, m) => { if (!k) return; MEM[k] = { m, d: busca ? busca.d : dir, n: ((MEM[k] || {}).n || 0) + 1 }; try { localStorage.setItem('__jmEscaleras', JSON.stringify(MEM)); } catch (e) {} S.L('APRENDIDO: aquí es «' + m + '» (' + Object.keys(MEM).length + ' sitios sabidos)'); };
  const NOM = { pisar: 'pisar (flecha/encima)', mano: 'clic derecho (escalera de mano)', cuerda: 'cuerda F5 (agujero marrón)', lado: 'de lado' };
  function haz(m, d, l) {
    if (m === 'pisar') casilla(d.dx, d.dy);
    else if (m === 'mano') { casilla(d.dx, d.dy, true); setTimeout(() => casilla(0, 0, true), 600); }
    else if (m === 'cuerda') { press('F5'); setTimeout(() => casilla(d.dx, d.dy), 250); setTimeout(() => { press('F5'); setTimeout(() => casilla(0, 0), 250); }, 1200); }
    else if (m === 'lado') casilla(l[0], l[1]);
    busca.ult = m; busca.tu = Date.now(); S.L('pruebo ' + (NOM[m] || m) + (l ? ' (' + l + ')' : ''));
  }
  function perdida() {
    const t = Date.now();
    if (!busca) {
      if (!visto || t - visto.t > 8000) return;
      // 1) voy a donde la vi (si no estaba encima). Luego miro si este sitio ya lo conozco.
      const k = huella();
      busca = { t, f: 0, d: { ...dir }, k, ult: null, tu: 0 }; S.n.esc++;
      if (visto.dx || visto.dy) { casilla(visto.dx, visto.dy); busca.t = t + 1200; S.L('Lady desaparece → voy a su última casilla (' + visto.dx + ',' + visto.dy + ')'); }
      const sab = k && MEM[k];
      if (sab) { busca.sabe = sab.m; S.L('este sitio lo conozco: «' + (NOM[sab.m] || sab.m) + '» (' + sab.n + ' veces)'); setTimeout(() => { if (busca) haz(sab.m, sab.d || busca.d, sab.m === 'lado' ? [sab.d.dx, sab.d.dy] : null); }, visto.dx || visto.dy ? 1300 : 0); }
      visto = null; return;
    }
    const dt = t - busca.t, d = busca.d;
    if (dt < 0) return;
    // orden sin aprender: pisar → clic derecho → cuerda → lados → pitido (si lo sabía, empieza por lo sabido y sigue con el resto)
    const PLAN = ['pisar', 'mano', 'cuerda', 'lado', 'lado', 'lado', 'lado'];
    const LADOS = [[d.dy, -d.dx], [-d.dy, d.dx], [d.dx, d.dy], [-d.dx, -d.dy]];
    const espera = busca.sabe ? 3000 : 0;
    if (busca.f < PLAN.length && dt > espera + busca.f * 3000) {
      const m = PLAN[busca.f], l = m === 'lado' ? LADOS[busca.f - 3] : null; busca.f++;
      if (m === busca.sabe && busca.f <= 3) return;
      haz(m, d, l); if (l) busca.lado = { dx: l[0], dy: l[1] };
    }
    else if (busca.f >= PLAN.length && !busca.pito && dt > 25000) { busca.pito = 1; pita(); S.L('⚠ 25 s sin ver a Lady → me quedo quieto, ven a por mí'); }
  }

  function seguir() {
    const o = offset(); if (!o) return;
    if (SEGUIDORES[YO].pega) pegar();
    if (o.fuera) return perdida();
    if (busca) {
      S.L('Lady otra vez a la vista (' + Math.round((Date.now() - busca.t) / 1000) + ' s)');
      if (busca.ult && Date.now() - busca.tu < 4500) { if (busca.ult === 'lado' && busca.lado) busca.d = busca.lado; apunta(busca.k, busca.ult); }
      else if (!busca.ult) apunta(busca.k, 'pisar');           // la alcanzó solo yendo a su casilla = se baja pisando
    }
    busca = null;
    if (o.dx || o.dy) dir = { dx: sg(o.dx), dy: sg(o.dy) };     // hacia dónde se ha ido Lady
    visto = { dx: o.dx, dy: o.dy, t: Date.now() };
    if (modo() === 'distancia') {                                 // Best Mage cazando: 2-3 casillas detrás, nunca encima
      const d = Math.max(Math.abs(o.dx), Math.abs(o.dy));
      if (d > 3 && cd('clic', 600)) { casilla(o.dx - 2 * sg(o.dx), o.dy - 2 * sg(o.dy)); S.n.clic++; }
      return;
    }
    if (!o.dx && !o.dy) return;                                   // encima de ella
    if (Math.abs(o.dx) <= 1 && Math.abs(o.dy) <= 1) {
      if (cd('paso', 250)) { press(o.dx > 0 ? 'ArrowRight' : o.dx < 0 ? 'ArrowLeft' : o.dy > 0 ? 'ArrowDown' : 'ArrowUp'); S.n.paso++; }
      return;
    }
    if (cd('clic', 500)) { casilla(o.dx, o.dy); S.n.clic++; }
  }

  const bt = document.createElement('div');
  bt.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const pinta = () => { const yo = charName(); bt.style.display = SEGUIDORES[yo] ? '' : 'none'; const m = modo(); bt.textContent = '👣 SEGUIR A LADY ' + (!S.on ? 'OFF' : SEGUIDORES[yo] && SEGUIDORES[yo].modos ? (m === 'distancia' ? '· A DISTANCIA' : '· JUNTO') : 'ON') + (S.on && busca ? ' · buscándola' : '') + ' · ' + Object.keys(MEM).length + ' escaleras sabidas'; bt.style.background = !S.on ? '#8a1c1c' : modo() === 'distancia' ? '#1f5fbf' : '#1a7f37'; };
  bt.onclick = () => { const cic = SEGUIDORES[charName()] && SEGUIDORES[charName()].modos; const v = localStorage.getItem(KEY) || '0'; const nv = cic ? (v === '0' ? '1' : v === '1' ? '2' : '0') : (v === '0' ? '1' : '0'); localStorage.setItem(KEY, nv); S.on = nv !== '0'; busca = null; visto = null; S.L('modo ' + modo()); pinta(); };
  document.body.appendChild(bt);

  // ---- HMM a dragones (solo Best Mage, con su botón)
  const KHMM = '__jmHmmDragon';
  const hb2 = document.createElement('div');
  hb2.style.cssText = 'position:fixed;right:8px;bottom:40px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const hmmOn = () => localStorage.getItem(KHMM) === '1';
  const pintaH = () => { hb2.style.display = charName() === 'Best Mage' ? '' : 'none'; hb2.textContent = '🔮 HMM DRAGONS ' + (hmmOn() ? 'ON' : 'OFF') + (S.n.hmmd ? ' · ' + S.n.hmmd : ''); hb2.style.background = hmmOn() ? '#6b2fb3' : '#555'; };
  hb2.onclick = () => { localStorage.setItem(KHMM, hmmOn() ? '0' : '1'); S.L('HMM dragons ' + (hmmOn() ? 'ON' : 'OFF')); pintaH(); };
  document.body.appendChild(hb2);
  const pressMul = () => { const o = { key: '*', code: 'NumpadMultiply', keyCode: 106, which: 106, location: 3, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
  function hmmDragons() {
    const ds = battle().filter(w => !esJugador(w) && /dragon/i.test(nm(w)) && pcOf(w) > 0); if (!ds.length) return;
    const tg = ds.find(w => /red/i.test(w.style.border || ''));
    const obj = ds.slice().sort((a, b) => pcOf(a) - pcOf(b))[0];
    if (!tg || (obj !== tg && pcOf(obj) <= pcOf(tg) - 10)) { if (cd('marca', 1500)) { const r = obj.getBoundingClientRect(); clickAt(obj, r.x + r.width / 2, r.y + r.height / 2); S.L('marco ' + nm(obj) + ' al ' + pcOf(obj) + '%'); } return; }
    if (cd('hmmd', 2000)) { pressMul(); S.n.hmmd = (S.n.hmmd || 0) + 1; }
  }

  let ocupado = false;
  function tick() {
    if (ocupado) return; ocupado = true;
    try { const yo = charName(); if (SEGUIDORES[yo]) YO = yo; if (S.on && SEGUIDORES[yo]) seguir(); if (yo === 'Best Mage' && hmmOn()) hmmDragons(); if (cd('pintaH', 1000)) pintaH(); if (cd('pinta', 1000)) pinta(); }
    catch (e) { S.err = String(e); } finally { ocupado = false; }
  }
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => { w.terminate(); bt.remove(); hb2.remove(); };
  S.L('v' + VER + ' activa'); console.log('[Minibia Seguir JM] v' + VER + ' activa (solo Don)');
})();
