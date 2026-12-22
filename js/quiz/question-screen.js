'use strict';

/* =========================================================
   Экран вопроса
   ========================================================= */

function currentQuestion() {
  return quiz ? quiz.questions[quiz.index] : null;
}

function renderQuestion() {
  const q = currentQuestion();
  if (!q) return;
  const word = WORD_BY_ID.get(q.wordId);
  const total = quiz.questions.length;
  const sourceLang = q.direction === 'en-ru' ? 'en' : 'ru';
  const targetLang = q.direction === 'en-ru' ? 'ru' : 'en';
  const directionLabel = q.direction === 'en-ru' ? 'Английский → русский' : 'Русский → английский';
  let title;
  if (q.type === 'choice') title = q.direction === 'en-ru' ? 'Выбери перевод на русский' : 'Выбери перевод на английский';
  else title = q.direction === 'en-ru' ? 'Напиши перевод на русский' : 'Напиши перевод на английский';

  let segmentsHtml = '';
  for (let i = 0; i < total; i++) {
    let cls = 'quiz-seg';
    if (i < quiz.index || (i === quiz.index && quiz.checked)) cls += ' done';
    else if (i === quiz.index) cls += ' current' + (quiz.checked ? ' checked' : '');
    segmentsHtml += '<div class="' + cls + '"><div class="quiz-seg-inner"></div></div>';
  }

  const promptText = q.direction === 'en-ru' ? word.en : word.ru;
  const promptSize = promptText.length > 29 ? ' xlong' : (promptText.length > 17 ? ' long' : '');
  const promptDir = q.direction === 'ru-en' ? ' ru' : '';
  const promptSpeaker = q.direction === 'en-ru'
    ? '<button type="button" class="speaker-lg" data-action="speak" data-text="' + escapeHtml(word.en) + '" aria-label="Произнести слово ' + escapeHtml(word.en) + '" title="Произнести">' + icon('volume') + '</button>'
    : '';
  const promptPos = word.pos ? '<span class="prompt-pos">' + escapeHtml(word.pos) + '</span>' : '';
  const promptHtml = '<div class="prompt-zone">' +
    '<div class="prompt-art">' + wordIllustration(word) + '</div>' +
    '<div class="prompt-copy"><div class="prompt-word' + promptDir + promptSize + '">' + escapeHtml(promptText) + '</div>' + promptPos + promptSpeaker + '</div>' +
  '</div>';

  let answerHtml = '';
  if (q.type === 'choice') {
    const correctText = q.direction === 'en-ru' ? word.ru : word.en;
    const optionsHtml = q.options.map(function (option, idx) {
      let cls = 'option';
      if (quiz.checked) {
        if (idx === quiz.selected && quiz.isCorrect) cls += ' correct';
        else if (idx === quiz.selected && !quiz.isCorrect) cls += ' wrong';
        else if (option === correctText && !quiz.isCorrect) cls += ' correct';
        else cls += ' dimmed';
      } else if (quiz.selected === idx) {
        cls += ' selected';
      }
    const checked = quiz.selected === idx ? 'true' : 'false';
    return '<button type="button" role="radio" class="' + cls + '" data-action="select-option" data-index="' + idx + '" aria-checked="' + checked + '"' + (quiz.checked ? ' disabled' : '') + '>' +
        '<span class="option-key" aria-hidden="true">' + (idx + 1) + '</span>' +
        '<span>' + escapeHtml(option) + '</span>' +
      '</button>';
    }).join('');
    answerHtml = '<div class="options-grid" role="radiogroup" aria-label="Варианты ответа">' + optionsHtml + '</div>';
  } else {
    const stateClass = quiz.checked ? (quiz.isCorrect ? 'correct' : 'wrong') : '';
    const placeholder = q.direction === 'en-ru' ? 'Введи перевод на русском…' : 'Введи слово на английском…';
    const stateIcon = quiz.checked
      ? '<span class="input-state" aria-hidden="true">' + icon(quiz.isCorrect ? 'check' : 'x') + '</span>'
      : '';
    const note = '<div class="typing-note"><kbd>Enter ↵</kbd><span>проверить</span><span>·</span><span>регистр и знаки не важны</span></div>';
    answerHtml = '<div class="answer-typing ' + stateClass + '">' +
      '<input id="answer-input" class="answer-input" type="text" inputmode="text" enterkeyhint="done" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="80" lang="' + (q.direction === 'en-ru' ? 'ru' : 'en') + '" placeholder="' + escapeHtml(placeholder) + '" aria-label="' + escapeHtml(title) + '" value="' + escapeHtml(quiz.userAnswer || '') + '"' + (quiz.checked ? ' disabled' : '') + '>' +
      stateIcon +
    '</div>' + note;
  }

  let footerHtml = '';
  if (quiz.checked) {
    const ok = quiz.isCorrect;
    const pair = '<strong>' + escapeHtml(word.en) + '</strong> — ' + escapeHtml(word.ru);
    const answerLine = (ok ? '' : 'Правильный ответ: ') + pair +
      '<button type="button" class="inline-speak" data-action="speak" data-text="' + escapeHtml(word.en) + '" aria-label="Произнести ' + escapeHtml(word.en) + '">' + icon('volume') + '</button>';
    const xpChip = ok ? '<span class="feedback-xp">⚡ +' + quiz.lastXp + ' XP</span>' : '';
    footerHtml = '<footer class="quiz-footer feedback ' + (ok ? 'correct' : 'wrong') + '">' +
      '<div class="feedback-inner" role="status" aria-live="polite">' +
        '<div class="feedback-icon" aria-hidden="true">' + icon(ok ? 'check' : 'x') + '</div>' +
        '<div class="feedback-copy">' +
          '<div class="feedback-title">' + escapeHtml(quiz.feedbackTitle || (ok ? 'Отлично!' : 'Не совсем')) + '</div>' +
          '<div class="feedback-answer">' + answerLine + '</div>' +
        '</div>' +
        '<div class="feedback-actions">' + xpChip + '<button type="button" class="btn btn-continue" data-action="quiz-continue">Продолжить</button></div>' +
      '</div>' +
    '</footer>';
  } else {
    const canCheck = q.type === 'choice' ? quiz.selected !== null : !!String(quiz.userAnswer || '').trim();
    const hint = q.type === 'choice'
      ? 'выбери вариант · клавиши <kbd>1</kbd>–<kbd>4</kbd> тоже работают'
      : 'введи ответ и нажми <kbd>Enter ↵</kbd>';
    footerHtml = '<footer class="quiz-footer">' +
      '<div class="quiz-footer-inner">' +
        '<div class="footer-hint">' + hint + '</div>' +
        '<div class="footer-actions"><button type="button" class="btn btn-check" id="check-btn" data-action="check-answer"' + (canCheck ? '' : ' disabled') + '>Проверить</button></div>' +
      '</div>' +
    '</footer>';
  }

  const screen = document.getElementById('quiz-screen');
  screen.innerHTML =
    '<div class="quiz-top">' +
      '<div class="quiz-top-inner">' +
        '<button type="button" class="quiz-close" data-action="quiz-close" aria-label="Выйти из урока" title="Выйти">' + icon('x') + '</button>' +
        '<div class="quiz-progress">' +
          '<div class="quiz-segments" role="progressbar" aria-label="Прогресс урока" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (quiz.checked ? quiz.index + 1 : quiz.index) + '">' + segmentsHtml + '</div>' +
          '<span class="quiz-count">' + (quiz.index + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '<div class="quiz-hearts' + (quiz.checked && !quiz.isCorrect ? ' heart-beat' : '') + '" title="Сердечки: ' + state.hearts + ' из ' + MAX_HEARTS + '" aria-label="Сердечки: ' + state.hearts + ' из ' + MAX_HEARTS + '"><span class="heart-emoji" aria-hidden="true">❤️</span><span>' + state.hearts + '</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="quiz-scroll">' +
      '<main class="quiz-main">' +
        '<div class="quiz-meta">' +
          '<div class="direction-pill"><span class="lang-badge ' + sourceLang + '">' + sourceLang.toUpperCase() + '</span><span class="dir-arrow" aria-hidden="true">→</span><span class="lang-badge ' + targetLang + '">' + targetLang.toUpperCase() + '</span><span>' + directionLabel + '</span></div>' +
          '<div class="format-pill">' + icon(q.type === 'choice' ? 'list' : 'keyboard') + '<span>' + (q.type === 'choice' ? 'Выбор ответа' : 'Ввод с клавиатуры') + '</span></div>' +
        '</div>' +
        '<h1 class="quiz-title">' + title + '</h1>' +
        promptHtml +
        answerHtml +
      '</main>' +
    '</div>' +
    footerHtml;

  window.requestAnimationFrame(function () {
    if (quiz.checked) {
      const continueBtn = screen.querySelector('[data-action="quiz-continue"]');
      if (continueBtn) continueBtn.focus({ preventScroll: true });
    } else if (q.type === 'typing') {
      const input = document.getElementById('answer-input');
      if (input) {
        input.focus({ preventScroll: true });
        const len = input.value.length;
        try { input.setSelectionRange(len, len); } catch (err) { /* некоторые типы input не поддерживают */ }
      }
    }
  });
}

function renderQuiz() {
  if (!quiz) return;
  if (quiz.finished) renderResult();
  else renderQuestion();
}

function selectOption(index) {
  if (!quiz || quiz.finished || quiz.checked) return;
  const q = currentQuestion();
  if (!q || q.type !== 'choice' || index < 0 || index >= q.options.length) return;
  if (quiz.selected === index) return;
  quiz.selected = index;
  sounds.select();
  document.querySelectorAll('#quiz-screen .option').forEach(function (el, i) {
    el.classList.toggle('selected', i === index);
    el.setAttribute('aria-checked', i === index ? 'true' : 'false');
  });
  const btn = document.getElementById('check-btn');
  if (btn) btn.disabled = false;
}

function checkAnswer() {
  if (!quiz || quiz.finished || quiz.checked) return;
  const q = currentQuestion();
  if (!q) return;
  const word = WORD_BY_ID.get(q.wordId);
  let raw = '';
  if (q.type === 'choice') {
    if (quiz.selected === null || quiz.selected === undefined) return;
    raw = q.options[quiz.selected];
  } else {
    const input = document.getElementById('answer-input');
    if (input) quiz.userAnswer = input.value;
    raw = String(quiz.userAnswer || '').trim();
    if (!raw) {
      const wrap = document.querySelector('.answer-typing');
      if (wrap) {
        wrap.classList.remove('shake');
        void wrap.offsetWidth;
        wrap.classList.add('shake');
      }
      if (input) input.focus();
      return;
    }
  }
  const correct = wordIsCorrect(word, q.direction, raw);
  quiz.userAnswer = raw;
  quiz.checked = true;
  quiz.isCorrect = correct;
  quiz.answers.push({ wordId: q.wordId, direction: q.direction, type: q.type, correct: correct, userAnswer: raw });
  if (correct) {
    quiz.combo++;
    quiz.maxCombo = Math.max(quiz.maxCombo, quiz.combo);
    quiz.earnedXp += XP_PER_CORRECT;
    quiz.lastXp = XP_PER_CORRECT;
    quiz.feedbackTitle = CORRECT_TITLES[Math.floor(Math.random() * CORRECT_TITLES.length)];
    sounds.correct();
    if (COMBO_SOUNDS[quiz.combo]) sounds.combo(quiz.combo);
  } else {
    quiz.combo = 0;
    quiz.lastXp = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    saveState();
    quiz.feedbackTitle = WRONG_TITLES[Math.floor(Math.random() * WRONG_TITLES.length)];
    sounds.wrong();
  }
  renderQuiz();
  renderChrome();
}

function advanceQuiz() {
  if (!quiz || quiz.finished) return;
  quiz.index++;
  quiz.checked = false;
  quiz.selected = null;
  quiz.userAnswer = '';
  quiz.isCorrect = false;
  quiz.lastXp = 0;
  quiz.feedbackTitle = '';
  renderQuiz();
}

function continueQuiz() {
  if (!quiz || quiz.finished || !quiz.checked) return;
  if (quiz.index + 1 >= quiz.questions.length) {
    finishQuiz();
    return;
  }
  sounds.navigate();
  if (!quiz.isCorrect && state.hearts <= 0) {
    openModal('hearts');
    return;
  }
  advanceQuiz();
}

function restoreHearts() {
  if (!quiz || quiz.finished) return;
  state.hearts = MAX_HEARTS;
  saveState();
  sounds.heal();
  closeModal();
  renderChrome();
  advanceQuiz();
}
