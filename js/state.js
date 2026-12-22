'use strict';

/* =========================================================
   Состояние и сохранение
   ========================================================= */

function createDefaultState() {
  return {
    xp: 0,
    hearts: MAX_HEARTS,
    streak: 0,
    bestStreak: 0,
    lastActiveDate: null,
    completedLessons: [],
    lessonAccuracy: {},
    wordStats: {},
    daily: {},
    sound: true,
    totalAnswers: 0,
    totalCorrect: 0,
    bestCombo: 0
  };
}
function safeNonNegative(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, n) : fallback;
}
function sanitizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;
  const out = Object.assign({}, base, raw);
  out.xp = safeNonNegative(raw.xp, 0);
  out.hearts = clamp(Number.isFinite(Number(raw.hearts)) ? Number(raw.hearts) : MAX_HEARTS, 0, MAX_HEARTS);
  out.streak = safeNonNegative(raw.streak, 0);
  out.bestStreak = safeNonNegative(raw.bestStreak, 0);
  out.totalAnswers = safeNonNegative(raw.totalAnswers, 0);
  out.totalCorrect = safeNonNegative(raw.totalCorrect, 0);
  out.bestCombo = safeNonNegative(raw.bestCombo, 0);
  out.sound = raw.sound !== false;
  out.lastActiveDate = typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : null;
  out.completedLessons = Array.isArray(raw.completedLessons)
    ? Array.from(new Set(raw.completedLessons.filter(function (id) { return LESSONS.some(function (l) { return l.id === id; }); })))
    : [];
  out.lessonAccuracy = raw.lessonAccuracy && typeof raw.lessonAccuracy === 'object' ? raw.lessonAccuracy : {};
  out.wordStats = raw.wordStats && typeof raw.wordStats === 'object' ? raw.wordStats : {};
  out.daily = raw.daily && typeof raw.daily === 'object' ? raw.daily : {};
  return out;
}
function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeState(JSON.parse(raw)) : createDefaultState();
  } catch (err) {
    return createDefaultState();
  }
}
let state = loadState();
function saveState() {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* память браузера может быть недоступна */ }
}
function normalizeStreakOnLoad() {
  if (!state.lastActiveDate) { state.streak = 0; return; }
  const today = dateKey();
  const yesterday = dateKey(addDays(new Date(), -1));
  if (state.lastActiveDate !== today && state.lastActiveDate !== yesterday) state.streak = 0;
}
normalizeStreakOnLoad();
function getDaily(key, create) {
  const k = key || dateKey();
  let entry = state.daily[k];
  if (!entry && create) {
    entry = { xp: 0, answers: 0, correct: 0, lessons: 0 };
    state.daily[k] = entry;
  }
  return entry || { xp: 0, answers: 0, correct: 0, lessons: 0 };
}
function peekWordStats(id) {
  return state.wordStats[id] || { attempts: 0, correct: 0, wrong: 0, score: 0, fav: false };
}
function getWordStats(id) {
  if (!state.wordStats[id]) state.wordStats[id] = { attempts: 0, correct: 0, wrong: 0, score: 0, fav: false };
  const stats = state.wordStats[id];
  stats.attempts = Number(stats.attempts) || 0;
  stats.correct = Number(stats.correct) || 0;
  stats.wrong = Number(stats.wrong) || 0;
  stats.score = clamp(Number(stats.score) || 0, 0, 3);
  stats.fav = !!stats.fav;
  return stats;
}
function countLearned() {
  let count = 0;
  WORDS.forEach(function (w) { if (peekWordStats(w.id).score >= 2) count++; });
  return count;
}
function countFavorites() {
  let count = 0;
  WORDS.forEach(function (w) { if (peekWordStats(w.id).fav) count++; });
  return count;
}
function wordStatus(stats) {
  const attempts = Number(stats.attempts) || 0;
  const score = Number(stats.score) || 0;
  if (attempts === 0) return { key: 'new', label: 'Новое', bar: 0 };
  if (score >= 3) return { key: 'learned', label: 'Выучено', bar: 3 };
  if (score === 2) return { key: 'learned', label: 'Знакомое', bar: 2 };
  if (score === 1) return { key: 'learning', label: 'Изучается', bar: 1 };
  return { key: 'review', label: 'Нужно повторить', bar: 0 };
}

const ui = {
  tab: 'home',
  trainer: { direction: 'both', format: 'both', scope: 'all', count: 10 },
  vocab: { search: '', filter: 'all', unit: 'all' },
  modal: null,
  lastFocus: null
};
let quiz = null;
