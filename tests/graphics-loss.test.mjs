// Headless checks that the battle comes back whole when the phone takes the page's graphics memory (index.html, "when the phone takes
// the page's graphics memory back"; tools/arena3d/lost.mjs): iOS ends the program that holds every canvas when it is short of memory,
// and a friend's iPad then showed black constructs, and paint that piled up, until the game was opened again (the owner, 2026-12-19).
// Every construct stands in the Sandbox's light, the 3D arena's WebGL is taken away and given back, and the picture has to be the one it
// was. Chrome only takes the WebGL, not the 2D canvases: that half was checked in Safari in the simulator.
// Chrome headless shell, no windows. Usage: node tests/graphics-loss.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const nap = ms => new Promise(r => setTimeout(r, ms));

try {
  const context = await browser.newContext({ viewport: { width: 440, height: 876 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  context.setDefaultTimeout(90000);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [], E = (f, a) => page.evaluate(f, a);
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, lvl: {}, own: {}, bp: {} }, pro: { tutorial: true, tutorialPaid: true, coins: 5000 } })));
  await page.goto(pathToFileURL(FILE).href + '?a3');
  await page.waitForFunction(() => window.LF && LF.G);
  await E(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.ready && LFArena3D.info().warmed);
  await E(() => {
    const H = LF.H, G = LF.G, go = (s, k, x, y) => { G[s].slots.fill(null); LF.cast(s, k, x, y); };
    G.wait = 0; G.phase = 'play'; G.gate = 0;
    go('p', 'laser', 150, H - 190); go('p', 'mirror', 330, H - 250); go('p', 'bear', 90, H - 260); go('p', 'hand', 250, H - 130); go('p', 'ball', 340, H - 120); go('p', 'crawler', 200, H - 300); go('p', 'wall', 200, H - 360);
    go('b', 'frog', 150, 190); go('b', 'tree', 130, 330); go('b', 'bear', 250, 130);
    LF.step(3);   // (no battery and no fungus: their sparks and fuzz move by the clock, and the pictures wouldn't match)
  });
  await nap(2500);
  // the picture, 3D arena and what is drawn over and under it, as a 22 x 44 grid of colours
  const look = () => E(async () => {
    LF.step(0); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const out = {}; for (const [k, c] of [['d3', document.getElementById('cv3')], ['flat', LF.cv || document.querySelector('#arena canvas:not(#cv3)')]]) {
      LF.step(0); const t = document.createElement('canvas'); t.width = 22; t.height = 44; const g = t.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 22, 44); out[k] = [...g.getImageData(0, 0, 22, 44).data];
    }
    return out;
  });
  // how far apart two pictures are, and how many of the 968 cells are plainly another colour (a light that blinks by the clock is one or two of them)
  const off = (a, b) => { let s = 0, cells = 0; for (let i = 0; i < a.length; i += 4) { const d = (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2])) / 3; s += d; if (d > 20) cells++; } return { mean: +(s / (a.length / 4)).toFixed(2), cells }; };
  const bright = a => { let s = 0; for (let i = 0; i < a.length; i += 4) s += a[i] + a[i + 1] + a[i + 2]; return Math.round(s / (a.length / 4) / 3); };
  const same = off((await look()).d3, (await look()).d3), t0 = await look(), things = await E(() => LFArena3D.info().things.length);
  check('every construct stands in the 3D arena, and there is a picture to compare with', things >= 8 && bright(t0.d3) > 15 && same.cells < 15, { things, bright: bright(t0.d3), same });

  for (const turn of [1, 2]) {
    const n = await E(() => LF.gpu.back);
    await E(() => { const gl = document.getElementById('cv3').getContext('webgl2'); window.__x = gl.getExtension('WEBGL_lose_context'); LF.gpu.pip.getContext('2d').clearRect(0, 0, 4, 4); __x.loseContext(); });
    await nap(300);
    const gone = await E(() => ({ gone: LF.gpu.gone, lost: LFArena3D.lost }));
    if (turn === 1) check('the moment it is taken, the game knows', gone.gone && gone.lost, gone);
    await E(() => __x.restoreContext());
    const back = await page.waitForFunction(n => LF.gpu.back > n && LFArena3D.whole && !LF.gpu.gone, n, { timeout: 60000 }).then(() => true, () => false); await nap(400);
    const t1 = await look(), d = off(t0.d3, t1.d3), f = off(t0.flat, t1.flat);
    check(`taken and given back${turn > 1 ? ' a second time' : ''}: the 3D arena is made again and looks just as it did, nothing black`, back && d.mean < 1.5 && d.cells < 15, { ms: await E(() => LF.gpu.ms), arena: d });
    check('...and so does what is painted over and under it', f.mean < 1.5 && f.cells < 15, f);
  }
  check('no errors', !errors.length, errors.slice(0, 4));
} catch (e) { check('the test ran to its end', false, String(e && e.message || e).slice(0, 400)); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
