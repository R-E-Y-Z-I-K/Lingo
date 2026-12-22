'use strict';

/* =========================================================
   Модальные окна и тосты
   ========================================================= */

function openModal(kind) {
  sounds.modal();
  ui.modal = kind;
  ui.lastFocus = document.activeElement;
  let content = '';
  if (kind === 'quit') {
    content =
      '<div class="modal-art">' + mascotSvg('') + '<span class="modal-emoji" aria-hidden="true">🤔</span></div>' +
      '<h2 id="modal-title">Выйти из урока?</h2>' +
      '<p>Прогресс этой попытки не сохранится. Но ты всегда можешь начать заново — слова никуда не денутся!</p>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-blue" data-action="modal-close" data-autofocus>Остаться</button>' +
        '<button type="button" class="btn btn-gray" data-action="modal-confirm-exit">Выйти</button>' +
      '</div>';
  } else if (kind === 'hearts') {
    content =
      '<div class="modal-art">' + mascotSvg('') + '<span class="modal-emoji" aria-hidden="true">💔</span></div>' +
      '<h2 id="modal-title">Сердечки закончились</h2>' +
      '<p>Не переживай — ошибки случаются у всех. Восстанови запас сердечек и продолжим: это бесплатно.</p>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-gray" data-action="modal-confirm-exit">Выйти</button>' +
        '<button type="button" class="btn" data-action="restore-hearts" data-autofocus>Продолжить с 5 ❤️</button>' +
      '</div>';
  } else if (kind === 'reset') {
    content =
      '<div class="modal-art">' + mascotSvg('') + '<span class="modal-emoji" aria-hidden="true">🧹</span></div>' +
      '<h2 id="modal-title">Сбросить весь прогресс?</h2>' +
      '<p>XP, серия дней, достижения, отметки «Выучено» и избранные слова исчезнут. Это действие нельзя отменить.</p>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-gray" data-action="modal-close" data-autofocus>Отмена</button>' +
        '<button type="button" class="btn btn-red" data-action="modal-confirm-reset">Сбросить</button>' +
      '</div>';
  }
  const root = document.getElementById('modal-root');
  root.innerHTML = '<div class="modal-layer" data-action="modal-backdrop"><div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">' + content + '</div></div>';
  window.requestAnimationFrame(function () {
    const first = root.querySelector('[data-autofocus]') || root.querySelector('button');
    if (first) first.focus();
  });
}
function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root || !root.innerHTML) return;
  root.innerHTML = '';
  ui.modal = null;
  const previous = ui.lastFocus;
  ui.lastFocus = null;
  if (previous && document.contains(previous) && typeof previous.focus === 'function') {
    try { previous.focus({ preventScroll: true }); } catch (err) { previous.focus(); }
  }
}
function resetAllProgress() {
  try { window.localStorage.removeItem(STORAGE_KEY); } catch (err) { /* без сохранения */ }
  state = createDefaultState();
  ui.trainer = { direction: 'both', format: 'both', scope: 'all', count: 10 };
  ui.vocab = { search: '', filter: 'all', unit: 'all' };
  saveState();
  closeModal();
  sounds.clear();
  renderChrome();
  renderScreen();
  toast('Прогресс сброшен. Начинаем с чистого листа!', '✨');
}

function toast(message, emoji) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = (emoji ? '<span class="toast-emoji" aria-hidden="true">' + emoji + '</span>' : '') + '<span>' + escapeHtml(message) + '</span>';
  root.appendChild(el);
  while (root.children.length > 3) root.removeChild(root.firstElementChild);
  window.setTimeout(function () {
    el.classList.add('out');
    window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
  }, 2600);
}
