'use strict';

/* =========================================================
   Запуск приложения
   ========================================================= */

function init() {
  initShell();
  preloadSamples();
  syncThemeControls();
  saveState();
  renderChrome();
  renderScreen();
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('keydown', handleKeyDown);
  window.addEventListener('resize', debounce(function () {
    if (ui.tab === 'home' && !quiz) {
      const firstPath = document.querySelector('.unit-path');
      if (firstPath && (Number(firstPath.dataset.scale) || 1) !== getPathScale()) {
        renderScreen();
        return;
      }
    }
    updatePathSVGs();
  }, 120));
  window.addEventListener('pageshow', function () { if (ui.tab === 'home' && !quiz) updatePathSVGs(); });
}
init();
