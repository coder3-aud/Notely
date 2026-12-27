// Shared DOM bindings, domain data, and mutable application state.
// Feature scripts load after this file and expose their public functions before app.js starts.
const worldScreen = document.querySelector("#world-screen");
const worldBackButton = document.querySelector("#world-back-button");
const worldSummary = document.querySelector("#world-summary");
const worldNodes = document.querySelector("#world-nodes");
const worldPlayer = document.querySelector("#world-player");
const worldPanel = document.querySelector("#world-panel");
const openWorldButton = document.querySelector("#open-world-button");
const worldWidgetStatus = document.querySelector("#world-widget-status");
const bossHud = document.querySelector("#boss-hud");
const bossHearts = document.querySelector("#boss-hearts");
const bossFighter = document.querySelector("#boss-fighter");
const bossHealthBar = document.querySelector("#boss-health-bar");
const bossHealthLabel = document.querySelector("#boss-health-label");
const bossName = document.querySelector("#boss-name");
const resultsTitle = document.querySelector("#results-title");
const dashboard = document.querySelector("#dashboard");
const landingScreen = document.querySelector("#landing-screen");
const pathScreen = document.querySelector("#path-screen");
const gameScreen = document.querySelector("#game-screen");
const miniGameScreen = document.querySelector("#mini-game-screen");
const resultsScreen = document.querySelector("#results-screen");
const gameTitle = document.querySelector("#game-title");
const signupScreen = document.querySelector("#signup-screen");
const placementScreen = document.querySelector("#placement-screen");
const startButton = document.querySelector("#start-button");
const publicNav = document.querySelector("#public-nav");
const publicProfileButton = document.querySelector("#public-profile-button");
const landingCreateButton = document.querySelector("#landing-create-button");
const landingCreateFooterButton = document.querySelector("#landing-create-footer-button");
const landingCreateFinalButton = document.querySelector("#landing-create-final-button");
const practiceMenuScreen = document.querySelector("#practice-menu-screen");
const practiceMenuBackButton = document.querySelector("#practice-menu-back-button");
const practicePathGrid = document.querySelector("#practice-path-grid");
const miniGameTiles = document.querySelectorAll(".mini-game-tile[data-mini-game]");
const handTrainerScreen = document.querySelector("#hand-trainer-screen");
const miniBackButton = document.querySelector("#mini-back-button");
const miniGameTitle = document.querySelector("#mini-game-title");
const miniGameEyebrow = document.querySelector("#mini-game-eyebrow");
const miniGameScoreLabel = document.querySelector("#mini-game-score");
const miniGameRoundLabel = document.querySelector("#mini-game-round");
const miniGameClefLabel = document.querySelector("#mini-game-clef");
const miniGameTimerLabel = document.querySelector("#mini-game-timer");
const miniGameProgress = document.querySelector("#mini-game-progress");
const miniGamePrompt = document.querySelector("#mini-game-prompt");
const miniGameStaff = document.querySelector("#mini-game-staff");
const miniGameNoteAnswers = document.querySelector("#mini-game-note-answers");
const miniGameSequenceAnswers = document.querySelector("#mini-game-sequence-answers");
const miniGameTypeForm = document.querySelector("#mini-game-type-form");
const miniGameTypeInput = document.querySelector("#mini-game-type-input");
const miniGameTypeSubmit = document.querySelector("#mini-game-type-submit");
const miniGameFeedback = document.querySelector("#mini-game-feedback");
const miniGameFeedbackText = document.querySelector("#mini-game-feedback-text");
const miniGameNextButton = document.querySelector("#mini-game-next");
const miniGameCard = document.querySelector("#mini-game-card");
const miniGameFinish = document.querySelector("#mini-game-finish");
const miniGameFinishTitle = document.querySelector("#mini-game-finish-title");
const miniGameFinishCopy = document.querySelector("#mini-game-finish-copy");
const miniGameFinalScore = document.querySelector("#mini-game-final-score");
const miniGameScoreCaption = document.querySelector("#mini-game-score-caption");
const miniGameFooter = document.querySelector("#mini-game-footnote");
const miniGameReplayButton = document.querySelector("#mini-game-replay");
const miniGameHomeButton = document.querySelector("#mini-game-home");
const tutorialScreen = document.querySelector("#tutorial-screen");
const tutorialBackButton = document.querySelector("#tutorial-back-button");
const tutorialEyebrow = document.querySelector("#tutorial-eyebrow");
const tutorialTitle = document.querySelector("#tutorial-title");
const tutorialIcon = document.querySelector("#tutorial-icon");
const tutorialSkill = document.querySelector("#tutorial-skill");
const tutorialTopic = document.querySelector("#tutorial-topic");
const tutorialDescription = document.querySelector("#tutorial-description");
const tutorialGoal = document.querySelector("#tutorial-goal");
const tutorialInstructions = document.querySelector("#tutorial-instructions");
const tutorialExample = document.querySelector("#tutorial-example");
const tutorialTip = document.querySelector("#tutorial-tip");
const tutorialStartButton = document.querySelector("#tutorial-start-button");
const noteDashBest = document.querySelector("#note-dash-best");
const staffSequenceBest = document.querySelector("#staff-sequence-best");
const typedNoteBest = document.querySelector("#typed-note-best");
const openStudioButton = document.querySelector("#open-studio-button");
const openShopButton = document.querySelector("#open-shop-button");
const dashboardNotes = document.querySelector("#dashboard-notes");
const studioScreen = document.querySelector("#studio-screen");
const studioBackButton = document.querySelector("#studio-back-button");
const studioShopButton = document.querySelector("#studio-shop-button");
const studioNotes = document.querySelector("#studio-notes");
const studioRoom = document.querySelector("#studio-room");
const studioEquipment = document.querySelector("#studio-equipment");
const shopScreen = document.querySelector("#shop-screen");
const shopBackButton = document.querySelector("#shop-back-button");
const shopNotes = document.querySelector("#shop-notes");
const shopFilters = document.querySelector("#shop-filters");
const shopItems = document.querySelector("#shop-items");
const shopFeedback = document.querySelector("#shop-feedback");
const albumScreen = document.querySelector("#album-screen");
const openAlbumButton = document.querySelector("#open-album-button");
const albumBackButton = document.querySelector("#album-back-button");
const albumProgressSummary = document.querySelector("#album-progress-summary");
const albumDashboardStatus = document.querySelector("#album-dashboard-status");
const albumCards = document.querySelector("#album-cards");
const openPathButton = document.querySelector("#open-path-button");
const pathBackButton = document.querySelector("#path-back-button");
const pathSkillGrid = document.querySelector("#path-skill-grid");
const developerModeButton = document.querySelector("#developer-mode-button");
const developerScreen = document.querySelector("#developer-screen");
const developerBackButton = document.querySelector("#developer-back-button");
const developerStatus = document.querySelector("#developer-status");
const developerToggleButton = document.querySelector("#developer-toggle-button");
const developerLessonBrowser = document.querySelector("#developer-lesson-browser");
const developerSkillGrid = document.querySelector("#developer-skill-grid");
const skillTreeScreen = document.querySelector("#skill-tree-screen");
const skillTreeBackButton = document.querySelector("#skill-tree-back-button");
const skillTreeEyebrow = document.querySelector("#skill-tree-eyebrow");
const skillTreeTitle = document.querySelector("#skill-tree-title");
const skillTreeSummary = document.querySelector("#skill-tree-summary");
const skillTreeIntro = document.querySelector("#skill-tree-intro");
const skillTreeBranches = document.querySelector("#skill-tree-branches");
const skillTreeNodes = document.querySelector("#skill-tree-nodes");
const skillSelectedTitle = document.querySelector("#skill-selected-title");
const skillSelectedDescription = document.querySelector("#skill-selected-description");
const skillLessonNote = document.querySelector("#skill-lesson-note");
const chooseStartButton = document.querySelector("#choose-start-button");
const practiceSelectedButton = document.querySelector("#practice-selected-button");
const skillSelectionStatus = document.querySelector("#skill-selection-status");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const answerGrid = document.querySelector("#answer-grid");
const feedback = document.querySelector("#feedback");
const feedbackText = document.querySelector("#feedback-text");
const staffWrap = document.querySelector("#staff-wrap");
const scoreLabel = document.querySelector("#score");
const roundLabel = document.querySelector("#round-label");
const roundProgress = document.querySelector("#round-progress");
const streakLabel = document.querySelector("#streak-label");
const finalScore = document.querySelector("#final-score");
const resultsCopy = document.querySelector("#results-copy");
const playAgainButton = document.querySelector("#play-again-button");
const homeButton = document.querySelector("#home-button");
const signupForm = document.querySelector("#signup-form");
const signupBackButton = document.querySelector("#signup-back-button");
const learnerNameInput = document.querySelector("#learner-name");
const signupBackToHomeButton = document.querySelector("#signup-back-to-home");
const avatar = document.querySelector("#avatar");
const accountScreen = document.querySelector("#account-screen");
const accountBackButton = document.querySelector("#account-back-button");
const accountAvatar = document.querySelector("#account-avatar");
const accountName = document.querySelector("#account-name");
const accountStreak = document.querySelector("#account-streak");
const accountNameInput = document.querySelector("#account-name-input");
const saveAccountButton = document.querySelector("#save-account-button");
const accountFeedback = document.querySelector("#account-feedback");
const accountSoundToggle = document.querySelector("#account-sound-toggle");
const accountReducedMotionToggle = document.querySelector("#account-reduced-motion-toggle");
const accountRemindersToggle = document.querySelector("#account-reminders-toggle");
const resetProfileButton = document.querySelector("#reset-profile-button");
const dashboardGreeting = document.querySelector("#dashboard-greeting");
const placementRoundLabel = document.querySelector("#placement-round-label");
const placementProgress = document.querySelector("#placement-progress");
const placementStaffWrap = document.querySelector("#placement-staff-wrap");
const placementAnswerGrid = document.querySelector("#placement-answer-grid");
const placementFeedback = document.querySelector("#placement-feedback");
const placementFeedbackText = document.querySelector("#placement-feedback-text");
const placementNextButton = document.querySelector("#placement-next-button");
const pathWidgetStatus = document.querySelector("#path-widget-status");
const statChallenges = document.querySelector("#stat-challenges");
const statStages = document.querySelector("#stat-stages");
const statBest = document.querySelector("#stat-best");
const statPerfect = document.querySelector("#stat-perfect");
const gameEyebrow = document.querySelector("#game-eyebrow");
const clefLabel = document.querySelector("#clef-label");
const questionPrompt = document.querySelector("#question-prompt");
const stageProgressResult = document.querySelector("#stage-progress-result");

