'use strict';

/* =========================================================
   Данные курса: разделы и уроки
   ========================================================= */

const UNITS = [
  { id: 1, title: 'Люди и характер', desc: 'Как описать человека несколькими точными словами.', emoji: '🧭' },
  { id: 2, title: 'Чувства и поступки', desc: 'Характер в общении, эмоциях и решениях.', emoji: '💬' },
  { id: 3, title: 'Нюансы характера', desc: 'Тонкие оттенки, которые делают речь богаче.', emoji: '🎭' },
  { id: 4, title: 'Профессии: люди и дело', desc: 'Кто лечит, строит, создаёт и помогает каждый день.', emoji: '🧑‍🔧' },
  { id: 5, title: 'Профессии: мастера и специалисты', desc: 'От журналиста и врача до разработчика и юриста.', emoji: '🛠️' },
  { id: 6, title: 'Карьера и работа', desc: 'Условия труда, зарплата, навыки и поиск работы.', emoji: '💼' },
  { id: 7, title: 'Семья: близкие и родные', desc: 'Родственники, дети, супруги и семейные связи.', emoji: '🏠' },
  { id: 8, title: 'Семья: отношения и поколения', desc: 'Семейный статус, поддержка, поколения и близость.', emoji: '👨‍👩‍👧‍👦' },
  { id: 9, title: 'Идиомы и устойчивые выражения', desc: 'Яркие фразы о трудностях, росте, опыте и чувствах.', emoji: '💡' },
  { id: 10, title: 'Путешествия и современная жизнь', desc: 'Дорога, впечатления, стиль и технологии в повседневной речи.', emoji: '🧳' }
];

