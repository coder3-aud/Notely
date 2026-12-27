# Notely

Open `index.html` directly in a browser, or serve this directory over HTTP. No build step is required.

## Code structure

- `scripts/shared.js` contains shared DOM bindings, domain data, and application state.
- The other files in `scripts/` group profile, navigation, music, lessons, mini-games, studio, album, and world behavior. Each exposes its functions to the other classic scripts through a named namespace and aliases.
- `app.js` connects controls to feature functions and initializes the saved profile. The deferred scripts in `index.html` must load in their listed order.
- `styles.css` imports the shared and feature stylesheets in `css/` in cascade order.

Profiles use browser local storage when opened directly and cookies when served over HTTP.

Run the module integration checks with `node --test tests/modules.test.js`. These checks use a simulated DOM and do not replace browser testing.
