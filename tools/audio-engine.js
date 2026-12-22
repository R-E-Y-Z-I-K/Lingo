'use strict';

/* =========================================================
   Офлайн-звуковой движок для генерации эффектов.

   Не подключается к странице. Его вызывает tools/generate-audio.js,
   чтобы сохранить готовые WAV-файлы в assets/audio/.
   Синтез детерминированный: одинаковые исходники дают одинаковые файлы.
   ========================================================= */

const SAMPLE_RATE = 32000;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createTrack(seconds, seed) {
  const sr = SAMPLE_RATE;
  const length = Math.max(1, Math.ceil(seconds * sr));
  return {
    sr: sr,
    length: length,
    data: new Float32Array(length),
    rng: mulberry32(seed || 1)
  };
}

function noteHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function harmonicsValue(type, phase, freq, sr) {
  const nyquist = sr * 0.45;
  const maxK = Math.max(1, Math.min(24, Math.floor(nyquist / Math.max(20, freq))));
  let sum = 0;
  if (type === 'saw') {
    for (let k = 1; k <= maxK; k++) sum += Math.sin(2 * Math.PI * phase * k) * ((k % 2 ? 1 : -1) / k);
    return sum * (2 / Math.PI);
  }
  if (type === 'square') {
    for (let k = 1; k <= maxK; k += 2) sum += Math.sin(2 * Math.PI * phase * k) / k;
    return sum * (4 / Math.PI);
  }
  if (type === 'triangle') {
    for (let k = 1; k <= maxK; k += 2) sum += ((k % 4 === 1 ? 1 : -1) * Math.sin(2 * Math.PI * phase * k)) / (k * k);
    return sum * (8 / (Math.PI * Math.PI));
  }
  return Math.sin(2 * Math.PI * phase);
}

/* Один тон: синус / треугольник / пила / меандр, с огибающей, слайдом,
   вибрато и однополюсным фильтром низких частот. */
function tone(track, opts) {
  const o = Object.assign({
    start: 0,
    dur: 0.2,
    freq: 440,
    slideTo: 0,
    type: 'sine',
    gain: 0.2,
    attack: 0.004,
    decay: 0,
    sustain: null,
    release: 0.025,
    vibrato: 0,
    vibratoRate: 5.5,
    lowpass: 0
  }, opts);
  const sr = track.sr;
  const startIdx = Math.round(o.start * sr);
  const dur = Math.max(0.012, o.dur);
  const n = Math.round(dur * sr);
  const f0 = o.freq;
  const f1 = o.slideTo > 0 ? o.slideTo : f0;
  const lpCoef = o.lowpass > 0 ? 1 - Math.exp(-2 * Math.PI * o.lowpass / sr) : 0;
  let lp = 0;
  let phase = o.phase || 0;
  let vibPhase = 0;
  const sustained = o.sustain !== null && o.sustain !== undefined;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const p = i / n;
    let f = f1 !== f0 ? f0 * Math.pow(f1 / f0, p) : f0;
    if (o.vibrato) {
      vibPhase += 2 * Math.PI * o.vibratoRate / sr;
      f *= 1 + o.vibrato * Math.sin(vibPhase);
    }
    phase += f / sr;
    let v = o.type === 'sine' ? Math.sin(2 * Math.PI * phase) : harmonicsValue(o.type, phase, f, sr);
    if (lpCoef > 0) {
      lp += (v - lp) * lpCoef;
      v = lp;
    }
    let env;
    if (sustained) {
      const a = Math.max(0.001, o.attack);
      const d = Math.max(0.002, o.decay || 0.06);
      const s = o.sustain;
      const r = Math.max(0.005, o.release);
      if (t < a) env = t / a;
      else if (t < a + d) env = 1 - (1 - s) * ((t - a) / d);
      else env = s;
      if (t > dur - r) env *= Math.max(0, (dur - t) / r);
    } else {
      const a = Math.max(0.0015, o.attack);
      const decay = o.decay || dur * 0.24;
      env = Math.min(1, t / a) * Math.exp(-t / decay);
      const tail = Math.min(1, (dur - t) / 0.012);
      if (tail < 1) env *= Math.max(0, tail);
    }
    const idx = startIdx + i;
    if (idx >= 0 && idx < track.length) track.data[idx] += v * env * o.gain;
  }
}

