// Headless checks for the Rubber Hand's model: its sheet loads, each moment draws the right frames (springing out spread wide,
// the idle wriggle, closing round a catch, flung open on the throw), the other side's is mirrored, and catching and throwing still work.
// Chrome headless shell, no windows. Usage: node tests/rubber-hand-model.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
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
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1 };
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(own => {
  localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: { v: 6, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own } }));
  // note every frame of the hand's sheet (896 x 224: 8 x 2 frames of 112) that is drawn, and whether it was mirrored
  const di = CanvasRenderingContext2D.prototype.drawImage;
  window.__hand = [];
  CanvasRenderingContext2D.prototype.drawImage = function (img, ...a) {
    if (a.length === 8 && img.naturalWidth === 896 && img.naturalHeight === 224) { const m = this.getTransform(); window.__hand.push({ f: a[1] / 112 * 8 + a[0] / 112, flip: m.a * m.d - m.b * m.c < 0 }); }
    return di.call(this, img, ...a);
  };
}, ALL);
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LF && window.LF.G);
await page.waitForTimeout(400);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => { LF.showScr('arena'); LF.reset(3); LF.manual(true); LF.bot(false); });
await page.waitForTimeout(300);
const frames = async (sec, n = 1) => { const out = []; for (let i = 0; i < n; i++) out.push(await E(s => { window.__hand = []; LF.step(s); return window.__hand; }, sec)); return out; };   // what one step draws (read in the same go, before the game's own next frame)

// cast one each side: they squeeze up through holes in the floor (no sheet yet), then pop out at HANDPOP
await E(() => { const W = LF.C.W, H = LF.H; LF.hand('p', W * 0.5, H * 0.68); LF.hand('b', W * 0.5, H * 0.3); });
const under = await frames(0.15, 8);
check('coming up through the floor: no sheet yet, for the first ' + (0.15 * 8).toFixed(1) + ' s', under.every(f => f.length === 0), under.map(f => f.length));
await E(() => LF.step(LF.HANDPOP - 1.2 + 0.01));
const born = await frames(1 / 60, 8);
check('the sheet is drawn for both hands', born.every(f => f.length === 2), born.map(f => f.length));
check('springing out of its hole: fingers spread (frame 0)', born.every(f => f.every(d => d.f === 0)), born.map(f => f.map(d => d.f)));
check('the other side\'s hand is mirrored, yours is not', born[0].filter(d => d.flip).length === 1, born[0]);

await E(() => LF.step(0.8));   // done springing out (it boings for 0.6 s)
const idle = (await frames(1 / 14, 20)).flat().map(d => d.f);
check('at rest: the wriggle loop, frames 8 to 15', idle.length > 0 && idle.every(f => f >= 8 && f <= 15), [...new Set(idle)].sort((a, b) => a - b));
check('the wriggle moves on (at least six of its frames seen)', new Set(idle).size >= 6, [...new Set(idle)]);

// their star straight into your hand
await E(() => { const W = LF.C.W, H = LF.H; LF.shoot('b', W * 0.5, H * 0.45, 0, 1); });
let hold = [], fling = [], thrown = null;
for (let i = 0; i < 400 && !thrown; i++) {
  const r = await E(() => { window.__hand = []; LF.step(1 / 60); const h = LF.G.hands.find(o => o.own === 'p'), d = LF.G.shots.find(q => q.held === h.id), fl = LF.G.t - h.fling;
    const mine = window.__hand.find(x => !x.flip);
    return { held: !!d, fl, f: mine ? mine.f : null, uses: Math.round(h.hp / h.max * 3), shot: LF.G.shots.map(q => ({ own: q.own, fast: q.fast || 0, vy: q.vy })) }; });
  if (r.held) hold.push(r.f);
  else if (r.fl >= 0 && r.fl < 0.32) fling.push(r.f);
  else if (fling.length) thrown = r;
}
check('caught: it closes round the star, frame by frame to a fist (7)', hold.length >= 8 && hold.every((f, i) => i === 0 || f >= hold[i - 1]) && hold.at(-1) === 7 && hold[0] <= 1, hold);
check('thrown: it flings its fingers open again (7 back to 0)', fling.length >= 8 && fling[0] >= 5 && fling.every((f, i) => i === 0 || f <= fling[i - 1]) && fling.at(-1) === 0, fling);
check('the catch still works: thrown back up the arena, faster, as your star', thrown && thrown.shot.some(q => q.own === 'p' && q.fast > 1 && q.vy < 0) && thrown.uses === 2, thrown);
const after = (await frames(0.08, 3)).flat().filter(d => !d.flip).map(d => d.f);
check('then back to wriggling', after.every(f => f === 1 || (f >= 8 && f <= 15)), after);
check('no errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
