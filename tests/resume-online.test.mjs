// Headless checks for leaving a live match (index.html, "the match never stops for someone who leaves"; js/net/online.js: rejoin): two phones
// matched online play each other, and one is lost or put away in the middle of it. The match never stops for the other: if the one who left
// was running it, the other's phone runs it on from the same board. Whoever comes back is put into it as it is by then, or sees how it ended,
// and nobody is ever told a draw. A phone whose own connection drops says so and waits for it, alone. The fight screen lifts on both phones
// at once, when both have loaded. A friend's duel from the Social tab is the same. Needs the matchmaking server: npm run server:dev
// (ws://127.0.0.1:8799/ws). A crash is played by copying the phone's storage, as it is at that moment, into a fresh browser and closing the old
// one; a phone put away by a page that says it is hidden and draws no frames (its connection stays open, as an iPhone's does for a while).
// Usage: node tests/resume-online.test.mjs [ws url] [parts, such as 1,3 (all of them without)]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests).
// The parts don't depend on each other: they can run at the same time, each with a server of its own.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import { player, ready } from './player.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
const PARTS = (process.argv[3] || '1,2,3,4,5,6,7,8').split(',').map(Number);
await needServer(WS);
const run = Math.random().toString(36).slice(2, 8);   // this run's own network: phones from other runs never count as near

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [], SPEC = { Alice: 'charge', Bob: 'fluid' };

// a phone: a fresh browser on this run's network; store: the storage of one that was lost, as it was at that moment
async function phone(name, store = null, motion = 'reduce') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: motion });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([u, s]) => {
    if (s && !localStorage.getItem('__copied')) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('__copied', '1'); }
    localStorage.setItem('lf.online.url', u);
    Object.assign(window, { __lfWait: { wait: 120, alone: 120 } });   // (these phones draw in software: two people's parts can't race a bot)
    // the phone put away (__away(true)) and taken out again: hidden, and no frame drawn meanwhile
    let hid = false; const raf = window.requestAnimationFrame.bind(window), held = [];
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => hid }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hid ? 'hidden' : 'visible' });
    window.requestAnimationFrame = f => { if (hid) { held.push(f); return 0; } return raf(t => hid ? held.push(f) : f(t)); };
    window.__away = on => { hid = on; document.dispatchEvent(new Event('visibilitychange')); if (!on) for (const f of held.splice(0)) raf(f); };
    const W = window.WebSocket;       // the phone's connections, and a way to cut it off (__cut: no new one can be made)
    window.__ws = [];
    window.WebSocket = Object.assign(function (u, p) { if (window.__cut) throw new Error('cut off'); const s = p === undefined ? new W(u) : new W(u, p); window.__ws.push(s); return s; }, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
    window.WebSocket.prototype = W.prototype;
  }, [`${WS}?net=${run}-home`, store]);
  await context.addInitScript(player, { name, spec: SPEC[name] || 'mineral' });   // (one that was lost keeps its own save)
  const page = await context.newPage();
  page.on('pageerror', e => allErrors.push(name + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|net::|WebSocket|status of 409/.test(m.text())) allErrors.push(name + ': ' + m.text()); });
  await page.goto(URL_);
  await ready(page);
  await page.evaluate(() => Object.assign(LF_CONFIG.online, window.__lfWait));
  const P = { page, context, name };
  if (!store) {
    await page.evaluate(n => LF.prog.HOST.setName(n), name);
    await page.waitForFunction(() => LF.scr === 'home');
  }
  return P;
}
async function crash(P) {             // the page lost: its storage as it is, and nothing more from it
  await P.page.waitForTimeout(700);   // (the match is kept twice a second)
  const s = await P.page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k !== '__copied').map(k => [k, localStorage.getItem(k)])));
  await P.context.close();
  return s;
}
const idle = page => page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy, null, { timeout: 8000 });
async function battle(P) { await idle(P.page); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm', { timeout: 12000 }); }
async function intoArena(P) {
  await P.page.waitForSelector('#vs', { timeout: 15000 }); await P.page.waitForTimeout(500);
  await P.page.click('#vs').catch(() => {});
  await P.page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK && LF.prog.RK.id, null, { timeout: 20000 });
}
const playing = P => P.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role && !LF.resume.wait && !LF.resume.hold, null, { timeout: 25000 });
const st = P => P.page.evaluate(() => ({ scr: LF.scr, role: LF.net.role, mode: LF.net.mode, rk: LF.prog.RK && LF.prog.RK.id, live: LFProgress.pro.live && LFProgress.pro.live.id, n: LFProgress.pro.history.length,
  t: LF.G.t, hp: [LF.G.p.hp, LF.G.b.hp], away: !!(LFOnline.room && LFOnline.room.away), foe: document.getElementById('foeN').textContent, note: document.getElementById('netWait').hidden ? '' : document.getElementById('netWait').textContent }));
