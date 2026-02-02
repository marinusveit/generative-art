# Generative Art – Baum-Verbesserungsplan v7

## Probleme (Marinus-Feedback)
1. **Weiße Birken-Stämme** mit Ästen die direkt rauswachsen → sieht unnatürlich aus
2. **Gleichbreite Rechteck-Stämme** → Stämme sind `line()` mit konstantem strokeWeight
3. **Baum-Überlappung** (z.B. rechts unten) → Bäume mischen sich visuell

## Recherche-Ergebnisse

### Da Vinci's Branch Rule
Leonardo da Vinci beobachtete: Wenn ein Ast sich teilt, ist die Querschnittsfläche
der Kinder zusammen ≈ gleich dem Elternast. Mathematisch:
- Parent-Breite² ≈ Kind1-Breite² + Kind2-Breite²
- Bei 2 gleichen Kindern: Kind-Breite ≈ 0.707 × Parent-Breite
- Das erzeugt natürliches "Ausdünnen" von unten nach oben

### Tapered Trunks (Quad-Strips statt Linien)
Statt `line()` mit `strokeWeight()` → Stämme als gefüllte Trapeze zeichnen:
- Basis breit, Spitze schmal
- Jedes Branch-Segment = Trapez (4 Vertices)
- Sieht organisch aus, nicht wie ein Stab

### Natürliche Astübergänge
- Äste beginnen NICHT als separate Linien aus dem Stamm
- Stattdessen: Stamm "gabelt" sich → die Gabelung IST der Ast
- Kein Punkt wo "braune Linie aufhört und grüne anfängt"

### Z-Ordering / Überlappung
- Jeden Baum als geschlossene Einheit zeichnen (komplett fertig, dann nächster)
- Bäume strikt nach Y-Position sortiert (hinterste zuerst)
- Nahestehende Bäume: leichten X-Versatz erzwingen

## Implementierungsplan

### Schritt 1: Neues Branch-Rendering (Trapeze statt Linien)
Statt:
```js
stroke(brown); strokeWeight(5); line(x1,y1,x2,y2);
```
Machen wir:
```js
// Trapez: breit unten, schmal oben
noStroke(); fill(brown);
beginShape();
vertex(x1 - w1/2, y1); // links unten
vertex(x1 + w1/2, y1); // rechts unten  
vertex(x2 + w2/2, y2); // rechts oben
vertex(x2 - w2/2, y2); // links oben
endShape(CLOSE);
```
w1 = Breite am Anfang, w2 = Breite am Ende (schmaler)

### Schritt 2: Da Vinci Branch Width
- Trunk startet breit (z.B. 14px)
- Bei jeder Verzweigung: Kind-Breite = Parent × 0.707
- Minimale Breite: 0.5px (dünnste Zweige)
- KEINE abrupten Breitensprünge

### Schritt 3: Birken-Fix
- Birken-Stamm als getapertes Trapez (nicht weiße Linie)
- Rinde-Textur: horizontale dunkle Striche AUF dem Trapez
- Äste beginnen als natürliche Gabeln, nicht als Linien aus dem Stamm

### Schritt 4: Überlappungs-Fix
- Alle Bäume vorab generieren (collect phase)
- Nach Y sortieren (hinterste zuerst)
- Jeden Baum KOMPLETT rendern (branches + leaves) bevor nächster kommt
- Mindest-Abstand zwischen Vordergrund-Bäumen erzwingen

### Schritt 5: Validieren
- Screenshots rendern
- Vergleichen mit Referenzbild
- Iterieren wenn nötig
