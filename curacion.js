// Minibia Curación JM — la extensión "Minibia Curación JM" se baja este archivo de GitHub cada 3 min y lo mete en la página.
// Solo cura: lee la vida y el maná de las barras y pulsa la hotkey. No anda, no ataca.
// Funciona aunque la ventana esté minimizada (temporizador en un Worker).
(() => {
  const VER = '1.5.0';
  if (window.__jmCura && window.__jmCura.stop) { try { window.__jmCura.stop(); } catch (e) {} }

  /* ---------- CONFIG POR PERSONAJE (solo cura a los que estén aquí) ---------- */
  const CHARS = {
    'Lady Flow': { ref: 470,   // vida máxima con la que se fijaron los umbrales (regla de 3)
      fluid: { key: 'F2', hpBelow: 400 },   // life fluid con vida < 400 (14-12-2026; el panel puede cambiarlo)
      exura: { key: 'F3', hpBelow: 430, manaFrom: 20, manaFull: 170 }, // exura con vida < 430, y también siempre que el maná llegue a 170
      utani: { key: 'F4', manaAbove: 85 },  // utani hur siempre que el maná pase de 85
    },
  };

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

  const S = window.__jmCura = { VER, CHARS, last: {}, n: { fluid: 0, exura: 0, utani: 0 }, err: null };

  function tick() {
    try {
      const c = CHARS[charName()]; if (!c) return;
      const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return;
      const t = Date.now();
      // v1.3.0: en LARVAS pegan poco → life fluid solo por debajo de 250 (en Cyclopolis sigue el del panel, 400)
      // v1.5.0 (17-12-2026, CEO «regla de 3 con la vida que tienen»): los umbrales del panel se pusieron con 470 de vida máxima (nivel ~27, 14-12);
      // se escalan solos con la vida máxima de ahora (más nivel → umbral más alto). k = vida máx / 470.
      const k = h.max / (c.ref || h.max), fx = v => Math.round(v * k);
      const zona = window.__LF && window.__LF.zone, fl = c.fluid ? (zona === 'larvas' ? Math.min(fx(c.fluid.hpBelow), fx(250)) : fx(c.fluid.hpBelow)) : 0;
      if (c.fluid && h.v < fl) {
        if (t - (S.last.fluid || 0) > 1000) { S.last.fluid = t; press(c.fluid.key); S.n.fluid++; }
        // v1.2.0: el fluid y el exura van a la vez (no se tapan: uno es objeto y otro hechizo)
      }
      if (c.exura && m && ((h.v < fx(c.exura.hpBelow) && m.v >= c.exura.manaFrom) || (c.exura.manaFull && m.v >= c.exura.manaFull))) {
        if (t - (S.last.exura || 0) > 1000) { S.last.exura = t; press(c.exura.key); S.n.exura++; }
        return;                                    // con la vida por debajo, primero el exura
      }
      // v1.4.0: utani hur SOLO sin bichos en Battle (el maná, para exuras mientras pega)
      const hayBichos = [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].some(w => w.offsetParent && getComputedStyle(w).display !== 'none' && !/\b(Lady Flow|Matadorr)\b/.test(w.textContent));
      if (c.utani && m && !hayBichos && m.v > c.utani.manaAbove && t - (S.last.utani || 0) > 2000) {
        S.last.utani = t; press(c.utani.key); S.n.utani++;
      }
    } catch (e) { S.err = String(e); }
  }

  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => w.terminate();
  console.log('[Minibia Curación JM] v' + VER + ' activa');
})();
