// Minibia SEGUIR JM — v2.0.0 (19-12-2026, CEO: «guárdame lo de cazar dragones para otro día; valores de scarabs toda la noche»).
// APAGADO: no sigue, no pega, no tira HMM, no graba, no mata la caza de larvas. La versión de dragones está guardada en
// Downloads\Minibia_dragones_guardado\seguir_dragones_1.7.2.js. Solo quita la pausa que dejó el modo dragón en Lady (una vez).
(() => {
  const VER = '2.0.0';
  if (window.__jmSeguir && window.__jmSeguir.stop) { try { window.__jmSeguir.stop(); } catch (e) {} }
  const S = window.__jmSeguir = { VER, stop() {} };
  try { if (!localStorage.getItem('__jmNocheOk')) { localStorage.setItem('__ladyflow_paused', '0'); localStorage.setItem('__jmNocheOk', '1'); } } catch (e) {}
  console.log('[Minibia Seguir JM] v' + VER + ' apagado (modo scarabs)');
})();
