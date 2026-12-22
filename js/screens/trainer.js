'use strict';

/* =========================================================
   Свободный тренажёр
   ========================================================= */

function getTrainerPool(scope) {
  if (scope === 'weak') {
    return WORDS.filter(function (w) {
      const st = peekWordStats(w.id);
      return (Number(st.attempts) || 0) > 0 && (Number(st.wrong) || 0) > 0 && (Number(st.score) || 0) < 3;
    }).map(function (w) { return w.id; });
  }
  if (scope === 'fav') {
    return WORDS.filter(function (w) { return !!peekWordStats(w.id).fav; }).map(function (w) { return w.id; });
  }
  return WORDS.map(function (w) { return w.id; });
}

function trainerOption(key, value, selected, disabled, topHtml, smallText) {
  return '<button type="button" class="option-pill ' + (selected ? 'selected' : '') + '" data-action="set-trainer" data-key="' + key + '" data-value="' + value + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' + (disabled ? ' aria-disabled="true"' : '') + '>' +
    '<span class="opt-top">' + topHtml + '</span>' +
    '<small>' + escapeHtml(smallText) + '</small>' +
  '</button>';
}

function renderTrainer() {
  const cfg = ui.trainer;
  if (!['both', 'en-ru', 'ru-en'].includes(cfg.direction)) cfg.direction = 'both';
  if (!['both', 'choice', 'typing'].includes(cfg.format)) cfg.format = 'both';
  if (!['all', 'weak', 'fav'].includes(cfg.scope)) cfg.scope = 'all';
  if (![10, 15, 20].includes(Number(cfg.count))) cfg.count = 10;
  cfg.count = Number(cfg.count);
  const pools = { all: getTrainerPool('all'), weak: getTrainerPool('weak'), fav: getTrainerPool('fav') };
  if (cfg.scope !== 'all' && pools[cfg.scope].length === 0) cfg.scope = 'all';
  const pool = pools[cfg.scope];
  const count = cfg.count;
  const choiceCount = cfg.format === 'both' ? Math.ceil(count / 2) : (cfg.format === 'choice' ? count : 0);
  const typingCount = count - choiceCount;
  const enCount = cfg.direction === 'both' ? Math.ceil(count / 2) : (cfg.direction === 'en-ru' ? count : 0);
  const ruCount = count - enCount;
  const maxXp = count * XP_PER_CORRECT + PERFECT_BONUS;

  const dirOptions =
    trainerOption('direction', 'both', cfg.direction === 'both', false,
      '<span class="lang-badge en">EN</span><span class="dir-arrow">⇄</span><span class="lang-badge ru">RU</span><span>В обе стороны</span>',
      'Английский ↔ русский — как в живом разговоре') +
    trainerOption('direction', 'en-ru', cfg.direction === 'en-ru', false,
      '<span class="lang-badge en">EN</span><span class="dir-arrow">→</span><span class="lang-badge ru">RU</span><span>На русский</span>',
      'Видишь английское слово — вспоминаешь перевод') +
    trainerOption('direction', 'ru-en', cfg.direction === 'ru-en', false,
      '<span class="lang-badge ru">RU</span><span class="dir-arrow">→</span><span class="lang-badge en">EN</span><span>На английский</span>',
      'Видишь перевод — вспоминаешь английское слово');

  const formatOptions =
    trainerOption('format', 'both', cfg.format === 'both', false,
      icon('shuffle') + '<span>Всё вместе</span>',
      'И выбор варианта, и ввод с клавиатуры') +
    trainerOption('format', 'choice', cfg.format === 'choice', false,
      icon('list') + '<span>Выбрать вариант</span>',
      'Четыре варианта — один правильный') +
    trainerOption('format', 'typing', cfg.format === 'typing', false,
      icon('keyboard') + '<span>Написать ответ</span>',
      'Вспомни перевод и введи его с клавиатуры');

  const weakCount = pools.weak.length;
  const favCount = pools.fav.length;
  const scopeOptions =
    trainerOption('scope', 'all', cfg.scope === 'all', false,
      '<span>Все слова</span>',
      wordsPhrase(WORDS.length) + ' всего курса') +
    trainerOption('scope', 'weak', cfg.scope === 'weak', weakCount === 0,
      '<span>Слова для повтора</span>',
      weakCount ? wordsPhrase(weakCount) + (weakCount === 1 ? ' с ошибкой' : ' с ошибками') : 'Пока нет слов для повтора') +
    trainerOption('scope', 'fav', cfg.scope === 'fav', favCount === 0,
      '<span>Избранное</span>',
      favCount ? wordsPhrase(favCount) + ' в избранном' : 'Отмечай слова звёздочкой в словаре');

  const countOptions = [10, 15, 20].map(function (n) {
    return '<button type="button" class="count-chip ' + (count === n ? 'selected' : '') + '" data-action="set-trainer" data-key="count" data-value="' + n + '" aria-pressed="' + (count === n ? 'true' : 'false') + '">' + n + ' вопросов</button>';
  }).join('');

  const poolPreview = cfg.scope !== 'all' && pool.length
    ? '<div class="pool-preview"><strong>В наборе:</strong> ' + pool.slice(0, 6).map(function (id) { return escapeHtml(WORD_BY_ID.get(id).en); }).join(' · ') + (pool.length > 6 ? ' · +' + (pool.length - 6) : '') + '</div>'
    : '';
  const scopeTitle = cfg.scope === 'weak' ? 'Повторяем ошибки' : (cfg.scope === 'fav' ? 'Тренируем избранное' : 'Твоя тренировка');

  return '<div class="view">' +
    '<div class="page-head">' +
      '<div>' +
        '<span class="eyebrow">Свободная практика</span>' +
        '<h1>Тренажёр слов</h1>' +
        '<p>Собери тренировку под себя: направление перевода, формат ответа, нужные слова и длину. Ошибки не страшны — они помогают запомнить.</p>' +
      '</div>' +
    '</div>' +
    '<div class="trainer-layout">' +
      '<section class="card panel" aria-label="Настройки тренировки">' +
        '<div class="config-section">' +
          '<div class="config-label"><span class="num">1</span> Направление перевода</div>' +
          '<div class="choice-grid cols-3">' + dirOptions + '</div>' +
        '</div>' +
        '<div class="config-section">' +
          '<div class="config-label"><span class="num">2</span> Формат ответа</div>' +
          '<div class="choice-grid cols-3">' + formatOptions + '</div>' +
        '</div>' +
        '<div class="config-section">' +
          '<div class="config-label"><span class="num">3</span> Какие слова тренировать</div>' +
          '<div class="choice-grid cols-3 choose-scope">' + scopeOptions + '</div>' +
        '</div>' +
        '<div class="config-section">' +
          '<div class="config-label"><span class="num">4</span> Длина тренировки</div>' +
          '<div class="chip-row">' + countOptions + '</div>' +
        '</div>' +
      '</section>' +
      '<aside class="trainer-summary" aria-label="Итог тренировки">' +
        '<div class="summary-mascot">' + mascotSvg('') +
          '<div><h3>' + scopeTitle + '</h3><p>Настройки можно менять сколько угодно</p></div>' +
        '</div>' +
        '<div class="summary-list">' +
          '<div class="summary-row"><span>Вопросов</span><strong>' + count + '</strong></div>' +
          '<div class="summary-row"><span>Выбор ответа</span><strong>' + choiceCount + '</strong></div>' +
          '<div class="summary-row"><span>Ввод с клавиатуры</span><strong>' + typingCount + '</strong></div>' +
          '<div class="summary-row"><span>Английский → русский</span><strong>' + enCount + '</strong></div>' +
          '<div class="summary-row"><span>Русский → английский</span><strong>' + ruCount + '</strong></div>' +
          '<div class="summary-row total"><span>Можно заработать</span><strong>до ' + maxXp + ' XP</strong></div>' +
        '</div>' +
        poolPreview +
        '<button type="button" class="btn btn-lg" data-action="trainer-start">' + icon('play') + 'Начать тренировку</button>' +
        '<div class="trainer-tip"><span class="tip-emoji" aria-hidden="true">💡</span><span><strong>Совет Лекси:</strong> сначала попробуй вспомнить слово, а уже потом смотри на варианты — так оно запомнится быстрее.</span></div>' +
      '</aside>' +
    '</div>' +
  '</div>';
}

/* =========================================================
   Настройки тренировки
   ========================================================= */

function setTrainerOption(key, value) {
  if (key === 'scope' && value !== 'all') {
    const pool = getTrainerPool(value);
    if (!pool.length) {
      toast(value === 'weak'
        ? 'Слов для повтора пока нет — сначала ответь на несколько вопросов.'
        : 'В избранном пока пусто. Отмечай слова звёздочкой в словаре.', '🦉');
      return;
    }
  }
  if (key === 'count') value = Number(value);
  ui.trainer[key] = value;
  sounds.select();
  renderScreen();
}
