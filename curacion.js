// Minibia Curación JM — Lady la baja de GitHub cada 3 min; Don la lee de su carpeta. Solo cura: lee vida y maná y pulsa la hotkey. No anda, no ataca.
// Funciona aunque la ventana esté minimizada (temporizador en un Worker).
// v2.0.0 (18-12-2026, CEO, DRAGONES): por lo que FALTA de vida, no por umbral fijo (el panel ya no lo pisa).
//   F9 UH con vida < 500 (v2.0.1) · F2 life fluid si faltan 85 o más · F3 exura sin parar si faltan 60 o más (no comparte exhausted con el fluid)
//   sin utani hur (el maná, solo para exura) · F8 HMM y F10 ring of healing a mano.
(() => {
  const VER = '2.0.1';
  if (window.__jmCura && window.__jmCura.stop) { try { window.__jmCura.stop(); } catch (e) {} }

  const BASE = {
    uh:    { key: 'F9', hp: 500 },              // UH con vida < 500 (CEO 18-12)
    fluid: { key: 'F2', falta: 85 },            // life fluid cuando faltan >= 85
    exura: { key: 'F3', falta: 60, mana: 20 },  // exura cuando faltan >= 60 y hay 20 de maná
  };
  const CHARS = { 'Lady Flow': JSON.parse(JSON.stringify(BASE)), 'Don Rascaditas': JSON.parse(JSON.stringify(BASE)) };

  const KC = { F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123 };
  const press = k => {
    const o = { key: k, code: k, keyCode: KC[k], which: KC[k], bubbles: true, cancelable: true, view: window };
    document.body.dispatchEvent(new KeyboardEvent('keydown', o));
    setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40);
  };
  const bar = id => {
    const e = document.querySelector('#' + id + ' .percentage');
    const m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/);
    return m ? { v: +m[1], max: +m[2] } : null;
  };
  const charName = () => {
    const e = document.querySelector('.character-select-row.selected .character-select-name');
    return e ? e.textContent.trim() : '';
  };

  const S = window.__jmCura = { VER, CHARS, last: {}, n: { fluid: 0, exura: 0, utani: 0, uh: 0 }, err: null };
  const cd = (k, ms, t) => { if (t - (S.last[k] || 0) < ms) return false; S.last[k] = t; return true; };

  function tick() {
    try {
      const c = CHARS[charName()]; if (!c) return;
      const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return;
      const t = Date.now(), falta = h.max - h.v;
      // objetos (UH y fluid) comparten exhausted: uno por segundo, el UH primero si la vida está baja
      if (c.uh && h.v < c.uh.hp) { if (cd('obj', 1000, t)) { press(c.uh.key); S.n.uh++; } }
      else if (c.fluid && falta >= c.fluid.falta) { if (cd('obj', 1000, t)) { press(c.fluid.key); S.n.fluid++; } }
      // el exura va aparte (hechizo): sin parar mientras falte vida
      if (c.exura && m && falta >= c.exura.falta && m.v >= c.exura.mana && cd('exura', 1000, t)) { press(c.exura.key); S.n.exura++; }
    } catch (e) { S.err = String(e); }
  }

  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => w.terminate();
  console.log('[Minibia Curación JM] v' + VER + ' activa');
})();
