'use strict';

/* =========================================================
   Завершение урока и экран результата
   ========================================================= */

function finishQuiz() {
  if (!quiz || quiz.finished) return;
  const total = quiz.questions.length;
  const correctCount = quiz.answers.filter(function (a) { return a.correct; }).length;
  const accuracy = total ? Math.round((correctCount / total) * 100) : 0;
  const perfect = correctCount === total;
  const bonus = perfect ? PERFECT_BONUS : 0;
  const totalXp = quiz.earnedXp + bonus;
  const wrongWordIds = Array.from(new Set(quiz.answers.filter(function (a) { return !a.correct; }).map(function (a) { return a.wordId; })));
  const wasCompleted = quiz.mode === 'lesson' && state.completedLessons.includes(quiz.lessonId);

  quiz.answers.forEach(function (answer) {
    const st = getWordStats(answer.wordId);
    st.attempts++;
    if (answer.correct) {
      st.correct++;
      st.score = Math.min(3, st.score + 1);
    } else {
      st.wrong++;
      st.score = Math.max(0, st.score - 1);
    }
  });

  const today = dateKey();
  const daily = getDaily(today, true);
  const beforeDailyXp = Math.max(0, Number(daily.xp) || 0);
  daily.xp = beforeDailyXp + totalXp;
  daily.answers = (Number(daily.answers) || 0) + total;
  daily.correct = (Number(daily.correct) || 0) + correctCount;
  if (quiz.mode === 'lesson') daily.lessons = (Number(daily.lessons) || 0) + 1;

  const streakBefore = state.streak;
  if (totalXp > 0 && beforeDailyXp === 0) {
    const yesterday = dateKey(addDays(new Date(), -1));
    if (state.lastActiveDate === yesterday) state.streak = Math.max(1, state.streak + 1);
    else state.streak = 1;
    state.lastActiveDate = today;
    state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
  }

  state.xp += totalXp;
  state.totalAnswers += total;
  state.totalCorrect += correctCount;
  state.bestCombo = Math.max(Number(state.bestCombo) || 0, quiz.maxCombo || 0);

  if (quiz.mode === 'lesson' && quiz.lessonId != null) {
    if (!state.completedLessons.includes(quiz.lessonId)) state.completedLessons.push(quiz.lessonId);
    state.completedLessons.sort(function (a, b) { return a - b; });
    const lessonKey = String(quiz.lessonId);
    state.lessonAccuracy[lessonKey] = Math.max(Number(state.lessonAccuracy[lessonKey]) || 0, accuracy);
  }
  if (state.hearts < MAX_HEARTS) state.hearts = Math.min(MAX_HEARTS, state.hearts + 1);

  const duration = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
  const streakUp = state.streak > streakBefore;
  quiz.result = {
    totalXp: totalXp,
    baseXp: quiz.earnedXp,
    bonus: bonus,
    correctCount: correctCount,
    total: total,
    accuracy: accuracy,
    duration: duration,
    wrongWordIds: wrongWordIds,
    perfect: perfect,
    wasCompleted: wasCompleted,
    streakBefore: streakBefore,
    streakUp: streakUp,
    goalReached: beforeDailyXp < DAILY_GOAL && daily.xp >= DAILY_GOAL
  };
  quiz.finished = true;
  saveState();
  renderChrome();
  renderQuiz();
  launchConfetti();
  sounds.complete();
  if (perfect || quiz.result.goalReached || streakUp) sounds.celebrate();
  if (perfect) sounds.xp(0.92);
  if (quiz.result.goalReached) sounds.goal(0.98);
  if (streakUp) sounds.streak(1.04);
}

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins + ':' + String(secs).padStart(2, '0');
}

