const NotelyLessons = (() => {
function startPlacement() {
  placementRound = 0;
  placementScore = 0;
  placementLastNoteStep = -1;
  showScreen("placement");
  nextPlacementQuestion();
}

function startGame() {
  startGameForStage(Math.min(profile.highestUnlockedStage, PLAYABLE_STAGES));
}

function startGameForStage(stageNumber) {
  startGameForSkillStage("sight-reading", stageNumber);
}

function startGameForSkillStage(
  skillId,
  stageNumber,
  fromDeveloper = false,
  returnScreen = "practice-menu",
  showTutorial = true,
) {
  const skill = SKILL_PATHS.find((item) => item.id === skillId);
  if (!skill || stageNumber < 1 || stageNumber > getHighestUnlockedStage(skillId)) {
    renderDashboard();
    return;
  }

  currentBoss = null;
  currentGameSkillId = skillId;
  developerPreview = fromDeveloper;
  tutorialReturnScreen = returnScreen;
  currentStage = stageNumber;
  if (showTutorial) {
    renderTutorial();
    showScreen("tutorial");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  beginCurrentLesson();
}

function renderTutorial() {
  const skill = SKILL_PATHS.find((item) => item.id === currentGameSkillId);
  const node = skill.nodes[currentStage - 1];
  const tutorial = LESSON_TUTORIALS[currentGameSkillId][currentStage - 1];
  tutorialEyebrow.textContent = currentGameSkillId === "sight-reading"
    ? `STAGE ${currentStage} · BEFORE YOU START`
    : `TOPIC ${currentStage} · BEFORE YOU START`;
  tutorialTitle.textContent = "Here's what to expect";
  tutorialIcon.textContent = skill.icon;
  tutorialSkill.textContent = skill.title.toUpperCase();
  tutorialTopic.textContent = node.title;
  tutorialDescription.textContent = node.description;
  tutorialGoal.textContent = tutorial[0];
  tutorialInstructions.textContent = TUTORIAL_INSTRUCTIONS[currentGameSkillId];
  tutorialExample.textContent = tutorial[1];
  tutorialTip.textContent = tutorial[2];
}

function beginCurrentLesson() {
  const skill = SKILL_PATHS.find((item) => item.id === currentGameSkillId);
  currentRound = 0;
  score = 0;
  streak = 0;
  gameFinished = false;
  lastNoteKey = "";
  scoreLabel.textContent = "0";
  gameEyebrow.textContent = currentGameSkillId === "sight-reading"
    ? `STAGE ${currentStage}`
    : `${skill.title.toUpperCase()} · TOPIC ${currentStage}`;
  gameTitle.textContent = skill.nodes[currentStage - 1].title;
  document.querySelector(".game-footnote").textContent = `${skill.title} challenge · 10 questions`;
  bossHud.hidden = !currentBoss;
  if (currentBoss) {
    bossHp = BOSS_HP;
    playerHearts = PLAYER_HEARTS;
    gameEyebrow.textContent = `BOSS BATTLE · ${currentBoss.zone.toUpperCase()}`;
    gameTitle.textContent = currentBoss.name;
    document.querySelector(".game-footnote").textContent = `Land ${BOSS_HP} hits before you lose all ${PLAYER_HEARTS} hearts`;
    bossFighter.textContent = currentBoss.icon;
    bossName.textContent = currentBoss.name;
    updateBossHud();
  }
  showScreen("game");
  nextRound();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeTutorial() {
  if (tutorialReturnScreen === "developer") {
    openDeveloperScreen();
    return;
  }
  if (tutorialReturnScreen === "skill-tree") {
    openSkillTree(currentGameSkillId, `${currentGameSkillId === "sight-reading" ? "stage" : "topic"}-${currentStage}`, "skill-tree");
    return;
  }
  openPracticeMenu();
}

function nextPlacementQuestion() {
  if (placementRound >= PLACEMENT_ROUNDS) {
    finishPlacement();
    return;
  }

  const choices = NOTES.filter((note) => note.step !== placementLastNoteStep);
  placementNote = choices[Math.floor(Math.random() * choices.length)];
  placementLastNoteStep = placementNote.step;
  placementRound += 1;
  placementAnswered = false;
  placementRoundLabel.textContent = `QUESTION ${placementRound} OF ${PLACEMENT_ROUNDS}`;
  placementProgress.style.width = `${((placementRound - 1) / PLACEMENT_ROUNDS) * 100}%`;
  placementFeedback.className = "feedback";
  placementFeedbackText.textContent = "Pick the note you think it is.";
  placementNextButton.hidden = true;
  placementAnswerGrid.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
  renderStaffInto(placementStaffWrap, { ...placementNote, clef: "treble" });
}

function handlePlacementAnswer(event) {
  const button = event.target.closest("button[data-answer]");
  if (button) submitPlacementAnswer(button.dataset.answer, button);
}

function submitPlacementAnswer(answer, button = null, playedNote = "") {
  if (placementAnswered) return;

  placementAnswered = true;
  const isCorrect = answer === placementNote.name;
  placementScore += Number(isCorrect);
  placementAnswerGrid.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.answer === placementNote.name) {
      answerButton.classList.add("correct");
    }
  });
  if (isCorrect) {
    placementFeedback.classList.add("is-correct");
    placementFeedbackText.textContent = "That's right!";
  } else {
    button?.classList.add("incorrect");
    placementFeedback.classList.add("is-incorrect");
    placementFeedbackText.textContent = `${playedNote ? `You played ${playedNote}. ` : ""}That's ${placementNote.name}${placementNote.octave}. Keep going!`;
  }
  placementProgress.style.width = `${(placementRound / PLACEMENT_ROUNDS) * 100}%`;
  placementNextButton.textContent = placementRound === PLACEMENT_ROUNDS ? "See my starting point" : "Next question";
  placementNextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  placementNextButton.hidden = false;
}

function finishPlacement() {
  const level = placementScore <= 1
    ? "Just getting started"
    : placementScore <= 3
      ? "Building note-reading confidence"
      : "Comfortable with treble notes";
  profile.placementScore = placementScore;
  profile.placementSummary = `${level} · ${placementScore} of ${PLACEMENT_ROUNDS} notes`;
  saveProfile();
  renderDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextRound() {
  if (currentBoss && (bossHp <= 0 || playerHearts <= 0)) {
    finishBossBattle();
    return;
  }
  if (currentRound >= TOTAL_ROUNDS) {
    finishGame();
    return;
  }

  currentRound += 1;
  currentClef = currentRound % 2 === 1 ? "treble" : "bass";
  currentQuestion = currentGameSkillId === "sight-reading"
    ? createStageQuestion(currentStage, currentClef, currentRound)
    : createTopicQuestion(currentGameSkillId, currentStage, currentClef, currentRound);
  currentNote = currentQuestion.note ?? null;
  answered = false;
  roundLabel.textContent = currentBoss ? `ATTACK ${currentRound}` : `QUESTION ${currentRound} OF ${TOTAL_ROUNDS}`;
  roundProgress.style.width = currentBoss ? `${((BOSS_HP - bossHp) / BOSS_HP) * 100}%` : `${((currentRound - 1) / TOTAL_ROUNDS) * 100}%`;
  streakLabel.textContent = streak > 1 ? `✦ ${streak} in a row` : "";
  clefLabel.textContent = currentClef.toUpperCase() + " CLEF";
  questionPrompt.textContent = currentQuestion.prompt;
  feedback.className = "feedback";
  feedbackText.textContent = "Take a breath and trust your ears.";
  nextButton.hidden = true;
  answerGrid.classList.toggle("answer-grid-compact", currentQuestion.choices.length <= 4);
  answerGrid.setAttribute("aria-label", currentQuestion.prompt);
  answerGrid.innerHTML = currentQuestion.choices.map((choice) => (
    `<button class="answer-button" type="button" data-answer="${choice}">${choice}</button>`
  )).join("");
  staffWrap.innerHTML = renderStaffMarkup(
    currentQuestion.notes ?? (currentQuestion.note ? [currentQuestion.note] : []),
    currentQuestion.clef,
    currentQuestion.notation,
  );
}

function handleAnswer(event) {
  const button = event.target.closest("button[data-answer]");
  if (button) submitAnswer(button.dataset.answer, button);
}

function submitAnswer(answer, button = null, playedNote = "") {
  if (answered) return;

  answered = true;
  const isCorrect = answer === currentQuestion.answer;
  answerGrid.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.answer === currentQuestion.answer) {
      answerButton.classList.add("correct");
    }
  });

  if (isCorrect) {
    score += 1;
    streak += 1;
    scoreLabel.textContent = String(score);
    feedback.classList.add("is-correct");
    feedbackText.textContent = streak > 1 ? `That's it! ${streak} in a row!` : `That's right — ${currentQuestion.answerLabel}.`;
  } else {
    streak = 0;
    button?.classList.add("incorrect");
    feedback.classList.add("is-incorrect");
    feedbackText.textContent = `${playedNote ? `You played ${playedNote}. ` : ""}Not quite — the answer is ${currentQuestion.answerLabel}. You'll get the next one!`;
  }
  roundProgress.style.width = `${(currentRound / TOTAL_ROUNDS) * 100}%`;
  nextButton.textContent = currentRound === TOTAL_ROUNDS
    ? "See your score"
    : currentQuestion.type === "note" ? "Next note" : "Next question";
  if (currentBoss) {
    if (isCorrect) bossHp -= 1;
    else playerHearts -= 1;
    feedbackText.textContent = isCorrect
      ? `Direct hit! ${currentQuestion.answerLabel} was right.`
      : `${currentBoss.name} strikes back! The answer was ${currentQuestion.answerLabel}.`;
    updateBossHud(isCorrect ? "boss-hit" : "player-hit");
    roundProgress.style.width = `${((BOSS_HP - bossHp) / BOSS_HP) * 100}%`;
    nextButton.textContent = bossHp <= 0 ? "Claim victory" : playerHearts <= 0 ? "Face defeat" : "Attack again";
  }
  nextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  nextButton.hidden = false;
}

