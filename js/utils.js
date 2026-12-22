'use strict';

/* =========================================================
   Утилиты
   ========================================================= */

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
function plural(n, forms) {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}
function wordsPhrase(n) { return n + ' ' + plural(n, ['слово', 'слова', 'слов']); }
function lessonsPhrase(n) { return n + ' ' + plural(n, ['урок', 'урока', 'уроков']); }
function dateKey(d) {
  const date = d || new Date();
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}
function addDays(d, n) {
  const copy = new Date(d.getTime());
  copy.setDate(copy.getDate() + n);
  return copy;
}
function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function debounce(fn, wait) {
  let timer = 0;
  return function () {
    const args = arguments;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { fn.apply(null, args); }, wait);
  };
}
function maskKey(str) {
  return String(str || '').toLowerCase().replace(/ё/g, 'е').replace(/[\u2010-\u2015\u2212-]/g, '-');
}
function enNorm(value) {
  return maskKey(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}
function ruNorm(value) {
  return maskKey(value).replace(/[^a-zа-я\- ]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
function ruAdjectiveStem(value) {
  if (!value || value.indexOf(' ') !== -1 || value.length < 5) return '';
  const match = value.match(/^(.*?)(ыми|ими|ого|его|ому|ему|ий|ый|ой|ая|яя|ое|ее|ые|ие|ую|юю|ым|им|ом|ем|а|я|о|е|ы|и|у|ю)$/);
  if (!match || match[1].length < 3) return '';
  return match[1];
}
function ruMatches(input, accepted) {
  const u = ruNorm(input);
  const a = ruNorm(accepted);
  if (!u || !a) return false;
  if (u === a) return true;
  const su = ruAdjectiveStem(u);
  const sa = ruAdjectiveStem(a);
  return !!(su && sa && su === sa);
}
function wordIsCorrect(word, direction, userAnswer) {
  if (!String(userAnswer || '').trim()) return false;
  if (direction === 'en-ru') {
    return word.altRu.some(function (answer) { return ruMatches(userAnswer, answer); });
  }
  const normalized = enNorm(userAnswer);
  return !!normalized && word.altEn.some(function (answer) { return enNorm(answer) === normalized; });
}
