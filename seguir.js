// Minibia SEGUIR JM — v3.20.0 (20-12-2026, CEO: «el Best Mage no está haciendo bien lo de seguir»):
//   · Si Lady está a más de 3 casillas, primero va con ella (clic = el juego busca el camino) aunque haya bichos. Antes: pasos de flecha contra la pared.
//   · Recoloca con clic, no con flechas; si en 0,7 s no se ha movido, esa casilla es mala y prueba otra. Solo cuentan bichos a ≤5. Se queda a 2-3 de Lady.
//   · Una copia más vieja ya no pisa a la nueva.
// v3.18.0 (20-12-2026, CEO): LOOT de vampires y demon skeletons en los tres. Marca una sola vez LOOT_SI en la Loot List del juego
//   (Settings > Automations > Loot List) y desmarca LOOT_NO; no toca lo demás que ya hubiera. Espera a no tener bichos ni teclas. Para repetir: subir LOOT_V.
// v3.17.0 (20-12-2026, CEO: «no están atacando nada, son muy lentos, que den vueltas por aquí y grábalo»):
//   · ATAQUE: primero el bicho que tienen PEGADO; si el marcado no está al lado y hay otro que sí, cambia en 0,8 s (antes 5 s). Marcar: 0,35 s (antes 1,2-1,5).
//   · VUELTAS (Lady): mientras él camina guarda solo un punto cada ~10 casillas (trozo de minimapa 41×41). Botón «VUELTAS»: recorre esos puntos ida y
//     vuelta clicando el minimapa. Se para con bichos cerca, vida <60%, si falta Don/Best Mage, o 8 s si él toca flechas/clic. Se APAGA si no reconoce
//     el sitio (otra planta, teletransporte) o sale un verificador: no vuelve sola a la ruta.
// v3.16.0 (20-12-2026, CEO: «las HMM solo a vampires y ghost desde Best Mage»): RUNA = a quién tira HMM Best Mage.
//   Marca primero vampires/ghosts; a lo demás lo marca pero sin gastar runa. Lady y Don, a todo.
// v3.15.0 (20-12-2026, CEO: «que ataque a todo ya»): LOS TRES atacan todo lo de Battle menos jugadores, NPC y Demon Skeletons.
//   Best Mage tira HMM a todo y se aparta de todo. Lady: el bot solo marca si no tienes nada marcado, y antes pone Stand para que no la arrastre.
// v3.14.1: mismo código, publicado para que Best Mage (actualizador viejo) lo recoja.
// v3.14.0 (20-12-2026, CEO: «que Don ataque a todo lo que vea en Battle, y que no persiga»):
//   · DON ataca todo lo de Battle MENOS jugadores, NPC y Demon Skeletons. Si un bicho no baja de vida en 5 s (no llega), prueba con otro.
//   · ⛔ Los jugadores salen «LVL 48 [ED]» y esJugador solo conocía «[48]»: corregido para los tres.
//   · DON y BEST MAGE siempre en STAND. En trío se apaga la caza de scarabs de Don (era ella la que ponía Chase).
// v3.13.0 (20-12-2026): Best Mage en JUNTO pasa solo a comportarse como A DISTANCIA mientras haya dragons/djinns a la vista.
//   Lady manda al servidor cada 5 min qué versión lleva (evento VER por el canal de la ruta), para poder comprobarlo sin mirar su pantalla.
// v3.12.0 (20-12-2026, CEO: «blue djinns, que cada uno al menos le meta un hit»): objetivos = dragons Y DJINNS
//   (Blue/Green Djinn, Marid, Efreet). Con djinns cada uno pasa al que aún no ha golpeado; luego remata al más herido. En Lady solo cambia
//   lo que marcó el bot, nunca lo que marcas tú. Recular y cono de fuego siguen siendo SOLO de dragons. HMM de Don al ≤25%: solo con vida > 700.
//   Actualizador: ya NO usa la API de GitHub (60/hora por IP: la agotaba y se quedaba ciego) sino raw cada 60 s, y solo sube de versión.
// v3.11.0 (19-12-2026, CEO: «móntalos»):
//   · LADY RECULA con ≥ 3 dragons a la vista: un paso con flecha alejándose del centro de los dragons cada 0,6 s, máx 4 pasos, y solo
//     si tú no tienes una flecha pulsada. Vuelve a poder recular cuando bajen a < 3.
//   · BOTÓN «📍 PUNTO» en Lady: guarda una foto del minimapa (31×31 px) como punto de control de la ruta → base del piloto automático.
//   · MATERIAL en la etiqueta: lee el número de las teclas de la barra (UH F9, HMM F8/*, mana fluid F10) y avisa en rojo si quedan pocos.
// v3.10.1: la etiqueta verde cuenta lo que hace: hmm (asterisco), runas (adori), sio, mass, ring.
// v3.10.0 (19-12-2026): con ≥ 2 dragons a la vista, Best Mage se pone a ≤ 2 casillas de Lady (radio del mass healing), fuera del fuego.
// v3.9.2 (19-12-2026, CEO: «no se me mueve Lady»): Best Mage pegado a 1 casilla le tapaba el paso en los pasillos: vuelve a 2 casillas (rápido, cada 300 ms).
// v3.9.1 (19-12-2026, CEO: «Lady va muy lenta otra vez»): grabadora más ligera: mapa cada 1 s (antes 0,3) y fotos de combate cada 2 s.
// v3.9.0 (19-12-2026, CEO: «en Lady que ataque automáticamente cuando ve un dragon»): LADY, en trío, si no tiene
//   NADA marcado y hay un dragon vivo en Battle, marca el primero de la lista (el más cercano). Si ya tiene algo marcado (tú), no lo cambia.
// v3.8.0 (19-12-2026, grabación: Best Mage dentro del fuego en 39 de 219 peleas): el dragon pegado a Lady MIRA A LADY
//   y su fuego sigue recto POR DETRÁS de ella. Best Mage evita ese cono (7 casillas, se abre 1 cada 2): se pone AL LADO de Lady, no detrás.
// v3.7.1 (19-12-2026, CEO: «sin dragons, más cerca mío, se queda arrastrado»): sin dragons, Best Mage va a 1 casilla de Lady y re-apunta cada 300 ms, como Don.
// v3.7.0 (19-12-2026, CEO: «Best Mage se pone súper cerca del dragon»): ya no va a un punto fijo dando la vuelta a Lady
//   (al rodearla pasaba junto al dragon). Ahora, si TODOS los dragons están a ≥ 3 de él y Lady a ≤ 4, NO se mueve. Si no, elige la casilla
//   a ≤ 3 pasos de él que más le aleje del dragon más cercano sin pasar de 4 de Lady, y va con flechas paso a paso (no clic: el clic rodea).
// v3.6.1 (19-12-2026): lleva dentro el AUTO-ACTUALIZADOR (cada 15 s, desde el propio juego).
// v3.6.0 (19-12-2026, CEO: «sí, móntalo»): BEST MAGE en A DISTANCIA se pone DETRÁS de Lady, al lado CONTRARIO
//   del dragon más cercano a ella (Lady en medio): objetivo = Lady + 2·dirección(Lady − dragon). Sin dragon: 2-3 casillas como antes.
// v3.5.1 (19-12-2026, CEO: «está muy separado»): Best Mage vuelve a 2-3 casillas de Lady; se aparta del dragon solo sin pasar de 4.
// v3.5.0 (19-12-2026, CEO: «te están dando los hits los cave dragon, aprende a ir un poquito más apartado»):
//   BEST MAGE en A DISTANCIA: se queda a 4-5 casillas de Lady (antes 2-3) y si un dragon está a 2 casillas o menos de él, se APARTA un paso
//   (flecha en dirección contraria al dragon), sin alejarse más de 7 de Lady.
// v3.4.0 (19-12-2026, CEO: «la pantalla en sí, para entender cómo me llevo el dragón para que no le pegue a Best Mage»):
//   la grabadora de Lady apunta cada segundo, con dragons a la vista, DÓNDE está cada dragon y Best Mage respecto a Lady (etiquetas de nombre).
//   Y ya no empieza de 0,0 cuando llega una versión nueva: guarda su posición.
// v3.3.1 (19-12-2026): en BEST MAGE el F1 NO se bloquea (ahí F1 = adori gran, hacer HMM, no atacar).
// v3.3.0 (19-12-2026, CEO: «grábalo con Lady, vas a aprender cómo lo hacemos»): en TRÍO, Lady GRABA SOLA el viaje
//   (no hace falta el botón). Muestra cada 300 ms. Además apunta cada dragon que aparece/muere y cuándo Lady espera.
// v3.2.0 (19-12-2026, CEO: «Lady va súper lagueada»): en TRÍO, en Lady se APAGA del todo la caza de larvas
//   (Worker, mapa de calor, rastro de 8.000 pasos: lo que la ahogaba el 18-dic). De noche, sin Best Mage, no se toca.
// v3.1.0 (19-12-2026, CEO: «el Rascaditas me ha matado los Demon Skeleton, no ataca solo lo que pone Dragon»):
//   el bot de CAZA de Don marcaba en Battle con CLIC (no con F1). En TRÍO se bloquea también todo clic de un bot sobre una fila de Battle
//   que NO sea un dragon. Tus clics (de verdad) pasan siempre.
// v3.0.0 (19-12-2026, CEO: «estás apretando el F1 todo el rato… ataca solo lo que se llame Dragon y el F1 déjalo para siempre»).
//   (1) En TRÍO (Best Mage a la vista o soy Best Mage) se BLOQUEA todo F1 que pulse un bot (cualquiera: larvas, seguir…). El F1 que pulses tú pasa.
//   (2) Don ya no usa F1: marca directamente en Battle el dragon más herido.
// v2.9.2 (19-12-2026, CEO: «ninguno de los tres ataque a los Demon Skeleton»): en LOS TRES, si el objetivo marcado
//   es un Demon Skeleton (los summons de Best Mage) → ESC. En Don y Best Mage, además, cualquier cosa que no sea dragon → ESC.
// v2.9.1 (19-12-2026, CEO: «Best Mage está atacando sus propios demon skeleton»): con HMM DRAGONS en ON, si Best Mage
//   tiene marcado algo que NO es un dragon (sus summons, lo que sea), lo desmarca con ESC al momento. Solo ataca dragones.
// v2.9.0 (19-12-2026, CEO: «Rascaditas sigue persiguiendo»): Don SOLO pega a bichos que se llamen «Dragon». Por el camino no ataca nada.
// v2.8.0 (19-12-2026, CEO: «si ves una escalera donde acaba de desaparecer Lady, que la suban»).
//   Al perderla prueba las 4 direcciones CON FLECHA (primero por donde iba Lady, luego izquierda, derecha y atrás), 1,5 s cada una.
//   Si el paso le movió (el minimapa cambió) y Lady sigue sin aparecer, VUELVE con la flecha contraria antes de probar la siguiente.
//   Las de lado ya no son con clic (el clic esquiva escaleras). Después: clic derecho (escalera de mano) y cuerda.
// v2.7.0 (19-12-2026, CEO: «en escaleras donde no se ve lo de arriba, cuando subo no me siguen»).
//   El juego NO pasa por escaleras al andar con clic (las esquiva), así que «pisar» ahora es con FLECHA: llega a la última casilla
//   donde la vio (flecha si está al lado, clic si lejos) y da UN PASO CON FLECHA en la dirección por la que se fue Lady (recta, no en diagonal).
// v2.6.0 (19-12-2026, CEO: «Best Mage en cuanto minimizo ya no sigue; ponle el botón rojo-verde como el resto»).
//   BEST MAGE: 3er botón «Tapada ✗/✓» (como el de Don): comparte la pestaña consigo misma (esta pestaña → Compartir) y así Chrome la sigue pintando tapada.
// v2.5.0 (19-12-2026, CEO: «voy a ir con Lady caminando; aprende lo que ha hecho en cada escalera; haré todo el viaje una vez y así sabes ir siempre»).
//   LADY: botón «⏺ GRABAR VIAJE» (abajo a la derecha, empieza OFF). ON: compara el minimapa cada 120 ms con el anterior para saber cuántas casillas
//   se ha movido (sin buscar en el mapa entero: casi no gasta). Si el minimapa cambia entero = cambio de planta, y apunta QUÉ hizo justo antes
//   (pisar / clic derecho en tal casilla / tecla Fx = cuerda…). Va a __jmCueva y el cargador lo manda al servidor cada 10 s.
// v2.4.0 (19-12-2026, CEO: «ponme el botón de HMM, solo a lo que se llame Dragon»).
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
  const VER = '3.24.3';   // 24-12-2026: si hay larvas_mago más nueva publicada la cambia en marcha (antes solo al recargar)      // 24-12-2026 (CEO: «le falta atacar a Best Mage»): Best Mage SOLO ataca a cualquier bicho de Battle aunque la caza esté parada y fuera de la cueva; si Battle está cerrada, la abre. Botón ⚔ para apagarlo. Lo que marcas tú no se cambia      // 23-12-2026: F6 con cooldown (3-5 s) y aviso configurable por Battle/log (__jmSeguir.aviso.set), nicks propios excluidos; se calla si hay larvas con su propio aviso (__LF.aviso)   // 23-12-2026 (CEO: «quítale a Best Mage todo y que cace, le dejo con sword»): Best Mage sin Lady ni Don en Battle no sigue ni tira HMM y carga larvas_mago.js (caza de larvas a espada, solo actúa dentro de la cueva); con ellos en Battle la para   // 23-12-2026 (CEO: «déjalos en escarabs como siempre»): sin Best Mage en Battle, Don no sigue ni persigue con este módulo (manda su caza de siempre)   // 22-12-2026 (CEO: «no le estás esperando al mago, va muy rápido Lady»): en VUELTAS Lady se para en seco (clic en su casilla) y no sigue hasta tener a Best Mage a ≤3 y a Don a ≤4 en pantalla (90 s sin verlos → se apaga)   // 22-12-2026 (CEO: «al final habrá que poner que persigan… atacar a los dos a la vez y estar coordinados»): Lady y Don en CHASE, Best Mage en STAND; los dos knights convergen en el bicho más tocado (cambian si otro está 3% más bajo); Don no se mueve tras Lady mientras pega (si ella está a ≤6)   // 22-12-2026 (CEO: «desde este punto hasta arriba dando vueltas»): una vez, se guardan aparte los puntos viejos y la vuelta empieza de cero   // 20-12-2026 (CEO: «no atacas a los demon skeleton»): fuera el veto; era por los summons. Si Best Mage vuelve a invocarlos, reponerlo
  {  // una copia más vieja nunca pisa a una más nueva que está en marcha (la extensión sigue metiendo la suya)
    const w0 = window.__jmSeguir, n = v => String(v || '0').split('.').reduce((a, q) => a * 1000 + (+q || 0), 0);
    if (w0 && !w0.parada && n(w0.VER) > n(VER)) { console.log('[JM] seguir ' + VER + ' descartada: ya va la ' + w0.VER); return; }
  }
  if (window.__jmSeguir && window.__jmSeguir.stop) { try { window.__jmSeguir.stop(); } catch (e) {} }
  const LIDER = 'Lady Flow', SEGUIDORES = { 'Don Rascaditas': { pega: true }, 'Best Mage': { pega: false, modos: true } }, KEY = '__jmSeguir2On';
  let YO = 'Don Rascaditas';
  const modo = () => { const v = localStorage.getItem(KEY) || '0'; return v === '1' ? 'junto' : v === '2' ? 'distancia' : 'off'; };
  const S = window.__jmSeguir = { VER, log: [], mem: () => JSON.parse(localStorage.getItem('__jmEscaleras') || '{}'), on: (localStorage.getItem(KEY) || '0') !== '0', n: { paso: 0, clic: 0, atk: 0, esc: 0, hmm: 0 } };
  S.L = m => { S.log.push(new Date().toTimeString().slice(0, 8) + ' ' + m); if (S.log.length > 60) S.log.shift(); };
  const charName = () => { const e = document.querySelector('.character-select-row.selected .character-select-name'); return e ? e.textContent.trim() : ''; };
  const KC = { F1: 112, F5: 116, F6: 117, F8: 119, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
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
  const esJugador = w => /\b(Lady Flow|Don Rascaditas|Matadorr|Best Mage)\b/.test(w.textContent) || /\[\d{1,4}\]|LVL\s*\d+\s*\[[A-Z]{1,3}\]/i.test(w.textContent) || !!w.querySelector('[class*=skull],[class*=party],[class*=guild]');
  const pcOf = w => { const hb = w.querySelector('.battle-window-target-stats-bar.health'); const v = hb ? parseFloat(hb.style.width) : NaN; return isNaN(v) ? 100 : v; };
  function pita() { try { const a = new AudioContext(), g = a.createGain(); g.gain.value = 0.15; g.connect(a.destination); [0, 0.35].forEach(d => { const os = a.createOscillator(); os.frequency.value = 740; os.connect(g); os.start(a.currentTime + d); os.stop(a.currentTime + d + 0.2); }); } catch (e) {} }

  const MALO = /dragon|djinn|marid|efreet/i, DJINN = /djinn|marid|efreet/i;
  const vidaYo = () => { const e = document.querySelector('#health-bar .percentage'), m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); return m ? +m[1] : 0; };
  const NPCS = /^(Melchior|Alesar|Yaman|Baa'?leal|Malor|Gabel|Bo'?ques|Fa'?hradin|Haroun|Nah'?Bob|Umar|Ubaid|Rata'?mari|Sandra|Chrystal|Frederik|Jack Fate)$/i;
  // a quién puede atacar el bot de este personaje
  const esObj = w => { const n = nm(w); if (!n || esJugador(w)) return false; if (MALO.test(n)) return true; return !/LVL\s*\d/i.test(w.textContent) && !NPCS.test(n); };
  // F6 CON COOLDOWN + GANCHO DE AVISO (23-12-2026). Inerte hasta configurarlo desde consola:
  //   __jmSeguir.aviso.set({ nombres: ['Fulano'], patrones: ['^pk ', 'te voy a matar'], criaturas: false, ms: 4000 })   ·   __jmSeguir.aviso.ver()   ·   __jmSeguir.aviso.prueba()
  //   nombres = exactos (sin mayúsculas) · patrones = RegExp · criaturas = también dispara con cualquier bicho de Battle · ms entre 3000 y 5000.
  //   Los nicks propios (los de ME en alertas.js + el personaje activo) nunca disparan: ni en Battle ni en el texto del log.
  const PROPIOS = ['Matadorr', 'Best Mage', 'Lady Flow', 'Don Rascaditas'];
  const teclaCd = (k, ms) => { let t0 = 0; return motivo => { const t = Date.now(); if (t - t0 < ms) return false; t0 = t; press(k); S.L('tecla ' + k + ' · ' + motivo); return true; }; };
  const aviso = (() => {
    const SK = '__jmAvisoF6Seguir', TECLA = 'F6', base = { ms: 4000, nombres: [], patrones: [], criaturas: false };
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
      const n = nm(w); if (!n || propio(n)) continue;
      if (coincide(n) || (C.criaturas && esObj(w))) { dispara('Battle: ' + n); return; } } };
    const log = e => { const k = e && e.detail && e.detail.kind, why = String((e && e.detail && e.detail.why) || ''); if (!activo() || !why || k === 'antibot') return;
      const t = sinPropios(why); if (RES.some(r => r.test(t)) || (C.nombres || []).some(x => String(x).trim() && new RegExp('\\b' + esc(String(x).trim()) + '\\b', 'i').test(t))) dispara('log ' + k + ': ' + why.slice(0, 60)); };
    arma();
    return { scan, log, ver: () => JSON.parse(JSON.stringify(C)), prueba: () => dispara('prueba'),
      set(o) { C = { ...C, ...(o || {}) }; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (e) {} arma(); S.L('aviso ' + TECLA + ': ' + (activo() ? 'ON' : 'inerte')); return this.ver(); } };
  })();
  const avisoLibre = () => !(window.__LF && window.__LF.aviso);   // con larvas_ladyflow / larvas_mago cargadas manda su aviso: aquí no se pulsa (evita F6+F6 o F6+F12)
  const avisoLog = e => { if (avisoLibre()) aviso.log(e); };
  window.addEventListener('jm-alerta', avisoLog);
  S.aviso = aviso;
  let malosT = 0, malosN = new Set();
  const esMalo = t => { t = t.trim(); if (!t) return false; const n = Date.now(); if (n - malosT > 250) { malosT = n; malosN = new Set(battle().filter(esObj).map(nm)); } return malosN.has(t); };   // etiqueta en pantalla = bicho atacable de Battle
  const caballero = () => charName() !== 'Best Mage';
  function quietoParado() { const m = caballero() ? 'Chase' : 'Stand'; S.nolejos = S.chase = m === 'Chase'; const a = document.querySelector('button.chase-mode-btn.active'); if (a && a.title.startsWith(m)) return; const b = document.querySelector('button.chase-mode-btn[title^="' + m + '"]'); if (b) { b.click(); S.L('modo ' + m.toUpperCase()); } }
  function liberaDon() { const d = window.__DR; if (!d) return; try { if (d.stop) d.stop(); } catch (e) {} try { Object.defineProperty(d, 'worker', { configurable: true, get() { return {}; }, set(w) { w.terminate(); } }); } catch (e) {} window.__DR = null; S.L('en trío: caza de scarabs de Don apagada'); }
  // GOLPEADOS: aproximado. Cuenta como golpeado si lo he tenido marcado ≥ ms seguidos y le ha bajado la vida mientras tanto.
  const gol = new WeakMap();
  function ficha(w) { const pc = pcOf(w), n = nm(w); let g = gol.get(w); if (!g || g.n !== n || pc > g.pc + 30) { g = { n, pc, t0: 0, pc0: pc, dado: false }; gol.set(w, g); } g.pc = pc; return g; }
  function cuentaGolpe(ds, tg, ms) { const t = Date.now(); for (const w of ds) { const g = ficha(w); if (w !== tg) { g.t0 = 0; continue; } if (!g.t0) { g.t0 = t; g.pc0 = g.pc; } if (!g.dado && t - g.t0 >= ms && g.pc < g.pc0) { g.dado = true; S.n.golpes = (S.n.golpes || 0) + 1; } } }
  function elige(ds, tg) {   // a quién toca; null = seguir con el que tengo
    const now = Date.now(); if (tg && ds.includes(tg)) { const g = ficha(tg); const lejos = S.peg && S.peg.size && !S.peg.has(nm(tg)) && !S.nolejos; if (g.t0 && g.pc >= g.pc0 && now - g.t0 > (lejos ? 800 : S.chase ? 9000 : 5000)) g.skip = now + (lejos ? 1500 : 8000); }
    const her = ds.filter(w => !(ficha(w).skip > now)).sort((a, b) => (S.peg && !S.chase ? S.peg.has(nm(b)) - S.peg.has(nm(a)) : 0) || pcOf(a) - pcOf(b) || nm(a).localeCompare(nm(b))), dj = her.filter(w => DJINN.test(nm(w)));
    if (tg && ficha(tg).skip > now) return dj.find(w => !ficha(w).dado) || her[0] || null;      // no le llego: otro
    if (tg && DJINN.test(nm(tg)) && !ficha(tg).dado) return null;
    const sin = dj.find(w => w !== tg && !ficha(w).dado); if (sin) return sin;
    const h = her[0]; return h && h !== tg && (!tg || pcOf(h) <= pcOf(tg) - (S.chase ? 3 : 10)) ? h : null;
  }
  function cercanos() {   // bichos en pantalla: {n, d} en casillas respecto a mí
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return [];
    const T = sc.getBoundingClientRect().width / 15, yo = charName(), all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === yo); if (!a) return []; const ra = a.getBoundingClientRect();
    return all.filter(e => esMalo(e.textContent)).map(e => { const r = e.getBoundingClientRect(); return { n: e.textContent.trim(), d: Math.max(Math.abs(Math.round((r.x + r.width / 2 - ra.x - ra.width / 2) / T)), Math.abs(Math.round((r.y - ra.y) / T))) }; });
  }
  const pegados = () => { S.cerca = cercanos(); S.peg = new Set(S.cerca.filter(q => q.d <= 1).map(q => q.n)); };
  function pegar() {
    const ms = battle().filter(w => esObj(w) && pcOf(w) > 0); if (!ms.length) return;
    const tg = ms.find(w => /red/i.test(w.style.border || ''));
    if (tg) { const pc = pcOf(tg); if (MALO.test(nm(tg)) && pc > 0 && pc <= 25 && vidaYo() > 700 && cd('hmm', 2000)) { press('F8'); S.n.hmm++; S.L('HMM F8 → ' + nm(tg) + ' al ' + pc + '%'); } }
    pegados();
    if (tg) ficha(tg).int = 0; cuentaGolpe(ms, tg, 2500); const herido = elige(ms, tg);
    if (herido && cd('atk', 350)) { const g = ficha(herido); if ((g.int = (g.int || 0) + 1) >= 6) { g.int = 0; g.skip = Date.now() + 60000; }      // 3 clics sin marcarse: fuera 1 min

      { const r = herido.getBoundingClientRect(); clickAt(herido, r.x + r.width / 2, r.y + r.height / 2); S.n.atk++; S.L('al de Lady → ' + nm(herido) + ' al ' + pcOf(herido) + '%'); }
    }
  }

  function pegaLady() {
    const rs = battle(), tg = rs.find(w => /red/i.test(w.style.border || '')), ms = rs.filter(w => esObj(w) && pcOf(w) > 0);
    pegados(); cuentaGolpe(ms, tg, 2500);
    if (tg && tg !== S.botTg) return;      // lo que marcas tú (y los dragons) no se cambia
    const ya = Date.now(), lib = ms.filter(w => !(ficha(w).skip > ya)); let d = tg ? elige(ms, tg) : (lib.find(w => DJINN.test(nm(w)) && !ficha(w).dado) || lib.find(w => S.peg.has(nm(w))) || lib.find(w => MALO.test(nm(w))) || lib[0]);
    if (tg && !DJINN.test(nm(tg)) && !(ficha(tg).skip > ya)) d = null;      // solo cambia de bicho si a este no le llega
    if (!d || !cd('atkLady', 350)) return;
    S.botTg = d; quietoParado();
    const r = d.getBoundingClientRect(); clickAt(d, r.x + r.width / 2, r.y + r.height / 2); S.n.atkLady = (S.n.atkLady || 0) + 1; S.L('Lady ataca → ' + nm(d));
  }
  const FLEs = new Set(); const onKs = e => { if (!e.isTrusted || !/^Arrow|^Numpad[1-9]$/.test(e.code || '')) return; e.type === 'keydown' ? FLEs.add(e.code) : FLEs.delete(e.code); };
  window.addEventListener('keydown', onKs, true); window.addEventListener('keyup', onKs, true);
  let reculados = 0;
  function recula() {
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === LIDER); if (!a) return; const ra = a.getBoundingClientRect();
    const ds = all.filter(e => /dragon/i.test(e.textContent)).map(e => { const r = e.getBoundingClientRect(); return { dx: (r.x + r.width / 2 - ra.x - ra.width / 2) / T, dy: (r.y - ra.y) / T }; });
    if (ds.length < 3) { reculados = 0; return; }
    if (FLEs.size || reculados >= 4 || !cd('recula', 600)) return;
    const mx = ds.reduce((s, d) => s + d.dx, 0) / ds.length, my = ds.reduce((s, d) => s + d.dy, 0) / ds.length;
    flecha({ dx: -Math.sign(Math.round(mx)) || 0, dy: -Math.sign(Math.round(my)) || (mx ? 0 : 1) }); reculados++; S.n.recula = (S.n.recula || 0) + 1; S.L('RECULO: ' + ds.length + ' dragons');
  }
  function material() {
    const KEYS = { 'F9': ['UH', 10], 'F8': ['HMM', 15], 'F10': ['mana fluid', 20] }; if (charName() === 'Best Mage') KEYS['*'] = ['HMM', 20];
    const out = [];
    for (const e of document.querySelectorAll('div,span')) {
      if (e.children.length) continue; const k = e.textContent.trim(); if (!KEYS[k]) continue;
      let p = e.parentElement, n = null; for (let i = 0; i < 3 && p && n === null; i++, p = p.parentElement) { const c = p.querySelector('.count'); if (c && /^\d+$/.test(c.textContent.trim())) n = +c.textContent.trim(); }
      if (n !== null && n < KEYS[k][1]) out.push(KEYS[k][0] + ' ' + n);
    }
    window.__jmMaterial = out;
  }
  function punto() {
    const mm = document.getElementById('minimap'); if (!mm || !mm.width) return;
    const c = document.createElement('canvas'); c.width = 31; c.height = 31; c.getContext('2d').drawImage(mm, mm.width / 2 - 15, mm.height / 2 - 15, 31, 31, 0, 0, 31, 31);
    const L = JSON.parse(localStorage.getItem('__jmPuntos') || '[]'); L.push({ t: Date.now(), img: c.toDataURL() }); localStorage.setItem('__jmPuntos', JSON.stringify(L));
    try { guarda([Date.now(), 'PUNTO', String(L.length), 'A']); } catch (e) {}
    return L.length;
  }
  let visto = null, dir = { dx: 0, dy: 1 }, busca = null;
  const sg = v => v > 0 ? 1 : v < 0 ? -1 : 0;
  const flecha = d => { const ax = Math.abs(d.dx) >= Math.abs(d.dy); press(ax ? (d.dx > 0 ? 'ArrowRight' : 'ArrowLeft') : (d.dy > 0 ? 'ArrowDown' : 'ArrowUp')); };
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
    if (m === 'pisar') paso(d);
    else if (m === 'mano') { casilla(d.dx, d.dy, true); setTimeout(() => casilla(0, 0, true), 600); }
    else if (m === 'cuerda') { press('F5'); setTimeout(() => casilla(d.dx, d.dy), 250); setTimeout(() => { press('F5'); setTimeout(() => casilla(0, 0), 250); }, 1200); }
    else if (m === 'lado') paso({ dx: l[0], dy: l[1] });
    busca.ult = m; busca.tu = Date.now(); S.L('pruebo ' + (NOM[m] || m) + (l ? ' (' + l + ')' : ''));
  }
  function paso(d) {                     // flecha; si se ha movido y Lady no aparece, vuelve atrás
    const h0 = huella(); flecha(d);
    setTimeout(() => { if (!busca) return; const h1 = huella(); if (h0 && h1 && h1 !== h0) { flecha({ dx: -d.dx, dy: -d.dy }); S.L('no era escalera → vuelvo'); } }, 700);
  }
  function perdida() {
    const t = Date.now();
    if (!busca) {
      if (!visto || t - visto.t > 8000) return;
      // 1) voy a donde la vi (si no estaba encima). Luego miro si este sitio ya lo conozco.
      const k = huella();
      busca = { t, f: 0, d: { ...dir }, k, ult: null, tu: 0 }; S.n.esc++;
      if (visto.dx || visto.dy) {
        if (Math.abs(visto.dx) <= 1 && Math.abs(visto.dy) <= 1) { flecha({ dx: visto.dx, dy: visto.dy }); busca.t = t + 450; }
        else { casilla(visto.dx, visto.dy); busca.t = t + 1500; }
        S.L('Lady desaparece → voy a su última casilla (' + visto.dx + ',' + visto.dy + ')'); }
      const sab = k && MEM[k];
      if (sab) { busca.sabe = sab.m; S.L('este sitio lo conozco: «' + (NOM[sab.m] || sab.m) + '» (' + sab.n + ' veces)'); setTimeout(() => { if (busca) haz(sab.m, sab.d || busca.d, sab.m === 'lado' ? [sab.d.dx, sab.d.dy] : null); }, visto.dx || visto.dy ? 1300 : 0); }
      visto = null; return;
    }
    const dt = t - busca.t, d = busca.d;
    if (dt < 0) return;
    // orden sin aprender: pisar → clic derecho → cuerda → lados → pitido (si lo sabía, empieza por lo sabido y sigue con el resto)
    const PLAN = ['pisar', 'lado', 'lado', 'lado', 'mano', 'cuerda'];
    const LADOS = [null, [d.dy, -d.dx], [-d.dy, d.dx], [-d.dx, -d.dy]];
    const espera = busca.sabe ? 3000 : 0;
    if (busca.f < PLAN.length && dt > espera + busca.f * 1500) {
      const m = PLAN[busca.f], l = m === 'lado' ? LADOS[busca.f] : null; busca.f++;
      if (m === busca.sabe && m !== 'lado') return;
      haz(m, d, l); if (l) busca.lado = { dx: l[0], dy: l[1] };
    }
    else if (busca.f >= PLAN.length && !busca.pito && dt > 25000) { busca.pito = 1; pita(); S.L('⚠ 25 s sin ver a Lady → me quedo quieto, ven a por mí'); }
  }

  function dragonesVista() {   // todos los dragons a la vista, en casillas respecto a mí
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return [];
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === YO); if (!a) return []; const ra = a.getBoundingClientRect();
    return all.filter(e => esMalo(e.textContent)).map(e => { const r = e.getBoundingClientRect(); return { dx: Math.round((r.x + r.width / 2 - ra.x - ra.width / 2) / T), dy: Math.round((r.y - ra.y) / T), fuego: /dragon/i.test(e.textContent) }; }).filter(q => Math.max(Math.abs(q.dx), Math.abs(q.dy)) <= 7);
  }
  function dragonDeLady(o) {   // el dragon más cercano a LADY (en casillas respecto a mí), si está a ≤ 4 de ella
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === YO); if (!a) return null; const ra = a.getBoundingClientRect();
    let b = null;
    for (const e of all) { if (!esMalo(e.textContent)) continue; const r = e.getBoundingClientRect(); const dx = Math.round((r.x + r.width / 2 - ra.x - ra.width / 2) / T), dy = Math.round((r.y - ra.y) / T), dist = Math.max(Math.abs(dx - o.dx), Math.abs(dy - o.dy)); if (dist <= 4 && (!b || dist < b.dist)) b = { dx, dy, dist }; }
    return b;
  }
  function dragonCerca() {   // el dragon más cercano a MÍ, en casillas (por su etiqueta de nombre)
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const a = all.find(e => e.textContent.trim() === YO); if (!a) return null; const ra = a.getBoundingClientRect();
    let b = null;
    for (const e of all) { if (!esMalo(e.textContent)) continue; const r = e.getBoundingClientRect(); const dx = Math.round((r.x + r.width / 2 - ra.x - ra.width / 2) / T), dy = Math.round((r.y - ra.y) / T), dist = Math.max(Math.abs(dx), Math.abs(dy)); if (!b || dist < b.dist) b = { dx, dy, dist }; }
    return b;
  }
  // Best Mage con Lady cuando no hay dragons. Solo clics (el juego busca el camino); lo que no le mueve queda vetado hasta que se mueva
  const J = { h: '', t: 0, k: '', malas: new Set() };
  function miSitio() { try { const mm = document.getElementById('minimap'); if (!mm || !mm.width) return ''; const c = miSitio.c || (miSitio.c = document.createElement('canvas')); c.width = c.height = 41; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(mm, (mm.width >> 1) - 20, (mm.height >> 1) - 20, 41, 41, 0, 0, 41, 41); const d = q.getImageData(0, 0, 41, 41).data; let h = 7; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] * 3 + d[i + 1] * 5 + d[i + 2]) | 0; return String(h); } catch (e) { return ''; } }
  function junto(o, d, ds) {
    const t = Date.now(), h = miSitio(); if (h !== J.h) { J.h = h; J.malas.clear(); J.k = ''; } else if (J.k && t - J.t > 700) { J.malas.add(J.k); J.k = ''; if (J.malas.size > 24) J.malas.clear(); }
    const dm = (x, y) => ds.length ? Math.min(...ds.map(q => Math.max(Math.abs(q.dx - x), Math.abs(q.dy - y)))) : 9, lad = (x, y) => Math.max(Math.abs(o.dx - x), Math.abs(o.dy - y));
    const pegado = dm(0, 0) <= 1; if (d >= 1 && d <= (ds.length ? 3 : 2) && !pegado) return;      // bien colocado
    if (d > (ds.length ? 3 : 2)) { if (cd('junto', 300)) { J.k = ''; casilla(o.dx, o.dy); S.n.clic++; } return; }      // lejos: directo a su casilla (siempre pisable); se para solo al llegar cerca
    if (J.k || !cd('junto', 450)) return;      // aquí: cerca de Lady pero con un bicho pegado
    let best = null;
    for (let x = o.dx - 3; x <= o.dx + 3; x++) for (let y = o.dy - 3; y <= o.dy + 3; y++) {
      if ((!x && !y) || Math.abs(x) > 7 || Math.abs(y) > 5) continue; const L = lad(x, y); if (L < 1 || L > 3 || J.malas.has(x + '_' + y) || dm(x, y) === 0) continue;
      const sc = (dm(x, y) <= 1 ? -30 : 0) + Math.min(dm(x, y), 3) * 3 - Math.max(Math.abs(x), Math.abs(y)) * 2 - Math.abs(L - 2) * 3; if (!best || sc > best.sc) best = { x, y, sc };
    }
    if (pegado && d <= 3 && best && dm(best.x, best.y) <= 1) return;      // rodeado: mejor quieto y curando
    if (!best || J.malas.size >= 8) return;
    J.k = best.x + '_' + best.y; J.t = t; casilla(best.x, best.y); S.n.clic++;
  }
  function seguir() {
    const o = offset(); if (!o) return;
    if (SEGUIDORES[YO].pega) pegar();
    if (o.fuera) return perdida();
    if (SEGUIDORES[YO].pega && S.chase && Math.max(Math.abs(o.dx), Math.abs(o.dy)) <= 6 && battle().some(w => /red/i.test(w.style.border || '') && esObj(w))) return;      // pegando: que persiga el juego
    if (busca) {
      S.L('Lady otra vez a la vista (' + Math.round((Date.now() - busca.t) / 1000) + ' s)');
      if (busca.ult && Date.now() - busca.tu < 4500) { if (busca.ult === 'lado' && busca.lado) busca.d = busca.lado; apunta(busca.k, busca.ult); }
      else if (!busca.ult) apunta(busca.k, 'pisar');           // la alcanzó solo yendo a su casilla = se baja pisando
    }
    busca = null;
    if (o.dx || o.dy) dir = Math.abs(o.dx) >= Math.abs(o.dy) ? { dx: sg(o.dx), dy: 0 } : { dx: 0, dy: sg(o.dy) };   // hacia dónde se ha ido Lady (recto)
    visto = { dx: o.dx, dy: o.dy, t: Date.now() };
    if (modo() === 'distancia' || (SEGUIDORES[YO].modos && dragonesVista().length)) {                                 // Best Mage cazando: 2-3 casillas detrás, nunca encima
      const d = Math.max(Math.abs(o.dx), Math.abs(o.dy));
      const vis = dragonesVista(); if (!vis.some(q => q.fuego)) { junto(o, d, vis.filter(q => Math.max(Math.abs(q.dx), Math.abs(q.dy)) <= 5)); return; }   // sin dragons: pegadito a Lady
      const dr = dragonCerca();
      if (dr && dr.dist <= 1 && d <= 3 && cd('aparta', 600)) { flecha({ dx: -sg(dr.dx) || (Math.random() < .5 ? 1 : -1) * (dr.dy ? 1 : 0), dy: -sg(dr.dy) }); S.n.aparta = (S.n.aparta || 0) + 1; S.L('me aparto del dragon (' + dr.dx + ',' + dr.dy + ')'); return; }
      const ds = dragonesVista();
      if (ds.length) {
        const dmin = (x, y) => Math.min(...ds.map(q => Math.max(Math.abs(q.dx - x), Math.abs(q.dy - y))));
        const lad = (x, y) => Math.max(Math.abs(o.dx - x), Math.abs(o.dy - y));
        const fuego = (x, y) => ds.some(q => { if (!q.fuego || Math.max(Math.abs(q.dx - o.dx), Math.abs(q.dy - o.dy)) > 1) return false;
          let fx = o.dx - q.dx, fy = o.dy - q.dy; if (Math.abs(fx) >= Math.abs(fy)) { fx = Math.sign(fx); fy = 0; } else { fy = Math.sign(fy); fx = 0; } if (!fx && !fy) return false;
          const a = (x - q.dx) * fx + (y - q.dy) * fy, l = fx ? Math.abs(y - q.dy) : Math.abs(x - q.dx); return a >= 1 && a <= 7 && l <= Math.max(1, (a + 1) >> 1); });
        const LMAX = ds.length >= 2 ? 2 : 4, DMIN = ds.length >= 2 ? 2 : 3;
        if (dmin(0, 0) >= DMIN && lad(0, 0) <= LMAX && !fuego(0, 0)) return;          // bien colocado: quieto
        let best = null;
        for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) {
          const L = lad(x, y); if (L < 1 || L > LMAX) continue;     // nunca encima de Lady, nunca a más de 4
          if (ds.some(q => q.dx === x && q.dy === y)) continue;
          const sc = Math.min(dmin(x, y), 4) * 10 - (fuego(x, y) ? 40 : 0) - Math.max(Math.abs(x), Math.abs(y)) * 2 - L;
          if (!best || sc > best.sc) best = { x, y, sc };
        }
        if (best && (best.x || best.y) && cd('detras', 500)) {
          const p = { dx: sg(best.x), dy: sg(best.y) };              // un paso hacia allí; si ese paso le deja pegado al dragon, prueba solo en x o solo en y
          const op = [p, { dx: p.dx, dy: 0 }, { dx: 0, dy: p.dy }].filter(q => (q.dx || q.dy) && dmin(q.dx, q.dy) >= Math.min(dmin(0, 0), 2));
          if (op.length) { flecha(op[0]); S.n.detras = (S.n.detras || 0) + 1; }
        }
        return;
      }
      if (d > 2 && cd('clic', 300)) { casilla(o.dx - 2 * sg(o.dx), o.dy - 2 * sg(o.dy)); S.n.clic++; }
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
  const pintaH = () => { hb2.style.display = charName() === 'Best Mage' ? '' : 'none'; hb2.textContent = '🔮 HMM VAMPIRES/GHOSTS ' + (hmmOn() ? 'ON' : 'OFF') + (S.n.hmmd ? ' · ' + S.n.hmmd : ''); hb2.style.background = hmmOn() ? '#6b2fb3' : '#555'; };
  hb2.onclick = () => { localStorage.setItem(KHMM, hmmOn() ? '0' : '1'); S.L('HMM dragons ' + (hmmOn() ? 'ON' : 'OFF')); pintaH(); };
  document.body.appendChild(hb2);
  const pressMul = () => { const o = { key: '*', code: 'NumpadMultiply', keyCode: 106, which: 106, location: 3, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
  const RUNA = /vampire|ghost/i;
  function hmmDragons() {
    const malo = battle().find(w => /red/i.test(w.style.border || '') && !esObj(w));
    if (malo && cd('esc', 1200)) { const o = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); S.L('desmarco ' + nm(malo) + ' (no se ataca)'); return; }
    const tds = battle().filter(w => esObj(w) && pcOf(w) > 0), rn = tds.filter(w => RUNA.test(nm(w))), ds = rn.length ? rn : tds; if (!ds.length) return;
    const tg = ds.find(w => /red/i.test(w.style.border || ''));
    cuentaGolpe(ds, tg, 1500); const obj = elige(ds, tg);
    if (obj) { if (cd('marca', 500)) { const r = obj.getBoundingClientRect(); clickAt(obj, r.x + r.width / 2, r.y + r.height / 2); S.L('marco ' + nm(obj) + ' al ' + pcOf(obj) + '%'); } return; }
    if (tg && RUNA.test(nm(tg)) && cd('hmmd', 2000)) { pressMul(); S.n.hmmd = (S.n.hmmd || 0) + 1; }
  }

  // ---- BEST MAGE: «Tapada» (pestaña compartida consigo misma = se sigue pintando aunque esté tapada/minimizada)
  const vb = document.createElement('div');
  vb.style.cssText = 'position:fixed;right:8px;bottom:72px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const vivaOn = () => { const v = window.__bmViva; return !!(v && v.getVideoTracks().some(t => t.readyState === 'live')); };
  const pintaV = () => { vb.style.display = charName() === 'Best Mage' ? '' : 'none'; vb.textContent = vivaOn() ? 'Tapada ✓ (sigue aunque minimices)' : 'Tapada ✗ (pulsa: esta pestaña → Compartir)'; vb.style.background = vivaOn() ? '#1f6f3a' : '#7a1f1f'; };
  vb.onclick = async () => {
    if (vivaOn()) return pintaV();
    try {
      const st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 5 }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude' });
      window.__bmViva = st;
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = st;
      v.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:0;top:0'; document.documentElement.appendChild(v); v.play().catch(() => {});
      st.getVideoTracks()[0].addEventListener('ended', () => { window.__bmViva = null; v.remove(); pintaV(); });
    } catch (e) { S.L('tapada: ' + e); }
    pintaV();
  };
  document.body.appendChild(vb);

  // ---- LADY: grabadora de viaje
  const KREC = '__jmGrabaViaje';
  const rb = document.createElement('div');
  rb.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const recOn = () => localStorage.getItem(KREC) === '1';
  const G = { prev: null, x: 0, y: 0, z: 0, esc: {}, pend: [], ultAcc: null, pasos: 0, plantas: 0, w: 0, h: 0 };
  try { Object.assign(G, JSON.parse(localStorage.getItem('__jmGrabaG') || '{}')); } catch (e) {}
  const mc = document.createElement('canvas'), mx = mc.getContext('2d', { willReadFrequently: true });
  function vista() {     // dónde están dragons y Best Mage respecto a Lady (en casillas)
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return;
    const T = sc.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim().length < 30);
    const yo = all.find(e => e.textContent.trim() === LIDER); if (!yo) return; const ry = yo.getBoundingClientRect();
    const rel = e => { const r = e.getBoundingClientRect(); return Math.round((r.x + r.width / 2 - ry.x - ry.width / 2) / T) + '_' + Math.round((r.y - ry.y) / T); };
    const ds = all.filter(e => /dragon/i.test(e.textContent)); if (!ds.length) return;
    const bm = all.find(e => e.textContent.trim() === 'Best Mage'), dn = all.find(e => e.textContent.trim() === 'Don Rascaditas');
    guarda([Date.now(), 'VISTA', ds.map(e => 'D' + rel(e)).join(';') + (bm ? ';B' + rel(bm) : '') + (dn ? ';N' + rel(dn) : '') + '@' + G.x + '_' + G.y, 'A']);
  }
  const pintaR = () => { try { pintaP(); } catch (e) {} rb.style.display = charName() === LIDER ? '' : 'none'; rb.textContent = (recOn() ? '⏺ GRABANDO VIAJE · ' + G.pasos + ' pasos · ' + G.plantas + ' plantas' : '⏺ GRABAR VIAJE OFF'); rb.style.background = recOn() ? '#c0392b' : '#555'; };
  const guarda = p => { G.pend.push(p); };
  const vuelca = () => { try { localStorage.setItem('__jmGrabaG', JSON.stringify({ x: G.x, y: G.y, z: G.z, fx: G.fx, fy: G.fy, esc: G.esc, pasos: G.pasos, plantas: G.plantas })); } catch (e) {} if (!G.pend.length) return; try { const T = JSON.parse(localStorage.getItem('__jmCueva') || '[]'); localStorage.setItem('__jmCueva', JSON.stringify(T.concat(G.pend).slice(-6000))); G.pend = []; } catch (e) {} };
  rb.onclick = () => { const on = !recOn(); localStorage.setItem(KREC, on ? '1' : '0');
    if (on) { localStorage.removeItem('__jmGrabaG'); localStorage.setItem('__jmCueva', '[]'); localStorage.setItem('__jmCuevaEnv', '0'); Object.assign(G, { prev: null, x: 0, y: 0, z: 0, esc: {}, pend: [], pasos: 0, plantas: 0 }); guarda([Date.now(), 'INICIO', VER, 'A']); }
    else { guarda([Date.now(), 'FIN', G.pasos, 'A']); vuelca(); }
    S.L('grabar viaje ' + (on ? 'ON' : 'OFF')); pintaR(); };
  document.body.appendChild(rb);
  const pb = document.createElement('div');
  pb.style.cssText = 'position:fixed;right:8px;bottom:40px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;background:#1565c0;display:none';
  const pintaP = () => { pb.style.display = charName() === LIDER ? '' : 'none'; pb.textContent = '📍 PUNTO · ' + JSON.parse(localStorage.getItem('__jmPuntos') || '[]').length + ' guardados'; };
  pb.onclick = () => { const n = punto(); S.L('punto ' + n); pintaP(); pb.style.background = '#2e7d32'; setTimeout(() => pb.style.background = '#1565c0', 600); };
  document.body.appendChild(pb);
  // lo que hace Lady (solo pulsaciones reales): clics en pantalla y teclas F / flechas
  const tileDe = ev => { const sc = document.getElementById('screen'); if (!sc) return null; const r = sc.getBoundingClientRect(), T = r.width / 15; if (ev.clientX < r.x || ev.clientY < r.y || ev.clientX > r.right || ev.clientY > r.bottom) return null; return [Math.floor((ev.clientX - r.x) / T) - 7, Math.floor((ev.clientY - r.y) / T) - 5]; };
  const onDown = ev => { if (!ev.isTrusted || !recOn() || charName() !== LIDER) return; const t = tileDe(ev); if (!t) return; G.ultAcc = { t: Date.now(), a: (ev.button === 2 ? 'mano' : 'clic') + ':' + t[0] + '_' + t[1] }; if (ev.button === 2) guarda([Date.now(), 'ACC', G.ultAcc.a, 'A']); };
  const onKey = ev => { if (!ev.isTrusted || !recOn() || charName() !== LIDER) return; const k = ev.code || ev.key; if (/^Arrow/.test(k)) { G.ultAcc = { t: Date.now(), a: 'flecha:' + k.slice(5) }; return; } if (/^(F\d+|Numpad)/.test(k)) { G.ultAcc = { t: Date.now(), a: 'tecla:' + k }; guarda([Date.now(), 'ACC', G.ultAcc.a, 'A']); } };
  document.addEventListener('mousedown', onDown, true); document.addEventListener('keydown', onKey, true);
  function grabar() {
    const mm = document.getElementById('minimap'); if (!mm || !mm.width) return;
    const W = mm.width, H = mm.height; if (mc.width !== W) { mc.width = W; mc.height = H; }
    mx.drawImage(mm, 0, 0); const d = mx.getImageData(0, 0, W, H).data;
    const p = G.prev; G.prev = d; if (!p || G.w !== W) { G.w = W; G.h = H; return; }
    // mejor desplazamiento en ±10 px sobre un trozo central
    const c0x = W >> 1, c0y = H >> 1, R = Math.min(30, (W >> 2)); let best = null;
    for (let sy = -8; sy <= 8; sy++) for (let sx = -8; sx <= 8; sx++) { let mal = 0, n = 0;
      for (let y = c0y - R; y < c0y + R; y += 3) for (let x = c0x - R; x < c0x + R; x += 3) { const i = (y * W + x) * 4, j = ((y + sy) * W + (x + sx)) * 4; n++; if (d[i] !== p[j] || d[i + 1] !== p[j + 1] || d[i + 2] !== p[j + 2]) { if (++mal > n * 0.5 + 40) break; } }
      const e = mal / n; if (!best || e < best.e) best = { e, sx, sy }; }
    if (best.e > 0.35) {                                            // el minimapa ha cambiado entero: OTRA PLANTA
      const a = G.ultAcc && Date.now() - G.ultAcc.t < 4000 ? G.ultAcc.a : 'pisar';
      G.z++; G.plantas++; guarda([Date.now(), 'PLANTA', a + '@' + G.x + '_' + G.y, 'A']); guarda([Date.now(), G.x, G.y, G.z]); S.L('cambio de planta: ' + a); return; }
    if (best.sx || best.sy) {                                        // el mapa se mueve al revés que Lady
      const k = Math.max(Math.abs(best.sx), Math.abs(best.sy)); G.esc[k] = (G.esc[k] || 0) + 1;
      const esc = +Object.keys(G.esc).sort((a, b) => G.esc[b] - G.esc[a])[0] || 1;
      G.fx = (G.fx || 0) - best.sx; G.fy = (G.fy || 0) - best.sy;
      const nx = Math.round(G.fx / esc), ny = Math.round(G.fy / esc);
      if (nx !== G.x || ny !== G.y) { G.x = nx; G.y = ny; G.pasos++; guarda([Date.now(), G.x, G.y, G.z]); }
    }
  }

  // ---- VUELTAS de Lady
  const KV = '__jmVueltas', KVON = '__jmVueltasOn', LP = 41, HP = 20;
  if (localStorage.getItem('__jmVueltasReset') !== '2') { const v0 = localStorage.getItem(KV); if (v0) localStorage.setItem('__jmVueltas_viejos_' + Date.now(), v0); localStorage.removeItem(KV); localStorage.setItem(KVON, '0'); localStorage.setItem('__jmVueltasReset', '2'); }
  let VP = null; const P = { i: 0, dir: 1, mano: 0, clic: 0, t0: 0, dm: 0, perdido: 0, atasco: 0, caza: 0, falta: 0, txt: '' };
  const puntosV = () => { if (!VP) { try { VP = JSON.parse(localStorage.getItem(KV) || 'null'); } catch (e) {} if (!VP || !VP.p) VP = { z: G.z, p: [] }; } return VP; };
  const guardaV = () => { try { localStorage.setItem(KV, JSON.stringify(VP)); } catch (e) { VP.p.splice(0, 10); } };
  const vueltasOn = () => localStorage.getItem(KVON) === '1';
  const cod = (d, i) => d[i] + d[i + 1] + d[i + 2] === 0 ? '0' : String.fromCharCode(33 + ((d[i] >> 5) << 4 | (d[i + 1] >> 5) << 1 | d[i + 2] >> 7) % 90 + 16);
  function mapaCod() { const d = G.prev, W = G.w, H = G.h; if (!d || !W || !H) return null; const o = new Array(W * H); for (let j = 0, i = 0; j < o.length; j++, i += 4) o[j] = cod(d, i); return { o, W, H }; }
  function trozo(m) { let s = ''; const cx = m.W >> 1, cy = m.H >> 1; for (let y = -HP; y <= HP; y++) for (let x = -HP; x <= HP; x++) s += Math.abs(x) <= 2 && Math.abs(y) <= 2 ? '0' : m.o[(cy + y) * m.W + cx + x]; return s; }
  function buscaV(m, q, ex, ey) {   // dónde está el trozo q en el minimapa actual (px respecto a Lady)
    const ss = []; for (let y = 0; y < LP; y += 2) for (let x = 0; x < LP; x += 2) { const c = q[y * LP + x]; if (c !== '0') ss.push([x - HP, y - HP, c]); } if (ss.length < 80) return null;
    const cx = m.W >> 1, cy = m.H >> 1, RX = cx - HP - 1, RY = cy - HP - 1, tope = ss.length * 0.15; let b = null;
    for (let dy = -RY; dy <= RY; dy++) for (let dx = -RX; dx <= RX; dx++) { let ok = 0, mal = 0;
      for (let k = 0; k < ss.length; k++) { const t = ss[k], c = m.o[(cy + dy + t[1]) * m.W + cx + dx + t[0]]; if (c === '0') continue; if (c === t[2]) ok++; else if (++mal > tope) break; }
      if (mal > tope || ok < ss.length * 0.6) continue; const v = ok / (ok + mal) - 0.001 * Math.min(100, Math.hypot(dx - ex, dy - ey)); if (!b || v > b.v) b = { v, dx, dy }; }
    return b;
  }
  function apuntaV() {   // él camina: un punto nuevo cada ~10 casillas
    const V = puntosV(), fx = G.fx || 0, fy = G.fy || 0; if (V.z !== G.z) { VP = { z: G.z, p: [] }; guardaV(); return; }
    if (V.p.some(q => Math.hypot(q.x - fx, q.y - fy) < 10)) return; const m = mapaCod(); if (!m) return;
    const q = trozo(m); if ([...q].filter(c => c !== '0').length < 400) return; V.p.push({ x: fx, y: fy, q }); if (V.p.length > 80) V.p.shift(); guardaV(); S.L('vueltas: punto ' + V.p.length);
  }
  const apagaV = m => { localStorage.setItem(KVON, '0'); P.txt = m; S.L('VUELTAS apagadas: ' + m); };
  function clicMapa(dx, dy) { const mm = document.getElementById('minimap'), r = mm.getBoundingClientRect(), k = r.width / mm.width; clickAt(mm, r.x + (mm.width / 2 + 0.5 + dx) * k, r.y + (mm.height / 2 + 0.5 + dy) * k); }
  function distA(n) {      // casillas (la mayor de x/y) de Lady a la etiqueta de n en pantalla; null si no se ve
    const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;
    const T = sc.getBoundingClientRect().width / 15, all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent);
    const yo = all.find(e => e.textContent.trim() === LIDER), el = all.find(e => e.textContent.trim() === n); if (!yo || !el) return null;
    const a = yo.getBoundingClientRect(), b = el.getBoundingClientRect(); return Math.max(Math.abs(Math.round((b.x + b.width / 2 - a.x - a.width / 2) / T)), Math.abs(Math.round((b.y - a.y) / T)));
  }
  function vueltas() {
    const t = Date.now(); if (!vueltasOn()) { apuntaV(); return; }
    const V = puntosV(), N = V.p.length; if (N < 3) return apagaV('camina antes un rato: hay ' + N + ' puntos');
    if (/VERIFICAR/.test(document.title) || document.querySelector('#challenge-form, iframe[src*="challenges.cloudflare.com"]')) return apagaV('verificador en pantalla');
    if (V.z !== G.z) return apagaV('otra planta');
    if (FLEs.size || t - P.mano < 8000) { P.txt = 'llevas tú'; P.t0 = 0; return; }
    const e = document.querySelector('#health-bar .percentage'), h = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); if (!h || +h[1] <= 0) return apagaV('sin vida');
    if (+h[1] < +h[2] * 0.6) { P.txt = 'curando'; P.t0 = 0; return; }
    const B = battle(); if (!['Best Mage', 'Don Rascaditas'].every(n => B.some(w => nm(w).startsWith(n)))) { if (!P.falta) P.falta = t; P.txt = 'espero a los otros'; P.t0 = 0; if (t - P.falta > 60000) apagaV('faltan Don o Best Mage'); return; } P.falta = 0;
    const cerca = cercanos().filter(q => q.d <= 5); if (cerca.length) { if (!P.caza) P.caza = t; const sum = cerca.length * 1000 + B.filter(esObj).reduce((a, w) => a + pcOf(w), 0); if (sum !== P.sum) { P.sum = sum; P.caza = t; } if (t - P.caza < 10000) { P.txt = 'matando'; P.t0 = 0; return; } } else P.caza = 0;
    const dB = distA('Best Mage'), dD = distA('Don Rascaditas');
    if (dB === null || dB > 3 || dD === null || dD > 4) { if (!P.espera) P.espera = t; P.txt = 'espero a ' + (dB === null || dB > 3 ? 'Best Mage' + (dB === null ? '' : ' (' + dB + ')') : 'Don' + (dD === null ? '' : ' (' + dD + ')')); P.t0 = 0; P.clic = 0; if (P.anda && t - P.anda < 15000) { P.anda = 0; clicMapa(0, 0); }      // para en seco: clic en su propia casilla
      if (t - P.espera > 90000) apagaV('no llegan Best Mage o Don'); return; } P.espera = 0;
    const m = mapaCod(); if (!m) return; let o = null;
    for (let k = 0; k < 3 && !o; k++) { const q = V.p[P.i = Math.max(0, Math.min(N - 1, P.i))]; o = buscaV(m, q.q, q.x - (G.fx || 0), q.y - (G.fy || 0)); if (!o) sig(N); }
    if (!o) { P.txt = 'no reconozco el sitio'; if (++P.perdido >= 5) apagaV('no reconozco dónde estoy'); return; } P.perdido = 0;
    const q = V.p[P.i]; G.fx = q.x - o.dx; G.fy = q.y - o.dy;      // corrige la deriva
    const d = Math.hypot(o.dx, o.dy); P.txt = 'punto ' + (P.i + 1) + '/' + N;
    if (d <= 4) { P.atasco = 0; P.t0 = 0; sig(N); return; }
    if (!P.t0 || d < P.dm - 1.5) { P.t0 = t; P.dm = d; }
    else if (t - P.t0 > 8000) { P.t0 = 0; P.clic = 0; sig(N); if (++P.atasco >= 6) apagaV('atascada'); return; }
    if (t - P.clic > 3500 || P.ult !== P.i) { P.clic = t; P.ult = P.i; clicMapa(o.dx, o.dy); P.anda = t; S.n.vueltas = (S.n.vueltas || 0) + 1; }
  }
  function sig(N) { P.i += P.dir; if (P.i >= N) { P.i = N - 2; P.dir = -1; } else if (P.i < 0) { P.i = 1; P.dir = 1; } }
  const manoV = ev => { if (ev.isTrusted && ev.target !== vbt && (ev.type === 'mousedown' ? ev.target && ev.target.closest && ev.target.closest('#screen,#canvas-id,#minimap') : /^Arrow|^Numpad[1-9]$/.test(ev.code || ''))) P.mano = Date.now(); };
  const vbt = document.createElement('div');
  vbt.style.cssText = 'position:fixed;right:8px;bottom:72px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const pintaVu = () => { vbt.style.display = charName() === LIDER ? '' : 'none'; const n = puntosV().p.length; vbt.textContent = '🔁 VUELTAS ' + (vueltasOn() ? 'ON · ' + P.txt : 'OFF · ' + n + ' puntos' + (P.txt && !vueltasOn() && /^[^p]/.test(P.txt) ? ' · ' + P.txt : '')); vbt.style.background = vueltasOn() ? '#2e7d32' : '#555'; };
  vbt.onclick = () => { if (vueltasOn()) apagaV(''); else { const V = puntosV(); localStorage.setItem(KVON, '1'); Object.assign(P, { i: V.p.length - 1, dir: -1, mano: 0, clic: 0, t0: 0, perdido: 0, atasco: 0, caza: 0, falta: 0, espera: 0, txt: 'empiezo' }); S.L('VUELTAS ON'); } pintaVu(); };
  document.body.appendChild(vbt); document.addEventListener('mousedown', manoV, true); document.addEventListener('keydown', manoV, true);

  // ---- LOOT LIST del juego
  const LOOT_V = 3, LOOT_SI = ['ice rapier', 'violet gem', 'green gem', 'red gem', 'vampire shield', 'black pearl', 'guardian shield', 'small ruby', 'demon horn', 'life ring', 'spike sword'], LOOT_NO = ['dark armor', 'dark shield'];
  let lootVa = false, lootInt = 0; const KL = () => '__jmLoot_' + charName();
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function hasta(f, ms) { const t = Date.now(); for (;;) { const v = f(); if (v) return v; if (Date.now() - t > ms) return null; await espera(100); } }
  async function filaLoot(n) {
    const q = document.getElementById('lootlist-search'); q.value = n; q.dispatchEvent(new Event('input', { bubbles: true })); q.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'a' })); await espera(200);
    return hasta(() => [...document.querySelectorAll('.lootlist-row')].find(r => r.offsetParent && r.dataset.search === n), 1500);
  }
  async function ponLoot() {
    if (lootVa) return; lootVa = true; let mal = [], bien = 0, abierto = false;
    try {
      document.getElementById('openSettings').click(); abierto = true;
      const a = await hasta(() => document.getElementById('settings-open-automations'), 3000); a.click();
      const tab = await hasta(() => [...document.querySelectorAll('#automations-modal button.auto-tab')].find(b => /Loot List/.test(b.textContent)), 3000); tab.click();
      await hasta(() => document.getElementById('lootlist-search'), 3000); await espera(500);
      const todas = [...document.querySelectorAll('.lootlist-letter-btn')].find(b => b.textContent.trim() === 'All'); if (todas) todas.click(); await espera(300);
      const sel = document.getElementById('lootlist-filter-selected'); if (sel && sel.checked) sel.click();
      for (const [L, v] of [[LOOT_SI, true], [LOOT_NO, false]]) for (const n of L) { const r = await filaLoot(n), c = r && r.querySelector('.lootlist-cb'); if (c && c.checked !== v) { c.click(); await espera(120); } }
      for (const n of LOOT_SI) { const r = await filaLoot(n), c = r && r.querySelector('.lootlist-cb'); if (c && c.checked) bien++; else mal.push(n); }      // segunda pasada: comprobar
      for (const n of LOOT_NO) { const r = await filaLoot(n), c = r && r.querySelector('.lootlist-cb'); if (c && c.checked) mal.push('SIGUE ' + n); }
      const on = document.getElementById('lootlist-toggle-btn'); if (on && !on.classList.contains('on')) { on.click(); await espera(200); } if (on && !on.classList.contains('on')) mal.push('lista apagada');
      await filaLoot('').catch(() => {});
    } catch (e) { mal.push('error ' + String(e.message || e).slice(0, 40)); }
    if (abierto) for (let k = 0; k < 3; k++) { const x = [...document.querySelectorAll('.modal-x-btn')].find(b => b.offsetParent); if (!x) break; x.click(); await espera(250); }
    S.loot = 'loot ' + bien + '/' + LOOT_SI.length + (mal.length ? ' FALTA ' + mal.join(', ') : ' ok'); S.L(S.loot);
    if (!mal.length || ++lootInt >= 3) localStorage.setItem(KL(), LOOT_V + '|' + S.loot);
    if (charName() === LIDER) { guarda([Date.now(), 'LOOT', S.loot.replace(/[ ,]+/g, '_'), 'A']); vuelca(); }
    lootVa = false;
  }
  function tocaLoot(yo) {
    const g = localStorage.getItem(KL()) || ''; if (g.split('|')[0] === String(LOOT_V)) { S.loot = g.split('|')[1]; return; }
    if (lootVa || vueltasOn() || FLEs.size || Date.now() - teclaT < 5000 || battle().some(esObj) || vidaYo() <= 0 || !cd('loot', 8000)) { if (!S.loot) S.loot = 'loot pendiente'; return; }
    ponLoot();
  }
  let teclaT = Date.now(); const tecla = ev => { if (ev.isTrusted) teclaT = Date.now(); };
  document.addEventListener('keydown', tecla, true); document.addEventListener('mousedown', tecla, true);

  function noSummons(yo) {
    const tg = battle().find(w => /red/i.test(w.style.border || '')); if (!tg) return;
    const n = nm(tg), mal = yo !== LIDER && !esJugador(tg) && !esObj(tg);
    if (mal && cd('escT', 1200)) { const o = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); S.L('ESC: no ataco a ' + n); }
  }

  // ---- bloqueo del F1 de los bots en trío
  const conK = () => battle().some(w => /\b(Lady Flow|Don Rascaditas)\b/.test(w.textContent));
  function larvasBM() {
    if (conK()) { if (window.__LF && window.__LF.bm) { try { window.__LF.stop(); } catch (e) {} window.__LF = null; S.L('Lady/Don a la vista: paro las larvas de Best Mage'); } return; }
    if (window.__LF && window.__LF.bm && window.__LF.VER !== '1.3.0' && cd('bmNueva', 30000)) {
      fetch('https://raw.githubusercontent.com/JM-SRI/minibia-alertas/main/larvas_mago.js?t=' + Date.now()).then(r => r.text()).then(t => { const lf = window.__LF; if (!lf || !lf.bm || conK() || !/VER: "1\.3\.0"/.test(t) || !/BEST MAGE — LARVAS/.test(t)) return; try { lf.stop(); } catch (e) {} window.__LF = null; (0, eval)(t); if (window.__LF) window.__LF.bm = true; S.L('larvas 1.3.0 cargadas en marcha'); }).catch(e => S.L('larvas: ' + e.message)); return; }
    if (window.__LF || !cd('bmLarvas', 60000)) return;
    fetch('https://raw.githubusercontent.com/JM-SRI/minibia-alertas/main/larvas_mago.js?t=' + Date.now()).then(r => r.text()).then(t => { if (window.__LF || conK() || !/BEST MAGE — LARVAS/.test(t)) return; (0, eval)(t); if (window.__LF) window.__LF.bm = true; S.L('larvas a espada cargadas'); }).catch(e => S.L('larvas: ' + e.message));
  }
  // ---- BEST MAGE SOLO: ataca lo que haya en Battle (no anda; solo clic en la fila)
  const KAT = '__jmAtacaBM', atacaOn = () => localStorage.getItem(KAT) !== '0';
  const ab = document.createElement('div');
  ab.style.cssText = 'position:fixed;left:134px;bottom:28px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:5px 10px;border-radius:6px;cursor:pointer;user-select:none;color:#fff;display:none';
  const pintaA = () => { ab.style.display = charName() === 'Best Mage' ? '' : 'none'; ab.textContent = '⚔ ATACA ' + (atacaOn() ? 'ON' : 'OFF') + (S.n.atkBM ? ' · ' + S.n.atkBM : '') + (S.sinBattle ? ' · ABRE BATTLE' : ''); ab.style.background = atacaOn() ? (S.sinBattle ? '#b36b00' : '#a01818') : '#555'; };
  ab.onclick = () => { localStorage.setItem(KAT, atacaOn() ? '0' : '1'); S.L('ataque Best Mage ' + (atacaOn() ? 'ON' : 'OFF')); pintaA(); };
  document.body.appendChild(ab);
  let abre = 0;
  function abreBattle() {   // true = Battle a la vista
    const b = document.getElementById('battle-window'); if (b && b.offsetParent) { abre = 0; S.sinBattle = false; return true; }
    S.sinBattle = true; if (abre >= 3 || !cd('abreB', 5000)) return false;
    const bt = [...document.querySelectorAll('button,[role=button],div,span,a')].find(e => !e.children.length && e.offsetParent && e.textContent.trim() === 'Battle'); if (!bt) return false;
    abre++; (bt.closest('button') || bt).click(); S.L('abro la ventana de Battle'); return false;
  }
  function atacaBM() {
    if (!atacaOn() || conK() || vidaYo() <= 0) return; if (!abreBattle()) return;
    const lf = window.__LF; if (lf && !lf.paused && window.__LOC && window.__LOC.pos) return;      // la caza en marcha ya ataca ella
    const rs = battle(), tg = rs.find(w => /red/i.test(w.style.border || '')); if (tg && tg !== S.botTg) return;      // lo que marcas tú no se cambia
    const ms = rs.filter(w => esObj(w) && pcOf(w) > 0); if (!ms.length) return;
    pegados(); cuentaGolpe(ms, tg, 2500); const d = elige(ms, tg); if (!d || !cd('atkBM', 1000)) return;
    S.botTg = d; const r = d.getBoundingClientRect(); clickAt(d, r.x + r.width / 2, r.y + r.height / 2); S.n.atkBM = (S.n.atkBM || 0) + 1; S.L('Best Mage ataca → ' + nm(d));
  }
  const trio = () => charName() === 'Best Mage' || battle().some(w => /\bBest Mage\b/.test(w.textContent));
  const tapaF1 = ev => { if (ev.isTrusted || charName() === 'Best Mage') return; if ((ev.key === 'F1' || ev.code === 'F1' || ev.keyCode === 112) && trio()) { ev.stopImmediatePropagation(); ev.preventDefault(); if (cd('logF1', 5000)) S.L('F1 de un bot bloqueado (trío)'); } };
  window.addEventListener('keydown', tapaF1, true); window.addEventListener('keyup', tapaF1, true);
  const tapaClic = ev => {
    if (ev.isTrusted) return; const w = ev.target && ev.target.closest && ev.target.closest('#battle-window .battle-window-target-wrapper'); if (!w) return;
    if (!esObj(w) && trio()) { ev.stopImmediatePropagation(); ev.preventDefault(); if (cd('logClic', 5000)) S.L('clic de un bot a «' + nm(w) + '» bloqueado (solo dragons)'); }
  };
  for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'contextmenu']) window.addEventListener(t, tapaClic, true);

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
  function tick() {
    if (ocupado) return; ocupado = true;
    try { const yo = charName(); if (SEGUIDORES[yo]) YO = yo; if (yo === LIDER || SEGUIDORES[yo]) noSummons(yo); if (yo === LIDER && trio()) { pegaLady(); recula(); } if (yo === LIDER && cd('ver', 300000)) { guarda([Date.now(), 'VER', VER + '_' + ((window.__jmCura || {}).VER || 'sincura'), 'A']); vuelca(); } if (cd('material', 5000)) material(); if ((yo === LIDER || SEGUIDORES[yo]) && cd('tocaLoot', 1000)) tocaLoot(yo); if (yo === LIDER && window.__LF && cd('libera', 3000) && trio()) libera(); if (yo === 'Best Mage' && cd('bmL', 3000)) larvasBM(); if (yo === 'Best Mage') atacaBM(); if (S.on && SEGUIDORES[yo] && trio() && (yo !== 'Best Mage' || conK())) { if (yo === 'Don Rascaditas' && window.__DR && cd('liberaDon', 3000) && trio()) liberaDon(); if (cd('stand', 3000)) quietoParado(); seguir(); } if (yo === 'Best Mage' && hmmOn() && conK()) hmmDragons(); if (cd('pintaH', 1000)) { pintaH(); pintaV(); pintaA(); } if (yo === LIDER) { if (!recOn() && trio() && cd('autoRec', 5000)) rb.onclick(); if (recOn() && cd('grabar', vueltasOn() ? 500 : 1000)) { grabar(); if (trio()) vueltas(); } if (cd('pintaVu', 1000)) pintaVu(); if (recOn() && cd('vista', 2000)) vista(); if (recOn() && cd('dragones', 1000)) { const nd = battle().filter(w => /dragon/i.test(nm(w)) && pcOf(w) > 0).length; if (nd !== G.nd) { guarda([Date.now(), 'DRAGONES', nd + '@' + G.x + '_' + G.y, 'A']); G.nd = nd; } } if (cd('vuelca', 3000)) vuelca(); if (cd('pintaR', 1000)) pintaR(); } if (cd('pinta', 1000)) pinta(); }
    catch (e) { S.err = String(e); } finally { ocupado = false; }
  }
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),200)'], { type: 'text/javascript' })));
  w.onmessage = () => { tick(); if (avisoLibre() && cd('aviso', 500)) { try { aviso.scan(); } catch (e) { S.err = String(e); } } };   // v3.24.1: aviso F6
  S.stop = () => { try { ab.remove(); vbt.remove(); document.removeEventListener('keydown', tecla, true); document.removeEventListener('mousedown', tecla, true); document.removeEventListener('mousedown', manoV, true); document.removeEventListener('keydown', manoV, true); pb.remove(); window.removeEventListener('keydown', onKs, true); window.removeEventListener('keyup', onKs, true); } catch (e) {} for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'contextmenu']) window.removeEventListener(t, tapaClic, true); window.removeEventListener('keydown', tapaF1, true); window.removeEventListener('keyup', tapaF1, true); w.terminate(); bt.remove(); hb2.remove(); rb.remove(); vb.remove(); document.removeEventListener('mousedown', onDown, true); document.removeEventListener('keydown', onKey, true); vuelca(); };
  { const st0 = S.stop; S.stop = () => { S.parada = true; return st0 && st0(); }; }
  { const st1 = S.stop; S.stop = () => { window.removeEventListener('jm-alerta', avisoLog); return st1 && st1(); }; }   // v3.24.1
  S.L('v' + VER + ' activa'); console.log('[Minibia Seguir JM] v' + VER + ' activa (solo Don)');
})();

