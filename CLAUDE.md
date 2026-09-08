# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Generative art project mit Naturbezug. Die Sketches zeigen Naturszenen (Wälder, Alpenlandschaften, Ozeanwellen). Stilistisch kann PCB/Wireframe-Ästhetik einfließen, muss aber nicht — entscheidend ist der Bezug zur Natur. Jeder Sketch ist eine eigenständige HTML-Datei mit p5.js via CDN — kein Build-Step, Bundler oder Transpilation.

## Running

Open any HTML file directly in a browser, or serve the folder and open `gallery.html`:

```bash
python3 -m http.server 3002
./shot.sh <name> <seed> shots/<name>-<seed>.png [portrait|landscape]   # Screenshot via Chrome headless
./_console.sh <name> <seed>                                             # JS-Konsolenfehler (leer = gut)
```

There are no tests or linters configured. Visual verification = screenshot ansehen.

## Sketches

**Poster-Serie (2026-09, wandtauglich, Fundament `poster.js` + `poster.css`)**
- `mondsee.html` — Solitärbaum am Ufer, Mond, Spiegelung (3:4)
- `alpengluehen.html` — gestaffelte Bergkämme, helles Papier (3:4)
- `nebelwald.html` — Fichten im Nebel, monochrom (3:4)
- `grosse-welle.html` — Holzschnitt-Welle (3:2)
- `topo-alpen.html` — Höhenlinien Gold auf Tiefgrün, PCB-Akzente (3:4)
- `gallery.html` — Übersicht aller Motive
- Gestaltungsregeln: `ART-DIRECTION.md`

**Alte Sketches (2026-02, Fundament `shared.js`)**
- `index.html` — Alpine PCB landscape with fractal trees (Da Vinci branch rule)
- `forest-circuit.html` — Mystical needle forest with god rays, fireflies, PCB styling
- `alpine-wireframe.html` — Night-time alpine scene with milky way and wireframe mountains
- `wave-traces.html` — Hokusai-inspired ocean waves with spray and foam
- `enchanted-pond.html` — Twilight pond with willow, koi, fireflies

## Architecture

**Mostly single-file sketches**: Each HTML file is self-contained for layout and sketch logic. Old sketches share `shared.js`; the poster series shares `poster.js`.

**Poster pattern (`poster.js`)**: The sketch draws in a fixed logical coordinate system (long side 1200 units) inside `generate(W, H)`. `Poster.init` fits the canvas to the window and wraps the call in `scale(s)`; hi-res export re-renders at 4800 px long side the same way. Never multiply by a scale factor in poster sketches, never do per-pixel work. Seed lives in the URL (`?seed=`), `?ui=0` hides the control bar (used for screenshots).

**Key patterns used across all sketches**:

- **Seeded randomness**: Every sketch stores a seed (`randomSeed(seed)` + `noiseSeed(seed)`) displayed in the UI, making output reproducible.
- **Shared utilities**: `shared.js` provides `Shared.drawGrain`, `Shared.drawSkyGradient`, `Shared.drawStars`, `Shared.drawMoon`, `Shared.drawPCBAccents`, `Shared.regenerate`, and `Shared.saveHiRes`.
- **Layered back-to-front rendering**: `draw()` calls specialized functions in depth order (sky → distant mountains → near trees → overlays like grain/fog).
- **Scale factor `s`**: All drawing operations multiply by a scale factor derived from canvas size, enabling responsive rendering and hi-res export (typically 4x).
- **Centralized color palettes**: Colors defined as a `COLORS` object constant at the top of each sketch.
- **Perlin noise for organic forms**: `noise()` drives terrain profiles, cloud shapes, fog density, and wave contours.
- **Recursive fractal trees** (index.html): L-System-inspired branching with Da Vinci's rule (sum of child cross-sections ≈ parent cross-section) for natural proportions.

## Conventions

- Comments and UI text are in German.
- p5.js is loaded from jsDelivr CDN (versions 1.9.0–1.9.4), not installed locally.
- Only npm dependency is Playwright (for `screenshot.mjs`).
- PNG files are gitignored; export via in-sketch "Save PNG" buttons or the screenshot script.
