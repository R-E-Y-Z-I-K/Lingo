'use strict';

/* =========================================================
   Иллюстрации слов

   Готовые SVG лежат в assets/images/words/<art-id>.svg.
   Пересобрать их можно командой: node tools/export-images.js
   ========================================================= */

const WORD_ART_DIR = ASSETS_IMG + 'words/';
const WORD_ART_FALLBACK = 'default';

function wordIllustration(wordOrArt, extraClass) {
  const artId = typeof wordOrArt === 'string' ? wordOrArt : (wordOrArt && wordOrArt.art);
  const file = WORD_ART_AVAILABLE.has(artId) ? artId : WORD_ART_FALLBACK;
  return '<img class="' + (extraClass || 'word-art-svg') + '" src="' + WORD_ART_DIR + file + '.svg" alt="" width="96" height="96" draggable="false">';
}
