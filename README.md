# Generative Art – Natur × PCB/Wireframe

Generative Kunst-Prototypen die Naturmotive im Circuit-Board / Wireframe-Stil darstellen.

## Sketches öffnen

Einfach die HTML-Dateien im Browser öffnen:

```bash
# macOS
open forest-circuit.html
open alpine-wireframe.html
open wave-traces.html

# Linux
xdg-open forest-circuit.html

# Oder direkt im Browser: File → Open
```

Jeder Reload generiert eine neue Variation. Der Seed wird links oben angezeigt.

## Sketches

### 🌲 `forest-circuit.html`
Wald-Szene mit Bäumen aus Leiterbahnen. L-System-artige Verzweigungen mit 45°-Winkeln, Vias an Knotenpunkten, Grashalme als feine PCB-Traces. Dunkelgrüne Farbpalette mit Kupfer-Akzenten und Glühwürmchen.

### ⛰️ `alpine-wireframe.html`
Bayerische Alpen als Topographie-Wireframe. Geschichtete Konturlinien bilden Bergsilhouetten, verbunden durch Circuit-Traces. Nachthimmel mit Sternen, See-Reflexion im Vordergrund. Blau-Palette mit Gold-Vias.

### 🌊 `wave-traces.html`
Hokusai-inspirierte Wellenszene aus Flow-Field-Traces. Parallele PCB-Leiterbahnen folgen der Wellenbewegung, spiralförmige Gischt am Wellenkamm. Tiefes Ozeanblau mit Mond-Reflexion.

## Technologie
- **p5.js** via CDN (keine Installation nötig)
- Perlin Noise, Flow Fields, L-Systems
- PCB-Stil: 45°/90°-Winkel, Vias, parallele Traces

## Export
Jeder Sketch hat einen "Save PNG" Button (oben rechts) zum Exportieren in Druckqualität (1200×800).