// AUTO-ACTUALIZADOR (v2, 20-12-2026): cada 60 s lee los ficheros publicados en raw.githubusercontent (sin cupo por hora; tarda ≤ 5 min en
//   refrescarse). Solo mete un fichero si su versión es MAYOR que la cargada, para no volver atrás con una copia vieja.
(() => {
  if (window.__jmAutoIv) clearInterval(window.__jmAutoIv);
  const MOD = [['seguir.js', '__jmSeguir'], ['curacion.js', '__jmCura']];
  const mayor = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
  let aviso = 'mirando';
  const chapa = () => { let b = document.getElementById('__jmAutoChapa'); if (!b) { b = document.createElement('div'); b.id = '__jmAutoChapa'; b.style.cssText = 'position:fixed;right:4px;bottom:2px;z-index:2147483646;font:10px monospace;color:#7f7;background:#000a;padding:1px 4px;pointer-events:none'; document.body.appendChild(b); } const sn = (window.__jmSeguir || {}).n || {}, cn = (window.__jmCura || {}).n || {}; const mat = window.__jmMaterial || []; b.style.color = mat.length ? '#f55' : '#7f7'; b.textContent = (mat.length ? '⚠ POCO: ' + mat.join(', ') + ' · ' : '') + ((window.__jmSeguir || {}).loot ? window.__jmSeguir.loot + ' · ' : '') + 'seguir ' + ((window.__jmSeguir || {}).VER || '?') + ' · cura ' + ((window.__jmCura || {}).VER || '-') + ' · ' + aviso + ' · hmm ' + (sn.hmmd || sn.hmm || cn.hmm || 0) + ' · runas ' + (cn.runas || 0) + ' · golpes ' + (sn.golpes || 0) + ' · sio ' + (cn.sio || 0) + ' · mass ' + (cn.masa || 0) + ' · exura ' + (cn.exura || 0) + ' · ' + ((window.__jmCura || {}).ult || ''); };
  async function mira() {
    try {
      for (const [f, g] of MOD) {
        if (!window[g]) continue;
        const r = await fetch('https://raw.githubusercontent.com/JM-SRI/minibia-alertas/main/' + f, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status);
        const t = await r.text(), v = (t.match(/const VER = '([\d.]+)'/) || [])[1];
        if (v && /\}\)\(\);?\s*$/.test(t) && window[g] && mayor(v, window[g].VER)) (0, eval)(t + '\n//# sourceURL=auto-' + f);
      }
      aviso = 'mirado ' + new Date().toLocaleTimeString().slice(0, 8);
    } catch (e) { aviso = 'SIN ACTUALIZAR: ' + String(e.message || e).slice(0, 40); }
  }
  window.__jmAutoIv = setInterval(() => { try { chapa(); } catch (e) {} if (Date.now() - (window.__jmAutoT || 0) >= 60000) { window.__jmAutoT = Date.now(); mira(); } }, 3000);
})();
/*UNIVERSAL-INI*/ // 26-12-2026 (CEO: «acabo de crear Zazza también, que haga ratas»): los personajes sin bot propio llevan miss_rats.js; Best Mage sigue igual
;(() => { const TXT = "// ==UserScript==\n// @name         MISS \u2014 RATS (cueva de Rook) hasta nivel 8\n// @version      1.4.0\n// @description  25-12-2026, CEO: \u00abque d\u00e9 vueltas por toda la cueva donde est\u00e1, rats, hasta level 8\u00bb. Se ubica sola en el mapa, recorre lo alcanzable a 60 casillas, ataca con F1 y PARA en nivel 8. Motor de andar de larvas_donrascaditas 2.5.4.\n// v1.1.0 (CEO: \u00abse ha quedado parado, que se busque la forma\u00bb): no espera a bichos detr\u00e1s de un muro (mira si hay camino); suelta en 2,5 s al que no alcanza; 8 s sin moverse ni hacer da\u00f1o \u2192 desatasco; quita el t\u00edtulo viejo de Don.\n// v1.1.1 (CEO 25-12: \u00abmisi\u00f3n cumplida no, que siga dando vueltas\u00bb): sin tope de nivel.\n// v1.2.0 (CEO: \u00abFlow no est\u00e1 atacando\u00bb): con la ventana Battle cerrada tambi\u00e9n ataca (F1 si hay un bicho alcanzable en pantalla) y el bot\u00f3n dice por qu\u00e9 no se abre.\n// v1.4.0 (26-12-2026, CEO: \u00abprep\u00e1rame para Baby la ruta de larvas que ya ten\u00edamos con el resto\u00bb): con CUALQUIER personaje, cuevas de larvas de Ankrahmun (planta 8). El mapa de las cuevas va dentro (no hace falta tenerlas exploradas), ruta de Lady Flow, margen con los agujeros y life fluid en F2. Fuera de esas cuevas (rats de Rook) no cambia nada. Un solo fichero para todos; un personaje nuevo arranca en OFF.\n// ==/UserScript==\n(() => {\nconst YO = ((document.querySelector('.character-select-row.selected .character-select-name') || {}).textContent || '').trim(), META = Infinity, RADIO = 60, TECLA_ATK = 'F1', KEY = '__missOn';\nconst MON = /\\b(rat|bug|spider|snake|wolf|bear|troll|orc|skeleton|rotworm|wasp|bat|worm|larva)\\b/i;\nconst FLOOR = new Set([0x996633, 0x999999]), HUECO = new Set([0xffff00]);\nconst KC = { F1: 112, F2: 113, F3: 114, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };\nconst BABY = true, CURA = 0.55;\nconst CUEVAS = { x: 33036, y: 32590, w: 240, h: 215, p: [0x0, 0x666666, 0x993300, 0x996633, 0x999999, 0xff3300, 0xff6600, 0xffcc99, 0xffff00], r: 'h2c17a88c2dc2acdca2c3d5c6a4cdc4a4cdc6a15fe4fa65h2c10a2c5a89cd2c3dc2acd3c3dca9cdc4a3c2dc5a16fe4fa65c11a2c5a85c3a2c2d6cacdc3acdc3a3c5d4ca2c2d6ca16fe4fa65c11ac6a85cdca3cd3c2dc3dca3cd3c2a2cd5c2dc4d2c4dca16f6a65c10ac6a84c3dca3c3dc2dc2d2c2a2c3d2c4dc6d3c2dc2a2cdc3a85c10ac5a79c4a2cd3c2a4cd9c2a2c2d7ca4c3d4ca3cd3ca85c10ac4a80cd2c2ac3d2c2a3c4d2c3d2cac2d2c3dc3a6cdc4a3cd3ca85c14a81cd3ca3c2d2c8dc2ac2dc3d2c2acdca8cdca6c5a85c14a81c2d2ca4c2dc2d7ca3cd4idca2cdc4a5c3a2c5a89c14a9b8a65c2dc3a3cd4c2d2c3a3c4d2c2a2cd4ca9c2d3ca89c16a7befe2feba66cd3ca3c8dca8cdc2a3c3d2ca8c2d3c2a89c16a5b3e6b3a64c3dc4a5c3dc2a6c2dc3a4cd2c2a2c6d2c3a90c9a2c5a5be10ba66cd4c2a2c3d4c2a5cd4c3a2c2d2c4d6c2a55c2a35c9a2c3a6b2e10b2a65c3d3c2acd3c2d2c4ac2dc2d3ca3cd3c2d2c6a54c7a33c8a11be12ba60c4a3c2d3c3dc5d4c3d2c4dca3c3d5c2a57c2d5ca51b2e12b2a59cd2c3ac2d7ca3c2d8ca2cdc4a2c5d2c2a40c3a13cd4c3a51be5fe2fe5ba59c2d3c3d2c2d4ca4c3d2id3ca2cd4c2a5cd3c3a30c9dca4c4a5cdc4a53be6f2e6ba60cd7c6dc2a5cd5c2a2c3d3c2a4c3d3ca29c2d6c2dc4acd2c2a4cdc2a55be6f2e6ba60c2d3c4a4cd2c3a3c2d4c2a4c3d2c2a5c2d2c2a26c3d2c4d7c4d2ca4cd2ca55b2e4fe2fe4b2a61c3dca7c2d3c2a3cdc2d2c3a4c2d2ca6c2d2ca18c4a4cd3c2a2cd3c2d3cac2dca4c2dca56be12ba64c3a8c3d2ca2c2dc3d3ca5c2dc5a3cd2ca18cd2c2ac3d2c2ac3dc8ac2dca5cdc3a54b2e10b2a77c2dc4d2cac3dca4c3d5ca3cd2ca18c2d2cacd3c2a2cd3ca8cd2ca5cd3ca55be10ba69c8a2cd7ca3cdc4acd3c3dca3cd2ca19c2dcacdc3a3cdc3a7c2dc2a5c2d2ca3c5a47b3e6b3a67c3d6c2ac3dc5a2c2d4cacd2c2acdc2a2cdc2a10c4a6cdc3dcac5dc2a8cd2ca7c2dca3cd3ca49be6ba3b18a48cd3c4d2c5dca5c2d2c2dcacdc2a2cd2ca2c3a11cd2ca4c3d5c3d6c2a6c2dc2a8cdcac3dc3a49b2e3b3a3be16ba48cd2c2a2cd8ca5cd3c2dcacdca3c2dca16c2dc4acd3c3dc2d3c3d2c4a2c2d2c3a7cdcacd3ca52be3ba5be16ba48cdc2a3c6dc3a4c2dc4dcacdca3c2dc3a15cd4c3dc3acd5c2acd5ca2cd5c3a5cdc3dc3a52be3ba5be2f4e3f4e3ba48cdca9cdca6cd2ca2cdcac3a2c2d4ca15c4d5ca3c7a2c5dc4d2c2d3ca5cd5ca54be3ba5be2fgf7gfe3ba48c3a4c4acdca6cdc2a2cdca5c2d2c2dc2a17c3d3c2a15cd6c5dc2a4c2d2c3a30b15a9be3ba5be2f3a5f3e3ba54c2d2c3dca6c7dc2a2c3d2c3d2ca19c3d2ca14c2dc6a3cd2ca5c2dc6a27e4befebe5b11e3b7e2f2a7f2e3ba48c4a2cd7c3a7cd5ca2cd3c2ac4a21c2dca12c3d2c2a7c2dc2a5cd6ca27e4be3be29fa2f3a2fe4ba48cd2c4d2c4d3c3a5c5dca2c2dc2a24c5dca11c2d5ca8cd2c2a4cd2c3dc2a26e38fa2fgfa2fe4ba48c2d2c2d2c2a2c3d3c3a7cdca3cdca18c8d5c4a7c2d2c3dc3a6cd3ca4cd2cacd2c2a25e38fa2f3a2fie3ba49c2d4c2a5c2d4ca7c3a3c3a18cd4c2d2c3d4ca3c5d2c2acd3c4a3cdc3a4cdc2ac2d2ca25e14b21e2f2a7f2e3ba50c6a7c3dc2a34c4d5cac4dca3cd5c2a2c3d4c2a2cdca6cdc2a2c2dc4a22e14ba19be2f3a5f3e3ba65c3a38c2d3c2a4cdc3acdc5a4c2dc2d2ca2cdca6cd2ca3cd4c3a20b5e3b7a19be2fgf7gfe3ba107c3dc2a4cd3c3dc2a7cd2c3dc2ac3a6cd2ca3c4d3ca20fe12iba19be2f4e3f4e3ba109cd2ca4c3d6ca7cdc2acd2ca6c5dc2a6c5a20e14ba19be16ba109c2dc2a5cdc4dca7cdca2cdc2a6cdc2d2ca32e14ba19be16ba110cd2c7dca2cdc4a2c3dca2cdca4c4d5ca32e14ba19be16ba102c3a5c2d9ca2cd4c4d3ca2cdca4cd4c2d2c2a31e4be3be5ba19b18a102cdca6c4d3c4a2c4d7c2a2cdc3a2cdc5d3c3a29e4be3be5ba137c3dc2a8c2d2ca4c5dc7a3cd3c4dca3c3d3c3a27fe3be3be5ba137cd4c5a5cdc2a3c2d2c2dc3a7c3d6ca5cd5ca27b5e3b7a137c4d5c4a2cdca4cd8ca9c4dc3a5c4d2ca31be3ba146cdc3d4c4dc3a2cdid6c2a11cdca10c2dca29b3e3b4a142c2dcac4d8c2acd9ca10c2dc4a8cdc2a28be8ba139c4d2ca4c4dc3d2cac2d4c2d2ca9c2d5c5a4cd2c2a27be8ba139cd4c2a6c2dcac2dca2c8dc5a4c2d2c3d5ca4cd3c2a26bfe6fba82f5a52cdc4a2c6d2ca2c3a9cd5ca2c3d2c2acdc3dc3a2cd4c2a25be8ba82fe2ifa52c3a4c2d7ca14cic3dc4d3c2ac2dcacd3c2ac4d2c2a24b3e3b4a82fie2fa58c2d2c7a10c5dcacd6c3a2cd2c3d4ca4c2d2ca26be3ba85fe3fa58cd2c2a9c4a2c2d5cac8a4cd9c2a4c2dca22b5e3b6a80f5a58cdc2a9c2d2c4d2c3dca13c3d2c4d2c2a4c3a22e4fe4fe3ba143cdc3a8cd8c2acdc2a14c4a2c2d2c2a28e13ba143cd3c4a5c2d2c6a2cd2ca5c7a9c2d2c7a22e13ba143c3d4c8dc2a7c2dc2a3c2d5c3a8c2dc2d4ca22e6ae6ba139c3a3cdc2d6c2d2ca9cd2c2ac2d2c3d3c2a8cd4c2dca22e5a3e5ba137c3dc2ac2dc4d4c2dc2a9cd3cacd2c2ac3d2c4a5c3dc3dca22e4a5e4ba137cd4c3d2ca2c4d4c8a3c3dc3dc2a4cd5c2a6cdc5a22e4a5e4ba137c4d5c2a5c4d3c2d3ca5cd5c4a2c5d2c2a5cd2ca25e5a5e3ba112c3a25c3dc3a9c3d4c3a2c4dc3d4ca6c2d2c2a4c2dca25e6a4e3ba110c3dca26c2dca11c3d2c3a4cd4cacdc2dc5a3c2d2ca5c3a25e6a3e4ba102c4a4cd3ca24c3d2ca11cd3c2a6cdc4ac4d5ca4c2dca33e7a2e4ba102cd2c3a2cdc3a24cd3c2a10c2d3ca6c2dca7cdc3dca5c3a33e13ba102c2d3c4dca26c5a11cd2c3a6cd2c2a6cdcacdc6a36e13ba98c8d3c2dca2c4a36c2dc2a5c3d3ca6cdc3d6c2a35b14a98cd3c6d4cac2d2ca37cd2ca5cd5c2a5cd2c3dc3d2c3a145c3d3ca2cdc6d2c2a37c2dc3a2c2dc3d2ca5c2dc3dcac2d3c3a139c4a2c3dca2cdc2a2cd2c2a39cd3ca2cd2cac2dc3a4cd5ca2c2d4ca139cd2c3a2cdca2cd2c2acdc2a39c2dc3a2cd2ca2cd3ca4c3dc3a3c4dca139c2d3c4dca2c2d2c3dc2a39cd2ca4c2dca2c3dc3a3c2dc3a6c3a140c3d6c2a2c2dc2d3ca39c2dca4c2dca4cd3ca3cd4ca151c4d4ca3cdc2dc3ac6a33cdca4cd2ca4c3dca3cdc2dc2a153c4dca3cd4ca2c2d4ca33c3a3c2dc2a6c3a3cdc2d2c2a135c6a4c8a2cdc5dc4ac2d3c3a39cd2ca12c2dc3d2c2a134cd4ca2c3d6ca2cd4c2dca3c2d3c2a41c4a11c2d2cac2d2c2a133c4dc4d3c4dca2c4d4ca2c2d2c3a7c3a44c4d2c2a2c2d2c2a135cd6c3a2cdc4a2cdc4a2cd2c2a6c4dca7c4a33cd4c2a4c2d2ca135c4dc3a4cd4c4dca5cdc2a6c2d4c2a5c2d2ca33c2d2c2a6c4a138cdca6c4d3c2dca5cdc4a2c3d6c2a2c3d2c2a34c4a149c3a9c3d4ca3c3d4c4d4c3d2c4d3c2a184c4a14cdc4a3cd3c2d8c2ac2d3c2dc3a185cd2c3a9c4dc4a2c2dc7d4c2a3c3d4ca187c2d3ca9cd7ca2cd2ca5c2dc3a6c2d3ca188c3dc6a2c3dc5dca2cd2ca6cdca9c2dc2a190cd6ca2cd3ca3cdc2acdc2a5c2dca10cdc2a190c3dc2dca2cdc3a3cd2c3dc2a5cd2ca10cd2ca189c4dc2dc2acdca5c2d6c2a3c2dc2a10c2dca179c5a5cd4c2d2c3dc3a4cdc4d2c2a2cd2ca4c3a3c3dca179cd3c3a3c8d7ca3c2dc5d2ca2c4a3c2dca3cd3ca179c2d4c2a9c3dc3dc2a2cd4cac2dca9cd2ca3cd2c2a180c4d2c2a10cdcacd2c4dc2dc4dca9cdc2a3cd2c2a183cd3c2ac9dcac2d6c2d6c2a4c5dc3a2cd3ca183c3d2cacd9ca2cd3c7d2id2ca2c3d7ca2c2d2c3a183cd2c3dc3d3c3a2c2dc2a4c2d5c2acd3c5dc2a2c2d3ca181c3d6cac3dc7ica5cd7cacdc3a3cd2c2a2c3dca180c2d3c4dca3cd9c5acdc4d2c3dc3a3c2d2ca4c3a178c3d2c3a2cdca3c3dc5d5c3dca2c2d7c2a3c4a185cd3c2a3c2dca5cdc3acdc3d5ca3c2dc4d2c2a191cdc3a4cd2ca5cd3c3dcac4dc2a2c3dca2c2d2c6a186c3a6cdc2a5c3dc2d2cac4dcac3d3ca3c2d6ca195cdc4a3c3d4c4d4c3d3c3a4c6dc3a193cd4ca3cd3c2dc3d2c2d5c3a11cd3ca193c4dc3acdc4d5c5dc3a6c6ac5a186c6a4cd3cacdc2ac2d3c2a3cdca6c3d4ca192cd4c3a2c5acd2ca2cd2c2a2c3dc3a3c2d4c3a192c3d4ca8c2dc4dc2a3cd5c2ac2d2c4a196cdc2dc2a8cd3c2dca2c3dc3d2c3d2c2a199c4d2ca8c3d4c4d3cac2d5c2a203c2dc6a4c2dc2d6c3a2c4d2c2a58f7a139cd6c6d2c9a7c2d2ca58fe2ia2fa139c5d10ca16c2dc4a55fe2ia2fa143cd4c3d3ca6c6a5cd4c4a52fe5fa142c2d2c3ac2dc2ac6d4c2a4c3d5ca52fe5fa142cd3ca4cdc4d10c2a5c3dc3a52fe5fa141c2dc3a4cd6c2d3c3d2c2a6cdc4a51f7a137c5d2ca6c5dc4d2cac2d2c2a5cd4c2a194cd6ca9c2dca2c2dca2cd3c2ac7d2c2a78c5a110c5dc2a8c2d2ca3cdca2c3d2c3dc2a2c2d2ca78cd3c2a113cdca9cd2c2a3cdc2a3c2d6ca3c4a78c3d2ca113cdc2a5c4d2ca4cd2ca4c3d3c2a87c2dca113cd2ca3c3d5c2a3c2dc2a5c2dc2a89cdc3a111c4a3cd4c2d2ca4cd2ca6c3a90cdc3a117c2d3c4dca4c4a99cdc3a3c3a110c2d2c3a2cdc2a91c3a9c4dca5cdcac2a107cd2c2a4cd2ca86c6dca9cd4ca5cdc3da107c4a5c2dca86cd6ca2c6ac4dc3a3cd2c2da21c3a93cdca86c6dca2cd4ca4cd3ca3cdc4a20c2dca93cdca91cdc2ac4dc3a2c3dca2c2dca2ca20cd2ca93c3a88c4d2c2a3cd3ca4cdc4d2ca2ca18c3d2c2a17c4a162cd6ca3c3dc2a3cd2c2d3ca2ca18cd5ca17cd2c2a161cdc4dca5cd2c3ac2d4c3a13c3a5c5dca2c3a12c2d2c2a160c3a2cdc4a2c2d3ca2c4dca15cdca9cdc4dca6c3a4c2d2c2a6c3a155cd4ca3c3dca5cdca13c3dc6a4cd2c2d2ca6cdc3a3c2d2ca5c2dca151c3ac3dc2a5cdca5cdca13cd4c2d2ca4c2d4c2a4c3d3ca4c2dca4c2d2ca149c3dc3acdcac3a2cdca3c3dc4a10c4d5c3a3c2d3ca5cd3c3a5cdc2a3cd3ca149cd5c3dc3dc2acdca2c2d6c3a11c4d4ca4c3dc2a3c2dc3a7cd2ca2c2dc3a149c5d10c3dcac2d2c4d4a14c4dc2a4c2d2ca3cd2c3a7cd2c4d2ca155c6dc3d2c2dcacd3ca2c5a17cd2ca4cd2c2a2c2d4c2a6c2d7c2a153c3a3c3ac2d4c3dc6a21c2dca4cdc2a2c2d2c2d2c2a6cd2c3d3c2a152cdca8c4d5ca2cdc2a14c6acdc2ac3dca3cd2c4d2ca4c3dc2acd4ca146c7dc4a8c2dc4a2cd2ca14cd4c3d2cacd3c3acdc2a2c2dc2a3cd3ca2c4dca146cd10ca9cdca3c3dc2a14c4d6cac3d3c3dca4cd2ca3cd2c2a5c3a146cdc2dc5dc3a6c2dc5d3ca18cdc3dc2a3c3d5ca4cdc2a3cd2ca13c4a138c4dca3cd3ca6cd8c3a18c3acdca6c2d2c3a4cdca3c2d2ca12c2d2ca131c3a5c3dca3c3dca4c3dc6dca24cdca7c2dca6c3ac3d3c2a10c2d2c2a131cdc4a2cd3ca2c4dc3ac2d3ca4cdc3a22cdc3a6cdc3a6c3d6ca10cd2c2a132cd4c4dc3a2cd6c3d3c2a4cd3ca14c3a5cd3ca6cd3c3a4cd3c4dc3a3c3a2cd2ca133c3d7ca3c2d2c3dc2d4c4a2c5a13c2dca5c3dc4a3c2d4ca3c2dc3a2cd3ca2c2dc4dc2a135c2dc6a2c2d2c2acd4c2d4ca19c2d2ca7cd4ca4c4dc5d2ca4c3dcac2d7ca137c3a6c2d2c2a2c4dc5dc4a16cd3c9dc2dc2a6cd7c2a6cdc3d6c3a146cd2c2a6cica3cd4c4a13c3d2c2d3c2d2c2d2c2a5cd2c3d2c2a5c2d6c3dca148c4a5c3dc3ac4d4ca15c2d9c4d2c2a3c2dc2ac2d2ca3c3d2c6acdca141c3a12c2d5ca4c4dc2a15c8dc2a2cd3c2ac2d2ca3cd2ca2c2d3c2a6cdc2a140cdca7c6d2c3dca7cd2ca22cdc2a2c3d2c3d2c2a3c2dc2acd2c3a7cd2c4a137cdca6c2d7cacdc2a6c2dca15c5a2cd2ca4c2dc2d2c2a5cd2c3dc2a9cd5ca135c3dc2a4c2d2c2d2idcacd2c7ac3a15cd3ca2c4a5cd5ca6c2d2c2dca10c7a135cd4c6d2c3d4cac2d7ca19c3dca10c2dc3dc3a5c2d4ca152c3d4c2d3c2ac2d3ca2cdc5dc2a20cdc6ac5d2cacd3ca6c3d2ca8c3a143c4d4c3ac3d2c2a2cdc2a2cd2ca20cd6c3d5c2ac3dc3a4c3d2c3a6cdca145c2dc4a3cd4c3acd2ca2c2dc3a12c7d2c2d6c3dc2a3cd3cac4d6c5ac2dc2a140c5d2ca6cdc2d3cac2dca3cd3ca12cd2c2d3c4d2c4acd2c3ac2d2c3d4c4d5cacd3ca3c5a132cd6ca2c5dc4dca2cdca3c3dca3c2a7c2d5c2a2c2dca4c2d3ca2c2d7c2a2c4d2c3dc3a3cd3ca132c8ac2d5ca2cdca2cdc2a4cdca2c2da8c3d2c2a4cdca5c3dc3ac3d2id2c2a5c2d5ca5cdc3a140c2d2c3dca2cdca2cd2ca4cdca2cd2a10cdc2a5cdca7cd3c5d6ca6cd3c3a4c2dca139c4d2c2ac3a2c3a2c2dc2a3c3a2cdca7c4dca6cdc11d4c2d6c3a4c2d2ca5c2d2ca139cd4c2a13cd2c2a6c2dca6c2d4ca6cd2c2d4c2ac4d5c3d3c2a4c2dca4c2d2c2a135c3ac2dc3a4c3a5c3d3c2a4c2d2ca6cd2c2dc3a4c2d4c2d2ca4c2dc4ac3d2c3a3c3a3c2d2c2a135c2dc2ac3a6cdca3c3d6c3ac2d4a6c5d3ca5c3dc3d2ca5cica6cd4ca6c4d2c2a136cd3c2a9cdc5d3c4d3c3d3c2a10c3dc3a5c5dc2a5cdc2a5c3d2c2a5cd4c2a137c3d2c2a5c4d8c2a2c3d5c3a13cd3ca8cd2ca4c3d2c5a3c2d2c2a3c2d4c2a139c2d2c7d4c8a5c2d3c2a10c6dc3a3c6d2c2a2c2d8ca4cd3c5d2c2d2c3a138cd10c4a13c2d2ca11cd6ca4c2d8c4d4c3d2ca4cd5c2d2c4d3c2a137c6dc5a17cd2ca10c2dc6a2c3d2c6d6c4ac2dca4c3d7ca2c3d2c2a141cdca8c4a7c3d2c2a9cd2ca6c2d3c2a4c4d3ca5cdca6cd3c3dc2a3c2d2ca141cdc2a7cd2c3a4c2d5c2a8cdc2a6cd2c3a7c2d2c2a3c3dc3a4cdc3acd2ca4c2dca141cd2ca7c2d3c2a3cd2c2d3c2a7c3a7c4a9cd2c2a4cd5ca4c3a3cd2ca5cdc2a140c2dc2a7c3d2ca3cdc5d2c2a28c2dc2a5cdc3dc6a5cdc2a5cd2ca141cd2c2a8c2dca2c2dca3c2d2ca28cd2ca6cdcacd6ca5cdca6c4a141c2d2ca4c6dc4d2ca4c2dca16c3a8c2d2ca5c2dc8dc2a4c3a151c2d2ca4cd11c2a5cd2a16cdca8cd2c2a5cd3ca5cd2ca157c2d3ca2c3dc5dc5a5c2dca16cdcac6acd2c3a4c3dca5c2dc2a156cd3c2a2cd3ca3cdca8c2d2ca15c2dc3d4cacd4c3a4cdc4a3cd2c2a155cdc3a3c5ac3dca4c5d2c2a15cd6c2dcacdc2d3ca4cd4ca3cd3ca155c3a11cd3ca2c3d5c2a15c2dc7dc3dc4dca4cdc2dca3c3dc2a168cdc3a2cd3c2dc2a15c2d2ca5cd2c2dca2cdc3a2cdc2dc3a3cd2ca168cdca4cdc4dca16cd3ca5c2d4ca2cd3c2acd6c3ac2dca168c3a4cdca2c3a16cd2c2a6c3dc2a2c3d2cac3dc2d3ca2cdca175cdca21cdc2a9cdca5c2dca3cdc4dca2cdca175cdca21cdc3a8cdc2a5cdc3acdc2acdca2cdc3a173c3a21cd3ca8cd2c2a4cd3cacd2cacdca2cd3ca197c2d2c6a3c2d2ca4c2dc2ac2dcacdc2ac3dca198c2d6c2a3c2dc4a2cdc5dcacd2c2a2c3a199c5d3c2a3cd4ca2cd7cac2d2ca208c2d3c5dc2dca2c4dc2dc2ac2dca209c2d3c2d3c2dc3a2c2dc2d2c2ac3a210c3d4c4d3ca2cd2c3d2ca216c2dc3ac2d2c2a2cdc2ac4a215c3dca3cd2c2a3c3a220c2d3ca3c2dca226c2d2c3a4c3a225c2d2c2a233c2d2c2a234cd2c2a235c4a2138' };   // planta 8, sacado del minimapa del propio juego\nconst enCuevas = p => !!p && p.z === 8 && p.x >= CUEVAS.x && p.x < CUEVAS.x + CUEVAS.w && p.y >= CUEVAS.y && p.y < CUEVAS.y + CUEVAS.h;\nconst HOLES = [];   // [x,y,margen] los de la cueva de Lady Flow con sus margenes; el resto, 1 casilla\nif (window.__MISS && window.__MISS.stop) { try { window.__MISS.stop(); } catch (e) {} }\n\nconst $ = s => document.querySelector(s);\nconst quien = () => (($('.character-select-row.selected .character-select-name') || {}).textContent || '').trim();\nconst bar = id => { const e = $('#' + id + ' .percentage'), m = e && e.textContent.match(/(\\d+)\\s*\\/\\s*(\\d+)/); return m ? { v: +m[1], max: +m[2] } : null; };\nconst press = k => { const o = { key: k, code: k, keyCode: KC[k], which: KC[k], bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };\nconst nm = w => ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim();\nconst battle = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent);\nconst bichos = () => battle().filter(w => MON.test(nm(w)));\nconst marcado = () => battle().find(w => /red/i.test(w.style.border || ''));\nfunction clickAt(el, x, y) {\n  const pv = (t, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));\n  const ev = (t, b) => el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, view: window }));\n  pv('pointerdown', 1); ev('mousedown', 1); setTimeout(() => { pv('pointerup', 0); ev('mouseup', 0); ev('click', 0); }, 50);\n}\nconst clicFila = w => { const r = w.getBoundingClientRect(); clickAt(w, r.x + r.width / 2, r.y + r.height / 2); };\nconst screenClick = (dx, dy) => { const s = document.getElementById('screen'); if (!s) return; const r = s.getBoundingClientRect(), T = r.width / 15; clickAt(s, r.x + (7.5 + dx) * T, r.y + (5.5 + dy) * T); };\n\nconst S = window.__MISS = { VER: '1.7.1', on: localStorage.getItem(KEY) === '1' || (localStorage.getItem(KEY) === null && ['Miss', 'Miss Flow', 'Mmm Baby', 'Zazza'].includes(YO)), log: [], n: { atk: 0, clics: 0, vueltas: 0 }, last: {}, fin: false, nivel: null, err: null };\nconst cd = (k, ms) => { const t = Date.now(); if (t - (S.last[k] || 0) < ms) return false; S.last[k] = t; return true; };\nconst bt = document.createElement('button'); bt.id = '__missBtn';\nbt.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:2147483000;background:#222;color:#fd8;font:bold 12px monospace;padding:5px 8px;border:1px solid #fd8;border-radius:4px;cursor:pointer;max-width:440px;text-align:left';\ndocument.body.appendChild(bt);\nlet msg = '';\nconst pinta = () => { bt.textContent = (enCuevas(S.loc && S.loc.pos) ? '\ud83d\udc1b LARVAS ' : '\ud83d\udc00 MISS RATS ') + (S.fin ? 'NIVEL ' + META + ' \u2713 PARADA' : S.on ? 'ON' : 'OFF') + ' \u00b7 nivel ' + (S.nivel === null ? '? (abre Skills)' : S.nivel) + (msg ? ' \u00b7 ' + msg : ''); };\nS.L = m => { if (m !== msg) { S.log.push(new Date().toLocaleTimeString('es-ES') + ' ' + m); if (S.log.length > 500) S.log.shift(); } msg = m; pinta(); };\nconst suelta = () => { const w = marcado(); if (w) clicFila(w); };\nbt.onclick = () => { S.on = !S.on; localStorage.setItem(KEY, S.on ? '1' : '0'); if (!S.on) suelta(); W.path = null; W.clic = null; S.noAtk = 0; if (S.on) { L.pos = null; L.casa = null; S.last = {}; } S.L(S.on ? 'en marcha' : 'parada por ti'); };\n\n/* nivel: fila \u00abLevel N\u00bb de la ventana Skills */\nlet filaNivel = null;\nfunction nivel() {\n  const lee = e => { const m = e && e.isConnected !== false && (e.textContent || '').replace(/\\s+/g, ' ').trim().match(/^Level:? ?(\\d{1,3})$/); return m ? +m[1] : null; };\n  let v = lee(filaNivel);\n  if (v === null) { filaNivel = null;\n    for (const e of document.querySelectorAll('div,span,td,p,label')) { if (e.children.length || !/^Level:?$/.test(e.textContent.trim())) continue;\n      let p = e.parentElement; for (let i = 0; i < 2 && p; i++, p = p.parentElement) { v = lee(p); if (v !== null) { filaNivel = p; break; } } if (v !== null) break; } }\n  if (v !== null) S.nivel = v;\n  if (S.nivel !== null && S.nivel >= META && !S.fin) { S.fin = true; suelta(); document.title = '\u2705 MISS NIVEL ' + S.nivel; S.L('objetivo cumplido');\n    try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); g.gain.value = 0.06; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); } catch (e) {} }\n  if (!S.fin && /RASCADITAS|LADY|MISS NIVEL/.test(document.title)) document.title = enCuevas(L.pos) ? '\ud83d\udc1b ' + YO + ' \u00b7 larvas' : '\ud83d\udc00 ' + YO + ' \u00b7 rats';\n  pinta();\n}\n\n/* mapa y posici\u00f3n */\nconst L = S.loc = { map: new Map(), pos: null, casa: null };\nasync function loadMap() {\n  const db = await new Promise((r, j) => { const q = indexedDB.open('game'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });\n  try { const all = await new Promise((r, j) => { const q = db.transaction('minimap', 'readonly').objectStore('minimap').getAll(); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });\n    for (const a of all) L.map.set(String(a.chunk), a.data); } finally { db.close(); if (BABY) hornea(); }\n}\nlet HZ = null;\nfunction hornea() {   // rellena SOLO lo que ella no tiene explorado\n  if (!HZ) { HZ = new Int32Array(CUEVAS.w * CUEVAS.h); let i = 0; for (const [, l, n] of CUEVAS.r.matchAll(/([a-z])(\\d*)/g)) { const c = CUEVAS.p[l.charCodeAt(0) - 97], k = +n || 1; HZ.fill(c, i, i + k); i += k; }\n    HOLES.length = 0; for (let j = 0; j < HZ.length; j++) if (HZ[j] === 0xffff00) { const x = CUEVAS.x + j % CUEVAS.w, y = CUEVAS.y + Math.floor(j / CUEVAS.w); HOLES.push([x, y, x === 33153 && y === 32686 ? 2 : x === 33164 && y === 32684 ? 4 : 1]); } }\n  for (let j = 0; j < HZ.length; j++) { const c = HZ[j]; if (!c) continue; const x = CUEVAS.x + j % CUEVAS.w, y = CUEVAS.y + Math.floor(j / CUEVAS.w), k = Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.8';\n    let d = L.map.get(k); if (!d || !d.mio) { d = { data: d ? Uint8ClampedArray.from(d.data) : new Uint8ClampedArray(65536), mio: 1 }; L.map.set(k, d); }\n    const i = ((y % 128) * 128 + x % 128) * 4; if (d.data[i] || d.data[i + 1] || d.data[i + 2]) continue; d.data[i] = c >> 16; d.data[i + 1] = (c >> 8) & 255; d.data[i + 2] = c & 255; d.data[i + 3] = 255; }\n}\nconst peligro = (x, y) => enCuevas(L.casa) && HOLES.some(h => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y)) <= h[2]);\nconst px = (x, y, z) => { const d = L.map.get(Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.' + z); if (!d) return -1; const i = ((y % 128) * 128 + (x % 128)) * 4; return (d.data[i] << 16) | (d.data[i + 1] << 8) | d.data[i + 2]; };\nconst cv = document.createElement('canvas'); cv.width = cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });\nfunction muestra() { const o = muestraN(2); return BABY && o.length < 150 ? muestraN(1) : o; }\nfunction zoomMapa(d) {   // el minimapa se puede ampliar (x2, x4\u2026): entonces los colores solo cambian cada 2 (o 4) p\u00edxeles\n  const c = [0, 0, 0, 0]; for (let v = 0; v < 160; v += 3) for (let u = 0; u < 159; u++) { const i = (v * 160 + u) * 4; if (d[i] !== d[i + 4] || d[i + 1] !== d[i + 5] || d[i + 2] !== d[i + 6]) c[u % 4]++; }\n  const par = c[0] + c[2], imp = c[1] + c[3]; if (imp < 20 || par > imp * 0.25) return 1; return c[1] < c[3] * 0.25 ? 4 : 2;\n}\nfunction muestraN(ps) { cx.clearRect(0, 0, 160, 160); cx.drawImage(document.getElementById('minimap'), 0, 0); const d = cx.getImageData(0, 0, 160, 160).data, o = [], Z = S.zoom = zoomMapa(d); ps *= Z;\n  for (let v = 0; v < 160; v += ps) for (let u = 0; u < 160; u += ps) { const du = u - 80, dv = v - 80; if (Math.abs(du) < 8 && Math.abs(dv) < 8 && (Math.abs(du - dv) < 3 || Math.abs(du + dv) < 3)) continue;   /* la cruz blanca del jugador */ const i = (v * 160 + u) * 4; if (d[i + 3] < 255) continue; const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (!a || a === 0xff0000 || a === 0xffff00) continue; o.push([(u - 80) / Z, (v - 80) / Z, a]); } return o; }\nfunction zona(x0, y0, w, h, z) {\n  const o = new Int32Array(w * h).fill(-1);\n  for (let cy = Math.floor(y0 / 128); cy * 128 < y0 + h; cy++) for (let c0 = Math.floor(x0 / 128); c0 * 128 < x0 + w; c0++) {\n    const c = L.map.get(c0 + '.' + cy + '.' + z); if (!c) continue; const d = c.data;\n    const xa = Math.max(x0, c0 * 128), xb = Math.min(x0 + w, c0 * 128 + 128), ya = Math.max(y0, cy * 128), yb = Math.min(y0 + h, cy * 128 + 128);\n    for (let y = ya; y < yb; y++) { let i = ((y - cy * 128) * 128 + xa - c0 * 128) * 4, j = (y - y0) * w + xa - x0; for (let x = xa; x < xb; x++, i += 4, j++) o[j] = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; } }\n  return o;\n}\nfunction busca(x0, y0, rad, z, Sm) {\n  const m = Sm.length, w = 2 * rad + 161, off = new Int32Array(m), tope = m * 0.1 + 1e-6, M = zona(x0 - rad - 80, y0 - rad - 80, w, w, z); let b = { sc: 0, n: 0 };\n  for (let i = 0; i < m; i++) off[i] = (Sm[i][1] + 80) * w + Sm[i][0] + 80;\n  for (let iy = 0; iy <= 2 * rad; iy++) for (let ix = 0; ix <= 2 * rad; ix++) { const base = iy * w + ix; let ok = 0, mal = 0;\n    for (let i = 0; i < m; i++) { const q = M[base + off[i]]; if (q <= 0) continue; if (q === Sm[i][2]) ok++; else if (++mal > tope) break; }\n    if (mal > tope) continue; const n = ok + mal; if (n < Math.max(35, m * 0.5)) continue; const sc = ok / n; if (sc > b.sc || (sc === b.sc && n > b.n)) b = { x: x0 - rad + ix, y: y0 - rad + iy, z, sc, n }; }\n  return b;\n}\nlet buscando = false;\nconst cede = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });   // con la ventana tapada Chrome frena setTimeout a 1 por segundo: esto no\nconst deCueva = k => k[2] === 8 && k[0] * 128 + 128 > CUEVAS.x && k[0] * 128 < CUEVAS.x + CUEVAS.w && k[1] * 128 + 128 > CUEVAS.y && k[1] * 128 < CUEVAS.y + CUEVAS.h;\nasync function ubica() {   // sin posici\u00f3n: mira trozo a trozo todo el mapa guardado, cediendo el paso para no congelar la pesta\u00f1a\n  if (L.pos || buscando) return; buscando = true;\n  try { await loadMap(); const Sm = muestra(); if (Sm.length < 40) { S.L('minimapa vac\u00edo, espero'); return; }\n    const ks = [...L.map.keys()].map(k => k.split('.').map(Number)).sort((a, b) => deCueva(b) - deCueva(a) || (a[2] > 7 ? a[2] : 99) - (b[2] > 7 ? b[2] : 99)); let best = { sc: 0, n: 0 };\n    for (let i = 0; i < ks.length; i++) { if (S.muerta) return; const [a, b, z] = ks[i], p = busca(a * 128 + 64, b * 128 + 64, 64, z, Sm); if (p.sc > best.sc || (p.sc === best.sc && p.n > best.n)) best = p; if (best.sc > 0.98 || (best.sc >= 0.95 && i + 1 < ks.length && deCueva(ks[i]) && !deCueva(ks[i + 1]))) break; if (i % 10 === 0) S.L('buscando d\u00f3nde estoy ' + Math.round(i * 100 / ks.length) + '%'); await cede(); }\n    if (best.sc < 0.9) { S.L('no me ubico en el mapa: solo ataco'); return; }\n    const p = busca(best.x, best.y, 12, best.z, muestra()); if (p.sc < 0.9) { S.L('me he movido buscando, repito'); return; }   // confirma con el minimapa de AHORA\n    if (p.z <= 7) { S.L('estoy fuera de la cueva: espero'); return; }\n    if (L.casa && L.casa.z !== p.z) { S.L('\u26a0 he cambiado de planta (' + L.casa.z + ' \u2192 ' + p.z + '): no ando. S\u00fabela, o pulsa OFF y ON para cazar aqu\u00ed'); if (cd('planta', 30000)) document.title = '\u26a0 MISS EN OTRA PLANTA'; return; }\n    L.pos = p; if (!L.casa || Math.max(Math.abs(L.casa.x - p.x), Math.abs(L.casa.y - p.y)) > RADIO) L.casa = { ...p }; W.wp = []; W.path = null; S.L('ubicada en ' + p.x + ',' + p.y + ' planta ' + p.z);\n  } catch (e) { S.err = String(e); S.L('error de mapa: ' + e.message); } finally { buscando = false; }\n}\n\n/* ruta por todo lo alcanzable */\nconst W = S.walk = { wp: [], i: 0, path: null, clic: null, tClic: 0, quieta: Date.now(), ant: null, flechas: 0, atasco: 0, casillas: 0 };\nconst DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], K = (x, y) => x + ',' + y;\nconst pisa = (x, y) => Math.max(Math.abs(x - L.casa.x), Math.abs(y - L.casa.y)) <= RADIO && FLOOR.has(px(x, y, L.casa.z)) && !peligro(x, y);   // agujeros y escaleras (amarillo) quedan fuera: no son FLOOR\nfunction inunda(s, G) {\n  const P = new Map([[K(s.x, s.y), null]]), q = [[s.x, s.y]];\n  for (let h = 0; h < q.length; h++) { const [x, y] = q[h]; if (G && x === G[0] && y === G[1]) break;\n    for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, k = K(nx, ny); if (P.has(k) || !pisa(nx, ny)) continue; if (ax && ay && (!pisa(nx, y) || !pisa(x, ny))) continue; P.set(k, [x, y]); q.push([nx, ny]); } }\n  return { P, q };\n}\nfunction camino(s, g) { const { P } = inunda(s, g); if (!P.has(K(g[0], g[1]))) return null; const o = []; for (let c = g; c && !(c[0] === s.x && c[1] === s.y); c = P.get(K(c[0], c[1]))) o.unshift(c); return o; }\nfunction ruta(s) {   // puntos cuya vista (11x7) cubre toda la zona, por vecino m\u00e1s cercano\n  if (enCuevas(L.casa)) return rutaLarvas(s);\n  const q = inunda(s).q; W.casillas = q.length; const falta = new Set(q.map(p => K(p[0], p[1]))), pts = [];\n  const orden = q.slice(); for (const p of orden) { if (!falta.has(K(p[0], p[1]))) continue; pts.push(p); for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) falta.delete(K(p[0] + dx, p[1] + dy)); }\n  const out = []; let c = [s.x, s.y]; while (pts.length) { let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]); if (d < bd) { bd = d; bi = i; } }); c = pts.splice(bi, 1)[0]; out.push(c); }\n  return out;\n}\nfunction rutaLarvas(s) {\n  const q = inunda(s).q, un = new Set(q.map(p => K(p[0], p[1]))), pts = [], out = []; W.casillas = q.length;\n  const ve = p => { let n = 0; for (let b = -3; b <= 3; b++) for (let a = -5; a <= 5; a++) if (un.has(K(p[0] + a, p[1] + b))) n++; return n; };\n  for (;;) { let m = null, mn = 5; for (const p of q) { const n = ve(p); if (n > mn) { mn = n; m = p; } } if (!m) break; pts.push(m); for (let b = -3; b <= 3; b++) for (let a = -5; a <= 5; a++) un.delete(K(m[0] + a, m[1] + b)); }\n  let c = [s.x, s.y]; while (pts.length) { let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]); if (d < bd) { bd = d; bi = i; } }); c = pts.splice(bi, 1)[0]; out.push(c); }\n  return out;\n}\nfunction sal(p) {   // dentro del margen de un agujero (cae ahi al bajar): primera casilla del camino mas corto a la cueva abierta, sin pisar el agujero\n  const cerca = (x, y) => Math.min(99, ...HOLES.map(h => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y))));\n  for (const min of [2, 1]) { const ok = (x, y) => FLOOR.has(px(x, y, 8)) && cerca(x, y) >= min, P = new Map([[K(p.x, p.y), null]]), q = [[p.x, p.y]];\n    for (let h = 0; h < q.length && h < 600; h++) { const [x, y] = q[h]; if (h && !peligro(x, y) && inunda({ x, y }).q.length >= 60) { let c = [x, y], a; while ((a = P.get(K(c[0], c[1]))) && !(a[0] === p.x && a[1] === p.y)) c = a; return c; }\n      for (const [a, b] of DIRS.slice(0, 4)) { const k = K(x + a, y + b); if (P.has(k) || !ok(x + a, y + b)) continue; P.set(k, [x, y]); q.push([x + a, y + b]); } } }\n  return null;\n}\nconst junto = (x, y) => { for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (HUECO.has(px(x + a, y + b, L.casa.z))) return true; return false; };   // a 2 casillas o menos de un agujero o escalera\nconst sig = () => { W.i++; if (W.i >= W.wp.length) { W.i = 0; S.n.vueltas++; W.wp = []; } W.path = null; W.clic = null; W.atasco = 0; W.flechas = 0; };   // cada vuelta se rehace la ruta: entra lo reci\u00e9n explorado\nfunction flecha(p, t) { let nx = Math.sign(t[0] - p.x), ny = Math.sign(t[1] - p.y); if (nx && ny) { if ((W.alt = !W.alt)) nx = 0; else ny = 0; } if (nx || ny) press(nx > 0 ? 'ArrowRight' : nx < 0 ? 'ArrowLeft' : ny > 0 ? 'ArrowDown' : 'ArrowUp'); }\n\n// bichos a los que de verdad se llega andando (\u2264 12 pasos), por los nombres que se ven en pantalla. null = no se puede saber\nfunction alcanza() { S.lado = 0;\n  const cw = document.getElementById('canvas-id'), sc = document.getElementById('screen'); if (!cw || !sc) return null;\n  const T = sc.getBoundingClientRect().width / 15, all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim() && e.textContent.trim().length < 30);\n  const me = all.find(e => e.textContent.trim() === YO); if (!me) return null; const a = me.getBoundingClientRect(), vis = all.filter(e => e !== me && MON.test(e.textContent)); if (!vis.length) return null;\n  if (!L.pos || !L.casa) { S.lado = vis.filter(e => { const b = e.getBoundingClientRect(); return Math.max(Math.abs(Math.round((b.x + b.width / 2 - a.x - a.width / 2) / T)), Math.abs(Math.round((b.y - a.y) / T))) === 1; }).length; return null; }   // a\u00fan sin ubicar: al menos sabe si tiene una pegada\n  const D = new Map([[K(L.pos.x, L.pos.y), 0]]), q = [[L.pos.x, L.pos.y]];\n  for (let h = 0; h < q.length; h++) { const [x, y] = q[h], d = D.get(K(x, y)); if (d >= 12) continue; for (const [i, j] of DIRS) { const k = K(x + i, y + j); if (D.has(k) || !pisa(x + i, y + j) || (i && j && (!pisa(x + i, y) || !pisa(x, y + j)))) continue; D.set(k, d + 1); q.push([x + i, y + j]); } }\n  return vis.filter(e => { const b = e.getBoundingClientRect(), x = L.pos.x + Math.round((b.x + b.width / 2 - a.x - a.width / 2) / T), y = L.pos.y + Math.round((b.y - a.y) / T); if (Math.max(Math.abs(x - L.pos.x), Math.abs(y - L.pos.y)) === 1) S.lado++; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (D.has(K(x + i, y + j))) return true; return false; }).length;\n}\nconst sinBattle = () => { const b = $('#battle-window'); return !b || !b.offsetParent; };\nconst hayBicho = () => { if (sinBattle()) { const t = Date.now(); if (t - (S.alT || 0) > 250) { S.alT = t; S.al = alcanza(); } return S.al > 0; } if (!bichos().length) return false; const t = Date.now(); if (t - (S.alT || 0) > 250) { S.alT = t; S.al = alcanza(); } return S.al !== 0; };\nfunction desatasca() {   // \u00faltimo recurso: a los 8 s sin moverse ni hacer da\u00f1o, sale por otro lado\n  const t = Date.now(), p = L.pos; if (!p || !L.casa) return; const k = K(p.x, p.y);\n  if (S.dk !== k || (S.dano || 0) > (S.dt || 0) || S.descT) { S.dk = k; S.dt = t; return; }\n  if (t - S.dt < 8000) return; S.dt = t; S.n.desatasco = (S.n.desatasco || 0) + 1; const w = marcado(); if (w) clicFila(w); S.noAtk = t + 5000; S.hpIgn = (bar('health-bar') || {}).v;\n  const c = inunda(p).q.filter(q => { const d = Math.max(Math.abs(q[0] - p.x), Math.abs(q[1] - p.y)); return d >= 2 && d <= 4 && !junto(q[0], q[1]); });\n  if (c.length) { const q = c[Math.floor(Math.random() * c.length)]; screenClick(q[0] - p.x, q[1] - p.y); }\n  if (W.wp.length) sig(); W.tClic = t + 800; W.quieta = t; S.L('desatasco: salgo por otro lado');\n}\nfunction anda() {\n  if (!L.pos) return; const t = Date.now();\n  const Sm = muestra(); let p = busca(L.pos.x, L.pos.y, 3, L.pos.z, Sm); if (p.sc < 0.9) p = busca(L.pos.x, L.pos.y, 12, L.pos.z, Sm);\n  if (p.sc < 0.9) { if (++S.perdida > 20) { S.perdida = 0; L.pos = null; S.L('he perdido la posici\u00f3n, me busco'); } return; }\n  S.perdida = 0; L.pos = p; if (!W.ant || W.ant.x !== p.x || W.ant.y !== p.y) W.quieta = t; W.ant = p;\n  if (BABY && peligro(p.x, p.y)) {   // tambien pegando: fuera del margen del agujero, de casilla en casilla\n    if (S.salK !== K(p.x, p.y) || t - (S.salT || 0) > 900) { const c = sal(p); if (c) { S.salK = K(p.x, p.y); S.salT = t; flecha(p, c); S.L('al lado de un agujero: me aparto'); } else if (cd('nosal', 5000)) S.L('\u26a0 pegada a un agujero y no veo salida'); }\n    W.quieta = t; W.path = null; W.clic = null; W.wp = []; return; }\n  if (marcado()) { W.quieta = t; W.path = null; W.clic = null; return; }\n  if (hayBicho() && t > (S.noAtk || 0)) { if (!S.verT || (sinBattle() && S.alAnt !== S.al)) S.verT = t; S.alAnt = S.al; if (sinBattle() && t - S.verT >= 7000) S.noAtk = t + 4000; if (t - S.verT < (sinBattle() ? 7000 : 1000)) { W.quieta = t; return; } } else S.verT = 0;   // da 2 s a que F1 marque\n  const h = bar('health-bar');\n  if (h && h.v < h.max * (enCuevas(L.pos) && S.curaMal >= 4 ? 0.6 : 0.4) && !bichos().length && !(sinBattle() && hayBicho())) { if (!S.descT) S.descT = t; if (t - S.descT < 60000) { W.quieta = t; S.L('poca vida (' + h.v + '): descanso'); return; } } else if (!h || h.v > h.max * (enCuevas(L.pos) ? 0.8 : 0.6)) S.descT = 0;\n  if (!W.wp.length) { W.wp = ruta(p); W.i = 0; W.path = null; if (W.wp.length < 2) { W.wp = []; if (cd('corta', 5000)) S.L('no veo suelo por donde andar (' + W.casillas + ' casillas)'); return; } }\n  const g = W.wp[W.i]; if (Math.max(Math.abs(g[0] - p.x), Math.abs(g[1] - p.y)) <= 2) return sig();\n  if (t - W.quieta > 2500) { W.quieta = t; W.path = null; W.clic = null; if (++W.atasco >= 3) { S.L('atascada: otro punto'); return sig(); } W.flechas = t + 2500; }\n  if (!W.path) { W.path = camino(p, g); if (!W.path) return sig(); }\n  const ya = W.path.findIndex(c => c[0] === p.x && c[1] === p.y); if (ya >= 0) W.path = W.path.slice(ya + 1);\n  if (!W.path.length || Math.max(Math.abs(W.path[0][0] - p.x), Math.abs(W.path[0][1] - p.y)) > 1) { W.path = camino(p, g); if (!W.path || !W.path.length) return sig(); }\n  if (t < W.flechas || junto(p.x, p.y) || junto(W.path[0][0], W.path[0][1])) { W.clic = null; if (cd('flecha', 230)) flecha(p, W.path[0]); return; }\n  let tg = null; for (const c of W.path) { if (Math.abs(c[0] - p.x) > 6 || Math.abs(c[1] - p.y) > 4 || junto(c[0], c[1])) break; tg = c; }\n  if (!W.clic || Math.max(Math.abs(W.clic[0] - p.x), Math.abs(W.clic[1] - p.y)) <= 2 || t - W.tClic > 1200) { if (t - W.tClic < 250) return; screenClick(tg[0] - p.x, tg[1] - p.y); W.clic = tg; W.tClic = t; S.n.clics++; S.L('punto ' + (W.i + 1) + '/' + W.wp.length + ' \u00b7 vuelta ' + (S.n.vueltas + 1)); }\n}\n// recuadro rojo del objetivo en la pantalla del juego: distancia en casillas (null = no se ve)\nconst RQ = document.createElement('canvas'); RQ.width = 480; RQ.height = 352; const rq = RQ.getContext('2d', { willReadFrequently: true });\nfunction marco() {\n  let d; try { rq.clearRect(0, 0, 480, 352); rq.drawImage(document.getElementById('screen'), 0, 0, 480, 352); d = rq.getImageData(0, 0, 480, 352).data; } catch (e) { return null; }\n  const A = 480, B = 352, H = new Uint16Array(A * B), V = new Uint16Array(A * B);   // rojos acumulados por fila y por columna\n  for (let y = 0, k = 0; y < B; y++) for (let x = 0; x < A; x++, k++) { const i = k * 4, r = d[i] > 130 && d[i] > 2.2 * d[i + 1] && d[i] > 2.2 * d[i + 2] ? 1 : 0; H[k] = r + (x ? H[k - 1] : 0); V[k] = r + (y ? V[k - A] : 0); }\n  let m = 0, mx = 0, my = 0; const h = (x, y) => H[y * A + x + 30] - H[y * A + x], v = (x, y) => V[(y + 30) * A + x] - V[y * A + x];\n  for (let y = 0; y < B - 33; y++) for (let x = 0; x < A - 33; x++) {   // 3 de los 4 lados: el personaje o un nombre pueden tapar uno\n    const a = Math.max(h(x, y), h(x, y + 1), h(x, y + 2)), b = Math.max(h(x, y + 29), h(x, y + 30), h(x, y + 31)); if (Math.max(a, b) <= m) continue;\n    const c = Math.max(v(x, y), v(x + 1, y), v(x + 2, y)), e = Math.max(v(x + 29, y), v(x + 30, y), v(x + 31, y)), s = [a, b, c, e].sort((p, q) => p - q)[1]; if (s > m) { m = s; mx = x; my = y; } }\n  S.mk = m;\n  if (m < 16) return null; return Math.max(Math.abs(mx + 15 - 239.5), Math.abs(my + 15 - 175.5)) / 32;\n}\nfunction pega() {\n  const t = Date.now(), h = bar('health-bar');\n  if (S.noAtk > t && S.hpIgn && h.v < S.hpIgn - 5) S.noAtk = 0;   // me pegan: vuelvo a atacar\n  const w = marcado();\n  // CEO 26-dic: \u00abest\u00e1s atacando, desatacando\u00bb: F1 sobre la que ya pego la SUELTA. Quieta con una pegada = es mi objetivo y estoy fallando golpes: no se toca\n  const pq = L.pos ? K(L.pos.x, L.pos.y) : ''; if (S.pq !== pq) { S.pq = pq; S.mvT = t; }\n  if (w && t - (S.alT || 0) > 400) { S.al = alcanza(); S.alT = t; }\n  // CEO 26-dic: \u00abcuando se bloquean porque intentan atacar algo m\u00e1s lejos, que ataquen el bicho que tienen al lado\u00bb: el recuadro rojo dice a qu\u00e9 distancia est\u00e1 mi objetivo\n  if (w && t - (S.mrT || 0) > 350) { S.mrT = t; S.md = marco(); S.lejosN = S.md !== null && S.md > 1.7 && S.lado > 0 ? (S.lejosN || 0) + 1 : 0; }\n  if (!w) { S.md = null; S.lejosN = 0; }\n  if (w && S.tv && bichos().length > 1 && t - (S.last.cerca || 0) > 1200 && (S.lejosN >= 2 || (S.md === null && S.lado > 0 && t - Math.max(S.dano || 0, S.t0 || 0, S.mvT || 0) > 4000))) {\n    S.last.cerca = S.last.atk = t; S.lejosN = 0; S.n.cerca = (S.n.cerca || 0) + 1; S.tv = null; press(TECLA_ATK); S.L('bloqueada: ataco a la de al lado'); return; }\n  if (w && S.tv && S.md === null && t - (S.mvT || 0) < 700 && bichos().length > 1 && t - Math.max(S.dano || 0, S.t0 || 0) > 1500 && t - (S.last.cerca || 0) > 2500) {   // CEO 26-dic: siempre a la m\u00e1s cercana. Persigo a otra sin hacerle da\u00f1o y tengo una pegada: F1 (nearest)\n    S.al = alcanza(); S.alT = t; if (S.lado > 0) { S.last.cerca = t; S.last.atk = t; S.n.cerca = (S.n.cerca || 0) + 1; S.tv = null; press(TECLA_ATK); S.L('cambio a la m\u00e1s cercana'); return; } }\n  if (w) { const v = nm(w) + '|' + (((w.querySelector('.battle-window-target-stats-bar.health') || {}).style || {}).width || w.textContent);\n    const pk = L.pos ? K(L.pos.x, L.pos.y) : ''; if (S.tv !== v) { if (S.tv && S.tv.split('|')[0] === nm(w)) S.dano = t; S.tv = v; S.tt = S.t0 = t; S.tp = pk; } else if (S.tp !== pk && t - S.t0 < 8000) { S.tp = pk; S.tt = t; } else if (t - Math.max(S.tt, S.mvT || 0) > (S.md !== null ? (S.md <= 1.7 ? 15000 : 2500) : S.lado > 0 ? (bichos().length > 1 ? 8000 : 15000) : 2500)) { S.tv = null; S.falloT = t; S.noAtk = t + (bichos().length > 1 && S.al > 0 ? 400 : 6000); S.hpIgn = h.v; clicFila(w); S.L('no llego a ese bicho: sigo la ruta'); } return; }\n  S.tv = null; if (t < (S.noAtk || 0)) return;\n  if (sinBattle()) { if (hayBicho() && cd('atkSB', 3000)) { press(TECLA_ATK); S.n.atk++; S.L('ataco sin Battle \u00b7 ' + (S.diag || '')); } return; }\n  if (hayBicho() && cd('atk', 700)) { const b = bichos(); if (b.length > 1 && !S.lado && t - (S.falloT || 0) < 12000) { S.giro = (S.giro || 0) + 1; clicFila(b[S.giro % b.length]); } else press(TECLA_ATK); S.n.atk++; }\n}\nfunction cura() {   // life fluid en F2\n  const h = bar('health-bar'); if (!enCuevas(L.pos) || !h || h.v > h.max * CURA || !cd('cura', 1100)) return;\n  if (S.curaHp && h.v <= S.curaHp) S.curaMal = (S.curaMal || 0) + 1; else S.curaMal = 0; S.curaHp = h.v; press('F2'); S.n.cura = (S.n.cura || 0) + 1;\n  if (S.curaMal >= 4) { S.L('\u26a0 F2 NO CURA: pon los life fluid en F2'); document.title = '\u26a0 ' + YO + ' SIN CURA'; if (cd('pita', 5000)) try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); g.gain.value = 0.06; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.5); } catch (e) {} }\n}\nfunction exura() {   // CEO 26-dic: \u00abmiss flow exura cada vez que llegue a full mana, F3\u2026 lo mismo a mm baby\u00bb\n  const m = bar('mana-bar'); if (!['Miss Flow', 'Mmm Baby'].includes(YO) || !m || !m.max || m.v < m.max || !cd('exura', 2000)) return; press('F3'); S.n.exura = (S.n.exura || 0) + 1;\n}\nfunction ventanas() {\n  const bw = $('#battle-window');\n  if (sinBattle()) { const bs = [...document.querySelectorAll('button.window-open')].filter(e => e.textContent.trim() === 'Battle'), b = bs[0] || [...document.querySelectorAll('button,[role=button],div,span,a')].find(e => !e.children.length && e.offsetParent && e.textContent.trim() === 'Battle');\n    S.diag = 'Battle ' + (bw ? 'oculta ' + getComputedStyle(bw).display + '/' + getComputedStyle(bw).position : 'no existe') + ', boton ' + (b ? 'si' : 'no') + ', intento ' + (S.abre || 0);\n    if (b && cd('abreB', 4000)) { S.abre = (S.abre || 0) + 1; if (S.abre % 2) b.click(); else { const q = b.getBoundingClientRect(); clickAt(b, q.x + q.width / 2, q.y + q.height / 2); } } } else { S.abre = 0; S.diag = ''; }\n  if (BABY && L.pos && enCuevas(L.pos) && HOLES.some(h => Math.max(Math.abs(h[0] - L.pos.x), Math.abs(h[1] - L.pos.y)) <= 2)) { const a = $('button.chase-mode-btn.active'), b = $('button.chase-mode-btn[title^=\"Stand\"]'); if (b && a !== b) b.click(); return; }   // junto a un agujero no persigue\n  const c = $('button.chase-mode-btn.active'); if (!c || /^Stand/.test(c.title)) { const b = $('button.chase-mode-btn[title^=\"Chase\"]'); if (b) b.click(); }\n}\nconst vale = f => () => { const h = bar('health-bar'); if (!S.on || S.fin || quien() !== YO || !h || h.v <= 0) return; f(); };\nconst J = [[nivel, 1500], [vale(ventanas), BABY ? 500 : 2000], [vale(cura), 200], [vale(exura), 500], [vale(pega), 200], [vale(anda), 150], [vale(desatasca), 500], [vale(ubica), 5000], [vale(() => { loadMap().catch(() => {}); }), 60000]].map(([f, ms]) => ({ f, ms, t: 0 }));\nS.tick = () => { const n = Date.now(); for (const j of J) if (n - j.t >= j.ms) { j.t = n; try { const r = j.f(); if (r && r.catch) r.catch(e => { S.err = String(e); }); } catch (e) { S.err = String(e); } } };\nS.perdida = 0;\nS.worker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),50)'], { type: 'text/javascript' }))); S.worker.onmessage = S.tick;\nS.stop = () => { S.muerta = true; S.on = false; S.worker.terminate(); bt.remove(); };\nS.L('arrancando');\n})();\n";
  clearInterval(window.__jmUniIv);
  const PROPIOS = ['Don Rascaditas', 'Lady Flow', 'Best Mage', 'Matadorr'];
  window.__jmUniIv = setInterval(() => { try {
    const n = ((document.querySelector('.character-select-row.selected .character-select-name') || {}).textContent || '').trim(); if (!n) return;
    const e = document.querySelector('#health-bar .percentage'), m = e && e.textContent.match(/(\d+)\s*\/\s*\d+/), viva = m && +m[1] > 0, u = window.__jmUni;
    if (u && (u.n !== n || u.t !== TXT)) { if (window.__MISS) window.__MISS.stop(); window.__MISS = null; window.__jmUni = null; }
    if (PROPIOS.includes(n)) return;
    if (window.__LF) { try { window.__LF.stop(); } catch (x) {} window.__LF = null; }   // la caza de Best Mage no lleva a otro personaje
    if (viva && !window.__jmUni) { window.__jmUni = { n, t: TXT }; (0, eval)(TXT + '\n//# sourceURL=universal.js'); }
  } catch (x) {} }, 1500);
})();
/*UNIVERSAL-FIN*/
