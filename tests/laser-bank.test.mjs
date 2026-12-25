// Headless checks for the Laser Cannon's bank shots: a swipe aims it any way, behind it too; aimed back into a mirror of yours it bounces at them, aimed back
// at nothing it burns out at your end and hurts nobody; only you see a charging cannon's aim line (theirs shows only which way it faces); and the bot reads only
// where your cannon points, so a bank shot catches it out. Chrome headless shell, no windows.
// Usage: node tests/laser-bank.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 1 }, copies: all(0), lvl: all(1), own: { ...all(1), battery: 0 }, bp: all(1) });

async function open(ob) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 900, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G); await noClocks(page);
  await sleep(250);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

const t = await open(OWNED());
await E(t.page, () => (document.querySelector('.nv[data-go="social"]').click(), document.querySelector('#socS [data-act="practice"]').click())); await sleep(300);
const fresh = seed => E(t.page, seed => { window.free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }; LF.laserB = (s, x, y) => { const f = LF.G[s], free = () => { f.slots = f.slots.map(() => null); }; free(); LF.battery(s, x + (x < 195 ? 30 : -30), y + 6); free(); return LF.laser(s, x, y); }; LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, seed);

// ---------- 1. a swipe aims your cannon any way: behind it too ----------
await fresh(5);
const back = await E(t.page, () => {
  const G = LF.G, H = LF.H; free('p'); LF.laserB('p', 200, H * 0.72); const c = G.lasers[0];
  LF.flickStar([{ x: c.x, y: c.y }, { x: c.x + 6, y: c.y + 30 }, { x: c.x + 12, y: c.y + 70 }]);
  return { st: c.st, ux: +c.ux.toFixed(2), uy: +c.uy.toFixed(2), rej: G.log.filter(e => e.type === 'reject').map(e => e.msg), aim: LF.CARDS.laser.aim };
});
check('a swipe backwards from your cannon aims it that way, and it starts charging', back.st === 'charge' && back.uy > 0.95 && back.rej.length === 0 && back.aim === 180, back);
await fresh(6);
const side = await E(t.page, () => {
  const G = LF.G, H = LF.H; free('p'); LF.laserB('p', 200, H * 0.72); const c = G.lasers[0];
  LF.flickStar([{ x: c.x, y: c.y }, { x: c.x - 80, y: c.y + 2 }]);
  return { st: c.st, ux: +c.ux.toFixed(2), rej: G.log.filter(e => e.type === 'reject').length };
});
check('...and sideways', side.st === 'charge' && side.ux < -0.95 && side.rej === 0, side);

// ---------- 2. aimed back at nothing: it burns out at your end, nobody hurt ----------
await fresh(7);
const miss = await E(t.page, () => {
  const G = LF.G, H = LF.H, hp = [G.p.hp, G.b.hp]; free('p'); LF.laserB('p', 200, H * 0.62); LF.aim('p', 0, 1);
  LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.2);
  return { fired: G.log.filter(e => e.type === 'fire').length, hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], lasers: G.lasers.length };
});
check('aimed back and missing every mirror, it fires and burns out at your end: nobody hurt', miss.fired === 1 && miss.lasers === 0 && miss.hurt[0] === 0 && miss.hurt[1] === 0, miss);

