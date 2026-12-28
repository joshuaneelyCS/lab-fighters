// Headless checks for the Salt Ninja Star's summon, throw and impact (SALTSUMMON, SALTTHROW and SALTHIT, made by
// tools/sound_embed.py). Drawn, a star forms out of salt crystals in the air for FORM seconds (no star yet, no rings) while
// its summon sound plays, then snaps together; thrown (even while it is still forming: it forms at once) its throw sound
// plays; whatever it hits (the far end, a wall, the arena's edge) its impact sound plays, and a crawler reaching an end
// doesn't. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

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

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(ob => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });

// ---------- 1. the three sounds ----------
const snd = await page.evaluate(async () => {
  for (let i = 0; i < 200; i++) { const s = LF.sounds(); if (s.summon && s.throw && s.hit) break; await new Promise(r => setTimeout(r, 50)); }
  const one = b => b && { ch: b.numberOfChannels, dur: +b.duration.toFixed(2) }, s = LF.sounds();
  return { summon: one(s.summon), throw: one(s.throw), hit: one(s.hit) };
});
check('the summon sound decodes from the page: stereo, about 1.6 s (its near-silent lead-in trimmed: it starts as you finish drawing)', snd.summon && snd.summon.ch === 2 && Math.abs(snd.summon.dur - 1.6) < 0.08, snd.summon);
check('the throw sound decodes too: stereo, about 1.8 s', snd.throw && snd.throw.ch === 2 && Math.abs(snd.throw.dur - 1.8) < 0.08, snd.throw);
check('the impact sound decodes too: stereo, about 1.15 s', snd.hit && snd.hit.ch === 2 && Math.abs(snd.hit.dur - 1.15) < 0.08, snd.hit);

// a quiet practice board, the clock in the test's hands
await page.evaluate(() => {
  LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.step(0.1);
  window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
  window.STEPS = (sec, until) => { for (let t = 0; t < sec; t += 1 / 60) { LF.step(1 / 60); if (until && until()) return true; } return false; };
});
const salts = () => page.evaluate(() => LF.salts);

// ---------- 2. summoned: crystals in the air, then the star ----------
let s0 = await salts();
const form = await page.evaluate(() => {
  FREE(); const H = LF.H; LF.cast('p', 'spear', 200, H * 0.74); const d = LF.G.shots[LF.G.shots.length - 1];
  STEPS(0.3); const mid = { forming: LF.forming(d), formed: !!d.formed };
  STEPS(LF.FORM - 0.3 + 0.05); const end = { forming: LF.forming(d), formed: !!d.formed, staged: d.staged };
  return { FORM: LF.FORM, mid, end };
});
await sleep(100);
let s1 = await salts();
check('drawing a star plays its summon sound, once', s1.summon === s0.summon + 1 && s1.throw === s0.throw && s1.hit === s0.hit, { before: s0, after: s1 });
check(`it forms out of the air for a moment (${form.FORM} s): still forming at 0.3 s`, form.mid.forming && !form.mid.formed, form.mid);
check('...then it has formed, and waits to be thrown', !form.end.forming && form.end.formed && form.end.staged, form.end);

// the flat board draws it too: crystals (salt blue) out round the spot while it forms, gone once it has
const px = await page.evaluate(() => {
  const H = LF.H, c = document.getElementById('cv'), g = c.getContext('2d'), dpr = devicePixelRatio;
  const blue = (x, y, r0, r1) => {   // salt-coloured pixels in a ring round (x, y), board units
    const P = LF.toScreen(x, y), R = r1 * dpr * 1.2, d = g.getImageData(Math.round(P.x * dpr - R), Math.round(P.y * dpr - R), Math.round(R * 2), Math.round(R * 2)).data, W = Math.round(R * 2);
    let n = 0; for (let i = 0; i < d.length; i += 4) { const k = i / 4, dx = k % W - R, dy = Math.floor(k / W) - R, q = Math.hypot(dx, dy) / dpr; if (q < r0 || q > r1 * 1.2) continue; const [r, gg, b] = [d[i], d[i + 1], d[i + 2]]; if (b > r + 25 && b > 120 && r < 200) n++; }
    return n;
  };
  FREE(); LF.G.shots = []; LF.cast('p', 'spear', 120, H * 0.7); const d = LF.G.shots[LF.G.shots.length - 1];
  STEPS(0.2); const forming = blue(d.x, d.y - 20, 26, 60);
  STEPS(1.2); const formed = blue(d.x, d.y - 20, 26, 60);
  return { forming, formed };
});
check('...drawn: its salt crystals out in the air round the spot while it forms, none once it has', px.forming > 40 && px.formed < px.forming / 4, px);

