'use strict';

/* =========================================================
   Главная и учебный путь
   ========================================================= */

function getCourseProgress() {
  const completedSet = new Set(state.completedLessons);
  const firstIncomplete = LESSONS.findIndex(function (l) { return !completedSet.has(l.id); });
  const doneCount = LESSONS.filter(function (l) { return completedSet.has(l.id); }).length;
  return { completedSet: completedSet, firstIncomplete: firstIncomplete, doneCount: doneCount, allDone: firstIncomplete === -1 };
}
function getCurrentLesson() {
  const progress = getCourseProgress();
  return progress.allDone ? LESSONS[0] : LESSONS[progress.firstIncomplete];
}
function isLessonUnlocked(lessonId) {
  const idx = LESSONS.findIndex(function (l) { return l.id === lessonId; });
  if (idx < 0) return false;
  if (idx === 0) return true;
  return state.completedLessons.includes(LESSONS[idx - 1].id);
}

const PATH_X = [50, 70, 38, 67, 40, 65];
const PATH_Y = [54, 150, 248, 344, 440, 536];
function getPathScale() {
  return (Number(window.innerWidth) || 1024) <= 560 ? 1.18 : 1;
}
function getPathPoints(count, scale) {
  const safeCount = Math.max(1, count);
  const factor = Number(scale) || 1;
  const points = [];
  for (let i = 0; i < safeCount; i++) {
    points.push({
      x: PATH_X[i % PATH_X.length],
      y: (i < PATH_Y.length ? PATH_Y[i] : PATH_Y[PATH_Y.length - 1] + (i - PATH_Y.length + 1) * 96) * factor
    });
  }
  return points;
}

function renderUnit(unit) {
  const progress = getCourseProgress();
  const unitLessons = LESSONS.filter(function (l) { return l.unitId === unit.id; });
  const pathScale = getPathScale();
  const pathPoints = getPathPoints(unitLessons.length, pathScale);
  const pathHeight = Math.round(pathPoints[pathPoints.length - 1].y + 88 * pathScale);
  const unitWordCount = unitLessons.reduce(function (sum, lesson) { return sum + lesson.wordIds.length; }, 0);
  const doneInUnit = unitLessons.filter(function (l) { return progress.completedSet.has(l.id); }).length;
  let activeLocal = unitLessons.findIndex(function (l) { return !progress.completedSet.has(l.id); });
  if (activeLocal === -1) activeLocal = unitLessons.length;
  const progressSegs = Math.min(Math.max(0, unitLessons.length - 1), activeLocal);
  const nodesHtml = unitLessons.map(function (lesson, localIdx) {
    const completed = progress.completedSet.has(lesson.id);
    const unlocked = isLessonUnlocked(lesson.id);
    const active = !completed && unlocked && progress.firstIncomplete === lesson.index;
    let nodeClass = 'locked';
    let nodeIcon = icon('lock');
    let aria = 'Урок ' + lesson.id + ': ' + lesson.title + '. Закрыт';
    if (completed) {
      nodeClass = 'completed';
      nodeIcon = icon('check');
      aria = 'Урок ' + lesson.id + ': ' + lesson.title + '. Пройден. Пройти снова';
    } else if (active) {
      nodeClass = 'active';
      nodeIcon = icon('play');
      aria = 'Урок ' + lesson.id + ': ' + lesson.title + '. Начать урок';
    } else if (unlocked) {
      nodeClass = '';
      nodeIcon = icon('play');
      aria = 'Урок ' + lesson.id + ': ' + lesson.title + '. Начать урок';
    }
    const bubble = active
      ? '<div class="node-bubble ' + (localIdx === 1 ? 'bubble-left' : '') + '">Начать <span aria-hidden="true">→</span></div>'
      : '';
    const point = pathPoints[localIdx];
    return '<div class="node-wrap node-' + localIdx + (unlocked || completed ? '' : ' is-locked') + '" style="--node-x:' + point.x + '%;--node-y:' + point.y + 'px">' +
      '<div class="node-holder">' +
        '<button type="button" class="node ' + nodeClass + '" data-action="start-lesson" data-lesson="' + lesson.id + '" aria-label="' + escapeHtml(aria) + '">' + nodeIcon + '</button>' +
        bubble +
      '</div>' +
      '<div class="node-caption">Урок ' + lesson.id + '<small>' + escapeHtml(lesson.title) + '</small></div>' +
    '</div>';
  }).join('');
  return '<section class="unit unit-' + unit.id + '" aria-labelledby="unit-title-' + unit.id + '">' +
    '<div class="unit-banner">' +
      '<div class="unit-banner-copy">' +
        '<div class="unit-eyebrow">Раздел ' + unit.id + ' · ' + wordsPhrase(unitWordCount) + '</div>' +
        '<h3 id="unit-title-' + unit.id + '">' + escapeHtml(unit.title) + '</h3>' +
        '<p>' + escapeHtml(unit.desc) + '</p>' +
      '</div>' +
      '<div class="unit-meta">' +
        '<span class="unit-emoji" aria-hidden="true">' + unit.emoji + '</span>' +
        '<span class="unit-pill">' + doneInUnit + ' / ' + unitLessons.length + ' ' + plural(unitLessons.length, ['урок', 'урока', 'уроков']) + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="unit-path" data-progress="' + progressSegs + '" data-count="' + unitLessons.length + '" data-scale="' + pathScale + '" style="height:' + pathHeight + 'px">' +
      '<svg aria-hidden="true" focusable="false"></svg>' +
      nodesHtml +
    '</div>' +
  '</section>';
}

