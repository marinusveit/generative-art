# AGENTS.md generative-art

Generative Naturbilder mit p5.js, gedacht als Poster für die Wand. Jeder Sketch ist eine
eigenständige HTML-Datei mit p5.js via CDN (jsDelivr, 1.9.x), kein Build-Schritt, kein
Bundler. Der Projektstand steht in dieser Datei (Motive, Muster, Konventionen). `HANDOVER.md`
(gitignored, Index je Thema) hält nur laufende, unfertige Arbeit und ist kurzlebig.

## Starten und prüfen

```bash
python3 -m http.server 3002                                   # im Projektordner
./shot.sh <name> <seed> shots/<name>-<seed>.png [portrait|landscape]
./_console.sh <name> <seed>                                    # JS-Fehler; leer = gut
```

`gallery.html` zeigt alle Motive als lebende Kacheln. Es gibt keine Tests und keinen Linter.
Nachweis ist der angesehene Screenshot: `shot.sh` rendert über Chrome headless, das Bild
wird mit dem Read-Tool geöffnet und gegen `ART-DIRECTION.md` geprüft, mindestens drei Seeds
(7, 1, 42 sind die Hausseeds). `screenshot.mjs` (Playwright) gilt nur für die alten Sketches.

## Dateien

Poster-Serie (September 2026, Fundament `poster.js` + `poster.css`):

| Datei | Motiv | Format |
|---|---|---|
| `stromlinie.html` | Stromleitung von 1882 über Voralpenhügel, Bergham, Bergwand | 3:4 |
| `wendelstein.html` | Wendelstein von Bergham, Sternwarte und Sendemast, Hof | 3:4 |
| `knorrschacht.html` | Halbschnitt: gefaltete Schichten, Pechkohleflöze, goldener Faden | 3:4 |
| `hopfengarten.html` | Hopfengasse im Abendlicht, kupferne Drahtanker | 3:2 |
| `mondsee.html` | Kahler Solitärbaum am Ufer, Mond, Mondstraße | 3:4 |
| `alpengluehen.html` | Gestaffelte Bergkämme im Morgenlicht, helles Papier | 3:4 |
| `nebelwald.html` | Fichten in Tiefenebenen, Nebel, fast monochrom | 3:4 |
| `kanagawa.html` | Hokusais Große Welle vor Kanagawa: Fingerkamm, Fuji in der Höhlung, drei Boote, Kartusche | 3:2 |
| `hokusai-welle.html` | Pfadzeichnung nach Hokusais Großer Welle: Schaumkrallen, drei Boote, Fuji | 3:2 |
| `grosse-welle.html` | Brechende Welle im Holzschnitt-Stil | 3:2 |
| `topo-alpen.html` | Höhenlinien Gold auf Tiefgrün, PCB-Akzente | 3:4 |
| `bergspiegel.html` | Bergkessel in Petrol, Spiegelung, goldene Sonne | 3:4 |
| `goldene-birken.html` | Birken und goldenes Laub um eine neblige Lichtung | 3:4 |
| `duenengold.html` | Dünen in Ocker und Terrakotta, feine Windlinien | 3:4 |
| `schilfufer.html` | Schilfhalme auf Eisfläche im Winterdunst, Sepia und Rostrot | 3:2 |
| `sternenwirbel.html` | Sternspuren um den Polarstern über zwei Bergketten | 3:4 |
| `bluehwiese.html` | Frühlingswiese mit Blütenschwaden und Obstbaum (Da-Vinci-Regel) | 3:4 |

Weitere Dateien: `_template.html` (Vorlage für neue Motive), `gallery.html`,
`ART-DIRECTION.md` (Gestaltungsregeln, verbindlich), `README.md` (Nutzersicht),
`RESEARCH.md` (Notizen von Februar 2026).

Alte Sketches (Februar 2026, Fundament `shared.js`): `index.html`, `forest-circuit.html`,
`alpine-wireframe.html`, `wave-traces.html`, `enchanted-pond.html`, `tree-solo.html`
(Einzelbaum-Test) mit `TREE-ANALYSIS.md` (Analyse der Baumformen). Sie bleiben als
Vergleich erhalten und werden nicht weiterentwickelt. Dort gilt noch das alte Muster mit
Skalierungsfaktor `s` an jeder Zeichenoperation.

## Poster-Muster (`poster.js`)

- Der Sketch zeichnet in `generate(W, H)` in logischen Einheiten, lange Seite 1200.
  `Poster.init({ name, aspect, generate })` passt das Canvas ins Fenster und kapselt den
  Aufruf in `scale(s)`. Der Export rendert dasselbe mit 4800 px langer Seite.
- Deshalb: nie mit einem Skalierungsfaktor multiplizieren, nie `pixelDensity`, keine
  Pixelschleifen im Sketch (`Poster.grain` ist die einzige Ausnahme und liegt im Fundament).
  Elementzahlen hängen von logischen Maßen ab, nicht von Pixeln.
- Seed: `randomSeed` + `noiseSeed`, steht in der URL (`?seed=`), Eingabefeld in der Leiste.
  Taste R würfelt neu, Taste S speichert das PNG. `?ui=0` blendet die Leiste aus.
- Helfer: `Poster.fbm`, `rgba`, `gradient`, `colorAt`, `grain`, `paperFibers`, `vignette`,
  `glow`, `atmos`. Palette als `PAL`-Objekt oben im Sketch, 3 bis 5 Farben.
- Ebenen von hinten nach vorn: Himmel, Ferne, Mitte, Vordergrund, dann Korn und Papier.
- Rendering unter 4 s am Bildschirm; der Export muss ohne Code-Änderung durchlaufen.

## Neues Motiv anlegen

1. `_template.html` kopieren, `NAME` ersetzen, `PAL` und `generate` schreiben.
2. Regeln aus `ART-DIRECTION.md` anwenden: ein Blickfang, Drittelregel, Formen aus
   Rauschen statt `sin()`, keine UI und kein Seed-Text im Bild.
3. Karte in `gallery.html` und Zeile in der README-Tabelle ergänzen.
4. Drei Seeds rendern, ansehen, `_console.sh` leer. Erst dann committen.

## Konventionen

- Kommentare und UI-Texte auf Deutsch, Bezeichner auf Englisch.
- Dateinamen der Motive klein und mit Bindestrich, deutsch (`grosse-welle.html`).
- `*.png`, `shots/`, `node_modules/` und `HANDOVER*.md` sind gitignored. Einzige
  npm-Abhängigkeit ist Playwright; kein Lockfile-Wechsel.
- Screenshots nicht committen, Bilder entstehen reproduzierbar aus Seed und Datei.
- Nebelwald: Fichten aus einzelnen, unregelmäßig verzweigten Ästen aufbauen. Keine
  geschlossene Dreiecksfüllung und keine parallelen, beidseitig gleichen Astetagen;
  Kronenlücken und hängende Nadelzweige auch am großen Rahmenbaum prüfen
  (Motivfeedback vom 08.09.2026).
