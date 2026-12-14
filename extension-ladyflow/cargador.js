// LADY FLOW · CARGADOR. Mira quien esta logueado y, solo si es Lady Flow, mete en la pagina alertas + cura + caza + panel.
// Cada 3 min pregunta si hay version nueva en GitHub y cambia en caliente solo el fichero que haya cambiado (sin F5).
// Tambien es el puente con chrome.storage: ajustes (cfg) y sesiones de caza (ses:<inicio>).
(() => {
  const YO = 'Lady Flow';
  const DEF = { caza: true, cura: true, fluid: 100, exura: 150, utani: 85, min: false, tab: 'ruta' };
  const SEL = '.character-select-row.selected .character-select-name';
  const STOP = { larvas: '__LF', cura: '__jmCura', alertas: '__jmAlertas', panel: '__lfPanel' };
  let cfg = { ...DEF }, codes = null, from = {}, dentro = {}, activo = false, pidiendo = false, muerto = false;
  const ID = Math.random().toString(36).slice(2), IV = [];

// Chrome no deja meter un <script> desde aqui (CSP de las extensiones): lo mete background.js en el mundo de la pagina, igual que hace el cargador de Matadorr
  const mete = txt => { try { chrome.runtime.sendMessage({ mete: txt }, () => void chrome.runtime.lastError); } catch (e) {} };
  const ver = k => { const c = dentro[k] || ''; return (c.match(/@version\s+([\d.]+)/) || c.match(/const VER = '([^']+)'/) || [])[1] || ''; };
  const dile = m => window.postMessage({ __lfb: 'pag', ...m }, location.origin);
  const estado = () => dile({ t: 'cfg', cfg, vers: { larvas: ver('larvas'), cura: ver('cura'), alertas: ver('alertas'), panel: ver('panel') }, from });

  // parar de verdad: si se apaga mientras la caza aun esta arrancando, el Worker que cree despues nace muerto
  const FUERA = "try{var __s=window.__LF;if(__s){if(__s.stop)__s.stop();Object.defineProperty(__s,'worker',{configurable:true,get:function(){return {}},set:function(w){w.terminate()}});window.__LF=null}}catch(e){}";

  function inyecta(k) {
    if (!codes || !codes[k] || dentro[k] === codes[k]) return;
    // un cambio en caliente de la caza no puede acortar el QUIETO que hubiera en marcha
    const q = k === 'larvas' ? ['var __q=(window.__LF&&window.__LF.staffUntil)||0;' + FUERA + '\n', '\n;if(window.__LF&&__q>Date.now())window.__LF.staffUntil=__q;'] : ['', ''];
    dentro[k] = codes[k];
    mete(q[0] + codes[k] + q[1] + '\n//# sourceURL=ladyflow-' + k + '.js');
  }
  function quita(k) { if (!dentro[k]) return; delete dentro[k]; mete(k === 'larvas' ? FUERA : 'try{window.' + STOP[k] + '&&window.' + STOP[k] + '.stop()}catch(e){}'); }
  function pon() {
    if (!activo || !codes) return;
    inyecta('alertas'); inyecta('panel'); estado();          // el panel primero: la cura nace ya con SUS umbrales
    cfg.cura ? inyecta('cura') : quita('cura');
    cfg.caza ? inyecta('larvas') : quita('larvas');
    estado();
  }
  function pide() {
    if (pidiendo || muerto) return; pidiendo = true;
    try { chrome.runtime.sendMessage({ getCodes: true }, r => { pidiendo = false; if (chrome.runtime.lastError || !r || !r.codes) return; codes = r.codes; from = r.from; pon(); }); }
    catch (e) { pidiendo = false; }
  }
  const vida = () => { const e = document.querySelector('#health-bar .percentage'), m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); return m ? +m[1] : 0; };
  function mira() {
    const e = document.querySelector(SEL), n = e ? e.textContent.trim() : '';
    if (!activo && n === YO && vida() > 0) { activo = true; codes ? pon() : pide(); }
    else if (activo && n && n !== YO) { activo = false; for (const k of ['larvas', 'cura', 'alertas', 'panel']) quita(k); }   // otro personaje: fuera todo
  }

  async function dias() {
    const all = await chrome.storage.local.get(null);
    dile({ t: 'ses', ses: Object.keys(all).filter(k => k.startsWith('ses:')).map(k => all[k]).sort((a, b) => b.ini - a.ini).slice(0, 400) });
  }
  const onMsg = ev => {
    const m = ev.data; if (ev.source !== window || !m || m.__lfb !== 'ext') return;
    if (m.t === 'hola') { if (activo) { estado(); dias().catch(() => {}); } }
    if (m.t === 'cfg' && m.cfg) {
      for (const k in DEF) if (typeof m.cfg[k] === typeof DEF[k]) cfg[k] = m.cfg[k];
      chrome.storage.local.set({ cfg }).catch(() => {}); pon();
    }
    if (m.t === 'ses' && m.ses && m.ses.ini) chrome.storage.local.set({ ['ses:' + m.ses.ini]: m.ses }).catch(() => {});
    if (m.t === 'dias') dias().catch(() => {});
  };
  // si se recarga la extension entra un cargador nuevo: este se aparta (sin apagar nada, lo releva el nuevo)
  const onNuevo = e => { if (e.detail === ID) return; muerto = true; IV.forEach(clearInterval); window.removeEventListener('message', onMsg); window.removeEventListener('lfb-cargador', onNuevo); };
  window.dispatchEvent(new CustomEvent('lfb-cargador', { detail: ID }));
  window.addEventListener('lfb-cargador', onNuevo);
  window.addEventListener('message', onMsg);
  chrome.storage.local.get('cfg').then(s => {
    cfg = { ...DEF, ...(s.cfg || {}) };
    if (muerto) return;
    mira(); IV.push(setInterval(mira, 1500), setInterval(() => { if (activo) pide(); }, 180000));
  });
})();
