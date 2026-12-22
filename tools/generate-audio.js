'use strict';

/* =========================================================
   Генерация звуковых эффектов в assets/audio/*.wav
   Запуск: node tools/generate-audio.js

   Все звуки синтезируются с нуля (оригинальные, в духе Duolingo):
   маримба, колокольчики, «вжух», комичный «бвомп» и фанфары.
   ========================================================= */

const fs = require('fs');
const path = require('path');
const engine = require('./audio-engine.js');

const createTrack = engine.createTrack;
const noteHz = engine.noteHz;
const tone = engine.tone;
const bell = engine.bell;
const marimba = engine.marimba;
const noise = engine.noise;
const sparkle = engine.sparkle;
const reverb = engine.reverb;
const finalize = engine.finalize;
const encodeWav = engine.encodeWav;

function combo(notes, seed) {
  return function () {
    const tr = createTrack(0.9, seed);
    notes.forEach(function (midi, i) {
      const freq = noteHz(midi);
      const start = i * 0.062;
      marimba(tr, { start: start, freq: freq, dur: 0.42, gain: 0.5 });
      bell(tr, {
        start: start,
        freq: freq,
        dur: i === notes.length - 1 ? 0.62 : 0.34,
        gain: 0.24,
        ratio: 2,
        index: 1.2 + i * 0.08
      });
    });
    sparkle(tr, { start: 0.2 + notes.length * 0.05, dur: 0.42, count: 4, base: 2400, spread: 1300, gain: 0.11, seed: seed });
    reverb(tr, { mix: 0.13, feedback: 0.7, room: 0.82 });
    return finalize(tr, { peakDb: -5 });
  };
}

