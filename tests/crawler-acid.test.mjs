// Headless checks for the acid an Acid Crawler always carries. Broken by a star or a bomb, one that has eaten nothing still bursts into a
// little acid (CARDS.crawler.spill of a full one's), and the more it has eaten the bigger the pool, the longer it lasts and the bigger the
// burst looks and shakes. The small pool is acid like any other: it melts walls it touches and none can stand in it until it fades. A laser
// and a shock still leave none, and reaching the far end empty is still just a bite. No windows.
// Usage: node tests/crawler-acid.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html'), URL_ = pathToFileURL(path.resolve(FILE)).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [], E = (fn, arg) => page.evaluate(fn, arg);
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(ob => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });
await E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
await E(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 30000 });
await E(() => {
  LF.manual(true); LF.bot(false);
  window.FRESH = () => { LF.reset(4242, false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; LF.step(0.1); return G; };
  window.BREAK = (ch, el = 'star', side = 'b') => {   // a crawler that has eaten ch of a wall, broken by the other side's star or bomb
    const G = FRESH(), foe = side === 'b' ? 'p' : 'b', y = LF.H * (side === 'b' ? 0.32 : 0.68);
    LF.crawl(side, 110, y); const c = G.crawlers[0]; c.charge = ch; c.hp = 20;   // (worn, so one star breaks it)
    (el === 'ball' ? LF.ball : LF.shoot)(foe, 110, LF.H * (side === 'b' ? 0.75 : 0.25), 0, side === 'b' ? -1 : 1);
    let t = 0; while (c.st !== 'gone' && t < 4) { LF.step(1 / 120); t += 1 / 120; }
    const a = G.acids[0] || null, p = G.log.find(e => e.type === 'pop');
    return { n: G.acids.length, r: a && +a.r.toFixed(1), zone: a && +a.zone.toFixed(2), own: a && a.own, gone: c.st === 'gone', charge: p && p.charge, text: G.texts.map(x => x.s), shake: +G.shake.toFixed(2), drops: G.fx.filter(q => q.kind === 'drop').length, shots: G.shots.length };
  };
});
const K = await E(() => LF.CARDS.crawler);
const [e0, half, most] = await E(() => [0, 0.5, 0.95].map(ch => BREAK(ch)));
check('a crawler that has eaten nothing, broken by a star, bursts into a little acid: "Popped!"', e0.gone && e0.n === 1 && e0.own === 'b' && e0.charge === 0 && e0.text.includes('Popped!') && e0.shots === 1, e0);
check('...well short of a full one\'s, and there long enough to see', e0.r < K.radius * 0.65 && e0.r > K.radius * 0.45 && e0.zone >= 1.5 && e0.zone < K.zone * 0.3, { r: e0.r, full: K.radius, zone: e0.zone, fullZone: K.zone });
check('the more it has eaten, the bigger its pool, the longer it lasts', e0.r < half.r - 8 && half.r < most.r - 8 && most.r <= K.radius && e0.zone < half.zone && half.zone < most.zone && most.zone <= K.zone, [e0, half, most].map(q => [q.r, q.zone]));
check('...and the bigger its burst: more acid thrown, a harder shake', e0.drops < half.drops && half.drops < most.drops && e0.shake < half.shake && half.shake < most.shake, [e0, half, most].map(q => [q.drops, q.shake]));
const [bomb, mine] = await E(() => [BREAK(0, 'ball'), BREAK(0, 'star', 'p')]);
check('a bomb breaking an empty one leaves the same small pool', bomb.gone && bomb.n === 1 && bomb.r === e0.r && bomb.text.includes('Popped!'), bomb);
check('yours do it too: their star, your acid', mine.gone && mine.n === 1 && mine.own === 'p' && mine.r === e0.r, mine);
const wall = await E(() => {   // broken right by a wall, and well away from it
  const go = y => { const G = FRESH(), H = LF.H; LF.cast('b', 'wall', 110, H * 0.3); LF.step(1.2); const w = G.b.walls[0], n = G.b.walls.length; LF.crawl('p', 110, w.y + y); const c = G.crawlers[0]; c.y = w.y + y; c.hp = 20;
    LF.shoot('b', 110, w.y + y - 22, 0, 1); let t = 0; while (c.st !== 'gone' && t < 2) { LF.step(1 / 120); t += 1 / 120; } return { n, gone: c.st === 'gone', left: G.b.walls.length, melted: G.log.some(e => e.type === 'dissolve') }; };
  return { near: go(30), far: go(90) };
});
check('its little acid melts a wall it touches, and leaves one further off alone', wall.near.n === 1 && wall.near.gone && wall.near.left === 0 && wall.near.melted && wall.far.n === 1 && wall.far.gone && wall.far.left === 1 && !wall.far.melted, wall);
const stand = await E(() => {
  BREAK(0); const G = LF.G, a = G.acids[0], at = () => { G.b.slots = G.b.slots.map(() => null); const n = G.b.walls.length; LF.cast('b', 'wall', a.x, a.y); return G.b.walls.length > n; };
  const early = at(); LF.step(a.zone + 0.1); return { early, faded: G.acids.length === 0, later: at() };
});
check('no wall can stand in it until it fades, then one can', !stand.early && stand.faded && stand.later, stand);
const none = await E(() => {   // a laser beam, and reaching the end
  const o = {}, H = LF.H; let G = FRESH();
  LF.battery('p', 245, H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.laser('p', 200, H * 0.75); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge - 0.5); LF.crawl('b', 200, H * 0.3); let t = 0; while (G.crawlers.length && t < 6) { LF.step(0.05); t += 0.05; } o.beam = { left: G.crawlers.length, acids: G.acids.length, how: G.log.filter(e => ['zap', 'pop'].includes(e.type)).map(e => e.type).join() };
  G = FRESH(); LF.crawl('p', 100, H * 0.12); t = 0; const hp = G.b.hp; while (G.crawlers.length && t < 8) { LF.step(0.05); t += 0.05; } o.end = { acids: G.acids.length, hurt: hp - G.b.hp, dmg: (G.log.find(e => e.type === 'arrive') || {}).dmg };
  return o;
});
check('a laser still vaporizes it, with no acid left', none.beam.left === 0 && none.beam.acids === 0 && none.beam.how === 'zap', none.beam);
check('reaching the far end empty, it still only bites', none.end.acids === 0 && none.end.dmg === K.bite && none.end.hurt === K.bite, none.end);
check('no errors', errors.length === 0, errors.join(' | '));

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
