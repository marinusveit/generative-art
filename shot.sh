#!/usr/bin/env bash
# Screenshot eines Poster-Sketches mit Chrome headless.
# Nutzung: ./shot.sh <name-ohne-html> [seed] [ausgabe.png] [portrait|landscape]
# Voraussetzung: python3 -m http.server 3002 läuft im Projektordner.
set -euo pipefail
NAME="$1"; SEED="${2:-}"; OUT="${3:-shots/$NAME${SEED:+-$SEED}.png}"; ORIENT="${4:-portrait}"
mkdir -p "$(dirname "$OUT")"
if [ "$ORIENT" = "landscape" ]; then SIZE=1300,900; else SIZE=1000,1300; fi
URL="http://127.0.0.1:3002/$NAME.html?ui=0${SEED:+&seed=$SEED}"
timeout 90 google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size="$SIZE" --virtual-time-budget=12000 \
  --screenshot="$OUT" "$URL" 2>&1 | grep -E 'bytes written|Uncaught|TypeError|ReferenceError' || true
echo "$OUT"