function renderHome() {
  const progress = getCourseProgress();
  const current = getCurrentLesson();
  const learned = countLearned();
  let heading;
  let subtitle;
  if (progress.allDone) {
    heading = 'Курс пройден!<br>Ты — мастер английских слов 🎉';
    subtitle = 'Все ' + lessonsPhrase(LESSONS.length) + ' позади, а слова остаются с тобой. Повтори любимый урок или собери свободную тренировку.';
  } else if (progress.doneCount === 0) {
    heading = 'Привет!<br>Начнём с первых слов?';
    subtitle = wordsPhrase(WORDS.length) + ' о характере, профессиях, работе, семье, идиомах и путешествиях. В каждом уроке — перевод в обе стороны, иллюстрации, выбор ответа и ввод с клавиатуры.';
  } else {
    heading = 'С возвращением!<br>Продолжим путь?';
    const remaining = LESSONS.length - progress.doneCount;
    subtitle = 'Пройдено ' + progress.doneCount + ' из ' + LESSONS.length + ' уроков. Впереди ещё ' + lessonsPhrase(remaining) + ' — двигайся в своём темпе!';
  }
  const primaryLabel = progress.allDone
    ? icon('retry') + 'Повторить урок 1'
    : icon('play') + (progress.doneCount === 0 ? 'Начать первый урок' : 'Продолжить урок');
  const heroNote = progress.allDone
    ? 'Все ' + WORDS.length + ' слов открыты в словаре и тренажёре'
    : 'Следующий шаг: Урок ' + current.id + ' · ' + current.title;
  const pathPct = Math.round((progress.doneCount / LESSONS.length) * 100);
  return '<div class="view">' +
    '<section class="hero" aria-labelledby="hero-title">' +
      '<div class="hero-copy">' +
        '<span class="hero-badge">Английский · ' + wordsPhrase(WORDS.length) + ' · ' + UNITS.length + ' ' + plural(UNITS.length, ['раздел', 'раздела', 'разделов']) + '</span>' +
        '<h1 id="hero-title">' + heading + '</h1>' +
        '<p>' + subtitle + '</p>' +
        '<div class="hero-actions">' +
          '<button type="button" class="btn btn-lg" data-action="start-current">' + primaryLabel + '</button>' +
          '<button type="button" class="btn btn-outline btn-lg" data-action="nav" data-tab="trainer">' + icon('trainer') + 'Тренажёр</button>' +
          '<span class="hero-note">' + escapeHtml(heroNote) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="hero-visual" aria-hidden="true">' +
        '<div class="hero-blob"></div>' +
        mascotSvg('') +
        '<div class="float-card fc1"><span class="lang-badge en">EN</span> quiet <span class="mini-sep">→</span> <span class="fc-muted">тихий</span></div>' +
        '<div class="float-card fc2"><span>⚡</span><span class="xp-plus">+10 XP</span><span class="mini-sep">за ответ</span></div>' +
      '</div>' +
    '</section>' +
    '<div class="section-head">' +
      '<h2>Твой путь <span aria-hidden="true">🗺️</span></h2>' +
      '<div class="path-progress"><span>Пройдено ' + progress.doneCount + ' из ' + LESSONS.length + '</span><span class="mini-track"><span class="mini-fill" style="width:' + pathPct + '%"></span></span></div>' +
    '</div>' +
    '<div class="units">' + UNITS.map(renderUnit).join('') + '</div>' +
    '<div class="home-cta">' +
      '<div class="home-cta-copy">' +
        '<div class="home-cta-icon">' + icon('keyboard') + '</div>' +
        '<div><h3>Хочешь потренироваться без ограничений?</h3><p>Собери свою тренировку: направление, формат, длина и слова — на твой выбор.</p></div>' +
      '</div>' +
      '<button type="button" class="btn btn-outline btn-sm" data-action="nav" data-tab="trainer">Открыть тренажёр ' + icon('arrow') + '</button>' +
    '</div>' +
  '</div>';
}

function updatePathSVGs() {
  if (ui.tab !== 'home' || quiz) return;
  document.querySelectorAll('.unit-path').forEach(function (box) {
    const width = box.clientWidth;
    const height = box.clientHeight;
    if (width < 20 || height < 20) return;
    const points = getPathPoints(Number(box.dataset.count) || 3, Number(box.dataset.scale) || 1);
    const scaled = points.map(function (pt) {
      return { x: width * pt.x / 100, y: Math.min(height, pt.y) };
    });
    const segments = [];
    for (let i = 1; i < scaled.length; i++) {
      const a = scaled[i - 1];
      const b = scaled[i];
      const bend = (b.y - a.y) * 0.56;
      segments.push('M ' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ' C ' + a.x.toFixed(1) + ' ' + (a.y + bend).toFixed(1) + ', ' + b.x.toFixed(1) + ' ' + (b.y - bend).toFixed(1) + ', ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1));
    }
    const segs = clamp(Number(box.dataset.progress) || 0, 0, segments.length);
    const progressPath = segments.slice(0, segs).join(' ');
    box.querySelector('svg').innerHTML = segments.map(function (d) { return '<path class="path-line" d="' + d + '"/>'; }).join('') +
      (progressPath ? '<path class="path-line-progress" d="' + progressPath + '"/>' : '');
  });
}
