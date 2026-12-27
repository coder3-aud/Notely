signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = learnerNameInput.value.trim();
  if (!name) {
    learnerNameInput.focus();
    return;
  }
  profile = {
    name,
    stageOneComplete: false,
    bestStageOneScore: 0,
    highestUnlockedStage: 1,
    stageProgress: STAGES.map(() => ({ attempts: 0, hasPerfect: false, bestScore: 0, perfectRuns: 0 })),
    skillProgress: Object.fromEntries(TRACKED_SKILL_IDS.map((skillId) => [skillId, createSkillProgress()])),
    miniGameStats: { noteDashBest: 0, staffSequenceBest: 0, typedNoteBest: 0 },
    bossesDefeated: [],
    studioNotes: 0,
    ownedStudioItems: [...FREE_STUDIO_ITEM_IDS],
    equippedStudioItems: { ...DEFAULT_EQUIPPED_STUDIO_ITEMS },
    placementScore: null,
    placementSummary: "",
    developerMode: false,
    practiceStreak: 0,
    lastPracticeDate: "",
    preferences: { sound: true, reducedMotion: false, reminders: true },
    learningPathSelections: Object.fromEntries(SKILL_PATHS.map((skill) => [skill.id, skill.nodes[0].id])),
  };
  saveProfile();
  startPlacement();
});
signupBackButton.addEventListener("click", () => showScreen("signup"));
signupBackToHomeButton.addEventListener("click", () => showScreen("landing"));
avatar.addEventListener("click", openAccountSettings);
accountBackButton.addEventListener("click", renderDashboard);
saveAccountButton.addEventListener("click", () => {
  const name = accountNameInput.value.trim();
  if (!name) {
    accountFeedback.textContent = "Enter your name.";
    return;
  }
  profile.name = name;
  saveProfile();
  renderAccountSettings();
  accountFeedback.textContent = "Profile saved.";
});
accountSoundToggle.addEventListener("change", () => {
  profile.preferences.sound = accountSoundToggle.checked;
  saveProfile();
});
accountReducedMotionToggle.addEventListener("change", () => {
  profile.preferences.reducedMotion = accountReducedMotionToggle.checked;
  document.documentElement.classList.toggle("reduce-motion", accountReducedMotionToggle.checked);
  saveProfile();
});
accountRemindersToggle.addEventListener("change", () => {
  profile.preferences.reminders = accountRemindersToggle.checked;
  saveProfile();
});
resetProfileButton.addEventListener("click", () => {
  const confirmed = window.confirm("Reset your profile? This clears your saved progress, badges, Notes, and preferences.");
  if (!confirmed) return;
  profile = null;
  localStorage.removeItem(PROFILE_STORAGE_KEY);
  localStorage.removeItem(PROFILE_KEY);
  const count = Number(getCookie(PROFILE_COOKIE_COUNT));
  if (Number.isInteger(count) && count > 0) {
    for (let index = 0; index < count; index += 1) clearCookie(`${PROFILE_COOKIE}-${index}`);
  }
  clearCookie(PROFILE_COOKIE_COUNT);
  clearCookie(PROFILE_COOKIE);
  avatar.hidden = true;
  publicProfileButton.textContent = "Create profile";
  showScreen("landing");
});
landingCreateButton.addEventListener("click", openAccountCreation);
landingCreateFooterButton.addEventListener("click", openAccountCreation);
landingCreateFinalButton.addEventListener("click", openAccountCreation);
publicProfileButton.addEventListener("click", () => {
  if (profile) renderDashboard();
  else openAccountCreation();
});
placementAnswerGrid.addEventListener("click", handlePlacementAnswer);
placementNextButton.addEventListener("click", nextPlacementQuestion);
startButton.addEventListener("click", openPracticeMenu);
practiceMenuBackButton.addEventListener("click", renderDashboard);
practicePathGrid.addEventListener("click", handlePracticePathClick);
practicePathGrid.addEventListener("click", handlePracticeRoadmapClick);
openStudioButton.addEventListener("click", openStudio);
openShopButton.addEventListener("click", () => openShop());
openAlbumButton.addEventListener("click", openAlbum);
albumBackButton.addEventListener("click", renderDashboard);
studioBackButton.addEventListener("click", renderDashboard);
studioShopButton.addEventListener("click", () => openShop("all", "studio"));
studioEquipment.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-shop-category]");
  if (button) openShop(button.dataset.shopCategory, "studio");
});
shopBackButton.addEventListener("click", closeShop);
shopFilters.addEventListener("click", handleShopFilter);
shopItems.addEventListener("click", handleShopItemAction);
openPathButton.addEventListener("click", openRoadmap);
pathBackButton.addEventListener("click", renderDashboard);
pathSkillGrid.addEventListener("click", handleSkillPathClick);
developerModeButton.addEventListener("click", openDeveloperScreen);
developerBackButton.addEventListener("click", renderDashboard);
developerToggleButton.addEventListener("click", toggleDeveloperMode);
developerSkillGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-dev-lesson]");
  if (!button) return;
  const [skillId, stageNumber] = button.dataset.devLesson.split(":");
  startGameForSkillStage(skillId, Number(stageNumber), true, "developer");
});
skillTreeBackButton.addEventListener("click", closeSkillTree);
skillTreeNodes.addEventListener("click", handleSkillTreeNodeClick);
chooseStartButton.addEventListener("click", saveSkillStartingPoint);
practiceSelectedButton.addEventListener("click", practiceSelectedSkillTopic);
tutorialBackButton.addEventListener("click", closeTutorial);
tutorialStartButton.addEventListener("click", beginCurrentLesson);
playAgainButton.addEventListener("click", () => {
  if (currentBoss) {
    startBossBattle(currentBoss.index);
    return;
  }
  startGameForSkillStage(currentGameSkillId, currentStage, developerPreview, tutorialReturnScreen, false);
});
backButton.addEventListener("click", () => {
  if (currentBoss) openWorld();
  else if (developerPreview) openDeveloperScreen();
  else openPracticeMenu();
});
homeButton.addEventListener("click", () => {
  if (currentBoss) openWorld();
  else if (developerPreview) openDeveloperScreen();
  else openPracticeMenu();
});
nextButton.addEventListener("click", nextRound);
answerGrid.addEventListener("click", handleAnswer);
miniGameTiles.forEach((tile) => tile.addEventListener("click", () => startMiniGame(tile.dataset.miniGame)));
miniBackButton.addEventListener("click", leaveMiniGame);
miniGameHomeButton.addEventListener("click", leaveMiniGame);
miniGameReplayButton.addEventListener("click", () => startMiniGame(miniGameMode));
miniGameNoteAnswers.addEventListener("click", handleDashAnswer);
miniGameSequenceAnswers.addEventListener("click", handleSequenceAnswer);
miniGameTypeForm.addEventListener("submit", handleTypedNoteAnswer);
miniGameNextButton.addEventListener("click", nextMiniGameQuestion);
worldNodes.addEventListener("click", (event) => {
  const node = event.target.closest("[data-boss]");
  if (node) moveWorldPlayer(Number(node.dataset.boss));
});
worldPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-fight]");
  if (button) startBossBattle(Number(button.dataset.fight));
});
worldBackButton.addEventListener("click", renderDashboard);
openWorldButton.addEventListener("click", openWorld);
document.addEventListener("keydown", (event) => {
  if (worldScreen.hidden || event.target.closest("input, textarea")) return;
  if (event.key === "ArrowRight") moveWorldPlayer(worldPosition + 1);
  else if (event.key === "ArrowLeft") moveWorldPlayer(worldPosition - 1);
  else if (event.key === "Enter" && event.target === document.body) startBossBattle(worldPosition);
});

initializeProfile();
