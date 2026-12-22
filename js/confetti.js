'use strict';

/* =========================================================
   Конфетти
   ========================================================= */

function launchConfetti() {
  if (prefersReducedMotion()) return;
  const root = document.getElementById('confetti-root');
  if (!root) return;
  root.innerHTML = '';
  const colors = ['#58cc02', '#1cb0f6', '#ffc800', '#ff9600', '#ce82ff', '#ff6b8a', '#7ae12a', '#38bdf8'];
  for (let i = 0; i < 72; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    const size = 7 + Math.random() * 8;
    piece.style.cssText =
      'left:' + (Math.random() * 100).toFixed(2) + 'vw;' +
      'width:' + size.toFixed(1) + 'px;' +
      'height:' + (size * (0.7 + Math.random() * 1.15)).toFixed(1) + 'px;' +
      'background:' + colors[i % colors.length] + ';' +
      '--drift:' + ((Math.random() - 0.5) * 270).toFixed(1) + 'px;' +
      '--rot:' + (420 + Math.random() * 900).toFixed(0) + 'deg;' +
      '--dur:' + (2.3 + Math.random() * 1.7).toFixed(2) + 's;' +
      '--delay:' + (Math.random() * 0.55).toFixed(2) + 's;' +
      'border-radius:' + (Math.random() > 0.7 ? '50%' : '2px') + ';';
    root.appendChild(piece);
  }
  window.setTimeout(function () { if (root) root.innerHTML = ''; }, 4900);
}
