#!/usr/bin/env bash
# JS-Konsolenfehler eines Sketches ausgeben (leer = keine Fehler).
# Nutzung: ./_console.sh <name-ohne-html> [seed]
NAME="$1"; SEED="${2:-1}"
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --enable-logging=stderr --v=0 \
  --virtual-time-budget=8000 --dump-dom "http://127.0.0.1:3002/$NAME.html?ui=0&seed=$SEED" 2>&1 >/dev/null \
  | grep -E 'CONSOLE' | grep -viE 'p5.js says|favicon|gcm|registration' || true
