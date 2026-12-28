// Headless checks for the striped wall at the start of a match: it stands across the middle for C.gate seconds while both
// sides set up, beeps 3, 2, 1, then drops into the floor. While it stands you can set anything down (clear of it), but
// nothing crosses: it is a wall like any other, so a thrown star breaks on it and a bomb bounces off it; a crawler and a water
// bear wait against it, and an aimed laser holds its full charge. The moment it drops they go. The bot only sets up behind it. The lessons have no wall; the training matches do; a duel's wall waits for the
// other phone. Chrome headless shell, no windows.
// Usage: node tests/start-gate.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function open(ob, { viewport = { width: 390, height: 844 } } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });

const t = await open(OWNED());

// ---- 1. a practice match from the Battle hub starts behind the wall ----
await E(t.page, () => { LF.prog.practice(); LF.manual(true); LF.bot(false); });
const s0 = await E(t.page, () => ({ gate: LF.G.gate, want: LF.C.gate, phase: LF.G.phase, scr: LF.scr }));
check('a practice match starts behind the striped wall', s0.scr === 'arena' && s0.phase === 'play' && s0.gate === s0.want && s0.want >= 3, s0);
await E(t.page, () => LF.step(0.6));
await shot(t, 'g01-set-up');

// ---- 2. setting up: things go down clear of the wall, and nothing crosses ----
const held = await E(t.page, () => {
  const G = LF.G, H = LF.H, C = LF.C, mid = H / 2, free = s => { G[s].slots = G[s].slots.map(() => null); };
  const hp0 = [G.p.hp, G.b.hp];
  LF.cast('p', 'spear', 120, mid + 2);                     // drawn right on the wall: it goes down clear of it
  const staged = LF.stars('p')[0], stagedY = staged && staged.y;
  LF.launch('p', 0, -1);                                   // ...and thrown straight at it
  free('p'); LF.ball('p', 280, H * 0.72);                  // a bomb thrown at it
  free('p'); LF.crawl('p', 60, H * 0.66);                  // a crawler walking at it
  free('p'); LF.bear('p', 340, H * 0.62); LF.send('p', 0, -1);   // a water bear sent at it
  free('b'); LF.shoot('b', 200, H * 0.3);                  // the other side throws one back
  free('b'); LF.crawl('b', 160, H * 0.36);
  free('p'); LF.battery('p', 200, H * 0.82); free('p'); LF.laser('p', 230, H * 0.8); LF.aim('p', 0, -1);   // a laser (inside its battery's ring) aimed through the middle
  const laser = G.lasers.find(c => c.own === 'p'); laser.t = LF.CARDS.laser.charge - 0.5;   // as if aimed long ago: it would fire half a second from now
  LF.step(3.2);                                             // well past any of them reaching the middle
  const pStar = G.shots.find(d => d.own === 'p' && d.el === 'spear'), pBall = G.shots.find(d => d.el === 'ball'), bStar = G.shots.find(d => d.own === 'b'),
    pCr = G.crawlers.find(c => c.own === 'p'), bCr = G.crawlers.find(c => c.own === 'b'), bear = G.bears[0];
  const on = (type, own) => G.log.filter(e => e.type === type && e.own === own && e.on === 'gate');
  return { mid, T2: C.gateT / 2, stagedY, gate: G.gate, hp0, hp: [G.p.hp, G.b.hp], pCrack: on('crack', 'p').length, bCrack: on('crack', 'b').length,
    pBounce: on('rebound', 'p').map(e => e.y), beyond: G.shots.filter(d => !d.staged && (d.own === 'p' ? d.y < mid : d.y > mid)).length,
    pStar: pStar && pStar.y, pBall: pBall && pBall.y, bStar: bStar && bStar.y, pCr: pCr && pCr.y, bCr: bCr && bCr.y, bear: bear && bear.y, bearT: bear && bear.t,
    laser: laser && { st: laser.st, t: laser.t, charge: LF.CARDS.laser.charge }, beams: G.beams.length, starR: C.shotR, ballR: LF.CARDS.ball.r, crR: LF.CARDS.crawler.size };
});
check('a star drawn on the wall is set down clear of it', held.stagedY >= held.mid + held.T2 + 6, held);
check('the wall still stands after 3.8 s', held.gate > 0 && held.gate < 1.5, held.gate);
check('your thrown star breaks on the wall', held.pCrack === 1 && held.pStar == null, held);
check('your bomb bounces off it, on your side, and is not waiting there', held.pBounce.length === 1 && Math.abs(held.pBounce[0] - (held.mid + held.T2 + held.ballR)) < 0.6 && (held.pBall == null || held.pBall > held.mid + held.T2 + held.ballR + 20), [held.pBounce, held.pBall]);
check('their star breaks on it too', held.bCrack === 1 && held.bStar == null, held);
check('nothing thrown is past the middle', held.beyond === 0, held.beyond);
check('crawlers wait at it, both sides', held.pCr != null && held.pCr >= held.mid + held.T2 + held.crR - 0.6 && held.bCr != null && held.bCr <= held.mid - held.T2 - held.crR + 0.6, [held.pCr, held.bCr]);
check('the water bear waits at it, its walk not counted', held.bear != null && held.bear > held.mid + held.T2 && held.bearT < 3.2, [held.bear, held.bearT]);
check('the laser holds its full charge, unfired', held.laser && held.laser.st === 'charge' && Math.abs(held.laser.t - held.laser.charge) < 1e-9 && held.beams === 0, held.laser);
check('nobody is hurt while the wall stands', held.hp[0] === held.hp0[0] && held.hp[1] === held.hp0[1], held.hp);
await E(t.page, () => LF.step(0.01));
await shot(t, 'g02-countdown');

