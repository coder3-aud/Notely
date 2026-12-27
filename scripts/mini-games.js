const NotelyMiniGames = (() => {
function miniGamePositions() {
  const stageIndex = Math.min(profile.highestUnlockedStage - 1, STAGE_POSITIONS.length - 1);
  return STAGE_POSITIONS[stageIndex];
}

function chooseMiniNote(clef) {
  const choices = miniGamePositions().filter((position) => `${clef}:${position}` !== miniGameLastNoteKey);
  const position = choices[Math.floor(Math.random() * choices.length)];
  miniGameLastNoteKey = `${clef}:${position}`;
  return noteAtPosition(clef, position);
}

function clearMiniGameTimers() {
  if (miniGameTimerId !== null) window.clearInterval(miniGameTimerId);
  if (miniGameAdvanceTimeoutId !== null) window.clearTimeout(miniGameAdvanceTimeoutId);
  if (rhythmFrameId !== null) window.cancelAnimationFrame(rhythmFrameId);
  miniGameTimerId = null;
  miniGameAdvanceTimeoutId = null;
  rhythmFrameId = null;
}

function resetMiniAnswers() {
  miniGameNoteAnswers.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
  miniGameSequenceAnswers.innerHTML = "";
  miniGameTypeForm.reset();
  miniGameTypeInput.disabled = false;
  miniGameTypeSubmit.disabled = false;
  miniGameFeedback.className = "feedback";
  miniGameNextButton.hidden = true;
}

function startMiniGame(mode) {
  clearMiniGameTimers();
  miniGameMode = mode;
  miniGameRound = 0;
  miniGameScore = 0;
  miniGameStreak = 0;
  miniGameLastNoteKey = "";
  miniGameTimeLeft = 30;
  miniGameScoreLabel.textContent = "0";
  miniGameCard.hidden = false;
  miniGameFinish.hidden = true;
  miniGameNoteAnswers.hidden = mode !== "note-dash";
  miniGameSequenceAnswers.hidden = mode !== "staff-sequence";
  miniGameTypeForm.hidden = mode !== "typed-notes";
  miniGameTimerLabel.hidden = mode !== "note-dash";
  miniGameEyebrow.textContent = mode === "note-dash"
    ? "QUICK GAME · 30 SECONDS"
    : mode === "staff-sequence"
      ? "QUICK GAME · 5 PHRASES"
      : `RHYTHM GAME · ${RHYTHM_NOTE_COUNT} NOTES`;
  miniGameTitle.textContent = mode === "note-dash"
    ? "Note Dash"
    : mode === "staff-sequence"
      ? "Staff Scramble"
      : "Note Highway";
  miniGamePrompt.textContent = mode === "note-dash"
    ? "Name the note before the clock runs out"
    : mode === "staff-sequence"
      ? "Which note sequence is written here?"
      : "Type the note letter as it reaches the beat line.";
  miniGameTimerLabel.textContent = "30";
  miniGameProgress.style.width = "100%";
  miniGameRoundLabel.textContent = mode === "note-dash"
    ? "NOTE DASH"
    : mode === "staff-sequence"
      ? "PHRASE 1 OF 5"
      : `NOTE 1 OF ${RHYTHM_NOTE_COUNT}`;
  resetMiniAnswers();
  showScreen("mini");

  if (mode === "note-dash") {
    nextDashNote();
    miniGameTimerId = window.setInterval(() => {
      miniGameTimeLeft -= 1;
      miniGameTimerLabel.textContent = String(miniGameTimeLeft);
      miniGameProgress.style.width = `${(miniGameTimeLeft / 30) * 100}%`;
      if (miniGameTimeLeft <= 0) finishMiniGame();
    }, 1000);
  } else if (mode === "staff-sequence") {
    nextSequenceQuestion();
  } else if (mode === "typed-notes") {
    startRhythmGame();
  } else {
    throw new Error(`Unknown mini-game mode: ${mode}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextDashNote() {
  miniGameRound += 1;
  currentClef = miniGameRound % 2 === 1 ? "treble" : "bass";
  miniGameNote = chooseMiniNote(currentClef);
  miniGameAnswered = false;
  miniGameClefLabel.textContent = currentClef.toUpperCase() + " CLEF";
  miniGameRoundLabel.textContent = `NOTE ${miniGameRound}`;
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = miniGameStreak > 1 ? `Keep it up — ${miniGameStreak} in a row!` : "Ready, set, read!";
  miniGameNoteAnswers.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
  renderStaffInto(miniGameStaff, miniGameNote);
}

function handleDashAnswer(event) {
  const button = event.target.closest("button[data-answer]");
  if (button) submitDashAnswer(button.dataset.answer, button);
}

function submitDashAnswer(answer, button = null, playedNote = "") {
  if (miniGameMode !== "note-dash" || miniGameAnswered || miniGameTimeLeft <= 0) return;

  miniGameAnswered = true;
  const correct = answer === miniGameNote.name;
  miniGameNoteAnswers.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.answer === miniGameNote.name) answerButton.classList.add("correct");
  });
  if (correct) {
    miniGameScore += 1;
    miniGameStreak += 1;
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = miniGameStreak > 1
      ? `Yes! ${miniGameStreak} note streak!`
      : "Yes! That's the note.";
  } else {
    miniGameStreak = 0;
    button?.classList.add("incorrect");
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `${playedNote ? `You played ${playedNote}. ` : ""}Not quite — it's ${miniGameNote.name}${miniGameNote.octave}.`;
  }
  miniGameScoreLabel.textContent = String(miniGameScore);
  miniGameAdvanceTimeoutId = window.setTimeout(() => {
    miniGameAdvanceTimeoutId = null;
    if (miniGameMode === "note-dash" && miniGameTimeLeft > 0) nextDashNote();
  }, 350);
}

function randomMiniSequence(clef) {
  return Array.from({ length: 3 }, () => chooseMiniNote(clef));
}

function sequenceKey(notes) {
  return notes.map((note) => `${note.name}${note.octave}`).join("-");
}

function sequenceLabel(notes) {
  return notes.map((note) => `${note.name}${note.octave}`).join(" · ");
}

function nextSequenceQuestion() {
  if (miniGameRound >= 5) {
    finishMiniGame();
    return;
  }

  miniGameRound += 1;
  currentClef = miniGameRound % 2 === 1 ? "treble" : "bass";
  miniGameSequence = randomMiniSequence(currentClef);
  miniGameAnswered = false;
  miniGameRoundLabel.textContent = `PHRASE ${miniGameRound} OF 5`;
  miniGameClefLabel.textContent = currentClef.toUpperCase() + " CLEF";
  miniGameProgress.style.width = `${((miniGameRound - 1) / 5) * 100}%`;
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = "Read left to right, then pick the phrase.";
  miniGameNextButton.hidden = true;
  miniGameNextButton.textContent = miniGameRound === 5 ? "See my score" : "Next phrase";
  miniGameNextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  renderSequenceStaffInto(miniGameStaff, miniGameSequence, currentClef);

  const answerOptions = [miniGameSequence];
  const correctKey = sequenceKey(miniGameSequence);
  while (answerOptions.length < 4) {
    const option = randomMiniSequence(currentClef);
    if (!answerOptions.some((answer) => sequenceKey(answer) === sequenceKey(option))) {
      answerOptions.push(option);
    }
  }
  for (let index = answerOptions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [answerOptions[index], answerOptions[swapIndex]] = [answerOptions[swapIndex], answerOptions[index]];
  }
  miniGameSequenceAnswers.innerHTML = answerOptions.map((option) => {
    const isCorrect = sequenceKey(option) === correctKey;
    return `<button class="sequence-answer-button" type="button" data-correct="${isCorrect}">${sequenceLabel(option)}</button>`;
  }).join("");
}

function handleSequenceAnswer(event) {
  const button = event.target.closest("button[data-correct]");
  if (!button || miniGameMode !== "staff-sequence" || miniGameAnswered) return;

  miniGameAnswered = true;
  const correct = button.dataset.correct === "true";
  miniGameSequenceAnswers.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.correct === "true") answerButton.classList.add("correct");
  });
  if (correct) {
    miniGameScore += 1;
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = "Lovely reading — that's the phrase.";
  } else {
    button.classList.add("incorrect");
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `The notes were ${sequenceLabel(miniGameSequence)}.`;
  }
  miniGameScoreLabel.textContent = String(miniGameScore);
  miniGameProgress.style.width = `${(miniGameRound / 5) * 100}%`;
  miniGameNextButton.textContent = miniGameRound === 5 ? "See my score" : "Next phrase";
  miniGameNextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  miniGameNextButton.hidden = false;
}

