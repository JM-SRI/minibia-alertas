// LADY FLOW · PANEL + HUNT ANALYZER. La extension LadyFlowBot se baja este archivo de GitHub cada 3 min y lo mete en la pagina.
// No anda, no ataca y no cura: lee __LF (larvas_ladyflow.js) y __jmCura (curacion.js), les pasa los ajustes y lleva las cuentas.
// Va dentro de un shadow DOM para que los vigilantes de alertas.js y larvas_ladyflow.js, que leen los textos de la pagina, no lean el panel.
(() => {
  const VER = '1.0.1', YO = 'Lady Flow';
  if (window.__lfPanel && window.__lfPanel.stop) { try { window.__lfPanel.stop(); } catch (e) {} }
  const P = window.__lfPanel = { VER, err: null };
  const now = () => Date.now();
  const manda = m => window.postMessage({ __lfb: 'ext', ...m }, location.origin);
  let cfg = null, vers = {}, from = {}, sesiones = [];

  /* ---------- LECTURA DE LA PANTALLA ---------- */
  const bar = id => { const e = document.querySelector('#' + id + ' .percentage'), m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); return m ? { v: +m[1], max: +m[2] } : null; };
  const num = t => { const d = String(t).replace(/[.,\s]/g, ''); return /^\d+$/.test(d) ? +d : null; };
  const expDe = L => Math.round(50 / 3 * (L * L * L - 6 * L * L + 17 * L - 12));   // exp total para tener el nivel L
  // numero que va detras de una etiqueta («Experience» → 41,344,337), en el mismo texto o en los siguientes
  function detras(nodo, raiz) {
    const mio = nodo.nodeValue.match(/^\s*[a-z ]+:?\s*([\d.,]+)\s*$/i); if (mio) return num(mio[1]);
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); w.currentNode = nodo;
    for (let i = 0; i < 4; i++) { const n = w.nextNode(); if (!n) return null; const t = n.nodeValue.trim(); if (!t || t === ':') continue; return /^[\d.,\s]+$/.test(t) ? num(t) : null; }
    return null;
  }
  const busca = (raiz, re) => { const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.length < 40 && re.test(n.nodeValue) && detras(n, raiz) != null) return n; return null; };
  const RE_EXP = /^\s*experience:?\s*([\d.,]+)?\s*$/i, RE_LVL = /^\s*level:?\s*(\d+)?\s*$/i;
  const X = { e: null, l: null, t: 0 };
  function leeExp() {
    const vivo = n => n && n.isConnected;
    if (!vivo(X.e) && now() - X.t > 8000) { X.t = now(); X.e = busca(document.body, RE_EXP); X.l = null; }
    if (!vivo(X.e)) return null;
    const exp = detras(X.e, document.body); if (exp == null) return null;
    if (!vivo(X.l)) { const w = X.e.parentElement.closest('.window') || X.e.parentElement.parentElement; X.l = w ? busca(w, RE_LVL) : null; }
    let lvl = X.l ? detras(X.l, document.body) : null;
    if (lvl == null) { lvl = 1; while (lvl < 2000 && expDe(lvl + 1) <= exp) lvl++; }
    const falta = expDe(lvl) <= exp && exp < expDe(lvl + 1) ? expDe(lvl + 1) - exp : null;   // si la tabla no cuadra con su nivel, no se inventa
    return { exp, lvl, falta };
  }

  /* ---------- SESION DE CAZA ---------- */
  // sobrevive a un cambio en caliente del panel (window) y a un F5 de menos de 10 min (localStorage)
  const KS = '__lfSesion', HUECO = 600000;
  const nueva = () => ({ ini: now(), fin: now(), seg: 0, exp: 0, perd: 0, larvas: 0, otros: 0, fluid: 0, exura: 0, utani: 0, noway: 0, atasco: 0, vueltas: 0, lvl0: null, lvl: null, calor: {} });
  let s = null;
  try { const g = JSON.parse(localStorage.getItem(KS) || 'null'); if (g && now() - g.fin < HUECO) s = g; } catch (e) {}
  s = s || nueva();
  const vale = () => s.seg > 20 || s.larvas || s.exp;
  function guarda() { try { localStorage.setItem(KS, JSON.stringify(s)); } catch (e) {} if (vale()) manda({ t: 'ses', ses: s }); }
  function cierra() { guarda(); s = nueva(); base.exp = null; guarda(); manda({ t: 'dias' }); pinta(true); }
  const base = { exp: null, cura: null, curaObj: null, lf: null, heat: {}, laps: 0 };
  const porHora = v => s.seg >= 60 ? v / s.seg * 3600 : null;

  // muertes: cada «Loot of a larva: …». La misma linea sale en varios sitios a la vez y por partes: una por bicho cada 0,9 s.
  // Si entran muchas de golpe es el juego repintando el chat, no muertes
  const LOOT = /^\s*(?:\d{1,2}:\d{2}(?::\d{2})?\s+)?loot of (?:an? |the )?([a-z' ]+?)\s*(?::|$)/i, visto = {};
  const mo = new MutationObserver(list => {
    if (!cfg || !cfg.caza) return;
    const hits = [], cont = new Map();
    for (const r of list) for (const n of r.addedNodes) {
      const t = n.textContent; if (!t || t.length > 600) continue;
      const m = LOOT.exec(t); if (!m) continue;
      hits.push(m[1].toLowerCase()); cont.set(r.target, (cont.get(r.target) || 0) + 1);
    }
    if (!hits.length || Math.max(...cont.values()) > 3) return;
    for (const b of new Set(hits)) { if (now() - (visto[b] || 0) < 900) continue; visto[b] = now(); if (/larva/.test(b)) s.larvas++; else s.otros++; }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  const apunta = m => { if (/^atascado/.test(m)) s.atasco++; else if (/^no way/.test(m)) s.noway++; };
  function engancha(lf) {   // copia de caza nueva (arranque o cambio en caliente): se escucha su log desde el principio
    base.lf = lf; base.heat = {}; base.laps = 0; lf.log.forEach(l => apunta(l.replace(/^\S+ /, '')));
    const L0 = lf.L; lf.L = function (m) { try { apunta(String(m)); } catch (e) {} return L0.apply(this, arguments); };
  }
  function ajustaCura() {
    const c = window.__jmCura; if (!c || !c.CHARS || !cfg) return;
    const yo = c.CHARS[YO]; if (!yo) return;
    if (yo.fluid) yo.fluid.hpBelow = cfg.fluid; if (yo.exura) yo.exura.hpBelow = cfg.exura; if (yo.utani) yo.utani.manaAbove = cfg.utani;
    if (base.curaObj !== c) { base.curaObj = c; base.cura = { fluid: 0, exura: 0, utani: 0 }; }
    for (const k of ['fluid', 'exura', 'utani']) { const d = c.n[k] - base.cura[k]; if (d > 0) s[k] += d; base.cura[k] = c.n[k]; }
  }

  let ult = now(), tExp = 0, tG = now(), E = null;
  function tic() {
    const t = now(), dt = Math.min(5, (t - ult) / 1000); ult = t;
    ajustaCura();
    const lf = cfg && cfg.caza ? window.__LF : null, h = bar('health-bar');
    if (lf && lf !== base.lf) engancha(lf);
    const cazando = !!(lf && lf.worker && window.__LOC && window.__LOC.pos && h && h.v > 0 && !(lf.staffUntil > t));
    if (cazando) {
      if (t - s.fin > HUECO && vale()) cierra();      // llevaba mas de 10 min sin cazar: es otra sesion
      s.seg += dt; s.fin = t;
      const W = lf.walk || {};
      for (const i in lf.heat) { const d = lf.heat[i] - (base.heat[i] || 0); if (d > 0 && W.wp && W.wp[i]) { const k = W.wp[i].join(','); s.calor[k] = (s.calor[k] || 0) + d; } base.heat[i] = lf.heat[i]; }
      if (W.laps > base.laps) s.vueltas += W.laps - base.laps; base.laps = W.laps || 0;
    }
    if (t - tExp > 2000) {
      tExp = t; E = leeExp();
      if (E) {
        if (base.exp != null && cfg && cfg.caza) { const d = E.exp - base.exp; if (d > 0) s.exp += d; else if (d < 0) s.perd -= d; }
        base.exp = E.exp; if (s.lvl0 == null) s.lvl0 = E.lvl; s.lvl = E.lvl;
      }
    }
    P.ses = s; P.cazando = cazando; P.E = E;
    if (t - tG > 20000) { tG = t; guarda(); }
    const b = [...document.body.children].find(d => d.tagName === 'DIV' && d.style.display !== 'none' && /^LADY FLOW:/.test(d.textContent)); if (b) b.style.display = 'none';   // su cartelito: ya sale en el log del panel
    if (!document.hidden) pinta();
  }

  /* ---------- PANEL ---------- */
  const host = document.createElement('div'); host.id = 'lf-panel';
  host.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483000';
  const R = host.attachShadow({ mode: 'open' });
  R.innerHTML = `<style>
*{box-sizing:border-box}#p{width:236px;background:rgba(12,14,18,.94);color:#ddd;font:11px/1.4 system-ui,sans-serif;border:1px solid #39404d;border-radius:7px;padding:6px 7px;user-select:none}
button{font:inherit;color:#ddd;background:#262c37;border:1px solid #444d5c;border-radius:4px;padding:2px 5px;cursor:pointer}button:hover{background:#343c4a}
.r{display:flex;gap:4px;align-items:center}.r>button{flex:1}#min{flex:none;width:20px;padding:0}.sp{justify-content:space-between}b{color:#fff}.d{color:#8b94a3}.m{margin-top:5px}
button.on{background:#1d5a33;border-color:#2f8a50;color:#fff}button.off{background:#5d2222;border-color:#8f3838;color:#fff}button.sel{background:#3b4658;color:#fff}
.b{position:relative;height:13px;background:#222833;border-radius:3px;overflow:hidden;flex:1;text-align:center;font-size:10px;line-height:13px}.b i{position:absolute;left:0;top:0;bottom:0}.b span{position:relative;color:#fff}
#g{display:grid;grid-template-columns:1fr 1fr;gap:1px 8px}#log div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:10px/1.45 monospace}
table{width:100%;border-collapse:collapse;font-size:10px}td,th{text-align:right;padding:0 2px;font-weight:normal}td:first-child,th:first-child{text-align:left}th{color:#8b94a3}
canvas{display:block;width:100%;background:#0a0c10;border-radius:4px}#av{color:#ffcf5c}#av:empty{display:none}.st button{flex:none;width:20px;padding:1px 0}.st b{width:30px;text-align:center}#ds{max-height:150px;overflow:auto}
</style><div id="p">
<div class="r sp"><span><b>LADY FLOW</b> <span class="d" id="ver"></span></span><button id="min" title="plegar">–</button></div>
<div class="r m"><button id="caza"></button><button id="cura"></button><button id="go">Seguir ya</button><button id="viva" title="Comparte esta pestaña consigo misma: así Chrome la sigue pintando aunque la tapes (lo mismo que hace Matadorr)">Tapada</button></div>
<div id="av" class="m"></div>
<div id="cuerpo">
<div class="r m"><div class="b"><i id="hi" style="background:#a32d2d"></i><span id="ht"></span></div><div class="b"><i id="mi" style="background:#2a4fa8"></i><span id="mt"></span></div></div>
<div id="g" class="m"></div>
<div class="r m" id="tabs"><button data-t="ruta">Ruta</button><button data-t="cura">Cura</button><button data-t="log">Log</button><button data-t="dias">Días</button></div>
<div class="m" id="ruta"><div id="rt"></div><canvas id="cv" width="440" height="260" class="m"></canvas><div id="top" class="d"></div></div>
<div class="m" id="vcura"><div id="ct"></div><div id="um"></div><div class="d">Los cambios se guardan solos</div></div>
<div class="m" id="log"></div>
<div class="m" id="dias"><div id="ds"></div><div class="r m"><button id="nueva">Cerrar sesión y empezar otra</button></div></div>
</div></div>`;
  const $ = id => R.getElementById(id);
  // nada de lo que se pulse en el panel llega al juego, ni le quita el teclado
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'wheel', 'contextmenu']) host.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'mousedown') e.preventDefault(); });
  const cambia = o => { if (!cfg) return; cfg = { ...cfg, ...o }; ajustaCura(); manda({ t: 'cfg', cfg }); pinta(true); };
  $('caza').onclick = () => cambia({ caza: !cfg.caza });
  $('cura').onclick = () => cambia({ cura: !cfg.cura });
  // 16-12: con la ventana tapada Chrome deja de pintar el juego y Lady va a tirones. Una pestaña que se está compartiendo se sigue pintando:
  // se comparte consigo misma (Chrome pregunta: "esta pestaña" → Compartir) y se guarda en window para que un cambio en caliente no la corte.
  const vivaOn = () => { const v = window.__lfViva; return !!(v && v.getVideoTracks().some(t => t.readyState === 'live')); };
  const vivaPinta = () => { const b = $('viva'); if (b) { b.textContent = vivaOn() ? 'Tapada ✓' : 'Tapada ✗'; b.style.background = vivaOn() ? '#1f6f3a' : '#7a1f1f'; } };
  $('viva').onclick = async () => {
    if (vivaOn()) { vivaPinta(); return; }
    try {
      const st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 5 }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude' });
      window.__lfViva = st;
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = st;
      v.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:0;top:0'; document.documentElement.appendChild(v); v.play().catch(() => {});
      st.getVideoTracks()[0].addEventListener('ended', () => { window.__lfViva = null; v.remove(); vivaPinta(); });
    } catch (e) {}
    vivaPinta();
  };
  const vivaIv = setInterval(vivaPinta, 3000); vivaPinta();
  $('go').onclick = () => { const l = window.__LF; if (l && l.go) l.go(); pinta(true); };
  $('min').onclick = () => cambia({ min: !cfg.min });
  $('nueva').onclick = cierra;
  $('tabs').onclick = e => { const t = e.target.dataset.t; if (!t) return; cambia({ tab: t }); if (t === 'dias') { guarda(); setTimeout(() => manda({ t: 'dias' }), 150); } };
  const UM = [['fluid', 'Fluid F2 · vida <', 5], ['exura', 'Exura F3 · vida <', 5], ['utani', 'Utani F4 · maná >', 5]];
  for (const [k, txt, p] of UM) {
    const d = document.createElement('div'); d.className = 'r sp st m';
    d.innerHTML = `<span style="flex:1">${txt}</span><button>−</button><b></b><button>+</button>`;
    const [a, b] = d.querySelectorAll('button'); d.querySelector('b').id = 'u-' + k;
    const pon = x => { const m = bar(k === 'utani' ? 'mana-bar' : 'health-bar'); cambia({ [k]: Math.max(5, Math.min(m && m.max > 5 ? m.max : 9999, cfg[k] + x)) }); };
    a.onclick = () => pon(-p); b.onclick = () => pon(p); $('um').append(d);
  }
  const n = v => v == null ? '?' : Math.round(v).toLocaleString('es-ES');
  const hm = x => { const m = Math.floor(x / 60); return m >= 60 ? Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0') : m + 'm' + String(Math.floor(x % 60)).padStart(2, '0'); };
  const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  const filas = (id, L) => { const e = $(id), h = L.map(([a, b]) => `<span class="d">${a}</span> <b>${b}</b>`).map(x => `<div>${x}</div>`).join(''); if (e.__h !== h) { e.__h = h; e.innerHTML = h; } };
  const seguro = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  let fondo = null, fondoDe = null;
  function mapa() {
    const lf = window.__LF, W = lf && lf.walk, L = window.__LOC, c = $('cv'), g = c.getContext('2d');
    if (!cfg.caza || !W || !W.wp || !W.wp.length) { g.clearRect(0, 0, c.width, c.height); set('top', 'Sin ruta todavía'); return; }
    const xs = W.wp.map(p => p[0]), ys = W.wp.map(p => p[1]), x0 = Math.min(...xs) - 6, x1 = Math.max(...xs) + 7, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 6;
    const k = Math.min(c.width / (x1 - x0), c.height / (y1 - y0)), ox = (c.width - k * (x1 - x0)) / 2, oy = (c.height - k * (y1 - y0)) / 2;
    if (fondoDe !== W.wp) {   // el suelo de la cueva se pinta una vez por ruta
      fondoDe = W.wp; fondo = document.createElement('canvas'); fondo.width = c.width; fondo.height = c.height; const f = fondo.getContext('2d'); f.fillStyle = '#2b313c';
      for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) { const q = L.px(x, y, 8); if (q === 0x996633 || q === 0x999999) f.fillRect(ox + (x - x0) * k, oy + (y - y0) * k, k + .5, k + .5); }
    }
    g.clearRect(0, 0, c.width, c.height); g.drawImage(fondo, 0, 0);
    const PX = (x, y) => [ox + (x - x0 + .5) * k, oy + (y - y0 + .5) * k], disco = (x, y, r, col) => { const [a, b] = PX(x, y); g.beginPath(); g.arc(a, b, r, 0, 7); g.fillStyle = col; g.fill(); };
    const v = W.wp.map((p, i) => lf.heat[i] || 0), mx = Math.max(1, ...v);
    W.wp.forEach((p, i) => { const q = v[i] / mx; disco(p[0], p[1], v[i] ? 6 + 5 * q : 4, v[i] ? `hsl(${55 - 55 * q} 95% ${48 + 8 * q}%)` : '#566072');
      if (i === W.i) { const [a, b] = PX(p[0], p[1]); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(a, b, 14, 0, 7); g.stroke(); } });
    if (L.pos) disco(L.pos.x, L.pos.y, 5, '#5cf27f');
    const top = v.map((q, i) => [q, i + 1]).filter(a => a[0]).sort((a, b) => b[0] - a[0]).slice(0, 5).map(a => 'p' + a[1] + ': ' + a[0]).join(' · ');
    set('top', top ? 'Más salen en ' + top : 'Aún no ha salido ninguna');
  }
  function pintaDias() {
    const L = [s, ...sesiones.filter(x => x.ini !== s.ini)].filter(x => x.seg > 20 || x.larvas), D = new Map();
    const fd = t => new Date(t).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }), fh = t => new Date(t).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    for (const x of L) { const k = fd(x.ini), d = D.get(k) || { seg: 0, exp: 0, larvas: 0, c: 0 }; d.seg += x.seg; d.exp += x.exp; d.larvas += x.larvas; d.c += x.fluid; D.set(k, d); }
    const fila = (t, x, c, tt) => `<tr title="${tt || ''}"><td>${t}</td><td>${hm(x.seg)}</td><td>${n(x.exp)}</td><td>${x.seg >= 60 ? n(x.exp / x.seg * 3600) : '…'}</td><td>${x.larvas}</td><td>${c}</td></tr>`;
    const cab = t => `<tr><th>${t}</th><th>tiempo</th><th>exp</th><th>exp/h</th><th>larv</th><th>fluid</th></tr>`;
    const h = '<table>' + cab('Día') + [...D].slice(0, 14).map(([k, d]) => fila(k, d, d.c)).join('') + cab('Sesión') + L.slice(0, 30).map(x => fila(fd(x.ini) + ' ' + fh(x.ini), x, x.fluid, `${fh(x.ini)}–${fh(x.fin)} · exuras ${x.exura} · utanis ${x.utani} · vueltas ${x.vueltas} · atascos ${x.atasco} · no way ${x.noway}`)).join('') + '</table>';
    const e = $('ds'); if (e.__h !== h) { e.__h = h; e.innerHTML = h; }
  }
  function pinta() {
    if (!host.isConnected) document.body.appendChild(host);
    if (!cfg) return;
    const lf = cfg.caza ? window.__LF : null, t = now(), h = bar('health-bar'), m = bar('mana-bar');
    for (const [k, x] of [['caza', 'Caza'], ['cura', 'Cura']]) { set(k, x + (cfg[k] ? ' ON' : ' OFF')); const c = cfg[k] ? 'on' : 'off'; if ($(k).className !== c) $(k).className = c; }
    set('ver', 'v' + VER); $('ver').title = 'caza ' + (vers.larvas || '–') + ' (' + (from.larvas || '–') + ') · cura ' + (vers.cura || '–') + ' · alertas ' + (vers.alertas || '–');
    const q = lf && lf.staffUntil > t ? Math.ceil((lf.staffUntil - t) / 1000) : 0;
    set('av', q ? 'Quieto por una alerta: ' + q + ' s' : lf && lf.worker && !(window.__LOC && window.__LOC.pos) ? 'Fuera de la cueva: entra y pulsa Caza OFF y ON' : !E ? 'Abre la ventana Skills para contar la exp' : '');
    set('min', cfg.min ? '+' : '–'); $('cuerpo').style.display = cfg.min ? 'none' : ''; if (cfg.min) return;
    for (const [i, x, b] of [['hi', 'ht', h], ['mi', 'mt', m]]) { $(i).style.width = b && b.max ? 100 * b.v / b.max + '%' : '0'; set(x, b ? b.v + ' / ' + b.max : '?'); }
    const ph = porHora(s.exp);
    filas('g', [['Exp/h', E ? (ph == null ? '…' : n(ph)) : '?'], ['Larvas', s.larvas + (s.otros ? ' +' + s.otros : '')], ['Exp', E ? n(s.exp) : '?'], ['Cazando', hm(s.seg)], ['Nivel', E ? E.lvl : '?'], ['Faltan', E ? n(E.falta) : '?']]);
    for (const [k, id] of [['ruta', 'ruta'], ['cura', 'vcura'], ['log', 'log'], ['dias', 'dias']]) $(id).style.display = cfg.tab === k ? '' : 'none';
    for (const b of $('tabs').children) { const c = b.dataset.t === cfg.tab ? 'sel' : ''; if (b.className !== c) b.className = c; }
    if (cfg.tab === 'ruta') { const W = lf && lf.walk; filas('rt', [['Vuelta', (W ? W.laps + 1 : '–') + ' · punto ' + (W && W.wp.length ? W.i + 1 + '/' + W.wp.length : '–')], ['No way', s.noway + ' · atascos ' + s.atasco]]); mapa(); }
    if (cfg.tab === 'cura') { filas('ct', [['Fluids', s.fluid + ' · exuras ' + s.exura + ' · utanis ' + s.utani]]); for (const [k] of UM) set('u-' + k, String(cfg[k])); }
    if (cfg.tab === 'log') { const e = $('log'), H = (lf ? lf.log.slice(-10) : ['caza apagada']).map(l => '<div title="' + seguro(l).replace(/"/g, '&quot;') + '">' + seguro(l) + '</div>').join(''); if (e.__h !== H) { e.__h = H; e.innerHTML = H; } }
    if (cfg.tab === 'dias') pintaDias();
  }

  /* ---------- ARRANQUE ---------- */
  const onMsg = ev => {
    const m = ev.data; if (ev.source !== window || !m || m.__lfb !== 'pag') return;
    if (m.t === 'cfg') { cfg = { ...m.cfg }; vers = m.vers || {}; from = m.from || {}; ajustaCura(); pinta(); }
    if (m.t === 'ses') { sesiones = m.ses || []; pinta(); }
  };
  window.addEventListener('message', onMsg);
  window.addEventListener('pagehide', guarda);
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),1000)'], { type: 'text/javascript' })));   // sigue con la ventana minimizada
  w.onmessage = () => { try { tic(); } catch (e) { P.err = String(e && e.stack || e); } };
  P.stop = () => { clearInterval(vivaIv); w.terminate(); mo.disconnect(); window.removeEventListener('message', onMsg); window.removeEventListener('pagehide', guarda); guarda(); host.remove(); };
  manda({ t: 'hola' });
})();