// ---------- 3. aimed back into your own mirror: it banks off it at them ----------
await fresh(8);
const bank = await E(t.page, () => {
  const G = LF.G, H = LF.H, hp = [G.p.hp, G.b.hp]; free('p'); LF.mirror('p', 200, H * 0.8); const m = G.mirrors[0];
  free('p'); LF.laserB('p', 200, H * 0.62); const c = G.lasers.find(o => o.own === 'p'); LF.aim('p', 0.15, 1);
  const legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c).map(L => [+L.ux.toFixed(2), +L.uy.toFixed(2), L.m ? L.m.own : null, L.end]);
  LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.2);
  return { legs, reflects: G.log.filter(e => e.type === 'reflect').map(e => e.own), hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], mirror: G.mirrors.includes(m), dmg: c.dmg };
});
check('aimed back at a slant into your own level mirror, its line bounces up past your cannon at them', bank.legs.length === 2 && bank.legs[0][1] > 0.9 && bank.legs[0][2] === 'p' && bank.legs[1][1] < -0.9 && bank.legs[1][3] === 'b', bank.legs);
check('...its beam turns off your mirror (still standing after) and hurts them its full damage, not you', bank.reflects.join() === 'p' && bank.mirror && bank.hurt[1] === bank.dmg && bank.hurt[0] === 0, bank);
// ...straight back, it comes back into the cannon that fired it (the owner, 2026-12-21: a laser is a thing in the arena, and its own beam hits it too)
const straight = on => E(t.page, on => {
  LF.CARDS.laser.selfHit = on;
  const G = LF.G, H = LF.H, hp = [G.p.hp, G.b.hp]; free('p'); LF.mirror('p', 200, H * 0.8);
  free('p'); LF.laserB('p', 200, H * 0.62); const c = G.lasers.find(o => o.own === 'p'); LF.aim('p', 0, 1);
  const legs = LF.beamPath(c.x, c.y, c.ux, c.uy, null, c); let gone = null;
  for (let q = 0; q < LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.2; q += 1 / 60) { LF.step(1 / 60); if (gone == null && !G.lasers.includes(c)) gone = +(q - LF.CARDS.laser.charge).toFixed(2); }
  LF.CARDS.laser.selfHit = true; const e = G.log.find(x => x.type === 'beamend');
  return { legs: legs.length, stops: Math.round(Math.abs(legs[1].y1 - c.y)), end: legs[1].end, gone, self: e && e.self, hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], hp: LF.CARDS.laser.hp };
}, on);
await fresh(9); const own = await straight(true);
check('aimed straight back into it, the beam comes back into its own cannon and burns it down: the shot is over, nobody hurt', own.stops < 40 && own.end == null && own.self === true && own.gone > 0 && own.gone < 3 && own.hurt.join() === '0,0', own);
await fresh(9); const thru = await straight(false);
check('...with that switched off (Balance Lab), it passes its own cannon as it used to, and hits them', thru.end === 'b' && !thru.self && thru.hurt[1] > 0, thru);

// ---------- 3b. a cannon has health, and stars and bombs hit it ----------
await fresh(10);
const solid = await E(t.page, () => {
  const G = LF.G, H = LF.H, K = LF.CARDS.laser, o = {}, clear = () => { G.lasers = []; G.cells = []; G.shots = []; G.log.length = 0; }, wait = f => { for (let q = 0; q < 6 && !f(); q += 1 / 60) LF.step(1 / 60); };
  const theirs = () => { clear(); free('b'); free('p'); LF.laserB('b', 200, H * 0.35); return G.lasers.find(c => c.own === 'b'); }, hits = () => G.log.filter(e => e.type === 'cannonhit');
  let c = theirs(), hp = G.b.hp; o.max = c.max || K.hp; LF.shoot('p', 200, H * 0.75); wait(() => hits().length || G.b.hp < hp); o.star = { hits: hits().length, dmg: hits()[0] && hits()[0].dmg, gone: !G.lasers.includes(c), foe: hp - G.b.hp, stars: G.shots.length };
  c = theirs(); hp = G.b.hp; free('p'); LF.ball('p', 200, H * 0.75, 0, -1); wait(() => hits().length || G.b.hp < hp); o.bomb = { hits: hits().length, left: c.hp, foe: hp - G.b.hp, there: G.lasers.includes(c), dmg: LF.CARDS.ball.dmg };
  K.solid = false; c = theirs(); hp = G.b.hp; LF.shoot('p', 200, H * 0.75); wait(() => G.b.hp < hp); o.off = { hits: hits().length, there: G.lasers.includes(c), foe: hp - G.b.hp }; K.solid = true;
  return o;
});
check('a star that meets their cannon hits it, for its damage, and goes no further: 50 breaks a cannon of 50', solid.star.hits === 1 && solid.star.dmg === 50 && solid.star.gone && solid.star.foe === 0 && solid.star.stars === 0, solid);
check('a bomb takes its damage off it and bounces: it still stands', solid.bomb.hits >= 1 && solid.bomb.left === solid.max - solid.bomb.dmg && solid.bomb.there && solid.bomb.foe === 0, solid);
check('...with that switched off (Balance Lab), a star flies over it as it used to', solid.off.hits === 0 && solid.off.there && solid.off.foe > 0, solid);

