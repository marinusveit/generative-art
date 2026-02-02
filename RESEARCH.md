# Research Notes – Learnings from Other Repos

## Quellen
1. **Alpha-Blitz/Procedural-Tree-Generator** – Minimal, rekursive Bäume mit randomisiertem Branching
2. **NathanBHart/fractal-trees-generative-art** – Semi-realistische Bäume mit Wind, Blätter als Quads, OOP-Ansatz
3. **hey24sheep/LSystem_Fractal_Trees_P5** – L-System-basierte Pflanzen mit Variance-Parameter
4. **justinpoliachik** – Minimales Branching mit weight-Taper und randomBetween()
5. **alexcodesart** – Stilisierte Wellen mit noise(), noiseSeed(), und Importance-System

---

## Key Learnings: Bäume

### 1. OOP Tree-Klasse (NathanBHart)
- **Tree als Klasse** mit verschachtelten Branch/Leaf-Objekten
- Ermöglicht saubere Trennung und Wind-Animation pro Knoten
- **Midpoint branching**: Branches können nicht nur am Ende, sondern auch in der Mitte abzweigen (`relativePos: "mid"`)
- Macht Bäume natürlicher als reines End-Branching!

### 2. Leaves als Quads statt Circles (NathanBHart)
```javascript
// Leaf = 4-point quad, nicht ein Kreis
quad(x1, y1, x2, y2, x3, y3, x4, y4)
```
- Blätter als kleine Vierecke/Dreiecke sehen natürlicher aus
- Winkelabhängig orientiert → folgen der Astrichtung
- **TODO**: Unsere Blätter von `circle()` auf `quad()` oder `triangle()` umstellen

### 3. Branch Width: `size / 1.2 - random(1.5, 1.7)` (NathanBHart)
- Kombination aus Division UND Subtraktion für realistischeres Taper
- Unsere Da Vinci-Regel ist gut, aber zu gleichmäßig
- **Besser**: Division + random offset für Variation

### 4. Color Progression (NathanBHart)
```javascript
color: [color[0] + random(0, 10), color[1] + random(0, 10), color[2] + random(0, 5)]
```
- Rinde wird nach oben hin heller – subtile Progression
- Einfach aber effektiv!

### 5. L-System Variance (hey24sheep)
- Variance-Parameter als globaler Jitter auf Branchlänge
- Mehr Variance = chaotischer, weniger = geometrischer
- Formel: `branchLength / variance` oder `branchLength * variance` (random)
- **Idee**: Globalen "character"-Parameter pro Baum einführen

### 6. Recursive Angle Jitter (Alpha-Blitz)
```javascript
branch(l*2/3*random(0.65,1.48), o+delta*random(-1,1), ...)
```
- `random(0.65, 1.48)` für Länge: asymmetrischer Range → realistischer
- `delta*random(-1,1)` für Winkel: voller Richtungswechsel möglich
- **Unser Problem**: Zu symmetrische Ranges → zu ordentliche Bäume

---

## Key Learnings: Wellen/Ozean

### 1. Noise-basierte Wellen statt sin() (alexcodesart)
```javascript
let x = noiseLevel * noise(noiseScale * j);
```
- Reiner `sin()` → geometrisch, vorhersagbar
- `noise()` → organisch, natürlich
- **Pro Welle anderen noiseSeed()** → jede Welle ist einzigartig!
- **UNSER PROBLEM**: wave-traces.html nutzt `sin()` + wenig noise

### 2. Importance/Weight pro Farblayer
- Nicht alle Wellenschichten gleich breit
- Tieferes Wasser bekommt mehr Platz, Schaum weniger
- Ergibt natürlichere Gewichtung

### 3. Diagonal-Effekt für Perspektive
```javascript
let x = (noiseLevel * noise(noiseInput)) - (j * 0.5);
```
- Einfacher Offset macht Wellen diagonal
- Simuliert Perspektive ohne 3D

---

## Konkrete TODOs pro Sketch

### forest-circuit.html (Bäume)
- [ ] Midpoint-Branching einführen (Äste auch in Mitte des Elternasts)
- [ ] Blätter als Quads/Dreiecke statt Kreise (für Deciduous + Birch)
- [ ] Asymmetrische random-Ranges für Länge (`random(0.55, 1.35)` statt `random(0.55, 0.8)`)
- [ ] Rinden-Farbprogression: heller nach oben
- [ ] Mehr Winkel-Jitter bei höheren Tiefen

### alpine-wireframe.html (Berge + Nadelbäume)
- [ ] Bessere Schneekappen: noise-basiert, nicht nur Höhengrenze
- [ ] Berg-Silhouetten: Mehr Layer-Variation, dramatischere Peaks
- [ ] Nebel: noise-gesteuerte Density statt gleichmäßig
- [ ] Nadelbäume: gleiche Verbesserungen wie forest

### wave-traces.html (Ozean)
- [ ] **Hauptproblem**: sin()-basierte Wellen → ersetzen durch noise()-basierte
- [ ] Pro Welle eigenen noiseSeed() für Einzigartigkeit
- [ ] Hokusai-Welle: aktuell zu geometrisch, mehr organische Kurven
- [ ] Wellenform als gefüllte Shapes mit Farbverlauf (nicht nur Linien)
- [ ] Schaum-Partikel: an Wellenkämme binden, nicht zufällig verteilen
- [ ] Unterwasser-Kaustik: größere, weichere Noise-Muster
