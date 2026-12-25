// Headless checks that a thrown Salt Ninja Star or Bouncy Bomb keeps its level chip as it flies: the chip it had while it waited
// goes with it, just over it, showing its thrower's level of that card (yours and the opponent's), in the 3D arena and in the 2D
// one that stands in without WebGL (a bomb's chip has its health bar beside it). The chips are drawn over the effects (a star's trail of salt), so they stay readable. The
// checks read what the arena draws: each chip's number, where it is drawn and through which camera transform. Chrome's headless
// shell, no windows.
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import { pathToFileURL, fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
  await page.addInitScript(() => {   // every chip the arena draws: its number (white, in the chips' font), where, and through which transform
    const fill = CanvasRenderingContext2D.prototype.fillText;
    window.CHIPS = null;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...r) {
      if (window.CHIPS && this.canvas.id === 'cv' && /^900 12px/.test(this.font) && /^[1-9]$/.test(String(s))) { const m = this.getTransform(); window.CHIPS.push({ s: String(s), x, y, k: m.a, sx: m.a * x + m.c * y + m.e, sy: m.b * x + m.d * y + m.f }); }
      return fill.call(this, s, x, y, ...r);
    };
    // one frame's chips: listening starts after the game has drawn a frame (its own callback comes first) and stops after the next
    window.FRAME = () => new Promise(ok => requestAnimationFrame(() => { window.CHIPS = []; requestAnimationFrame(() => { const c = window.CHIPS; window.CHIPS = null; ok(c); }); }));
  });
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1);
    window.CLEAR = () => { const G = LF.G; G.hands = []; G.shots = []; G.crawlers = []; G.p.walls = []; G.b.walls = []; G.fx = []; for (const s of ['p', 'b']) { G[s].slots = G[s].slots.map(() => null); G[s].cool = {}; } };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

async function flying(E, mode) {
  // a star of yours waiting (level 2), then thrown, with the opponent's star (level 3) and bomb (level 4) coming the other way
  const staged = await E(async () => {
    CLEAR(); const G = LF.G, H = LF.H; G.p.lv.spear = 2; G.b.lv.spear = 3; G.b.lv.ball = 4;
    LF.castShot('p', 'spear', 120, H * 0.8); LF.step(1.2);
    const d = G.shots[0]; return { star: { x: d.x, y: d.y, staged: d.staged }, chips: await FRAME() };
  });
  const a = await E(async () => {
    const G = LF.G, H = LF.H; LF.launch('p', 0.3, -1); LF.ball('b', 280, H * 0.2, -0.2, 1); LF.shoot('b', 200, H * 0.15, 0, 1); LF.step(0.4);
    const S = () => G.shots.filter(d => !d.dead).map(d => ({ el: d.el, own: d.own, staged: !!d.staged, x: d.x, y: d.y, z: d.el === 'ball' ? LF.CARDS.ball.r : 12 }));
    const one = S(), c1 = await FRAME(); LF.step(0.15); const two = S(), c2 = await FRAME();
    const cv = document.querySelector('#cv'), c3 = document.querySelector('#cv3');
    const scr = window.LFArena3D && LFArena3D.ready && c3 ? two.map(d => { const q = LFArena3D.project(d.x, d.y, d.z), k = cv.width / c3.width; return { x: q.x * k, y: q.y * k }; }) : null;
    return { one, c1, two, c2, scr };
  });
  const sch = staged.chips.filter(c => c.s === '2');
  check(`${mode}: a star waiting to be thrown has its level chip over it, at the end of its bars`, staged.star.staged && sch.length === 1 && Math.abs(sch[0].x - staged.star.x) < 20 && sch[0].y < staged.star.y, { star: staged.star, chips: staged.chips });
  const want = { 'p spear': '2', 'b spear': '3', 'b ball': '4' };
  const match = (shots, chips) => shots.map(d => { const s = want[d.own + ' ' + d.el], c = chips.filter(q => q.s === s); return { who: d.own + ' ' + d.el, s, n: c.length, c: c[0], d, off: d.el === 'ball' ? 18 : 0 }; });   // off: a bomb's chip is the left end of chip and health bar, the pair centred over it
  const m1 = match(a.one, a.c1), m2 = match(a.two, a.c2);
  check(`${mode}: all three are in flight`, a.one.length === 3 && a.one.every(d => !d.staged), a.one);
  check(`${mode}: each flying star and bomb has one chip with its thrower's level of that card (yours 2, theirs 3 and 4)`, m1.every(q => q.n === 1) && m2.every(q => q.n === 1) && a.c1.length === 3, a.c1.map(c => c.s));
  check(`${mode}: each chip is just over its star or bomb`, m2.every(q => q.c && Math.abs(q.c.x + q.off - q.d.x) < 1.5 && q.d.y - q.c.y > (q.d.el === 'ball' ? 2 : 12) && q.d.y - q.c.y < 40), m2.map(q => ({ who: q.who, dx: q.c && +(q.c.x + q.off - q.d.x).toFixed(2), up: q.c && +(q.d.y - q.c.y).toFixed(1) })));
  check(`${mode}: the chips go with them (each moved on screen as its star or bomb flew on)`, m1.every((q, i) => q.c && m2[i].c && Math.hypot(m2[i].c.sx - q.c.sx, m2[i].c.sy - q.c.sy) > 8), m1.map((q, i) => q.c && m2[i].c && +Math.hypot(m2[i].c.sx - q.c.sx, m2[i].c.sy - q.c.sy).toFixed(1)));
  if (a.scr) check(`${mode}: on screen too, each chip is over its model (through the camera)`, m2.every((q, i) => q.c && Math.abs(q.c.sx + q.off * q.c.k - a.scr[i].x) < 30 && a.scr[i].y - q.c.sy > 8 && a.scr[i].y - q.c.sy < 110), m2.map((q, i) => q.c && { dx: Math.round(q.c.sx + q.off * q.c.k - a.scr[i].x), up: Math.round(a.scr[i].y - q.c.sy) }));
}

// ---------- the 3D arena ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.info().warmed, null, { timeout: 60000 });
  check('3D: the 3D arena is on', await E(() => LF.arena3d().on), await E(() => LF.arena3d()));
  await flying(E, '3D');
  check('no page errors (3D)', errors.length === 0, errors.join(' | '));
  await context.close();
}
// ---------- the 2D arena (without WebGL) ----------
{
  const { context, page, errors, E } = await open('');
  check('2D: the 2D arena is drawing', await E(() => !LF.arena3d().on), await E(() => LF.arena3d()));
  await flying(E, '2D');
  check('no page errors (2D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
