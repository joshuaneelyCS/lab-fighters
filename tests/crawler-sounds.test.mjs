// Headless checks for the Acid Crawler's walking and eating sounds (the owner's Crawler Walk and Crawler Eating Silica). Walking, its feet patter
// round and round without a seam, in step with its legs, from where it is on the board, and stop when it does. Eating, it crunches harder and
// harder, coming to a head as the last of its meal goes; an eaten wall crumbles with the sound. Killed, its meal taken from under it, the game
// standing still or muted, it stops short. The game's own clock runs with the sound's here. No windows.
// Usage: node tests/crawler-sounds.test.mjs [path/to/index.html]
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
async function open(three) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
  await page.goto(URL_ + (three ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(three => LF.scr === 'arena' && (!three || LF.arena3d().on), three, { timeout: 60000 });
  await page.waitForFunction(() => { const s = LF.sounds(); return s.hatch && s.cwalk && s.ceat; }, null, { timeout: 15000 });   // (unlocks the audio, as a touch would)
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false);
    window.FRESH = () => { LF.reset(4242, false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; LF.step(0.1); };
    window.DRAWN = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.HATCHUP = (s = 'p') => { FRESH(); window.T0 = LF.G.t; LF.cast(s, 'crawler', 200, LF.H * (s === 'p' ? 0.72 : 0.28)); return LF.G.crawlers[0]; };
    window.PLAY = (until, max = 12) => new Promise(ok => {   // the game at its own speed, as the audio plays, until something happens
      let last = performance.now(), t = 0; const f = () => { const now = performance.now(), d = Math.min(0.05, (now - last) / 1000); last = now; t += d; const n0 = LF.G.t; LF.step(Math.max(d, 1 / 60)); if (until(t) || t > max) ok(+t.toFixed(2)); else requestAnimationFrame(f); }; requestAnimationFrame(f); });
    window.TO = t => { let k = T0 + t - LF.G.t; while (k > 1e-6) { const d = Math.min(1 / 60, k); LF.step(d); k -= d; } };
    window.SEEN = () => { const T = LF.things3d(); return { egg: T.filter(q => q.m === 'egg').length, crawler: T.filter(q => q.m === 'crawler').length }; };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

const A = await open(false), E = A.E;

// ---------- 1. the recordings ----------
const K = await E(() => ({ LOOP: LF.CRAWLLOOP, PAT: LF.CRAWLPAT, END: LF.EATEND, feed: LF.CARDS.crawler.feed, climb: LF.CARDS.crawler.climb, chew: LF.CARDS.crawler.chew, sip: LF.CARDS.crawler.sip }));
const R = await E(async () => ({ walk: await LF.smpEnv('cwalk', 0.005), eat: await LF.smpEnv('ceat', 0.01) })), db = v => 20 * Math.log10(v + 1e-6);
const seg = (s, a, n) => s.rms.slice(Math.round(a / s.dt), Math.round(a / s.dt) + n), mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const seam = await E(() => { const b = LF.sounds().cwalk, a = b.getChannelData(0), r = b.sampleRate, n = Math.round(0.08 * r), p = Math.round(0.05 * r), q = p + Math.round(LF.CRAWLLOOP * r);
  let xy = 0, xx = 0, yy = 0; for (let i = 0; i < n; i++) { xy += a[p + i] * a[q + i]; xx += a[p + i] ** 2; yy += a[q + i] ** 2; } return xy / Math.sqrt(xx * yy); });   // (1: the very same sound)
check('the walk goes round without a seam: past its end is its start again, the same sound', R.walk.dur >= K.LOOP + 0.12 && seam > 0.9, { seam: +seam.toFixed(2), dur: R.walk.dur, loop: K.LOOP });
const halves = Array.from({ length: 10 }, (_, i) => mean(seg(R.walk, 0.05 + i * K.LOOP / 10, Math.round(K.LOOP / 10 / R.walk.dt)))), q = halves.map(db);
check('...and keeps an even patter all the way', Math.max(...q) - Math.min(...q) < 9, q.map(v => +v.toFixed(1)));
const low = await E(async () => { const S = await LF.smpEnv('ceat', 0.02); return S.zc.map((z, i) => S.rms[i] > 0.02 ? z : null); });
const zc = (a, b) => { const v = low.slice(Math.round(a / 0.02), Math.round(b / 0.02)).filter(x => x != null); return mean(v); };
check('eating: the crunching, bright, gives way to the wall crumbling, low, right at EATEND', zc(K.END - 0.5, K.END - 0.04) > zc(K.END + 0.02, K.END + 0.4) * 1.5 && K.END > K.climb + K.feed, { crunch: Math.round(zc(K.END - 0.5, K.END - 0.04)), crumble: Math.round(zc(K.END + 0.02, K.END + 0.4)) });

// ---------- 2. walking ----------
const w = await E(async () => {
  const o = {}, c = HATCHUP(); await PLAY(t => t > 0.5); o.idle = LF.crawlSnds.walks;
  LF.sendCrawl('p', 0.3, -0.95); const n0 = LF.crawlSnds.n[0]; await PLAY(t => t > 0.4); const a = LF.crawlSnds; o.go = { walks: a.walks, n: a.n[0] - n0, rate: a.rate[0], ear: a.ears[0] };
  const x0 = c.x, y0 = c.y, w0 = c.walk, t0 = LF.G.t; await PLAY(t => t > 2); const b = LF.crawlSnds; o.on = { walks: b.walks, n: b.n[0] - n0, ear: b.ears[0], x: c.x - x0, y: c.y - y0 }; o.steps = (c.walk - w0) / (LF.G.t - t0) / LF.CARDS.crawler.stride * 2;
  await new Promise(r => setTimeout(r, 50)); for (let i = 0; i < 20; i++) { LF.step(0); await new Promise(r => setTimeout(r, 20)); } o.still = LF.crawlSnds.walks;
  await PLAY(t => t > 0.2); o.again = LF.crawlSnds.walks; LF.G.crawlers.forEach(q => q.st = 'gone'); LF.G.crawlers = []; LF.step(1 / 60); o.gone = LF.crawlSnds.walks;
  FRESH(); LF.crawl('p', 120, LF.H * 0.75); LF.crawl('b', 280, LF.H * 0.25); LF.G.p.slots = LF.G.p.slots.map(() => null); await PLAY(t => t > 0.6); o.two = LF.crawlSnds.walks;
  return o;
});
check('waiting to be sent it makes no footsteps; sent, its feet patter, one sound going on and on', w.idle === 0 && w.go.walks === 1 && w.go.n === 1 && w.on.walks === 1 && w.on.n === 1, w);
check('in step with its legs: as many footsteps a second heard as its legs take', Math.abs(w.go.rate * K.PAT - w.steps) < 0.8, { heard: +(w.go.rate * K.PAT).toFixed(1), taken: +w.steps.toFixed(1) });
check('heard from where it is: further right and further off as it goes', w.on.x > 5 && w.on.y < -20 && w.on.ear[0] > w.go.ear[0] && w.on.ear[1] < w.go.ear[1], { from: w.go.ear, to: w.on.ear });
check('while the game stands still so do its feet; they go on with it, and stop when it is gone', w.still === 0 && w.again === 1 && w.gone === 0, w);
check('two of them walking are two walks', w.two === 2, w.two);

// ---------- 3. eating a wall ----------
const e = await E(async () => {
  const o = {}, wall = () => { FRESH(); LF.castWall('b', 'wall', 200, LF.H * 0.4); LF.step(1.6); const w = LF.G.b.walls[0]; w.hp = w.max; LF.G.p.slots = LF.G.p.slots.map(() => null); LF.crawl('p', 200, LF.H * 0.4 + 90); return w; };
  let w = wall(), c = LF.G.crawlers[0]; const a0 = LF.crawlSnds.ate, n0 = LF.crawlSnds.n[1];
  await PLAY(() => c.st === 'climb' || c.st === 'feed'); await PLAY(t => t > 0.3); const a = LF.crawlSnds; o.start = { st: c.st, walks: a.walks, eats: a.eats, left: LF.eatLeft(c), n: a.n[1] - n0 };
  await PLAY(() => c.st === 'gone', 8); o.end = { st: c.st, ate: LF.crawlSnds.ate - a0, off: LF.crawlSnds.off, put: LF.crawlSnds.put, walls: LF.G.b.walls.length, n: LF.crawlSnds.n[1] - n0 };
  w = wall(); c = LF.G.crawlers[0]; const a1 = LF.crawlSnds.ate; await PLAY(() => c.st === 'feed', 8); await PLAY(t => t > 0.4); const mid = LF.crawlSnds.eats.length; LF.G.b.walls = []; LF.step(1 / 60); LF.step(1 / 60); o.taken = { mid, eats: LF.crawlSnds.eats.length, ate: LF.crawlSnds.ate - a1 };
  w = wall(); c = LF.G.crawlers[0]; w.hp = w.max * 0.4; const a2 = LF.crawlSnds.ate; await PLAY(() => c.st === 'feed', 8); await PLAY(() => c.st !== 'feed', 8); o.small = { st: c.st, ate: LF.crawlSnds.ate - a2, off: LF.crawlSnds.off, walks: (await PLAY(t => t > 0.3), LF.crawlSnds.walks) };
  w = wall(); c = LF.G.crawlers[0]; const a3 = LF.crawlSnds.ate; await PLAY(() => c.st === 'feed', 8); await PLAY(t => t > 0.4); c.st = 'gone'; LF.step(1 / 60); o.killed = { eats: LF.crawlSnds.eats.length, ate: LF.crawlSnds.ate - a3 };
  FRESH(); LF.battery('b', 200, LF.H * 0.4); LF.step(1); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.crawl('p', 200, LF.H * 0.4 + 60); c = LF.G.crawlers[0]; const a4 = LF.crawlSnds.ate; await PLAY(() => c.st === 'cell', 6); await PLAY(t => t > 0.4); const cell = LF.crawlSnds.eats; await PLAY(() => c.st !== 'cell', 6); await PLAY(t => t > 0.15); o.cell = { st: c.st, cell, after: LF.crawlSnds.eats.length, walks: LF.crawlSnds.walks, ate: LF.crawlSnds.ate - a4 };
  return o;
});
check('at a wall its footsteps stop and it starts to crunch, once, set to come to a head as the wall goes', e.start.walks === 0 && e.start.eats.length === 1 && e.start.n === 1 && Math.abs(K.END - e.start.eats[0] - e.start.left) < 0.12, e.start);
check('the wall gives way right on the sound\'s crumble', e.end.st === 'gone' && e.end.walls === 0 && e.end.ate === 1 && (Math.abs(e.end.off) < 0.09 || e.end.n === 2), e.end);
check('a wall with less left is eaten sooner, and its sound still ends with it; then on it walks', e.small.ate === 1 && Math.abs(e.small.off) < 0.2 && e.small.st === 'crawl' && e.small.walks === 1, e.small);
check('its wall broken under it, or it killed as it eats: the crunching stops, with no crumble', e.taken.mid === 1 && e.taken.eats === 0 && e.taken.ate === 0 && e.killed.eats === 0 && e.killed.ate === 0, [e.taken, e.killed]);
check('eating a battery it crunches too, and stops as it walks on', e.cell.cell.length === 1 && e.cell.after === 0 && e.cell.walks === 1 && e.cell.ate === 0, e.cell);
check('no page errors', A.errors.length === 0, A.errors.slice(0, 3));
// ---------- killed: its dying sound, and its sac over it ----------
{
  const r = await E(async () => {
    const o = {}, H = LF.H, wait = ms => new Promise(r => setTimeout(r, ms));
    const go = async f => { await wait(120); FRESH(); const a = LF.crawlDies; f(LF.G); await wait(60); const b = LF.crawlDies; return { die: b.die - a.die, pop: b.pop - a.pop, mid: b.mid - a.mid, full: b.full - a.full, left: LF.G.crawlers.filter(c => c.st !== 'gone').length }; };
    const run = (until, max = 8) => { let t = 0; while (!until() && t < max) { LF.step(1 / 60); t += 1 / 60; } };
    const hit = (ch, el = 'shoot', hp = 0) => go(G => { LF.crawl('b', 110, H * 0.32); const c = G.crawlers[0]; c.charge = ch; if (hp) c.hp = hp; LF[el]('p', 110, H * 0.75, 0, -1); run(() => c.st === 'gone' || c.hits, 4); });
    o.empty = await hit(0); o.third = await hit(0.33); o.more = await hit(0.4); o.two = await hit(0.66); o.over = await hit(0.72); o.nearly = await hit(0.95); o.bomb = await hit(0, 'ball', 15); o.hurt = await hit(0, 'ball');
    o.laser = await go(G => { LF.battery('p', 245, H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.laser('p', 200, H * 0.75); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge - 0.5); LF.crawl('b', 200, H * 0.3); run(() => !G.crawlers.length); });
    o.bite = await go(G => { LF.crawl('p', 100, H * 0.5); G.crawlers[0].y = H * 0.1; run(() => !G.crawlers.length); });
    o.eaten = await go(G => { LF.cast('b', 'wall', 110, H * 0.3); LF.step(1); const w = G.b.walls[0]; LF.crawl('p', 110, H * 0.6); G.crawlers[0].y = w.y + 30; run(() => !G.crawlers.length, 10); });
    return o;
  }), is = (q, die, pop, full, mid = 0) => q.die === die && q.pop === pop && q.mid === mid && q.full === full && q.left === 0;
  check('a star kills one that has eaten nothing: its dying sound, with the small pop over it', is(r.empty, 1, 1, 0), r.empty);
  check('...the same up to a third full; from there to two thirds, the medium pop instead', is(r.third, 1, 1, 0) && is(r.more, 1, 0, 0, 1) && is(r.two, 1, 0, 0, 1), [r.third, r.more, r.two]);
  check('...and fuller than that, the big one', is(r.over, 1, 0, 1) && is(r.nearly, 1, 0, 1), [r.over, r.nearly]);
  check('a bomb kills a worn one: the same; one that only hurts it, none of them', is(r.bomb, 1, 1, 0) && r.hurt.left === 1 && !r.hurt.die && !r.hurt.pop && !r.hurt.mid && !r.hurt.full, [r.bomb, r.hurt]);
  check('a laser kills it: its dying sound, and no pop (it leaves no acid)', is(r.laser, 1, 0, 0), r.laser);
  check('it reaches the far end empty and bursts, or eats a whole wall and blows up: nothing killed it, so no dying sound, only the small pop and the big one', is(r.bite, 0, 1, 0) && is(r.eaten, 0, 0, 1), [r.bite, r.eaten]);
  const S = await E(async () => ({ die: await LF.smpEnv('cdie', 0.01), pop: await LF.smpEnv('csac1', 0.01), mid: await LF.smpEnv('csac2', 0.01), full: await LF.smpEnv('csac3', 0.01) })), on = q => q.rms.findIndex(v => v > 0.03) * 0.01;
  check('they all start the moment it is hit', [S.die, S.pop, S.mid, S.full].every(q => on(q) >= 0 && on(q) < 0.06), [S.die, S.pop, S.mid, S.full].map(on));
  check('no errors (killed)', A.errors.length === 0, A.errors.join(' | '));
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
