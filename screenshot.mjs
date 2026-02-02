import { chromium } from 'playwright';

const files = ['forest-circuit.html', 'alpine-wireframe.html', 'wave-traces.html', 'enchanted-pond.html'];

const browser = await chromium.launch({ 
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});

for (const file of files) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(`http://127.0.0.1:3002/${file}`, { waitUntil: 'networkidle' });
  // Wait for p5.js to finish rendering
  await page.waitForTimeout(3000);
  
  const name = file.replace('.html', '');
  await page.screenshot({ 
    path: `/data/workspace/projects/generative-art/${name}.png`,
    clip: { x: 0, y: 0, width: 1200, height: 900 }
  });
  console.log(`Screenshot saved: ${name}.png`);
  await page.close();
}

await browser.close();
