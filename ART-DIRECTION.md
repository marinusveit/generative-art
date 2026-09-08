# Art-Direction: Poster-Serie (Stand 08.09.2026)

Ziel: Generative Bilder, die gerahmt an der Wand funktionieren. Acht Motive; die ersten fünf
sind je ein Gegenstück zu einem alten Sketch (Vorher/Nachher), drei kamen am 08.09.2026 dazu.

## Was aus der Historie zählt
- Motive: Alpen mit Bergsee, Nadelwald im Nebel, Hokusai-Welle, Dämmerung am
  Wasser, Mond und Sterne. Bäume sind das meistiterierte Element (Da-Vinci-Regel,
  Trapez-Stämme, keine Überlappung).
- Feedback bisher immer Richtung „natürlicher, weniger geometrisch“.
- PCB/Wireframe ist optional; darf als Akzent bleiben (topo-alpen).

## Warum die alten Bilder nicht wandtauglich waren
1. Fast alle zu dunkel und kontrastarm, auf Druck wird das Matsch.
2. Viele kleine Details, kein Blickfang, keine Komposition.
3. UI und schwarze Balken im Bild; 4:3-Format ohne Rahmenbezug.
4. Streuung statt Setzung: Elemente zufällig verteilt statt platziert.

## Regeln für die neuen Poster
- Format fest: Portrait 3:4 (Rahmen 30×40, 60×80) oder Landscape 3:2.
- Ein Blickfang, klare Silhouetten, viel ruhige Fläche. Lieber weglassen.
- Palette 3 bis 5 Farben je Bild, als `PAL`-Objekt oben im Sketch.
- Tiefenstaffelung durch Atmosphäre: hinten hell/entsättigt, vorne dunkel/satt
  (oder umgekehrt bei Nachtmotiven). `Poster.atmos()` hilft.
- Papierhaftigkeit: `Poster.grain()` immer, `Poster.paperFibers()` bei hellen
  Hintergründen, `Poster.vignette()` sparsam.
- Formen aus Rauschen (`noise`, `Poster.fbm`), nicht aus `sin()`.
- Alles in logischen Einheiten (lange Seite 1200); keine Pixel-Operationen,
  keine `pixelDensity`-Tricks, kein `* s`. Der Export skaliert über `scale()`.
- Elemente werden gesetzt, nicht gestreut: Drittelregel, Horizont bewusst wählen,
  Blickfang-Position beim Neuwürfeln nur in einem Fenster variieren.
- Rendering unter 4 s am Bildschirm. Schleifen so schreiben, dass 4800 px
  Export ohne Änderung durchläuft (Anzahl der Elemente hängt nicht von Pixeln ab).
- Keine UI-Elemente im Bild, kein Seed-Text im Bild.
- Kommentare auf Deutsch, Bezeichner auf Englisch.

## Prüfweg
1. `python3 -m http.server 3002` läuft im Projektordner.
2. `./shot.sh <name> <seed> shots/<name>-<seed>.png [portrait|landscape]`
3. `./_console.sh <name> <seed>` muss leer bleiben.
4. Screenshot ansehen (Read-Tool) und gegen die Regeln oben prüfen, mindestens
   drei Seeds. Iterieren, bis das Bild ohne Erklärung besteht.
