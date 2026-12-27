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
const miniGameTiles = document.querySelectorAll(".mini-game-tile");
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

function showScreen(screen) {
  landingScreen.hidden = screen !== "landing";
  dashboard.hidden = screen !== "dashboard";
  accountScreen.hidden = screen !== "account";
  practiceMenuScreen.hidden = screen !== "practice-menu";
  pathScreen.hidden = screen !== "path";
  developerScreen.hidden = screen !== "developer";
  gameScreen.hidden = screen !== "game";
  miniGameScreen.hidden = screen !== "mini";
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

function getAlbumTier(progress) {
  if (!stageIsComplete(progress)) return "";
  if (progress.perfectRuns >= 5) return "Gold";
  if (progress.perfectRuns >= 3) return "Silver";
  return "Bronze";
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

function openAlbum() {
  renderAlbum();
  showScreen("album");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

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

function noteAtPosition(clef, position) {
  const base = clef === "treble" ? { octave: 4, letter: 2 } : { octave: 2, letter: 4 };
  const diatonicIndex = base.octave * 7 + base.letter + position;
  const octave = Math.floor(diatonicIndex / 7);
  const name = "CDEFGAB"[diatonicIndex - octave * 7];
  return { name, octave, staffStep: position, clef };
}

function chooseNote(clef, positions = STAGE_POSITIONS[Math.min(currentStage - 1, STAGE_POSITIONS.length - 1)]) {
  const choices = positions.filter((position) => `${clef}:${position}` !== lastNoteKey);
  const position = choices[Math.floor(Math.random() * choices.length)];
  lastNoteKey = `${clef}:${position}`;
  return noteAtPosition(clef, position);
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function chooseAnswerOptions(correctAnswer, possibleAnswers) {
  const distractors = shuffle(possibleAnswers.filter((answer) => answer !== correctAnswer)).slice(0, 3);
  return shuffle([correctAnswer, ...distractors]);
}

const KEY_SIGNATURES = [
  { key: "C major", type: "", count: 0 },
  { key: "G major", type: "sharp", count: 1 },
  { key: "D major", type: "sharp", count: 2 },
  { key: "F major", type: "flat", count: 1 },
  { key: "E-flat major", type: "flat", count: 3 },
];
const TEMPO_MARKINGS = [
  { marking: "Largo · ♩ = 50", pace: "Very slow" },
  { marking: "Adagio · ♩ = 68", pace: "Slow" },
  { marking: "Andante · ♩ = 84", pace: "Walking pace" },
  { marking: "Moderato · ♩ = 108", pace: "Moderate" },
  { marking: "Allegro · ♩ = 132", pace: "Fast" },
  { marking: "Presto · ♩ = 176", pace: "Very fast" },
];
const TEMPO_PACES = TEMPO_MARKINGS.map(({ pace }) => pace);
const ARTICULATIONS = [
  { name: "Staccato", mark: "•", meaning: "Short and detached" },
  { name: "Legato", mark: "⌒", meaning: "Smooth and connected" },
  { name: "Accent", mark: ">", meaning: "Emphasized and stronger" },
  { name: "Tenuto", mark: "—", meaning: "Held for its full value" },
];
const RHYTHM_VALUES = [
  { name: "Whole note", duration: "whole" },
  { name: "Half note", duration: "half" },
  { name: "Quarter note", duration: "quarter" },
  { name: "Eighth note", duration: "eighth" },
  { name: "Half rest", rest: { name: "half rest", glyph: "𝄼" } },
  { name: "Quarter rest", rest: { name: "quarter rest", glyph: "𝄽" } },
  { name: "Eighth rest", rest: { name: "eighth rest", glyph: "𝄾" } },
];

function createStageQuestion(stage, clef, round) {
  if (stage <= STAGE_POSITIONS.length) {
    const note = chooseNote(clef);
    return {
      answer: note.name,
      answerLabel: `${note.name}${note.octave}`,
      choices: [..."CDEFGAB"],
      clef,
      note,
      prompt: stage <= 2 ? "Name the note on the staff" : "Read the note shown",
      type: "note",
    };
  }

  if (stage === 6) {
    const signature = KEY_SIGNATURES[Math.floor(Math.random() * KEY_SIGNATURES.length)];
    return {
      answer: signature.key,
      answerLabel: signature.key,
      choices: chooseAnswerOptions(signature.key, KEY_SIGNATURES.map(({ key }) => key)),
      clef,
      notation: { keySignature: signature, ariaLabel: `${signature.key} key signature` },
      prompt: "Which major key uses this signature?",
      type: "multiple-choice",
    };
  }

  if (stage === 7) {
    const note = chooseNote(clef, STAGE_POSITIONS[4]);
    const accidental = shuffle(["sharp", "flat", "natural"])[0];
    const accidentalGlyph = { sharp: "♯", flat: "♭", natural: "♮" }[accidental];
    const answer = `${note.name} ${accidental}`;
    const possibleAnswers = "CDEFGAB".split("").flatMap((name) => (
      ["sharp", "flat", "natural"].map((kind) => `${name} ${kind}`)
    ));
    return {
      answer,
      answerLabel: answer,
      choices: chooseAnswerOptions(answer, possibleAnswers),
      clef,
      midiAccidental: accidental,
      note: { ...note, accidental: accidentalGlyph },
      notation: { ariaLabel: `${answer} note` },
      prompt: "Name the note, including its accidental",
      type: "multiple-choice",
    };
  }

  if (stage === 8) {
    const value = RHYTHM_VALUES[Math.floor(Math.random() * RHYTHM_VALUES.length)];
    const note = value.rest ? null : { ...chooseNote(clef, STAGE_POSITIONS[2]), duration: value.duration };
    return {
      answer: value.name,
      answerLabel: value.name,
      choices: chooseAnswerOptions(value.name, RHYTHM_VALUES.map(({ name }) => name)),
      clef,
      notation: value.rest
        ? { rest: value.rest, ariaLabel: value.name }
        : { ariaLabel: `${value.name} on the ${clef} clef` },
      note,
      prompt: "What note or rest value is shown?",
      type: "multiple-choice",
    };
  }

  if (stage === 9 || (stage === 10 && round % 2 === 0)) {
    const tempo = TEMPO_MARKINGS[Math.floor(Math.random() * TEMPO_MARKINGS.length)];
    const note = chooseNote(clef, STAGE_POSITIONS[2]);
    return {
      answer: tempo.pace,
      answerLabel: tempo.pace,
      choices: chooseAnswerOptions(tempo.pace, TEMPO_PACES),
      clef,
      notation: { tempo: tempo.marking, ariaLabel: `${tempo.marking} tempo marking` },
      note,
      prompt: stage === 9 ? "What pace does this tempo marking suggest?" : "How fast is this marking?",
      type: "multiple-choice",
    };
  }

  if (stage === 10) {
    const articulation = ARTICULATIONS[Math.floor(Math.random() * ARTICULATIONS.length)];
    const note = chooseNote(clef, STAGE_POSITIONS[2]);
    return {
      answer: articulation.meaning,
      answerLabel: articulation.meaning,
      choices: chooseAnswerOptions(articulation.meaning, ARTICULATIONS.map(({ meaning }) => meaning)),
      clef,
      notation: {
        articulation: articulation.mark,
        tempo: "Allegro · ♩ = 132",
        ariaLabel: `${articulation.name} articulation marking at Allegro tempo`,
      },
      note,
      prompt: `What does the ${articulation.name.toLowerCase()} mark mean?`,
      type: "multiple-choice",
    };
  }

  throw new Error(`No question generator for Sight Reading stage ${stage}`);
}

function naturalPitch(letter, octave) {
  const pitchClasses = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  return octave * 12 + pitchClasses[letter];
}

function findPositionForLetter(clef, letter, octave) {
  const base = clef === "treble" ? { octave: 4, letter: 2 } : { octave: 2, letter: 4 };
  return octave * 7 + "CDEFGAB".indexOf(letter) - (base.octave * 7 + base.letter);
}

function noteAtPitch(clef, position, midiPitch) {
  const note = noteAtPosition(clef, position);
  const accidental = midiPitch - naturalPitch(note.name, note.octave);
  const accidentalGlyph = { "-2": "♭♭", "-1": "♭", 0: "", 1: "♯", 2: "♯♯" }[accidental];
  if (accidentalGlyph === undefined) throw new Error("Cannot spell generated note with a single or double accidental.");
  return { ...note, accidental: accidentalGlyph };
}

function createIntervalQuestion(stage, clef, round) {
  const groupedIntervals = {
    2: INTERVALS.slice(0, 2),
    3: INTERVALS.slice(2, 4),
    4: INTERVALS.slice(4, 7),
    5: INTERVALS.slice(7, 11),
    6: [INTERVALS[11]],
    7: INTERVALS,
    10: INTERVALS,
  };
  const interval = (groupedIntervals[stage] ?? INTERVALS.slice(0, 4))[
    Math.floor(Math.random() * (groupedIntervals[stage] ?? INTERVALS.slice(0, 4)).length)
  ];
  const direction = stage === 1 || stage === 8 || stage === 10
    ? Math.random() < 0.5 ? -1 : 1
    : 1;
  const rootPosition = 1 + Math.floor(Math.random() * 4);
  const rootNote = noteAtPosition(clef, rootPosition);
  const rootPitch = naturalPitch(rootNote.name, rootNote.octave);
  const targetPosition = rootPosition + direction * interval.steps;
  const targetPitch = rootPitch + direction * interval.semitones;
  const first = { ...rootNote, x: stage === 9 && round % 2 === 0 ? 220 : 170 };
  const second = noteAtPitch(clef, targetPosition, targetPitch);
  if (stage === 9 && round % 2 === 0) second.x = 244;
  else second.x = 310;

  let answer = interval.name;
  let choices = INTERVALS.map(({ name }) => name);
  let prompt = "Name the interval between these notes";
  if (stage === 1) {
    const isStep = interval.steps === 1;
    answer = `${isStep ? "Step" : "Skip"} ${direction > 0 ? "up" : "down"}`;
    choices = ["Step up", "Step down", "Skip up", "Skip down"];
    prompt = "Is this a step or skip, and which way does it move?";
  } else if (stage === 8) {
    answer = direction > 0 ? "Ascending" : "Descending";
    choices = ["Ascending", "Descending"];
    prompt = "Does the second note move up or down?";
  } else if (stage === 9) {
    answer = round % 2 === 0 ? "Harmonic interval" : "Melodic interval";
    choices = ["Melodic interval", "Harmonic interval"];
    prompt = "Are these notes played together or one after another?";
  } else if (stage === 10) {
    answer = `${interval.name} · ${direction > 0 ? "ascending" : "descending"}`;
    choices = INTERVALS.map(({ name }) => `${name} · ${direction > 0 ? "ascending" : "descending"}`);
    prompt = "Name the interval and its direction";
  }
  return {
    answer,
    answerLabel: answer,
    choices: stage === 1 || stage === 8 || stage === 9
      ? choices
      : chooseAnswerOptions(answer, choices),
    clef,
    notes: [first, second],
    prompt,
    type: "multiple-choice",
  };
}

const CHORD_TRIADS = [
  { name: "major", symbol: "", intervals: [0, 4, 7] },
  { name: "minor", symbol: "m", intervals: [0, 3, 7] },
  { name: "diminished", symbol: "dim", intervals: [0, 3, 6] },
  { name: "augmented", symbol: "aug", intervals: [0, 4, 8] },
];
const CHORD_SEVENTHS = [
  { name: "major seventh", symbol: "maj7", intervals: [0, 4, 7, 11] },
  { name: "dominant seventh", symbol: "7", intervals: [0, 4, 7, 10] },
  { name: "minor seventh", symbol: "m7", intervals: [0, 3, 7, 10] },
  { name: "diminished seventh", symbol: "dim7", intervals: [0, 3, 6, 9] },
];
const CHORD_ROOTS = [..."CDEFGAB"];
const CADENCES = [
  { symbols: "G7 → C", name: "Authentic cadence", key: "C major" },
  { symbols: "F → C", name: "Plagal cadence", key: "C major" },
  { symbols: "C → G7", name: "Half cadence", key: "C major" },
  { symbols: "G7 → Am", name: "Deceptive cadence", key: "C major" },
];

function makeChordNotes(clef, root, chord, inversion = 0) {
  const positions = Array.from({ length: 16 }, (_, index) => index - 5)
    .filter((position) => noteAtPosition(clef, position).name === root);
  const staffCenter = clef === "treble" ? 1 : 2;
  const rootPosition = positions.sort((left, right) => (
    Math.abs(left - staffCenter) - Math.abs(right - staffCenter)
  ))[0];
  const rootNote = noteAtPosition(clef, rootPosition);
  const rootPitch = naturalPitch(rootNote.name, rootNote.octave);
  return chord.intervals
    .map((semitones, index) => {
      const raisedOctave = index < inversion ? 12 : 0;
      const staffStep = rootPosition + index * 2 + (raisedOctave ? 7 : 0);
      return { ...noteAtPitch(clef, staffStep, rootPitch + semitones + raisedOctave), x: 241 };
    })
    .sort((left, right) => left.staffStep - right.staffStep);
}

function createChordQuestion(stage, clef, round) {
  if (stage === 9) {
    const cadence = CADENCES[Math.floor(Math.random() * CADENCES.length)];
    return {
      answer: cadence.name,
      answerLabel: cadence.name,
      choices: CADENCES.map(({ name }) => name),
      clef,
      notation: { progression: cadence.symbols, ariaLabel: `${cadence.symbols} chord progression` },
      prompt: `What cadence does this progression suggest in ${cadence.key}?`,
      type: "multiple-choice",
    };
  }

  const roots = stage === 1 ? ["C"] : CHORD_ROOTS;
  const root = roots[Math.floor(Math.random() * roots.length)];
  const chordOptions = stage === 4
    ? CHORD_TRIADS.slice(2)
    : stage === 7
      ? CHORD_SEVENTHS
      : stage === 2 || stage === 5 || stage === 6
        ? CHORD_TRIADS.slice(0, 2)
        : stage === 3 ? [CHORD_TRIADS[1]] : CHORD_TRIADS;
  const chord = chordOptions[Math.floor(Math.random() * chordOptions.length)];
  const inversion = stage === 6 ? 1 + Math.floor(Math.random() * 2) : 0;
  const chordName = `${root} ${chord.name}`;
  const inversionName = inversion === 1 ? "first inversion" : "second inversion";
  let answer = stage === 6 ? `${chordName} · ${inversionName}` : chordName;
  let prompt = "Name this chord";
  let choices = stage === 6
    ? [0, 1, 2].map((value) => `${chordName} · ${value === 0 ? "root position" : value === 1 ? "first inversion" : "second inversion"}`)
    : CHORD_ROOTS.flatMap((letter) => chordOptions.map((option) => `${letter} ${option.name}`));
  let notation = {};
  if (stage === 1) {
    answer = "Three notes sounding together";
    choices = ["Three notes sounding together", "Three notes played in a row", "One note held for three beats", "Two notes played in alternation"];
    prompt = "What does this stack of notes show?";
  } else if (stage === 5) {
    prompt = "Name the root-position triad";
  } else if (stage === 6) {
    prompt = "Name the chord and its inversion";
  } else if (stage === 7) {
    prompt = "Name this four-note seventh chord";
  } else if (stage === 8) {
    const symbol = `${root}${chord.symbol}`;
    notation = { chordSymbol: symbol, ariaLabel: `${symbol} chord symbol` };
    answer = chordName;
    choices = chooseAnswerOptions(answer, CHORD_ROOTS.flatMap((letter) => CHORD_TRIADS.concat(CHORD_SEVENTHS).map((item) => `${letter} ${item.name}`)));
    prompt = "What chord does this symbol name?";
  } else if (stage === 10 && round % 2 === 0) {
    const allOptions = CHORD_TRIADS.concat(CHORD_SEVENTHS);
    const chosen = allOptions[Math.floor(Math.random() * allOptions.length)];
    const mixedRoot = CHORD_ROOTS[Math.floor(Math.random() * CHORD_ROOTS.length)];
    const mixedInversion = chosen.intervals.length === 3 ? Math.floor(Math.random() * 3) : 0;
    const mixedName = `${mixedRoot} ${chosen.name}`;
    return {
      answer: mixedName,
      answerLabel: mixedName,
      choices: chooseAnswerOptions(mixedName, CHORD_ROOTS.flatMap((letter) => allOptions.map((item) => `${letter} ${item.name}`))),
      clef,
      notes: makeChordNotes(clef, mixedRoot, chosen, mixedInversion),
      prompt: "Name the chord shown",
      type: "multiple-choice",
    };
  } else if (stage === 10) {
    prompt = "Name this chord across mixed shapes and qualities";
  }

  return {
    answer,
    answerLabel: answer,
    choices: stage === 1 ? shuffle(choices) : stage === 8 ? choices : chooseAnswerOptions(answer, choices),
    clef,
    notes: makeChordNotes(clef, root, chord, inversion),
    notation,
    prompt,
    type: "multiple-choice",
  };
}

function keyPairLabel(pair) {
  return `${pair.major} / ${pair.minor}`;
}

function makeKeyNote(clef, pair, isMinor) {
  const letter = isMinor ? pair.minorRoot : pair.majorRoot;
  const octave = clef === "treble" ? 4 : 2;
  const position = findPositionForLetter(clef, letter, octave);
  let midiPitch = naturalPitch(letter, octave);
  if (pair.type === "sharp" && isMinor && ["F", "C", "G"].includes(letter)) midiPitch += 1;
  if (pair.type === "flat" && !isMinor && pair.count > 0 && letter === pair.majorRoot) midiPitch -= pair.count > 1 ? 1 : 0;
  if (pair.type === "flat" && isMinor && pair.count === 5 && letter === "B") midiPitch -= 1;
  return { ...noteAtPitch(clef, position, midiPitch), accidental: "" };
}

function createKeySignatureQuestion(stage, clef, round) {
  if (stage === 1 || stage === 2) {
    const isSharpOrder = stage === 1;
    const order = isSharpOrder ? [..."FCGDAEB"] : [..."BEADGCF"];
    const count = 1 + Math.floor(Math.random() * (order.length - 1));
    const answer = order[count];
    return {
      answer,
      answerLabel: `${answer} ${isSharpOrder ? "sharp" : "flat"}`,
      choices: chooseAnswerOptions(answer, order),
      clef,
      notation: { keySignature: { type: isSharpOrder ? "sharp" : "flat", count }, ariaLabel: `${count} ${isSharpOrder ? "sharps" : "flats"}` },
      prompt: `Which note comes next in the order of ${isSharpOrder ? "sharps" : "flats"}?`,
      type: "multiple-choice",
    };
  }

  let pair;
  if (stage === 3) pair = KEY_SIGNATURE_PAIRS[0];
  else if (stage === 4) pair = KEY_SIGNATURE_PAIRS[1];
  else if (stage === 5) pair = KEY_SIGNATURE_PAIRS[2];
  else if (stage === 6) pair = KEY_SIGNATURE_PAIRS[6];
  else if (stage === 7) {
    const candidates = KEY_SIGNATURE_PAIRS.filter((item) => item.count === 3 || item.count === 4);
    pair = candidates[Math.floor(Math.random() * candidates.length)];
  } else {
    pair = KEY_SIGNATURE_PAIRS[Math.floor(Math.random() * KEY_SIGNATURE_PAIRS.length)];
  }
  const isMinor = stage >= 8 && (stage === 10 ? round % 2 === 0 : Math.random() < 0.5);
  const keyName = isMinor ? pair.minor : pair.major;
  const answer = stage === 3 || stage === 4 || stage === 5 || stage === 6 || stage === 7 || stage === 9
    ? keyPairLabel(pair)
    : stage === 8
      ? isMinor ? pair.major : pair.minor
      : keyName;
  const choices = stage === 8
    ? KEY_SIGNATURE_PAIRS.map((item) => isMinor ? item.major : item.minor)
    : stage === 10
      ? KEY_SIGNATURE_PAIRS.flatMap((item) => [item.major, item.minor])
      : KEY_SIGNATURE_PAIRS.map(keyPairLabel);
  const note = stage >= 3
    ? makeKeyNote(clef, pair, stage >= 8 && isMinor)
    : null;
  let prompt = "Which key pair shares this signature?";
  if (stage === 3) prompt = "Which key pair has no sharps or flats?";
  if (stage === 4) prompt = "Which key pair uses one sharp?";
  if (stage === 5) prompt = "Which key pair uses two sharps?";
  if (stage === 6) prompt = "Which key pair uses one flat?";
  if (stage === 7) prompt = "Name the major and relative minor keys for this signature";
  if (stage === 8) prompt = `What is the relative ${isMinor ? "major" : "minor"} of ${isMinor ? pair.minor : pair.major}?`;
  if (stage === 9) prompt = "Name the key pair shown in this clef";
  if (stage === 10) prompt = "Name the major or minor key from the signature and tonic";
  return {
    answer,
    answerLabel: answer,
    choices: chooseAnswerOptions(answer, choices),
    clef,
    note,
    notation: { keySignature: pair, ariaLabel: `${keyPairLabel(pair)} key signature` },
    prompt,
    type: "multiple-choice",
  };
}

function createTopicQuestion(skillId, stage, clef, round) {
  if (skillId === "intervals") return createIntervalQuestion(stage, clef, round);
  if (skillId === "chords") return createChordQuestion(stage, clef, round);
  if (skillId === "key-signatures") return createKeySignatureQuestion(stage, clef, round);
  throw new Error(`No topic question generator for ${skillId} topic ${stage}`);
}

function renderStaffMarkup(notes, clef, notation = {}) {
  const lines = [84, 104, 124, 144, 164]
    .map((lineY) => `<line x1="75" y1="${lineY}" x2="405" y2="${lineY}" />`)
    .join("");
  const ledgerLines = new Set();
  const noteMarkup = notes.map((note, index) => {
    const x = note.x ?? (notes.length === 1 ? 241 : 157 + index * 84);
    const staffStep = note.staffStep ?? note.step - 2;
    const y = 164 - staffStep * 10;
    for (let ledgerY = 184; ledgerY <= y; ledgerY += 20) ledgerLines.add(`${x}:${ledgerY}`);
    for (let ledgerY = 64; ledgerY >= y; ledgerY -= 20) ledgerLines.add(`${x}:${ledgerY}`);
    const stemTop = y < 124 ? y : y - 54;
    const stemBottom = y < 124 ? y + 54 : y;
    const hasStem = note.duration !== "whole";
    const openHead = note.duration === "whole" || note.duration === "half";
    const flagY = y < 124 ? stemBottom : stemTop;
    const flagDirection = y < 124 ? -1 : 1;
    return `
      ${note.accidental ? `<text class="music-mark" x="${x - 26}" y="${y + 6}" text-anchor="middle" font-size="27">${note.accidental}</text>` : ""}
      ${hasStem ? `<line class="note-stem" x1="${x + 10}" y1="${stemTop}" x2="${x + 10}" y2="${stemBottom}" />` : ""}
      <ellipse class="note-head${openHead ? " note-head-open" : ""}" cx="${x}" cy="${y}" rx="11" ry="7.5" transform="rotate(-24 ${x} ${y})" />
      ${note.duration === "eighth" ? `<path class="note-flag" d="M ${x + 10} ${flagY} Q ${x + 35} ${flagY + flagDirection * 8} ${x + 23} ${flagY + flagDirection * 25} Q ${x + 29} ${flagY + flagDirection * 10} ${x + 10} ${flagY + flagDirection * 8}" />` : ""}`;
  }).join("");
  const ledger = [...ledgerLines].map((line) => {
    const [x, lineY] = line.split(":").map(Number);
    return `<line class="ledger-line" x1="${x - 18}" y1="${lineY}" x2="${x + 18}" y2="${lineY}" />`;
  }).join("");
  const clefGlyph = clef === "bass" ? "𝄢" : "𝄞";
  const clefY = clef === "bass" ? 148 : 156;
  const keySignature = notation.keySignature;
  const signaturePositions = keySignature?.type === "sharp"
    ? clef === "bass" ? [6, 3, 7, 4, 8, 5, 9] : [8, 5, 9, 6, 3, 7, 4]
    : clef === "bass" ? [2, 5, 1, 4, 0, 3, -1] : [4, 7, 3, 6, 2, 5, 1];
  const keySignatureMarkup = keySignature?.count
    ? Array.from({ length: keySignature.count }, (_, index) => {
      const x = 151 + index * 18;
      const y = 164 - signaturePositions[index] * 10;
      const glyph = keySignature.type === "sharp" ? "♯" : "♭";
      return `<text class="music-mark" x="${x}" y="${y + 6}" text-anchor="middle" font-size="27">${glyph}</text>`;
    }).join("")
    : "";
  const restMarkup = notation.rest
    ? `<text class="music-mark music-rest" x="241" y="142" text-anchor="middle" font-size="54">${notation.rest.glyph}</text>`
    : "";
  const tempoMarkup = notation.tempo
    ? `<text class="music-mark music-tempo" x="260" y="66" text-anchor="middle" font-size="17">${notation.tempo}</text>`
    : "";
  const articulationMarkup = notation.articulation
    ? `<text class="music-mark" x="241" y="95" text-anchor="middle" font-size="22">${notation.articulation}</text>`
    : "";
  const chordSymbolMarkup = notation.chordSymbol
    ? `<text class="music-mark music-tempo" x="260" y="66" text-anchor="middle" font-size="20">${notation.chordSymbol}</text>`
    : "";
  const progressionMarkup = notation.progression
    ? `<text class="music-mark music-tempo" x="270" y="66" text-anchor="middle" font-size="16">${notation.progression}</text>`
    : "";
  const shown = notation.ariaLabel
    || (notes.length ? `${notes.length} ${notes.length === 1 ? "note" : "notes"}` : "musical markings");
  return `
    <svg class="staff-svg" viewBox="0 0 480 230" role="img" aria-label="${clef} clef staff showing ${shown}">
      ${lines}
      ${ledger}
      <text class="clef${clef === "bass" ? " clef-bass" : " clef-treble"}" x="83" y="${clefY}" font-size="96">${clefGlyph}</text>
      ${keySignatureMarkup}
      ${restMarkup}
      ${tempoMarkup}
      ${articulationMarkup}
      ${chordSymbolMarkup}
      ${progressionMarkup}
      ${noteMarkup}
    </svg>`;
}

function renderStaffInto(target, note, notation = {}, clefOverride = "treble") {
  const clef = (note?.clef ?? clefOverride) === "bass" ? "bass" : "treble";
  target.innerHTML = renderStaffMarkup(note ? [note] : [], clef, notation);
}

function renderSequenceStaffInto(target, notes, clef) {
  target.innerHTML = renderStaffMarkup(notes, clef);
}

function miniGamePositions() {
  const stageIndex = Math.min(profile.highestUnlockedStage - 1, STAGE_POSITIONS.length - 1);
  return STAGE_POSITIONS[stageIndex];
}

function chooseMiniNote(clef) {
  const choices = miniGamePositions().filter((position) => `${clef}:${position}` !== miniGameLastNoteKey);
  const position = choices[Math.floor(Math.random() * choices.length)];
  miniGameLastNoteKey = `${clef}:${position}`;
  return noteAtPosition(clef, position);
}

function clearMiniGameTimers() {
  if (miniGameTimerId !== null) window.clearInterval(miniGameTimerId);
  if (miniGameAdvanceTimeoutId !== null) window.clearTimeout(miniGameAdvanceTimeoutId);
  if (rhythmFrameId !== null) window.cancelAnimationFrame(rhythmFrameId);
  miniGameTimerId = null;
  miniGameAdvanceTimeoutId = null;
  rhythmFrameId = null;
}

function resetMiniAnswers() {
  miniGameNoteAnswers.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
  miniGameSequenceAnswers.innerHTML = "";
  miniGameTypeForm.reset();
  miniGameTypeInput.disabled = false;
  miniGameTypeSubmit.disabled = false;
  miniGameFeedback.className = "feedback";
  miniGameNextButton.hidden = true;
}

function startMiniGame(mode) {
  clearMiniGameTimers();
  miniGameMode = mode;
  miniGameRound = 0;
  miniGameScore = 0;
  miniGameStreak = 0;
  miniGameLastNoteKey = "";
  miniGameTimeLeft = 30;
  miniGameScoreLabel.textContent = "0";
  miniGameCard.hidden = false;
  miniGameFinish.hidden = true;
  miniGameNoteAnswers.hidden = mode !== "note-dash";
  miniGameSequenceAnswers.hidden = mode !== "staff-sequence";
  miniGameTypeForm.hidden = mode !== "typed-notes";
  miniGameTimerLabel.hidden = mode !== "note-dash";
  miniGameEyebrow.textContent = mode === "note-dash"
    ? "QUICK GAME · 30 SECONDS"
    : mode === "staff-sequence"
      ? "QUICK GAME · 5 PHRASES"
      : `RHYTHM GAME · ${RHYTHM_NOTE_COUNT} NOTES`;
  miniGameTitle.textContent = mode === "note-dash"
    ? "Note Dash"
    : mode === "staff-sequence"
      ? "Staff Scramble"
      : "Note Highway";
  miniGamePrompt.textContent = mode === "note-dash"
    ? "Name the note before the clock runs out"
    : mode === "staff-sequence"
      ? "Which note sequence is written here?"
      : "Type the note letter as it reaches the beat line.";
  miniGameTimerLabel.textContent = "30";
  miniGameProgress.style.width = "100%";
  miniGameRoundLabel.textContent = mode === "note-dash"
    ? "NOTE DASH"
    : mode === "staff-sequence"
      ? "PHRASE 1 OF 5"
      : `NOTE 1 OF ${RHYTHM_NOTE_COUNT}`;
  resetMiniAnswers();
  showScreen("mini");

  if (mode === "note-dash") {
    nextDashNote();
    miniGameTimerId = window.setInterval(() => {
      miniGameTimeLeft -= 1;
      miniGameTimerLabel.textContent = String(miniGameTimeLeft);
      miniGameProgress.style.width = `${(miniGameTimeLeft / 30) * 100}%`;
      if (miniGameTimeLeft <= 0) finishMiniGame();
    }, 1000);
  } else if (mode === "staff-sequence") {
    nextSequenceQuestion();
  } else if (mode === "typed-notes") {
    startRhythmGame();
  } else {
    throw new Error(`Unknown mini-game mode: ${mode}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextDashNote() {
  miniGameRound += 1;
  currentClef = miniGameRound % 2 === 1 ? "treble" : "bass";
  miniGameNote = chooseMiniNote(currentClef);
  miniGameAnswered = false;
  miniGameClefLabel.textContent = currentClef.toUpperCase() + " CLEF";
  miniGameRoundLabel.textContent = `NOTE ${miniGameRound}`;
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = miniGameStreak > 1 ? `Keep it up — ${miniGameStreak} in a row!` : "Ready, set, read!";
  miniGameNoteAnswers.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
  renderStaffInto(miniGameStaff, miniGameNote);
}

function handleDashAnswer(event) {
  const button = event.target.closest("button[data-answer]");
  if (button) submitDashAnswer(button.dataset.answer, button);
}

function submitDashAnswer(answer, button = null, playedNote = "") {
  if (miniGameMode !== "note-dash" || miniGameAnswered || miniGameTimeLeft <= 0) return;

  miniGameAnswered = true;
  const correct = answer === miniGameNote.name;
  miniGameNoteAnswers.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.answer === miniGameNote.name) answerButton.classList.add("correct");
  });
  if (correct) {
    miniGameScore += 1;
    miniGameStreak += 1;
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = miniGameStreak > 1
      ? `Yes! ${miniGameStreak} note streak!`
      : "Yes! That's the note.";
  } else {
    miniGameStreak = 0;
    button?.classList.add("incorrect");
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `${playedNote ? `You played ${playedNote}. ` : ""}Not quite — it's ${miniGameNote.name}${miniGameNote.octave}.`;
  }
  miniGameScoreLabel.textContent = String(miniGameScore);
  miniGameAdvanceTimeoutId = window.setTimeout(() => {
    miniGameAdvanceTimeoutId = null;
    if (miniGameMode === "note-dash" && miniGameTimeLeft > 0) nextDashNote();
  }, 350);
}

function randomMiniSequence(clef) {
  return Array.from({ length: 3 }, () => chooseMiniNote(clef));
}

function sequenceKey(notes) {
  return notes.map((note) => `${note.name}${note.octave}`).join("-");
}

function sequenceLabel(notes) {
  return notes.map((note) => `${note.name}${note.octave}`).join(" · ");
}

function nextSequenceQuestion() {
  if (miniGameRound >= 5) {
    finishMiniGame();
    return;
  }

  miniGameRound += 1;
  currentClef = miniGameRound % 2 === 1 ? "treble" : "bass";
  miniGameSequence = randomMiniSequence(currentClef);
  miniGameAnswered = false;
  miniGameRoundLabel.textContent = `PHRASE ${miniGameRound} OF 5`;
  miniGameClefLabel.textContent = currentClef.toUpperCase() + " CLEF";
  miniGameProgress.style.width = `${((miniGameRound - 1) / 5) * 100}%`;
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = "Read left to right, then pick the phrase.";
  miniGameNextButton.hidden = true;
  miniGameNextButton.textContent = miniGameRound === 5 ? "See my score" : "Next phrase";
  miniGameNextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  renderSequenceStaffInto(miniGameStaff, miniGameSequence, currentClef);

  const answerOptions = [miniGameSequence];
  const correctKey = sequenceKey(miniGameSequence);
  while (answerOptions.length < 4) {
    const option = randomMiniSequence(currentClef);
    if (!answerOptions.some((answer) => sequenceKey(answer) === sequenceKey(option))) {
      answerOptions.push(option);
    }
  }
  for (let index = answerOptions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [answerOptions[index], answerOptions[swapIndex]] = [answerOptions[swapIndex], answerOptions[index]];
  }
  miniGameSequenceAnswers.innerHTML = answerOptions.map((option) => {
    const isCorrect = sequenceKey(option) === correctKey;
    return `<button class="sequence-answer-button" type="button" data-correct="${isCorrect}">${sequenceLabel(option)}</button>`;
  }).join("");
}

function handleSequenceAnswer(event) {
  const button = event.target.closest("button[data-correct]");
  if (!button || miniGameMode !== "staff-sequence" || miniGameAnswered) return;

  miniGameAnswered = true;
  const correct = button.dataset.correct === "true";
  miniGameSequenceAnswers.querySelectorAll("button").forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.dataset.correct === "true") answerButton.classList.add("correct");
  });
  if (correct) {
    miniGameScore += 1;
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = "Lovely reading — that's the phrase.";
  } else {
    button.classList.add("incorrect");
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `The notes were ${sequenceLabel(miniGameSequence)}.`;
  }
  miniGameScoreLabel.textContent = String(miniGameScore);
  miniGameProgress.style.width = `${(miniGameRound / 5) * 100}%`;
  miniGameNextButton.textContent = miniGameRound === 5 ? "See my score" : "Next phrase";
  miniGameNextButton.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">→</span>');
  miniGameNextButton.hidden = false;
}

function renderRhythmStaff() {
  const laneBase = { treble: 94, bass: 194 };
  const staffLines = Object.entries(laneBase).map(([clef, baseY]) => {
    return Array.from({ length: 5 }, (_, index) => {
      const y = baseY - index * 10;
      return `<line class="rhythm-staff-line" x1="30" y1="${y}" x2="580" y2="${y}" />`;
    }).join("");
  }).join("");
  const clefs = `
    <text class="rhythm-lane-clef" x="42" y="106" font-size="68">𝄞</text>
    <text class="rhythm-lane-clef rhythm-lane-clef-bass" x="42" y="193" font-size="68">𝄢</text>`;
  const noteGroups = rhythmNotes.map(({ note, clef }, index) => {
    const baseY = laneBase[clef];
    const y = baseY - note.staffStep * 5;
    const stemY = note.staffStep >= 4 ? y + 38 : y - 38;
    const ledgerSteps = note.staffStep < 0
      ? Array.from({ length: Math.floor(-note.staffStep / 2) }, (_, line) => -(line + 1) * 2)
      : Array.from({ length: Math.max(0, Math.floor((note.staffStep - 8) / 2)) }, (_, line) => 10 + line * 2);
    const ledgers = ledgerSteps.map((step) => {
      const lineY = baseY - step * 5;
      return `<line class="rhythm-ledger-line" x1="-14" y1="${lineY}" x2="14" y2="${lineY}" />`;
    }).join("");
    return `
      <g class="rhythm-note" data-rhythm-index="${index}" transform="translate(${RHYTHM_HIT_X} 0)">
        ${ledgers}
        <line class="rhythm-note-stem" x1="8" y1="${y}" x2="8" y2="${stemY}" />
        <ellipse class="rhythm-note-head" cx="0" cy="${y}" rx="9" ry="6" transform="rotate(-24 0 ${y})" />
      </g>`;
  }).join("");
  miniGameStaff.innerHTML = `
    <svg class="rhythm-staff-svg" viewBox="0 0 600 230" role="img" aria-label="Treble and bass clef notes scroll toward the beat line">
      ${staffLines}
      ${clefs}
      <text class="rhythm-hit-label" x="${RHYTHM_HIT_X}" y="22" text-anchor="middle">HIT</text>
      <line class="rhythm-hit-line" x1="${RHYTHM_HIT_X}" y1="30" x2="${RHYTHM_HIT_X}" y2="216" />
      ${noteGroups}
    </svg>`;
  rhythmNotes.forEach((rhythmNote, index) => {
    rhythmNote.element = miniGameStaff.querySelector(`[data-rhythm-index="${index}"]`);
  });
}

function updateRhythmProgress() {
  const resolved = rhythmNotes.filter((rhythmNote) => rhythmNote.status !== "pending").length;
  miniGameRound = resolved;
  miniGameRoundLabel.textContent = `NOTE ${Math.min(resolved + 1, RHYTHM_NOTE_COUNT)} OF ${RHYTHM_NOTE_COUNT}`;
  miniGameProgress.style.width = `${(resolved / RHYTHM_NOTE_COUNT) * 100}%`;
}

function startRhythmGame() {
  rhythmNotes = Array.from({ length: RHYTHM_NOTE_COUNT }, (_, index) => {
    const clef = index % 2 === 0 ? "treble" : "bass";
    return {
      note: chooseMiniNote(clef),
      clef,
      targetTime: RHYTHM_LEAD_MS + index * RHYTHM_BEAT_MS,
      status: "pending",
      element: null,
    };
  });
  miniGameClefLabel.textContent = "TREBLE + BASS";
  miniGameFeedback.className = "feedback";
  miniGameFeedbackText.textContent = "Press Enter as each note reaches the line.";
  miniGameTypeInput.value = "";
  miniGameTypeInput.disabled = false;
  miniGameTypeSubmit.disabled = false;
  miniGameNextButton.hidden = true;
  miniGameProgress.style.width = "0%";
  renderRhythmStaff();
  rhythmStartTime = performance.now();
  rhythmFrameId = window.requestAnimationFrame(updateRhythmGame);
  miniGameTypeInput.focus({ preventScroll: true });
}

function updateRhythmGame(now) {
  if (miniGameMode !== "typed-notes") return;

  const elapsed = now - rhythmStartTime;
  rhythmNotes.forEach((rhythmNote) => {
    const x = RHYTHM_HIT_X + (rhythmNote.targetTime - elapsed) * RHYTHM_PIXELS_PER_MS;
    rhythmNote.element.setAttribute("transform", `translate(${x.toFixed(2)} 0)`);
    if (rhythmNote.status === "pending" && elapsed > rhythmNote.targetTime + RHYTHM_HIT_WINDOW_MS) {
      rhythmNote.status = "missed";
      rhythmNote.element.classList.add("is-missed");
      miniGameStreak = 0;
      miniGameFeedback.className = "feedback is-incorrect";
      miniGameFeedbackText.textContent = `Missed ${rhythmNote.note.name}${rhythmNote.note.octave}. Watch for the next one.`;
    }
  });
  updateRhythmProgress();
  if (miniGameRound >= RHYTHM_NOTE_COUNT) {
    finishMiniGame();
    return;
  }
  rhythmFrameId = window.requestAnimationFrame(updateRhythmGame);
}

function handleTypedNoteAnswer(event) {
  event.preventDefault();
  if (miniGameMode !== "typed-notes" || !miniGameTypeInput.reportValidity()) return;

  submitRhythmNote(miniGameTypeInput.value.trim().toUpperCase(), true);
}

function submitRhythmNote(noteName, focusInput = false) {
  const elapsed = performance.now() - rhythmStartTime;
  const target = rhythmNotes
    .filter((rhythmNote) => rhythmNote.status === "pending")
    .map((rhythmNote) => ({ rhythmNote, offset: Math.abs(elapsed - rhythmNote.targetTime) }))
    .filter(({ offset }) => offset <= RHYTHM_HIT_WINDOW_MS)
    .sort((left, right) => left.offset - right.offset)[0];

  if (!target) {
    miniGameFeedback.className = "feedback";
    miniGameFeedbackText.textContent = "Wait for a note to reach the beat line.";
    miniGameTypeInput.value = "";
    if (focusInput) miniGameTypeInput.focus({ preventScroll: true });
    return;
  }

  const { rhythmNote, offset } = target;
  const correct = noteName === rhythmNote.note.name;
  rhythmNote.status = correct ? "hit" : "missed";
  rhythmNote.element.classList.add(correct ? "is-hit" : "is-missed");
  if (correct) {
    miniGameScore += 1;
    miniGameStreak += 1;
    const timing = offset <= 150 ? "Perfect" : "On beat";
    miniGameFeedback.className = "feedback is-correct";
    miniGameFeedbackText.textContent = `${timing}! ${rhythmNote.note.name}${rhythmNote.note.octave}.`;
  } else {
    miniGameStreak = 0;
    miniGameFeedback.className = "feedback is-incorrect";
    miniGameFeedbackText.textContent = `Not quite — it's ${rhythmNote.note.name}${rhythmNote.note.octave}.`;
  }
  miniGameTypeInput.value = "";
  miniGameScoreLabel.textContent = String(miniGameScore);
  updateRhythmProgress();
  if (focusInput) miniGameTypeInput.focus({ preventScroll: true });
}

function nextMiniGameQuestion() {
  if (miniGameMode === "staff-sequence") {
    nextSequenceQuestion();
  }
}

function finishMiniGame() {
  clearMiniGameTimers();
  const statKeys = {
    "note-dash": "noteDashBest",
    "staff-sequence": "staffSequenceBest",
    "typed-notes": "typedNoteBest",
  };
  const statKey = statKeys[miniGameMode];
  if (!statKey) throw new Error(`Unknown mini-game mode: ${miniGameMode}`);
  const previousBest = profile.miniGameStats[statKey];
  const newBest = miniGameScore > previousBest;
  profile.miniGameStats[statKey] = Math.max(previousBest, miniGameScore);
  saveProfile();

  miniGameCard.hidden = true;
  miniGameFinish.hidden = false;
  miniGameFinishTitle.textContent = newBest ? "New personal best!" : "Nice reading!";
  miniGameFinalScore.textContent = String(miniGameScore);
  miniGameScoreCaption.textContent = miniGameMode === "note-dash"
    ? "notes named"
    : miniGameMode === "staff-sequence"
      ? "phrases matched out of 5"
      : `notes hit on beat out of ${RHYTHM_NOTE_COUNT}`;
  miniGameFinishCopy.textContent = miniGameMode === "note-dash"
    ? "The notes kept coming. Have another go and see if you can beat your score."
    : miniGameMode === "staff-sequence"
      ? "You read the notes from left to right. Ready for another round?"
      : "You kept up with the scrolling notes. Ready to play the beat again?";
  miniGameFooter.textContent = miniGameMode === "note-dash"
    ? "30 seconds · Treble and bass clef"
    : miniGameMode === "staff-sequence"
      ? "5 phrases · Treble and bass clef"
      : `${RHYTHM_NOTE_COUNT} notes · Treble and bass clef`;
  renderDashboard();
  showScreen("mini");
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

function leaveMiniGame() {
  clearMiniGameTimers();
  miniGameMode = "";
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

const midiConnectButton = document.querySelector("#midi-connect");
const midiStatus = document.querySelector("#midi-status");
let midiInput;
let midiModule;
const midiOptions = {
  onStatus: (message) => { midiStatus.textContent = message; },
  onNote: ({ name, pitchClass }) => {
    if (!placementScreen.hidden) {
      const button = [...placementAnswerGrid.querySelectorAll("button[data-answer]")].find((item) => item.dataset.answer === name);
      submitPlacementAnswer(name, button, name);
    } else if (!gameScreen.hidden && (currentQuestion?.type === "note" || currentQuestion?.midiAccidental)) {
      const answer = currentQuestion.midiAccidental &&
        pitchClass === midiModule.pitchClassForNote(currentQuestion.note.name, currentQuestion.midiAccidental)
        ? currentQuestion.answer : name;
      const button = [...answerGrid.querySelectorAll("button[data-answer]")].find((item) => item.dataset.answer === answer);
      submitAnswer(answer, button, name);
    } else if (!miniGameScreen.hidden && !miniGameCard.hidden) {
      if (miniGameMode === "typed-notes") {
        submitRhythmNote(name);
      } else if (miniGameMode === "note-dash") {
        const button = [...miniGameNoteAnswers.querySelectorAll("button[data-answer]")].find((item) => item.dataset.answer === name);
        submitDashAnswer(name, button, name);
      }
    }
  },
};
midiConnectButton.addEventListener("click", async () => {
  midiConnectButton.disabled = true;
  try {
    if (!midiInput) {
      try {
        midiModule = await import("./midi-input.mjs");
      } catch (error) {
        midiStatus.textContent = `Could not load MIDI support: ${error.message || error}. Open the app on HTTPS or localhost and try again.`;
        return;
      }
      midiInput = midiModule.createMidiInput(midiOptions);
    }
    await midiInput.connect();
  } finally {
    midiConnectButton.disabled = false;
  }
});

initializeProfile();