/* Колокольчик на FM-синтезе: чистый звон с лёгким мерцанием. */
function bell(track, opts) {
  const o = Object.assign({
    start: 0,
    dur: 0.6,
    freq: 660,
    gain: 0.2,
    ratio: 2,
    index: 1.5,
    attack: 0.002,
    decay: 0,
    indexDecay: 0
  }, opts);
  const sr = track.sr;
  const startIdx = Math.round(o.start * sr);
  const dur = Math.max(0.02, o.dur);
  const n = Math.round(dur * sr);
  const decay = o.decay || dur * 0.24;
  const idxDecay = o.indexDecay || dur * 0.12;
  const f = o.freq;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / Math.max(0.0008, o.attack));
    const env = attack * Math.exp(-t / decay) * Math.min(1, (dur - t) / 0.012);
    const modIndex = o.index * Math.exp(-t / idxDecay);
    const mod = Math.sin(2 * Math.PI * f * o.ratio * t) * modIndex;
    const carrier = Math.sin(2 * Math.PI * f * t + mod);
    const shimmer = 0.16 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-t / (decay * 0.5));
    const idx = startIdx + i;
    if (idx >= 0 && idx < track.length) track.data[idx] += (carrier + shimmer) * env * o.gain;
  }
}

/* Маримба: деревянный удар с короткой атакой и быстро гаснущими обертонами. */
function marimba(track, opts) {
  const o = Object.assign({ start: 0, dur: 0.5, freq: 523.25, gain: 0.22, decay: 0 }, opts);
  const sr = track.sr;
  const startIdx = Math.round(o.start * sr);
  const dur = Math.max(0.02, o.dur);
  const n = Math.round(dur * sr);
  const f = o.freq;
  const decay = o.decay || dur * 0.22;
  const rng = track.rng;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / 0.0018);
    const tail = Math.min(1, (dur - t) / 0.015);
    const body =
      Math.sin(2 * Math.PI * f * t) * Math.exp(-t / decay) +
      0.3 * Math.sin(2 * Math.PI * f * 3.93 * t) * Math.exp(-t / (decay * 0.18)) +
      0.09 * Math.sin(2 * Math.PI * f * 9.6 * t) * Math.exp(-t / (decay * 0.07));
    const mallet = i < 44 ? (rng() * 2 - 1) * (1 - i / 44) * 0.14 : 0;
    const idx = startIdx + i;
    if (idx >= 0 && idx < track.length) track.data[idx] += (body + mallet) * attack * tail * o.gain;
  }
}

/* Щипковая струна (Карплус — Стронг). */
function pluck(track, opts) {
  const o = Object.assign({ start: 0, dur: 0.8, freq: 440, gain: 0.2, damp: 0.996, bright: 0.5, seed: 7 }, opts);
  const sr = track.sr;
  const startIdx = Math.round(o.start * sr);
  const dur = Math.max(0.02, o.dur);
  const n = Math.round(dur * sr);
  const size = Math.max(2, Math.round(sr / o.freq));
  const line = new Float32Array(size);
  const rng = mulberry32(o.seed + Math.round(o.freq));
  let prev = 0;
  let mean = 0;
  for (let i = 0; i < size; i++) {
    const white = rng() * 2 - 1;
    prev = prev * 0.45 + white * 0.55;
    line[i] = prev;
    mean += prev;
  }
  mean /= size;
  for (let i = 0; i < size; i++) line[i] -= mean;
  let idx = 0;
  for (let i = 0; i < n; i++) {
    const cur = line[idx];
    const next = line[(idx + 1) % size];
    line[idx] = (cur * (1 - o.bright) + next * o.bright) * o.damp;
    idx = (idx + 1) % size;
    const attack = Math.min(1, i / 50);
    const tail = Math.min(1, (n - i) / (sr * 0.03));
    const out = startIdx + i;
    if (out >= 0 && out < track.length) track.data[out] += cur * attack * tail * o.gain;
  }
}

/* Шум через фильтр переменной состояния (SVF): шорохи, «вжух», тарелки. */
function noise(track, opts) {
  const o = Object.assign({
    start: 0,
    dur: 0.2,
    gain: 0.1,
    filter: 'bandpass',
    freq: 1000,
    freqEnd: 0,
    q: 1,
    attack: 0.006,
    decay: 0,
    shape: 'exp',
    seed: 0
  }, opts);
  const sr = track.sr;
  const startIdx = Math.round(o.start * sr);
  const dur = Math.max(0.01, o.dur);
  const n = Math.round(dur * sr);
  const f1 = Math.min(o.freq, sr * 0.18);
  const f2 = Math.min(o.freqEnd > 0 ? o.freqEnd : o.freq, sr * 0.18);
  const rng = o.seed ? mulberry32(o.seed) : track.rng;
  const q = 1 / Math.max(0.3, o.q);
  let low = 0;
  let band = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const p = i / n;
    const fc = f1 * Math.pow(f2 / f1, p);
    const f = Math.min(1.15, 2 * Math.sin(Math.PI * fc / sr));
    const input = rng() * 2 - 1;
    low += f * band;
    const high = input - low - q * band;
    band += f * high;
    let v;
    if (o.filter === 'lowpass') v = low;
    else if (o.filter === 'highpass') v = high;
    else v = band;
    let env;
    if (o.shape === 'swell') {
      env = Math.pow(Math.sin(Math.PI * p), 1.6);
    } else if (o.shape === 'sustain') {
      const a = Math.min(1, t / Math.max(0.001, o.attack));
      const r = Math.min(1, (dur - t) / Math.max(0.005, o.release || 0.03));
      env = a * r;
    } else {
      env = Math.min(1, t / Math.max(0.001, o.attack)) * Math.exp(-t / (o.decay || dur * 0.25));
      env *= Math.min(1, (dur - t) / 0.01);
    }
    const idx = startIdx + i;
    if (idx >= 0 && idx < track.length) track.data[idx] += v * env * o.gain;
  }
}

