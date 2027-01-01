This is a Blood workspace: `dice/` holds all game rules (no UI; change state only through `Game.apply`), `screen/` is the shared view (tokens in `DESIGN.md`), `gui/` is the native window (`blood run gui.main`).
Run `blood guide` for syntax/laws, `blood guide std` for typed stdlib signatures, and `blood guide list` for all topics.
Run `blood check` and `blood test` after edits (both auto-sync disk).
`web/` is the browser build: `web/build.sh` writes `docs/surface.wasm` (GitHub Pages serves `docs/`; needs `wasm-ld`). Rebuild and commit it after changing `dice/`, `screen/` or `web/`. The JS in `docs/` is copied from Blood v0.0.30 `pkg/ui/web/js`; local changes are marked `Dice Twice` in `docs/render.js` and `docs/window.js`; `docs/bridge.js` (save and sound) is ours.
