const NOTE_NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const NATURAL_PITCHES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function pitchClassForNote(name, accidental = "natural") {
  const offset = { flat: -1, natural: 0, sharp: 1 }[accidental];
  if (!Object.hasOwn(NATURAL_PITCHES, name) || offset === undefined) {
    throw new Error(`Invalid note spelling: ${name} ${accidental}`);
  }
  return (NATURAL_PITCHES[name] + offset + 12) % 12;
}

export function createMidiInput({ onNote, onStatus, midiNavigator = navigator }) {
  let access = null;
  const inputs = new Set();

  function handleMessage(event) {
    const [status, note, velocity] = event.data;
    if ((status & 0xf0) !== 0x90 || !Number.isInteger(note) || note < 0 || note > 127 ||
        !Number.isInteger(velocity) || velocity < 1 || velocity > 127) return;
    const pitchClass = note % 12;
    onNote({ name: NOTE_NAMES[pitchClass], pitchClass });
  }

  function updateInputs() {
    const connected = new Set([...access.inputs.values()].filter((input) => input.state === "connected"));
    for (const input of inputs) {
      if (!connected.has(input)) {
        input.removeEventListener("midimessage", handleMessage);
        inputs.delete(input);
      }
    }
    for (const input of connected) {
      if (!inputs.has(input)) {
        input.addEventListener("midimessage", handleMessage);
        inputs.add(input);
      }
    }
    onStatus(connected.size
      ? `MIDI connected: ${connected.size} input${connected.size === 1 ? "" : "s"}.`
      : "MIDI enabled, but no inputs found. Connect a MIDI device.");
  }

  async function connect() {
    if (!midiNavigator.requestMIDIAccess) {
      onStatus("MIDI unavailable. Use a supported browser on HTTPS or localhost.");
      return;
    }
    if (access) {
      updateInputs();
      return;
    }
    onStatus("Requesting MIDI access…");
    try {
      access = await midiNavigator.requestMIDIAccess();
    } catch (error) {
      onStatus(`Could not access MIDI: ${error.message || error}. Check browser permissions and try again.`);
      return;
    }
    access.addEventListener("statechange", updateInputs);
    updateInputs();
  }

  return { connect };
}
