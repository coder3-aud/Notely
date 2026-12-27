const NotelyNavigation = (() => {
function showScreen(screen) {
  if (screen !== "hand-trainer" && window.stopHandTrainer) window.stopHandTrainer();
  landingScreen.hidden = screen !== "landing";
  dashboard.hidden = screen !== "dashboard";
  accountScreen.hidden = screen !== "account";
  practiceMenuScreen.hidden = screen !== "practice-menu";
  pathScreen.hidden = screen !== "path";
  developerScreen.hidden = screen !== "developer";
  gameScreen.hidden = screen !== "game";
  miniGameScreen.hidden = screen !== "mini";
  handTrainerScreen.hidden = screen !== "hand-trainer";
  tutorialScreen.hidden = screen !== "tutorial";
  resultsScreen.hidden = screen !== "results";
  signupScreen.hidden = screen !== "signup";
  placementScreen.hidden = screen !== "placement";
  studioScreen.hidden = screen !== "studio";
  shopScreen.hidden = screen !== "shop";
  albumScreen.hidden = screen !== "album";
  skillTreeScreen.hidden = screen !== "skill-tree";
  worldScreen.hidden = screen !== "world";
  const isPublicScreen = screen === "landing" || screen === "signup";
  publicNav.hidden = !isPublicScreen;
  publicProfileButton.hidden = !isPublicScreen;
  developerModeButton.hidden = screen !== "dashboard";
  if (profile) {
    avatar.hidden = false;
  }
}

function stageIsComplete(progress) {
  return progress.attempts >= 5 && progress.hasPerfect;
}
function getHighestUnlockedStage(skillId) {
  if (profile.developerMode) return 10;
  return skillId === "sight-reading"
    ? profile.highestUnlockedStage
    : profile.skillProgress[skillId].highestUnlockedStage;
}

function getStageProgress(skillId, stage) {
  return skillId === "sight-reading"
    ? profile.stageProgress[stage - 1]
    : profile.skillProgress[skillId].stageProgress[stage - 1];
}
function renderSkillHub() {
  pathSkillGrid.innerHTML = SKILL_PATHS.map((skill) => {
    const savedNode = skill.nodes.find((node) => node.id === profile.learningPathSelections[skill.id]);
    const progress = skill.id === "sight-reading"
      ? `${Math.min(getHighestUnlockedStage(skill.id), PLAYABLE_STAGES)} of ${STAGES.length} stages open`
      : `${getHighestUnlockedStage(skill.id)} of ${skill.nodes.length} topics open`;
    return `<button class="path-skill-card skill-${skill.id}" type="button" data-skill-path="${skill.id}">
      <span class="path-skill-icon" aria-hidden="true">${skill.icon}</span>
      <span class="path-skill-kicker">${skill.question}</span>
      <strong>${skill.title}</strong>
      <span class="path-skill-description">${skill.description}</span>
      <span class="path-skill-start">Starting point: ${savedNode.title}</span>
      <span class="path-skill-arrow" aria-hidden="true">→</span>
    </button>`;
  }).join("");
}

function renderDeveloperScreen() {
  const enabled = profile.developerMode === true;
  developerStatus.textContent = enabled ? "ON" : "OFF";
  developerStatus.classList.toggle("is-enabled", enabled);
  developerToggleButton.textContent = enabled ? "Disable developer mode" : "Enable developer mode";
  developerLessonBrowser.hidden = !enabled;
  developerSkillGrid.innerHTML = SKILL_PATHS.map((skill) => `
    <section class="developer-skill-card skill-${skill.id}">
      <div class="developer-skill-heading">
        <span aria-hidden="true">${skill.icon}</span>
        <div><small>${skill.question}</small><h3>${skill.title}</h3></div>
      </div>
      <div class="developer-topic-grid">
        ${skill.nodes.map((node) => `
          <button type="button" data-dev-lesson="${skill.id}:${node.stage}">
            <span>${String(node.stage).padStart(2, "0")}</span>
            <strong>${node.title}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function openDeveloperScreen() {
  if (!profile) return;
  renderDeveloperScreen();
  showScreen("developer");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleDeveloperMode() {
  profile.developerMode = !profile.developerMode;
  saveProfile();
  renderDeveloperScreen();
  renderDashboard();
  renderPracticeMenu();
  if (profile.developerMode) {
    developerStatus.textContent = "ON";
    developerLessonBrowser.hidden = false;
  }
  showScreen("developer");
}

function renderPracticeMenu() {
  practicePathGrid.innerHTML = SKILL_PATHS.map((skill) => {
    const progress = skill.nodes.map((node) => getStageProgress(skill.id, node.stage));
    const masteredTopics = progress.filter(stageIsComplete).length;
    const masteryPercent = Math.round((masteredTopics / skill.nodes.length) * 100);
    const activeStage = Math.min(getHighestUnlockedStage(skill.id), skill.nodes.length);
    const activeStageProgress = getStageProgress(skill.id, activeStage);
    const masteryDetail = `${masteredTopics} of ${skill.nodes.length} topics mastered · Topic ${activeStage}: ${activeStageProgress.attempts}/5`;
    const earnedBadges = skill.nodes
      .map((node) => ({ node, tier: getAlbumTier(getStageProgress(skill.id, node.stage)) }))
      .filter(({ tier }) => tier);
    const badges = earnedBadges.length
      ? earnedBadges.map(({ node, tier }) => `<span class="practice-earned-badge tier-${tier.toLowerCase()}" title="${node.title} · ${tier} badge" aria-label="${tier} ${node.title} badge">${skill.icon}<small>${tier.charAt(0)}</small></span>`).join("")
      : `<span class="practice-no-badges">No badges earned</span>`;
    const badgeLabel = earnedBadges.length
      ? `${earnedBadges.length} earned badge${earnedBadges.length === 1 ? "" : "s"}`
      : "No badges earned";
    const action = `Continue Topic ${activeStage}`;
    const actionNote = `${activeStageProgress.attempts}/5 challenges · ${activeStageProgress.hasPerfect ? "perfect score earned" : "perfect score needed"}`;
    return `<article class="practice-path-card skill-${skill.id}">
      <button class="practice-path-main" type="button" data-practice-path="${skill.id}">
        <span class="practice-path-icon" aria-hidden="true">${skill.icon}</span>
        <span class="path-skill-kicker">${skill.question}</span>
        <strong class="practice-path-title">${skill.title}</strong>
        <span class="path-skill-description">${skill.description}</span>
        <span class="practice-mastery">
          <span class="practice-mastery-heading"><span>MASTERY</span><strong>${masteryPercent}%</strong></span>
          <span class="practice-mastery-track" role="progressbar" aria-label="${skill.title} mastery" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${masteryPercent}"><span style="width:${masteryPercent}%"></span></span>
          <span class="practice-mastery-detail">${masteryDetail}</span>
        </span>
        <span class="practice-path-action"><span>${action} <span aria-hidden="true">→</span></span><small>${actionNote}</small></span>
      </button>
      <div class="practice-path-footer">
        <button class="practice-roadmap-button" type="button" data-practice-roadmap="${skill.id}">View roadmap</button>
        <span class="practice-badges" aria-label="${badgeLabel}">${badges}</span>
      </div>
    </article>`;
  }).join("");
}

function renderSkillTree() {
  const skill = SKILL_PATHS.find((item) => item.id === currentSkillTreeId);
  if (!skill) return;
  skillTreeScreen.dataset.skill = skill.id;
  const savedNodeId = profile.learningPathSelections[skill.id];
  const selectedNode = skill.nodes.find((node) => node.id === selectedSkillNodeId) ?? skill.nodes[0];
  const highestUnlockedStage = getHighestUnlockedStage(skill.id);
  skillTreeEyebrow.textContent = skill.question.toUpperCase();
  skillTreeTitle.textContent = skill.title;
  skillTreeSummary.textContent = `${skill.nodes.length} topics`;
  skillTreeIntro.textContent = skill.description;
  skillTreeBranches.innerHTML = skill.nodes.map((node, index) => {
    const point = TREE_NODE_POSITIONS[index];
    const x = point.x * 10;
    const y = point.y * 10;
    const branchY = Math.min(y + 82, 980);
    const controlX = Math.round((500 + x) / 2);
    return `<path class="tree-branch" d="M 500 ${branchY} Q ${controlX} ${branchY - 35} ${x} ${y}" />`;
  }).join("");
  skillTreeNodes.innerHTML = skill.nodes.map((node, index) => {
    const point = TREE_NODE_POSITIONS[index];
    const isSelected = node.id === selectedNode.id;
    const isStartingPoint = node.id === savedNodeId;
    const isCurrentProgress = node.stage === highestUnlockedStage;
    const progress = getStageProgress(skill.id, node.stage);
    const status = node.stage > highestUnlockedStage
      ? "Unlocks as you progress"
      : stageIsComplete(progress)
        ? "Topic complete"
        : `${progress.attempts}/5 challenges`;
    const badgeTier = getAlbumTier(progress);
    return `<button class="tree-node${isSelected ? " is-selected" : ""}${isStartingPoint ? " is-starting-point" : ""}${isCurrentProgress ? " is-current-progress" : ""}" type="button" data-tree-node="${node.id}" aria-pressed="${isSelected}" style="--node-x:${point.x}%;--node-y:${point.y}%">
      <span class="tree-node-number">${String(node.stage).padStart(2, "0")}</span>
      <span class="tree-node-copy">
        <small>${isCurrentProgress ? "CURRENT PROGRESS" : isStartingPoint ? "YOUR START" : `TOPIC ${node.stage}`} · ${status}</small>
        <strong>${node.title}</strong>
      </span>
      <span class="tree-node-badge${badgeTier ? ` tier-${badgeTier.toLowerCase()}` : ""}" aria-label="${node.title} badge ${badgeTier || "not earned"}" title="${node.title} badge · ${badgeTier || "to earn"}">${badgeTier ? badgeTier.charAt(0) : "✦"}</span>
    </button>`;
  }).join("");
  skillSelectedTitle.textContent = selectedNode.title;
  skillSelectedDescription.textContent = selectedNode.description;
  const isSavedStart = selectedNode.id === savedNodeId;
  const isCurrentProgress = selectedNode.stage === highestUnlockedStage;
  chooseStartButton.disabled = isSavedStart;
  chooseStartButton.textContent = isSavedStart ? "Starting point saved" : "Start learning here";
  const selectedProgress = getStageProgress(skill.id, selectedNode.stage);
  const canPractice = selectedNode.stage <= highestUnlockedStage;
  skillLessonNote.textContent = "Complete five challenges and earn at least one perfect score to unlock the next topic and its badge.";
  practiceSelectedButton.hidden = false;
  practiceSelectedButton.disabled = !canPractice;
  practiceSelectedButton.textContent = canPractice
    ? `Practice Topic ${selectedNode.stage}`
    : `Unlock Topic ${selectedNode.stage} first`;
  skillSelectionStatus.textContent = isSavedStart
    ? `This is your saved starting point · ${selectedProgress.attempts}/5 challenges.`
    : isCurrentProgress
      ? `This is your current topic · ${selectedProgress.attempts}/5 challenges.`
      : canPractice
        ? "This topic is open for practice."
        : "Complete the current topic to unlock this one.";
}

function renderDashboard() {
  if (!profile) {
    showScreen("landing");
    return;
  }

  avatar.textContent = profile.name.charAt(0).toUpperCase();
  avatar.hidden = false;
  avatar.setAttribute("aria-label", `Open account settings for ${profile.name}`);
  developerModeButton.textContent = profile.developerMode ? "DEV ON" : "DEVELOPER";
  developerModeButton.classList.toggle("is-enabled", profile.developerMode);
  dashboardGreeting.textContent = `Ready for a little music, ${profile.name}?`;
  const stageNumber = Math.min(profile.highestUnlockedStage, PLAYABLE_STAGES);
  const progress = profile.stageProgress[stageNumber - 1];
  const allStageProgress = [
    ...profile.stageProgress,
    ...TRACKED_SKILL_IDS.flatMap((skillId) => profile.skillProgress[skillId].stageProgress),
  ];
  const totalChallenges = allStageProgress.reduce((total, stageProgress) => total + stageProgress.attempts, 0);
  const bestScore = Math.max(0, ...allStageProgress.map((stageProgress) => stageProgress.bestScore));
  statChallenges.textContent = String(totalChallenges);
  statStages.textContent = `${profile.highestUnlockedStage} / ${STAGES.length}`;
  statBest.textContent = bestScore ? `${bestScore}/10` : "—";
  statPerfect.textContent = progress.hasPerfect ? "Earned" : "Not yet";
  dashboardNotes.textContent = `${profile.studioNotes} Notes`;
  worldWidgetStatus.textContent = `${profile.bossesDefeated.length} / ${BOSSES.length} bosses defeated`;
  pathWidgetStatus.textContent = "Four skill trees · choose your starting point";
  noteDashBest.textContent = `Personal best: ${profile.miniGameStats.noteDashBest}`;
  staffSequenceBest.textContent = `Personal best: ${profile.miniGameStats.staffSequenceBest || "—"}/5`;
  typedNoteBest.textContent = `Personal best: ${profile.miniGameStats.typedNoteBest || "—"}/${RHYTHM_NOTE_COUNT}`;
  renderAlbum();
  renderSkillHub();
  showScreen("dashboard");
}
function openRoadmap() {
  renderSkillHub();
  showScreen("path");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openPracticeMenu() {
  renderPracticeMenu();
  showScreen("practice-menu");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSkillTree(skillId, progressNodeId = "", returnScreen = "path") {
  const skill = SKILL_PATHS.find((item) => item.id === skillId);
  if (!skill) return;
  currentSkillTreeId = skill.id;
  skillTreeReturnScreen = returnScreen;
  selectedSkillNodeId = skill.nodes.some((node) => node.id === progressNodeId)
    ? progressNodeId
    : profile.learningPathSelections[skill.id];
  renderSkillTree();
  showScreen("skill-tree");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeSkillTree() {
  if (skillTreeReturnScreen === "practice-menu") {
    renderPracticeMenu();
    showScreen("practice-menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (skillTreeReturnScreen === "skill-tree") {
    showScreen("skill-tree");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  openRoadmap();
}

function handleSkillPathClick(event) {
  const button = event.target.closest("button[data-skill-path]");
  if (button) openSkillTree(button.dataset.skillPath);
}

function handlePracticePathClick(event) {
  const button = event.target.closest("button[data-practice-path]");
  if (!button) return;
  const skill = SKILL_PATHS.find((item) => item.id === button.dataset.practicePath);
  if (!skill) return;
  startGameForSkillStage(skill.id, Math.min(getHighestUnlockedStage(skill.id), skill.nodes.length), false, "practice-menu");
}

function handlePracticeRoadmapClick(event) {
  const button = event.target.closest("button[data-practice-roadmap]");
  if (!button) return;
  const skill = SKILL_PATHS.find((item) => item.id === button.dataset.practiceRoadmap);
  if (!skill) return;
  const progressNodeId = skill.id === "sight-reading"
    ? `stage-${Math.min(getHighestUnlockedStage(skill.id), PLAYABLE_STAGES)}`
    : `topic-${getHighestUnlockedStage(skill.id)}`;
  openSkillTree(skill.id, progressNodeId, "practice-menu");
}

function handleSkillTreeNodeClick(event) {
  const button = event.target.closest("button[data-tree-node]");
  if (!button) return;
  selectedSkillNodeId = button.dataset.treeNode;
  renderSkillTree();
}

function saveSkillStartingPoint() {
  if (!currentSkillTreeId || !selectedSkillNodeId) return;
  profile.learningPathSelections[currentSkillTreeId] = selectedSkillNodeId;
  if (currentSkillTreeId !== "sight-reading") {
    const track = profile.skillProgress[currentSkillTreeId];
    const hasStarted = track.stageProgress.some((progress) => progress.attempts > 0);
    if (!hasStarted) {
      const selectedNode = SKILL_PATHS.find((skill) => skill.id === currentSkillTreeId)
        ?.nodes.find((node) => node.id === selectedSkillNodeId);
      if (selectedNode) track.highestUnlockedStage = selectedNode.stage;
    }
  }
  saveProfile();
  renderSkillTree();
  skillSelectionStatus.textContent = `Starting point saved: ${skillSelectedTitle.textContent}.`;
}

function practiceSelectedSkillTopic() {
  const skill = SKILL_PATHS.find((item) => item.id === currentSkillTreeId);
  if (!skill) return;
  const node = skill.nodes.find((item) => item.id === selectedSkillNodeId);
  if (node) startGameForSkillStage(skill.id, node.stage, false, "skill-tree");
}

  return {
    showScreen,
    stageIsComplete,
    getHighestUnlockedStage,
    getStageProgress,
    renderSkillHub,
    renderDeveloperScreen,
    openDeveloperScreen,
    toggleDeveloperMode,
    renderPracticeMenu,
    renderSkillTree,
    renderDashboard,
    openRoadmap,
    openPracticeMenu,
    openSkillTree,
    closeSkillTree,
    handleSkillPathClick,
    handlePracticePathClick,
    handlePracticeRoadmapClick,
    handleSkillTreeNodeClick,
    saveSkillStartingPoint,
    practiceSelectedSkillTopic,
  };
})();

const {
  showScreen,
  stageIsComplete,
  getHighestUnlockedStage,
  getStageProgress,
  renderSkillHub,
  renderDeveloperScreen,
  openDeveloperScreen,
  toggleDeveloperMode,
  renderPracticeMenu,
  renderSkillTree,
  renderDashboard,
  openRoadmap,
  openPracticeMenu,
  openSkillTree,
  closeSkillTree,
  handleSkillPathClick,
  handlePracticePathClick,
  handlePracticeRoadmapClick,
  handleSkillTreeNodeClick,
  saveSkillStartingPoint,
  practiceSelectedSkillTopic,
} = NotelyNavigation;
