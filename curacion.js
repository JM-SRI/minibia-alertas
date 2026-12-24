// Minibia Curación JM — Lady la baja de GitHub cada 3 min; Don la lee de su carpeta. Solo cura: lee vida y maná y pulsa la hotkey. No anda, no ataca.
// Funciona aunque la ventana esté minimizada (temporizador en un Worker).
// v2.0.0 (18-12-2026, CEO, DRAGONES): por lo que FALTA de vida, no por umbral fijo (el panel ya no lo pisa).
//   F9 UH con vida < 500 (v2.0.1) · F2 life fluid si faltan 85 o más · F3 exura sin parar si faltan 60 o más (no comparte exhausted con el fluid)
//   sin utani hur (el maná, solo para exura) · F8 HMM y F10 ring of healing a mano.
// v2.1.0 (19-12-2026, CEO «coordina los tres»): por PORCENTAJE de vida.
//   KNIGHTS (Lady y Don): F3 exura con vida ≤ 70% · F2 life fluid ≤ 40% · F9 UH ≤ 30%.
//   BEST MAGE: F7 exura sio a Lady / F8 exura sio a Don cuando ese knight baja del 50% (vida leída en Battle), al más bajo primero, 1 por segundo, si tiene ≥ 70 de maná.
// v2.2.0 (19-12-2026, CEO): BEST MAGE va SIEMPRE con utamo vita (F3): lo relanza cada 3 min y AL MOMENTO si le baja la vida
//   (con escudo, el golpe va al maná; si baja la vida es que no lo tiene). F2 exura gran a sí mismo con vida ≤ 60%. Orden: escudo → su vida → sio a los knights.
// v2.3.0 (19-12-2026, CEO): BEST MAGE maná: maná < 800 → F11 se pone el ring of healing; maná lleno (≥ 97%) → Num0 se lo quita (no gastarlo).
//   maná < 600 → F10 mana fluid (1 por segundo).
// v2.4.0 (19-12-2026, CEO «utamo vita solamente cuando estemos en caza»): escudo, ring y mana fluid de Best Mage SOLO EN CAZA
//   = botón de seguir en A DISTANCIA o botón HMM DRAGONS en ON. Fuera de caza solo cura (exura gran y sio).
// v2.5.0 (19-12-2026, CEO: «el life fluid, cuando les falte 100 o más de vida, que se vayan echando todo el rato»): F2 fluid por lo que FALTA (≥ 100), 1 por segundo.
// v2.6.0 (19-12-2026, CEO): BEST MAGE con maná ≥ 1200 → F1 adori gran (hace HMM) cada 2 s, siempre (en caza y fuera). Va DESPUÉS de escudo, su vida y el sio.
// v2.7.0 (19-12-2026, CEO: «exevo pan con la H y que vaya comiendo de la mochila cuando la food baje de 15 min»): BEST MAGE lee «Food mm:ss»
//   en Skills; si < 15 min → H (exevo pan) y come: clic derecho en un objeto de comida de la mochila (lo reconoce por su nombre: ham, meat, fish…).
// v2.8.0 (19-12-2026, CEO: «venimos full de mana fluids; life fluid nada, que solamente nos cure este señor»): KNIGHTS SIN life fluid.
//   Siguen con exura ≤70% (su propio maná) y UH ≤30% (emergencia). BEST MAGE: sio al knight que baje del 80% (antes 50%).
// v2.8.2 (CEO: «ponlo a 1200, llega todo el rato al máximo») · v2.8.1: HMM (F1 adori gran) con maná ≥ 1200 y SOLO si ningún knight está por debajo del 80%.
// v2.9.0 (19-12-2026, CEO: «haces exevo pan pero no te comes lo de la backpack»): COMER busca la comida también por el NÚMERO del objeto
//   (ids de comida de Tibia en src/clase/estilo/data-*) además de por su nombre; prueba con clic derecho y luego doble clic. Lo que encuentra va a S.comidaVista.
// v2.9.1 (19-12-2026, CEO: «el exura sio cuando estén al 60%, para aprovecharlos»): SIO_PC 80 → 60.
// v2.9.2 (19-12-2026, CEO: «te estás poniendo el ring of healing, vamos volando; solo por debajo de 800»): el anillo se QUITA en cuanto el maná
//   pasa de 1000 (antes esperaba al 97% y, con las HMM, nunca llegaba → se quedaba puesto). Al cargar, si hay ≥ 800, Num0 por si estaba puesto.
// v2.9.3 (19-12-2026): DIAGNÓSTICO de comida en Best Mage: cartelito abajo a la izquierda con cómo pinta el juego los objetos de la mochila
//   (para enseñarle a reconocer la comida). Solo mira, no toca nada. Se quita en cuanto sepa comer.
// v3.0.0 (19-12-2026): COMER APRENDIENDO. Los objetos de la mochila son dibujos (canvas en div.slot), sin nombre ni número.
//   Al tirar exevo pan (H) mira qué casilla de la mochila ha cambiado: eso es la comida → apunta su dibujo (huella) en localStorage
//   __jmComidas y le da clic derecho (comer). La próxima vez la reconoce por la huella sin esperar al exevo pan.
// v3.0.1 (19-12-2026, CEO: «poniendo otra vez el ring of healing»): el anillo SOLO si el maná lleva 4 s seguidos por debajo de 800
//   (no por un bajón de un hechizo) y nunca antes de 2 min desde que se lo quitó. Se quita al pasar de 1000.
// v3.0.2 (19-12-2026, CEO: «no paras de hacer exevo pan, estás haciendo comida por hacer»): COMIDA AUTOMÁTICA APAGADA del todo
//   (no sabía comer → tiraba H cada 6 s). Se come a mano. Fuera también el cartel amarillo.
// v3.1.0 (19-12-2026, CEO: «que vaya solo»): COMIDA POR TECLA. La comida va en el hotbar en F12 (como el mana fluid en F10).
//   Food < 15 min → F12 (comer) cada 8 s. Exevo pan (H) como mucho 1 vez cada 4 min y solo con Food < 15 y maná ≥ 300 → nunca en bucle.
// v3.2.0 (19-12-2026, CEO: «nada de F12: exevo pan y clic en la backpack»): sin F12. Food < 15 → exevo pan (H) como mucho 1 cada 4 min,
//   a los 1,5 s busca la casilla de la mochila que ha cambiado y le da clic derecho (comer); si ya conoce el dibujo de la comida, come sin pan.
// v3.2.1 (19-12-2026, CEO: «al llegar a 1000 no te quitas el ring, era con el 0»): quitar = Num0 en sus dos formas (con y sin Bloq Num:
//   key '0' y key 'Insert', ambas code Numpad0). El estado «anillo puesto» se guarda en localStorage (no se pierde al actualizar)
//   y se insiste 3 veces, cada 4 s, mientras el maná siga ≥ 1000.
// v3.3.0 (19-12-2026, CEO: «casi me matan»): KNIGHTS por VIDA ABSOLUTA. Exura (F3) siempre que la vida baje de 900
//   (Don, con 875 de máximo: en cuanto le falten 30). UH (F9) encima de sí mismo con vida ≤ 400.
// v3.3.1 (19-12-2026, CEO: «sigues poniéndote el ring»): el 0 se pulsaba A CIEGAS (al cargar y 3 veces seguidas): si el 0 alterna
//   (pone/quita), acababa PUESTO. Ahora: el 0 UNA sola vez y solo si el anillo lo puso el bot (F11). Nada de pulsar al cargar ni de repetir.
// v3.3.2 (19-12-2026, CEO: «si Best Mage tiene menos de 300, exura gran para él»): F2 con vida < 300 (o ≤ 60%), ANTES del escudo y del sio.
// v3.4.0 (19-12-2026, CEO: «si vemos 2 dragons o más en Battle, los knights tiran HMM con el F8 hasta que quede uno»): KNIGHTS con ≥ 2 dragons
//   vivos en Battle y un DRAGON marcado → F8 (HMM) cada 2 s. Comparte exhausted con la UH, que va primero. Con 1 dragon, nada.
// v3.4.1 (19-12-2026, CEO: «Lady se queda pillada»): mientras TÚ andas con las flechas (tecla real pulsada), el bot NO pulsa el exura
//   salvo que la vida baje de 700: cada F3 sintético cortaba el paso que llevabas. Al soltar la flecha, vuelve a curar normal.
// v3.5.0 (19-12-2026, CEO: «con 2 dragons, el mago exura gran mas res a ambos, tecla +»): BEST MAGE con ≥ 2 dragons vivos en Battle y un
//   knight ≤ 85% → «+» del teclado numérico (mass healing, 150 maná) en vez del sio. Comparte el segundo de hechizo con el sio.
// v3.5.1 (19-12-2026, CEO): sio con 1 dragon al 75% (antes 60: «baja muy rápido»). Mass healing cuesta 120 → basta con 120 de maná.
// v3.5.2 (19-12-2026, CEO: «no has hecho el mass healing con dos dragons»): el «+» se manda de las DOS formas (numérico y el «+» de al lado
//   de la Ñ, teclado español), por si la tecla puesta es la otra.
// v3.6.0 (19-12-2026, CEO: «se juntaron 3 dragons y murieron los knights»): con ≥ 2 dragons vivos:
//   KNIGHTS → FULL DEFENSE (botón del escudo: lo busca por title/aria/clase «defen»); al volver a 1 dragon durante 5 s → balanced.
//   UH (F9) ya con vida ≤ 550 (antes 400). BEST MAGE → mass healing en cuanto un knight baje del 90% (antes 85).
// v3.6.1 (19-12-2026, CEO): con 1 dragon → FULL ATTACK (no balanced). La UH manda: los knights solo tiran HMM (F8) con vida > 700,
//   así la runa nunca les quita el turno a la UH.
// v3.7.0 (19-12-2026, CEO: «me da igual el coste»): KNIGHTS con vida ≤ 550 → COMBO UH (F9) + life fluid (F2) a la vez, cada segundo
//   (el fluid va con su propio contador). BEST MAGE: sio al 85% y mana fluid con < 900 cazando.
// v3.8.0 (20-12-2026, CEO: blue djinns): mass healing y HMM de knights cuentan también DJINNS (Blue/Green Djinn, Marid, Efreet).
//   Full defense sigue siendo solo con ≥ 2 dragons; con djinns, full attack.
// v3.8.1 (20-12-2026, CEO: «que los cure por debajo del 80%»): sio de Best Mage al 80% (antes 85).
// v3.9.0 (20-12-2026): COMIDA — Best Mage estaba a Food 00:00 diciendo «como (comida conocida)»: había aprendido mal el dibujo y le daba
//   clic en bucle sin tirar exevo pan. Ahora comprueba que la Food SUBE; a los 3 clics sin subir olvida ese dibujo para siempre.
(() => {
  const VER = '3.10.17';   // 24-12-2026 (CEO: «hacer las UH a los 400 de maná»): Best Mage solo, F1 (adura vita) desde 400 de maná (antes 600)      // 23-12-2026: Best Mage enseña 4 h un panel con TODO lo que otros jugadores han dicho en el chat cargado (solo lee; ✕ lo cierra)   // 23-12-2026: el freno del pan ya NO caduca a los 30 min (gastó maná toda la tarde sin comer y no salió ni una UH): no hay más exevo pan hasta que Food suba de verdad   // 23-12-2026: apunta el gesto con el que el CEO come a mano en Best Mage (solo clics en casillas y menús, ninguna tecla escrita) y lo enseña en la etiqueta, para copiarlo   // 23-12-2026 comer con el gesto que sí funciona en la mochila (nota del 20-nov: pasar el ratón por encima y mantener el botón derecho 70 ms). FRENO: si un bocado no sube Food, NO se crea más pan en 30 min (hizo 5 seguidos porque el clic no comía)   // 23-12-2026: Best Mage hacía exevo pan y no se lo comía (pan, carne y ham vetados en __jmNoComidas, porque miraba si Food subía minutos después de comer, cuando ya había bajado): ahora lo mira a los 1,5 s; se vacía el veto una vez (copia en __jmNoComidas_viejas), solo se veta con Food < 7, no se mezcla pan con runa, y si el pan no se reconoce espera 4 min (máx 3 seguidos, luego cada 30 min)   // 23-12-2026 (CEO: «solamente exevo pan, comer cuando le falte y UHs»): arreglado 3.10.6 — con el botón HMM en ON, Best Mage solo seguía con utamo vita, mana fluid y anillo; ahora sin Lady/Don en Battle nunca. Full attack solo si la caza de larvas está en marcha. Comida: por debajo de 10 min come lo que tenga y, si no tiene, UN exevo pan, hasta pasar de 10 (así no llena la mochila)   // 23-12-2026 (CEO: «que deje de hacer utamo vita»): Best Mage solo (sin Lady ni Don en Battle) va como fuera de caza: sin utamo vita ni mana fluid; solo exura gran y UH   // 23-12-2026 (CEO: «que ataque a full con la sword y se cure exura si la vida baja de 300, F2»): Best Mage solo pone FULL ATTACK cada 30 s; exura gran F2 por debajo de 300 (ya estaba)   // 23-12-2026 (CEO: «que haga UH con F1 cuando tenga 600 de maná, así va apretando toda la noche»): Best Mage sin Lady ni Don en Battle fabrica con F1 desde 600 de maná (con vida > 70%); en trío sigue en 1200   // 23-12-2026: Best Mage solo bebe mana fluid para fabricar HMM con Lady o Don en Battle (cazando larvas solo, no)   // 23-12-2026: el mínimo de 300 de maná para el exura de los knights solo en trío (con Best Mage en Battle); cazando solos, exura como siempre   // 22-12-2026 (CEO: «la exura solamente cuando tengas más de 300 de maná… guardar el maná para cuando te notes paralizado»): knights, exura solo con maná > 300   // 22-12-2026 (CEO: «tomas mana fluid hasta que vayas creando las HMMs»): Best Mage con menos de 40 HMM en la barra bebe mana fluid hasta 1200 para fabricar (adori gran F1); nunca si le quedan ≤20 fluids   // sio al 60% (CEO «por debajo del 60% basta») · 20-12-2026 (CEO): exura de los knights a <750 (antes 900): se quedaban sin maná por arañazos
  const MALO = /dragon|djinn|marid|efreet/i;
  {  // una copia más vieja nunca pisa a una más nueva que está en marcha (la extensión sigue metiendo la suya)
    const w0 = window.__jmCura, n = v => String(v || '0').split('.').reduce((a, q) => a * 1000 + (+q || 0), 0);
    if (w0 && !w0.parada && n(w0.VER) > n(VER)) { console.log('[JM] curacion ' + VER + ' descartada: ya va la ' + w0.VER); return; }
  }
  if (window.__jmCura && window.__jmCura.stop) { try { window.__jmCura.stop(); } catch (e) {} }

  const BASE = {
    uh:    { key: 'F9', pc: 30 },               // UH con vida ≤ 30%
    fluid: null,                                // SIN life fluid (CEO 19-12: cura Best Mage)
    exura: { key: 'F3', pc: 70, mana: 20 },     // exura ≤ 70% (su maná solo sirve para esto)
  };
  const CHARS = { 'Lady Flow': JSON.parse(JSON.stringify(BASE)), 'Don Rascaditas': JSON.parse(JSON.stringify(BASE)) };

  const KC = { H: 72, F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123 };
  const press = k => {
    const o = k === 'NumpadAdd' ? { key: '+', code: 'NumpadAdd', keyCode: 107, which: 107, location: 3, bubbles: true, cancelable: true, view: window } : k === 'H' ? { key: 'h', code: 'KeyH', keyCode: 72, which: 72, bubbles: true, cancelable: true, view: window } : k === 'Numpad0' ? { key: '0', code: 'Numpad0', keyCode: 96, which: 96, location: 3, bubbles: true, cancelable: true, view: window }
      : { key: k, code: k, keyCode: KC[k], which: KC[k], bubbles: true, cancelable: true, view: window };
    if (k === 'Numpad0') { const o2 = { key: 'Insert', code: 'Numpad0', keyCode: 45, which: 45, location: 3, bubbles: true, cancelable: true, view: window }; setTimeout(() => { document.body.dispatchEvent(new KeyboardEvent('keydown', o2)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o2)), 60); }, 300); }
    document.body.dispatchEvent(new KeyboardEvent('keydown', o));
    setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40);
    if (k === 'NumpadAdd') { const o3 = { key: '+', code: 'BracketRight', keyCode: 187, which: 187, bubbles: true, cancelable: true, view: window }; setTimeout(() => { document.body.dispatchEvent(new KeyboardEvent('keydown', o3)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o3)), 40); }, 120); }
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

  const FLE = new Set();
  const onK = e => { if (!e.isTrusted || !/^Arrow|^Numpad[1-9]$/.test(e.code || '')) return; if (e.type === 'keydown') FLE.add(e.code); else FLE.delete(e.code); };
  window.addEventListener('keydown', onK, true); window.addEventListener('keyup', onK, true); window.addEventListener('blur', () => FLE.clear());
  const S = window.__jmCura = { VER, CHARS, last: {}, n: { fluid: 0, exura: 0, utani: 0, uh: 0 }, err: null };
  const cd = (k, ms, t) => { if (t - (S.last[k] || 0) < ms) return false; S.last[k] = t; return true; };

  const SIO = { 'Lady Flow': 'F7', 'Don Rascaditas': 'F8' }, SIO_PC = 60, SIO_MANA = 70;
  let hpAnt = null;
  function cuantas(lab) {   // número de la casilla de la barra cuya etiqueta es lab (null = no encuentro la casilla; 0 = casilla vacía)
    for (const e of document.querySelectorAll('div,span')) { if (e.children.length || !lab.includes(e.textContent.trim())) continue; let p = e.parentElement; for (let i = 0; i < 3 && p; i++, p = p.parentElement) { const q = p.querySelector('.count'); if (q && /^\d+$/.test(q.textContent.trim())) return +q.textContent.trim(); if (p.querySelector('canvas,img')) return 0; } }
    return null;
  }
  function mago() {
    const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0 || !m) return;
    const t = Date.now(), baja = hpAnt !== null && h.v < hpAnt; hpAnt = h.v;
    if (![...document.querySelectorAll('#battle-window .battle-window-target-title')].some(e => /\b(Lady Flow|Don Rascaditas)\b/.test(e.textContent)) && window.__LF && !window.__LF.paused && cd('fullBM', 30000, t)) { const b = botonModo(/offen|full.?attack|ataque/i); if (b) { clic(b); S.ult = 'FULL ATTACK (larvas a espada)'; } else S.ult = 'no encuentro el botón de full attack'; }
    const conK = [...document.querySelectorAll('#battle-window .battle-window-target-title')].some(e => /\b(Lady Flow|Don Rascaditas)\b/.test(e.textContent));
    const caza = conK && (localStorage.getItem('__jmSeguir2On') === '2' || localStorage.getItem('__jmHmmDragon') === '1');
    const runa = () => { const mm = bar('mana-bar'), hh = bar('health-bar'), solo = ![...document.querySelectorAll('#battle-window .battle-window-target-title')].some(e => /\b(Lady Flow|Don Rascaditas)\b/.test(e.textContent)); if (mm && mm.v >= (solo ? 400 : 1200) && (!solo || (hh && hh.v * 100 / hh.max > 70)) && !S.alguienMal && Date.now() - (S.tPan || 0) > 3000 && cd('runa', 2000, Date.now())) { S.tRuna = Date.now(); press('F1'); S.n.runas = (S.n.runas || 0) + 1; } };
    if (!caza) { S.last.escudo = 0; if ((h.v < 300 || h.v * 100 / h.max <= 60) && m.v >= 40 && cd('yo', 1000, t)) { press('F2'); return; } sio(); return runa(); }
    if ((h.v < 300 || h.v * 100 / h.max <= 60) && m.v >= 40 && cd('yo', 1000, t)) { press('F2'); S.n.gran = (S.n.gran || 0) + 1; return; }
    if (m.v >= 50 && ((baja && cd('escudoYa', 2000, t)) || cd('escudo', 180000, t))) { press('F3'); S.last.escudo = t; S.n.escudo = (S.n.escudo || 0) + 1; S.ult = 'utamo vita' + (baja ? ' (le bajó la vida)' : ''); return; }
    const hs = cuantas(['N*', '*']), fl = cuantas(['F10']); S.hmmStock = hs;
    if (hs !== null && hs < 40 && [...document.querySelectorAll('#battle-window .battle-window-target-title')].some(e => /\b(Lady Flow|Don Rascaditas)\b/.test(e.textContent)) && fl !== null && fl > 20 && m.v < 1200 && !S.alguienMal && cd('obj', 1000, t)) { press('F10'); S.n.mfR = (S.n.mfR || 0) + 1; S.ult = 'mana fluid para fabricar HMM (quedan ' + hs + ')'; }
    else if (m.v < 900 && cd('obj', 1000, t)) { press('F10'); S.n.mf = (S.n.mf || 0) + 1; S.ult = 'mana fluid (' + m.v + ')'; }
    if (m.v >= 800) S.bajo = 0; else if (!S.bajo) S.bajo = t;
    S.anillo = localStorage.__jmAnillo === '1';
    if (!S.anillo && S.bajo && t - S.bajo > 4000 && t - (S.quitado || 0) > 120000 && cd('anillo', 3000, t)) { press('F11'); S.anillo = true; localStorage.__jmAnillo = '1'; localStorage.__jmAnilloQ = '0'; S.ult = 'ring of healing PUESTO (' + m.v + ')'; }
    else if (S.anillo && m.v >= 1000 && cd('anillo', 4000, t)) { press('Numpad0'); S.quitado = t; localStorage.__jmAnillo = '0'; S.anillo = false; S.ult = 'ring of healing QUITADO (maná ≥ 1000)'; }
    if ((h.v < 300 || h.v * 100 / h.max <= 60) && m.v >= 40 && cd('yo', 1000, t)) { press('F2'); S.n.gran = (S.n.gran || 0) + 1; return; }
    sio(); runa();
  }
  const COMIDA = /\b(ham|meat|fish|bread|cheese|apple|banana|carrot|cookie|egg|grape|melon|pumpkin|roll|salmon|mushroom|orange|cherry|blueberr|strawberr|corncob|coconut|mango|tomato|cucumber|dragon ham)\b/i;
  function comida() {     // minutos de comida que quedan (Skills → Food mm:ss)
    for (const e of document.querySelectorAll('div,span,td,li')) { if (e.children.length || e.textContent.trim() !== 'Food') continue; const m = (e.parentElement.textContent || '').match(/(\d{1,2}):(\d{2})/); if (m) return +m[1] + m[2] / 60; }
    return null;
  }
  const ID_COMIDA = /(^|[^\d])(26(6[6-9]|7[0-9]|8[0-9]|9[0-6])|35(7[7-9]|8[0-9]|9[0-9]|0[0-6])|3600|3601|3602|3606|3607)([^\d]|$)/;
  const txtDe = e => [e.getAttribute('title'), e.getAttribute('alt'), e.getAttribute('aria-label'), e.getAttribute('data-name'), e.getAttribute('data-item-name')].filter(Boolean).join(' ');
  const idDe = e => [e.getAttribute('src'), e.getAttribute('class'), e.getAttribute('style'), e.getAttribute('data-id'), e.getAttribute('data-item'), e.getAttribute('data-item-id'), e.getAttribute('data-client-id'), e.getAttribute('data-server-id')].filter(Boolean).join(' ');
  const KCOM = '__jmComidas';
  const comidas = () => { try { return JSON.parse(localStorage.getItem(KCOM) || '[]'); } catch (e) { return []; } };
  const slots = () => [...document.querySelectorAll('.slot')].filter(s => s.offsetParent && !s.closest('#battle-window') && s.querySelector('canvas'));
  const huellaSlot = s => { try { const cv = s.querySelector('canvas'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let h = 2166136261, n = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; n++; h = Math.imul(h ^ ((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]), 16777619) >>> 0; } return n > 20 ? h.toString(36) : null; } catch (e) { return null; } };
  const cuenta = s => +((s.querySelector('.count') || {}).textContent || 1) || 1;
  function usaSlot(x) {
    const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 2, view: window };
    const el = x.querySelector('canvas') || x, P = { pointerId: 1, pointerType: 'mouse', isPrimary: true }, ov = { ...o, button: 0, buttons: 0 };
    el.dispatchEvent(new PointerEvent('pointermove', { ...ov, ...P })); el.dispatchEvent(new MouseEvent('mouseover', ov)); el.dispatchEvent(new MouseEvent('mousemove', ov));
    setTimeout(() => { el.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons: 2, ...P })); el.dispatchEvent(new MouseEvent('mousedown', { ...o, buttons: 2 })); }, 80);
    setTimeout(() => { el.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0, ...P })); el.dispatchEvent(new MouseEvent('mouseup', { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent('contextmenu', { ...o, buttons: 0 })); }, 150);
    S.n.come = (S.n.come || 0) + 1;
  }
  const noCom = () => { try { return JSON.parse(localStorage.getItem('__jmNoComidas') || '[]'); } catch (e) { return []; } };
  function noEsComida(h) { localStorage.setItem(KCOM, JSON.stringify(comidas().filter(q => q !== h))); const N = noCom(); if (!N.includes(h)) { N.push(h); localStorage.setItem('__jmNoComidas', JSON.stringify(N.slice(-60))); } S.ult = 'eso no era comida: olvidado'; }
  try { if (localStorage.getItem('__jmNoComReset') !== '1') { const v = localStorage.getItem('__jmNoComidas'); if (v) localStorage.setItem('__jmNoComidas_viejas', v); localStorage.setItem('__jmNoComidas', '[]'); localStorage.setItem('__jmNoComReset', '1'); } } catch (e) {}
  let antes = null;
  const salta = {}, fallos = {};
  const leeChat = () => { const L = new Map(), re = /^\s*(?:(\d{1,2}:\d{2})\s+)?([^\[\]:]{2,30}?)\s*\[(\d+)\]\s*(?:says|whispers|yells)\s*:\s*([\s\S]{1,240})$/i;
    for (const e of document.querySelectorAll('body *')) { if (e.closest('#__jmVende,script,style')) continue; const s = e.textContent; if (!s || s.length > 330 || !/(says|whispers|yells)\s*:/i.test(s) || (s.match(/\]\s*(says|whispers|yells)\s*:/gi) || []).length !== 1) continue;
      const m = s.match(re); if (!m || /^(Best Mage|Lady Flow|Don Rascaditas)$/i.test(m[2].trim())) continue; const x = m[4].replace(/\s*[a-z]{2}\s*·\s*Translate\s*$/i, '').trim(); if (/^(ex(ura|evo|ori|ana|eta)|ad(ura|ori|evo|ana|eta)|ut(ani|amo|evo|ana|ito))\b/i.test(x)) continue;
      const k = m[2].trim() + '|' + (m[1] || '') + '|' + x; if (!L.has(k)) L.set(k, { h: m[1] || '', n: m[2].trim(), l: m[3], x }); }
    return [...L.values()]; };
  const panelChat = () => { if (charName() !== 'Best Mage' || window.__jmVendeCerrado) return; const L = leeChat(); let d = document.getElementById('__jmVende');
    if (!d) { d = document.createElement('div'); d.id = '__jmVende'; d.style.cssText = 'position:fixed;left:180px;top:4px;width:1140px;max-height:600px;overflow:auto;z-index:2147483000;font:11px/1.25 monospace;background:#000d;color:#fff;padding:6px 8px;border:1px solid #fc0'; document.body.appendChild(d); }
    d.textContent = ''; const b = document.createElement('button'); b.textContent = '✕ cerrar'; b.onclick = () => { window.__jmVendeCerrado = true; d.remove(); }; d.appendChild(b);
    const p = document.createElement('div'); p.style.whiteSpace = 'pre-wrap'; p.style.columnCount = 3; p.style.columnGap = '12px'; p.textContent = 'CHAT LEÍDO: ' + L.length + ' líneas\n' + L.map(q => q.h + ' ' + q.n + ' [' + q.l + ']: ' + q.x.replace(/\s+/g, ' ')).join('\n'); d.appendChild(p); };
  if (!window.__jmVendeT0) window.__jmVendeT0 = Date.now();
  { const viejo = document.getElementById('__jmVende'); if (viejo && viejo.remove) viejo.remove(); }
  clearInterval(window.__jmVendeI); setTimeout(() => { try { panelChat(); } catch (e) {} }, 3000);
  window.__jmVendeI = setInterval(() => { try { if (Date.now() - window.__jmVendeT0 > 14400000) { clearInterval(window.__jmVendeI); const d = document.getElementById('__jmVende'); if (d) d.remove(); } else panelChat(); } catch (e) {} }, 60000);
  let gestos = [];
  const miraGesto = ev => { try {
    if (!ev.isTrusted || charName() !== 'Best Mage') return; const e = ev.target; if (!e || !e.closest || e.closest('#screen,#minimap')) return;
    const enSlot = e.closest('.slot'), t = Date.now(); if (ev.type === 'mousedown' && enSlot) gestos = gestos.filter(g => t - g.t < 4000);
    if (!enSlot && !gestos.some(g => t - g.t < 6000)) return;
    const txt = enSlot ? 'casilla' : (e.className && e.className.baseVal === undefined ? '.' + String(e.className).trim().split(/\s+/)[0] : e.tagName) + ':' + (e.textContent || '').trim().slice(0, 12);
    gestos.push({ t, s: ev.type.replace('mouse', '') + ev.button + (ev.ctrlKey ? '+ctrl' : '') + (ev.shiftKey ? '+shift' : '') + (ev.altKey ? '+alt' : '') + '@' + txt, f: comida() }); gestos = gestos.slice(-12);
    const f0 = gestos[0].f; clearTimeout(miraGesto.k);
    miraGesto.k = setTimeout(() => { const f1 = comida(), t0 = gestos[0].t; if (f0 === null || f1 === null || f1 <= f0 + 0.05) return; S.gesto = gestos.map(g => g.s + ' ' + (g.t - t0)).join(' > '); try { localStorage.setItem('__jmGestoComer', S.gesto); } catch (e2) {} }, 1500);
  } catch (e3) {} };
  try { S.gesto = localStorage.getItem('__jmGestoComer') || ''; } catch (e) {}
  if (window.__jmMiraGesto) for (const k of ['mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu']) window.removeEventListener(k, window.__jmMiraGesto, true);
  window.__jmMiraGesto = miraGesto; for (const k of ['mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu']) window.addEventListener(k, miraGesto, true);
  function pintaGesto() { const v = document.getElementById('__jmGesto'); if (v) v.remove(); return; let d = document.getElementById('__jmGesto'); if (!d) { d = document.createElement('div'); d.id = '__jmGesto'; d.style.cssText = 'position:fixed;left:180px;bottom:120px;z-index:2147483000;font:11px monospace;background:#000c;color:#ff0;padding:3px 6px;pointer-events:none;max-width:900px;white-space:pre-wrap'; document.body.appendChild(d); } d.textContent = 'ASÍ COMES: ' + S.gesto; }
  const comible = () => slots().find(s => { const h = huellaSlot(s); return h && comidas().includes(h) && !(salta[h] > Date.now()); });
  function come() {
    const x = comible(); if (!x) { S.ult = 'no reconozco comida: espero al exevo pan para aprenderla'; return false; }
    const h = huellaSlot(x), f0 = comida(); usaSlot(x); S.ult = 'como (comida conocida)';
    setTimeout(() => { const f1 = comida(); if (f0 === null || f1 === null) return;
      if (f1 > f0 + 0.05) { fallos[h] = 0; S.comeMal = 0; return; }
      S.comeMal = Date.now(); salta[h] = Date.now() + 60000;      // lleno o no es comida: un minuto sin tocarla
      if (f0 < 7 && (fallos[h] = (fallos[h] || 0) + 1) >= 3) { noEsComida(h); fallos[h] = 0; } }, 1500);
    return true;
  }
  function antesDelPan() { antes = new Map(slots().map(s => [s, { h: huellaSlot(s), c: cuenta(s) }])); }
  function despuesDelPan() {
    if (!antes) return; const ss = slots();
    const nuevo = ss.find(s => { const a = antes.get(s); const h = huellaSlot(s); return h && !noCom().includes(h) && (!a || a.h !== h || cuenta(s) > a.c); });
    antes = null; if (!nuevo) { S.panMal = (S.panMal || 0) + 1; S.ult = 'exevo pan: no veo qué casilla cambió (' + S.panMal + ')'; return; } S.panMal = 0;
    const h = huellaSlot(nuevo), L = comidas(); if (h && !L.includes(h)) { L.push(h); localStorage.setItem(KCOM, JSON.stringify(L.slice(-30))); }
    S.comidaVista = ['aprendida ' + L.length]; const f0 = comida(); usaSlot(nuevo); S.ult = 'APRENDIDA la comida y me la como'; setTimeout(() => { const f1 = comida(); if (f0 !== null && f1 !== null) S.comeMal = f1 > f0 + 0.05 ? 0 : Date.now(); }, 1500);
  }
  let diag = null;
  function diagnostico() {
    if (!diag) { diag = document.createElement('div'); diag.style.cssText = 'position:fixed;left:4px;bottom:4px;z-index:2147483646;max-width:420px;font:10px monospace;background:#000a;color:#ff0;padding:4px;white-space:pre-wrap;pointer-events:none'; document.body.appendChild(diag); }
    const tit = [...document.querySelectorAll('div,span')].find(e => !e.children.length && /^main backpack$/i.test(e.textContent.trim()));
    let caja = tit; for (let i = 0; i < 4 && caja; i++) caja = caja.parentElement;
    const items = caja ? [...caja.querySelectorAll('*')].filter(e => e.offsetParent && (e.tagName === 'IMG' || e.tagName === 'CANVAS' || /item|slot|sprite/i.test(e.className || ''))).slice(0, 4) : [];
    diag.textContent = 'COMIDA v' + VER + ' · food=' + (S.food == null ? '?' : S.food.toFixed(1)) + ' min · comidas aprendidas=' + comidas().length + ' · comidas hechas=' + (S.n.come || 0) + ' · ' + (S.ult || '');
  }
  function alimenta() {
    try { if (cd('diag', 3000, Date.now())) diagnostico(); } catch (e) {}
    const f = comida(); S.food = f; if (f === null || f >= 15) return;
    const t = Date.now(), m = bar('mana-bar');
    if (cd('come', 2500, t) && come()) return;
    if (m && m.v >= 30 && cd('pan', 6000, t)) { antesDelPan(); press('H'); S.ult = 'exevo pan (food ' + f.toFixed(1) + ' min)'; setTimeout(() => { try { despuesDelPan(); } catch (e) {} }, 1500); }
  }
  function sio() {
    const m = bar('mana-bar'); if (!m || m.v < SIO_MANA) return;
    const ws = [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent);
    let peor = null;
    for (const w of ws) { const n = Object.keys(SIO).find(k => w.textContent.includes(k)); if (!n) continue; const hb = w.querySelector('.battle-window-target-stats-bar.health'); const pc = hb ? parseFloat(hb.style.width) : NaN; if (pc > 0 && pc <= SIO_PC && (!peor || pc < peor.pc)) peor = { n, pc }; }
    S.alguienMal = !!peor;
    const vivos = ws.filter(w => MALO.test(w.textContent) && !Object.keys(SIO).some(k => w.textContent.includes(k))).filter(w => { const b = w.querySelector('.battle-window-target-stats-bar.health'); return !b || parseFloat(b.style.width) > 0; }).length;
    if (vivos >= 2 && m.v >= 120) {
      const pcs = ws.map(w => { const n = Object.keys(SIO).find(k => w.textContent.includes(k)); if (!n) return 101; const hb = w.querySelector('.battle-window-target-stats-bar.health'); return hb ? parseFloat(hb.style.width) : 101; });
      if (Math.min(...pcs) <= 90 && cd('sio', 1000, Date.now())) { press('NumpadAdd'); S.n.masa = (S.n.masa || 0) + 1; S.ult = 'MASS HEAL (' + vivos + ' bichos)'; return; }
    }
    if (peor && cd('sio', 1000, Date.now())) { press(SIO[peor.n]); S.n.sio = (S.n.sio || 0) + 1; S.ult = 'sio ' + peor.n + ' al ' + peor.pc + '%'; }
  }
  const dragonesVivos = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && /dragon/i.test(w.textContent)).filter(w => { const b = w.querySelector('.battle-window-target-stats-bar.health'); return !b || parseFloat(b.style.width) > 0; }).length;
  function botonModo(re) {
    const els = [...document.querySelectorAll('[title],[aria-label],[alt],[class*="fight"],[class*="combat"],[class*="mode"],[class*="stance"],[id*="fight"],[id*="combat"],[id*="mode"]')].filter(e => e.offsetParent);
    return els.find(e => re.test([e.getAttribute('title'), e.getAttribute('aria-label'), e.getAttribute('alt'), e.id, e.className && e.className.baseVal === undefined ? e.className : ''].join(' ')));
  }
  function clic(e) { const r = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 0, view: window };
    e.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons: 1, pointerId: 1, pointerType: 'mouse', isPrimary: true })); e.dispatchEvent(new MouseEvent('mousedown', { ...o, buttons: 1 }));
    e.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true })); e.dispatchEvent(new MouseEvent('mouseup', { ...o, buttons: 0 })); e.dispatchEvent(new MouseEvent('click', { ...o, buttons: 0 })); }
  function defensa(n, t) {
    if (n >= 2) { S.calma = 0; if (S.modo !== 'def' && cd('modo', 3000, t)) { const b = botonModo(/defen/i); if (b) { clic(b); S.modo = 'def'; S.n.def = (S.n.def || 0) + 1; S.ult = 'FULL DEFENSE (' + n + ' dragons)'; } else S.ult = 'no encuentro el botón de full defense'; } }
    else if (n === 1 && S.modo !== 'atk') { if (S.modo === 'def') { if (!S.calma) S.calma = t; if (t - S.calma < 5000) return; } if (cd('modo', 3000, t)) { const b = botonModo(/offen|full.?attack|ataque/i); if (b) { clic(b); S.modo = 'atk'; S.ult = 'FULL ATTACK (1 dragon)'; } else S.ult = 'no encuentro el botón de full attack'; } }
  }
  function tick() {
    try {
      if (charName() === 'Best Mage') { try { pintaGesto(); const f = comida(); S.food = f; const t = Date.now(), mm = bar('mana-bar');
      if (f !== null) { if (S.fAntes !== undefined && f > S.fAntes + 0.05) { S.comeMal = 0; S.panMal = 0; } S.fAntes = f; } if (f !== null && f < 10) { if (t - (S.tPan || 0) < 2500) {} else if (comible()) { if (cd('come', 3000, t)) come(); } else if (S.comeMal || S.panMal >= 2) { S.ult = 'no consigo comer: pan parado, dale de comer a mano'; } else if (mm && mm.v >= 300 && t - (S.tRuna || 0) > 3000 && cd('pan', !S.panMal ? 10000 : S.panMal < 3 ? 240000 : 1800000, t)) { S.tPan = t; antesDelPan(); press('H'); S.ult = 'exevo pan (food ' + f.toFixed(1) + ')'; setTimeout(() => { try { despuesDelPan(); } catch (e) {} }, 1500); } } } catch (e) {}
      try { const d = document.querySelector('div[style*="2147483646"]'); if (d && /^COMIDA/.test(d.textContent)) d.remove(); } catch (e) {} return mago(); }
      const c = CHARS[charName()]; if (!c) return;
      const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return;
      const t = Date.now(), pc = h.v * 100 / h.max;
      // objetos (UH y fluid) comparten exhausted: uno por segundo, el UH primero si la vida está baja
      const nDr = dragonesVivos(); defensa(nDr || ([...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].some(w => w.offsetParent && MALO.test(w.textContent)) ? 1 : 0), t);
      if (c.uh && h.v <= 550) { if (cd('obj', 1000, t)) { press(c.uh.key); S.n.uh++; } if (cd('lfluid', 1000, t)) setTimeout(() => { press('F2'); S.n.fluid++; }, 150); }
      // el exura va aparte (hechizo): sin parar mientras falte vida
      if (c.exura && m && h.v < Math.min(750, h.max - 30) && (!FLE.size || h.v < 700) && m.v >= ([...document.querySelectorAll('#battle-window .battle-window-target-title')].some(e => /\bBest Mage\b/.test(e.textContent)) ? 301 : c.exura.mana) && cd('exura', 1000, t)) { press(c.exura.key); S.n.exura++; }
      // varios dragons: HMM (F8) al dragon marcado hasta que quede uno
      if (h.v > 700) {
        const rows = [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && MALO.test(w.textContent));
        const vivos = rows.filter(w => { const b = w.querySelector('.battle-window-target-stats-bar.health'); return !b || parseFloat(b.style.width) > 0; });
        const marcado = vivos.find(w => /red/i.test(w.style.border || ''));
        if (vivos.length >= 2 && marcado && cd('obj', 2000, t)) { press('F8'); S.n.hmm = (S.n.hmm || 0) + 1; S.ult = 'HMM (F8): ' + vivos.length + ' bichos'; }
      }
    } catch (e) { S.err = String(e); }
  }

  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = tick;
  S.stop = () => { S.parada = true; w.terminate(); window.removeEventListener('keydown', onK, true); window.removeEventListener('keyup', onK, true); };
  console.log('[Minibia Curación JM] v' + VER + ' activa');
})();
