'use strict';

/* =========================================================
   Звуковой движок (Web Audio)
   ========================================================= */

let audioCtx = null;
let audioMaster = null;
let audioNoiseBuffer = null;

function getAudioContext() {
  if (!state.sound) return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      audioMaster = audioCtx.createGain();
      audioMaster.gain.value = 0.72;
      if (typeof audioCtx.createDynamicsCompressor === 'function') {
        const compressor = audioCtx.createDynamicsCompressor();
        compressor.threshold.value = -18;
        compressor.knee.value = 18;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.18;
        audioMaster.connect(compressor);
        compressor.connect(audioCtx.destination);
      } else {
        audioMaster.connect(audioCtx.destination);
      }
      const noiseLength = Math.floor(audioCtx.sampleRate * 0.45);
      audioNoiseBuffer = audioCtx.createBuffer(1, noiseLength, audioCtx.sampleRate);
      const noiseData = audioNoiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseLength; i++) noiseData[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === 'suspended') {
      const resumed = audioCtx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(function () {});
    }
    return audioCtx;
  } catch (err) {
    return null;
  }
}

function playTone(freq, delay, duration, type, volume, options) {
  const ctx = getAudioContext();
  if (!ctx || !audioMaster) return;
  try {
    const opts = options || {};
    const start = ctx.currentTime + Math.max(0, delay || 0);
    const length = Math.max(0.025, duration || 0.12);
    const peak = Math.max(0.0002, volume || 0.04);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, freq), start);
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), start + length);
    const attack = Math.min(0.014, length * 0.22);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    if (opts.lowpass && typeof ctx.createBiquadFilter === 'function') {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(opts.lowpass, start);
      filter.Q.value = opts.q || 0.7;
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(audioMaster);
    osc.start(start);
    osc.stop(start + length + 0.04);
  } catch (err) { /* звук не критичен для урока */ }
}

function playNoise(delay, duration, volume, filterType, frequency, options) {
  const ctx = getAudioContext();
  if (!ctx || !audioMaster || !audioNoiseBuffer) return;
  try {
    const opts = options || {};
    const start = ctx.currentTime + Math.max(0, delay || 0);
    const length = Math.max(0.025, duration || 0.12);
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = audioNoiseBuffer;
    source.loop = true;
    filter.type = filterType || 'highpass';
    filter.frequency.setValueAtTime(Math.max(40, frequency || 900), start);
    if (opts.slideTo) filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.slideTo), start + length);
    filter.Q.value = opts.q || 0.8;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, volume || 0.018), start + Math.min(0.018, length * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioMaster);
    source.start(start);
    source.stop(start + length + 0.04);
  } catch (err) { /* звук не критичен для урока */ }
}

function playPop(freq, delay, volume) {
  playTone(freq, delay, 0.075, 'sine', volume || 0.035, { slideTo: freq * 1.48 });
  playNoise(delay, 0.028, (volume || 0.035) * 0.22, 'highpass', 1800);
}
function playMarimba(freq, delay, volume, duration) {
  const length = duration || 0.22;
  playTone(freq, delay, length, 'sine', volume || 0.052, { lowpass: 4200 });
  playTone(freq * 4, delay, Math.min(0.05, length * 0.35), 'sine', (volume || 0.052) * 0.24);
}
function playBell(freq, delay, volume, duration) {
  const length = duration || 0.34;
  playTone(freq, delay, length, 'sine', volume || 0.044);
  playTone(freq * 2.01, delay, length * 0.62, 'sine', (volume || 0.044) * 0.2);
  playTone(freq * 3.02, delay, length * 0.38, 'triangle', (volume || 0.044) * 0.065);
}
function playSparkle(delay, volume) {
  [1568, 2093, 2637].forEach(function (freq, i) {
    playTone(freq, delay + i * 0.045, 0.13 + i * 0.035, 'sine', (volume || 0.018) * (1 - i * 0.12));
  });
  playNoise(delay, 0.28, (volume || 0.018) * 0.62, 'highpass', 2600);
}
