// Baja de GitHub los 4 ficheros de Lady Flow. Si GitHub falla: la ultima copia buena guardada; y si no hay, la que viene en la extension.
// Una sola llamada a la API por vuelta (el limite sin cuenta es 60/hora por IP, y la de la VPN se comparte): pide el commit
// de main y solo si ha cambiado baja los ficheros, todos del mismo commit.
const REPO = 'JM-SRI/minibia-alertas';
const FILES = {
  larvas: ['larvas_ladyflow.js', '__LF'],
  cura: ['curacion.js', '__jmCura'],
  alertas: ['alertas.js', '__jmAlertas'],
  panel: ['panel_ladyflow.js', '__lfPanel'],
};
// entero (no cortado a medias) y el fichero que toca
const ok = (k, t) => typeof t === 'string' && t.length > 500 && t.includes(FILES[k][1]) && /\}\)\(\);?\s*$/.test(t);
const baja = async (url, h) => { const r = await fetch(url, { headers: h || {}, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); };

async function getCodes() {
  const s = await chrome.storage.local.get(['codes', 'sha']);
  const codes = s.codes || {}, from = {};
  let sha = '';
  try { const t = (await baja('https://api.github.com/repos/' + REPO + '/commits/main', { Accept: 'application/vnd.github.sha' })).trim(); if (/^[0-9a-f]{40}$/.test(t)) sha = t; } catch (e) {}
  const nuevo = {}; let todos = true;
  await Promise.all(Object.keys(FILES).map(async k => {
    if (sha && sha === s.sha && ok(k, codes[k])) { nuevo[k] = codes[k]; from[k] = 'github'; return; }
    try {
      const t = await baja('https://raw.githubusercontent.com/' + REPO + '/' + (sha || 'main') + '/' + FILES[k][0] + (sha ? '' : '?t=' + Date.now()));
      if (ok(k, t)) { nuevo[k] = t; from[k] = 'github'; return; }
    } catch (e) {}
    todos = false;
    if (ok(k, codes[k])) { nuevo[k] = codes[k]; from[k] = 'guardada'; return; }
    nuevo[k] = await (await fetch(chrome.runtime.getURL(FILES[k][0]))).text(); from[k] = 'extension';
  }));
  const guardar = {}; for (const k in nuevo) if (from[k] !== 'extension') guardar[k] = nuevo[k];
  await chrome.storage.local.set({ codes: guardar, sha: todos ? sha : '' });
  return { codes: nuevo, from };
}
let cola = Promise.resolve();   // en fila: el orden de meter y quitar importa
chrome.runtime.onMessage.addListener((m, de, reply) => {
  if (m && typeof m.mete === 'string' && de.tab) {
    cola = cola.then(() => chrome.scripting.executeScript({ target: { tabId: de.tab.id }, world: 'MAIN', args: [m.mete], func: c => { (0, eval)(c); } })).catch(() => {}).then(() => reply(true));
    return true;
  }
  if (m && m.getCodes) { getCodes().then(reply, e => reply({ error: String(e) })); return true; }
});

// al recargar la extension se mete sola en la pestaña del juego ya abierta, sin F5 (como en MatadorrBot)
chrome.runtime.onInstalled.addListener(async () => {
  try {
    const tabs = await chrome.tabs.query({ url: ['https://minibia.com/play*', 'https://www.minibia.com/play*'] });
    for (const t of tabs) await chrome.scripting.executeScript({ target: { tabId: t.id }, files: ['cargador.js'] }).catch(() => {});
  } catch (e) {}
});
