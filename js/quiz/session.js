'use strict';

/* =========================================================
   Запуск урока и тренировки
   ========================================================= */

function startQuiz(config) {
  quiz = {
    mode: config.mode || 'lesson',
    lessonId: config.lessonId == null ? null : config.lessonId,
    title: config.title || '',
    trainingSource: config.trainingSource || 'custom',
    questions: config.questions || [],
    index: 0,
    selected: null,
    userAnswer: '',
    checked: false,
    isCorrect: false,
    answers: [],
    combo: 0,
    maxCombo: 0,
    earnedXp: 0,
    lastXp: 0,
    startedAt: Date.now(),
    finished: false,
    result: null,
    feedbackTitle: ''
  };
  closeModal();
  const screen = document.getElementById('quiz-screen');
  screen.hidden = false;
  document.body.classList.add('quiz-open');
  renderQuiz();
}
function startLesson(lessonId) {
  const lesson = LESSONS.find(function (l) { return l.id === Number(lessonId); });
  if (!lesson) return;
  sounds.lessonStart();
  startQuiz({
    mode: 'lesson',
    lessonId: lesson.id,
    title: lesson.title,
    questions: buildLessonQuestions(lesson)
  });
}
function startTraining(poolIds, options) {
  const opts = options || {};
  const questions = buildQuestions(poolIds, opts.count || 10, opts.direction || 'both', opts.format || 'both');
  if (!questions.length) {
    toast('В этом наборе пока нет слов для тренировки', '🦉');
    return;
  }
  sounds.lessonStart();
  startQuiz({
    mode: 'training',
    title: opts.title || 'Свободная тренировка',
    trainingSource: opts.source || 'custom',
    questions: questions
  });
}
function startCurrentLesson() {
  const lesson = getCurrentLesson();
  if (lesson) startLesson(lesson.id);
}
function handleLessonClick(lessonId) {
  const lesson = LESSONS.find(function (l) { return l.id === Number(lessonId); });
  if (!lesson) return;
  if (!isLessonUnlocked(lesson.id)) {
    sounds.locked();
    toast('Сначала заверши предыдущий урок — он откроет следующий', '🔒');
    return;
  }
  startLesson(lesson.id);
}
function startTrainingFromConfig() {
  const cfg = ui.trainer;
  const pool = getTrainerPool(cfg.scope);
  if (!pool.length) {
    toast(cfg.scope === 'weak' ? 'Слов для повтора пока нет — сначала ответь на несколько вопросов.' : 'В избранном пока пусто. Отмечай слова звёздочкой в словаре.', '🦉');
    return;
  }
  startTraining(pool, {
    count: cfg.count,
    direction: cfg.direction,
    format: cfg.format,
    source: cfg.scope,
    title: 'Свободная тренировка'
  });
}