// ---- 3. three beeps, then it drops and everything crosses ----
const drop = await E(t.page, () => {
  const G = LF.G, H = LF.H, hp0 = [G.p.hp, G.b.hp];
  const fired = () => G.log.some(e => e.type === 'fire' && e.own === 'p');   // its beam comes on
  const t0 = G.t; let downAt = null, firedAt = null;
  for (let i = 0; i < 150 && (downAt == null || firedAt == null); i++) { LF.step(1 / 60, 60); if (downAt == null && !(G.gate > 0)) downAt = G.t; if (firedAt == null && fired()) firedAt = G.t; }
  LF.step(3);
  const beeps = G.log.filter(e => e.type === 'beep').map(e => e.n), gateLog = G.log.find(e => e.type === 'gate');
  const pCr = G.crawlers.find(c => c.own === 'p');
  return { beeps, gateAt: gateLog && gateLog.t, downAt, firedAt, gate: G.gate, hp0, hp: [G.p.hp, G.b.hp], pCr: pCr && pCr.y, mid: H / 2,
    pending: G.shots.filter(d => !d.staged).length };
});
check('three beeps: 3, 2, 1', drop.beeps.join() === '3,2,1', drop.beeps);
check('the wall drops at 5 s', drop.gateAt != null && Math.abs(drop.gateAt - 5) < 0.05 && drop.gate === 0, drop.gateAt);
check('the laser fires the moment it drops', drop.firedAt != null && drop.firedAt - drop.downAt < 0.05, [drop.downAt, drop.firedAt]);
check('what waited crosses (the laser): the other side is hit', drop.hp[1] < drop.hp0[1], drop.hp);
check('your crawler walks on past the middle', drop.pCr == null || drop.pCr < drop.mid - 20, drop.pCr);
await shot(t, 'g03-after');
// the drop itself, for the eye
await E(t.page, () => { LF.prog.practice(); LF.manual(true); LF.bot(false); LF.step(5.08); });
await shot(t, 'g04-dropping');

// ---- 4. the lessons have no wall; the training matches do ----
const tut = await E(t.page, () => { LF.tutStart(); LF.tutGo('shot'); const a = LF.G.gate; LF.tutGo('match'); const b = LF.G.gate; LF.tutGo('trap'); const c = LF.G.gate; LFUI.guide.skip(); LF.goHome(); LF.showScr('arena'); return [a, b, c]; });
check('a lesson has no wall, the training\'s battle does', tut[0] === 0 && tut[1] === 5 && tut[2] === 0, tut);

// ---- 5. a duel's wall waits for the other phone, then counts down from Go ----
const duel = await E(t.page, () => {
  LF.reset(3, true); LF.manual(true); LF.bot(false);
  const G = LF.G; G.phase = 'wait';
  LF.step(2);
  const waiting = G.gate;
  G.phase = 'play'; LF.step(1);
  return { waiting, playing: G.gate, want: LF.C.gate };
});
check('a duel\'s wall stands while the board waits, and counts down once it plays', duel.waiting === duel.want && Math.abs(duel.playing - (duel.want - 1)) < 0.05, duel);

// ---- 6. the bot sets up behind the wall: it throws nothing at it, and throws once it drops ----
const botRun = await E(t.page, () => {
  LF.prog.practice(); LF.manual(true); LF.bot(true);
  const G = LF.G; let flew = 0;
  for (let i = 0; i < 400 && G.gate > 0; i++) { LF.step(1 / 60, 60); if (G.shots.some(d => d.own === 'b' && !d.staged && d.held == null)) flew++; }
  const broke = G.log.filter(e => e.own === 'b' && e.on === 'gate').length, cast = G.log.filter(e => e.type === 'botcast').map(e => e.kind);
  let after = null; for (let i = 0; i < 900 && after == null; i++) { LF.step(1 / 60, 60); if (G.shots.some(d => d.own === 'b' && !d.staged)) after = +(G.t).toFixed(2); }
  LF.bot(false);
  return { flew, broke, cast, after, gate: G.gate };
});
check('the bot sets up behind the wall and throws nothing at it', botRun.flew === 0 && botRun.broke === 0 && botRun.cast.length > 0, botRun);
check('...then throws once it drops', botRun.after != null, botRun);

// ---- 7. the checks' own reset starts with no wall ----
const plain = await E(t.page, () => { LF.reset(4); return LF.G.gate; });
check('LF.reset (for the other checks) starts with no wall', plain === 0, plain);

check('no page errors', t.errors.length === 0, t.errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