// ---------- 3. thrown ----------
s0 = await salts();
const early = await page.evaluate(() => {
  FREE(); LF.G.shots = []; const H = LF.H; LF.cast('p', 'spear', 200, H * 0.74); const d = LF.G.shots[LF.G.shots.length - 1];
  STEPS(0.2); const was = LF.forming(d), ok = LF.launch('p', 0, -1);
  return { was, ok, now: LF.forming(d), formed: !!d.formed, flying: !d.staged };
});
await sleep(100);
s1 = await salts();
check('thrown while still forming: it forms at once and flies', early.was && early.ok && !early.now && early.formed && early.flying, early);
check('...and its throw sound plays, once', s1.throw === s0.throw + 1, { before: s0, after: s1 });

// ---------- 4. hitting things ----------
const hitOf = async (name, setup, what, sec = 6) => {
  await page.evaluate(() => { FREE(); LF.G.shots = []; LF.G.p.walls = []; LF.G.b.walls = []; LF.G.crawlers = []; });
  await sleep(120);
  const a = await salts();
  const r = await page.evaluate(({ setup, what, sec }) => { const G = LF.G, H = LF.H, n0 = G.log.length; new Function('G', 'H', setup)(G, H); const got = STEPS(sec, () => G.log.slice(n0).some(e => e.type === what)); return { got, log: G.log.slice(n0).map(e => e.type).filter(t => t !== 'stage') }; }, { setup, what, sec });
  await sleep(120);
  const b = await salts();
  return { r, a, b };
};
let h = await hitOf('end', "LF.cast('p', 'spear', 200, H * 0.74); LF.step(1); LF.launch('p', 0, -1);", 'hit');
check('a star reaching the far end plays its impact sound, once', h.r.got && h.b.hit === h.a.hit + 1, { log: h.r.log, before: h.a.hit, after: h.b.hit });
h = await hitOf('wall', "LF.cast('b', 'wall', 200, H * 0.3); FREE(); LF.cast('p', 'spear', 200, H * 0.74); LF.step(1); LF.launch('p', 0, -1);", 'block');
check('a star hitting a wall plays it', h.r.got && h.b.hit === h.a.hit + 1, { log: h.r.log, before: h.a.hit, after: h.b.hit });
h = await hitOf('edge', "LF.cast('p', 'spear', 200, H * 0.74); LF.step(1); LF.launch('p', -1, -0.15);", 'crack');
check('a star shattering on the arena\'s edge plays it', h.r.got && h.b.hit === h.a.hit + 1, { log: h.r.log, before: h.a.hit, after: h.b.hit });
h = await hitOf('crawler', "LF.crawl('p', 200, H * 0.56, [0, -1]);", 'arrive', 40);
check('a crawler reaching the far end doesn\'t (only the star\'s hits do)', h.r.got && h.b.hit === h.a.hit, { log: h.r.log, before: h.a.hit, after: h.b.hit });

// ---------- 5. the opponent's ----------
s0 = await salts();
await page.evaluate(() => { FREE(); LF.G.shots = []; LF.cast('b', 'spear', 200, LF.H * 0.26); STEPS(1); LF.launch('b', 0, 1); STEPS(0.2); });
await sleep(100);
s1 = await salts();
check('the opponent\'s star sounds the same: its summon and its throw', s1.summon === s0.summon + 1 && s1.throw === s0.throw + 1, { before: s0, after: s1 });

check('no page errors', errors.length === 0, errors.join(' | '));
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
