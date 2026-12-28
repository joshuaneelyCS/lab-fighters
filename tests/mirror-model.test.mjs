// Headless checks for the Mirror's model (the Meshy "Industrial Mirror", tools/blender/industrial_mirror.py): its sheet is drawn for both sides'
// mirrors, standing on the floor point under its face, with the frame for how far it is turned (flipped for the other way), and exactly as long as
// the mirror is, so a beam or a star meets what you see; a hurt mirror's glass shows cracks; and the Lab's panel shows the model.
// Chrome headless shell, no windows. Usage: node tests/mirror-model.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(own => {
  localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Ag: 4 }, copies: {}, lvl: {}, own, bp: own } }));
  // note every frame of the mirror's sheet that is drawn (a row of 234 x 296 frames), and the transform it was drawn with
  const di = CanvasRenderingContext2D.prototype.drawImage;
  window.__mir = [];
  CanvasRenderingContext2D.prototype.drawImage = function (img, ...a) {
    if (a.length === 8 && img.naturalHeight === 296 && img.naturalWidth % 234 === 0 && img.naturalWidth / 234 >= 10) { const m = this.getTransform(); window.__mir.push({ f: a[0] / 234, n: img.naturalWidth / 234, dx: a[4], dy: a[5], t: [m.a, m.b, m.c, m.d, m.e, m.f] }); }
    return di.call(this, img, ...a);
  };
}, ALL);
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LF && window.LF.G);
await page.waitForTimeout(400);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => { LF.showScr('arena'); LF.reset(3); LF.manual(true); LF.bot(false); });
await page.waitForTimeout(300);

// one mirror each side, then where its frames land for a few turns (the drawing follows m.a however the mirror was turned)
const res = await E(() => {
  const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
  free('p'); LF.mirror('p', 200, H * 0.68); free('b'); LF.mirror('b', 200, H * 0.32);
  LF.step(0.5); window.__mir = []; LF.step(1 / 60);
  const both = window.__mir.length;
  const cv = document.getElementById('cv'), r = cv.getBoundingClientRect(), k = cv.width / r.width;
  const px = (x, y) => { const s = LF.toScreen(x, y); return [(s.x - r.left) * k, (s.y - r.top) * k]; };   // a board point in canvas pixels
  const m = G.mirrors.find(o => o.own === 'p'), out = [];
  for (const deg of [0, 15, 30, -45, 70, -70, 12]) {
    m.a = deg * Math.PI / 180; window.__mir = []; LF.step(1 / 60);
    const d = window.__mir.find(o => Math.abs(o.t[4] + o.dx * o.t[0] + o.dy * o.t[2] - px(m.x, m.y)[0]) < 400 && o.t[5] > px(0, H * 0.5)[1]);   // yours: the near half
    if (!d) { out.push({ deg, none: true }); continue; }
    const [a, b, c, dd, e, f] = d.t, foot = [e, f], flip = a * dd - b * c < 0;
    const wantFoot = px(m.x, m.y);
    out.push({ deg, f: d.f, flip, footOff: +Math.hypot(foot[0] - wantFoot[0], foot[1] - wantFoot[1]).toFixed(2) });
  }
  m.a = 0; LF.step(1 / 60);
  return { both, mirrors: G.mirrors.length, out };
});
check('the sheet is drawn for both sides\' mirrors', res.both === 2 && res.mirrors === 2, res);
const byDeg = Object.fromEntries(res.out.map(o => [o.deg, o]));
check('it stands on the floor point under its face (the mirror\'s own spot)', res.out.every(o => !o.none && o.footOff < 1.5), res.out.map(o => [o.deg, o.footOff]));
check('level: frame 0, not flipped', byDeg[0].f === 0 && !byDeg[0].flip, byDeg[0]);
check('turned clockwise: the frame for its turn (15° → 3, 30° → 6, 70° → 14)', byDeg[15].f === 3 && byDeg[30].f === 6 && byDeg[70].f === 14 && !byDeg[30].flip && !byDeg[70].flip, [byDeg[15].f, byDeg[30].f, byDeg[70].f]);
check('turned the other way: the same frames, flipped', byDeg[-45].f === 9 && byDeg[-45].flip && byDeg[-70].f === 14 && byDeg[-70].flip, [byDeg[-45], byDeg[-70]].map(o => [o.f, o.flip]));
check('between frames: the nearest one (12° → 2)', byDeg[12].f === 2, byDeg[12].f);

