'use strict';

/* =========================================================
   Звуковые эффекты

   Сначала играет готовый файл assets/audio/<name>.wav
   (см. samples.js). Если файл почему-то не сыграл, звук
   синтезируется на лету через Web Audio (synth.js).
   ========================================================= */

const COMBO_SOUNDS = {
  3: [987.77, 1174.66, 1318.51],
  5: [783.99, 987.77, 1174.66, 1567.98],
  8: [880, 1108.73, 1318.51, 1760],
  10: [1046.5, 1318.51, 1567.98, 2093]
};

function playFx(name, delaySec, synthFallback) {
  if (!state.sound) return;
  if (playSample(name, delaySec, synthFallback)) return;
  synthFallback();
}

const sounds = {
  click: function () {
    playFx('click', 0, function () { playPop(520, 0, 0.03); });
  },
  navigate: function () {
    playFx('navigate', 0, function () {
      playPop(455, 0, 0.022);
      playTone(690, 0.028, 0.075, 'sine', 0.014);
    });
  },
  select: function () {
    playFx('select', 0, function () {
      playMarimba(620, 0, 0.029, 0.09);
      playBell(830, 0.045, 0.022, 0.12);
    });
  },
  toggle: function () {
    playFx('toggle', 0, function () {
      playTone(560, 0, 0.065, 'sine', 0.026, { slideTo: 760 });
      playTone(940, 0.05, 0.1, 'sine', 0.017);
    });
  },
  favorite: function () {
    playFx('favorite', 0, function () {
      playPop(600, 0, 0.026);
      playBell(1320, 0.04, 0.035, 0.24);
    });
  },
  favoriteOff: function () {
    playFx('favorite_off', 0, function () {
      playTone(760, 0, 0.08, 'sine', 0.024, { slideTo: 500 });
    });
  },
  clear: function () {
    playFx('clear', 0, function () {
      playPop(420, 0, 0.024);
      playNoise(0.025, 0.08, 0.012, 'highpass', 1500);
    });
  },
  locked: function () {
    playFx('locked', 0, function () {
      playTone(165, 0, 0.1, 'triangle', 0.045, { slideTo: 135, lowpass: 520 });
      playTone(135, 0.095, 0.14, 'triangle', 0.04, { slideTo: 110, lowpass: 480 });
    });
  },
  modal: function () {
    playFx('modal', 0, function () {
      playTone(330, 0, 0.09, 'sine', 0.024);
      playTone(440, 0.06, 0.13, 'sine', 0.021);
    });
  },
  lessonStart: function () {
    playFx('lesson_start', 0, function () {
      playNoise(0, 0.2, 0.018, 'bandpass', 420, { slideTo: 1900, q: 1.2 });
      playMarimba(523.25, 0.055, 0.044, 0.16);
      playBell(659.25, 0.135, 0.036, 0.23);
      playBell(783.99, 0.225, 0.032, 0.3);
    });
  },
  correct: function () {
    playFx('correct', 0, function () {
      playMarimba(659.25, 0, 0.06, 0.18);
      playMarimba(783.99, 0.075, 0.054, 0.19);
      playBell(1046.5, 0.15, 0.052, 0.36);
      playSparkle(0.2, 0.014);
    });
  },
  combo: function (count) {
    const pattern = COMBO_SOUNDS[count];
    if (!pattern) return;
    playFx('combo_' + count, 0.2, function () {
      pattern.forEach(function (freq, i) {
        playBell(freq, 0.2 + i * 0.062, 0.035, 0.28);
      });
      playSparkle(0.2 + pattern.length * 0.055, 0.02);
    });
  },
  wrong: function () {
    playFx('wrong', 0, function () {
      playTone(246.94, 0, 0.16, 'triangle', 0.056, { slideTo: 191, lowpass: 900 });
      playTone(185, 0.115, 0.25, 'triangle', 0.048, { slideTo: 148, lowpass: 780 });
      playNoise(0.01, 0.14, 0.016, 'lowpass', 260);
    });
  },
  complete: function () {
    playFx('complete', 0, function () {
      const melody = [
        [523.25, 0, 0.19], [659.25, 0.095, 0.19], [783.99, 0.19, 0.22],
        [1046.5, 0.3, 0.3], [880, 0.43, 0.15], [1046.5, 0.515, 0.19], [1318.51, 0.63, 0.48]
      ];
      melody.forEach(function (note) { playMarimba(note[0], note[1], 0.055, note[2]); });
      [261.63, 329.63, 392, 523.25].forEach(function (freq) {
        playTone(freq, 0.3, 0.52, 'sine', 0.022);
        playTone(freq, 0.63, 0.68, 'sine', 0.024);
      });
      playSparkle(0.64, 0.022);
    });
  },
  celebrate: function () {
    playFx('celebrate', 0.78, function () {
      [783.99, 987.77, 1174.66, 1567.98].forEach(function (freq, i) {
        playBell(freq, 0.78 + i * 0.065, 0.037, 0.34);
      });
      playSparkle(0.88, 0.02);
    });
  },
  goal: function (startAt) {
    const offset = startAt || 0;
    playFx('goal', offset, function () {
      [880, 1108.73, 1318.51, 1760].forEach(function (freq, i) {
        playBell(freq, offset + i * 0.075, 0.034, 0.28);
      });
    });
  },
  streak: function (startAt) {
    const offset = startAt || 0;
    playFx('streak', offset, function () {
      [659.25, 783.99, 987.77, 1318.51].forEach(function (freq, i) {
        playMarimba(freq, offset + i * 0.068, 0.04, 0.2);
      });
    });
  },
  heal: function () {
    playFx('heal', 0, function () {
      playBell(392, 0, 0.035, 0.22);
      playBell(523.25, 0.09, 0.036, 0.23);
      playBell(659.25, 0.18, 0.038, 0.32);
    });
  },
  xp: function (startAt) {
    const offset = startAt || 0;
    playFx('xp', offset, function () {
      playBell(1046.5, offset, 0.032, 0.17);
      playBell(1318.51, offset + 0.06, 0.03, 0.23);
    });
  },
  powerOn: function () {
    playFx('power_on', 0, function () {
      playPop(430, 0, 0.025);
      playBell(659.25, 0.06, 0.032, 0.21);
      playBell(880, 0.13, 0.03, 0.24);
    });
  },
  powerOff: function () {
    playFx('power_off', 0, function () {
      playTone(660, 0, 0.075, 'sine', 0.026, { slideTo: 440 });
      playTone(440, 0.07, 0.11, 'sine', 0.02, { slideTo: 310 });
    });
  }
};
