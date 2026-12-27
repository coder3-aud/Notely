(() => {
  const connectButton = document.querySelector("#midi-connect");
  const status = document.querySelector("#midi-status");
  let midiInput;
  let midiModule;

  function answerButton(grid, answer) {
    return [...grid.querySelectorAll("button[data-answer]")].find((button) => button.dataset.answer === answer);
  }

  const options = {
    onStatus: (message) => { status.textContent = message; },
    onNote: ({ name, pitchClass }) => {
      if (!placementScreen.hidden) {
        NotelyLessons.submitPlacementAnswer(name, answerButton(placementAnswerGrid, name), name);
      } else if (!gameScreen.hidden && (currentQuestion?.type === "note" || currentQuestion?.midiAccidental)) {
        const answer = currentQuestion.midiAccidental &&
          pitchClass === midiModule.pitchClassForNote(currentQuestion.note.name, currentQuestion.midiAccidental)
          ? currentQuestion.answer : name;
        NotelyLessons.submitAnswer(answer, answerButton(answerGrid, answer), name);
      } else if (!miniGameScreen.hidden && !miniGameCard.hidden) {
        if (miniGameMode === "typed-notes") {
          NotelyMiniGames.submitRhythmNote(name);
        } else if (miniGameMode === "note-dash") {
          NotelyMiniGames.submitDashAnswer(name, answerButton(miniGameNoteAnswers, name), name);
        }
      }
    },
  };

  connectButton.addEventListener("click", async () => {
    connectButton.disabled = true;
    try {
      if (!midiInput) {
        try {
          midiModule = await import("./midi-input.mjs");
        } catch (error) {
          status.textContent = `Could not load MIDI support: ${error.message || error}. Open the app on HTTPS or localhost and try again.`;
          return;
        }
        midiInput = midiModule.createMidiInput(options);
      }
      await midiInput.connect();
    } finally {
      connectButton.disabled = false;
    }
  });
})();