const LESSON_BLUEPRINTS = [
  { unitId: 1, title: 'Первое впечатление', wordsEn: ['quiet', 'humiliating', 'confident', 'criticising', 'kind-hearted'] },
  { unitId: 1, title: 'В компании и в споре', wordsEn: ['sentimental', 'outgoing', 'funky', 'outspoken', 'reasonable'] },
  { unitId: 1, title: 'Предвзятость и защита', wordsEn: ['thick-headed', 'biased', 'unbiased', 'protective', 'pushy'] },
  { unitId: 2, title: 'В общении', wordsEn: ['rude', 'strict', 'thankful', 'dull', 'arrogant'] },
  { unitId: 2, title: 'Внутри и снаружи', wordsEn: ['ambitious', 'anxious', 'assertive', 'caring', 'honest'] },
  { unitId: 2, title: 'Идеи и принципы', wordsEn: ['impulsive', 'inventive', 'law-abiding', 'modest', 'open-minded'] },
  { unitId: 3, title: 'В команде', wordsEn: ['passive', 'respectful', 'shallow', 'straightforward', 'submissive'] },
  { unitId: 3, title: 'В разговоре', wordsEn: ['tolerant', 'talkative', 'humorous', 'flexible', 'controlled'] },
  { unitId: 3, title: 'Тонкости перевода', wordsEn: ['generous', 'humble', 'organised', 'amusing', 'polite'] },
  { unitId: 4, title: 'Люди труда', wordsEn: ['accountant', 'actor', 'agronomist', 'artist', 'banker'] },
  { unitId: 4, title: 'Строим и создаём', wordsEn: ['barman', 'builder', 'businessman', 'carpenter', 'cleaner'] },
  { unitId: 4, title: 'Сцена и вкус', wordsEn: ['clown', 'cook', 'dentist', 'designer', 'detective'] },
  { unitId: 4, title: 'Забота и движение', wordsEn: ['doctor', 'driver', 'economist', 'electrician', 'engineer'] },
  { unitId: 4, title: 'Земля, сервис и дело', wordsEn: ['farmer', 'fire-fighter', 'fitter', 'hairdresser', 'hotel receptionist'] },
  { unitId: 5, title: 'Слово и порядок', wordsEn: ['journalist', 'librarian', 'mechanic', 'militiaman', 'nurse'] },
  { unitId: 5, title: 'Небо, дом и связь', wordsEn: ['operator', 'pilot', 'plumber', 'postman', 'programmer'] },
  { unitId: 5, title: 'Наука и офис', wordsEn: ['scientist', 'secretary', 'shoemaker', 'shop-assistant', 'stewardess'] },
  { unitId: 5, title: 'Знания и ремесло', wordsEn: ['teacher', 'turner', 'vet', 'waiter', 'writer'] },
  { unitId: 5, title: 'Точные профессии', wordsEn: ['book-keeper', 'barber', 'welder', 'software developer', 'lawyer'] },
  { unitId: 6, title: 'Оплата и квалификация', wordsEn: ['well-paid', 'badly-paid', 'qualified', 'be in high demand'] },
  { unitId: 6, title: 'Условия работы', wordsEn: ['job security', 'require', 'benefit', 'skill'] },
  { unitId: 6, title: 'Опыт и резюме', wordsEn: ['experience', 'highly skilled', 'CV', 'salary'] },
  { unitId: 6, title: 'Действия в профессии', wordsEn: ['earn', 'prefer', 'work as', 'work for'] },
  { unitId: 7, title: 'Круг семьи', wordsEn: ['immediate family', 'extended family', 'one-parent / single-parent family', 'relative', 'distant'] },
  { unitId: 7, title: 'Близкие люди', wordsEn: ['close', 'daughter', 'sibling', 'step... (son, daughter, father, mother)'] },
  { unitId: 7, title: 'Родня со всех сторон', wordsEn: ['in-law (mother-in-law)', 'aunt', 'uncle', 'cousin'] },
  { unitId: 7, title: 'Дети и супруг', wordsEn: ['niece', 'nephew', 'twins', 'husband'] },
  { unitId: 8, title: 'Семейный статус', wordsEn: ['wife', 'batchelor (bachelor)', 'spinster', 'be single'] },
  { unitId: 8, title: 'Брак и развод', wordsEn: ['be married', 'be divorced', 'generation', 'generation gap'] },
  { unitId: 8, title: 'Близость и поддержка', wordsEn: ['tight-knit', 'appreciate', 'mean the world', 'get on well'] },
  { unitId: 8, title: 'Помощь и испытания', wordsEn: ['turn to for help', 'be there for me...', 'get in trouble', 'great grand ... (parent, mother, father)', 'relations'] },
  { unitId: 9, title: 'Через силу', wordsEn: ['bite the bullet', 'go through a rough patch', 'plough through something', 'get back on track'] },
  { unitId: 9, title: 'Не сдаваться', wordsEn: ['stay on top of something', 'last resort', "burst out of someone's comfort zone", 'go beyond something'] },
  { unitId: 9, title: 'Опыт и чувства', wordsEn: ['give somebody a boost', 'give somebody a thrill', 'have a head for something', 'brush up on something'] },
  { unitId: 9, title: 'Сердце и убеждения', wordsEn: ['immerse yourself in something', "tug at someone's heartstrings", 'pale in comparison', 'swear by something'] },
  { unitId: 10, title: 'В путь', wordsEn: ['set off', 'itinerary', 'slum', 'stamping grounds'] },
  { unitId: 10, title: 'Впечатления и выгода', wordsEn: ['voluntourism', 'perk', 'tailor-made', 'unconventional'] },
  { unitId: 10, title: 'Время и технологии', wordsEn: ['tech-savvy', 'time-consuming', 'split-store'] }
];

const LESSONS = LESSON_BLUEPRINTS.map(function (b, i) {
  return {
    id: i + 1,
    index: i,
    unitId: b.unitId,
    title: b.title,
    wordsEn: b.wordsEn,
    wordIds: b.wordsEn.map(function (word) { return EN_TO_ID.get(word); })
  };
});
const WORD_UNIT = new Map();
LESSONS.forEach(function (lesson) {
  lesson.wordIds.forEach(function (id) { WORD_UNIT.set(id, lesson.unitId); });
});
