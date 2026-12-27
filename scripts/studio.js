const NotelyStudio = (() => {
function formatNotes(amount) {
  return `${amount} ${amount === 1 ? "Note" : "Notes"}`;
}

const STUDIO_ASSET_ITEMS = new Set([
  "practice-piano", "grand-piano", "acoustic-guitar", "violin", "drum-kit", "studio-cat", "music-dog", "songbird",
  "potted-plant", "book-shelf", "beanbag", "wall-clock", "practice-rug",
]);

function studioItemImage(item) {
  if (item.category === "poster") return `assets/studio/poster-${item.id}.jpg`;
  return STUDIO_ASSET_ITEMS.has(item.id) ? `assets/studio/${item.id}.png` : "";
}

function studioItemVisual(item) {
  const src = studioItemImage(item);
  return src ? `<img src="${src}" alt="" loading="lazy" draggable="false">` : item.icon;
}

function getStudioItem(itemId) {
  return STUDIO_ITEMS.find((item) => item.id === itemId);
}

function renderStudio() {
  studioNotes.textContent = formatNotes(profile.studioNotes);
  const equipped = profile.equippedStudioItems;
  const instrument = getStudioItem(equipped.instrument);
  const poster = getStudioItem(equipped.poster);
  const lighting = getStudioItem(equipped.lighting);
  const pet = getStudioItem(equipped.pet);
  const decor = getStudioItem(equipped.decor);

  studioRoom.className = `studio-room light-${lighting.id}`;
  studioRoom.setAttribute(
    "aria-label",
    `Your room with ${instrument.name}, the ${poster.name} poster, ${lighting.name}, ${pet.name.toLowerCase()}, and ${decor.name}.`,
  );
  studioRoom.innerHTML = `
    <div class="studio-room-wall">
      <div class="room-poster poster-${poster.id}">${studioItemVisual(poster)}</div>
      <div class="room-decor decor-${decor.id}">${studioItemVisual(decor)}</div>
      <div class="room-instrument instrument-${instrument.id}">${studioItemVisual(instrument)}</div>
      <div class="room-pet${pet.id === "no-pet" ? " is-empty" : ""}">${pet.id === "no-pet" ? "" : studioItemVisual(pet)}</div>
      <div class="room-light" aria-hidden="true"></div>
    </div>`;
  studioEquipment.innerHTML = STUDIO_CATEGORIES.map((category) => {
    const item = getStudioItem(equipped[category.id]);
    return `<div class="studio-equipment-slot">
      <span class="studio-slot-icon" aria-hidden="true">${studioItemVisual(item)}</span>
      <span class="studio-slot-copy"><small>${category.label}</small><strong>${item.name}</strong></span>
      <button class="studio-change-button" type="button" data-shop-category="${category.id}">Change</button>
    </div>`;
  }).join("");
}

function renderShop() {
  shopNotes.textContent = formatNotes(profile.studioNotes);
  shopFilters.querySelectorAll("[data-shop-category]").forEach((button) => {
    const selected = button.dataset.shopCategory === selectedShopCategory;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const visibleItems = selectedShopCategory === "all"
    ? STUDIO_ITEMS
    : STUDIO_ITEMS.filter((item) => item.category === selectedShopCategory);
  shopItems.innerHTML = visibleItems.map((item) => {
    const owned = profile.ownedStudioItems.includes(item.id);
    const equipped = profile.equippedStudioItems[item.category] === item.id;
    const affordable = profile.studioNotes >= item.price;
    const actionLabel = owned
      ? equipped ? "Equipped" : "Equip"
      : affordable ? `Buy · ${formatNotes(item.price)}` : `Need ${formatNotes(item.price - profile.studioNotes)}`;
    const disabled = equipped || (!owned && !affordable);
    const action = owned ? "equip" : "buy";
    const categoryLabel = STUDIO_CATEGORIES.find((category) => category.id === item.category).label;
    return `<article class="shop-item-card${owned ? " is-owned" : ""}">
      <div class="shop-item-visual category-${item.category}" aria-hidden="true">${studioItemVisual(item)}</div>
      <span class="shop-item-category">${categoryLabel}</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="shop-item-footer">
        <span class="shop-item-price">${item.price === 0 ? "Starter item" : formatNotes(item.price)}</span>
        <button class="shop-item-action" type="button" data-studio-item-id="${item.id}" data-studio-action="${action}" ${disabled ? "disabled" : ""}>${actionLabel}</button>
      </div>
    </article>`;
  }).join("");
}

function openStudio() {
  renderStudio();
  showScreen("studio");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openShop(category = "all", returnScreen = "dashboard") {
  selectedShopCategory = category;
  shopReturnScreen = returnScreen;
  shopFeedback.textContent = "Finish lessons to earn 10 Notes. Perfect scores earn 5 extra.";
  renderShop();
  showScreen("shop");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeShop() {
  if (shopReturnScreen === "studio") {
    renderStudio();
    showScreen("studio");
  } else {
    renderDashboard();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleShopFilter(event) {
  const button = event.target.closest("button[data-shop-category]");
  if (!button) return;
  selectedShopCategory = button.dataset.shopCategory;
  shopFeedback.textContent = "";
  renderShop();
}

function handleShopItemAction(event) {
  const button = event.target.closest("button[data-studio-item-id]");
  if (!button) return;
  const item = getStudioItem(button.dataset.studioItemId);
  if (!item) {
    shopFeedback.textContent = "That studio item is unavailable.";
    return;
  }

  let message;
  if (button.dataset.studioAction === "buy") {
    if (profile.ownedStudioItems.includes(item.id)) {
      shopFeedback.textContent = `${item.name} is already yours.`;
      return;
    }
    if (profile.studioNotes < item.price) {
      shopFeedback.textContent = `You need ${formatNotes(item.price - profile.studioNotes)} more. Complete a lesson to earn Notes.`;
      return;
    }
    profile.studioNotes -= item.price;
    profile.ownedStudioItems.push(item.id);
    profile.equippedStudioItems[item.category] = item.id;
    message = `${item.name} unlocked and added to your room!`;
  } else if (button.dataset.studioAction === "equip") {
    if (!profile.ownedStudioItems.includes(item.id)) {
      shopFeedback.textContent = "Unlock this item before equipping it.";
      return;
    }
    profile.equippedStudioItems[item.category] = item.id;
    message = `${item.name} is now in your room.`;
  } else {
    return;
  }

  saveProfile();
  renderDashboard();
  renderStudio();
  renderShop();
  showScreen("shop");
  shopFeedback.textContent = message;
}

  return {
    formatNotes,
    studioItemImage,
    studioItemVisual,
    getStudioItem,
    renderStudio,
    renderShop,
    openStudio,
    openShop,
    closeShop,
    handleShopFilter,
    handleShopItemAction,
  };
})();

const {
  formatNotes,
  studioItemImage,
  studioItemVisual,
  getStudioItem,
  renderStudio,
  renderShop,
  openStudio,
  openShop,
  closeShop,
  handleShopFilter,
  handleShopItemAction,
} = NotelyStudio;
