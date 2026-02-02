# Generative Art – Verbesserungsplan v6

## Analyse: Was funktioniert gut
- Two-Pass Rendering (Äste → Blätter) ✅
- Grundlegende Komposition (Berge, See, Wald, Ozean)
- Atmosphäre (Nebel, Lichtstrahlen, Glühwürmchen)
- Seed-basierte Variation

## Analyse: Was noch besser werden kann

### Bäume (alle Sketches)
1. **Blattdichte zu gering** – Referenzbild hat VIEL mehr Blätter, fast opake Krone
2. **Grüntöne zu einheitlich** – Jeder Baum sollte eigene Grün-Variation haben (warm/kalt/hell/dunkel)
3. **Stämme zu dünn** – Besonders Vordergrundbäume brauchen dickere, texturiertere Stämme
4. **Astwinkel zu gleichmäßig** – Mehr Variation, manche Äste fast horizontal, andere steil
5. **Fehlende Tiefe in der Krone** – Dunklere Blätter innen, hellere außen (Licht-Seite)

### Alpine-Sketch
6. **Berge könnten markanter sein** – Schärfere Gipfel, mehr Textur
7. **See-Spiegelung zu schwach** – Bäume am Ufer sollten sich spiegeln
8. **Hütte zu klein/kaum sichtbar**

### Forest-Sketch  
9. **Boden zu flach** – Mehr Höhenvariation, umgestürzte Bäume
10. **Weg könnte deutlicher sein** – Stärkerer Kontrast
11. **Pilze/Details kaum sichtbar**

### Wave-Sketch
12. **Hokusai-Welle könnte voller sein** – Mehr Masse, nicht nur Linien
13. **Unterwasser-Welt kaum sichtbar**

## Umsetzungsplan (Qualität > Geschwindigkeit)

### Schritt 1: Bäume perfektionieren (Forest-Sketch als Testbed)
- [ ] Blattdichte 3-4x erhöhen (mehr kleine Circles)
- [ ] Pro Baum eigene Grün-Palette (baseHue + Variation)  
- [ ] Licht/Schatten in der Krone (heller oben-rechts, dunkler unten-links)
- [ ] Dickere Stämme mit Rindenstruktur (vertikale Linien-Textur)
- [ ] Natürlichere Astwinkel (weniger symmetrisch)
- [ ] Testen & Screenshot

### Schritt 2: Auf Alpine übertragen
- [ ] Gleiche Baum-Verbesserungen
- [ ] Berge schärfer
- [ ] See-Spiegelung verbessern

### Schritt 3: Wave-Details
- [ ] Welle voller machen
- [ ] Unterwasser sichtbarer

Jeder Schritt: Implementieren → Rendern → Bewerten → Iterieren