function renderResult() {
  const r = quiz.result;
  const isLesson = quiz.mode === 'lesson';
  let subtitle;
  if (r.accuracy >= 90) subtitle = 'Великолепно! Ты отлично знаешь эти слова — точность почти безупречна.';
  else if (r.accuracy >= 70) subtitle = 'Хороший результат! Ещё немного практики — и сложные слова станут твоими.';
  else if (r.accuracy >= 40) subtitle = 'Неплохой шаг вперёд! Загляни в слова для повтора и попробуй ещё раз.';
  else subtitle = 'Главное — не сдаваться! Повтори слова для повтора, и следующий подход будет увереннее.';

  const badge = isLesson
    ? (r.wasCompleted ? 'Повторение урока' : 'Урок завершён')
    : 'Тренировка завершена';
  const title = isLesson
    ? (r.wasCompleted ? 'Урок повторён!' : 'Урок пройден!')
    : 'Тренировка завершена!';

  const extras = [];
  if (r.bonus > 0) extras.push('<span class="result-extra">✨ +' + r.bonus + ' XP за безупречный результат</span>');
  if (r.goalReached) extras.push('<span class="result-extra green">🎯 Цель дня достигнута</span>');
  if (state.streak > r.streakBefore) extras.push('<span class="result-extra green">🔥 Серия дней: ' + state.streak + '</span>');

  let reviewHtml = '';
  if (r.wrongWordIds.length) {
    const chips = r.wrongWordIds.map(function (id) {
      const w = WORD_BY_ID.get(id);
      return '<span class="review-word"><strong>' + escapeHtml(w.en) + '</strong><span>— ' + escapeHtml(w.ru) + '</span>' +
        '<button type="button" class="inline-speak" data-action="speak" data-text="' + escapeHtml(w.en) + '" aria-label="Произнести ' + escapeHtml(w.en) + '">' + icon('volume') + '</button></span>';
    }).join('');
    reviewHtml = '<div class="review-box">' +
      '<h3><span aria-hidden="true">🔁</span> Слова для повтора · ' + r.wrongWordIds.length + '</h3>' +
      '<div class="review-words">' + chips + '</div>' +
    '</div>';
  }

  const progress = getCourseProgress();
  let primaryLabel;
  if (isLesson) primaryLabel = icon('arrow') + (progress.allDone ? 'На главную' : 'Следующий урок');
  else primaryLabel = icon('arrow') + 'К тренажёру';
  let secondaryHtml;
  if (r.wrongWordIds.length) {
    secondaryHtml = '<button type="button" class="btn btn-outline-green" data-action="result-mistakes">' + icon('retry') + 'Повторить ошибки</button>';
  } else if (isLesson) {
    secondaryHtml = '<button type="button" class="btn btn-outline" data-action="result-repeat-lesson">' + icon('retry') + 'Пройти ещё раз</button>';
  } else {
    secondaryHtml = '<button type="button" class="btn btn-outline" data-action="result-trainer">' + icon('trainer') + 'Изменить настройки</button>';
  }

  const screen = document.getElementById('quiz-screen');
  screen.innerHTML =
    '<div class="result-screen">' +
      '<button type="button" class="icon-btn result-close" data-action="result-primary" aria-label="Закрыть результат" title="Закрыть">' + icon('x') + '</button>' +
      '<div class="result-wrap">' +
        '<span class="result-badge">' + badge + '</span>' +
        '<div class="result-art">' + mascotSvg('') + '</div>' +
        '<h1>' + title + '</h1>' +
        '<p class="result-subtitle">' + subtitle + '</p>' +
        '<div class="result-stats">' +
          '<div class="result-stat xp"><span class="rs-label">Опыт</span><span class="rs-value">+' + r.totalXp + ' XP</span></div>' +
          '<div class="result-stat accuracy"><span class="rs-label">Точность</span><span class="rs-value">' + r.accuracy + '%</span></div>' +
          '<div class="result-stat words"><span class="rs-label">Верно</span><span class="rs-value">' + r.correctCount + '/' + r.total + '</span></div>' +
          '<div class="result-stat time"><span class="rs-label">Время</span><span class="rs-value">' + formatDuration(r.duration) + '</span></div>' +
        '</div>' +
        '<div class="result-extras">' + extras.join('') + '</div>' +
        reviewHtml +
        '<div class="result-actions">' +
          '<button type="button" class="btn btn-lg" data-action="result-primary">' + primaryLabel + '</button>' +
          secondaryHtml +
        '</div>' +
      '</div>' +
    '</div>';
}

function closeQuizScreen() {
  const screen = document.getElementById('quiz-screen');
  if (screen) {
    screen.hidden = true;
    screen.innerHTML = '';
  }
  document.body.classList.remove('quiz-open');
  quiz = null;
}
function returnFromResultPrimary() {
  if (!quiz) return;
  sounds.navigate();
  const mode = quiz.mode;
  closeModal();
  closeQuizScreen();
  if (mode === 'lesson') {
    ui.tab = 'home';
    renderChrome();
    renderScreen();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        const activeNode = document.querySelector('.unit-path .node.active');
        if (activeNode) {
          const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
          activeNode.scrollIntoView({ behavior: behavior, block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      });
    });
  } else {
    ui.tab = 'trainer';
    renderChrome();
    renderScreen();
    window.scrollTo(0, 0);
  }
}
function returnToTrainerFromResult() {
  if (!quiz) return;
  sounds.navigate();
  closeModal();
  closeQuizScreen();
  ui.tab = 'trainer';
  renderChrome();
  renderScreen();
  window.scrollTo(0, 0);
}
function repeatLessonFromResult() {
  if (!quiz || quiz.lessonId == null) return;
  const id = quiz.lessonId;
  startLesson(id);
}
function repeatMistakesFromResult() {
  if (!quiz || !quiz.result) return;
  const ids = quiz.result.wrongWordIds.slice();
  if (!ids.length) {
    toast('Ошибок не было — отличная работа!', '🎉');
    return;
  }
  const count = Math.max(4, Math.min(12, ids.length * 2));
  startTraining(ids, {
    count: count,
    direction: 'both',
    format: 'both',
    source: 'mistakes',
    title: 'Работа над ошибками'
  });
}
