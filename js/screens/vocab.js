'use strict';

/* =========================================================
   Словарь
   ========================================================= */

const VOCAB_FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'new', label: 'Новые' },
  { key: 'learning', label: 'В процессе' },
  { key: 'learned', label: 'Выучено' },
  { key: 'fav', label: 'Избранное' }
];
function getVocabCounts() {
  const counts = { all: WORDS.length, new: 0, learning: 0, learned: 0, fav: 0 };
  WORDS.forEach(function (w) {
    const st = peekWordStats(w.id);
    const status = wordStatus(st);
    if (status.key === 'new') counts.new++;
    else if (status.key === 'learned') counts.learned++;
    else counts.learning++;
    if (st.fav) counts.fav++;
  });
  return counts;
}
function filteredVocabWords() {
  const query = maskKey(ui.vocab.search.trim());
  return WORDS.filter(function (w) {
    if (ui.vocab.unit !== 'all' && String(WORD_UNIT.get(w.id)) !== String(ui.vocab.unit)) return false;
    const st = peekWordStats(w.id);
    const status = wordStatus(st);
    if (ui.vocab.filter === 'new' && status.key !== 'new') return false;
    if (ui.vocab.filter === 'learning' && status.key !== 'learning' && status.key !== 'review') return false;
    if (ui.vocab.filter === 'learned' && status.key !== 'learned') return false;
    if (ui.vocab.filter === 'fav' && !st.fav) return false;
    if (query) {
      const haystack = maskKey([w.en, w.ru, w.ruFull].concat(w.altRu, w.altEn).join(' '));
      if (haystack.indexOf(query) === -1) return false;
    }
    return true;
  });
}

function renderVocabList() {
  const found = filteredVocabWords();
  if (!found.length) {
    return '<div class="empty-state">' + mascotSvg('') +
      '<h3>Ничего не найдено</h3>' +
      '<p>Попробуй изменить запрос или сбросить фильтры — нужное слово точно где-то здесь.</p>' +
      '<button type="button" class="btn btn-outline btn-sm" data-action="vocab-reset">' + icon('retry') + 'Сбросить фильтры</button>' +
    '</div>';
  }
  return found.map(function (w) {
    const st = peekWordStats(w.id);
    const status = wordStatus(st);
    const unitId = WORD_UNIT.get(w.id) || 1;
    const bars = [0, 1, 2].map(function (i) {
      return '<i class="' + (i < status.bar ? 'on' : '') + '"></i>';
    }).join('');
    const fav = !!st.fav;
    return '<article class="vocab-row u' + unitId + '">' +
      '<div class="word-art">' + wordIllustration(w) + '</div>' +
      '<div class="word-main">' +
        '<div class="word-en"><span class="unit-dot" aria-hidden="true"></span>' + escapeHtml(w.en) + (w.pos ? '<span class="word-pos">' + escapeHtml(w.pos) + '</span>' : '') + '</div>' +
        '<div class="word-ru">' + escapeHtml(w.ruFull) + '</div>' +
        (w.noteEn ? '<div class="word-note">в словаре также: ' + escapeHtml(w.noteEn) + '</div>' : '') +
      '</div>' +
      '<div class="word-progress" aria-label="Освоение слова: ' + status.bar + ' из 3">' +
        '<div class="mastery-bars" aria-hidden="true">' + bars + '</div>' +
        '<div class="mastery-label ' + status.key + '">' + status.label + '</div>' +
      '</div>' +
      '<div class="word-actions">' +
        '<button type="button" class="fav-btn ' + (fav ? 'is-fav' : '') + '" data-action="toggle-fav" data-word="' + w.id + '" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + (fav ? 'Убрать из избранного: ' : 'Добавить в избранное: ') + escapeHtml(w.en) + '" title="' + (fav ? 'Убрать из избранного' : 'В избранное') + '">' + icon('star') + '</button>' +
        '<button type="button" class="speak-btn" data-action="speak" data-text="' + escapeHtml(w.en) + '" aria-label="Произнести: ' + escapeHtml(w.en) + '" title="Произнести">' + icon('volume') + '</button>' +
      '</div>' +
    '</article>';
  }).join('');
}

