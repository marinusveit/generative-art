# Generative Art – Naturmotive als Poster

Generative Bilder mit Naturbezug, gedacht für den Druck und die Wand. Jeder Sketch
ist eine eigenständige HTML-Datei mit p5.js via CDN, kein Build-Schritt.

## Öffnen

```bash
python3 -m http.server 3002
# dann http://127.0.0.1:3002/gallery.html
```

`gallery.html` zeigt alle Motive; ein Klick auf den Titel öffnet das Poster.
Direkt per Datei öffnen geht ebenfalls (`xdg-open mondsee.html`).

## Poster-Serie (September 2026)

| Datei | Motiv | Format |
|---|---|---|
| `stromlinie.html` | Stromleitung von 1882 auf Holzmasten über Voralpenhügel, Weiler Bergham, Bergwand | 3:4 |
| `wendelstein.html` | Wendelstein von Bergham aus, Sternwarte und Sendemast, Zahnradbahntrasse, Hof und Wiese | 3:4 |
| `knorrschacht.html` | Halbschnitt durch die Miesbacher Erde, gefaltete Schichten, Pechkohleflöze, goldener Faden | 3:4 |
| `hopfengarten.html` | Hopfengasse im Abendlicht mit kupfernen Drahtankern | 3:2 |
| `schilfufer.html` | Kahle Schilfhalme auf weiter Eisfläche, Winterdunst, ein Rest Rostrot | 3:2 |
| `sternenwirbel.html` | Sternspuren um den Polarstern über zwei Bergketten | 3:4 |
| `bluehwiese.html` | Frühlingswiese mit Blütenschwaden und einem blühenden Obstbaum | 3:4 |
| `bergspiegel.html` | Bergkessel in Petrol mit Spiegelung und goldener Sonne | 3:4 |
| `goldene-birken.html` | Helle Birken und goldenes Laub um eine neblige Lichtung | 3:4 |
| `duenengold.html` | Dünen in Ocker und Terrakotta mit feinen Windlinien | 3:4 |
| `mondsee.html` | Kahler Solitärbaum am Ufer, Mond, Mondstraße | 3:4 |
| `alpengluehen.html` | Gestaffelte Bergkämme im Morgenlicht auf hellem Papier | 3:4 |
| `nebelwald.html` | Fichten in Tiefenebenen, Nebel, fast monochrom | 3:4 |
| `hokusai-welle.html` | Neue Pfadzeichnung nach Hokusais Großer Welle, mit Schaumkrallen, drei Booten und Fuji | 3:2 |
| `kanagawa.html` | Hokusais Große Welle vor Kanagawa, nachgebaut mit Fuji, drei Booten und Kartusche | 3:2 |
| `grosse-welle.html` | Brechende Welle im Holzschnitt-Stil | 3:2 |
| `topo-alpen.html` | Höhenlinien in Gold und Kupfer auf Tiefgrün | 3:4 |

Bedienung in jedem Poster: Taste `R` würfelt einen neuen Seed, Taste `S` speichert
ein PNG mit 4800 px langer Seite (60×80 cm bei 200 dpi). Der Seed steht in der URL
(`?seed=12345`) und lässt sich in der Leiste eintippen. `?ui=0` blendet die Leiste aus.

Gemeinsames Fundament: `poster.js` (Format, Skalierung, Export, Rausch- und
Papierhelfer) und `poster.css`. Gestaltungsregeln stehen in `ART-DIRECTION.md`.

## Alte Sketches (Februar 2026)

`index.html`, `forest-circuit.html`, `alpine-wireframe.html`, `wave-traces.html`,
`enchanted-pond.html` bleiben zum Vergleich erhalten. Sie nutzen `shared.js`.

## Screenshots

```bash
./shot.sh mondsee 7 shots/mondsee-7.png            # Portrait
./shot.sh grosse-welle 7 shots/welle-7.png landscape
./_console.sh mondsee 7                            # JS-Fehler? Leer = gut
```

Beides braucht den laufenden Server auf Port 3002 und Google Chrome.
