const NotelyWorld = (() => {
function updateBossHud(hitClass = "") {
  bossHearts.textContent = "♥".repeat(Math.max(playerHearts, 0)) + "♡".repeat(PLAYER_HEARTS - Math.max(playerHearts, 0));
  bossHearts.setAttribute("aria-label", `${playerHearts} of ${PLAYER_HEARTS} hearts left`);
  bossHealthBar.style.width = `${(Math.max(bossHp, 0) / BOSS_HP) * 100}%`;
  bossHealthLabel.setAttribute("aria-label", `${currentBoss.name} health: ${Math.max(bossHp, 0)} of ${BOSS_HP}`);
  bossHud.classList.remove("boss-hit", "player-hit");
  if (hitClass) {
    void bossHud.offsetWidth;
    bossHud.classList.add(hitClass);
  }
}

function isBossUnlocked(index) {
  return profile.developerMode || index === 0 || profile.bossesDefeated.includes(index - 1);
}

function startBossBattle(index) {
  if (!isBossUnlocked(index)) return;
  const boss = BOSSES[index];
  currentGameSkillId = "sight-reading";
  currentStage = boss.stage;
  developerPreview = profile.developerMode;
  tutorialReturnScreen = "world";
  beginCurrentLessonAsBoss(boss, index);
}

function beginCurrentLessonAsBoss(boss, index) {
  currentBoss = { ...boss, index };
  beginCurrentLesson();
}

function finishBossBattle() {
  if (gameFinished) return;
  gameFinished = true;
  const boss = currentBoss;
  const won = bossHp <= 0;
  const firstWin = won && !profile.bossesDefeated.includes(boss.index);
  const reward = won ? (firstWin ? BOSS_FIRST_WIN_NOTES : BOSS_REPEAT_WIN_NOTES) : 0;
  finalScore.textContent = `${score}/${currentRound}`;
  resultsTitle.textContent = won ? `${boss.name} defeated!` : "You were knocked out";
  homeButton.textContent = "Back to the world";
  playAgainButton.querySelector("span").textContent = won ? "Fight again" : "Try again";
  if (profile.developerMode) {
    resultsCopy.textContent = "Developer preview complete. This battle did not change your progress or Notes.";
    stageProgressResult.textContent = "Preview only — your saved data is unchanged.";
    showScreen("results");
    return;
  }
  const progress = getStageProgress("sight-reading", boss.stage);
  progress.attempts += 1;
  progress.bestScore = Math.max(progress.bestScore, score);
  if (won && playerHearts === PLAYER_HEARTS) {
    progress.hasPerfect = true;
    progress.perfectRuns += 1;
  }
  if (won) {
    if (firstWin) profile.bossesDefeated.push(boss.index);
    profile.studioNotes += reward;
    profile.highestUnlockedStage = Math.max(profile.highestUnlockedStage, Math.min(boss.stage + 1, STAGES.length));
    updatePracticeStreak();
  }
  profile.stageOneComplete = stageIsComplete(profile.stageProgress[0]);
  profile.bestStageOneScore = profile.stageProgress[0].bestScore;
  saveProfile();
  const next = BOSSES[boss.index + 1];
  resultsCopy.textContent = won
    ? `"${boss.defeat}" You earned ${formatNotes(reward)}${playerHearts === PLAYER_HEARTS ? " with a flawless fight" : ""}.`
    : `${boss.name} was too strong this time. Review the notes and try again.`;
  stageProgressResult.textContent = won
    ? firstWin
      ? next ? `${next.zone} is now open — ${next.name} awaits.` : "You cleared every boss in the realm so far. The Grand Concert Hall is still under construction!"
      : "You already cleared this zone — nice rematch."
    : `Boss health left: ${bossHp} of ${BOSS_HP}.`;
  showScreen("results");
}

function placeWorldPlayer() {
  const spot = BOSSES[worldPosition];
  worldPlayer.style.left = `${spot.x}%`;
  worldPlayer.style.top = `${spot.y}%`;
}

function renderWorld() {
  const defeated = profile.bossesDefeated.length;
  worldSummary.textContent = `${defeated} / ${BOSSES.length} bosses`;
  worldNodes.innerHTML = BOSSES.map((boss, index) => {
    const unlocked = isBossUnlocked(index);
    const beaten = profile.bossesDefeated.includes(index);
    const state = beaten ? "is-defeated" : unlocked ? "is-open" : "is-locked";
    return `<button class="world-node ${state}${index === worldPosition ? " is-current" : ""}" type="button" data-boss="${index}" style="left:${boss.x}%;top:${boss.y}%" aria-label="${boss.zone}: ${boss.name}${beaten ? ", defeated" : unlocked ? "" : ", locked"}">
      <span class="world-scenery" aria-hidden="true">${boss.scenery}</span>
      <span class="world-node-icon" aria-hidden="true">${unlocked ? boss.icon : "🔒"}</span>
      <span class="world-node-label">${boss.zone}${beaten ? " ✓" : ""}</span>
    </button>`;
  }).join("") + `<div class="world-node is-locked world-castle" style="left:${WORLD_CASTLE.x}%;top:${WORLD_CASTLE.y}%" aria-label="${WORLD_CASTLE.zone}, coming soon">
      <span class="world-node-icon" aria-hidden="true">${WORLD_CASTLE.icon}</span>
      <span class="world-node-label">Coming soon</span>
    </div>`;
  placeWorldPlayer();
  renderWorldPanel();
}

function renderWorldPanel() {
  const boss = BOSSES[worldPosition];
  const unlocked = isBossUnlocked(worldPosition);
  const beaten = profile.bossesDefeated.includes(worldPosition);
  const previous = BOSSES[worldPosition - 1];
  worldPanel.innerHTML = `
    <div class="world-panel-icon" aria-hidden="true">${unlocked ? boss.icon : "🔒"}</div>
    <div class="world-panel-copy">
      <p class="eyebrow">${boss.zone.toUpperCase()} · BOSS ${worldPosition + 1} OF ${BOSSES.length}</p>
      <h2>${unlocked ? boss.name : "A mysterious boss"}</h2>
      <p>${unlocked ? boss.intro : `Defeat ${previous.name} to open this zone.`}</p>
      ${unlocked ? `<p class="world-panel-topic">Topic: ${STAGES[boss.stage - 1].title} · land ${BOSS_HP} hits, ${PLAYER_HEARTS} hearts</p>` : ""}
    </div>
    <button class="primary-button" type="button" data-fight="${worldPosition}" ${unlocked ? "" : "disabled"}>
      <span>${beaten ? "Rematch" : "Fight boss"}</span><span class="button-arrow" aria-hidden="true">⚔</span>
    </button>`;
}

function openWorld() {
  worldPosition = Math.min(Math.max(worldPosition, 0), BOSSES.length - 1);
  const firstOpen = BOSSES.findIndex((_, index) => isBossUnlocked(index) && !profile.bossesDefeated.includes(index));
  if (firstOpen >= 0 && !worldScreen.dataset.visited) worldPosition = firstOpen;
  worldScreen.dataset.visited = "true";
  renderWorld();
  showScreen("world");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function moveWorldPlayer(index) {
  if (index < 0 || index >= BOSSES.length) return;
  worldPosition = index;
  worldNodes.querySelectorAll(".world-node[data-boss]").forEach((node) => {
    node.classList.toggle("is-current", Number(node.dataset.boss) === index);
  });
  placeWorldPlayer();
  renderWorldPanel();
}

  return {
    updateBossHud,
    isBossUnlocked,
    startBossBattle,
    beginCurrentLessonAsBoss,
    finishBossBattle,
    placeWorldPlayer,
    renderWorld,
    renderWorldPanel,
    openWorld,
    moveWorldPlayer,
  };
})();

const {
  updateBossHud,
  isBossUnlocked,
  startBossBattle,
  beginCurrentLessonAsBoss,
  finishBossBattle,
  placeWorldPlayer,
  renderWorld,
  renderWorldPanel,
  openWorld,
  moveWorldPlayer,
} = NotelyWorld;
