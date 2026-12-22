'use strict';

/* =========================================================
   Каркас: сайдбар, верхняя панель, мобильная навигация
   ========================================================= */

const NAV_ITEMS = [
  { tab: 'home', label: 'Учиться', icon: 'home' },
  { tab: 'trainer', label: 'Тренажёр', icon: 'trainer' },
  { tab: 'vocab', label: 'Словарь', icon: 'book' },
  { tab: 'profile', label: 'Профиль', icon: 'profile' }
];
const TAB_TITLES = { home: 'Учиться', trainer: 'Тренажёр', vocab: 'Словарь', profile: 'Профиль' };

function initShell() {
  const navHtml = NAV_ITEMS.map(function (item) {
    return '<button type="button" class="nav-btn" data-action="nav" data-tab="' + item.tab + '">' + icon(item.icon) + '<span>' + item.label + '</span></button>';
  }).join('');
  const brandMark = '<span class="brand-mark">' + mascotSvg('') + '</span>';
  document.getElementById('app-shell').innerHTML =
    '<aside class="sidebar">' +
      '<button type="button" class="brand" data-action="nav" data-tab="home" aria-label="Лекси — на главную">' +
        brandMark + '<span class="brand-word">лекси</span><span class="brand-tag">EN</span>' +
      '</button>' +
      '<nav class="side-nav" aria-label="Основная навигация">' + navHtml + '</nav>' +
      '<div class="sidebar-spacer"></div>' +
      '<div class="goal-card">' +
        '<div class="goal-ring" id="goal-ring"><span id="goal-ring-text">0%</span></div>' +
        '<div class="goal-info"><strong>Цель дня</strong><span id="goal-text">0 / ' + DAILY_GOAL + ' XP</span></div>' +
      '</div>' +
      '<div class="sidebar-foot"><div class="sidebar-tools">' +
        '<button type="button" class="theme-side-btn" data-action="toggle-theme" aria-label="Переключить тему"></button>' +
        '<button type="button" class="sound-btn" id="sound-toggle" data-action="toggle-sound"></button>' +
      '</div></div>' +
    '</aside>' +
    '<div class="app-column">' +
      '<header class="topbar">' +
        '<div class="topbar-left">' +
          '<button type="button" class="brand mobile-brand" data-action="nav" data-tab="home" aria-label="Лекси — на главную">' +
            brandMark + '<span class="brand-word">лекси</span><span class="brand-tag">EN</span>' +
          '</button>' +
          '<div class="topbar-title" id="topbar-title">Учиться</div>' +
        '</div>' +
        '<div class="topbar-stats" aria-label="Твои показатели">' +
          '<button type="button" class="icon-btn theme-toggle" data-action="toggle-theme" aria-label="Переключить тему"></button>' +
          '<div class="stat-pill streak" title="Серия дней"><span class="stat-ico">🔥</span><span data-stat="streak">0</span><span class="stat-label" data-stat-label="streak">дней</span></div>' +
          '<div class="stat-pill xp" title="Опыт"><span class="stat-ico">⚡</span><span data-stat="xp">0</span><span class="stat-label">XP</span></div>' +
          '<div class="stat-pill hearts" id="top-hearts" title="Сердечки"><span class="stat-ico">❤️</span><span data-stat="hearts">5</span></div>' +
        '</div>' +
      '</header>' +
      '<main class="app-main" id="app-main"></main>' +
    '</div>' +
    '<nav class="mobile-nav" aria-label="Мобильная навигация">' + navHtml + '</nav>';
}

function renderChrome() {
  document.querySelectorAll('.nav-btn[data-tab]').forEach(function (btn) {
    const active = btn.dataset.tab === ui.tab;
    btn.classList.toggle('active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  const title = document.getElementById('topbar-title');
  if (title) title.textContent = TAB_TITLES[ui.tab] || 'Учиться';
  const streakEl = document.querySelector('[data-stat="streak"]');
  if (streakEl) streakEl.textContent = state.streak;
  const streakLabel = document.querySelector('[data-stat-label="streak"]');
  if (streakLabel) streakLabel.textContent = plural(state.streak, ['день', 'дня', 'дней']);
  const xpEl = document.querySelector('[data-stat="xp"]');
  if (xpEl) xpEl.textContent = state.xp;
  const heartsEl = document.querySelector('[data-stat="hearts"]');
  if (heartsEl) heartsEl.textContent = state.hearts;
  const todayXp = Math.max(0, Number(getDaily().xp) || 0);
  const pct = Math.min(100, Math.round((todayXp / DAILY_GOAL) * 100));
  const ring = document.getElementById('goal-ring');
  if (ring) ring.style.setProperty('--pct', pct);
  const ringText = document.getElementById('goal-ring-text');
  if (ringText) ringText.textContent = pct + '%';
  const goalText = document.getElementById('goal-text');
  if (goalText) {
    if (todayXp >= DAILY_GOAL) {
      goalText.textContent = 'Цель достигнута!';
      goalText.classList.add('goal-done');
    } else {
      goalText.textContent = todayXp + ' / ' + DAILY_GOAL + ' XP';
      goalText.classList.remove('goal-done');
    }
  }
  const soundBtn = document.getElementById('sound-toggle');
  if (soundBtn) soundBtn.innerHTML = icon(state.sound ? 'volume' : 'mute') + '<span>Звук ' + (state.sound ? 'включён' : 'выключен') + '</span>';
  syncThemeControls();
}

function renderScreen() {
  const main = document.getElementById('app-main');
  if (!main) return;
  if (ui.tab === 'home') {
    main.innerHTML = renderHome();
    window.requestAnimationFrame(updatePathSVGs);
  } else if (ui.tab === 'trainer') {
    main.innerHTML = renderTrainer();
  } else if (ui.tab === 'vocab') {
    main.innerHTML = renderVocab();
  } else {
    main.innerHTML = renderProfile();
  }
}

function navigate(tab) {
  if (!TAB_TITLES[tab]) return;
  if (quiz) closeQuizScreen();
  ui.tab = tab;
  renderChrome();
  renderScreen();
  window.scrollTo(0, 0);
}
