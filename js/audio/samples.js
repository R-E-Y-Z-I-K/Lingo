'use strict';

/* =========================================================
   Готовые звуковые файлы (assets/audio/*.wav)

   Играем через HTMLAudioElement — это работает и по file://,
   и на GitHub Pages. Если файл недоступен, sounds.js
   автоматически переключается на синтез из synth.js.
   ========================================================= */

const SAMPLE_VOLUME = 0.9;
const SAMPLE_POOL_SIZE = 4;
const SAMPLE_NAMES = [
  'click', 'navigate', 'select', 'toggle', 'favorite', 'favorite_off', 'clear',
  'locked', 'modal', 'lesson_start', 'correct', 'combo_3', 'combo_5', 'combo_8',
  'combo_10', 'wrong', 'complete', 'celebrate', 'goal', 'streak', 'heal', 'xp',
  'power_on', 'power_off'
];
const sampleVoices = {};
const sampleCursors = {};

function createSampleVoice(name) {
  const voice = new Audio(ASSETS_AUDIO + name + '.wav');
  voice.preload = 'auto';
  return voice;
}

function preloadSamples() {
  if (typeof Audio === 'undefined') return;
  SAMPLE_NAMES.forEach(function (name) {
    if (!sampleVoices[name]) sampleVoices[name] = [createSampleVoice(name)];
  });
}

function pickSampleVoice(name) {
  let pool = sampleVoices[name];
  if (!pool) pool = sampleVoices[name] = [];
  for (let i = 0; i < pool.length; i++) {
    if (pool[i].paused || pool[i].ended) return pool[i];
  }
  if (pool.length < SAMPLE_POOL_SIZE) {
    const fresh = createSampleVoice(name);
    pool.push(fresh);
    return fresh;
  }
  const cursor = (sampleCursors[name] || 0) % pool.length;
  sampleCursors[name] = cursor + 1;
  try { pool[cursor].pause(); } catch (err) { /* */ }
  return pool[cursor];
}

function startSampleVoice(name, onFail) {
  if (!state.sound) return;
  const voice = pickSampleVoice(name);
  try {
    if (voice.currentTime > 0.001) voice.currentTime = 0;
  } catch (err) { /* перемотка до загрузки может быть недоступна */ }
  voice.volume = SAMPLE_VOLUME;
  try {
    const started = voice.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function () { if (onFail) onFail(); });
    }
  } catch (err) {
    if (onFail) onFail();
  }
}

/* Возвращает true, если звук взят на себя (в том числе если звук выключен).
   false — значит, проигрыватель недоступен и нужен синтез-запас. */
function playSample(name, delaySec, onFail) {
  if (!state || !state.sound) return true;
  if (typeof Audio === 'undefined') return false;
  const delay = Math.max(0, Number(delaySec) || 0);
  if (delay > 0) {
    window.setTimeout(function () { startSampleVoice(name, onFail); }, delay * 1000);
  } else {
    startSampleVoice(name, onFail);
  }
  return true;
}
