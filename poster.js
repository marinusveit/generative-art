/* Poster-Fundament für wandtaugliche generative Drucke (p5.js global mode).
 *
 * Idee: Jeder Sketch zeichnet in einem festen logischen Koordinatensystem
 * (lange Seite = 1200 Einheiten). Poster.init() skaliert das Canvas auf das
 * Fenster, der Export rendert dasselbe Bild in Druckauflösung. Die UI liegt
 * außerhalb des Bildes, damit Screenshots und Exporte sauber bleiben.
 *
 * Nutzung im Sketch:
 *   function setup() {
 *     Poster.init({ name: 'nebelwald', aspect: 3 / 4, generate: generate });
 *   }
 *   function generate(W, H) { ... zeichnet 0..W × 0..H ... }
 *
 * URL-Parameter: ?seed=12345 (fester Seed), ?ui=0 (Bedienleiste ausblenden)
 */
window.Poster = (function () {
  const LONG_SIDE = 1200;
  const state = {
    name: 'poster',
    seed: 0,
    aspect: 3 / 4,   // Breite / Höhe
    W: 0,            // logische Breite
    H: 0,            // logische Höhe
    s: 1,            // Pixel je logischer Einheit
    exportLong: 4800,
    generateFn: null,
    busy: false,
  };

  function param(key) {
    try { return new URLSearchParams(window.location.search).get(key); } catch (e) { return null; }
  }

  function logicalSize() {
    if (state.aspect >= 1) { state.W = LONG_SIDE; state.H = Math.round(LONG_SIDE / state.aspect); }
    else { state.H = LONG_SIDE; state.W = Math.round(LONG_SIDE * state.aspect); }
  }

  function displayScale() {
    const bar = document.getElementById('poster-ui');
    const barH = bar && !bar.hidden ? bar.offsetHeight : 0;
    const availW = window.innerWidth - 32;
    const availH = window.innerHeight - barH - 32;
    return Math.max(0.1, Math.min(availW / state.W, availH / state.H));
  }

  function setSeed(seed) {
    state.seed = seed;
    randomSeed(seed);
    noiseSeed(seed);
  }

  function updateUI() {
    const el = document.getElementById('poster-seed');
    if (el) el.textContent = String(state.seed);
    const inp = document.getElementById('poster-seed-input');
    if (inp && document.activeElement !== inp) inp.value = String(state.seed);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('seed', String(state.seed));
      history.replaceState(null, '', url.toString());
    } catch (e) { /* file:// ohne History ist ok */ }
  }

  function render() {
    push();
    scale(state.s);
    state.generateFn(state.W, state.H);
    pop();
  }

  function run() {
    setSeed(state.seed);
    render();
    updateUI();
  }

  function init(opts) {
    state.name = opts.name || state.name;
    state.aspect = opts.aspect || state.aspect;
    state.generateFn = opts.generate;
    if (opts.exportLong) state.exportLong = opts.exportLong;
    logicalSize();

    if (param('ui') === '0') {
      const bar = document.getElementById('poster-ui');
      if (bar) bar.hidden = true;
    }

    state.s = displayScale();
    const c = createCanvas(Math.round(state.W * state.s), Math.round(state.H * state.s));
    c.parent(document.getElementById('poster-stage') || document.body);
    pixelDensity(1);
    noLoop();

    const fromUrl = parseInt(param('seed'), 10);
    state.seed = Number.isFinite(fromUrl) ? fromUrl : Math.floor(Math.random() * 1000000);

    wireUI();
    run();
  }

  function wireUI() {
    const regen = document.getElementById('poster-regen');
    const save = document.getElementById('poster-save');
    const inp = document.getElementById('poster-seed-input');
    if (regen) regen.onclick = regenerate;
    if (save) save.onclick = saveHiRes;
    if (inp) inp.onkeydown = function (e) {
      if (e.key === 'Enter') {
        const v = parseInt(inp.value, 10);
        if (Number.isFinite(v)) { state.seed = v; run(); }
        inp.blur();
      }
    };
    window.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.key === 'r' || e.key === 'R') regenerate();
      if (e.key === 's' || e.key === 'S') saveHiRes();
    });
    window.addEventListener('resize', function () {
      if (state.busy) return;
      state.s = displayScale();
      resizeCanvas(Math.round(state.W * state.s), Math.round(state.H * state.s));
      run();
    });
  }

  function regenerate() {
    if (state.busy) return;
    state.seed = Math.floor(Math.random() * 1000000);
    run();
  }

  function saveHiRes() {
    if (state.busy) return;
    state.busy = true;
    const btn = document.getElementById('poster-save');
    if (btn) { btn.disabled = true; btn.textContent = 'Rendert …'; }
    const displayS = state.s;
    // Kurze Pause, damit der Button-Zustand gezeichnet wird
    setTimeout(function () {
      try {
        state.s = state.exportLong / LONG_SIDE;
        resizeCanvas(Math.round(state.W * state.s), Math.round(state.H * state.s));
        setSeed(state.seed);
        render();
        saveCanvas(state.name + '-' + state.seed, 'png');
      } finally {
        state.s = displayS;
        resizeCanvas(Math.round(state.W * state.s), Math.round(state.H * state.s));
        setSeed(state.seed);
        render();
        state.busy = false;
        if (btn) { btn.disabled = false; btn.textContent = 'PNG speichern'; }
      }
    }, 30);
  }

  // ---------- Hilfsfunktionen für die Sketches ----------

  /** Fraktales Rauschen: mehrere Oktaven von noise() addiert. */
  function fbm(x, y, octaves, lacunarity, gain) {
    let oct = octaves || 4, lac = lacunarity || 2.0, g = gain || 0.5;
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += amp * noise(x * freq, y * freq);
      norm += amp;
      amp *= g; freq *= lac;
    }
    return sum / norm;
  }

  /** Farbe aus Hex plus Alpha, kompatibel zu fill()/stroke(). */
  function rgba(hex, a) {
    const c = color(hex);
    return color(red(c), green(c), blue(c), a == null ? 255 : a);
  }

  /** Vertikaler Farbverlauf aus einer Liste [ [t, hex], ... ] über die Fläche. */
  function gradient(x, y, w, h, stops, steps) {
    const n = steps || 160;
    noStroke();
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      fill(colorAt(stops, (t0 + t1) / 2));
      rect(x, y + t0 * h, w, (t1 - t0) * h + 1);
    }
  }

  function colorAt(stops, t) {
    if (t <= stops[0][0]) return color(stops[0][1]);
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        const a = stops[i - 1], b = stops[i];
        const u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]);
        return lerpColor(color(a[1]), color(b[1]), u);
      }
    }
    return color(stops[stops.length - 1][1]);
  }

  /** Papierkorn als Pixelbild: ein Texel je Bildschirm- bzw. Exportpixel,
   *  in einem Zug gezeichnet. `coverage` = Anteil gekörnter Pixel (0..1),
   *  `alpha` = maximale Deckkraft. `density` wird als Alias für coverage akzeptiert. */
  function grain(W, H, opts) {
    const o = opts || {};
    const alpha = o.alpha == null ? 14 : o.alpha;
    let coverage = o.coverage == null ? (o.density == null ? 0.5 : o.density) : o.coverage;
    coverage = Math.max(0, Math.min(1, coverage));
    const pw = Math.max(1, Math.round(W * state.s)), ph = Math.max(1, Math.round(H * state.s));
    const img = createImage(pw, ph);
    img.loadPixels();
    const px = img.pixels;
    let x = (Math.floor(random(1, 2147483646)) | 0) || 1;   // xorshift32, aus dem Seed abgeleitet
    const n = pw * ph;
    for (let i = 0; i < n; i++) {
      x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
      const r = (x >>> 0) / 4294967296;
      if (r >= coverage) continue;
      const u = r / coverage;                       // 0..1, erneut nutzbar
      const dark = u < 0.5;
      const a = alpha * (0.3 + ((u * 2) % 1) * 0.7);
      const idx = i * 4;
      px[idx] = px[idx + 1] = px[idx + 2] = dark ? 0 : 255;
      px[idx + 3] = a;
    }
    img.updatePixels();
    image(img, 0, 0, W, H);
  }

  /** Papierfasern: schwaches, langgezogenes Rauschen, wie Büttenpapier. */
  function paperFibers(W, H, opts) {
    const o = opts || {};
    const alpha = o.alpha == null ? 10 : o.alpha;
    const cell = o.cell == null ? 4 : o.cell;
    const scale = o.scale == null ? 0.05 : o.scale;
    noStroke();
    for (let y = 0; y < H; y += cell) {
      for (let x = 0; x < W; x += cell) {
        const v = noise(x * scale, y * scale * 3.5);
        fill(v > 0.5 ? 255 : 0, Math.abs(v - 0.5) * 2 * alpha);
        rect(x, y, cell, cell);
      }
    }
  }

  /** Vignette: dunkelt die Ränder weich ab. */
  function vignette(W, H, opts) {
    const o = opts || {};
    const strength = o.strength == null ? 60 : o.strength;
    const hex = o.color || '#000000';
    const steps = o.steps || 40;
    noFill();
    const maxR = Math.sqrt(W * W + H * H) * 0.5;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const w = maxR * 0.02 + 4;
      stroke(rgba(hex, strength * t * t));
      strokeWeight(w);
      ellipse(W / 2, H / 2, (maxR * (2 - t * 0.9)) * 2 - w, (maxR * (2 - t * 0.9)) * 2 - w);
    }
    noStroke();
  }

  /** Weicher Lichtfleck (Sonne, Mond, Glow). */
  function glow(x, y, r, hex, alpha, steps) {
    const n = steps || 24;
    noStroke();
    for (let i = n; i >= 1; i--) {
      const t = i / n;
      fill(rgba(hex, alpha * (1 - t) * (1 - t)));
      circle(x, y, r * 2 * t);
    }
  }

  /** Hilfsgröße für „Draw in Depth“: t=0 hinten, t=1 vorne. */
  function atmos(farHex, nearHex, t) {
    return lerpColor(color(farHex), color(nearHex), constrain(t, 0, 1));
  }

  return {
    state, init, regenerate, saveHiRes, setSeed,
    fbm, rgba, gradient, colorAt, grain, paperFibers, vignette, glow, atmos,
  };
})();
