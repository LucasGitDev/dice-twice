#!/bin/sh
# Compila o jogo para docs/surface.wasm, publicado pelo GitHub Pages.
set -eu
cd "$(dirname "$0")/.."
if [ -z "${BLOOD_WASM_LD:-}" ]; then
    BLOOD_WASM_LD=$(command -v wasm-ld || find "$HOME/.rustup/toolchains" -name wasm-ld 2>/dev/null | head -n 1)
fi
export BLOOD_WASM_LD
blood build web --emit cdylib --target wasm32-unknown-unknown -o docs/surface.wasm