function renderRhythmStaff() {
  const laneBase = { treble: 94, bass: 194 };
  const staffLines = Object.entries(laneBase).map(([clef, baseY]) => {
    return Array.from({ length: 5 }, (_, index) => {
      const y = baseY - index * 10;
      return `<line class="rhythm-staff-line" x1="30" y1="${y}" x2="580" y2="${y}" />`;
    }).join("");
  }).join("");
  const clefs = `
    <text class="rhythm-lane-clef" x="42" y="106" font-size="68">𝄞</text>
    <text class="rhythm-lane-clef rhythm-lane-clef-bass" x="42" y="193" font-size="68">𝄢</text>`;
  const noteGroups = rhythmNotes.map(({ note, clef }, index) => {
    const baseY = laneBase[clef];
    const y = baseY - note.staffStep * 5;
    const stemY = note.staffStep >= 4 ? y + 38 : y - 38;
    const ledgerSteps = note.staffStep < 0
      ? Array.from({ length: Math.floor(-note.staffStep / 2) }, (_, line) => -(line + 1) * 2)
      : Array.from({ length: Math.max(0, Math.floor((note.staffStep - 8) / 2)) }, (_, line) => 10 + line * 2);
    const ledgers = ledgerSteps.map((step) => {
      const lineY = baseY - step * 5;
      return `<line class="rhythm-ledger-line" x1="-14" y1="${lineY}" x2="14" y2="${lineY}" />`;
    }).join("");
    return `
      <g class="rhythm-note" data-rhythm-index="${index}" transform="translate(${RHYTHM_HIT_X} 0)">
        ${ledgers}
        <line class="rhythm-note-stem" x1="8" y1="${y}" x2="8" y2="${stemY}" />
        <ellipse class="rhythm-note-head" cx="0" cy="${y}" rx="9" ry="6" transform="rotate(-24 0 ${y})" />
      </g>`;
  }).join("");
  miniGameStaff.innerHTML = `
    <svg class="rhythm-staff-svg" viewBox="0 0 600 230" role="img" aria-label="Treble and bass clef notes scroll toward the beat line">
      ${staffLines}
      ${clefs}
      <text class="rhythm-hit-label" x="${RHYTHM_HIT_X}" y="22" text-anchor="middle">HIT</text>
      <line class="rhythm-hit-line" x1="${RHYTHM_HIT_X}" y1="30" x2="${RHYTHM_HIT_X}" y2="216" />
      ${noteGroups}
    </svg>`;
  rhythmNotes.forEach((rhythmNote, index) => {
    rhythmNote.element = miniGameStaff.querySelector(`[data-rhythm-index="${index}"]`);
  });
}