const last = P => P.page.evaluate(() => { const h = LFProgress.pro.history[0]; return h && { id: h.id, res: h.res, ab: !!h.ab, n: LFProgress.pro.history.length }; });
async function home(P) { await P.page.evaluate(() => LFUI.results.skip()); await P.page.click('#res [data-act="home"]'); 
  await P.page.waitForFunction(() => !document.getElementById('res') && (LF.scr === 'home' || document.querySelector('#promo.won'))); await sleep(600);   // (a first win brings a card, the Croaker: it is taken first)
  if (await P.page.evaluate(() => !!document.querySelector('#promo.won'))) { await P.page.click('#promo [data-act="go"]'); await P.page.waitForFunction(() => !document.getElementById('promo') && LF.scr === 'build'); await P.page.evaluate(() => LF.goHome()); }
  await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh')); }
const stars = (P, own) => P.page.evaluate(o => LF.G.shots.filter(d => d.own === o).length, own);
const fire = (P, f) => P.page.waitForFunction(x => { const G = LF.G, n = q => G.shots.filter(d => d.own === 'p' && !d.staged === q).length; if (!n(false)) { LF.cast('p', LF.ob.spec + '_shot', LF.C.W * x, LF.H * 0.75); return false; } const was = n(true); LF.net.role === 'guest' ? LF.netThrow(0, -1) : LF.launch('p', 0, -1); return n(true) > was; }, f, { timeout: 14000, polling: 200 }).then(() => true, () => false);   // its class's projectile, once the card is ready
// one of each of a class's other three, a trap with nothing in it and a specimen on its way; and what stands there, as both phones should have it: each thing's card, whose, health, level
const stand = P => P.page.evaluate(async () => { const c = LF.ob.spec, y = LF.H; for (const [f, x, q] of [['wall', .25, .66], ['trap', .8, .7], ['beast', .5, .8]]) { LF.G.p.slots.fill(null); LF.cast('p', c + '_' + f, LF.C.W * x, y * q); await new Promise(r => setTimeout(r, 250)); } });
const board = (P, flip) => P.page.evaluate(flip => LF.things().filter(([k]) => k !== 'spear').map(([k, o]) => [o.card || k, (o.own === 'p') !== flip ? 'Alice' : 'Bob', Math.round(o.hp / 4), o.lv || 1].join(' ')).sort().join(), flip);

const wait = (P, f, a, ms = 15000) => P.page.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
async function matched() {           // two phones, matched: Alice searched first, so hers runs the match
  const [A, B] = await Promise.all([phone('Alice'), phone('Bob')]);
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 8000 });
  await battle(A); await A.page.waitForTimeout(400); await battle(B);
  await Promise.all([intoArena(A), intoArena(B)]); await Promise.all([playing(A), playing(B)]);
  return [A, B];
}
const close = (...P) => Promise.all(P.map(q => q.context.close().catch(() => {})));
const goesOn = async P => { const a = await st(P); await sleep(800); const b = await st(P); return b.t > a.t + 0.2 && !b.note && b.scr === 'arena'; };
const same = (a, b) => a.hp[0] === b.hp[1] && a.hp[1] === b.hp[0];
const reach = async (P, Q, f) => { const n = await stars(Q, 'b'); return await fire(P, f) && await wait(Q, n => LF.G.shots.filter(d => d.own === 'b').length > n || LF.G.p.hp < LF.G.p.max, n, 4000); };   // what P plays reaches Q
const won = async (P, id, res) => { const l = await last(P); return !!l && l.id === id && l.res === res; };

