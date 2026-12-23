// Minibia Alertas JM v2.0.2 (13-12-2026: + Lady Flow; avisa al bot de larvas para que se pare) — la extensión la baja sola de GitHub (JM-SRI/minibia-alertas) y la mete en la página
// Solo MIRA lo que se ve en pantalla y PITA. No toca el juego, no pulsa nada, no contesta a nadie.
// Pita cada 2 s hasta que JM cierra el cartel rojo (abajo a la izquierda).
// v2.1.0 (17-12-2026): botones 👤 (jugador en Battle) y 💬 (un jugador escribe, sin spells) + 📜 historial de TODO lo que avisa (localStorage __jmAlertasHist). Solo avisan: el bot no se para por ellos.
// v2.1.1 (17-12-2026): 👑 aviso cuando un Chancellor de la lista VIP pasa a conectado (verde). Solo pita; la desconexión se apunta en el historial.
// v2.1.2 (CEO: «si ya me has puesto una alerta y se ha ido, no me cargues otra vez la misma… solo por nuevos mensajes»): 👤 una vez por persona cada 24 h, 💬 una vez por mensaje, 👑 VIP una vez cada 2 h. Se recuerda aunque se recargue la página.
// v2.1.3 (CEO: «te estás centrando en un mensaje ya antiguo dentro del default y sigues sacando alertas»): staff y «te nombran» que vienen de una línea de chat, también UNA vez por mensaje (2 h). El chat de Minibia no lleva HH:MM y la línea vieja se repinta cada minuto.
// v2.2.1 (23-12-2026, CEO: «me estaba hablando un monster y tenía que avisarlo»): vuelve 🗣 te hablan (dicen su nombre, «I smell you»…). Las líneas de party siguen fuera. Algo al lado, hay alguien y chat, como en 2.2.0.
// v2.2.0 (19-12-2026, CEO: «el mensajito de join party fuera; solo quiero alertas cuando un chancellor, un god, cosas de esas, que si no me salen millones»):
//   SOLO STAFF: 👑 god/chancellor, 👑 VIP chancellor conectado y 🤖 anti-bot. APAGADOS a la fuerza: te hablan/nombre (invitaciones de party…), algo al lado, hay alguien, chat.
(() => {
  const VER = '2.2.1';
  if (window.__jmAlertas && window.__jmAlertas.stop) { try { window.__jmAlertas.stop(); } catch (e) {} }   // versión vieja fuera
  const IV = [], OBS = [];
  const every = (f, ms) => { const i = setInterval(f, ms); IV.push(i); return i; };

  /* ---------- CONFIG ---------- */
  const ME = ['Matadorr', 'Best Mage', 'Lady Flow', 'Don Rascaditas'];                                   // sus personajes
  const FRIENDS = ['Cofilord', 'Zenku', 'Noah The King', 'Krzychuj', 'Peanut'];
  const NPCS = ['Sandra', 'Chrystal', 'Frederik', 'Alesar', 'Jack Fate'];  // NPCs: nunca alerta aunque digan su nombre
  let cfg = { antibot: true, god: true, nombre: true, suelo: true, persona: true, chat: true, vip: true, vol: 25 };
  try { cfg = Object.assign(cfg, JSON.parse(localStorage.getItem('__jmAlertasCfg') || '{}')); } catch (e) {}
  const SOLO_STAFF = { nombre: true, suelo: false, persona: false, chat: false };
  Object.assign(cfg, SOLO_STAFF);
  // ajustes y "Probar pitido" llegan desde el botón de la extensión
  const onMsg = ev => {
    const m = ev.data; if (!m || ev.source !== window) return;
    if (m.__jmAlertasCfg) { cfg = Object.assign(cfg, m.__jmAlertasCfg, SOLO_STAFF); try { localStorage.setItem('__jmAlertasCfg', JSON.stringify(cfg)); } catch (e) {} }
    if (m.__jmAlertasTest) fire('prueba', 'v' + VER, 0);
  };
  window.addEventListener('message', onMsg);

  const now = () => Date.now();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const ME_RE = new RegExp('\\b(' + ME.map(esc).join('|') + ')\\b', 'i');
  const SELF_LINE = new RegExp('^\\s*(\\d{1,2}:\\d{2}\\s*)?(' + ME.map(esc).join('|') + ')\\b', 'i');
  const STAFF = /god\s*minibia|chancellor/i;
  const AB = /anti-?bot|verification/i;
  const AB_T = /\b(60|30)\s*(s\b|sec|seg)|\b1\s*min/i;
  const SPELL = /^(ex[a-z]*|ut[a-z]*|ad[a-z]*|exevo.*|exura.*|exori.*|utani.*|utamo.*|utana.*|adori.*|adura.*|aaaah\.*|.*\bhur\b.*|.*\bvita\b.*|.*\bgran\b.*)$/i;
  const PARTY = /\bparty\b|shared experience/i;
  const PRES = /smell you|say something|speak|answer|you live|hear me|for prey|are you there|you there|still alive|are you alive|anybody there|anyone there|wake up/i;

  /* ---------- SONIDO + CARTEL ---------- */
  const FREQ = { antibot: 1200, god: 900, nombre: 1000, suelo: 700, persona: 800, chat: 1100, vip: 950, prueba: 1000 };
  let ac = null;
  function tone(kind) {
    try {
      if (!ac) ac = new AudioContext();
      if (ac.state === 'suspended') ac.resume();
      const g0 = Math.max(0.02, Math.min(1, (cfg.vol || 25) / 100));
      [0, 0.3, 0.6].forEach(d => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = FREQ[kind] || 1000; g.gain.value = g0;
        o.connect(g); g.connect(ac.destination);
        o.start(ac.currentTime + d); o.stop(ac.currentTime + d + 0.18);
      });
    } catch (e) {}
  }
  const A = { active: null, card: null, list: [] };
  function card() {
    if (A.card && A.card.isConnected) return A.card;
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:12px;bottom:12px;max-width:360px;z-index:2147483647;background:#b00;color:#fff;font:bold 13px/1.35 system-ui,sans-serif;padding:8px 12px;border:2px solid #fff;border-radius:8px;cursor:pointer;box-shadow:0 0 14px #f00;display:none';
    d.onclick = () => silence();
    document.body.appendChild(d); A.card = d; return d;
  }
  function render() {
    const c = card();
    c.textContent = '⚠ Inmovilla · ' + A.list.slice(-3).join(' · ') + '  (clic)';
    c.style.display = 'block';
  }
  function silence() { A.active = null; A.list = []; if (A.card) A.card.style.display = 'none'; }
  const lastBy = {};
  function fire(kind, why, dedupMs = 12000) {
    if (kind !== 'prueba' && !cfg[kind]) return;
    if (kind !== 'antibot' && kind !== 'prueba' && now() < (window.__jmQuietUntil || 0)) return;   // 60 s tras reconectar: ni un aviso (se repinta el chat)
    if (kind === 'persona' || kind === 'chat' || kind === 'vip' || ((kind === 'god' || kind === 'nombre') && !/^en (battle|pantalla):/i.test(why))) {   // v2.1.2/2.1.3: una sola vez (memoria en localStorage)
      const ttl = { persona: 86400000, chat: 86400000, vip: 7200000, god: 7200000, nombre: 7200000 }[kind];
      const k = kind + '|' + why.replace(/^\s*\d{1,2}(:\d{2})?\s+/, '').replace(/\s+/g, ' ').toLowerCase().slice(0, 160);
      let V = {}; try { V = JSON.parse(localStorage.getItem('__jmVisto') || '{}'); } catch (e) {}
      if (V[k] && now() - V[k] < ttl) return;
      V[k] = now(); for (const x in V) if (now() - V[x] > 86400000) delete V[x];
      try { localStorage.setItem('__jmVisto', JSON.stringify(V)); } catch (e) {}
    }
    const key = kind + '|' + why.slice(0, 80);
    if (lastBy[key] && now() - lastBy[key] < dedupMs) return; lastBy[key] = now();
    // OJO: el cartel no puede llevar palabras que el bot de caza (mv2) vigila (anti-bot, objeto, GOD, su nombre...): se paraba
    const label = { antibot: '🤖 aviso 60/30 s', god: '👑 staff', nombre: '🗣 te hablan', suelo: '📦 algo al lado ' + why.replace(/[^\d,-]/g, ''), persona: '👤 hay alguien', chat: '💬 te escriben', vip: '👑 VIP conectado', prueba: '🔔 prueba ok' }[kind];
    try { const H = JSON.parse(localStorage.getItem('__jmAlertasHist') || '[]'); H.push({ t: new Date().toLocaleString('es-ES'), kind, why: why.slice(0, 200) }); while (H.length > 150) H.shift(); localStorage.setItem('__jmAlertasHist', JSON.stringify(H)); } catch (e) {}
    A.list.push(label);
    if (!A.active || kind === 'antibot') A.active = { kind, t0: now() };
    render(); tone(A.active.kind);
    if (kind !== 'prueba' && kind !== 'persona' && kind !== 'chat' && kind !== 'vip') { try { window.dispatchEvent(new CustomEvent('jm-alerta', { detail: { kind, why } })); } catch (e) {} }   // el bot de larvas de Lady Flow se para al oírlo
  }
  every(() => { if (A.active) tone(A.active.kind); }, 2000);   // no para hasta que cierres el cartel

  /* ---------- TEXTOS (chat, consola, bocadillos, avisos del servidor) ---------- */
  let lastOwnChat = 0;
  const onKey = e => { if (e.isTrusted && e.key === 'Enter') lastOwnChat = now(); };
  document.addEventListener('keydown', onKey, true);

  function speakerOf(t) {
    const m = t.match(/^\s*(?:\d{1,2}:\d{2}\s+)?([^\[:]{2,40}?)\s*(\[\d+\])?\s*(?:says|whispers|yells|speaks)?\s*:/i);
    return m ? { name: m[1].trim(), player: !!m[2] } : null;
  }
  const inList = (n, L) => L.some(x => x.toLowerCase() === String(n || '').toLowerCase());

  function check(raw) {
    const t = String(raw || '').trim();
    if (!t || t.length > 300) return;
    if (/inmovilla|clic para quitar|posible control/i.test(t)) return;
    if (/reconnecting|you have been reconnected|MOTD:/i.test(t)) { window.__jmQuietUntil = now() + 60000; return; }   // carteles (los míos o los del bot de caza)
    if (SELF_LINE.test(t)) {                                       // lo que dice él (o el bot por él)
      const said = (t.match(/\b(?:says|whispers|yells)\s*:\s*(.*)$/i) || [])[1];
      if (said && !SPELL.test(said.trim())) lastOwnChat = now();   // hablando con un NPC (hi, trade, travel…): su respuesta no es alerta
      return;
    }
    if (AB.test(t)) { if (AB_T.test(t)) fire('antibot', t); return; }  // solo 60 s / 1 min y 30 s
    const sp = speakerOf(t);
    if (STAFF.test(t) && (sp ? STAFF.test(sp.name) : /says|whispers|yells/i.test(t))) { fire('god', t); return; }
    if (sp && (inList(sp.name, FRIENDS) || inList(sp.name, NPCS))) return;
    if (!(sp && sp.player) && /\{[a-z ]+\}|welcome on board|ask (me )?about|i can (take|bring) you|teleport you/i.test(t)) return;   // NPC (barqueros, Pemaret, Eremo…), también en bocadillo   // NPC (barqueros, Captain …): palabras entre llaves
    { const hm = t.match(/^\s*(\d{1,2}):(\d{2})/); if (hm) { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(), lm = +hm[1] * 60 + +hm[2]; if (((m - lm) + 1440) % 1440 > 2) return; } }   // líneas viejas que se repintan al reconectar
    if (!sp && PARTY.test(t)) return;   // v2.2.1: invitaciones y avisos de party, nunca
    if (sp && !sp.player && !battleNames().includes(sp.name.toLowerCase()) && !ME_RE.test(t.slice(t.indexOf(':') + 1))) return;   // NPC (habla sin [nivel] y no sale en Battle)
    if (sp && sp.player) {                                         // v2.1.0: un jugador escribe (menos spells)
      knowPlayer(sp.name);
      const said = t.slice(t.indexOf(':') + 1).trim();
      if (cfg.chat && said && !SPELL.test(said)) fire('chat', t, 60000);
      return;
    }
    if (now() - lastOwnChat < 30000) return;                       // respuesta de un NPC al que acaba de hablar
    const body = sp ? t.slice(t.indexOf(':') + 1) : t;
    if (ME_RE.test(body) || PRES.test(body)) fire('nombre', t, 20000);
  }

  const battleNames = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent).map(w => ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim().toLowerCase());
  // jugadores conocidos: los que han hablado con [nivel] (se guardan entre sesiones)
  let PLAYERS = new Set(); try { PLAYERS = new Set(JSON.parse(localStorage.getItem('__jmPlayers') || '[]')); } catch (e) {}
  function knowPlayer(n) { n = String(n || '').trim().toLowerCase(); if (!n || PLAYERS.has(n)) return; PLAYERS.add(n); try { localStorage.setItem('__jmPlayers', JSON.stringify([...PLAYERS].slice(-500))); } catch (e) {} }
  function isLabel(t) {
    if (!t || t.length > 30) return false;
    if (inList(t, ME)) return true;
    const names = [...document.querySelectorAll('#battle-window .battle-window-target-title')].map(e => e.textContent.trim().toLowerCase());
    return names.includes(t.toLowerCase()) || (STAFF.test(t) && !/says|:/.test(t));
  }
  const mo = new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'characterData') { check(m.target.textContent); continue; }
      for (const n of m.addedNodes) {
        const el = n.nodeType === 3 ? n.parentElement : n;
        if (!el || el === A.card || (A.card && A.card.contains(el))) continue;
        if (el.closest && el.closest('#mv2-panel')) continue;
        // si es la etiqueta de nombre de un bicho/jugador (sin texto dicho), no cuenta
        const t = String(n.textContent || '').trim();
        // etiqueta de nombre encima de un bicho/jugador: solo si el texto ES un nombre (el suyo o uno de Battle).
        // 13-11: "Hey Matadorr" / "I smell you" salían como bocadillo sin ':' y se tomaban por etiqueta → no avisaba
        if (el.closest && el.closest('#canvas-id') && isLabel(t)) {
          if (cfg.god && STAFF.test(t)) fire('god', 'en pantalla: ' + t, 300000);
          continue;
        }
        check(t);
      }
    }
  }); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); OBS.push(mo);

  const dumped = {};
  // v2.1.1: Chancellors de la lista VIP: verde = conectado, rojo = desconectado (se mira el color del nombre)
  const VIPST = {};
  every(() => {
    const els = [...document.querySelectorAll('div,span,li,td,p')].filter(e => e.offsetParent && !e.children.length && /^\s*chancellor [a-z' ]{2,30}\s*$/i.test(e.textContent || '') && !e.closest('#battle-window, #canvas-id'));
    for (const e of els) {
      const n = e.textContent.trim(), m = (getComputedStyle(e).color.match(/\d+/g) || []).map(Number); if (m.length < 3) continue;
      const on = m[1] > m[0] + 40 ? true : m[0] > m[1] + 40 ? false : null; if (on === null) continue;
      if (VIPST[n] === on) continue; const antes = VIPST[n]; VIPST[n] = on;
      if (on && cfg.vip) fire('vip', 'VIP conectado: ' + n, 60000);
      else if (!on && antes) { try { const H = JSON.parse(localStorage.getItem('__jmAlertasHist') || '[]'); H.push({ t: new Date().toLocaleString('es-ES'), kind: 'vip', why: 'VIP desconectado: ' + n }); while (H.length > 150) H.shift(); localStorage.setItem('__jmAlertasHist', JSON.stringify(H)); } catch (x) {} }
    }
  }, 5000);
  // aviso amarillo del servidor y GOD en la lista de Battle (por si no entra como nodo nuevo)
  every(() => {
    const e = document.getElementById('server-message');
    if (e && e.offsetParent !== null) check(e.textContent);
    if (cfg.god) for (const b of document.querySelectorAll('#battle-window .battle-window-target-title')) {
      const n = b.textContent.trim(); if (STAFF.test(n) && n.length < 40) fire('god', 'en Battle: ' + n, 300000);
    }
    // v2.1.0: jugador en Battle = sale con nivel, o ya ha hablado con [nivel] alguna vez
    for (const w of document.querySelectorAll('#battle-window .battle-window-target-wrapper')) {
      if (!w.offsetParent) continue;
      const n = ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim(); if (!n || n.length > 40) continue;
      const lvl = /\[\d{1,4}\]|\b(lv|lvl|level)\.?\s*\d+/i.test(w.textContent || '') || !!w.querySelector('[class*=skull],[class*=party],[class*=guild]');
      if (lvl) knowPlayer(n);
      if (inList(n, ME) || inList(n, FRIENDS) || inList(n, NPCS) || STAFF.test(n)) continue;
      if (!dumped[n] && Object.keys(dumped).length < 30) { dumped[n] = 1; try { const D = JSON.parse(localStorage.getItem('__jmBattleDump') || '{}'); D[n] = (w.outerHTML || '').slice(0, 600); localStorage.setItem('__jmBattleDump', JSON.stringify(D)); } catch (e) {} }
      if (cfg.persona && (lvl || PLAYERS.has(n.toLowerCase()))) fire('persona', 'en Battle: ' + n, 300000);
    }
  }, 1000);

  /* ---------- OBJETO TIRADO AL LADO ---------- */
  // Se compara la imagen de las 5x5 casillas de alrededor (el personaje siempre está en el centro).
  // Una casilla que cambia de golpe y se queda igual 2 s, sin bicho en ella ni al lado, con el personaje quieto = algo nuevo en el suelo.
  // Si cambian muchas a la vez = te has movido (o cambia la luz): se reinicia.
  const S = { c: null, cx: null, hist: [], seen: {}, moveAt: 0, lastTile: {}, mc: null, mcx: null, mprev: null };
  // ¿se ha movido? se compara el minimapa (en el desierto o en suelo liso la pantalla casi no cambia al andar)
  function minimapMoved() {
    const mm = document.getElementById('minimap'); if (!mm || !mm.width) return true;
    if (!S.mc) { S.mc = document.createElement('canvas'); S.mc.width = mm.width; S.mc.height = mm.height; S.mcx = S.mc.getContext('2d', { willReadFrequently: true }); }
    S.mcx.drawImage(mm, 0, 0); const d = S.mcx.getImageData(0, 0, S.mc.width, S.mc.height).data;
    const p = S.mprev; S.mprev = d; if (!p || p.length !== d.length) return true;
    let ch = 0, n = 0; for (let i = 0; i < d.length; i += 4 * 5) { n++; if (Math.abs(d[i] - p[i]) + Math.abs(d[i + 1] - p[i + 1]) + Math.abs(d[i + 2] - p[i + 2]) > 30) ch++; }
    return ch / n > 0.01;
  }
  function inGame() {
    const lw = document.getElementById('login-wrapper');
    return !(lw && lw.offsetParent) && !!document.querySelector('#health-bar');
  }
  function labelsRel() {
    const cw = document.getElementById('canvas-id'), s = document.getElementById('screen');
    if (!cw || !s) return [];
    const T = s.getBoundingClientRect().width / 15;
    const all = [...cw.querySelectorAll('div,span')].filter(e => !e.children.length && e.offsetParent && e.textContent.trim());
    const me = all.find(e => inList(e.textContent.trim(), ME)); if (!me) return [];
    const rm = me.getBoundingClientRect(), out = [];
    for (const e of all) {
      if (e === me) continue; const tx = e.textContent.trim();
      if (tx.length > 30 || /[:!?.]/.test(tx)) continue;
      const r = e.getBoundingClientRect();
      out.push({ dx: Math.round((r.x + r.width / 2 - rm.x - rm.width / 2) / T), dy: Math.round((r.y - rm.y) / T) });
    }
    return out;
  }
  // la imagen del juego (WebGL) solo se puede leer justo después de pintarse: se lee dentro de requestAnimationFrame
  every(() => { if (cfg.suelo && !document.hidden) requestAnimationFrame(sueloTick); else S.hist = []; }, 1000);
  function sueloTick() {
    try {
      if (!inGame()) { S.hist = []; return; }
      { const cn = document.querySelector('.character-select-row.selected .character-select-name'); if (cn && /^\s*Lady Flow\s*$/i.test(cn.textContent)) { S.hist = []; return; } }   // v2.0.6: en larvas da falsos (cuerpos/sangre): sin aviso de objeto para Lady Flow
      const sc = document.getElementById('screen'); if (!sc || !sc.width) return;
      if (!S.c) { S.c = document.createElement('canvas'); S.cx = S.c.getContext('2d', { willReadFrequently: true }); }
      const T = sc.width / 15, W = Math.round(T * 5);
      S.c.width = W; S.c.height = W;
      S.cx.drawImage(sc, 5 * T, 3 * T, T * 5, T * 5, 0, 0, W, W);
      const d = S.cx.getImageData(0, 0, W, W).data;
      let any = 0; for (let i = 0; i < d.length; i += 400) any |= d[i] | d[i + 1] | d[i + 2];
      if (!any) return;   // imagen en negro (no se ha podido leer este frame)
      const t = now();
      // con bichos en Battle (peleando) no se mira: cuerpos, charcos de slime, ondas de hydra… daban falsos avisos
      const mons = [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.id !== 'battle-window-target' && w.offsetParent);
      if (mons.length) { S.moveAt = t; S.seen = {}; S.hist = [d]; return; }
      if (minimapMoved()) { S.moveAt = t; S.seen = {}; S.hist = [d]; return; }
      const labs = labelsRel();
      for (const l of labs) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) S.seen[(l.dx + a) + ',' + (l.dy + b)] = t;
      const tt = W / 5;
      const diff = (A1, B1, tx, ty) => {
        let ch = 0, n = 0;
        for (let y = Math.floor(ty * tt + 2); y < (ty + 1) * tt - 2; y += 3) for (let x = Math.floor(tx * tt + 2); x < (tx + 1) * tt - 2; x += 3) {
          const i = (Math.floor(y) * W + Math.floor(x)) * 4; n++;
          if (Math.abs(A1[i] - B1[i]) + Math.abs(A1[i + 1] - B1[i + 1]) + Math.abs(A1[i + 2] - B1[i + 2]) > 90) ch++;
        }
        return n ? ch / n : 0;
      };
      const H = S.hist;
      if (H.length) {
        let moved = 0; const prev = H[H.length - 1];
        for (let ty = 0; ty < 5; ty++) for (let tx = 0; tx < 5; tx++) if ((tx !== 2 || ty !== 2) && diff(d, prev, tx, ty) > 0.18) moved++;
        if (moved >= 7) { S.moveAt = t; S.seen = {}; S.hist = [d]; return; }   // se ha movido la pantalla
      }
      H.push(d); if (H.length > 4) H.shift();
      if (H.length < 4 || t - S.moveAt < 5000) return;   // 5 s quieto como mínimo
      const [f0, f1, f2, f3] = H;   // f0 antes · f1 ya cambiado · f2 y f3 iguales a f1
      let nch = 0;
      for (let ty = 0; ty < 5; ty++) for (let tx = 0; tx < 5; tx++) if ((tx !== 2 || ty !== 2) && diff(f1, f0, tx, ty) > 0.1) nch++;
      if (nch > 2) return;   // un objeto tirado cambia 1 casilla (2 como mucho); más = luz, efectos, scroll…
      for (let ty = 0; ty < 5; ty++) for (let tx = 0; tx < 5; tx++) {
        const dx = tx - 2, dy = ty - 2; if (!dx && !dy) continue;
        const k = dx + ',' + dy;
        if (S.seen[k] && t - S.seen[k] < 600000) continue;          // bicho ahí o al lado (cuerpos, veneno…)
        if (diff(f1, f0, tx, ty) > 0.25 && diff(f2, f1, tx, ty) < 0.05 && diff(f3, f2, tx, ty) < 0.05 && diff(f3, f0, tx, ty) > 0.25) {
          if (S.lastTile[k] && t - S.lastTile[k] < 60000) continue;
          S.lastTile[k] = t;
          // v2.0.5: foto de antes y después (5x5 casillas alrededor) para saber QUÉ ha detectado
          try {
            const pic = arr => { const c = document.createElement('canvas'); c.width = W; c.height = W; const x = c.getContext('2d'); const im = x.createImageData(W, W); im.data.set(arr); x.putImageData(im, 0, 0); x.strokeStyle = '#ff0'; x.lineWidth = 2; x.strokeRect(tx * tt, ty * tt, tt, tt); return c.toDataURL('image/png'); };
            const f = { t: new Date().toLocaleString('es-ES'), casilla: k, antes: pic(f0), despues: pic(f3) };
            const L = JSON.parse(localStorage.getItem('__jmSueloFotos') || '[]'); L.push(f); while (L.length > 8) L.shift();
            localStorage.setItem('__jmSueloFotos', JSON.stringify(L));
          } catch (e) {}
          fire('suelo', 'casilla ' + k, 60000);
        }
      }
    } catch (e) {}
  }
  /* ---------- BOTONES 👤 💬 📜 (shadow DOM: los vigilantes que leen la página no ven sus textos) ---------- */
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:12px;bottom:64px;z-index:2147483646';
  const sh = host.attachShadow({ mode: 'closed' });
  sh.innerHTML = '<style>b{display:inline-block;margin-right:4px;padding:3px 7px;border-radius:6px;font:bold 12px system-ui;cursor:pointer;color:#fff;border:1px solid #fff8}.on{background:#2a7}.off{background:#666}#h{display:none;position:absolute;bottom:28px;left:0;width:420px;max-height:300px;overflow:auto;background:#111e;color:#ddd;font:11px/1.3 system-ui;padding:6px;border-radius:6px;white-space:pre-wrap}</style><b id=p></b><b id=c></b><b id=l class=off>📜</b><div id=h></div>';
  const pint = () => { for (const [id, k, tx] of [['p', 'persona', '👤 personas'], ['c', 'chat', '💬 chat']]) { const e = sh.getElementById(id); e.className = cfg[k] ? 'on' : 'off'; e.textContent = tx + (cfg[k] ? ' ON' : ' OFF'); } };
  const toggle = k => { cfg[k] = !cfg[k]; try { localStorage.setItem('__jmAlertasCfg', JSON.stringify(cfg)); } catch (e) {} pint(); };
  sh.getElementById('p').onclick = () => toggle('persona');
  sh.getElementById('c').onclick = () => toggle('chat');
  sh.getElementById('l').onclick = () => { const h = sh.getElementById('h'); if (h.style.display === 'block') { h.style.display = 'none'; return; } let H = []; try { H = JSON.parse(localStorage.getItem('__jmAlertasHist') || '[]'); } catch (e) {} h.textContent = H.slice().reverse().map(x => x.t + '  ' + x.kind + '  ' + x.why).join('\n') || '(nada todavía)'; h.style.display = 'block'; };
  pint(); document.body.appendChild(host);
  window.__jmAlertas = {
    ver: VER,
    stop() { IV.forEach(clearInterval); OBS.forEach(o => o.disconnect()); window.removeEventListener('message', onMsg); document.removeEventListener('keydown', onKey, true); silence(); if (A.card) A.card.remove(); host.remove(); try { ac && ac.close(); } catch (e) {} }
  };
})();
