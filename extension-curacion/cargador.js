// Mete la curación en la página del juego y cada 3 min mira si hay versión nueva: si la hay, la cambia sola (sin F5).
(() => {
  let last = '';
  const inject = code => { const s = document.createElement('script'); s.textContent = code + '\n//# sourceURL=minibia-curacion.js'; (document.head || document.documentElement).appendChild(s); s.remove(); };
  const check = () => { try { chrome.runtime.sendMessage({ getCura: true }, r => { if (!r || !r.code || r.code === last) return; last = r.code; inject(r.code); }); } catch (e) {} };
  check(); setInterval(check, 180000);
})();
