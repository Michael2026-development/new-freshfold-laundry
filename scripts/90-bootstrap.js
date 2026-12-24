/* Freshfold Laundry — Refresh ScrollTrigger after fonts and images settle */
(() => {
  const {fontsReady} = window.FF;
  let loaded = document.readyState === 'complete';
  addEventListener('load', () => { loaded = true; if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  if (fontsReady) fontsReady.then(() => { if (loaded && window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
