'use strict';

/* =========================================================
   Экспорт иллюстраций слов в отдельные SVG-файлы
   Запуск: node tools/export-images.js
   Результат:
     assets/images/words/<art-id>.svg  — картинки для каждого слова;
     assets/images/words/default.svg   — запасная картинка;
     js/data/art-files.js              — список доступных art-id для страницы.
   ========================================================= */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { standaloneSvg } = require('./art-generator.js');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'images', 'words');
const MANIFEST = path.join(ROOT, 'js', 'data', 'art-files.js');

function loadWords() {
  const code = fs.readFileSync(path.join(ROOT, 'js', 'data', 'words.js'), 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(code + '\n;this.__words = WORDS;', sandbox, { filename: 'words.js' });
  return sandbox.__words;
}

const words = loadWords();
const artIds = Array.from(new Set(words.map(function (w) { return w.art; }))).sort();

fs.mkdirSync(OUT_DIR, { recursive: true });

// Убираем картинки, которые больше не используются ни одним словом.
fs.readdirSync(OUT_DIR).forEach(function (file) {
  if (!file.endsWith('.svg')) return;
  const id = file.slice(0, -4);
  if (id !== 'default' && artIds.indexOf(id) === -1) {
    fs.unlinkSync(path.join(OUT_DIR, file));
  }
});

artIds.forEach(function (id) {
  fs.writeFileSync(path.join(OUT_DIR, id + '.svg'), standaloneSvg(id), 'utf8');
});
fs.writeFileSync(path.join(OUT_DIR, 'default.svg'), standaloneSvg('default'), 'utf8');

const manifest =
  '/* Файл сгенерирован автоматически: node tools/export-images.js\n' +
  '   Список art-id, для которых есть готовая иллюстрация в assets/images/words/. */\n' +
  "'use strict';\n\n" +
  'const WORD_ART_AVAILABLE = new Set(' + JSON.stringify(artIds) + ');\n';
fs.writeFileSync(MANIFEST, manifest, 'utf8');

console.log('Готово: ' + artIds.length + ' иллюстраций + default.svg → assets/images/words/');
console.log('Список доступных картинок обновлён: js/data/art-files.js');