// ---- 1. a game lost in the middle of it, the guest's and then the host's; and a connection that drops ----
async function part1() {
  let [A, B] = await matched();
  const a0 = await st(A), b0 = await st(B), id = { A: a0.rk, B: b0.rk };
  check('matched live: Alice hosts, Bob is the guest', a0.role === 'host' && b0.role === 'guest' && a0.mode === 'online', [a0.role, b0.role]);
  check('no words over the arena: the fight screen has said who it is', await A.page.evaluate(() => !document.getElementById('banner') && !/You vs/.test(document.getElementById('arena').textContent)));
  const kb = await B.page.evaluate(() => JSON.parse(localStorage.getItem('lf.resume') || 'null'));
  check('the live match is kept on both phones as it goes', kb && kb.kind === 'live' && kb.rk === id.B && await A.page.evaluate(() => !!localStorage.getItem('lf.resume')), kb && kb.kind);
  for (const P of [A, B]) await A.page.evaluate(() => { for (const s of ['p', 'b']) LF.G[s].slots.fill(null); }), await stand(P);
  await fire(A, 0.5);
  const sB = await crash(B);
  await wait(A, () => LFOnline.room && LFOnline.room.away, null, 5000);
  check('Bob gone: Alice\'s match goes on, nothing said', await goesOn(A) && (await st(A)).away && (await st(A)).role === 'host', await st(A));
  B = await phone('Bob', sB);
  await wait(B, () => LF.scr === 'arena' && LF.net.role === 'guest' && !LF.resume.wait);
  const b1 = await st(B);
  check('Bob\'s next start: straight back into the same match', b1.scr === 'arena' && b1.role === 'guest' && b1.rk === id.B && b1.live === id.B && b1.n === b0.n, b1);
  await wait(B, () => !LF.resume.hold && !LF.net.fresh, null, 10000); await sleep(400);
  const [a3, b3] = [await st(A), await st(B)], cl = [await A.page.evaluate(() => LF.G.clock), await B.page.evaluate(() => LF.G.clock)];
  check('...as it is by now: the same health and the same clock, both going on', !a3.away && same(a3, b3) && Math.abs(cl[0] - cl[1]) < 1 && await goesOn(A) && await goesOn(B), [a3.hp, b3.hp, cl]);
  const q3 = [await board(A, false), await board(B, true)]; check('...and everything that stands there, both classes\' walls, traps and specimens', q3[0] === q3[1] && /charge_trap Alice/.test(q3[0]) && /fluid_trap Bob/.test(q3[0]) && /bear Bob/.test(q3[0]), q3);
  check('...and what he plays reaches her match', await reach(B, A, 0.4));

  const sA = await crash(A);
  const took = await wait(B, () => LF.net.role === 'host', null, 6000);
  check('Alice gone, whose phone ran it: Bob\'s phone runs it on, nothing said', took && await goesOn(B) && (await st(B)).rk === id.B, await st(B));
  await B.page.evaluate(() => LF.prog.hurt('p', 40));
  const qB = await board(B, true); check('...with everything that stood there still there', /fluid_trap Bob/.test(qB) && /fluid_wall Bob/.test(qB) && /charge_(trap|wall) Alice/.test(qB), qB);
  A = await phone('Alice', sA);
  await wait(A, () => LF.scr === 'arena' && LF.net.role === 'guest' && !LF.resume.wait);
  await wait(A, () => !LF.resume.hold && !LF.net.fresh, null, 10000); await sleep(400);
  const [a4, b4] = [await st(A), await st(B)];
  check('Alice\'s next start: back in the same match as Bob has it now, the damage done meanwhile and all', a4.scr === 'arena' && a4.role === 'guest' && a4.rk === id.A && a4.n === a0.n && same(a4, b4) && b4.hp[0] <= b3.hp[0] - 40 + 1 && await goesOn(A) && await goesOn(B), [a4, b4]);
  const q4 = [await board(A, false), await board(B, true)]; check('...and everything that stands there', q4[0] === q4[1] && q4[0].length > 0, q4);
  check('...and what she plays reaches his phone', await reach(A, B, 0.6));

  await B.page.evaluate(() => { window.__cut = true; window.__ws.at(-1).close(); });
  await wait(A, () => LF.net.role === 'host', null, 6000); await wait(B, () => !document.getElementById('netWait').hidden, null, 4000); const cut = await st(B);
  check('Bob\'s connection drops: his phone says so and waits for it; Alice\'s match goes on', cut.note === 'Reconnecting…' && await goesOn(A) && (await st(A)).role === 'host', [cut, await st(A)]);
  await B.page.evaluate(() => { window.__cut = false; });
  await wait(B, () => LF.net.up && LF.net.role === 'guest' && !LF.net.fresh); await sleep(400);
  const c = [await st(A), await st(B)];
  check('...back: the one match on both phones, nothing said', same(...c) && c[1].role === 'guest' && c[0].rk === id.A && c[1].rk === id.B && await goesOn(A) && await goesOn(B), c);

  await A.page.evaluate(() => LF.prog.hurt('b', 99999));
  await Promise.all([A, B].map(P => P.page.waitForSelector('#res', { timeout: 20000 })));
  const [la, lb] = [await last(A), await last(B)];
  check('finished: a win for Alice and a defeat for Bob, each once, neither left unfinished', la.id === id.A && la.res === 'win' && !la.ab && la.n === a0.n + 1 && lb.id === id.B && lb.res === 'loss' && !lb.ab && lb.n === b0.n + 1, [la, lb]);
  await sleep(800);
  check('...and neither phone keeps the match any more', await A.page.evaluate(() => !localStorage.getItem('lf.resume')) && await B.page.evaluate(() => !localStorage.getItem('lf.resume')));
  await close(A, B);
}

