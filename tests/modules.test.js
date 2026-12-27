const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function createApp(protocol) {
  const elements = new Map();
  const storage = new Map();
  const cookies = new Map();

  class Element {
    constructor() {
      this.listeners = {};
      this.dataset = {};
      this.style = { setProperty(name, value) { this[name] = value; } };
      this.classList = { add() {}, remove() {}, toggle() {} };
      this.hidden = false;
      this.value = "";
      this.textContent = "";
      this.innerHTML = "";
      this.options = [];
    }

    addEventListener(type, handler) {
      (this.listeners[type] ||= []).push(handler);
    }

    dispatch(type) {
      for (const handler of this.listeners[type] || []) {
        handler({ target: this, preventDefault() {} });
      }
    }

    setAttribute(name, value) { this[name] = value; }
    add(option) {
      this.options.push(option);
      if (this.options.length === 1) this.value = option.value;
    }
    replaceChildren() { this.options = []; this.value = ""; }
    querySelectorAll() { return []; }
    querySelector(selector) { return element(selector); }
    closest() { return this; }
    insertAdjacentHTML(_position, html) { this.innerHTML += html; }
    focus() {}
    reset() {}
  }

  function element(selector) {
    if (!elements.has(selector)) elements.set(selector, new Element());
    return elements.get(selector);
  }

  const document = {
    querySelector: element,
    querySelectorAll() { return []; },
    documentElement: element("html"),
    body: element("body"),
    addEventListener() {},
  };
  Object.defineProperty(document, "cookie", {
    get() { return [...cookies].map(([key, value]) => `${key}=${value}`).join("; "); },
    set(value) {
      const [pair, ...attributes] = value.split("; ");
      const index = pair.indexOf("=");
      const key = pair.slice(0, index);
      if (attributes.includes("Max-Age=0")) cookies.delete(key);
      else cookies.set(key, pair.slice(index + 1));
    },
  });
  const localStorage = {
    getItem(key) { return storage.get(key) ?? null; },
    setItem(key, value) { storage.set(key, String(value)); },
    removeItem(key) { storage.delete(key); },
  };
  const window = {
    location: { protocol },
    scrollTo() {},
    setTimeout() { return 1; },
    clearTimeout() {},
    clearInterval() {},
    cancelAnimationFrame() {},
    confirm() { return true; },
  };
  const Option = class { constructor(text, value) { this.text = text; this.value = value; } };
  const context = vm.createContext({ document, window, localStorage, console, Option });
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script\s+src="([^"]+)"\s+defer><\/script>/g)];
  assert.ok(scripts.length > 1, "feature scripts are present");
  for (const [, file] of scripts) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }

  return {
    element,
    evaluate(source) { return vm.runInContext(source, context); },
  };
}

for (const protocol of ["file:", "http:"]) {
  test(`feature scripts cooperate and persist profiles over ${protocol}`, () => {
    const app = createApp(protocol);
    app.element("#learner-name").value = "Ada";
    app.element("#signup-form").dispatch("submit");
    assert.equal(app.evaluate("profile.name"), "Ada");

    app.evaluate(`
      while (!placementScreen.hidden) {
        handlePlacementAnswer({ target: { closest() {
          return { dataset: { answer: placementNote.name }, classList: { add() {} } };
        } } });
        nextPlacementQuestion();
      }
    `);
    assert.equal(app.evaluate("profile.placementScore"), 5);
    assert.equal(app.element("#dashboard").hidden, false);
    app.element("#open-hand-trainer").dispatch("click");
    assert.equal(app.element("#hand-trainer-screen").hidden, false);
    assert.match(app.element("#hand-trainer-left-description").textContent, /C3/);
    app.element("#hand-trainer-back").dispatch("click");
    assert.equal(app.element("#hand-trainer-screen").hidden, true);
    assert.equal(app.element("#dashboard").hidden, false);

    app.evaluate(`
      startGameForSkillStage("sight-reading", 1, false, "practice-menu", false);
      for (let i = 0; i < TOTAL_ROUNDS; i++) {
        handleAnswer({ target: { closest() {
          return { dataset: { answer: currentQuestion.answer }, classList: { add() {} } };
        } } });
        nextRound();
      }
    `);
    assert.equal(app.evaluate("profile.stageProgress[0].attempts"), 1);
    assert.equal(app.evaluate("profile.stageProgress[0].hasPerfect"), true);
    app.evaluate(`
      openPracticeMenu();
      openRoadmap();
      openAlbum();
      openStudio();
      openShop();
      profile.studioNotes = 50;
      handleShopItemAction({ target: { closest() {
        return { dataset: { studioItemId: "acoustic-guitar", studioAction: "buy" } };
      } } });
    `);
    assert.equal(app.evaluate('profile.equippedStudioItems.instrument'), "acoustic-guitar");
    app.evaluate(`
      openWorld();
      startBossBattle(0);
      for (let i = 0; i < BOSS_HP; i++) {
        handleAnswer({ target: { closest() {
          return { dataset: { answer: currentQuestion.answer }, classList: { add() {} } };
        } } });
        nextRound();
      }
    `);
    assert.equal(app.evaluate("profile.bossesDefeated.includes(0)"), true);
    app.evaluate('startMiniGame("staff-sequence")');
    assert.equal(app.evaluate("miniGameMode"), "staff-sequence");
    app.evaluate("profile = null; initializeProfile()");
    assert.equal(app.evaluate("profile.name"), "Ada");
    assert.equal(app.evaluate("profile.equippedStudioItems.instrument"), "acoustic-guitar");

    app.element("#reset-profile-button").dispatch("click");
    assert.equal(app.evaluate("profile"), null);
    assert.equal(app.element("#landing-screen").hidden, false);
  });
}

test("note input shares lesson scoring and ignores repeated answers", () => {
  const app = createApp("http:");
  app.element("#learner-name").value = "Ada";
  app.element("#signup-form").dispatch("submit");
  app.evaluate('NotelyLessons.submitPlacementAnswer("C♯", null, "C♯")');
  assert.equal(app.evaluate("placementScore"), 0);
  assert.match(app.element("#placement-feedback-text").textContent, /You played C♯/);
  app.evaluate("NotelyLessons.submitPlacementAnswer(placementNote.name)");
  assert.equal(app.evaluate("placementScore"), 0);
  app.evaluate(`
    renderDashboard();
    startGameForSkillStage("sight-reading", 1, false, "practice-menu", false);
    NotelyLessons.submitAnswer(currentQuestion.answer);
    NotelyLessons.submitAnswer(currentQuestion.answer);
  `);
  assert.equal(app.evaluate("score"), 1);
  app.evaluate("currentStage = 7; currentRound = 0; nextRound()");
  assert.match(app.evaluate("currentQuestion.midiAccidental"), /^(sharp|flat|natural)$/);
});

test("local stylesheet imports and assets resolve", () => {
  const stylesheet = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const imports = [...stylesheet.matchAll(/@import url\("(css\/[^"]+)"\)/g)];
  assert.ok(imports.length > 1, "feature stylesheets are present");
  for (const [, file] of imports) {
    const absolute = path.join(root, file);
    const css = fs.readFileSync(absolute, "utf8");
    for (const [, asset] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      if (!/^(?:https?:|data:|#)/.test(asset)) {
        assert.ok(fs.existsSync(path.resolve(path.dirname(absolute), asset)), `${file}: ${asset}`);
      }
    }
  }
});
