const NotelyProfile = (() => {
function normalizeProfile(parsed) {
  if (typeof parsed.name !== "string" || !parsed.name.trim()) {
    throw new Error("The saved profile does not contain a valid name.");
  }

  if (!Array.isArray(parsed.stageProgress) || parsed.stageProgress.length !== STAGES.length) {
    parsed.stageProgress = STAGES.map(() => ({ attempts: 0, hasPerfect: false, bestScore: 0, perfectRuns: 0 }));
    parsed.highestUnlockedStage = 1;
  } else {
    parsed.stageProgress = parsed.stageProgress.map((progress) => {
      const hasPerfect = progress.hasPerfect === true;
      return {
        attempts: Number.isInteger(progress.attempts) && progress.attempts >= 0 ? progress.attempts : 0,
        hasPerfect,
        bestScore: Number.isInteger(progress.bestScore) && progress.bestScore >= 0 ? progress.bestScore : 0,
        perfectRuns: Number.isInteger(progress.perfectRuns) && progress.perfectRuns >= 0
          ? progress.perfectRuns
          : hasPerfect ? 1 : 0,
      };
    });
    parsed.highestUnlockedStage = Number.isInteger(parsed.highestUnlockedStage)
      ? Math.min(Math.max(parsed.highestUnlockedStage, 1), STAGES.length)
      : 1;
  }
  const savedSkillProgress = parsed.skillProgress && typeof parsed.skillProgress === "object"
    ? parsed.skillProgress
    : {};
  parsed.skillProgress = Object.fromEntries(TRACKED_SKILL_IDS.map((skillId) => {
    const savedTrack = savedSkillProgress[skillId] && typeof savedSkillProgress[skillId] === "object"
      ? savedSkillProgress[skillId]
      : {};
    const savedStages = Array.isArray(savedTrack.stageProgress) ? savedTrack.stageProgress : [];
    const stageProgress = Array.from({ length: 10 }, (_, index) => {
      const progress = savedStages[index] && typeof savedStages[index] === "object" ? savedStages[index] : {};
      const hasPerfect = progress.hasPerfect === true;
      return {
        attempts: Number.isInteger(progress.attempts) && progress.attempts >= 0 ? progress.attempts : 0,
        hasPerfect,
        bestScore: Number.isInteger(progress.bestScore) && progress.bestScore >= 0 ? progress.bestScore : 0,
        perfectRuns: Number.isInteger(progress.perfectRuns) && progress.perfectRuns >= 0
          ? progress.perfectRuns
          : hasPerfect ? 1 : 0,
      };
    });
    const highestUnlockedStage = Number.isInteger(savedTrack.highestUnlockedStage)
      ? Math.min(Math.max(savedTrack.highestUnlockedStage, 1), 10)
      : 1;
    return [skillId, { highestUnlockedStage, stageProgress }];
  }));
  parsed.bossesDefeated = Array.isArray(parsed.bossesDefeated)
    ? [...new Set(parsed.bossesDefeated.filter((index) => Number.isInteger(index) && index >= 0 && index < BOSSES.length))]
    : [];
  parsed.stageOneComplete = parsed.stageProgress[0].attempts >= 5 && parsed.stageProgress[0].hasPerfect;
  parsed.bestStageOneScore = parsed.stageProgress[0].bestScore;
  const savedPathSelections = parsed.learningPathSelections && typeof parsed.learningPathSelections === "object"
    ? parsed.learningPathSelections
    : {};
  parsed.learningPathSelections = {};
  SKILL_PATHS.forEach((skill) => {
    const defaultNodeId = skill.id === "sight-reading"
      ? `stage-${Math.min(parsed.highestUnlockedStage, PLAYABLE_STAGES)}`
      : skill.nodes[0].id;
    const savedNodeId = savedPathSelections[skill.id];
    parsed.learningPathSelections[skill.id] = skill.nodes.some((node) => node.id === savedNodeId)
      ? savedNodeId
      : defaultNodeId;
  });
  parsed.developerMode = parsed.developerMode === true;
  parsed.practiceStreak = Number.isInteger(parsed.practiceStreak) && parsed.practiceStreak >= 0
    ? parsed.practiceStreak
    : 0;
  parsed.lastPracticeDate = typeof parsed.lastPracticeDate === "string" ? parsed.lastPracticeDate : "";
  parsed.preferences = parsed.preferences && typeof parsed.preferences === "object"
    ? {
        sound: parsed.preferences.sound !== false,
        reducedMotion: parsed.preferences.reducedMotion === true,
        reminders: parsed.preferences.reminders !== false,
      }
    : { sound: true, reducedMotion: false, reminders: true };
  parsed.placementSummary = typeof parsed.placementSummary === "string" ? parsed.placementSummary : "";
  const miniGameStats = parsed.miniGameStats && typeof parsed.miniGameStats === "object" ? parsed.miniGameStats : {};
  parsed.miniGameStats = {
    noteDashBest: Number.isInteger(miniGameStats.noteDashBest) && miniGameStats.noteDashBest >= 0 ? miniGameStats.noteDashBest : 0,
    staffSequenceBest: Number.isInteger(miniGameStats.staffSequenceBest) && miniGameStats.staffSequenceBest >= 0 ? miniGameStats.staffSequenceBest : 0,
    typedNoteBest: Number.isInteger(miniGameStats.typedNoteBest) && miniGameStats.typedNoteBest >= 0 ? miniGameStats.typedNoteBest : 0,
  };
  parsed.studioNotes = Number.isSafeInteger(parsed.studioNotes) && parsed.studioNotes >= 0 ? parsed.studioNotes : 0;
  const savedOwnedItems = Array.isArray(parsed.ownedStudioItems)
    ? parsed.ownedStudioItems.filter((itemId) => STUDIO_ITEMS.some((item) => item.id === itemId))
    : [];
  parsed.ownedStudioItems = [...new Set([...FREE_STUDIO_ITEM_IDS, ...savedOwnedItems])];
  const savedEquippedItems = parsed.equippedStudioItems && typeof parsed.equippedStudioItems === "object"
    ? parsed.equippedStudioItems
    : {};
  parsed.equippedStudioItems = {};
  STUDIO_CATEGORIES.forEach(({ id: category }) => {
    const equipped = STUDIO_ITEMS.find((item) => (
      item.id === savedEquippedItems[category]
      && item.category === category
      && parsed.ownedStudioItems.includes(item.id)
    ));
    parsed.equippedStudioItems[category] = equipped ? equipped.id : DEFAULT_EQUIPPED_STUDIO_ITEMS[category];
  });
  return parsed;
}

function getCookie(name) {
  const prefix = `${name}=`;
  const cookie = document.cookie.split("; ").find((item) => item.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : "";
}

function getProfileCookie() {
  const count = Number(getCookie(PROFILE_COOKIE_COUNT));
  if (Number.isInteger(count) && count > 0) {
    const chunks = Array.from({ length: count }, (_, index) => getCookie(`${PROFILE_COOKIE}-${index}`));
    return chunks.every(Boolean) ? chunks.join("") : "";
  }
  return getCookie(PROFILE_COOKIE);
}

function getProfileData() {
  if (window.location.protocol === "file:") return localStorage.getItem(PROFILE_STORAGE_KEY) || "";
  return getProfileCookie();
}

function setCookie(name, value) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Strict${secure}`;
  if (getCookie(name) !== value) {
    throw new Error("This browser blocked profile cookies.");
  }
}

function clearCookie(name) {
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Strict`;
}

function saveProfile() {
  if (!profile) return;
  const serializedProfile = JSON.stringify(profile);
  if (window.location.protocol === "file:") {
    localStorage.setItem(PROFILE_STORAGE_KEY, serializedProfile);
  } else {
    const chunkCount = Math.ceil(serializedProfile.length / PROFILE_COOKIE_CHUNK_SIZE);
    for (let index = 0; index < chunkCount; index += 1) {
      const chunk = serializedProfile.slice(index * PROFILE_COOKIE_CHUNK_SIZE, (index + 1) * PROFILE_COOKIE_CHUNK_SIZE);
      setCookie(`${PROFILE_COOKIE}-${index}`, chunk);
    }
    setCookie(PROFILE_COOKIE_COUNT, String(chunkCount));
    clearCookie(PROFILE_COOKIE);
  }
  localStorage.removeItem(PROFILE_KEY);
}

function initializeProfile() {
  localStorage.removeItem("notely-encrypted-profile-data");
  localStorage.removeItem("notely-account-data");
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name.startsWith("notely-encrypted-profile") || name === "notely-account") {
      clearCookie(name);
    }
  });
  let savedPayload = getProfileData();
  if (!savedPayload) savedPayload = localStorage.getItem(PROFILE_KEY) || "";
  if (savedPayload) {
    try {
      profile = normalizeProfile(JSON.parse(savedPayload));
      saveProfile();
      publicProfileButton.textContent = "Continue";
      avatar.textContent = profile.name.charAt(0).toUpperCase();
      avatar.setAttribute("aria-label", `Open account settings for ${profile.name}`);
      avatar.hidden = false;
      landingCreateButton.innerHTML = 'Continue to Notely <span aria-hidden="true">→</span>';
      showScreen("landing");
      return;
    } catch {
      showScreen("landing");
      return;
    }
  }

  showScreen("landing");
}
function renderAccountSettings() {
  const initial = profile.name.charAt(0).toUpperCase();
  accountAvatar.textContent = initial;
  accountName.textContent = profile.name;
  accountStreak.textContent = `${profile.practiceStreak} day practice streak`;
  accountNameInput.value = profile.name;
  accountSoundToggle.checked = profile.preferences.sound;
  accountReducedMotionToggle.checked = profile.preferences.reducedMotion;
  accountRemindersToggle.checked = profile.preferences.reminders;
  accountFeedback.textContent = "";
  showScreen("account");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openAccountSettings() {
  if (!profile) return;
  renderAccountSettings();
}

function openAccountCreation() {
  showScreen("signup");
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.setTimeout(() => learnerNameInput.focus(), 0);
}

  return {
    normalizeProfile,
    getCookie,
    getProfileCookie,
    getProfileData,
    setCookie,
    clearCookie,
    saveProfile,
    initializeProfile,
    renderAccountSettings,
    openAccountSettings,
    openAccountCreation,
  };
})();

const {
  normalizeProfile,
  getCookie,
  getProfileCookie,
  getProfileData,
  setCookie,
  clearCookie,
  saveProfile,
  initializeProfile,
  renderAccountSettings,
  openAccountSettings,
  openAccountCreation,
} = NotelyProfile;
