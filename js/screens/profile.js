'use strict';

/* =========================================================
   Профиль и достижения
   ========================================================= */

function getRank(level) {
  if (level >= 5) return 'Легенда английского';
  if (level === 4) return 'Мастер слов';
  if (level === 3) return 'Знаток слов';
  if (level === 2) return 'Уверенный ученик';
  return 'Любознательный новичок';
}
function renderProfile() {
  const learned = countLearned();
  const favCount = countFavorites();
  const totalAnswers = Number(state.totalAnswers) || 0;
  const totalCorrect = Number(state.totalCorrect) || 0;
  const accuracy = totalAnswers > 0 ? Math.round((totalCorrect / totalAnswers) * 100) + '%' : '—';
  const level = Math.floor(state.xp / 100) + 1;
  const levelProgress = state.xp % 100;
  const toNext = 100 - levelProgress;
  const rank = getRank(level);
  const completedCount = state.completedLessons.length;

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(new Date(), -i);
    const key = dateKey(d);
    const xp = Math.max(0, Number(getDaily(key, false).xp) || 0);
    days.push({ label: DAY_NAMES[d.getDay()], xp: xp, today: i === 0, key: key });
  }
  const weekTotal = days.reduce(function (sum, d) { return sum + d.xp; }, 0);
  const maxXp = Math.max(DAILY_GOAL, days.reduce(function (m, d) { return Math.max(m, d.xp); }, 0));
  const chartHtml = days.map(function (d) {
    const h = d.xp > 0 ? Math.max(9, Math.round((d.xp / maxXp) * 100)) : 0;
    return '<div class="week-col ' + (d.today ? 'today' : '') + '" title="' + d.key + ': ' + d.xp + ' XP">' +
      '<span class="week-val">' + (d.xp > 0 ? d.xp : '') + '</span>' +
      '<div class="week-bar-track ' + (d.today ? 'is-today' : '') + '"><div class="week-bar ' + (d.xp > 0 ? 'has-xp' : '') + '" style="height:' + h + '%"></div></div>' +
      '<span class="week-day">' + d.label + '</span>' +
    '</div>';
  }).join('');

  const lessonAcc = Object.keys(state.lessonAccuracy || {}).map(function (k) { return Number(state.lessonAccuracy[k]); }).filter(function (n) { return Number.isFinite(n); });
  const achievements = [
    { emoji: '🚀', title: 'Первый шаг', desc: 'Заверши первый урок', unlocked: completedCount >= 1 },
    { emoji: '🔥', title: 'В ударе', desc: 'Серия 3 дня подряд', unlocked: state.bestStreak >= 3 },
    { emoji: '⚡', title: 'Сотня опыта', desc: 'Набери 100 XP', unlocked: state.xp >= 100 },
    { emoji: '🎯', title: 'Без промаха', desc: 'Пройди урок на 100%', unlocked: lessonAcc.some(function (a) { return a >= 100; }) },
    { emoji: '🌱', title: 'Первый урожай', desc: 'Выучи 15 слов', unlocked: learned >= 15 },
    { emoji: '⭐', title: 'Коллекционер', desc: '5 слов в избранном', unlocked: favCount >= 5 },
    { emoji: '🧠', title: 'Половина пути', desc: 'Выучи ' + Math.ceil(WORDS.length / 2) + ' ' + plural(Math.ceil(WORDS.length / 2), ['слово', 'слова', 'слов']), unlocked: learned >= Math.ceil(WORDS.length / 2) },
    { emoji: '🏆', title: 'Мастер слов', desc: 'Выучи все ' + WORDS.length + ' слов', unlocked: learned >= WORDS.length }
  ];
  const unlockedCount = achievements.filter(function (a) { return a.unlocked; }).length;
  const achHtml = achievements.map(function (a) {
    return '<div class="achievement ' + (a.unlocked ? 'unlocked' : 'locked') + '" title="' + (a.unlocked ? 'Достижение открыто' : 'Пока закрыто') + '">' +
      '<div class="achievement-icon" aria-hidden="true">' + a.emoji + '</div>' +
      '<div><strong>' + a.title + '</strong><span>' + a.desc + '</span></div>' +
    '</div>';
  }).join('');
  const nextText = levelProgress === 0 ? 'Следующий уровень — через 100 XP' : 'Ещё ' + toNext + ' XP до уровня ' + (level + 1);

  return '<div class="view">' +
    '<div class="page-head">' +
      '<div>' +
        '<span class="eyebrow">Твои результаты</span>' +
        '<h1>Профиль</h1>' +
        '<p>Следи за опытом, серией дней и достижениями. Каждый урок и даже короткая тренировка приближают к новой ступени.</p>' +
      '</div>' +
    '</div>' +
    '<div class="profile-grid">' +
      '<section class="profile-card" aria-label="Уровень">' +
        mascotSvg('') +
        '<div class="profile-copy">' +
          '<h2>Твой путь в английском</h2>' +
          '<span class="rank-pill">' + rank + '</span>' +
          '<div class="level-row">' +
            '<div class="level-ring" style="--pct:' + levelProgress + '"><strong>' + level + '</strong></div>' +
            '<div class="level-text"><strong>Уровень ' + level + '</strong><span>' + nextText + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="stats-grid">' +
        '<div class="stat-card sc-yellow"><span class="stat-emoji" aria-hidden="true">⚡</span><span class="stat-value">' + state.xp + '</span><span class="stat-name">Всего XP</span></div>' +
        '<div class="stat-card sc-green"><span class="stat-emoji" aria-hidden="true">📚</span><span class="stat-value">' + learned + ' / ' + WORDS.length + '</span><span class="stat-name">Выучено слов</span></div>' +
        '<div class="stat-card sc-orange"><span class="stat-emoji" aria-hidden="true">🔥</span><span class="stat-value">' + state.streak + '</span><span class="stat-name">' + plural(state.streak, ['день серии', 'дня серии', 'дней серии']) + '</span></div>' +
        '<div class="stat-card sc-blue"><span class="stat-emoji" aria-hidden="true">🎯</span><span class="stat-value">' + accuracy + '</span><span class="stat-name">Точность ответов</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="profile-sections">' +
      '<section class="card insight-card">' +
        '<div class="insight-head"><div><h3>Активность за неделю</h3><p>Опыт за последние 7 дней · сегодня ' + Math.max(0, Number(getDaily().xp) || 0) + ' XP</p></div><span class="week-total">' + weekTotal + ' XP</span></div>' +
        '<div class="week-chart" role="img" aria-label="Столбчатая диаграмма опыта за последние семь дней">' + chartHtml + '</div>' +
      '</section>' +
      '<section class="card insight-card">' +
        '<div class="insight-head"><div><h3>Достижения</h3><p>Открыто ' + unlockedCount + ' из ' + achievements.length + '</p></div><span class="week-total">' + unlockedCount + ' / ' + achievements.length + '</span></div>' +
        '<div class="achievements-grid">' + achHtml + '</div>' +
      '</section>' +
    '</div>' +
    '<div class="danger-zone">' +
      '<div><strong>Начать с чистого листа</strong><span>Сбросить XP, серию, достижения, прогресс слов и избранное.</span></div>' +
      '<button type="button" class="btn btn-danger-soft" data-action="profile-reset">' + icon('trash') + 'Сбросить прогресс</button>' +
    '</div>' +
  '</div>';
}