// ---- 2. gone longer than the server keeps the place: the one who stayed plays it out; the one who left sees a defeat ----
async function part2() {
  let [A, B] = await matched();
  const idA = (await st(A)).rk, idB = (await st(B)).rk; await B.page.evaluate(() => { setInterval(() => { if (!LF.net.solo) LF.G.clock = 120; }, 1000); }); const s = await crash(A);   // (the host: Bob's phone takes it over, then has it to itself)
  await wait(B, () => LF.net.solo, null, 200000);   // (3 minutes: GRACE in server/src/index.js. The match's own clock is held meanwhile)
  check('Alice gone for good: Bob plays on, no win handed to him', await B.page.evaluate(() => LF.net.solo) && await goesOn(B) && !(await B.page.$('#res')), await st(B));
  await B.page.evaluate(() => LF.prog.hurt('b', 99999));
  await B.page.waitForSelector('#res', { timeout: 20000 });
  check('...and wins it by winning it', await won(B, idB, 'win'), await last(B));
  A = await phone('Alice', s);
  const shown = await wait(A, () => !!document.getElementById('res'), null, 25000), l = await last(A);
  check('...Alice\'s next start: she is shown the defeat, nothing kept', shown && l.id === idA && l.res === 'loss' && l.ab && await A.page.evaluate(() => !localStorage.getItem('lf.resume') && !LFProgress.pro.live), l);
  await close(A, B);
}

// ---- 3. a friend's duel from the Social tab ----
async function part3() {
  let [A, B] = await Promise.all([phone('Alice'), phone('Bob')]);
  const social = async P => { await idle(P.page); await P.page.click('.nv[data-go="social"]'); await P.page.waitForFunction(() => LF.scr === 'social' && document.querySelector('#socS .soc-acts')); await sleep(350); };
  await social(A); await social(B);
  await A.page.waitForFunction(() => document.querySelector('#socS .soc-near [data-ask]'), null, { timeout: 8000 });
  await A.page.click('#socS .soc-near [data-ask]');
  await B.page.waitForSelector('#askIn:not([hidden])', { timeout: 5000 });
  await B.page.click('#askIn [data-v="1"]');
  await Promise.all([A, B].map(P => P.page.waitForSelector('#vs', { timeout: 15000 })));
  await Promise.all([A, B].map(P => P.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role && LF.net.mode === 'friend' && LF.G.phase === 'play', null, { timeout: 25000 })));
  await sleep(700);
  check('a friend\'s duel: the fight screen lifts on both, and is gone', !(await A.page.$('#vs')) && !(await B.page.$('#vs')) && await goesOn(A) && await goesOn(B));
  const host = (await st(A)).role === 'host' ? A : B, n = host === A ? 'Bob' : 'Alice';
  const s = await crash(host); if (host === A) A = null; else B = null;
  const stay = A || B;
  check('...the one who ran it gone: the other plays on', await wait(stay, () => LF.net.role === 'host', null, 6000) && await goesOn(stay), await st(stay));
  const back = await phone(host.name, s);
  await wait(back, () => LF.scr === 'arena' && LF.net.role === 'guest' && LF.net.mode === 'friend' && !LF.resume.wait && !LF.resume.hold && !LF.net.fresh, null, 20000); await sleep(400);
  const [x, y] = [await st(stay), await st(back)];
  check('...and is back in it as it is by now', y.role === 'guest' && y.mode === 'friend' && y.foe.includes(n) && same(x, y) && await goesOn(stay) && await goesOn(back), [x, y]);
  await close(stay, back);
}

