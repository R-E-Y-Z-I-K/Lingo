'use strict';

/* =========================================================
   Тема оформления
   ========================================================= */

function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}
function syncThemeControls() {
  const dark = getTheme() === 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#131f24' : '#58cc02');
  document.querySelectorAll('[data-action="toggle-theme"]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    if (btn.classList.contains('theme-side-btn')) {
      btn.innerHTML = icon(dark ? 'sun' : 'moon') + '<span>' + (dark ? 'Светлая тема' : 'Тёмная тема') + '</span>';
    } else {
      btn.innerHTML = icon(dark ? 'sun' : 'moon');
    }
  });
}
function setTheme(theme, persist) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  if (persist) {
    try { window.localStorage.setItem(THEME_KEY, next); } catch (err) { /* тема останется до перезагрузки */ }
  }
  syncThemeControls();
}
function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next, true);
  sounds.toggle();
  toast(next === 'dark' ? 'Тёмная тема включена' : 'Светлая тема включена', next === 'dark' ? '🌙' : '☀️');
}
