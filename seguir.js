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