const NOTES = [
  { name: "C", octave: 4, step: 0 },
  { name: "D", octave: 4, step: 1 },
  { name: "E", octave: 4, step: 2 },
  { name: "F", octave: 4, step: 3 },
  { name: "G", octave: 4, step: 4 },
  { name: "A", octave: 4, step: 5 },
  { name: "B", octave: 4, step: 6 },
  { name: "C", octave: 5, step: 7 },
  { name: "D", octave: 5, step: 8 },
  { name: "E", octave: 5, step: 9 },
  { name: "F", octave: 5, step: 10 },
  { name: "G", octave: 5, step: 11 },
];
const TOTAL_ROUNDS = 10;
const PLACEMENT_ROUNDS = 5;
const RHYTHM_NOTE_COUNT = 20;
const RHYTHM_BEAT_MS = 1150;
const RHYTHM_LEAD_MS = 1650;
const RHYTHM_HIT_WINDOW_MS = 300;
const RHYTHM_HIT_X = 190;
const RHYTHM_PIXELS_PER_MS = 0.22;
const PROFILE_KEY = "notely-profile";
const PROFILE_COOKIE = "notely-profile";
const PROFILE_COOKIE_COUNT = "notely-profile-count";
const PROFILE_STORAGE_KEY = "notely-profile-data";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const PROFILE_COOKIE_CHUNK_SIZE = 1000;
const STAGES = [
  { title: "Staff line notes", description: "Read the five line notes in treble and bass clef." },
  { title: "Staff spaces", description: "Find the notes sitting between the staff lines." },
  { title: "Lines and spaces", description: "Mix line and space notes across both clefs." },
  { title: "Ledger lines", description: "Read notes just outside the staff in both clefs." },
  { title: "Extended range", description: "Stretch your reading across a wider pitch range." },
  { title: "Key signatures", description: "Learn how a key signature changes the notes." },
  { title: "Accidentals", description: "Spot sharps, flats, and natural signs." },
  { title: "Rhythm and rests", description: "Read note lengths and rests on the staff." },
  { title: "Tempo", description: "Keep your reading steady as the pace picks up." },
  { title: "Articulation and speed", description: "Read expressive marks at a quicker pace." },
];
const STAGE_POSITIONS = [
  [0, 2, 4, 6, 8],
  [1, 3, 5, 7],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  Array.from({ length: 17 }, (_, index) => index - 4),
];
const ALBUM_CARDS = [
  { id: "c-major", title: "C Major Scale", category: "Scale", icon: "♮", stage: 1, skillId: "sight-reading", description: "A bright, familiar scale built from natural notes." },
  { id: "major-second", title: "Major Second", category: "Interval", icon: "↗", stage: 2, topicId: "topic-2", skillId: "intervals", description: "A musical step between neighboring scale notes." },
  { id: "perfect-fifth", title: "Perfect Fifth", category: "Interval", icon: "♬", stage: 3, topicId: "topic-4", skillId: "intervals", description: "A clear, open-sounding interval found across many melodies." },
  { id: "beethoven-five", title: "Beethoven's Fifth", category: "Classical motif", icon: "𝄞", stage: 4, skillId: "sight-reading", description: "Listen for the famous, short repeated opening rhythm." },
  { id: "seven-nation-army", title: "Seven Nation Army", category: "Pop motif", icon: "♫", stage: 5, skillId: "sight-reading", description: "A memorable repeating bass-line motif from The White Stripes." },
  { id: "key-of-g", title: "Key of G Major", category: "Key signature", icon: "♯", stage: 6, topicId: "topic-4", skillId: "key-signatures", description: "Learn how one sharp shapes the notes in G major." },
  { id: "f-major", title: "F Major Scale", category: "Scale", icon: "♭", stage: 7, topicId: "topic-6", skillId: "key-signatures", description: "Explore a major scale with one flat in its key signature." },
  { id: "eighth-note-groove", title: "Eighth-note Groove", category: "Rhythm", icon: "♫", stage: 8, skillId: "sight-reading", description: "Read a steady pattern of notes divided into even halves." },
  { id: "mozart-night", title: "Eine kleine Nachtmusik", category: "Classical motif", icon: "𝄞", stage: 9, skillId: "sight-reading", description: "A lively, instantly recognizable opening from Mozart." },
  { id: "get-lucky", title: "Get Lucky", category: "Pop motif", icon: "♪", stage: 10, skillId: "sight-reading", description: "A bright, repeating guitar figure from Daft Punk's pop hit." },
];
const STUDIO_CATEGORIES = [
  { id: "instrument", label: "Instruments" },
  { id: "poster", label: "Posters" },
  { id: "lighting", label: "Lighting" },
  { id: "pet", label: "Pets" },
  { id: "decor", label: "Cozy decor" },
];
const STUDIO_ITEMS = [
  { id: "practice-piano", category: "instrument", name: "Practice Piano", description: "A familiar piano for your first lessons.", icon: "🎹", price: 0 },
  { id: "grand-piano", category: "instrument", name: "Grand Piano", description: "A concert-ready centerpiece for the room.", icon: "🎹", price: 45 },
  { id: "acoustic-guitar", category: "instrument", name: "Acoustic Guitar", description: "A warm strum for your practice breaks.", icon: "🎸", price: 35 },
  { id: "violin", category: "instrument", name: "Little Violin", description: "A bright string companion for your studio.", icon: "🎻", price: 40 },
  { id: "drum-kit", category: "instrument", name: "Pocket Drum Kit", description: "Bring a little rhythm to the stage.", icon: "🥁", price: 50 },
  { id: "first-notes", category: "poster", name: "First Notes", description: "A cheerful reminder to keep learning.", icon: "♪", price: 0 },
  { id: "starry-sky", category: "poster", name: "Starry Score", description: "A dreamy night-sky print for the wall.", icon: "🌙", price: 20 },
  { id: "jazz-night", category: "poster", name: "Jazz Night", description: "A little late-night concert inspiration.", icon: "🎷", price: 25 },
  { id: "garden-melody", category: "poster", name: "Garden Melody", description: "A leafy print for a calmer corner.", icon: "🌿", price: 20 },
  { id: "daylight", category: "lighting", name: "Soft Daylight", description: "Bright, easy light for everyday practice.", icon: "☀️", price: 0 },
  { id: "amber-glow", category: "lighting", name: "Amber Glow", description: "A cozy golden glow for evening lessons.", icon: "💡", price: 20 },
  { id: "purple-stage", category: "lighting", name: "Purple Stage", description: "Turn your practice room into a tiny venue.", icon: "🟣", price: 30 },
  { id: "spotlight", category: "lighting", name: "Showtime Spotlights", description: "Make every practice feel like a performance.", icon: "🔦", price: 35 },
  { id: "no-pet", category: "pet", name: "No pet", description: "Keep your studio peaceful and uncluttered.", icon: "♡", price: 0 },
  { id: "studio-cat", category: "pet", name: "Studio Cat", description: "A sleepy audience for your daily scales.", icon: "🐈", price: 45 },
  { id: "music-dog", category: "pet", name: "Music Pup", description: "A loyal friend for every little recital.", icon: "🐕", price: 45 },
  { id: "songbird", category: "pet", name: "Songbird", description: "A tiny friend who loves a good melody.", icon: "🐦", price: 40 },
  { id: "practice-rug", category: "decor", name: "Practice Rug", description: "A soft place to land between lessons.", icon: "🟩", price: 0 },
  { id: "potted-plant", category: "decor", name: "Potted Plant", description: "A little green friend for your room.", icon: "🪴", price: 15 },
  { id: "book-shelf", category: "decor", name: "Music Book Shelf", description: "Keep your favorite scores close at hand.", icon: "📚", price: 25 },
  { id: "beanbag", category: "decor", name: "Cozy Beanbag", description: "A comfy spot for listening and relaxing.", icon: "🛋️", price: 25 },
  { id: "wall-clock", category: "decor", name: "Practice Clock", description: "A gentle nudge to make time for music.", icon: "🕰️", price: 15 },
];
const DEFAULT_EQUIPPED_STUDIO_ITEMS = {
  instrument: "practice-piano",
  poster: "first-notes",
  lighting: "daylight",
  pet: "no-pet",
  decor: "practice-rug",
};
const FREE_STUDIO_ITEM_IDS = STUDIO_ITEMS.filter((item) => item.price === 0).map((item) => item.id);
const LESSON_NOTE_REWARD = 10;
const PERFECT_NOTE_BONUS = 5;
const PLAYABLE_STAGES = STAGES.length;
const TREE_NODE_POSITIONS = [
  { x: 50, y: 92 },
  { x: 29, y: 82 },
  { x: 71, y: 72 },
  { x: 23, y: 62 },
  { x: 77, y: 52 },
  { x: 29, y: 42 },
  { x: 71, y: 32 },
  { x: 23, y: 22 },
  { x: 77, y: 12 },
  { x: 50, y: 4 },
];
function makeSkillTopics(topics) {
  return topics.map(([title, description], index) => ({
    id: `topic-${index + 1}`,
    stage: index + 1,
    title,
    description,
  }));
}
function createStageProgress() {
  return { attempts: 0, hasPerfect: false, bestScore: 0, perfectRuns: 0 };
}
function createSkillProgress() {
  return {
    highestUnlockedStage: 1,
    stageProgress: Array.from({ length: 10 }, createStageProgress),
  };
}
const BOSS_HP = 7;
const PLAYER_HEARTS = 3;
const BOSS_FIRST_WIN_NOTES = 25;
const BOSS_REPEAT_WIN_NOTES = 5;
const BOSSES = [
  {
    stage: 1, zone: "Lullaby Meadow", name: "Metro the Metronome", icon: "⏱️", scenery: "🌳", x: 9, y: 78,
    intro: "Tick. Tock. Only a true reader can keep up with my beat! Name the line notes to land a hit.",
    defeat: "My pendulum... has stopped swinging!",
  },
  {
    stage: 2, zone: "Cymbal Caves", name: "Crash the Cymbal Golem", icon: "🥁", scenery: "⛰️", x: 33, y: 46,
    intro: "CRASH! The spaces between the lines echo in my caves. Find the right note or be shattered!",
    defeat: "My cymbals... have gone quiet.",
  },
  {
    stage: 3, zone: "Harmony Harbor", name: "Captain Cello", icon: "🎻", scenery: "🌊", x: 56, y: 60,
    intro: "Ahoy, reader! Lines and spaces tangled together — can you steer through the storm?",
    defeat: "Smooth sailing for you, matey.",
  },
  {
    stage: 4, zone: "Ledger Peaks", name: "Diva Soprano", icon: "🎤", scenery: "🏔️", x: 78, y: 38,
    intro: "Higher! Lower! My notes live beyond the staff. Read the ledger lines if you dare!",
    defeat: "Bravo... you hit every note.",
  },
];
const WORLD_CASTLE = { zone: "The Grand Concert Hall", icon: "🏰", x: 92, y: 17 };
const SKILL_PATHS = [
  {
    id: "sight-reading",
    title: "Sight Reading",
    question: "What note is it?",
    icon: "𝄞",
    description: "Read note names on the staff in treble and bass clef, then build speed and range.",
    nodes: STAGES.map((stage, index) => ({
      id: `stage-${index + 1}`,
      stage: index + 1,
      title: stage.title,
      description: stage.description,
    })),
  },
  {
    id: "intervals",
    title: "Intervals",
    question: "Which interval is it?",
    icon: "↗",
    description: "Learn to name the distance between two notes, by ear and on the staff.",
    nodes: makeSkillTopics([
      ["Steps and skips", "Tell neighboring notes from wider note-to-note jumps."],
      ["Seconds", "Recognize the smallest diatonic step between two note names."],
      ["Thirds", "Compare major and minor thirds in written note pairs."],
      ["Fourths and fifths", "Name common perfect intervals across both clefs."],
      ["Sixths and sevenths", "Expand interval recognition to wider distances."],
      ["Octaves", "Spot notes with the same letter name in different registers."],
      ["Major, minor, and perfect", "Use interval quality as well as number to name an interval."],
      ["Ascending and descending", "Read whether the second note moves up or down."],
      ["Melodic and harmonic", "Distinguish notes played in sequence from notes played together."],
      ["Mixed interval reading", "Name intervals across clefs, directions, and qualities."],
    ]),
  },
  {
    id: "chords",
    title: "Chords",
    question: "Name the chord",
    icon: "♬",
    description: "Recognize chord shapes, qualities, inversions, and common symbols.",
    nodes: makeSkillTopics([
      ["Stacked notes", "See how chords are built from notes sounding together."],
      ["Major triads", "Identify the three notes and bright quality of a major triad."],
      ["Minor triads", "Recognize the different spacing and sound of a minor triad."],
      ["Diminished and augmented", "Compare two less common triad qualities."],
      ["Root position", "Name a chord when its root note sits at the bottom."],
      ["Inversions", "Identify chords when a chord tone moves into the bass."],
      ["Seventh chords", "Recognize four-note chord shapes and their qualities."],
      ["Chord symbols", "Read common chord names and shorthand."],
      ["Progressions and cadences", "Notice how chords move in familiar progressions."],
      ["Mixed chord recognition", "Name triads and seventh chords in different positions."],
    ]),
  },
  {
    id: "key-signatures",
    title: "Key Signatures",
    question: "Name the key",
    icon: "♯",
    description: "Read sharps and flats at the start of a staff and identify the key.",
    nodes: makeSkillTopics([
      ["The order of sharps", "Learn where sharps appear and the order they follow."],
      ["The order of flats", "Learn where flats appear and the order they follow."],
      ["No sharps or flats", "Recognize C major and its relative minor, A minor."],
      ["One sharp", "Read the key signature for G major and E minor."],
      ["Two sharps", "Read the key signature for D major and B minor."],
      ["One flat", "Read the key signature for F major and D minor."],
      ["More sharps and flats", "Identify common signatures with three or four symbols."],
      ["Relative major and minor", "Connect each major key to its relative minor."],
      ["Key signatures on both clefs", "Recognize the same key signature in treble and bass."],
      ["Name the key", "Identify major and minor keys from mixed signatures."],
    ]),
  },
];
const LESSON_TUTORIALS = {
  "sight-reading": [
    ["Identify the five notes that sit on the treble and bass staff lines.", "On the treble staff, the lines spell E-G-B-D-F. In bass clef they spell G-B-D-F-A.", "Read from the bottom line upward and say the letter before choosing."],
    ["Recognize the four notes that sit in the spaces between staff lines.", "Treble spaces spell F-A-C-E. Bass spaces spell A-C-E-G.", "Use the familiar word or letter pattern to find the note quickly."],
    ["Mix line and space notes without relying on one position.", "A note on the middle line is B in treble clef and D in bass clef.", "Check the clef first, then locate the line or space."],
    ["Read notes just above and below the staff using ledger lines.", "A ledger line adds one extra line of pitch above or below the staff.", "Count each line and space from the nearest staff line."],
    ["Read a wider range of notes across both clefs.", "The same letter name can appear at several heights as the pitch moves higher or lower.", "Use the clef and octave position to distinguish nearby notes."],
    ["Read a key signature and identify which major key it represents.", "One sharp at the start of the staff is G major; one flat is F major.", "Remember the sharp and flat order: F-C-G-D-A-E-B and B-E-A-D-G-C-F."],
    ["Name notes with sharps, flats, and natural signs.", "A sharp raises a note by one semitone; a flat lowers it; a natural cancels an accidental.", "Look at the accidental before naming the note."],
    ["Identify note lengths and rests from their symbols.", "A whole note is open with no stem; a quarter note is filled with a stem; a quarter rest looks like a zigzag.", "Count beats from the symbol and remember that rests mean silence."],
    ["Interpret common tempo marks and their pace.", "Andante means a walking pace; Allegro means fast.", "Use the words as a guide to how quickly the music should move."],
    ["Recognize articulation marks and respond to faster directions.", "A dot means staccato and a curved line means legato.", "Read the mark with the note so you know both pitch and how to perform it."],
  ],
  intervals: [
    ["Tell a neighboring step from a wider skip.", "C to D is a step; C to E is a skip.", "Count the letter names between the two notes."],
    ["Recognize seconds by their two-note distance.", "C to D is a major second; C to D-flat is a minor second.", "Count two letter names and check the semitone distance."],
    ["Identify major and minor thirds.", "C to E is a major third; C to E-flat is a minor third.", "Count three letter names, then check the spacing."],
    ["Name fourths, fifths, and their perfect qualities.", "C to F is a perfect fourth; C to G is a perfect fifth.", "Use the letter count first, then confirm the perfect spacing."],
    ["Recognize sixths and sevenths.", "C to A is a major sixth; C to B-flat is a minor seventh.", "Count all letter names between the notes before naming the interval."],
    ["Spot octaves and matching letter names.", "C4 to C5 is an octave.", "An octave has the same letter name in the next register."],
    ["Use interval quality as well as number.", "C to E is major; C to E-flat is minor; C to F-sharp is augmented.", "Name the distance, then check whether it is major, minor, perfect, or altered."],
    ["Tell whether an interval rises or falls.", "If the second note is higher, the interval is ascending; if lower, it is descending.", "Read from the first note to the second note."],
    ["Distinguish melodic intervals from harmonic intervals.", "Notes played one after another are melodic; notes stacked together are harmonic.", "Look at the horizontal or vertical arrangement of the notes."],
    ["Name mixed intervals across direction, clef, and quality.", "A descending minor third in bass clef is still a minor third.", "Use the same steps: count letters, check spacing, then note the direction."],
  ],
  chords: [
    ["Recognize when several notes are stacked together as a chord.", "Three notes written vertically at the same time form a chord.", "Look for notes aligned on the staff rather than placed in a melody."],
    ["Identify major triads.", "C-E-G is a C major triad.", "A major triad has a major third and a perfect fifth above the root."],
    ["Identify minor triads.", "A-C-E is an A minor triad.", "A minor triad has a minor third and a perfect fifth above the root."],
    ["Distinguish diminished and augmented triads.", "C-E-flat-G-flat is diminished; C-E-G-sharp is augmented.", "Compare the two upper intervals with a major triad."],
    ["Name a triad in root position.", "In C-E-G, C is the lowest note and the root.", "Find the lowest note, then check the two notes above it."],
    ["Recognize first and second inversions.", "E-G-C is C major in first inversion; G-C-E is C major in second inversion.", "Look at the lowest note to identify the inversion."],
    ["Name common seventh chords.", "C-E-G-B is C major seventh; C-E-G-B-flat is C dominant seventh.", "Identify the triad first, then name the top seventh note."],
    ["Read common chord symbols.", "C means C major, Cm means C minor, and G7 means G dominant seventh.", "Match the root letter first, then read the suffix."],
    ["Recognize familiar chord movement and cadences.", "G7 to C is an authentic cadence.", "Look at the final chord and the chord that leads into it."],
    ["Name triads and seventh chords in mixed positions.", "A chord may be inverted or have a different root, but the same spacing rules apply.", "Find the root by testing the chord tones, then name the quality and position."],
  ],
  "key-signatures": [
    ["Memorize the order in which sharps are added.", "The sharps appear in this order: F-C-G-D-A-E-B.", "Say the order aloud and notice that each new sharp appears before the next."],
    ["Memorize the order in which flats are added.", "The flats appear in this order: B-E-A-D-G-C-F.", "Flat order is the reverse of sharp order."],
    ["Recognize signatures with no sharps or flats.", "C major and A minor use no key-signature symbols.", "Look for a completely empty signature beside the clef."],
    ["Identify the major and minor keys with one sharp.", "One sharp gives G major and E minor.", "Use the final sharp as the leading tone of the major key."],
    ["Identify the major and minor keys with two sharps.", "Two sharps give D major and B minor.", "Count the sharps, then recall the matching major and relative minor."],
    ["Identify the major and minor keys with one flat.", "One flat gives F major and D minor.", "One flat points to F major; its relative minor is D."],
    ["Read signatures with three or four sharps or flats.", "Three sharps are A major or F-sharp minor; three flats are E-flat major or C minor.", "Count the symbols before naming either key."],
    ["Connect major keys with their relative minors.", "C major is relative to A minor; G major is relative to E minor.", "Move three letter names down from the major tonic to find its relative minor."],
    ["Recognize the same key signature in treble and bass clef.", "G major has one sharp in both clefs, although the sharp sits at a different staff position.", "Use the number and order of symbols, not only their vertical position."],
    ["Name a major or minor key from a mixed signature.", "Two flats may be B-flat major or G minor.", "Count the symbols, then use the tonic or context to choose major or minor."],
  ],
};
const TUTORIAL_INSTRUCTIONS = {
  "sight-reading": "Look at the clef and the note's position, then choose the matching answer from the options.",
  intervals: "Compare the two notes, count their letter-name distance, and choose the interval that matches.",
  chords: "Look at the notes together or the chord symbol, identify the root and quality, then choose the chord name.",
  "key-signatures": "Count the sharps or flats and use the tonic or key pattern to choose the correct major or minor key.",
};
const TRACKED_SKILL_IDS = ["intervals", "chords", "key-signatures"];
const INTERVALS = [
  { name: "Minor second", steps: 1, semitones: 1, quality: "Minor" },
  { name: "Major second", steps: 1, semitones: 2, quality: "Major" },
  { name: "Minor third", steps: 2, semitones: 3, quality: "Minor" },
  { name: "Major third", steps: 2, semitones: 4, quality: "Major" },
  { name: "Perfect fourth", steps: 3, semitones: 5, quality: "Perfect" },
  { name: "Tritone", steps: 3, semitones: 6, quality: "Diminished" },
  { name: "Perfect fifth", steps: 4, semitones: 7, quality: "Perfect" },
  { name: "Minor sixth", steps: 5, semitones: 8, quality: "Minor" },
  { name: "Major sixth", steps: 5, semitones: 9, quality: "Major" },
  { name: "Minor seventh", steps: 6, semitones: 10, quality: "Minor" },
  { name: "Major seventh", steps: 6, semitones: 11, quality: "Major" },
  { name: "Octave", steps: 7, semitones: 12, quality: "Perfect" },
];
const KEY_SIGNATURE_PAIRS = [
  { major: "C major", minor: "A minor", type: "", count: 0, majorRoot: "C", minorRoot: "A" },
  { major: "G major", minor: "E minor", type: "sharp", count: 1, majorRoot: "G", minorRoot: "E" },
  { major: "D major", minor: "B minor", type: "sharp", count: 2, majorRoot: "D", minorRoot: "B" },
  { major: "A major", minor: "F-sharp minor", type: "sharp", count: 3, majorRoot: "A", minorRoot: "F" },
  { major: "E major", minor: "C-sharp minor", type: "sharp", count: 4, majorRoot: "E", minorRoot: "C" },
  { major: "B major", minor: "G-sharp minor", type: "sharp", count: 5, majorRoot: "B", minorRoot: "G" },
  { major: "F major", minor: "D minor", type: "flat", count: 1, majorRoot: "F", minorRoot: "D" },
  { major: "B-flat major", minor: "G minor", type: "flat", count: 2, majorRoot: "B", minorRoot: "G" },
  { major: "E-flat major", minor: "C minor", type: "flat", count: 3, majorRoot: "E", minorRoot: "C" },
  { major: "A-flat major", minor: "F minor", type: "flat", count: 4, majorRoot: "A", minorRoot: "F" },
  { major: "D-flat major", minor: "B-flat minor", type: "flat", count: 5, majorRoot: "D", minorRoot: "B" },
];
let currentBoss = null;
let bossHp = 0;
let playerHearts = 0;
let worldPosition = 0;
let currentSkillTreeId = "";
let skillTreeReturnScreen = "path";
let selectedSkillNodeId = "";
let currentRound = 0;
let score = 0;
let streak = 0;
let currentNote = null;
let currentQuestion = null;
let currentClef = "treble";
let currentStage = 1;
let currentGameSkillId = "sight-reading";
let developerPreview = false;
let tutorialReturnScreen = "practice-menu";
let lastNoteKey = "";
let answered = false;
let gameFinished = false;
let profile = null;
let selectedShopCategory = "all";
let shopReturnScreen = "dashboard";
let placementRound = 0;
let placementScore = 0;
let placementNote = null;
let placementLastNoteStep = -1;
let placementAnswered = false;
let miniGameMode = "";
let miniGameRound = 0;
let miniGameScore = 0;
let miniGameStreak = 0;
let miniGameNote = null;
let miniGameSequence = [];
let miniGameLastNoteKey = "";
let miniGameAnswered = false;
let miniGameTimeLeft = 30;
let miniGameTimerId = null;
let miniGameAdvanceTimeoutId = null;
let rhythmNotes = [];
let rhythmStartTime = 0;
let rhythmFrameId = null;
