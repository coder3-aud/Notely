(() => {
  const presets = [
    {
      name: "Steady steps · 4/4", meter: "4/4", quarters: 4, divisions: 4, beat: 1,
      left: [{ pitch: 48, at: 0, length: 2 }, { pitch: 55, at: 2, length: 2 }],
      right: [{ pitch: 60, at: 0, length: 1 }, { pitch: 64, at: 1, length: 1 }, { pitch: 67, at: 2, length: 1 }, { pitch: 64, at: 3, length: 1 }],
    },
    {
      name: "Gentle waltz · 3/4", meter: "3/4", quarters: 3, divisions: 3, beat: 1,
      left: [{ pitch: 48, at: 0, length: 3 }],
      right: [{ pitch: 60, at: 0, length: 1 }, { pitch: 64, at: 1, length: 1 }, { pitch: 67, at: 2, length: 1 }],
    },
    {
      name: "Rolling waves · 6/8", meter: "6/8", quarters: 3, divisions: 6, beat: 1.5,
      left: [{ pitch: 48, at: 0, length: 1.5 }, { pitch: 55, at: 1.5, length: 1.5 }],
      right: [{ pitch: 60, at: 0, length: 0.5 }, { pitch: 62, at: 0.5, length: 0.5 }, { pitch: 64, at: 1, length: 0.5 }, { pitch: 67, at: 1.5, length: 0.5 }, { pitch: 64, at: 2, length: 0.5 }, { pitch: 62, at: 2.5, length: 0.5 }],
    },
  ];
  const el = (id) => document.querySelector(`#hand-trainer-${id}`);
  const controls = {
    preset: el("preset"), hands: el("hands"), tempo: el("tempo"), click: el("click"),
    device: el("device"), connect: el("connect"), demo: el("demo"), start: el("start"), stop: el("stop"),
    midiStatus: el("midi-status"), feedback: el("feedback"), extra: el("extra"),
  };
  const tolerance = 150;
  const hands = ["left", "right"];
  const pitchNames = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  const durations = { 0.5: "eighth note", 1: "quarter note", 1.5: "dotted quarter note", 2: "half note", 3: "dotted half note" };
  let midiAccess = null;
  let input = null;
  let audio = null;
  let activeNodes = new Set();
  let run = null;
  let generation = 0;
  let scores = null;

  function noteName(pitch) {
    return `${pitchNames[pitch % 12]}${Math.floor(pitch / 12) - 1}`;
  }

  function currentPreset() {
    return presets[Number(controls.preset.value)];
  }

  function selected(hand) {
    return controls.hands.value === "both" || controls.hands.value === hand;
  }

  function point(angle, radius) {
    return [100 + Math.sin(angle) * radius, 100 - Math.cos(angle) * radius];
  }

  function renderCircles() {
    const preset = currentPreset();
    hands.forEach((hand) => {
      const circumference = 2 * Math.PI * 64;
      const ticks = Array.from({ length: preset.divisions }, (_, index) => {
        const angle = 2 * Math.PI * index / preset.divisions;
        const [x1, y1] = point(angle, 70);
        const [x2, y2] = point(angle, 76);
        return `<line class="hand-trainer-circle-tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      }).join("");
      const notes = preset[hand].map((note) => {
        const angle = 2 * Math.PI * note.at / preset.quarters;
        const [x, y] = point(angle, 88);
        const arc = circumference * note.length / preset.quarters;
        const offset = -circumference * note.at / preset.quarters;
        return `<circle class="hand-trainer-circle-duration" cx="100" cy="100" r="64" transform="rotate(-90 100 100)" stroke-dasharray="${arc} ${circumference - arc}" stroke-dashoffset="${offset}"/>
          <text class="hand-trainer-circle-note" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${noteName(note.pitch)}</text>`;
      }).join("");
      el(`${hand}-circle`).innerHTML = `<svg viewBox="-12 -12 224 224" focusable="false">
        <circle class="hand-trainer-circle-track" cx="100" cy="100" r="64"/>${ticks}${notes}
        <line class="hand-trainer-playhead" x1="100" y1="100" x2="100" y2="43"/>
        <text class="hand-trainer-center" x="100" y="106" text-anchor="middle">${preset.meter}</text></svg>`;
      const divisionName = preset.meter === "6/8" ? "eighth" : "beat";
      el(`${hand}-description`).textContent = preset[hand].map((note) => {
        const division = note.at / preset.quarters * preset.divisions + 1;
        return `${noteName(note.pitch)} at ${divisionName} ${division}, hold a ${durations[note.length]}`;
      }).join("; ") + ".";
    });
    renderScores();
  }

  function renderScores() {
    hands.forEach((hand) => {
      el(`${hand}-score`).textContent = scores && selected(hand)
        ? `${hand === "left" ? "Left" : "Right"}: ${scores[hand].correct}/${scores[hand].total} correct · ${scores[hand].missed} missed`
        : selected(hand) ? "Selected for practice" : "Not scored";
    });
    controls.extra.textContent = scores ? `Extra notes: ${scores.extra}` : "";
  }

  function updateButtons() {
    const running = Boolean(run);
    [controls.preset, controls.hands, controls.tempo, controls.click, controls.device, controls.connect].forEach((control) => {
      control.disabled = running;
    });
    controls.device.disabled = running || !input;
    controls.demo.disabled = running;
    controls.start.disabled = running || !input;
    controls.stop.disabled = !running;
  }

  function refreshInputs() {
    const available = midiAccess ? [...midiAccess.inputs.values()].filter((device) => device.state === "connected") : [];
    const previousId = input?.id || controls.device.value;
    if (input) input.onmidimessage = null;
    input = available.find((device) => device.id === previousId) || available[0] || null;
    controls.device.replaceChildren();
    if (!available.length) {
      controls.device.add(new Option("No device selected", ""));
    } else {
      available.forEach((device) => controls.device.add(new Option(device.name || "MIDI input", device.id)));
      controls.device.value = input.id;
      input.onmidimessage = onMidiMessage;
    }
    controls.midiStatus.textContent = input
      ? `Connected: ${input.name || "MIDI input"}.`
      : "No MIDI input connected. Connect a keyboard and try again; listening is still available.";
    updateButtons();
  }

  async function connectMidi() {
    if (!navigator.requestMIDIAccess) {
      controls.midiStatus.textContent = "Web MIDI is unavailable. Use a supported browser on HTTPS or localhost to connect a MIDI keyboard.";
      return;
    }
    controls.connect.disabled = true;
    try {
      midiAccess = await navigator.requestMIDIAccess();
      midiAccess.onstatechange = () => {
        const disconnected = input && input.state !== "connected";
        if (disconnected && run?.mode === "practice") stopTrainer("MIDI disconnected. Practice stopped; reconnect to continue.");
        refreshInputs();
      };
      refreshInputs();
    } catch (error) {
      controls.midiStatus.textContent = `Could not access MIDI: ${error.message || error.name}. Check browser permissions and try again.`;
      updateButtons();
    }
  }

  function makeBars(until) {
    while (run.start + run.nextBar * run.barMs <= until) {
      const barStart = run.start + run.nextBar * run.barMs;
      hands.forEach((hand) => {
        run.preset[hand].forEach((note) => {
          run.events.push({
            hand, pitch: note.pitch, on: barStart + note.at * run.quarterMs,
            off: barStart + (note.at + note.length) * run.quarterMs,
            scored: run.mode === "practice" && selected(hand),
            status: "pending", sounded: false,
          });
        });
      });
      run.nextBar += 1;
    }
  }

  function resolveEvent(event, correct) {
    if (event.status === "resolved") return;
    event.status = "resolved";
    const score = scores[event.hand];
    score.total += 1;
    if (correct) score.correct += 1;
    else score.missed += 1;
    controls.feedback.textContent = `${event.hand === "left" ? "Left" : "Right"} hand: ${noteName(event.pitch)} ${correct ? "in time!" : "missed or held for the wrong duration."}`;
    renderScores();
  }

  function onMidiMessage(message) {
    if (!run || run.mode !== "practice") return;
    const [status, pitch, velocity] = message.data;
    const type = status & 0xf0;
    if (type !== 0x90 && type !== 0x80) return;
    const now = message.timeStamp;
    makeBars(now + tolerance);
    if (type === 0x90 && velocity > 0) {
      const previous = run.pressed.get(pitch);
      if (previous && previous.status !== "resolved") resolveEvent(previous, false);
      const target = run.events.filter((event) => event.scored && event.status === "pending" && event.pitch === pitch && Math.abs(event.on - now) <= tolerance)
        .sort((a, b) => Math.abs(a.on - now) - Math.abs(b.on - now) || a.on - b.on)[0];
      if (target) {
        target.status = "pressed";
        run.pressed.set(pitch, target);
        controls.feedback.textContent = `${target.hand === "left" ? "Left" : "Right"} hand: ${noteName(pitch)} pressed; hold to the end of the note.`;
      } else {
        run.pressed.delete(pitch);
        scores.extra += 1;
        controls.feedback.textContent = `Extra note: ${noteName(pitch)}.`;
        renderScores();
      }
    } else {
      const target = run.pressed.get(pitch);
      if (target) {
        if (target.status !== "resolved") resolveEvent(target, Math.abs(target.off - now) <= tolerance);
        run.pressed.delete(pitch);
      }
    }
  }

  function playTone(frequency, start, duration, volume) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const time = Math.max(audio.currentTime, audio.currentTime + (start - performance.now()) / 1000);
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.01);
    gain.gain.setValueAtTime(volume, time + Math.max(0.01, duration - 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    activeNodes.add(oscillator);
    oscillator.onended = () => {
      activeNodes.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start(time);
    oscillator.stop(time + duration);
  }

  function tick() {
    if (!run) return;
    const now = performance.now();
    makeBars(now + Math.max(200, tolerance));
    run.events.forEach((event) => {
      if (run.mode === "demo" && !event.sounded && event.on <= now + 150) {
        event.sounded = true;
        if (event.on >= now - 50) playTone(440 * 2 ** ((event.pitch - 69) / 12), event.on, (event.off - event.on) / 1000, 0.08);
      }
      if (event.scored && event.status === "pending" && now > event.on + tolerance) resolveEvent(event, false);
      if (event.scored && event.status === "pressed" && now > event.off + tolerance) resolveEvent(event, false);
    });
    if (controls.click.checked && audio) {
      const beatMs = run.preset.beat * run.quarterMs;
      while (run.start + run.nextBeat * beatMs <= now + 150) {
        const at = run.start + run.nextBeat * beatMs;
        if (at >= now - 50) {
          const beatsPerBar = run.preset.quarters / run.preset.beat;
          playTone(run.nextBeat % beatsPerBar === 0 ? 1100 : 800, at, 0.06, 0.04);
        }
        run.nextBeat += 1;
      }
    }
    run.events = run.events.filter((event) => event.off + tolerance >= now || (event.scored && event.status !== "resolved"));
    const progress = now < run.start ? 0 : ((now - run.start) % run.barMs) / run.barMs;
    const reduced = profile?.preferences.reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const position = reduced ? Math.floor(progress * run.preset.divisions) / run.preset.divisions : progress;
    const [x, y] = point(2 * Math.PI * position, 57);
    hands.forEach((hand) => {
      const playhead = el(`${hand}-circle`).querySelector(".hand-trainer-playhead");
      playhead.setAttribute("x2", x);
      playhead.setAttribute("y2", y);
    });
  }

  async function startTrainer(mode) {
    const tempo = Number(controls.tempo.value);
    if (!Number.isInteger(tempo) || tempo < 40 || tempo > 180) {
      controls.feedback.textContent = "Choose a whole-number tempo between 40 and 180 quarter notes per minute.";
      return;
    }
    if (mode === "practice" && !input) {
      controls.feedback.textContent = "Connect a MIDI input before starting scored practice.";
      return;
    }
    const needsAudio = mode === "demo" || controls.click.checked;
    if (needsAudio && profile?.preferences.sound === false) {
      controls.feedback.textContent = "Sound is off in account settings. Turn it on to use the demo or metronome.";
      return;
    }
    const ticket = ++generation;
    if (needsAudio) {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) throw new Error("Web Audio is not supported in this browser");
        if (!audio || audio.state === "closed") audio = new AudioContextClass();
        await audio.resume();
      } catch (error) {
        if (ticket === generation) controls.feedback.textContent = `Unable to start audio: ${error.message || error.name}.`;
        return;
      }
    }
    if (ticket !== generation || handTrainerScreen.hidden || document.hidden || run) return;
    if (mode === "practice" && !input) {
      controls.feedback.textContent = "The MIDI input disconnected before practice started.";
      return;
    }
    const preset = currentPreset();
    const quarterMs = 60000 / tempo;
    scores = mode === "practice" ? { left: { correct: 0, missed: 0, total: 0 }, right: { correct: 0, missed: 0, total: 0 }, extra: 0 } : null;
    run = { mode, preset, quarterMs, barMs: preset.quarters * quarterMs, start: performance.now() + 1200, nextBar: 0, nextBeat: 0, events: [], pressed: new Map(), timer: null };
    renderScores();
    controls.feedback.textContent = mode === "demo" ? "Listen: the demonstration is looping." : "Get ready: play when the hand reaches each note.";
    updateButtons();
    tick();
    run.timer = window.setInterval(tick, 25);
  }

  function closeAudio() {
    const context = audio;
    audio = null;
    if (context && context.state !== "closed") {
      context.close().catch((error) => console.error("Could not close trainer audio:", error));
    }
  }

  function stopTrainer(message) {
    generation += 1;
    if (!run) {
      closeAudio();
      return;
    }
    const now = performance.now();
    window.clearInterval(run.timer);
    if (run.mode === "practice") {
      run.events.forEach((event) => {
        if (event.scored && event.status !== "resolved" && (event.on <= now || event.status === "pressed")) resolveEvent(event, false);
      });
    }
    activeNodes.forEach((node) => node.stop());
    activeNodes = new Set();
    closeAudio();
    run = null;
    controls.feedback.textContent = message || (scores ? "Practice stopped. Your session results are shown above." : "Demo stopped.");
    updateButtons();
  }

  presets.forEach((preset, index) => controls.preset.add(new Option(preset.name, String(index))));
  controls.preset.addEventListener("change", () => { scores = null; renderCircles(); });
  controls.hands.addEventListener("change", () => { scores = null; renderScores(); });
  controls.connect.addEventListener("click", connectMidi);
  controls.device.addEventListener("change", () => {
    if (input) input.onmidimessage = null;
    input = midiAccess.inputs.get(controls.device.value) || null;
    if (input) input.onmidimessage = onMidiMessage;
    controls.midiStatus.textContent = input ? `Connected: ${input.name || "MIDI input"}.` : "No MIDI input selected.";
    updateButtons();
  });
  controls.demo.addEventListener("click", () => startTrainer("demo"));
  controls.start.addEventListener("click", () => startTrainer("practice"));
  controls.stop.addEventListener("click", () => stopTrainer());
  el("back").addEventListener("click", () => { stopTrainer(); renderDashboard(); });
  document.querySelector("#open-hand-trainer").addEventListener("click", () => {
    showScreen("hand-trainer");
    renderCircles();
    updateButtons();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopTrainer("Practice stopped because the page was hidden.");
  });
  window.stopHandTrainer = stopTrainer;
  renderCircles();
  updateButtons();
})();