// its length: the mirror's own ends, taken back through the drawing's transform into frame pixels, must sit on the face line's ends the render
// recorded for that frame (source_assets/mirror/model/meta.json: level 117 ± 98.6 on row 210.3; frame 6 [195.7, 255.8]; 9 [177.0, 270.3]; 14 [143.5, 283.1])
const ends = await E(() => {
  const G = LF.G, m = G.mirrors.find(o => o.own === 'p'), cv = document.getElementById('cv'), r = cv.getBoundingClientRect(), k = cv.width / r.width;
  const px = (x, y) => { const s = LF.toScreen(x, y); return [(s.x - r.left) * k, (s.y - r.top) * k]; };
  const out = [];
  for (const deg of [0, 30, -45, 70]) {
    m.a = deg * Math.PI / 180;
    window.__mir = []; LF.step(1 / 60);
    const d = window.__mir.find(o => o.t[5] > px(0, LF.H * 0.5)[1]); if (!d) continue;
    const [a, b, c, dd, e, f] = d.t, inv = 1 / (a * dd - b * c);
    const toFrame = (X, Y) => { const x = X - e, y = Y - f; return [(dd * x - c * y) * inv - d.dx, (-b * x + a * y) * inv - d.dy]; };   // a canvas point back to frame pixels
    const R = px(m.x + Math.cos(m.a) * m.w / 2, m.y + Math.sin(m.a) * m.w / 2), L = px(m.x - Math.cos(m.a) * m.w / 2, m.y - Math.sin(m.a) * m.w / 2);
    out.push({ deg, R: toFrame(...R).map(v => +v.toFixed(1)), L: toFrame(...L).map(v => +v.toFixed(1)) });
  }
  m.a = 0; LF.step(1 / 60);
  return out;
});
const e0 = ends.find(o => o.deg === 0), e30 = ends.find(o => o.deg === 30), e70 = ends.find(o => o.deg === 70), e45 = ends.find(o => o.deg === -45);
check('level, its ends land on the frame\'s face-line ends (117 ± 98.6, row 210.3)', e0 && Math.abs(e0.R[0] - 215.6) < 1 && Math.abs(e0.L[0] - 18.4) < 1 && Math.abs(e0.R[1] - 210.3) < 1, e0);
check('turned 30° and 70°, too (frames 6 and 14)', e30 && Math.abs(e30.R[0] - 195.7) < 1.5 && Math.abs(e30.R[1] - 255.8) < 1.5 && e70 && Math.abs(e70.R[0] - 143.5) < 1.5 && Math.abs(e70.R[1] - 283.1) < 1.5, [e30, e70]);
check('turned -45°: flipped, the mirror\'s left end on the frame\'s right end', e45 && Math.abs(e45.L[0] - 177.0) < 1.5 && Math.abs(e45.L[1] - 270.3) < 1.5, e45);

// hurt: cracks across its glass (only where mirrors have health; set here by hand)
const crack = await E(() => {
  const G = LF.G, m = G.mirrors.find(o => o.own === 'p'), cv = document.getElementById('cv'), r = cv.getBoundingClientRect(), k = cv.width / r.width, g = cv.getContext('2d');
  const s = LF.toScreen(m.x, m.y), cx = (s.x - r.left) * k, cy = (s.y - r.top) * k, u = (LF.toScreen(m.x + 10, m.y).x - s.x) / 10 * k;   // canvas pixels per board unit
  const box = () => g.getImageData(Math.round(cx - m.w * 0.3 * u), Math.round(cy - 42 * u), Math.round(m.w * 0.6 * u), Math.round(30 * u)).data;   // its glass
  m.max = 65; m.hp = 65; LF.step(1 / 60); const a = box();
  m.hp = 10; LF.step(1 / 60); const b = box();
  let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 90) n++;
  delete m.max; delete m.hp; LF.step(1 / 60);
  return { changed: n, of: a.length / 4 };
});
check('badly hurt, its glass shows cracks', crack.changed > 60, crack);

// the Lab: the Mirror's panel shows the model, standing level
await E(() => LFUI.H.openCard('mirror'));
await page.waitForTimeout(900);
const lab = await E(() => [...document.querySelectorAll('.spr.s-mirror')].map(e => ({ bg: getComputedStyle(e).backgroundImage.slice(0, 26), size: getComputedStyle(e).backgroundSize })));
check('the Lab\'s panel shows the model (its first frame)', lab.length > 0 && lab.every(o => o.bg.startsWith('url("data:image/webp') && o.size.startsWith('1500%')), lab);
check('no errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
