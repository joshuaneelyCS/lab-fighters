// Headless checks for the Acid Crawler hatching. Drawn, in the 3D arena an egg comes up where its X was drawn, glowing from inside; it jolts and
// cracks on each tick of the owner's sound (Crawler Deploy), its pieces coming apart, and bursts on the sound's burst: its shell flies, light floods
// the models round it, the crawler leaps out and lands on the sound's splat, and the shell melts away. Only how it looks and sounds: the crawler is
// there from the moment it is drawn. Flicked early it bursts out at once, its sound on from there; killed in its egg, the egg smashes and its sound
// stops; a duel's guest whose cast is turned down sees the egg sink away. The 2D stand-in board has no egg. No windows.
// Usage: node tests/crawler-egg.test.mjs [path/to/index.html]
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
  await page.addInitScript(ob => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
  await page.goto(URL_ + (three ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(three => LF.scr === 'arena' && (!three || LF.arena3d().on), three, { timeout: 60000 });
  await page.waitForFunction(() => LF.sounds().hatch, null, { timeout: 15000 });   // (unlocks the audio, as a touch would)
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false);
    window.FRESH = () => { LF.reset(4242, false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; LF.step(0.1); };
    window.DRAWN = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.HATCHUP = (s = 'p') => { FRESH(); window.T0 = LF.G.t; LF.cast(s, 'crawler', 200, LF.H * (s === 'p' ? 0.72 : 0.28)); return LF.G.crawlers[0]; };
    window.TO = t => { let k = T0 + t - LF.G.t; while (k > 1e-6) { const d = Math.min(1 / 60, k); LF.step(d); k -= d; } };
    window.SEEN = () => { const T = LF.things3d(); return { egg: T.filter(q => q.m === 'egg').length, crawler: T.filter(q => q.m === 'crawler').length }; };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

const A = await open(true);
// ---------- 1. its sound, and the hatch timed to it ----------
const K = await A.E(() => ({ HATCH: LF.HATCH, LAND: LF.HATCHLAND, OVER: LF.HATCHOVER, TICKS: LF.HATCHTICKS }));
const snd = await A.E(() => LF.smpEnv('hatch', 0.01)), db = v => 20 * Math.log10(v + 1e-6);
const peak = (a, b) => Math.max(...snd.rms.slice(Math.round(a / snd.dt), Math.round(b / snd.dt)));
const rise = t => { const i = Math.round(t / snd.dt); return Math.max(...[-1, 0, 1, 2].map(k => db(snd.rms[i + k])) ) - Math.min(...[-5, -4, -3, -2].map(k => db(snd.rms[Math.max(0, i + k)]))); };
const loud = snd.rms.indexOf(Math.max(...snd.rms)) * snd.dt, dull = K.TICKS.filter(([t, w]) => t < 0.95 && rise(t) < 5).map(q => q[0]);
check('every jolt of the egg is on a tick of the owner\'s sound', K.TICKS.length >= 10 && dull.length === 0, { off: dull });
check('it bursts as the sound does, and the crawler lands on its loudest moment', peak(K.HATCH - 0.02, K.HATCH + 0.04) > 0.12 && Math.abs(loud - K.LAND) < 0.03 && K.LAND > K.HATCH, { HATCH: K.HATCH, LAND: K.LAND, loudest: +loud.toFixed(2) });
check('the sound hisses on after and then is over', snd.dur > 2.4 && snd.dur < 3.2 && peak(snd.dur - 0.1, snd.dur) < 0.01, { dur: +snd.dur.toFixed(2) });

// ---------- 2. start to end, both sides ----------
await A.page.waitForFunction(() => LFArena3D.info().warmed, null, { timeout: 60000 });
const shaders = () => A.E(() => LFArena3D.info().programs), before = await shaders();
for (const side of ['p', 'b']) {
  const r = await A.E(async side => {
    const n0 = LF.hatches.n, c = HATCHUP(side), q = LF.G.eggs[0], o = { n: LF.G.eggs.length, st: c.st, hp: c.hp, staged: c.staged, snd: LF.hatches.n - n0 };
    const look = () => { const L = LF.hatchLook(q); return { glow: +L.glow.toFixed(2), light: +L.light.toFixed(2), gap: +L.gap.toFixed(2), crack: +L.pose.crack.toFixed(2), rise: +L.pose.rise.toFixed(2) }; };
    const at = async t => { TO(t); await DRAWN(); const b = LFArena3D.bits(q); return Object.assign(look(), SEEN(), { bits: b && b.length, far: b && Math.max(...b.map(p => Math.hypot(p[0] - b.reduce((a, x) => a + x[0], 0) / b.length, p[1] - b.reduce((a, x) => a + x[1], 0) / b.length))), fx: LF.fxKinds() }); };
    o.a = await at(0.02); o.b = await at(0.25); o.c = await at(0.7); o.d = await at(LF.HATCH - 0.02);
    o.e = await at(LF.HATCH + 0.06); const up = LF.crawlLook(c); o.air = { z: up.z, air: up.pose.air, s: up.sc[0] };
    o.f = await at(LF.HATCHLAND + 0.04); const dn = LF.crawlLook(c); o.land = { z: dn.z, air: dn.pose.air, y: dn.sc[1] };
    o.g = await at(LF.HATCH + 0.7); o.h = await at(LF.HATCH + LF.HATCHOVER + 0.05); o.still = LF.crawlLook(c).sc == null; o.end = { st: c.st, x: c.x, hp: c.hp, eggs: LF.G.eggs.length };
    return o;
  }, side);
  const who = side === 'p' ? 'yours' : 'theirs';
  check(`${who}: drawn, the crawler is there at once (waiting, full health), in one egg, its sound started`, r.n === 1 && r.st === 'idle' && r.staged && r.hp > 0 && r.snd === 1, { n: r.n, st: r.st, hp: r.hp, snd: r.snd });
  check(`${who}: the egg comes up out of the floor; the crawler isn't seen while it is inside`, r.a.rise < 0.6 && r.b.rise > 0.97 && [r.a, r.b, r.c, r.d].every(q => q.egg === 1 && q.crawler === 0), [r.a.rise, r.b.rise]);
  check(`${who}: it cracks further and glows brighter, its pieces coming apart from the first big crack`, r.b.crack > 0 && r.c.crack > r.b.crack * 2 && r.d.crack > r.c.crack && r.d.glow > r.b.glow * 1.5 && r.b.bits == null && r.c.bits === 16 && r.d.gap > r.c.gap, [r.b, r.c, r.d].map(q => [q.crack, q.glow, q.gap]));
  // (fx: how many of each kind of light: 15 flakes of shell, 4 drops of acid, 14 vapour)
  check(`${who}: it bursts: light on everything round it, shell and acid and vapour flying`, r.e.light > 3 && r.e.crawler === 1 && r.e.fx[15] > 5 && r.e.fx[4] > 10 && r.e.fx[14] > 2, { light: r.e.light, fx: r.e.fx });
  check(`${who}: its shell is flung well clear and then melts away`, r.g.far > 30 && r.g.far < 110 && r.h.egg === 0 && r.end.eggs === 0, { far: r.g.far });
  check(`${who}: the crawler leaps out, small, and lands squashed; then it is its own self, waiting where it was drawn`, r.air.z > 10 && r.air.air === 1 && r.air.s < 0.95 && r.land.air === 0 && r.land.z < 8 && r.land.y < 1 && r.still && r.end.st === 'idle' && r.end.x === 200 && r.end.hp === r.hp, { air: r.air, land: r.land, end: r.end });
}

const after = await shaders();
check('none of it is compiled in the middle of a match (the first one hatches as smoothly as the next)', before > 0 && after === before, { before, after });

// ---------- 3. cut short ----------
const s = await A.E(async () => {
  const o = {}, c = HATCHUP(); TO(0.3); const n0 = LF.hatches.n, y0 = c.y; LF.sendCrawl('p', 0, -1);
  LF.step(1 / 60); const q = LF.G.eggs[0]; await DRAWN(); o.flick = { tb: q.tb, t: q.t, seen: SEEN(), n: LF.hatches.n - n0, at: LF.hatches.at0 };
  TO(1.3); o.walked = y0 - c.y;
  const d = HATCHUP(); TO(0.5); d.st = 'gone'; LF.G.crawlers = []; LF.step(1 / 60); const e = LF.G.eggs[0]; await DRAWN(); o.dead = { tb: e.tb, dead: !!e.dead, snd: e.snd || null, seen: SEEN() };
  TO(0.5 + LF.HATCHOVER + 0.1); o.deadEnd = LF.G.eggs.length;
  HATCHUP(); LF.G.crawlers = []; LF.G.eggs[0].c = null; TO(1.0); o.lost = { tb: LF.G.eggs[0] ? LF.G.eggs[0].tb : 'none', lost: LF.G.eggs[0] ? LF.G.eggs[0].lost : null }; await DRAWN(); TO(1.3); o.lostEnd = LF.G.eggs.length;
  HATCHUP(); LF.step(0.1); LF.cast('b', 'crawler', 120, LF.H * 0.3); o.two = LF.G.eggs.map(q => q.own + (q.c ? LF.G.crawlers.indexOf(q.c) : '-')).join();
  return o;
});
check('flicked before it has hatched, it bursts out at once and goes, as ever', s.flick.tb != null && s.flick.tb < 0.36 && s.flick.seen.crawler === 1 && s.walked > 20, { flick: s.flick, walked: s.walked });
check('...its sound jumping on to its burst', s.flick.n === 1 && Math.abs(-s.flick.at - (K.HATCH - 0.01)) < 0.001, { at: s.flick.at });
check('killed in its egg: the egg smashes, empty, its sound stopped, and it is cleared away', s.dead.dead && s.dead.tb < 0.56 && s.dead.snd === null && s.dead.seen.crawler === 0 && s.deadEnd === 0, s.dead);
check('an egg whose crawler never comes sinks away, unhatched', s.lost.tb === null && s.lost.lost > 0.8 && s.lostEnd === 0, s.lost);
check('two eggs each have their own crawler', s.two === 'p0,b1', s.two);
check('no page errors in the 3D arena', A.errors.length === 0, A.errors.slice(0, 3));
await A.context.close();

// ---------- 4. the 2D stand-in board ----------
const B = await open(false);
const two = await B.E(async () => { const n0 = LF.hatches.n, c = HATCHUP(); await DRAWN(); TO(0.2); await DRAWN(); return { on: LF.arena3d().on, eggs: LF.G.eggs.length, hid: LF.hatchOf(c), snd: LF.hatches.n - n0, st: c.st }; });
check('with no 3D arena there is no egg: the crawler is simply there, with its sound', !two.on && two.eggs === 0 && two.hid === null && two.snd === 1 && two.st === 'idle', two);
check('no page errors on the 2D board', B.errors.length === 0, B.errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
