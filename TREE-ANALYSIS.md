# Ausführliche Analyse: Warum die Bäume unnatürlich aussehen

## Kernproblem: Separater Stamm + Äste-Ansatz

### Status Quo
Aktuell wird jeder Baum in zwei Phasen gebaut:
1. **Stamm als einzelnes gerades Segment** (ein Branch von Boden nach oben)
2. **Äste beginnen erst am oberen Ende des Stammes** (oder bei Birch: entlang des Stamms)

### Warum das schlecht ist
Ein echter Baum hat keinen "Stamm" als separates Element. Der Stamm IST der erste, dickste Ast. Er gabelt sich, und die Gabelungen gabeln sich weiter. Die Dicke nimmt kontinuierlich ab. Es gibt keinen scharfen Übergang "hier endet Stamm, hier beginnen Äste".

**Aktuell bei Conifer:**
```
collectConifer() → zeichnet geraden Stamm → ruft collectConiferBranch() am oberen Ende auf
```
→ Ergebnis: Ein Pfosten mit Zeug oben drauf.

**Aktuell bei Birch:**
```
collectBirch() → zeichnet geraden Stamm → hängt 5-8 Äste an zufälligen Punkten des Stamms an
```
→ Problem 1: Der Stamm selbst ist ein starres Segment, keine organische Kurve.
→ Problem 2: Die Äste sind nicht Teil der rekursiven Struktur, sondern "angeklebt".

## Spezifische Birken-Bugs

### Bug 1: Äste nur nach rechts
In `collectBirch()`:
```javascript
let bAngle = side * random(0.35, 1.1) + random(-0.12, 0.12);
```
`side` wechselt 50/50 zwischen -1 und +1. ABER: In `collectBirchBranch()`:
```javascript
let cAngle = angle + random(-jitterRange, jitterRange) + 0.12;
```
Dieser **+0.12 Bias** nach rechts addiert sich bei jeder Rekursion! 
Nach 4 Levels: 4 × 0.12 = 0.48 rad = 27° Tendenz nach rechts.
Auch bei Midpoint-Branching: `mAngle = angle + side * random(...) + 0.12`

→ **Fix: +0.12 Bias entfernen**

### Bug 2: Äste wachsen nach unten
```javascript
let endY = y + sin(angle) * len + len * 0.15;
```
Der `+ len * 0.15` zieht JEDEN Ast nach unten (positives Y = unten).
Bei Birken-Ästen, die schon leicht nach unten zeigen, verstärkt das den Effekt.
Außerdem fehlt eine Schwerkraft-Korrektur: Es gibt KEIN `if (sin(angle) > 0)` Check 
der nach unten wachsende Äste korrigiert (bei Deciduous gibt es `if (sin(cAngle) > -0.15) cAngle -= 0.12`).

→ **Fix: Droop-Effekt entfernen oder nur für Blatt-Tips anwenden, Schwerkraft-Korrektur einbauen**

### Bug 3: Birken-Stamm hat keine eigene Rekursion
Der Stamm ist ein einzelnes gerades Segment. Bei echten Birken ist der Stamm leicht gebogen und verjüngt sich natürlich, weil er die Summe aller Äste ist.

## Lösungsansatz: Unified Recursive Tree

### Kernidee
**KEIN separater Stamm.** Der Baum ist EIN rekursiver Aufruf von der Basis:

```javascript
function growTree(x, y, angle, len, width, depth, maxDepth, params) {
  // Zeichne dieses Segment (das IST der "Stamm" auf depth 0)
  // Gabele in 2-3 Kinder-Segmente
  // Kinder erben Richtung + Variation
  // Width folgt Da Vinci: sum(child²) ≈ parent²
}
```

### Natürliche Regeln:
1. **Depth 0 = Stamm**: Dickster Teil, fast vertikal (-PI/2 ± kleine Variation)
2. **Depth 1-2 = Hauptäste**: Beginnen zu spreizen, jeder Ast leicht anders
3. **Depth 3+ = Feinäste**: Mehr Jitter, mehr Blätter
4. **Schwerkraft-Bias**: Äste tendieren NACH OBEN (sin(angle) < 0), nicht nach unten
5. **Leichte Krümmung**: Jedes Segment hat 2-3 Sub-Punkte für Noise-Kurve
6. **Kein scharfer Stamm→Ast Übergang**: Es IST alles ein Ast

### Baumtyp-Unterschiede nur durch Parameter:
- **Conifer**: Schmaler Spread, viele kurze Seitenäste, Nadel-Cluster
- **Deciduous**: Breiter Spread, weniger aber längere Äste, Blatt-Quads
- **Birch**: Moderate Spread, leicht weeping (nur an den Tips!), helle Rinde, Teardrop-Blätter

## Verifikation

### Was ein Sub-Agent prüfen kann:
1. **Screenshot machen** und visuell beschreiben (Playwright + Image-Analyse)
2. **Daten-Checks** auf den branches/leaves Arrays:
   - Keine Branch-Endpunkte unterhalb der Basis (y > basisY) → Äste wachsen nicht in den Boden
   - Branches verteilen sich links UND rechts vom Stamm (check mean x-offset)
   - Branch-Winkel sind überwiegend nach oben (sin(angle) < 0 für >80% der Äste)
   - Kein Branch hat width > parent width (Da Vinci eingehalten)
3. **Mehrere Seeds testen** (5-10) für Robustheit

### Verifikations-Implementierung:
```javascript
// Am Ende von drawTree(): Validierung
let stats = {
  branchesLeft: branches.filter(b => b.x2 < x).length,
  branchesRight: branches.filter(b => b.x2 > x).length,
  branchesDown: branches.filter(b => b.y2 > b.y1).length, // nach unten
  branchesUp: branches.filter(b => b.y2 < b.y1).length,   // nach oben
};
console.log('Tree stats:', JSON.stringify(stats));
// Assert: branchesLeft/branchesRight ratio between 0.3 and 3.0
// Assert: branchesUp > branchesDown * 2
```