// ---- 4. put away (another app), not closed: the connection still open, no word from it ----
async function part4() {
  const [A, B] = await matched(), a0 = await st(A), b0 = await st(B);
  await A.page.evaluate(() => window.__away(true));
  const took = await wait(B, () => LF.net.role === 'host', null, 5000);
  check('Alice\'s phone, which ran it, put away: Bob\'s takes it over, nothing stops', took && await goesOn(B), await st(B));
  await B.page.evaluate(() => LF.prog.hurt('b', 30)); await sleep(1500);
  await A.page.evaluate(() => window.__away(false));
  await wait(A, () => LF.net.role === 'guest' && !LF.net.fresh && !LF.net.back, null, 6000); await sleep(400);
  const [a1, b1] = [await st(A), await st(B)];
  check('...taken out again: back in the match as it is, on both', a1.role === 'guest' && b1.role === 'host' && same(a1, b1) && a1.rk === a0.rk && await goesOn(A) && await goesOn(B), [a1, b1]);
  await A.page.evaluate(() => window.__away(true)); await sleep(600);
  check('put away as the guest: the other goes on', await goesOn(B), await st(B));
  await A.page.evaluate(() => window.__away(false)); await sleep(1200);
  check('...and back', (await st(A)).role === 'guest' && same(await st(A), await st(B)) && await goesOn(A), await st(A));
  // the match ends while the one who runs it is away
  await B.page.evaluate(() => window.__away(true));
  await wait(A, () => LF.net.role === 'host', null, 5000);
  await A.page.evaluate(() => LF.prog.hurt('b', 99999));
  await A.page.waitForSelector('#res', { timeout: 20000 });
  check('Bob away as it ends: Alice wins', await won(A, a0.rk, 'win'), await last(A));
  await sleep(2500);
  await B.page.evaluate(() => window.__away(false));
  await B.page.waitForSelector('#res', { timeout: 20000 }).catch(() => {});
  check('...Bob back: he is shown his defeat, never a draw', await won(B, b0.rk, 'loss') && !!(await B.page.$('#res')), await last(B));
  await close(A, B);
}

// ---- 5. the fight screen: it comes up the moment they match, and lifts on both at once when both have loaded ----
async function part5() {
  const [A, B] = await Promise.all([phone('Alice'), phone('Bob')]);
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 8000 });
  for (const P of [A, B]) await P.page.evaluate(() => { window.__tr = []; let was = ''; setInterval(() => { const q = [document.getElementById('vs') ? 'vs' : '', LF.duel.HOLD.on ? 'held' : '', LF.net.role || '', LF.G.phase].join(); if (q !== was) { was = q; const a = LF.arena3d(); window.__tr.push([Date.now(), q, !a.want || !!a.err || a.on && LF.arenaKit().duel]); } }, 15); });
  await battle(A); await A.page.waitForTimeout(400); await battle(B);
  await Promise.all([A, B].map(P => P.page.waitForSelector('#vs', { timeout: 15000 }))); await sleep(500);
  await A.page.click('#vs').catch(() => {});                    // Alice taps hers away; Bob watches his
  await A.page.waitForFunction(() => LF.net.role, null, { timeout: 8000 }); await sleep(500);
  const a = await A.page.evaluate(() => ({ vs: !!document.getElementById('vs'), held: LF.duel.HOLD.on, ph: LF.G.phase, live: !!LFProgress.pro.live }));
  check('tapped away on one phone: it waits on the fight screen for the other, the duel ready under it, nothing counted yet', a.vs && a.held && a.ph === 'wait' && !a.live, a);
  await Promise.all([playing(A), playing(B)]);
  const tr = await Promise.all([A, B].map(P => P.page.evaluate(() => window.__tr))), first = (l, f) => (l.find(q => f(q[1])) || [0])[0];
  const off = tr.map(l => { const i = l.findIndex(q => q[1].includes('held')); return first(l.slice(i), q => !q.includes('held')); }), play = tr.map(l => first(l, q => q.endsWith('play') && /host|guest/.test(q)));
  check('...both lift together', Math.abs(off[0] - off[1]) < 600, { apart: off[1] - off[0], up: tr.map((l, i) => off[i] - first(l, q => q.startsWith('vs'))) });
  check('...with the match\'s arena built on both', tr.every((l, i) => l.find(q => q[0] === off[i])[2]), tr.map((l, i) => l.find(q => q[0] === off[i])));
  check('...and the match starts together, after they have', Math.abs(play[0] - play[1]) < 600 && play[0] >= off[0] && play[1] >= off[1], [play[0] - off[0], play[1] - off[1], play[1] - play[0]]);
  await sleep(700);
  check('...the fight screens gone, the match counted', !(await A.page.$('#vs')) && !(await B.page.$('#vs')) && !!(await st(A)).live && !!(await st(B)).live);
  await close(A, B);
  // one gone before it began: no match, nothing lost
  const [C, D] = await Promise.all([phone('Cleo'), phone('Dan')]);
  await C.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 8000 });
  await battle(C); await C.page.waitForTimeout(300); await battle(D);
  await Promise.all([C, D].map(P => P.page.waitForSelector('#vs', { timeout: 15000 })));
  const n = (await st(C)).n;
  await C.page.waitForFunction(() => LF.net.role, null, { timeout: 8000 });
  await D.page.evaluate(() => { LF.endDuel('You left the duel'); });
  const homeC = await wait(C, () => LF.scr === 'home' && !document.getElementById('vs') && !LF.prog.RK, null, 12000);
  check('one leaves while the fight screen is up: the other is Home, no match counted', homeC && (await st(C)).n === n && !(await st(C)).live, await st(C));
  await close(C, D);
}

