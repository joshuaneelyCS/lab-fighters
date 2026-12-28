// Headless checks for the Rubber Hand's recorded sounds and how it comes up (HANDUP, HANDCATCH and HANDSWING, made by
// tools/sound_embed.py). Drawn, the round of floor over it pops off like a bottle cap and its sound starts; it squeezes up
// through the hole, pushing and slipping back as the sound strains, and pops out on the sound's pop (HANDPOP s in). It catches
// from the moment it is made: one that catches something sooner pops out at once, its sound jumping to the pop. A catch plays
// the catch sound, and the swing's sound starts with it so that its throw whoosh comes as the hand lets go. In the 3D arena
// the hand stands up in its hole squeezed thin, its socket sunk, then lies down on its arm as the socket springs up, and the
// cap is a model of its own. Chrome's headless shell, no windows.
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
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1);
    window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
    window.STEPS = (sec, until) => { for (let t = 0; t < sec; t += 1 / 60) { LF.step(1 / 60); if (until && until()) return true; } return false; };
    window.CLEAR = () => { const G = LF.G; G.hands = []; G.shots = []; G.crawlers = []; G.p.walls = []; G.b.walls = []; FREE(); };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. the sounds ----------
{
  const { context, page, errors, E } = await open();
  const snd = await E(async () => {
    for (let i = 0; i < 200; i++) { const s = LF.sounds(); if (s.handup && s.catch && s.swing) break; await new Promise(r => setTimeout(r, 50)); }
    const one = b => b && { ch: b.numberOfChannels, dur: +b.duration.toFixed(2) }, s = LF.sounds();
    return { up: one(s.handup), catch: one(s.catch), swing: one(s.swing) };
  });
  check('its coming-up sound decodes from the page: stereo, about 3.1 s (the cap pops at once, the hand pops out 1.43 s in)', snd.up && snd.up.ch === 2 && Math.abs(snd.up.dur - 3.1) < 0.08, snd.up);
  check('its catch sound decodes too: stereo, about 0.75 s', snd.catch && snd.catch.ch === 2 && Math.abs(snd.catch.dur - 0.75) < 0.08, snd.catch);
  check('its swing-and-throw sound decodes too: stereo, about 1.2 s', snd.swing && snd.swing.ch === 2 && Math.abs(snd.swing.dur - 1.2) < 0.08, snd.swing);
  const snds = () => E(() => LF.handSnds);

  // ---------- 2. coming up ----------
  let a = await snds();
  const up = await E(() => {
    CLEAR(); const H = LF.H; LF.hand('p', 200, H * 0.7); const h = LF.G.hands[0], P = () => LF.handPose(h), out = {};
    STEPS(0.1); out.t01 = { st: P().st, up: P().up, cap: LF.capAt(h) };
    out.cap01 = { z: out.t01.cap.z, d: Math.hypot(out.t01.cap.x - h.x, out.t01.cap.y - h.y) };
    const ups = []; while (LF.G.t - h.born < LF.HANDPOP - 0.02) { LF.step(1 / 60); ups.push(P().up); if (P().st !== 'under') out.early = LF.G.t - h.born; }
    let slips = 0; for (let i = 1; i < ups.length; i++) if (ups[i] < ups[i - 1] - 1e-4 && !(ups[i - 1] < ups[i - 2] - 1e-4)) slips++;
    out.rise = { first: ups.findIndex(v => v > 0.02) / 60 + 0.1, mid: ups[Math.round((0.9 - 0.1) * 60)], last: ups[ups.length - 1], slips };
    out.capLanded = LF.capAt(h);
    STEPS(0.05); out.popped = { st: P().st, popped: !!h.popped, out: h.out };
    STEPS(0.9); out.later = { st: P().st, cap: LF.capAt(h) && LF.capAt(h).s };
    STEPS(0.5); out.capGone = LF.capAt(h);
    return out;
  });
  await sleep(150);
  let b = await snds();
  check('making one plays its coming-up sound, once, from its start', b.up === a.up + 1 && b.upAt === 0 && b.catch === a.catch && b.swing === a.swing, { before: a, after: b });
  check('0.1 s in: the round of floor over it is off and flying, the hand still down its hole', up.t01.st === 'under' && up.t01.up === 0 && up.cap01.z > 8 && up.cap01.d > 2, { t01: { st: up.t01.st, up: up.t01.up }, cap: up.cap01 });
  check('its fingers start squeezing up a third of a second in, and are about half out at 0.9 s', Math.abs(up.rise.first - 0.4) < 0.15 && up.rise.mid > 0.3 && up.rise.mid < 0.65, up.rise);
  check('...pushing and slipping back as its sound strains (three slips), nearly out just before the pop', up.rise.slips === 3 && up.rise.last > 0.9, up.rise);
  check('it stays down its hole until the pop (nothing caught)', up.early == null, { early: up.early });
  check('the cap has landed (upside down) by then', up.capLanded && up.capLanded.z < 1.3 && Math.abs(up.capLanded.pitch - 3 * Math.PI) < 0.2, up.capLanded);
  check('on the pop it springs out (born), at its time: not marked early', up.popped.st === 'born' && up.popped.popped && up.popped.out == null, up.popped);
  check('then it is at rest, and the cap shrinks away; gone by 2.3 s', up.later.st === 'idle' && !up.capGone, up);

  // ---------- 3. catching and throwing ----------
  a = await snds();
  const c = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G; LF.hand('p', 195, H * 0.62); const h = G.hands[0]; STEPS(2.2); FREE();
    LF.shoot('b', 195, H * 0.2, 0, 1);
    STEPS(4, () => G.shots.some(q => q.held === h.id)); const d = G.shots.find(q => q.held === h.id), T = d && d.sw.T;
    const at = LF.handSnds;
    STEPS(2, () => G.log.some(e => e.type === 'fling'));
    return { caught: !!d, T, at, flung: G.log.some(e => e.type === 'fling'), whoosh: LF.HANDTHROW };
  });
  await sleep(150);
  b = await snds();
  check('a catch plays the catch sound and the swing-and-throw sound, once each (the hand\'s own coming-up sound, from its start, and no more)', c.caught && c.flung && b.catch === a.catch + 1 && b.swing === a.swing + 1 && b.up === a.up + 1 && b.upAt === 0, { before: a, after: b });
  check('...the swing\'s sound started so its throw whoosh comes as the hand lets go (it swings ' + (c.T || 0).toFixed(2) + ' s)', c.T > 0.4 && Math.abs(c.at.swingAt - (c.T - c.whoosh)) < 0.01, { T: c.T, swingAt: c.at.swingAt, whoosh: c.whoosh });

  // ---------- 4. caught before its time ----------
  a = await snds();
  const e = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G; LF.hand('p', 195, H * 0.62); const h = G.hands[0]; FREE();
    LF.shoot('b', 195, H * 0.52, 0, 1);
    const got = STEPS(1.4, () => G.shots.some(q => q.held === h.id)), at = G.t - h.born; LF.step(1 / 60);
    return { got, at, out: h.out == null ? null : h.out - h.born, st: LF.handPose(h).st, snd: LF.handSnds, pop: LF.HANDPOP };
  });
  await sleep(150);
  b = await snds();
  check('a star into a hand still coming up is caught at once (it catches from the moment it is made)', e.got && e.at < 0.6, e);
  check('...and the hand pops out right then, not at its time', e.out != null && Math.abs(e.out - e.at) < 0.05 && e.st !== 'under', e);
  check('...its sound jumping on to the pop', b.up === a.up + 2 && Math.abs(b.upAt + (e.pop - 0.02)) < 0.01 && b.catch === a.catch + 1, { before: a, after: b });

  // ---------- 5. theirs ----------
  a = await snds();
  await E(() => { CLEAR(); LF.hand('b', 200, LF.H * 0.3); STEPS(0.2); });
  await sleep(120);
  b = await snds();
  check('the opponent\'s hand comes up with the same sound', b.up === a.up + 1, { before: a, after: b });
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 6. in the 3D arena ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.info().warmed, null, { timeout: 60000 });
  const r = await E(() => {
    CLEAR(); const H = LF.H, p0 = LFArena3D.info().programs; LF.hand('p', 200, H * 0.7); const h = LF.G.hands[0];
    const look = () => { const L = LF.handLook(h), T = LF.things3d(); return { pitch: L.pitch, sc: L.sc, sock: L.sock.z, z: L.z, things: T.map(t => t.m), cap: T.find(t => t.m === 'cap') }; };
    LF.step(0.2); const a = look(), drawn = LFArena3D.info().things;
    LF.step(1.0); const b = look();
    LF.step(1.2); const c = look();
    LF.step(0.6); const d = look();
    return { a: { pitch: a.pitch, sc0: a.sc[0], sock: a.sock, cap: a.cap && a.cap.z, top: !!(a.cap && a.cap.top) }, drawn, b: { pitch: b.pitch, tip: b.z + 23 * b.sc[2] * Math.sin(b.pitch) }, c: { pitch: c.pitch, sock: c.sock, sc0: c.sc[0] }, gone: !d.things.includes('cap'), more: LFArena3D.info().programs - p0 };
  });
  check('3D: coming up, the hand stands in its hole squeezed thin, its socket sunk to its rim', Math.abs(r.a.pitch - (Math.PI / 2 - 0.55)) < 0.25 && r.a.sc0 < 0.45 && r.a.sock < -3, r.a);
  check('3D: the cap is a model of its own in the scene, in the air, its top the floor\'s picture', r.drawn.includes('cap') && r.a.cap > 5 && r.a.top, { drawn: r.drawn, cap: r.a.cap });
  check('3D: by 1.2 s its fingers are up out of the floor', r.b.tip > 10, r.b);
  check('3D: popped out, it lies on its arm, full width, its socket up', Math.abs(r.c.pitch) < 0.05 && r.c.sock === 0 && r.c.sc0 > 0.8, r.c);
  check('3D: the cap is gone by then, and no shader was built for any of it mid-match', r.gone && r.more <= 1, { gone: r.gone, more: r.more });
  check('no page errors (3D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