/* Россыпь искорок — высокие короткие «тиньки». */
function sparkle(track, opts) {
  const o = Object.assign({
    start: 0,
    dur: 0.5,
    count: 6,
    base: 2000,
    spread: 1600,
    gain: 0.1,
    seed: 99
  }, opts);
  const rng = mulberry32(o.seed);
  for (let k = 0; k < o.count; k++) {
    const offset = o.start + Math.pow(k / o.count, 1.15) * o.dur * 0.72 + rng() * 0.022;
    const freq = o.base + rng() * o.spread;
    tone(track, {
      start: offset,
      freq: freq,
      dur: 0.16 + rng() * 0.1,
      type: 'sine',
      gain: o.gain * (1 - k / (o.count * 1.5)),
      attack: 0.003,
      decay: 0.05
    });
  }
}

/* Небольшая комната: 4 гребенчатых фильтра + 2 всепропускающих (Freeverb-стиль). */
function reverb(track, opts) {
  const o = Object.assign({ mix: 0.16, feedback: 0.72, damp: 0.32, room: 0.82 }, opts);
  const sr = track.sr;
  const n = track.length;
  const wet = new Float32Array(n);
  const combSizes = [29.7, 37.1, 41.1, 43.7];
  const combs = combSizes.map(function (ms) {
    const size = Math.max(2, Math.round(sr * ms / 1000 * o.room));
    return { buf: new Float32Array(size), idx: 0, store: 0, size: size };
  });
  for (let i = 0; i < n; i++) {
    const x = track.data[i];
    let acc = 0;
    for (let c = 0; c < combs.length; c++) {
      const comb = combs[c];
      const y = comb.buf[comb.idx];
      comb.store = y * (1 - o.damp) + comb.store * o.damp;
      comb.buf[comb.idx] = x + comb.store * o.feedback;
      comb.idx = (comb.idx + 1) % comb.size;
      acc += y;
    }
    wet[i] = acc * 0.25;
  }
  const apMs = [5.0, 1.7];
  for (let a = 0; a < apMs.length; a++) {
    const size = Math.max(2, Math.round(sr * apMs[a] / 1000));
    const buf = new Float32Array(size);
    let idx = 0;
    for (let i = 0; i < n; i++) {
      const buffered = buf[idx];
      const out = -wet[i] + buffered;
      buf[idx] = wet[i] + buffered * 0.5;
      wet[i] = out;
      idx = (idx + 1) % size;
    }
  }
  for (let i = 0; i < n; i++) track.data[i] += wet[i] * o.mix;
}

/* Финал: мягкие края и нормализация по пику. */
function finalize(track, opts) {
  const o = Object.assign({ peakDb: -6, fadeIn: 0.0015, fadeOut: 0.03 }, opts);
  const data = track.data;
  const n = track.length;
  const sr = track.sr;
  const fi = Math.min(n, Math.round(o.fadeIn * sr));
  const fo = Math.min(n, Math.round(o.fadeOut * sr));
  for (let i = 0; i < fi; i++) data[i] *= i / fi;
  for (let i = 0; i < fo; i++) data[n - 1 - i] *= i / fo;
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const v = Math.abs(data[i]);
    if (v > peak) peak = v;
  }
  if (peak > 1e-7) {
    const target = Math.pow(10, o.peakDb / 20);
    const scale = target / peak;
    for (let i = 0; i < n; i++) data[i] *= scale;
  }
  return track;
}

/* WAV: PCM 16 бит, моно. */
function encodeWav(track) {
  const n = track.length;
  const dataSize = n * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(track.sr, 24);
  buf.writeUInt32LE(track.sr * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < n; i++) {
    let v = track.data[i];
    if (v > 1) v = 1;
    else if (v < -1) v = -1;
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  return buf;
}

module.exports = {
  SAMPLE_RATE: SAMPLE_RATE,
  createTrack: createTrack,
  noteHz: noteHz,
  tone: tone,
  bell: bell,
  marimba: marimba,
  pluck: pluck,
  noise: noise,
  sparkle: sparkle,
  reverb: reverb,
  finalize: finalize,
  encodeWav: encodeWav
};