// ---- 6. matched while the robot is still on its way down the tube: put together at once (with all of its animation on) ----
async function part6() {
  const [A, B] = await Promise.all([phone('Alice', null, 'no-preference'), phone('Bob', null, 'no-preference')]);
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 8000 });
  for (const P of [A, B]) await P.page.evaluate(() => { const T = window.__t = {}; const at = k => { T[k] = T[k] || performance.now(); }; setInterval(() => { if (document.getElementById('mm')) at('mm'); if (LFOnline.room) at('match'); if (document.getElementById('vs')) at('vs'); if (LF.net.role && LF.G.phase === 'play') at('play'); }, 10); });
  await Promise.all([A, B].map(async P => { await idle(P.page); await P.page.click('#hub [data-act="battle"]'); }));
  await Promise.all([A, B].map(P => P.page.waitForFunction(() => window.__t.play, null, { timeout: 30000 })));
  const t = await Promise.all([A, B].map(P => P.page.evaluate(() => window.__t))), up = t.map(q => Math.round(q.vs - q.match)), ride = t.map(q => Math.round(q.match - q.mm));
  check('both press FIGHT together: matched before the tube is done, and the fight screen is up within a second and a half', ride.every(v => v < 2500) && up.every(v => v < 1500), { matchedAfter: ride, fightScreenAfter: up });
  await close(A, B);
}

// ---- 7. back after more than a minute: still in ----
async function part7() {
  let [A, B] = await matched(); const id = (await st(A)).rk, s = await crash(A);
  await wait(B, () => LF.net.role === 'host', null, 6000); await sleep(65000);
  check('Alice gone for over a minute: Bob is still playing', !(await B.page.evaluate(() => LF.net.solo)) && await goesOn(B), await st(B));
  A = await phone('Alice', s);
  await wait(A, () => LF.net.role === 'guest' && !LF.resume.wait && !LF.resume.hold && !LF.net.fresh, null, 20000); await sleep(400);
  const [x, y] = [await st(A), await st(B)];
  check('...and she is let back into it', x.rk === id && x.role === 'guest' && same(x, y) && await goesOn(A), [x, y]);
  await close(A, B);
}
// ---- 8. it ended while one was gone, and the other has moved on: the one who comes back is told how it really ended ----
async function part8() {
  for (const [how, res] of [['gives up', 'win'], ['wins, and starts another search', 'loss'], ['loses, and starts another search', 'win']]) {
    let [A, B] = await matched(); const id = (await st(A)).rk, s = await crash(A);
    await wait(B, () => LF.net.role === 'host', null, 6000);
    if (res === 'win' && how === 'gives up') await B.page.evaluate(() => LF.endDuel('You left the duel'));
    else { await B.page.evaluate(w => LF.prog.hurt(w ? 'b' : 'p', 99999), res === 'loss'); await B.page.waitForSelector('#res', { timeout: 25000 }); await home(B); await battle(B); await sleep(500); await B.page.evaluate(() => LFUI.match.cancel()); }
    await sleep(400);
    A = await phone('Alice', s); await wait(A, () => !!document.getElementById('res'), null, 25000);
    check(`the other ${how}: back, it is a ${res === 'win' ? 'win' : 'defeat'}`, await won(A, id, res) && !(await st(A)).live, await last(A));
    await close(A, B);
  }
}

for (const [i, f] of [part1, part2, part3, part4, part5, part6, part7, part8].entries()) if (PARTS.includes(i + 1)) try { await f(); } catch (err) { fail++; console.log(`FAIL part ${i + 1}`, err.stack || err.message); }

check('no page errors', !allErrors.length, allErrors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
