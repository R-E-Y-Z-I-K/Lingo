'use strict';

/* =========================================================
   События
   ========================================================= */

function handleClick(event) {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'nav') {
    sounds.navigate();
    navigate(target.dataset.tab);
  } else if (action === 'toggle-theme') {
    toggleTheme();
  } else if (action === 'toggle-sound') {
    const turningOn = !state.sound;
    if (turningOn) {
      state.sound = true;
      saveState();
      renderChrome();
      sounds.powerOn();
      toast('Звук включён', '🔊');
    } else {
      sounds.powerOff();
      state.sound = false;
      saveState();
      renderChrome();
      toast('Звук выключен', '🔇');
    }
  } else if (action === 'start-lesson') {
    handleLessonClick(target.dataset.lesson);
  } else if (action === 'start-current') {
    startCurrentLesson();
  } else if (action === 'set-trainer') {
    setTrainerOption(target.dataset.key, target.dataset.value);
  } else if (action === 'trainer-start') {
    startTrainingFromConfig();
  } else if (action === 'vocab-filter') {
    ui.vocab.filter = target.dataset.filter;
    sounds.select();
    renderScreen();
  } else if (action === 'vocab-unit') {
    ui.vocab.unit = target.dataset.unit;
    sounds.select();
    renderScreen();
  } else if (action === 'vocab-clear') {
    ui.vocab.search = '';
    sounds.clear();
    renderScreen();
    const input = document.getElementById('vocab-search');
    if (input) input.focus();
  } else if (action === 'vocab-reset') {
    ui.vocab = { search: '', filter: 'all', unit: 'all' };
    sounds.clear();
    renderScreen();
  } else if (action === 'toggle-fav') {
    const id = Number(target.dataset.word);
    const st = getWordStats(id);
    st.fav = !st.fav;
    saveState();
    if (st.fav) sounds.favorite(); else sounds.favoriteOff();
    refreshVocabList();
  } else if (action === 'speak') {
    sounds.click();
    speak(target.dataset.text, target);
  } else if (action === 'profile-reset') {
    openModal('reset');
  } else if (action === 'quiz-close') {
    if (!quiz) return;
    if (quiz.finished) returnFromResultPrimary();
    else openModal('quit');
  } else if (action === 'select-option') {
    selectOption(Number(target.dataset.index));
  } else if (action === 'check-answer') {
    checkAnswer();
  } else if (action === 'quiz-continue') {
    continueQuiz();
  } else if (action === 'restore-hearts') {
    restoreHearts();
  } else if (action === 'result-primary') {
    returnFromResultPrimary();
  } else if (action === 'result-mistakes') {
    repeatMistakesFromResult();
  } else if (action === 'result-repeat-lesson') {
    repeatLessonFromResult();
  } else if (action === 'result-trainer') {
    returnToTrainerFromResult();
  } else if (action === 'modal-close') {
    closeModal();
  } else if (action === 'modal-backdrop') {
    if (event.target === target) closeModal();
  } else if (action === 'modal-confirm-exit') {
    sounds.navigate();
    closeModal();
    closeQuizScreen();
    renderChrome();
    renderScreen();
  } else if (action === 'modal-confirm-reset') {
    resetAllProgress();
  }
}

function handleInput(event) {
  const target = event.target;
  if (target.id === 'vocab-search') {
    ui.vocab.search = target.value;
    const clearBtn = document.getElementById('vocab-clear');
    if (clearBtn) clearBtn.hidden = !target.value;
    refreshVocabList();
  } else if (target.id === 'answer-input' && quiz && !quiz.checked) {
    quiz.userAnswer = target.value;
    const btn = document.getElementById('check-btn');
    if (btn) btn.disabled = !target.value.trim();
  }
}

function trapModalFocus(event) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  const focusables = Array.from(root.querySelectorAll('button:not(:disabled), [href], input:not(:disabled)')).filter(function (el) {
    return el.getClientRects().length > 0;
  });
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !root.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || !root.contains(active))) {
    event.preventDefault();
    first.focus();
  }
}

function handleKeyDown(event) {
  if (ui.modal) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    } else if (event.key === 'Tab') {
      trapModalFocus(event);
    }
    return;
  }
  if (!quiz) return;
  const active = document.activeElement;
  if (quiz.finished) {
    if (event.key === 'Escape') {
      event.preventDefault();
      returnFromResultPrimary();
    } else if (event.key === 'Enter') {
      if (active && active.tagName === 'BUTTON' && !active.disabled && active.closest('#quiz-screen')) return;
      event.preventDefault();
      returnFromResultPrimary();
    }
    return;
  }
  if (event.key === 'Escape') {
    event.preventDefault();
    openModal('quit');
    return;
  }
  const q = currentQuestion();
  const focusedButton = !!(active && active.tagName === 'BUTTON' && !active.disabled && active.closest('#quiz-screen'));
  if (event.key === 'Enter') {
    if (focusedButton) {
      if (!active.classList.contains('option')) return;
      if (!quiz.checked && quiz.selected === null) return;
      event.preventDefault();
      if (quiz.checked) continueQuiz();
      else checkAnswer();
      return;
    }
    event.preventDefault();
    if (quiz.checked) continueQuiz();
    else checkAnswer();
    return;
  }
  if (/^[1-4]$/.test(event.key) && q && q.type === 'choice' && !quiz.checked) {
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
    event.preventDefault();
    selectOption(Number(event.key) - 1);
  }
}