// ---------- 3c. a mirror is locked by the first beam that hits it ----------
await fresh(11);
const lock = await E(t.page, () => {
  const G = LF.G, H = LF.H, o = {}, K = LF.CARDS;
  const go = (on, drag) => {
    K.mirror.lock = on; G.lasers = []; G.cells = []; G.mirrors = []; G.log.length = 0; free('p'); free('b'); LF.mirror('p', 200, H * 0.65); const m = G.mirrors[0];
    LF.laserB('b', 200, H * 0.2); LF.aim('b', 0, 1); LF.step(K.laser.charge - 0.4); const before = !!m.set; LF.turnMirror(m, 0.12);
    LF.step(0.8); const r = { before, a: +m.a.toFixed(2), set: !!m.set, logs: G.log.filter(e => e.type === 'lock').length }; K.mirror.lock = true; return r;
  };
  o.on = go(true); o.off = go(false); return o;
});
check('a mirror turns freely while a laser charges at it, and is locked the moment the beam hits it', !lock.on.before && lock.on.a === 0.12 && lock.on.set && lock.on.logs === 1, lock);
check('...with that switched off (Balance Lab), a beam leaves it free to turn', !lock.off.set && lock.off.logs === 0, lock);

await fresh(9);
const angled = await E(t.page, () => {
  const G = LF.G, H = LF.H, hp = [G.p.hp, G.b.hp]; free('p'); LF.mirror('p', 330, H * 0.8); LF.turnMirror(G.mirrors[0], -55 * Math.PI / 180);
  free('p'); LF.laserB('p', 80, H * 0.8); const c = G.lasers.find(o => o.own === 'p'); LF.aim('p', 1, 0);
  const legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c).map(L => [+L.ux.toFixed(2), +L.uy.toFixed(2), L.end]);
  LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.2);
  return { legs, hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp] };
});
check('aimed sideways into your turned mirror, it banks off at an angle and still reaches them', angled.legs.length === 2 && angled.legs[1][1] < -0.5 && Math.abs(angled.legs[1][0]) > 0.2 && angled.legs[1][2] === 'b' && angled.hurt[1] > 0 && angled.hurt[0] === 0, angled);

// ---------- 4. the aim line: yours only ----------
await fresh(10);
const seen = await E(t.page, () => {
  const G = LF.G, H = LF.H; free('p'); free('b'); LF.laserB('p', 120, H * 0.75); LF.aim('p', 0, -1); LF.laserB('b', 280, H * 0.25); LF.aim('b', 0, 1);
  const mine = G.lasers.find(c => c.own === 'p'), theirs = G.lasers.find(c => c.own === 'b');
  return { mine: LF.aimSeen(mine), theirs: LF.aimSeen(theirs), st: [mine.st, theirs.st] };
});
check('your charging cannon shows you its aim line; theirs doesn\'t show you theirs', seen.mine === true && seen.theirs === false && seen.st.join() === 'charge,charge', seen);
// in the picture: their line's floor stays bare (their cannon turns to face its aim, nothing more)
const px = async () => {
  await E(t.page, () => LF.step(2.5)); await sleep(120);
  return E(t.page, () => {   // the arena's pixels along their line, halfway from their cannon to your end
    const G = LF.G, H = LF.H, c = G.lasers.find(o => o.own === 'b'); if (!c) return null;
    const p = LF.toScreen(c.x, H * 0.55), cv = document.querySelectorAll('canvas'); return { x: Math.round(p.x), y: Math.round(p.y) };
  });
};
const at = await px();
await shot(t, 'laser-their-line-hidden');
const img1 = at && await t.page.screenshot({ clip: { x: at.x - 4, y: at.y - 4, width: 8, height: 8 } });
await E(t.page, () => { const G = LF.G; G.lasers.find(o => o.own === 'b').own = 'p'; });   // the same cannon, made yours: its line now shows
await sleep(150);
const img2 = at && await t.page.screenshot({ clip: { x: at.x - 4, y: at.y - 4, width: 8, height: 8 } });
await shot(t, 'laser-line-shown');
check('...in the arena: the floor along their line stays bare, and shows the line once the cannon is yours', !!img1 && !!img2 && !img1.equals(img2), at);

// ---------- 5. the bot reads only where your cannon points: a bank shot catches it out ----------
await fresh(19);
const bot = await E(t.page, () => {
  const G = LF.G, H = LF.H; G.bot.sk = Object.assign({}, LF.prog.SK0, { mirror: 1, think: 0, fumble: 0, react0: 0.3 }); G.bot.deck.mirror = true; G.bot.next = 99;
  free('p'); LF.laserB('p', 200, H * 0.8); LF.aim('p', 0, -1);   // straight at it: it answers
  LF.bot(true); for (let t = 0; t < 4 && !G.mirrors.some(m => m.own === 'b'); t += 1 / 60) LF.step(1 / 60);
  const straight = G.mirrors.some(m => m.own === 'b');
  LF.bot(false); return { straight };
});
check('your cannon aimed straight at the bot: it still stands a mirror across the line it points along', bot.straight, bot);
check('no errors', t.errors.length === 0, t.errors.join(' | '));
await t.context.close();
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
