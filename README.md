# Notely

Open `index.html` directly in a browser, or serve this directory over HTTP. No build step is required.

## Code structure

- `scripts/shared.js` contains shared DOM bindings, domain data, and application state.
- The other files in `scripts/` group profile, navigation, music, lessons, mini-games, piano hand training, studio, album, and world behavior. Shared feature functions use named namespaces and aliases.
- `scripts/midi-ui.js` connects note-reading exercises to the Web MIDI input module, `scripts/midi-input.mjs`.
- `app.js` connects controls to feature functions and initializes the saved profile. The deferred scripts in `index.html` must load in their listed order.
- `styles.css` imports the shared and feature stylesheets in `css/` in cascade order.

Profiles use browser local storage when opened directly and cookies when served over HTTP.

Run the module integration checks with `node --test tests/modules.test.js`. These checks use a simulated DOM and do not replace browser testing.

## MIDI note input

On HTTPS or localhost, open Notely in a browser with Web MIDI support, connect a MIDI keyboard, then select **Connect MIDI** and allow access. Placement, note-reading and accidental lessons, Note Dash, and Note Highway accept MIDI notes in any octave. Enharmonic pitches such as C♯ and D♭ are equivalent; other questions use the on-screen controls. Hands in Time has its own MIDI device selector and checks exact pitches and note durations.

Run the MIDI checks with `node --test tests/midi-input.test.mjs`.