function finishGame() {
  if (gameFinished) return;
  gameFinished = true;
  resultsTitle.textContent = "Lovely playing.";
  homeButton.textContent = "Back to skill paths";
  playAgainButton.querySelector("span").textContent = "Play again";
  const noteReward = LESSON_NOTE_REWARD + (score === TOTAL_ROUNDS ? PERFECT_NOTE_BONUS : 0);
  finalScore.textContent = `${score}/${TOTAL_ROUNDS}`;
  if (profile.developerMode) {
    resultsCopy.textContent = "Developer preview complete. This run did not change your progress, badges, or Notes.";
    stageProgressResult.textContent = "Preview only — your saved learning data is unchanged.";
    showScreen("results");
    return;
  }
  const skill = SKILL_PATHS.find((item) => item.id === currentGameSkillId);
  const progress = getStageProgress(currentGameSkillId, currentStage);
  const previousAlbumTier = getAlbumTier(progress);
  progress.attempts += 1;
  progress.bestScore = Math.max(progress.bestScore, score);
  if (score === TOTAL_ROUNDS) {
    progress.hasPerfect = true;
    progress.perfectRuns += 1;
  }
  profile.studioNotes += noteReward;
  updatePracticeStreak();

  const albumCard = ALBUM_CARDS.find((card) => (
    card.skillId === currentGameSkillId && getAlbumStage(card) === currentStage
  ));
  const albumTier = getAlbumTier(progress);
  const badgeTitle = albumCard?.title ?? skill.nodes[currentStage - 1].title;
  const albumMessage = albumTier && albumTier !== previousAlbumTier
    ? previousAlbumTier
      ? ` Your ${badgeTitle} badge leveled up to ${albumTier}.`
      : ` You earned the Bronze ${badgeTitle} badge.`
    : "";
  const stageComplete = stageIsComplete(progress);
  const highestUnlockedStage = getHighestUnlockedStage(currentGameSkillId);
  if (stageComplete && highestUnlockedStage === currentStage && currentStage < skill.nodes.length) {
    if (currentGameSkillId === "sight-reading") profile.highestUnlockedStage = currentStage + 1;
    else profile.skillProgress[currentGameSkillId].highestUnlockedStage = currentStage + 1;
  }
  profile.stageOneComplete = stageIsComplete(profile.stageProgress[0]);
  profile.bestStageOneScore = profile.stageProgress[0].bestScore;
  saveProfile();
  renderAlbum();
  renderDashboard();
  resultsCopy.textContent = score === TOTAL_ROUNDS
    ? `A perfect 100% run! You earned ${formatNotes(noteReward)}, including the ${PERFECT_NOTE_BONUS}-Note bonus.`
    : `Challenge complete! You earned ${formatNotes(noteReward)}. Keep practicing to earn a perfect score.`;
  resultsCopy.textContent += albumMessage;
  const nextStageUnlocked = stageComplete && getHighestUnlockedStage(currentGameSkillId) > currentStage;
  const attemptsRemaining = Math.max(0, 5 - progress.attempts);
  const requirements = [
    attemptsRemaining > 0 ? `${attemptsRemaining} more ${attemptsRemaining === 1 ? "challenge" : "challenges"}` : "five challenges done",
    progress.hasPerfect ? "100% score earned" : "one 100% score still needed",
  ];
  const topicLabel = currentGameSkillId === "sight-reading" ? "Stage" : "Topic";
  stageProgressResult.textContent = nextStageUnlocked
    ? `${topicLabel} ${currentStage + 1} unlocked! ${progress.attempts} challenges complete, with a perfect score.`
    : stageComplete
      ? currentStage === skill.nodes.length
        ? `Final ${topicLabel.toLowerCase()} complete! You have mastered this path.`
        : `${topicLabel} complete. You can replay it or move on to ${topicLabel} ${getHighestUnlockedStage(currentGameSkillId)}.`
      : `Progress: ${requirements.join(" · ")}.`;
  showScreen("results");
}

function updatePracticeStreak() {
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  if (profile.lastPracticeDate === todayKey) return;
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
  profile.practiceStreak = profile.lastPracticeDate === yesterdayKey
    ? profile.practiceStreak + 1
    : 1;
  profile.lastPracticeDate = todayKey;
}


  return {
    startPlacement,
    startGame,
    startGameForStage,
    startGameForSkillStage,
    renderTutorial,
    beginCurrentLesson,
    closeTutorial,
    nextPlacementQuestion,
    handlePlacementAnswer,
    submitPlacementAnswer,
    finishPlacement,
    nextRound,
    handleAnswer,
    submitAnswer,
    finishGame,
    updatePracticeStreak,
  };
})();

const { startPlacement, startGame, startGameForStage, startGameForSkillStage, renderTutorial, beginCurrentLesson, closeTutorial, nextPlacementQuestion, handlePlacementAnswer, finishPlacement, nextRound, handleAnswer, finishGame, updatePracticeStreak } = NotelyLessons;