function updateRhythmProgress() {
  const resolved = rhythmNotes.filter((rhythmNote) => rhythmNote.status !== "pending").length;
  miniGameRound = resolved;
  miniGameRoundLabel.textContent = `NOTE ${Math.min(resolved + 1, RHYTHM_NOTE_COUNT)} OF ${RHYTHM_NOTE_COUNT}`;
  miniGameProgress.style.width = `${(resolved / RHYTHM_NOTE_COUNT) * 100}%`;
}

function startRhythmGame() {
  rhythmNotes = Array.from({ length: RHYTHM_NOTE_COUNT }, (_, index) => {
    const clef = index % 2 === 0 ? "treble" : "bass";
    return {
      note: chooseMiniNote(clef),
      clef,
      targetTime: RHYTHM_LEAD_MS + index * RHYTHM_BEAT_MS,
      status: "pending",
      element: null,
    };
  });
  miniGameClefLabel.textContent = "TREBLE + BASS";
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = "Press Enter as each note reaches the line.";
  miniGameTypeInput.value = "";
  miniGameTypeInput.disabled = false;
  miniGameTypeSubmit.disabled = false;
  miniGameNextButton.hidden = true;
  miniGameProgress.style.width = "0%";
  renderRhythmStaff();
  rhythmStartTime = performance.now();
  rhythmFrameId = window.requestAnimationFrame(updateRhythmGame);
  miniGameTypeInput.focus({ preventScroll: true });
}

function updateRhythmGame(now) {
  if (miniGameMode !== "typed-notes") return;

  const elapsed = now - rhythmStartTime;
  rhythmNotes.forEach((rhythmNote) => {
    const x = RHYTHM_HIT_X + (rhythmNote.targetTime - elapsed) * RHYTHM_PIXELS_PER_MS;
    rhythmNote.element.setAttribute("transform", `translate(${x.toFixed(2)} 0)`);
    if (rhythmNote.status === "pending" && elapsed > rhythmNote.targetTime + RHYTHM_HIT_WINDOW_MS) {
      rhythmNote.status = "missed";
      rhythmNote.element.classList.add("is-missed");
      miniGameStreak = 0;
      miniGameFeedback.className = "feedback is-incorrect";
      miniGameFeedbackText.textContent = `Missed ${rhythmNote.note.name}${rhythmNote.note.octave}. Watch for the next one.`;
    }
  });
  updateRhythmProgress();
  if (miniGameRound >= RHYTHM_NOTE_COUNT) {
    finishMiniGame();
    return;
  }
  rhythmFrameId = window.requestAnimationFrame(updateRhythmGame);
}

function handleTypedNoteAnswer(event) {
  event.preventDefault();
  if (miniGameMode !== "typed-notes" || !miniGameTypeInput.reportValidity()) return;

  submitRhythmNote(miniGameTypeInput.value.trim().toUpperCase(), true);
}

