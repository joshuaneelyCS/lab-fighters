// Headless checks for the Acid Crawler's model (the owner's Meshy model, rigged by tools/blender/acid_crawler.py) and how it moves (crawlerPose
// in tools/arena3d/crawler.mjs; its walk's smoothness and its meal on a wall: tests/crawler-eating.test.mjs).
// In the 3D arena, walking: each foot stays where it was put down until it lifts (no sliding), every leg reaches its foot (the claw's tip
// on it: legs never come apart from the body), and at least three feet are on the floor at any moment (it walks on alternating tripods).
// Filling with acid: it glows brighter the fuller it is, and its abdomen grows. Its
// pictures (the 2D arena's sheet, the Lab's picture) are drawn from the same model and load at their stated sizes; with 3D off the 2D
// arena draws it walking and eating without errors.
// Chrome headless shell, no windows. Usage: node tests/crawler-model.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = own => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
async function open(a3) {
  const context = await browser.newContext({ viewport: { width: 440, height: 876 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(seed, ALL);
  await page.goto(pathToFileURL(FILE).href + (a3 ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  return { page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
const FRESH = s => { LF.reset(s); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };

// ---------- the 3D arena ----------
const A = await open(true);
await A.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
await A.page.waitForFunction(() => LF.arena3d().err || (window.LFArena3D && LFArena3D.has('crawler')), null, { timeout: 60000 });
const up = await A.E(() => ({ on: LF.arena3d().on, err: LF.arena3d().err, model: LFArena3D.has('crawler') }));
check('the 3D arena is up, with the crawler\'s model', up.on && !up.err && up.model, up);

// a crawler walking up the board, the game as fast as its frames come: its legs each frame
const walk = await A.E(FRESH0 => new Promise(ok => {
  (new Function('s', FRESH0))(77);
  const G = LF.G; LF.crawl('p', 200, LF.H * 0.8);
  const c = G.crawlers[0], out = [];
  let last = performance.now(), n = 0;
  const f = () => {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    LF.step(Math.max(dt, 0.004));
    const L = LFArena3D.legs(c);
    if (L && c.st === 'crawl' && !LF.hatchOf(c)) out.push(L);   // (once it has hatched: it leaps out of its egg)
    if (++n < 240 && c.st !== 'gone') requestAnimationFrame(f); else ok(out);
  };
  requestAnimationFrame(f);
}), `(${FRESH})(s)`);
let slip = 0, gap = 0, minDown = 9, n = 0, lifts = 0;
const down0 = {};
for (let i = 0; i < walk.length; i++) {
  const L = walk[i];
  if (L.walking < 0.98) continue;
  n++;
  minDown = Math.min(minDown, L.down.filter(Boolean).length);
  L.tips.forEach((tp, k) => { gap = Math.max(gap, Math.hypot(tp[0] - L.feet[k][0], tp[1] - L.feet[k][1], tp[2] - L.feet[k][2])); });
  L.feet.forEach((f, k) => {
    if (L.down[k]) { if (!down0[k]) down0[k] = f; slip = Math.max(slip, Math.hypot(f[0] - down0[k][0], f[1] - down0[k][1])); }
    else { if (down0[k]) lifts++; down0[k] = null; }
  });
}
check('it walks: six legs, and it lifts its feet in turn', walk.length > 0 && walk[0].feet.length === 6 && n > 30 && lifts >= 6, { frames: walk.length, walking: n, lifts });
check('a foot on the floor stays where it was put down (no sliding)', n > 30 && slip < 0.6, { slip: +slip.toFixed(3) });
check('every leg reaches its foot (the claw\'s tip on it: no leg comes apart)', n > 30 && gap < 0.05, { gap: +gap.toFixed(4) });
check('at least three feet are on the floor at every moment (alternating tripods)', n > 30 && minDown >= 3, { minDown });

// filling with acid: brighter, and its abdomen grows
const full = [];
for (const ch of [0, 0.5, 0.95]) {
  full.push(await A.E(([ch, FRESH0]) => new Promise(ok => {
    (new Function('s', FRESH0))(9);
    LF.crawl('p', 200, LF.H * 0.62); LF.step(0.3);
    const c = LF.G.crawlers[0]; c.charge = ch;
    LF.step(0.02);
    requestAnimationFrame(() => { LF.step(0.004); const L = LFArena3D.legs(c); ok({ fill: +L.fill.toFixed(3), sac: +L.sac.toFixed(3) }); });
  }), [ch, `(${FRESH})(s)`]));
}
check('the fuller it is, the brighter its acid glows', full[0].fill < 0.05 && full[1].fill > 0.35 && full[2].fill > 0.85, full.map(f => f.fill));
check('as it fills its abdomen grows (half the game\'s swell, breathing)', full[0].sac > 0.95 && full[0].sac < 1.05 && full[1].sac > full[0].sac * 1.12 && full[2].sac > full[1].sac * 1.07, full.map(f => f.sac));

// its pictures: drawn from the model, loading at their stated sizes
const BUG = JSON.parse(fs.readFileSync(FILE, 'utf8').match(/^const BUG = (\{.*\});$/m)[1]);   // (in the game's own block: read from the page's text)
const sheet = await A.page.evaluate(`(async () => { const wh = s => new Promise(r => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.onerror = () => r(null); i.src = s; });
  return { sheet: await wh(BUGPIC), hero: await wh(CRAWLHERO), heroWant: CRAWLHEROWH }; })()`);
Object.assign(sheet, { want: [BUG.fw * BUG.cols.length, BUG.fh * BUG.rows.length], cols: BUG.cols.length });
check('the 2D sheet: 24 walking frames, two eating, its abdomen dim and glowing, from behind and in front', sheet.cols === 28 && sheet.sheet && sheet.sheet[0] === sheet.want[0] && sheet.sheet[1] === sheet.want[1], sheet);
check('the Lab\'s picture of it loads at its stated size', sheet.hero && sheet.hero[0] === sheet.heroWant[0] && sheet.hero[1] === sheet.heroWant[1], { hero: sheet.hero, want: sheet.heroWant });
check('no page errors in the 3D arena', A.errors.length === 0, A.errors.slice(0, 3));

// ---------- the 2D arena (3D off): walking up to a wall and eating it ----------
const B = await open(false);
const two = await B.E(FRESH0 => {
  (new Function('s', FRESH0))(31);
  const G = LF.G; LF.crawl('p', 200, LF.H * 0.7); LF.castWall('b', 'wall', 200, LF.H * 0.45);
  const seen = new Set();
  for (let i = 0; i < 300; i++) { LF.step(1 / 30); const c = G.crawlers[0]; if (c) seen.add(c.st); }
  return { on: LF.arena3d().on, seen: [...seen] };
}, `(${FRESH})(s)`).catch(e => ({ err: e.message }));
check('with 3D off the 2D arena draws it walking and eating, without errors', !two.err && !two.on && two.seen.includes('crawl') && two.seen.includes('feed') && B.errors.length === 0, { two, errors: B.errors.slice(0, 3) });

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
