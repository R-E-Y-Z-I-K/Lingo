'use strict';

/* =========================================================
   Озвучка слов (Speech Synthesis)
   ========================================================= */

function speak(text, button) {
  if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
    toast('Озвучка не поддерживается этим браузером', '🔇');
    return;
  }
  try {
    window.speechSynthesis.cancel();
    document.querySelectorAll('.is-speaking').forEach(function (el) { el.classList.remove('is-speaking'); });
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.84;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const voice =
      voices.find(function (v) { return /^en[-_]US/i.test(v.lang) && /natural|google|samantha|zira|aria|jenny/i.test(v.name); }) ||
      voices.find(function (v) { return /^en[-_]US/i.test(v.lang); }) ||
      voices.find(function (v) { return /^en[-_](GB|AU|CA)/i.test(v.lang); }) ||
      voices.find(function (v) { return /^en/i.test(v.lang); });
    if (voice) utterance.voice = voice;
    if (button) button.classList.add('is-speaking');
    const clearSpeaking = function () {
      if (button) button.classList.remove('is-speaking');
    };
    utterance.onend = clearSpeaking;
    utterance.onerror = clearSpeaking;
    window.speechSynthesis.speak(utterance);
    if (button) window.setTimeout(clearSpeaking, 2200);
  } catch (err) {
    if (button) button.classList.remove('is-speaking');
    toast('Не удалось включить озвучку', '🔇');
  }
}
