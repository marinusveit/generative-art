/* Shared utilities for generative sketches (global mode). */
window.Shared = (function () {
  const state = {
    seed: 0,
    scaleFactor: 1,
    W: 0,
    H: 0,
    pixelDensity: 1,
  };

  function setSeed(newSeed) {
    state.seed = newSeed;
    randomSeed(state.seed);
    noiseSeed(state.seed);
  }

  function drawGrain(W, H, s, opts) {
    const options = opts || {};
    const count = options.count == null ? 2500 : options.count;
    const maxAlpha = options.maxAlpha == null ? 6 : options.maxAlpha;
    const colored = !!options.colored;
    noStroke();
    for (let i = 0; i < count; i++) {
      const x = random(W) * s;
      const y = random(H) * s;
      const w = random(1, 2.5) * s;
      const h = random(1, 2.5) * s;
      if (colored) {
        fill(random(120, 255), random(120, 255), random(120, 255), random(2, maxAlpha));
      } else {
        const v = random() > 0.5 ? 255 : 0;
        fill(v, random(2, maxAlpha));
      }
      rect(x, y, w, h);
    }
  }

  function drawSkyGradient(W, H, s, colorFn, opts) {
    const options = opts || {};
    const stepBase = options.step == null ? 1 : options.step;
    const step = stepBase * s;
    const yMaxRaw = options.yMax == null ? H : options.yMax;
    const yMax = yMaxRaw <= 1 ? H * yMaxRaw : yMaxRaw;
    noStroke();
    for (let y = 0; y <= yMax; y += step) {
      const t = y / yMax;
      const c = colorFn(t);
      fill(c.r, c.g, c.b, c.a == null ? 255 : c.a);
      rect(0, y * s, W * s, step);
    }
  }

  function drawStars(W, H, s, opts) {
    const options = opts || {};
    const count = options.count == null ? 200 : options.count;
    const maxYRaw = options.maxY == null ? 0.45 : options.maxY;
    const maxY = maxYRaw <= 1 ? H * maxYRaw : maxYRaw;
    noStroke();
    for (let i = 0; i < count; i++) {
      const x = random(W) * s;
      const y = random(maxY) * s;
      const b = random(0.12, 1);
      const size = random(0.4, 1.8) * b * s;
      const temp = random();
      let cr, cg, cb;
      if (temp < 0.12) { cr = 255; cg = 210; cb = 170; }
      else if (temp < 0.25) { cr = 170; cg = 200; cb = 255; }
      else { cr = 220; cg = 225; cb = 240; }
      fill(cr, cg, cb, b * 210);
      circle(x, y, size);
      if (b > 0.85) {
        fill(cr, cg, cb, 10);
        circle(x, y, size * 5);
      }
    }
  }

  function drawMoon(W, H, s, opts) {
    const options = opts || {};
    const xRange = options.xRange || [0.65, 0.9];
    const yRange = options.yRange || [0.08, 0.18];
    const moonX = random(W * xRange[0], W * xRange[1]) * s;
    const moonY = random(H * yRange[0], H * yRange[1]) * s;
    const mr = random(20, 28) * s;
    noStroke();
    for (let r = mr * 7; r > mr; r -= 3 * s) {
      fill(230, 218, 158, map(r, mr, mr * 7, 8, 0));
      circle(moonX, moonY, r * 2);
    }
    for (let r = mr * 2.2; r > mr; r -= 1 * s) {
      fill(242, 234, 192, map(r, mr, mr * 2.2, 22, 0));
      circle(moonX, moonY, r * 2);
    }
    fill(248, 244, 225);
    circle(moonX, moonY, mr * 2);
    fill(230, 224, 200, 55);
    circle(moonX - mr * 0.2, moonY + mr * 0.1, mr * 0.42);
    circle(moonX + mr * 0.25, moonY - mr * 0.2, mr * 0.28);
    return { moonX: moonX / s, moonY: moonY / s };
  }

  function drawPCBAccents(W, H, s, label, opts) {
    const options = opts || {};
    const viaCount = options.viaCount == null ? 2 : options.viaCount;
    const labelText = label || 'GEN-ART';
    const bandY = options.bandY == null ? 0.9 : options.bandY;
    for (let i = 0; i < viaCount; i++) {
      const vx = random(W * 0.15, W * 0.85) * s;
      const vy = random(H * bandY, H * (bandY + 0.06)) * s;
      noFill();
      stroke(200, 168, 78, 8);
      strokeWeight(0.3 * s);
      circle(vx, vy, 6 * s);
      fill(210, 180, 80, 6);
      noStroke();
      circle(vx, vy, 2 * s);
    }

    stroke(80, 200, 110, 4);
    strokeWeight(0.3 * s);
    noFill();
    beginShape();
    for (let t = 0.2; t <= 0.8; t += 0.04) {
      const x = (W * 0.5 + sin(t * 3.2 + 0.5) * (W * 0.1) * (1 - t * 0.4)) * s;
      const y = lerp(H * 1.02, H * 0.41, t) * s;
      vertex(x, y);
    }
    endShape();

    fill(200, 168, 78, 10);
    noStroke();
    textFont('monospace');
    textSize(7 * s);
    textAlign(RIGHT, BOTTOM);
    text(labelText, (W - 12) * s, (H - 6) * s);
  }

  function regenerate(generateFn) {
    setSeed(floor(random(999999)));
    if (typeof generateFn === 'function') generateFn();
  }

  function saveHiRes(filename, generateFn, opts) {
    const options = opts || {};
    const targetW = options.targetW == null ? 3840 : options.targetW;
    const origW = state.W;
    const origH = state.H;
    const origScale = state.scaleFactor;
    const origPixelDensity = pixelDensity();
    const targetH = Math.floor(targetW * (origH / origW));

    pixelDensity(1);
    state.scaleFactor = 1;
    state.W = targetW;
    state.H = targetH;
    resizeCanvas(targetW, targetH);
    setSeed(state.seed);
    if (typeof generateFn === 'function') generateFn();
    saveCanvas(filename + '-' + state.seed, 'png');

    state.scaleFactor = origScale;
    state.W = origW;
    state.H = origH;
    resizeCanvas(origW, origH);
    pixelDensity(origPixelDensity);
    setSeed(state.seed);
    if (typeof generateFn === 'function') generateFn();
  }

  return {
    state,
    setSeed,
    drawGrain,
    drawSkyGradient,
    drawStars,
    drawMoon,
    drawPCBAccents,
    regenerate,
    saveHiRes,
  };
})();
