'use strict';

/* =========================================================
   Генерация вопросов
   ========================================================= */

function choiceText(wordId, direction) {
  const word = WORD_BY_ID.get(wordId);
  return direction === 'en-ru' ? word.ru : word.en;
}
function makeOptions(wordId, direction) {
  const correct = choiceText(wordId, direction);
  const correctKey = direction === 'en-ru' ? ruNorm(correct) : enNorm(correct);
  const distractors = shuffle(WORDS.filter(function (w) { return w.id !== wordId; }))
    .filter(function (w) {
      const text = choiceText(w.id, direction);
      const key = direction === 'en-ru' ? ruNorm(text) : enNorm(text);
      return key !== correctKey;
    })
    .slice(0, 3)
    .map(function (w) { return choiceText(w.id, direction); });
  return shuffle([correct].concat(distractors));
}
function makeQuestion(wordId, direction, type) {
  const q = { wordId: wordId, direction: direction, type: type };
  if (type === 'choice') q.options = makeOptions(wordId, direction);
  return q;
}
function buildLessonQuestions(lesson) {
  const questions = [];
  lesson.wordIds.forEach(function (wordId, i) {
    if (i % 2 === 0) {
      questions.push(makeQuestion(wordId, 'en-ru', 'choice'));
      questions.push(makeQuestion(wordId, 'ru-en', 'typing'));
    } else {
      questions.push(makeQuestion(wordId, 'en-ru', 'typing'));
      questions.push(makeQuestion(wordId, 'ru-en', 'choice'));
    }
  });
  return questions;
}
function buildQuestions(poolIds, count, directionMode, formatMode) {
  const pool = Array.from(new Set(poolIds));
  if (!pool.length) return [];
  const total = Math.max(1, Number(count) || 10);
  const half = Math.ceil(total / 2);
  const directions = [];
  const formats = [];
  for (let i = 0; i < total; i++) {
    if (directionMode === 'both') directions.push(i % 2 === 0 ? 'en-ru' : 'ru-en');
    else directions.push(directionMode === 'ru-en' ? 'ru-en' : 'en-ru');
    if (formatMode === 'both') formats.push(i < half ? 'choice' : 'typing');
    else formats.push(formatMode === 'typing' ? 'typing' : 'choice');
  }
  const specs = shuffle(directions.map(function (direction, i) {
    return { direction: direction, type: formats[i] };
  }));
  const questions = [];
  let wordBag = [];
  let previousId = -1;
  for (let i = 0; i < total; i++) {
    if (!wordBag.length) {
      wordBag = shuffle(pool);
      if (wordBag.length > 1 && wordBag[wordBag.length - 1] === previousId) {
        const tmp = wordBag[0];
        wordBag[0] = wordBag[wordBag.length - 1];
        wordBag[wordBag.length - 1] = tmp;
      }
    }
    const wordId = wordBag.pop();
    previousId = wordId;
    questions.push(makeQuestion(wordId, specs[i].direction, specs[i].type));
  }
  return questions;
}
