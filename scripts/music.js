const NotelyMusic = (() => {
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


  return {
    noteAtPosition,
    chooseNote,
    shuffle,
    chooseAnswerOptions,
    createStageQuestion,
    naturalPitch,
    findPositionForLetter,
    noteAtPitch,
    createIntervalQuestion,
    makeChordNotes,
    createChordQuestion,
    keyPairLabel,
    makeKeyNote,
    createKeySignatureQuestion,
    createTopicQuestion,
    renderStaffMarkup,
    renderStaffInto,
    renderSequenceStaffInto,
  };
})();

const { noteAtPosition, chooseNote, shuffle, chooseAnswerOptions, createStageQuestion, naturalPitch, findPositionForLetter, noteAtPitch, createIntervalQuestion, makeChordNotes, createChordQuestion, keyPairLabel, makeKeyNote, createKeySignatureQuestion, createTopicQuestion, renderStaffMarkup, renderStaffInto, renderSequenceStaffInto } = NotelyMusic;
