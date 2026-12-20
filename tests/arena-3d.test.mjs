// Headless checks for the 3D arena in a regular match: every match is a real 3D scene seen through the 15° camera, every card that
// stands on the floor is its own 3D model there (so nearer things are in front of farther ones, as the depth buffer has them), a
// thing set down is nudged to the nearest spot with room so it never overlaps another, and on a computer the game is shown at the
// size of an iPhone 17 Pro Max (phone.html). It also keeps a match smooth on the phone: the floor is drawn in 2D under the models (never
// uploaded to the GPU each frame, which in Safari stalls every frame), every model's shaders are built while the game loads (not mid-match,
// where each one is a hitch), and a frame timer can be read and shown (DEV → Frame times).
// Chrome headless shell, no windows. Usage: node tests/arena-3d.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
// Headless Chrome draws WebGL in software, so this run asks for the 3D arena itself (?a3); the other suites keep the 2D stand-in.
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = own => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
async function open(query = '', viewport = { width: 440, height: 876 }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(seed, ALL);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. a practice match: the 3D arena, the 15° camera, every standing card a model ----------
{
  const { context, page, errors, E } = await open('?a3');
  await E(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  const r0 = await E(() => { LF.step(0.6); return { a3: LF.arena3d(), cam: LF.cam.mode, deg: Math.round(LF.cam.deg) }; });
  check('a regular match is the 3D arena, seen through the 15° camera', r0.a3.on && r0.a3.drawn && !r0.a3.err && r0.cam === 'tilt' && r0.deg === 15, r0);
  check('...with the striped wall across the middle a model standing in it as the match starts', r0.a3.info.things.includes('gate'), r0.a3.info.things);
  const r = await E(() => {
    LF.reset(4242); LF.manual(true); LF.bot(false);
    const H = LF.H, G = LF.G, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
    free(); LF.battery('p', 150, H - 150); LF.battery('b', 260, 150); free(); LF.laser('p', 172, H - 172); LF.laser('b', 240, 175); free();
    LF.mirror('p', 280, H - 230); LF.mirror('b', 120, 230); free(); LF.bear('p', 90, H - 120); LF.bear('b', 320, 130); free();
    LF.hand('p', 300, H - 120); LF.hand('b', 90, 140); free(); LF.crawl('p', 200, H - 100, null); free(); LF.ball('p', 330, H - 60, 0, -1);
    LF.step(0.8);
    const n = {}; for (const k of LF.arena3d().info.things) n[k] = (n[k] || 0) + 1;
    return { n, models: LF.arena3d().info.models };
  });
  const n = r.n;
  check('each side\'s battery, laser cannon, mirror, water bear and rubber hand is a model in the scene', ['battery', 'cannon', 'mirror', 'bear', 'hand'].every(k => n[k] === 2), n);
  check('...a rubber hand with its stretchy arm and its socket, made in the scene', n.arm === 2 && n.socket === 2, n);
  check('...beside the bomb and the crawler (still in its egg)', n.egg === 1 && n.bomb === 1, n);
  check('the models are all there: bomb, star, rock, crawler, battery, cannon, mirror, hand, bear', ['bomb', 'star', 'ridge', 'crawler', 'battery', 'cannon', 'mirror', 'hand', 'bear'].every(k => r.models.includes(k)), r.models);
  const m = await E(() => {       // they move: an aimed cannon turns to its aim, a hand's fingers wriggle, a crawler set to eat a hand rides on it
    const G = LF.G;
    LF.aim('p', 0.4, -0.9); LF.step(0.5);
    const c = G.crawlers[0], h = G.hands.find(o => o.own === 'b');
    Object.assign(c, { st: 'chew', hid: h.id, t: 0.4 }); LF.step(1 / 60);
    return { charging: G.lasers.find(o => o.own === 'p').st, things: LF.arena3d().info.things.length };
  });
  check('mid-match it keeps drawing: an aimed cannon charging, a crawler up on the hand it eats', m.charging === 'charge' && m.things >= 15, m);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 2. room: a thing set down where another stands is nudged to the nearest spot clear of it ----------
{
  const { context, errors, E } = await open('?frame=0');
  await E(() => { LF.showScr('arena'); LF.reset(5); LF.manual(true); LF.bot(false); });
  const r = await E(() => {
    const H = LF.H, G = LF.G, free = () => { G.p.slots = G.p.slots.map(() => null); };
    free(); LF.battery('p', 150, H - 160); free(); LF.laser('p', 150, H - 160);   // right on the battery
    free(); LF.mirror('p', 280, H - 200); free(); LF.hand('p', 280, H - 200);       // right on the mirror
    free(); LF.bear('p', 150, H - 160);                                               // right on the cannon and battery
    const b = G.cells[0], c = G.lasers[0], m = G.mirrors[0], h = G.hands[0], w = G.bears[0];
    return { b: [b.x, b.y, b.r], c: c && [c.x, c.y], m: m && [m.x, m.y, m.w], h: h && [h.x, h.y], w: w && [w.x, w.y] };
  });
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  check('a laser cannon drawn on its battery is set down beside it, clear of it', r.c && d(r.c, r.b) >= 26, r);
  check('...still inside that battery\'s ring, so it charges', r.c && d(r.c, r.b) <= r.b[2], r);
  check('a rubber hand drawn on a mirror is set down clear of it', r.h && (Math.abs(r.h[1] - r.m[1]) > 20 || Math.abs(r.h[0] - r.m[0]) > r.m[2] / 2 + 15), r);
  check('a water bear drawn on both is set down clear of each', r.w && d(r.w, r.b) >= 24 && d(r.w, r.c) >= 24, r);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. on a computer: the iPhone frame ----------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 1080 }, deviceScaleFactor: 1 });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(() => { if (window.top === window) Object.defineProperty(navigator, 'webdriver', { get: () => false }); });   // as a person's browser, at the top
  await context.addInitScript(seed, ALL);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(FILE).href + '?dev=1');
  await page.waitForTimeout(1500);
  const f = page.frames().find(x => x !== page.mainFrame());
  const r = { url: page.url().split('/').pop(), frame: !!f };
  if (f) Object.assign(r, await f.evaluate(() => ({ vw: innerWidth, vh: innerHeight, game: !!window.LF })));
  check('on a computer the game opens in the iPhone frame (phone.html), its query kept', r.url === 'phone.html?dev=1' && r.frame, r);
  check('...the game inside it at an iPhone 17 Pro Max\'s size, between its safe areas (440 x 876)', r.vw === 440 && r.vh === 876 && r.game, r);
  await page.goto(pathToFileURL(FILE).href + '?frame=0');
  await page.waitForTimeout(600);
  check('?frame=0 opts out: the game fills the window', /index\.html\?frame=0$/.test(page.url()), page.url().split('/').pop());
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 4. smooth on the phone: the floor in 2D under the models, every shader built before the match, a frame timer ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.ready && LFArena3D.info().warmed, null, { timeout: 180000 });
  const w0 = await E(() => LFArena3D.info());
  check('as soon as the models are in, every one\'s shaders are built, while the game is still in its menus', w0.warmed && w0.programs >= 20, { warmed: w0.warmed, programs: w0.programs });
  await E(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.perf.set(true); });
  await page.waitForFunction(() => !LF.nap.on && LF.arena3d().drawn); await page.waitForTimeout(400);   // (it slept under Home: its first picture is drawn)
  const r = await E(() => {
    const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); }, p0 = LFArena3D.info().programs;
    const put = (s, k, x, y) => { free(); LF.cast(s, k, x, H * y); LF.step(0.3); };
    put('p', 'battery', 90, 0.78); put('b', 'laser', 290, 0.27); put('p', 'mirror', 280, 0.66); put('b', 'hand', 80, 0.2); put('p', 'bear', 200, 0.86); LF.send('p', 0.2, -1);
    put('b', 'crawler', 200, 0.3); put('p', 'wall', 200, 0.6); put('p', 'ball', 250, 0.85); LF.launch('p', 0.1, -1); put('p', 'spear', 150, 0.85); LF.launch('p', 0, -1);
    LF.step(2.5);
    const f0 = document.getElementById('cv0'), f3 = document.getElementById('cv3'), g = f0.getContext('2d'), P = LF.toScreen(60, H * 0.45), d = window.devicePixelRatio || 1;   // a plain tile, off the middle line and clear of the cards
    const px = Array.from(g.getImageData(Math.round(P.x * d), Math.round(P.y * d), 1, 1).data), i = LFArena3D.info();
    const S = LF.toScreen(12, H * 0.06), corner = Array.from(g.getImageData(Math.round(S.x * d), Math.round(S.y * d), 1, 1).data);   // a tile in the far left corner
    return { more: i.programs - p0, floorPic: i.floorPic, under: !!(f0 && f3 && f0.compareDocumentPosition(f3) & Node.DOCUMENT_POSITION_FOLLOWING), size: [f0.width, f0.height, f3.width, f3.height], px, corner, pic: LF.arenaPic, painted: LFArena3D.room.info().painted, id: LF.arenaKit().cfg.floor, live: i.live };
  });
  check('a match with every card in it builds no new shaders, bar the odd shadow one (none of them is built mid-match)', r.more <= 1, r);
  check('the floor is drawn on its own 2D canvas under the 3D one, the same size, and the 3D floor has no picture to upload', r.under && !r.floorPic && r.size[0] === r.size[2] && r.size[1] === r.size[3], r);
  check('...and it shows the board: a light tile, as the floor is drawn', r.px[3] === 255 && r.px[0] > 170 && r.px[1] > 170 && r.px[2] > 170, r.px);
  check('the floor is the owner\'s lab tile picture, plain grey to its corners (no splats on it)', r.pic && r.id === 'lab-tile' && r.painted && r.painted[1] === r.painted[0] * 2 && Math.max(...r.corner.slice(0, 3)) - Math.min(...r.corner.slice(0, 3)) < 25 && r.corner[0] > 60, { pic: r.pic, id: r.id, painted: r.painted, corner: r.corner });
  const fp = await E(() => {       // the room and its bare floor: one picture, made once for the camera; each frame lays it, then what lies on the floor
    const g = document.getElementById('cv0').getContext('2d'), d0 = g.drawImage, seen = [];
    g.drawImage = function (...a) { seen[seen.length - 1].push(a[0]); return d0.apply(this, a); };
    const frame = () => { seen.push([]); LF.pixels(0, 0, 1, 1); return seen[seen.length - 1]; };
    frame(); const pic = frame()[0], pg = pic.getContext('2d'), ops = ['drawImage', 'fillRect', 'fill', 'stroke', 'putImageData', 'clearRect'];
    let into = 0; ops.forEach(k => { const f = pg[k]; pg[k] = function (...x) { into++; return f.apply(this, x); }; });
    for (let k = 0; k < 4; k++) frame();
    ops.forEach(k => delete pg[k]); delete g.drawImage;
    const b = seen[seen.length - 1];
    return { whole: pic.width === g.canvas.width && pic.height === g.canvas.height, laid: b[0] === pic, into, strips: b.filter(x => x !== pic).length };
  });
  check('the room and its bare floor are one picture, made once for the camera: each frame lays it, then what lies on the floor in a few strips', fp.whole && fp.laid && fp.into === 0 && fp.strips > 20 && fp.strips < 300, fp);
  const pf = await E(async () => { await new Promise(ok => { let n = 0; const f = () => ++n < 30 ? requestAnimationFrame(f) : ok(); requestAnimationFrame(f); }); return LF.perf.sum(); });
  check('the frame timer counts frames and times each stage of the 3D frame (floor, things, 3D, overlay)', pf.frames >= 20 && pf.fps > 0 && ['floor', 'things', 'gl', 'over'].every(k => pf.stages[k] && pf.stages[k].avg >= 0), { frames: pf.frames, fps: pf.fps, stages: pf.stages });
  await E(() => LF.perf.set(false));
  // the window's light: what stands in its sunny patches on the floor is lit brighter by them, what stands in the shade is not
  const sun = await E(() => {
    LF.reset(4, true); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0;
    const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
    const put = (s, k, x, y) => { free(); LF.cast(s, k, x, H * y); LF.step(0.2); };
    put('b', 'hand', 75, 0.2); put('b', 'hand', 300, 0.3); LF.step(0.6);
    const d = window.devicePixelRatio || 1, hands = G.hands.filter(h => h.own === 'b').map(h => [Math.round(h.x), Math.round(h.y)]), w = Math.round(40 * d);
    const grab = () => hands.map(([x, y]) => { const p = LF.toScreen(x, y + 14); return LF.pixels(Math.round(p.x * d - w / 2), Math.round(p.y * d - w / 2), w, w); });
    const on = grab(), k = LFArena3D.sunK; LFArena3D.sunK = 0; const off = grab(); LFArena3D.sunK = k;
    const brighter = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i] + a[i + 1] + a[i + 2] - b[i] - b[i + 1] - b[i + 2] > 24) n++; return n; };
    return { hands, sunny: brighter(on[0], off[0]), shade: brighter(on[1], off[1]), k };
  });
  check('a rubber hand in the window\'s sunny patch is lit brighter by it, one in the shade is not', sun.k > 0 && sun.sunny > 40 && sun.shade === 0, sun);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