function updateVocabCounters() {
  const counts = getVocabCounts();
  Object.keys(counts).forEach(function (key) {
    document.querySelectorAll('[data-vocab-count="' + key + '"]').forEach(function (el) {
      el.textContent = counts[key];
    });
  });
}
function refreshVocabList() {
  const list = document.getElementById('vocab-list');
  if (!list) return;
  const foundCount = filteredVocabWords().length;
  const countEl = document.getElementById('vocab-count');
  if (countEl) countEl.textContent = 'Показано: ' + foundCount + ' из ' + WORDS.length;
  list.innerHTML = renderVocabList();
  updateVocabCounters();
}

function renderVocab() {
  const learned = countLearned();
  const learnedPct = Math.round((learned / WORDS.length) * 100);
  const counts = getVocabCounts();
  const filterHtml = VOCAB_FILTERS.map(function (f) {
    return '<button type="button" class="filter-tab ' + (ui.vocab.filter === f.key ? 'active' : '') + '" data-action="vocab-filter" data-filter="' + f.key + '" aria-pressed="' + (ui.vocab.filter === f.key ? 'true' : 'false') + '">' + f.label + '<span data-vocab-count="' + f.key + '">' + counts[f.key] + '</span></button>';
  }).join('');
  const unitChips =
    '<button type="button" class="unit-chip ' + (ui.vocab.unit === 'all' ? 'active' : '') + '" data-action="vocab-unit" data-unit="all" aria-pressed="' + (ui.vocab.unit === 'all' ? 'true' : 'false') + '">Все разделы</button>' +
    UNITS.map(function (u) {
      return '<button type="button" class="unit-chip ' + (ui.vocab.unit === String(u.id) ? 'active' : '') + '" data-action="vocab-unit" data-unit="' + u.id + '" aria-pressed="' + (ui.vocab.unit === String(u.id) ? 'true' : 'false') + '">' + u.id + '. ' + escapeHtml(u.title) + '</button>';
    }).join('');
  const foundCount = filteredVocabWords().length;
  return '<div class="view">' +
    '<div class="page-head">' +
      '<div>' +
        '<span class="eyebrow">Твоя коллекция</span>' +
        '<h1>Словарь</h1>' +
        '<p>' + wordsPhrase(WORDS.length) + ' о характере, профессиях, работе, семье, идиомах и путешествиях — с иллюстрациями, переводом, озвучкой, избранным и твоим прогрессом. Ищи по английскому или русскому слову.</p>' +
      '</div>' +
      '<div class="vocab-progress" aria-label="Выучено слов: ' + learned + ' из ' + WORDS.length + '">' +
        '<span class="vocab-progress-emoji" aria-hidden="true">📚</span>' +
        '<div class="vocab-progress-copy"><strong>Выучено ' + learned + ' из ' + WORDS.length + '</strong><span>Слова, освоившие 2–3 ступени мастерства</span></div>' +
        '<span class="mini-track" aria-hidden="true"><span class="mini-fill" style="width:' + learnedPct + '%"></span></span>' +
      '</div>' +
    '</div>' +
    '<div class="vocab-tools">' +
      '<div class="search-box">' +
        icon('search') +
        '<input id="vocab-search" class="search-input" type="search" placeholder="Найти слово или перевод…" aria-label="Поиск по словарю" autocomplete="off" spellcheck="false" value="' + escapeHtml(ui.vocab.search) + '">' +
        '<button type="button" class="search-clear" id="vocab-clear" data-action="vocab-clear" aria-label="Очистить поиск"' + (ui.vocab.search ? '' : ' hidden') + '>' + icon('x') + '</button>' +
      '</div>' +
      '<div class="filter-tabs" role="group" aria-label="Фильтр по статусу">' + filterHtml + '</div>' +
    '</div>' +
    '<div class="unit-chips" role="group" aria-label="Фильтр по разделу">' + unitChips + '</div>' +
    '<div class="vocab-meta"><span id="vocab-count">Показано: ' + foundCount + ' из ' + WORDS.length + '</span><span>Нажми на звёздочку, чтобы добавить слово в избранное</span></div>' +
    '<div class="vocab-list" id="vocab-list">' + renderVocabList() + '</div>' +
  '</div>';
}