const DEFS = {
  click: function () {
    const tr = createTrack(0.14, 11);
    tone(tr, { freq: 520, slideTo: 900, dur: 0.075, gain: 0.5, attack: 0.002, decay: 0.018 });
    noise(tr, { dur: 0.024, gain: 0.14, filter: 'highpass', freq: 2800, attack: 0.001, decay: 0.006, seed: 21 });
    return finalize(tr, { peakDb: -14 });
  },

  navigate: function () {
    const tr = createTrack(0.24, 12);
    tone(tr, { freq: 460, slideTo: 650, dur: 0.07, gain: 0.4, attack: 0.003, decay: 0.022 });
    tone(tr, { start: 0.04, freq: 700, dur: 0.1, gain: 0.25, attack: 0.003, decay: 0.035 });
    noise(tr, { dur: 0.016, gain: 0.06, filter: 'highpass', freq: 2600, attack: 0.001, decay: 0.005, seed: 22 });
    return finalize(tr, { peakDb: -14 });
  },

  select: function () {
    const tr = createTrack(0.36, 13);
    marimba(tr, { freq: noteHz(76), dur: 0.2, gain: 0.55 });
    bell(tr, { start: 0.045, freq: noteHz(79), dur: 0.26, gain: 0.16, ratio: 2, index: 1.1 });
    return finalize(tr, { peakDb: -12 });
  },

  toggle: function () {
    const tr = createTrack(0.28, 14);
    tone(tr, { freq: 560, slideTo: 780, dur: 0.095, gain: 0.42, attack: 0.003, decay: 0.03 });
    tone(tr, { start: 0.055, freq: 940, dur: 0.115, gain: 0.26, attack: 0.003, decay: 0.036 });
    return finalize(tr, { peakDb: -13 });
  },

  favorite: function () {
    const tr = createTrack(0.8, 15);
    tone(tr, { freq: 600, slideTo: 1000, dur: 0.07, gain: 0.44, attack: 0.002, decay: 0.02 });
    bell(tr, { start: 0.04, freq: noteHz(88), dur: 0.42, gain: 0.3, ratio: 2, index: 1.5 });
    bell(tr, { start: 0.09, freq: noteHz(95), dur: 0.38, gain: 0.14, ratio: 2, index: 1.1 });
    sparkle(tr, { start: 0.09, dur: 0.36, count: 4, base: 2500, spread: 1300, gain: 0.12, seed: 15 });
    reverb(tr, { mix: 0.14, feedback: 0.68, room: 0.85 });
    return finalize(tr, { peakDb: -10 });
  },

  favorite_off: function () {
    const tr = createTrack(0.32, 16);
    tone(tr, { freq: 760, slideTo: 520, dur: 0.1, gain: 0.36, attack: 0.003, decay: 0.034 });
    tone(tr, { start: 0.07, freq: 520, slideTo: 380, dur: 0.125, gain: 0.22, attack: 0.003, decay: 0.045 });
    return finalize(tr, { peakDb: -14 });
  },

  clear: function () {
    const tr = createTrack(0.24, 17);
    noise(tr, { dur: 0.15, gain: 0.34, filter: 'bandpass', freq: 2600, freqEnd: 900, q: 1.2, shape: 'swell', seed: 17 });
    tone(tr, { freq: 420, slideTo: 560, dur: 0.055, gain: 0.3, attack: 0.002, decay: 0.016 });
    return finalize(tr, { peakDb: -15 });
  },

  locked: function () {
    const tr = createTrack(0.52, 18);
    tone(tr, { freq: 165, slideTo: 135, dur: 0.13, type: 'triangle', gain: 0.5, attack: 0.004, decay: 0.05, lowpass: 700 });
    tone(tr, { start: 0.11, freq: 135, slideTo: 105, dur: 0.19, type: 'triangle', gain: 0.46, attack: 0.005, decay: 0.07, lowpass: 620 });
    noise(tr, { start: 0.005, dur: 0.05, gain: 0.14, filter: 'lowpass', freq: 320, attack: 0.002, decay: 0.018, seed: 18 });
    return finalize(tr, { peakDb: -9 });
  },

  modal: function () {
    const tr = createTrack(0.45, 19);
    marimba(tr, { freq: noteHz(62), dur: 0.24, gain: 0.5 });
    marimba(tr, { start: 0.07, freq: noteHz(69), dur: 0.28, gain: 0.42 });
    bell(tr, { start: 0.07, freq: noteHz(69), dur: 0.34, gain: 0.12, ratio: 2, index: 0.9 });
    return finalize(tr, { peakDb: -12 });
  },

  lesson_start: function () {
    const tr = createTrack(1.15, 20);
    noise(tr, { dur: 0.26, gain: 0.32, filter: 'bandpass', freq: 360, freqEnd: 2600, q: 0.9, shape: 'swell', seed: 20 });
    [72, 76, 79, 84].forEach(function (midi, i) {
      const start = 0.06 + i * 0.088;
      marimba(tr, { start: start, freq: noteHz(midi), dur: i === 3 ? 0.55 : 0.3, gain: 0.5 });
      bell(tr, {
        start: start,
        freq: noteHz(midi),
        dur: i === 3 ? 0.7 : 0.38,
        gain: i === 3 ? 0.3 : 0.22,
        ratio: 2,
        index: 1.3
      });
    });
    sparkle(tr, { start: 0.34, dur: 0.45, count: 5, base: 2300, spread: 1300, gain: 0.1, seed: 20 });
    reverb(tr, { mix: 0.16, feedback: 0.72, room: 0.85 });
    return finalize(tr, { peakDb: -4.5 });
  },

  correct: function () {
    const tr = createTrack(0.9, 21);
    const notes = [[76, 0, 0.28], [79, 0.075, 0.3], [84, 0.15, 0.62]];
    notes.forEach(function (n) {
      marimba(tr, { start: n[1], freq: noteHz(n[0]), dur: Math.min(0.45, n[2]), gain: 0.56 });
      bell(tr, { start: n[1], freq: noteHz(n[0]), dur: n[2], gain: 0.34, ratio: 2, index: 1.5 });
    });
    bell(tr, { start: 0.15, freq: noteHz(91), dur: 0.5, gain: 0.13, ratio: 2, index: 1.1 });
    sparkle(tr, { start: 0.2, dur: 0.4, count: 5, base: 2500, spread: 1300, gain: 0.1, seed: 21 });
    reverb(tr, { mix: 0.13, feedback: 0.7, room: 0.82 });
    return finalize(tr, { peakDb: -4 });
  },

  combo_3: combo([83, 86, 88], 31),
  combo_5: combo([79, 83, 86, 91], 32),
  combo_8: combo([81, 85, 88, 93], 33),
  combo_10: combo([84, 88, 91, 96], 34),

  wrong: function () {
    const tr = createTrack(0.85, 22);
    tone(tr, {
      dur: 0.24, freq: 246.94, slideTo: 196, type: 'saw', lowpass: 820, gain: 0.34,
      attack: 0.014, decay: 0.08, sustain: 0.55, release: 0.09, vibrato: 0.012, vibratoRate: 6
    });
    tone(tr, {
      dur: 0.24, freq: 246.94, slideTo: 196, type: 'triangle', gain: 0.2,
      attack: 0.014, decay: 0.08, sustain: 0.55, release: 0.09
    });
    tone(tr, {
      start: 0.15, dur: 0.42, freq: 196, slideTo: 146.83, type: 'saw', lowpass: 680, gain: 0.32,
      attack: 0.016, decay: 0.1, sustain: 0.5, release: 0.17, vibrato: 0.02, vibratoRate: 5.5
    });
    tone(tr, {
      start: 0.15, dur: 0.42, freq: 196, slideTo: 146.83, type: 'triangle', gain: 0.22,
      attack: 0.016, decay: 0.1, sustain: 0.5, release: 0.17
    });
    tone(tr, { dur: 0.22, freq: 96, slideTo: 58, type: 'sine', gain: 0.34, attack: 0.006, decay: 0.06 });
    noise(tr, { start: 0.02, dur: 0.2, gain: 0.08, filter: 'lowpass', freq: 260, attack: 0.01, decay: 0.06, seed: 22 });
    reverb(tr, { mix: 0.08, feedback: 0.62, room: 0.7 });
    return finalize(tr, { peakDb: -6 });
  },

  complete: function () {
    const tr = createTrack(2.7, 23);
    const melody = [
      [72, 0, 0.34], [76, 0.095, 0.34], [79, 0.19, 0.38],
      [84, 0.3, 0.62], [81, 0.43, 0.42], [84, 0.515, 0.42], [88, 0.63, 1.05]
    ];
    melody.forEach(function (n) {
      const freq = noteHz(n[0]);
      marimba(tr, { start: n[1], freq: freq, dur: Math.min(0.5, n[2]), gain: 0.52 });
      bell(tr, { start: n[1], freq: freq, dur: n[2], gain: 0.3, ratio: 2, index: 1.45 });
    });
    const chords = [
      { start: 0.3, notes: [60, 64, 67], dur: 0.34, gain: 0.085 },
      { start: 0.43, notes: [65, 69, 72], dur: 0.2, gain: 0.075 },
      { start: 0.515, notes: [65, 69, 72, 77], dur: 0.2, gain: 0.07 },
      { start: 0.63, notes: [60, 64, 67, 72], dur: 1.45, gain: 0.075 }
    ];
    chords.forEach(function (ch) {
      ch.notes.forEach(function (midi, i) {
        tone(tr, {
          start: ch.start + i * 0.008,
          dur: ch.dur,
          freq: noteHz(midi),
          type: 'triangle',
          gain: ch.gain,
          attack: 0.035,
          decay: 0.12,
          sustain: 0.62,
          release: Math.min(0.55, ch.dur * 0.45)
        });
      });
    });
    tone(tr, {
      start: 0.63, dur: 1.5, freq: noteHz(36), type: 'sine', gain: 0.2,
      attack: 0.02, decay: 0.25, sustain: 0.55, release: 0.55
    });
    noise(tr, { start: 0.63, dur: 0.9, gain: 0.075, filter: 'highpass', freq: 5200, attack: 0.004, decay: 0.22, seed: 23 });
    sparkle(tr, { start: 0.66, dur: 0.75, count: 8, base: 2100, spread: 1700, gain: 0.11, seed: 23 });
    reverb(tr, { mix: 0.2, feedback: 0.78, room: 0.9 });
    return finalize(tr, { peakDb: -2.5, fadeOut: 0.25 });
  },

  celebrate: function () {
    const tr = createTrack(0.95, 24);
    [79, 83, 86, 91].forEach(function (midi, i) {
      const start = i * 0.065;
      bell(tr, { start: start, freq: noteHz(midi), dur: i === 3 ? 0.7 : 0.4, gain: 0.34 - i * 0.02, ratio: 2, index: 1.3 });
      marimba(tr, { start: start, freq: noteHz(midi), dur: 0.35, gain: 0.26 });
    });
    sparkle(tr, { start: 0.12, dur: 0.55, count: 6, base: 2600, spread: 1500, gain: 0.11, seed: 24 });
    reverb(tr, { mix: 0.18, feedback: 0.74, room: 0.88 });
    return finalize(tr, { peakDb: -5 });
  },

  goal: function () {
    const tr = createTrack(0.9, 25);
    [81, 85, 88, 93].forEach(function (midi, i) {
      const start = i * 0.075;
      bell(tr, { start: start, freq: noteHz(midi), dur: i === 3 ? 0.65 : 0.38, gain: 0.32, ratio: 2, index: 1.25 });
      marimba(tr, { start: start, freq: noteHz(midi), dur: 0.36, gain: 0.3 });
    });
    sparkle(tr, { start: 0.28, dur: 0.45, count: 5, base: 2500, spread: 1400, gain: 0.1, seed: 25 });
    reverb(tr, { mix: 0.16, feedback: 0.72, room: 0.86 });
    return finalize(tr, { peakDb: -5 });
  },

  streak: function () {
    const tr = createTrack(0.85, 26);
    [76, 79, 83, 88].forEach(function (midi, i) {
      const start = i * 0.068;
      marimba(tr, { start: start, freq: noteHz(midi), dur: 0.4, gain: 0.5 });
      bell(tr, { start: start, freq: noteHz(midi), dur: i === 3 ? 0.55 : 0.32, gain: 0.18, ratio: 2, index: 1.1 });
    });
    sparkle(tr, { start: 0.24, dur: 0.4, count: 4, base: 2400, spread: 1200, gain: 0.09, seed: 26 });
    reverb(tr, { mix: 0.13, feedback: 0.7, room: 0.82 });
    return finalize(tr, { peakDb: -6 });
  },

  heal: function () {
    const tr = createTrack(1.0, 27);
    [67, 72, 76, 79].forEach(function (midi, i) {
      bell(tr, { start: i * 0.085, freq: noteHz(midi), dur: i === 3 ? 0.65 : 0.42, gain: 0.28, ratio: 2, index: 1.05 });
    });
    sparkle(tr, { start: 0.27, dur: 0.4, count: 4, base: 2300, spread: 1300, gain: 0.08, seed: 27 });
    reverb(tr, { mix: 0.22, feedback: 0.76, room: 0.9 });
    return finalize(tr, { peakDb: -8 });
  },

  xp: function () {
    const tr = createTrack(0.6, 28);
    [84, 88].forEach(function (midi, i) {
      const start = i * 0.06;
      bell(tr, { start: start, freq: noteHz(midi), dur: i === 1 ? 0.44 : 0.28, gain: 0.32, ratio: 2, index: 1.3 });
      marimba(tr, { start: start, freq: noteHz(midi), dur: 0.28, gain: 0.26 });
    });
    sparkle(tr, { start: 0.09, dur: 0.28, count: 3, base: 2800, spread: 1100, gain: 0.08, seed: 28 });
    reverb(tr, { mix: 0.12, feedback: 0.68, room: 0.8 });
    return finalize(tr, { peakDb: -7 });
  },

  power_on: function () {
    const tr = createTrack(0.55, 29);
    tone(tr, { freq: 430, slideTo: 660, dur: 0.08, gain: 0.42, attack: 0.003, decay: 0.022 });
    bell(tr, { start: 0.06, freq: noteHz(76), dur: 0.3, gain: 0.28, ratio: 2, index: 1.2 });
    bell(tr, { start: 0.13, freq: noteHz(81), dur: 0.36, gain: 0.26, ratio: 2, index: 1.2 });
    reverb(tr, { mix: 0.1, feedback: 0.66, room: 0.8 });
    return finalize(tr, { peakDb: -9 });
  },

  power_off: function () {
    const tr = createTrack(0.42, 30);
    tone(tr, { freq: 660, slideTo: 440, dur: 0.085, gain: 0.4, attack: 0.003, decay: 0.03 });
    tone(tr, { start: 0.07, freq: 440, slideTo: 310, dur: 0.15, gain: 0.3, attack: 0.004, decay: 0.05 });
    return finalize(tr, { peakDb: -11 });
  }
};

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'audio');

fs.mkdirSync(OUT_DIR, { recursive: true });

const names = Object.keys(DEFS).sort();

fs.readdirSync(OUT_DIR).forEach(function (file) {
  if (!file.endsWith('.wav')) return;
  const name = file.slice(0, -4);
  if (names.indexOf(name) === -1) fs.unlinkSync(path.join(OUT_DIR, file));
});

let totalBytes = 0;
let totalSeconds = 0;
names.forEach(function (name) {
  const track = DEFS[name]();
  const wav = encodeWav(track);
  fs.writeFileSync(path.join(OUT_DIR, name + '.wav'), wav);
  totalBytes += wav.length;
  totalSeconds += track.length / track.sr;
  console.log(
    name.padEnd(14) +
    (track.length / track.sr).toFixed(2).padStart(5) + ' s   ' +
    (wav.length / 1024).toFixed(1).padStart(6) + ' KB'
  );
});

console.log('');
console.log('Готово: ' + names.length + ' звуков, ' +
  totalSeconds.toFixed(1) + ' с, ' +
  (totalBytes / 1024).toFixed(0) + ' KB → assets/audio/');
