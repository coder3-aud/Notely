const NotelyAlbum = (() => {
function getAlbumTier(progress) {
  if (!stageIsComplete(progress)) return "";
  if (progress.perfectRuns >= 5) return "Gold";
  if (progress.perfectRuns >= 3) return "Silver";
  return "Bronze";
}

function getAlbumStage(card) {
  if (!card.topicId) return card.stage;
  const skill = SKILL_PATHS.find((item) => item.id === card.skillId);
  return skill?.nodes.find((node) => node.id === card.topicId)?.stage ?? card.stage;
}

function getAlbumProgress(card) {
  return getStageProgress(card.skillId, getAlbumStage(card));
}

function renderAlbum() {
  const collected = ALBUM_CARDS.filter((card) => (
    getAlbumTier(getAlbumProgress(card))
  )).length;
  albumProgressSummary.textContent = `${collected} of ${ALBUM_CARDS.length} cards collected`;
  albumDashboardStatus.textContent = `${collected} / ${ALBUM_CARDS.length} collected · Bronze to Gold`;
  albumCards.innerHTML = ALBUM_CARDS.map((card) => {
    const progress = getAlbumProgress(card);
    const tier = getAlbumTier(progress);
    const stage = getAlbumStage(card);
    const stageLabel = card.skillId === "sight-reading" ? "Stage" : "Topic";
    const stageUnlocked = stage <= getHighestUnlockedStage(card.skillId);
    const locked = !stageUnlocked;
    const status = tier === "Gold"
      ? "Mastered · Gold badge"
      : tier
        ? `${progress.perfectRuns}/5 perfect lessons`
        : !stageUnlocked
            ? `Unlock after ${stageLabel} ${stage - 1}`
            : `${progress.attempts}/5 challenges · ${progress.hasPerfect ? "perfect earned" : "perfect run needed"}`;
    return `<article class="album-card${tier ? ` has-tier tier-${tier.toLowerCase()}` : ""}${locked ? " is-locked" : ""}" role="listitem">
      <div class="album-card-art" aria-hidden="true">
        <span>${card.icon}</span>
        <small>${tier || (locked ? "LOCKED" : "TO EARN")}</small>
      </div>
      <div class="album-card-copy">
        <span class="album-card-category">${card.category} · ${stageLabel} ${stage}</span>
        <h2>${card.title}</h2>
        <p>${card.description}</p>
        <div class="album-card-footer">
          <span class="album-card-status">${status}</span>
          ${tier ? `<span class="album-tier-label tier-${tier.toLowerCase()}">${tier}</span>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");
}

function openAlbum() {
  renderAlbum();
  showScreen("album");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

  return {
    getAlbumTier,
    getAlbumStage,
    getAlbumProgress,
    renderAlbum,
    openAlbum,
  };
})();

const {
  getAlbumTier,
  getAlbumStage,
  getAlbumProgress,
  renderAlbum,
  openAlbum,
} = NotelyAlbum;