function submitRhythmNote(noteName, focusInput = false) {
  const elapsed = performance.now() - rhythmStartTime;
  const target = rhythmNotes
    .filter((rhythmNote) => rhythmNote.status === "pending")
    .map((rhythmNote) => ({ rhythmNote, offset: Math.abs(elapsed - rhythmNote.targetTime) }))
    .filter(({ offset }) => offset <= RHYTHM_HIT_WINDOW_MS)
    .sort((left, right) => left.offset - right.offset)[0];

  if (!target) {
    miniGameFeedback.className = "feedback";
    miniGameFeedbackText.textContent = "Wait for a note to reach the beat line.";
    miniGameTypeInput.value = "";
    if (focusInput) miniGameTypeInput.focus({ preventScroll: true });
    return;
  }

  const { rhythmNote, offset } = target;
  const correct = noteName === rhythmNote.note.name;
  rhythmNote.status = correct ? "hit" : "missed";
  rhythmNote.element.classList.add(correct ? "is-hit" : "is-missed");
  if (correct) {
    miniGameScore += 1;
    miniGameStreak += 1;
    const timing = offset <= 150 ? "Perfect" : "On beat";
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = `${timing}! ${rhythmNote.note.name}${rhythmNote.note.octave}.`;
  } else {
    miniGameStreak = 0;
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `Not quite — it's ${rhythmNote.note.name}${rhythmNote.note.octave}.`;
  }
  miniGameTypeInput.value = "";
  miniGameScoreLabel.textContent = String(miniGameScore);
  updateRhythmProgress();
  if (focusInput) miniGameTypeInput.focus({ preventScroll: true });
}

function nextMiniGameQuestion() {
  if (miniGameMode === "staff-sequence") {
    nextSequenceQuestion();
  }
}

function finishMiniGame() {
  clearMiniGameTimers();
  const statKeys = {
    "note-dash": "noteDashBest",
    "staff-sequence": "staffSequenceBest",
    "typed-notes": "typedNoteBest",
  };
  const statKey = statKeys[miniGameMode];
  if (!statKey) throw new Error(`Unknown mini-game mode: ${miniGameMode}`);
  const previousBest = profile.miniGameStats[statKey];
  const newBest = miniGameScore > previousBest;
  profile.miniGameStats[statKey] = Math.max(previousBest, miniGameScore);
  saveProfile();

  miniGameCard.hidden = true;
  miniGameFinish.hidden = false;
  miniGameFinishTitle.textContent = newBest ? "New personal best!" : "Nice reading!";
  miniGameFinalScore.textContent = String(miniGameScore);
  miniGameScoreCaption.textContent = miniGameMode === "note-dash"
    ? "notes named"
    : miniGameMode === "staff-sequence"
      ? "phrases matched out of 5"
      : `notes hit on beat out of ${RHYTHM_NOTE_COUNT}`;
  miniGameFinishCopy.textContent = miniGameMode === "note-dash"
    ? "The notes kept coming. Have another go and see if you can beat your score."
    : miniGameMode === "staff-sequence"
      ? "You read the notes from left to right. Ready for another round?"
      : "You kept up with the scrolling notes. Ready to play the beat again?";
  miniGameFooter.textContent = miniGameMode === "note-dash"
    ? "30 seconds · Treble and bass clef"
    : miniGameMode === "staff-sequence"
      ? "5 phrases · Treble and bass clef"
      : `${RHYTHM_NOTE_COUNT} notes · Treble and bass clef`;
  renderDashboard();
  showScreen("mini");
}

function leaveMiniGame() {
  clearMiniGameTimers();
  miniGameMode = "";
  renderDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}


  return {
    miniGamePositions,
    chooseMiniNote,
    clearMiniGameTimers,
    resetMiniAnswers,
    startMiniGame,
    nextDashNote,
    handleDashAnswer,
    submitDashAnswer,
    randomMiniSequence,
    sequenceKey,
    sequenceLabel,
    nextSequenceQuestion,
    handleSequenceAnswer,
    renderRhythmStaff,
    updateRhythmProgress,
    startRhythmGame,
    updateRhythmGame,
    handleTypedNoteAnswer,
    submitRhythmNote,
    nextMiniGameQuestion,
    finishMiniGame,
    leaveMiniGame,
  };
})();

const { miniGamePositions, chooseMiniNote, clearMiniGameTimers, resetMiniAnswers, startMiniGame, nextDashNote, handleDashAnswer, randomMiniSequence, sequenceKey, sequenceLabel, nextSequenceQuestion, handleSequenceAnswer, renderRhythmStaff, updateRhythmProgress, startRhythmGame, updateRhythmGame, handleTypedNoteAnswer, nextMiniGameQuestion, finishMiniGame, leaveMiniGame } = NotelyMiniGames;
