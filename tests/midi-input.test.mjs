import test from "node:test";
import assert from "node:assert/strict";
import { createMidiInput, pitchClassForNote } from "../scripts/midi-input.mjs";

class MidiInput extends EventTarget {
  state = "connected";

  send(data) {
    const event = new Event("midimessage");
    event.data = data;
    this.dispatchEvent(event);
  }
}

class MidiAccess extends EventTarget {
  inputs = new Map();
}

test("accepts natural and chromatic note-on messages on any channel and octave", async () => {
  const input = new MidiInput();
  const access = new MidiAccess();
  access.inputs.set("keyboard", input);
  const notes = [];
  const statuses = [];
  const midi = createMidiInput({
    midiNavigator: { requestMIDIAccess: async () => access },
    onNote: (note) => notes.push(note),
    onStatus: (status) => statuses.push(status),
  });

  await midi.connect();
  input.send([0x90, 60, 100]);
  input.send([0x9f, 74, 1]);
  for (const note of [61, 63, 66, 68, 70]) input.send([0x90, note, 100]);
  input.send([0x80, 60, 100]);
  input.send([0x90, 60, 0]);
  input.send([0x90, 60]);
  assert.deepEqual(notes, [
    { name: "C", pitchClass: 0 },
    { name: "D", pitchClass: 2 },
    { name: "C♯", pitchClass: 1 },
    { name: "D♯", pitchClass: 3 },
    { name: "F♯", pitchClass: 6 },
    { name: "G♯", pitchClass: 8 },
    { name: "A♯", pitchClass: 10 },
  ]);
  assert.match(statuses.at(-1), /1 input/);
});

test("tracks connected devices without duplicate listeners", async () => {
  const access = new MidiAccess();
  const first = new MidiInput();
  const second = new MidiInput();
  const notes = [];
  const statuses = [];
  let requests = 0;
  const midi = createMidiInput({
    midiNavigator: { requestMIDIAccess: async () => { requests += 1; return access; } },
    onNote: (note) => notes.push(note),
    onStatus: (status) => statuses.push(status),
  });

  await midi.connect();
  assert.match(statuses.at(-1), /no inputs/);
  access.inputs.set("first", first);
  access.inputs.set("second", second);
  access.dispatchEvent(new Event("statechange"));
  await midi.connect();
  first.send([0x90, 60, 64]);
  second.send([0x90, 64, 64]);
  first.state = "disconnected";
  access.dispatchEvent(new Event("statechange"));
  first.send([0x90, 60, 64]);
  second.send([0x90, 65, 64]);
  assert.deepEqual(notes.map(({ name }) => name), ["C", "E", "F"]);
  assert.equal(requests, 1);
  assert.match(statuses.at(-1), /1 input/);
});

test("maps sharp and flat spellings, including enharmonic notes across octaves", () => {
  assert.equal(pitchClassForNote("C", "sharp"), pitchClassForNote("D", "flat"));
  assert.equal(pitchClassForNote("B", "sharp"), pitchClassForNote("C"));
  assert.equal(pitchClassForNote("C", "flat"), pitchClassForNote("B"));
  assert.equal(pitchClassForNote("E", "sharp"), pitchClassForNote("F"));
  assert.equal(pitchClassForNote("F", "flat"), pitchClassForNote("E"));
  assert.throws(() => pitchClassForNote("H"), /Invalid note spelling/);
});

test("reports unsupported browsers and permission failures and permits retry", async () => {
  const statuses = [];
  const unsupported = createMidiInput({ midiNavigator: {}, onNote() {}, onStatus: (status) => statuses.push(status) });
  await unsupported.connect();
  assert.match(statuses.at(-1), /unavailable/);

  let attempts = 0;
  const midi = createMidiInput({
    midiNavigator: { requestMIDIAccess: async () => {
      attempts += 1;
      if (attempts === 1) throw new Error("Permission denied");
      return new MidiAccess();
    } },
    onNote() {},
    onStatus: (status) => statuses.push(status),
  });
  await midi.connect();
  assert.match(statuses.at(-1), /Permission denied/);
  await midi.connect();
  assert.match(statuses.at(-1), /no inputs/);
});
