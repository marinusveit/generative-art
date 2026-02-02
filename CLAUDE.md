# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Generative art project mit Naturbezug. Die Sketches zeigen Naturszenen (Wälder, Alpenlandschaften, Ozeanwellen). Stilistisch kann PCB/Wireframe-Ästhetik einfließen, muss aber nicht — entscheidend ist der Bezug zur Natur. Jeder Sketch ist eine eigenständige HTML-Datei mit p5.js via CDN — kein Build-Step, Bundler oder Transpilation.

## Running

Open any HTML file directly in a browser. For screenshot automation:

```bash
python3 -m http.server 3002
node screenshot.mjs
```

There are no tests or linters configured.

## Sketches

- `index.html` — Main sketch: Alpine PCB landscape with fractal trees (Da Vinci branch rule)
- `forest-circuit.html` — Mystical needle forest with god rays, fireflies, PCB styling
- `alpine-wireframe.html` — Night-time alpine scene with milky way and wireframe mountains
- `wave-traces.html` — Hokusai-inspired ocean waves with spray and foam

## Architecture

**Mostly single-file sketches**: Each HTML file is self-contained for layout and sketch logic, plus a shared `shared.js` utility used across sketches for common UI helpers, grain, gradients, stars, and hi-res export.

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
