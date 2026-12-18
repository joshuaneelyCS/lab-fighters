// Headless checks for going back into a live match after a crash (index.html, "back into a match"; js/net/online.js: rejoin):
// two phones matched online play each other; one is lost in the middle of it (its page gone, its connection with it), and its
// next start takes it straight back into the same match, on the matchmaking server's room it had: the guest's catches up with
// the host's word, the host's runs the duel on from what it kept. While one is away, or on its way back in, the other's board
// waits for it, saying so, so nobody is beaten while their game was gone. Finished, each phone settles it once, as usual. Back too late (the
// server has given the match to the other player): a win for the one who stayed, a defeat for the one who was lost, and Home.
// A phone whose own connection drops for a while (no crash) reconnects by itself: both boards wait meanwhile, its own saying so.
// A friend's duel from the Social tab comes back the same way. Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// A crash is played by copying the phone's storage, as it is at that moment, into a fresh browser and closing the old one.
// Usage: node tests/resume-online.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(WS);
const run = Math.random().toString(36).slice(2, 8);   // this run's own network: phones from other runs never count as near

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];

// a phone: a fresh browser on this run's network; store: the storage of one that was lost, as it was at that moment
async function phone(name, store = null) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([u, s]) => {
    if (s && !localStorage.getItem('__copied')) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('__copied', '1'); }
    localStorage.setItem('lf.online.url', u);
    Object.assign(window, { __lfWait: { wait: 120, alone: 120 } });   // (these phones draw in software: two people's parts can't race a bot)
    const W = window.WebSocket;       // the phone's connections, and a way to cut it off (__cut: no new one can be made)
    window.__ws = [];
    window.WebSocket = Object.assign(function (u, p) { if (window.__cut) throw new Error('cut off'); const s = p === undefined ? new W(u) : new W(u, p); window.__ws.push(s); return s; }, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
    window.WebSocket.prototype = W.prototype;
  }, [`${WS}?net=${run}-home`, store]);
  const page = await context.newPage();
  page.on('pageerror', e => allErrors.push(name + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|net::|WebSocket|status of 409/.test(m.text())) allErrors.push(name + ': ' + m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro, null, { polling: 'raf' });
  await page.evaluate(() => Object.assign(LF_CONFIG.online, window.__lfWait));
  const P = { page, context, name };
  if (!store) {
    await page.evaluate(n => LF.prog.HOST.setName(n), name);
    await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
    await page.waitForSelector('#tdone [data-act="go"]');
    await page.click('#tdone [data-act="go"]');
    await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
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
  await P.page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK, null, { timeout: 8000 });
}
const playing = P => P.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role && !LF.resume.wait && !LF.resume.hold, null, { timeout: 15000 });
const st = P => P.page.evaluate(() => ({ scr: LF.scr, role: LF.net.role, mode: LF.net.mode, rk: LF.prog.RK && LF.prog.RK.id, live: LFProgress.pro.live && LFProgress.pro.live.id, n: LFProgress.pro.history.length,
  t: LF.G.t, hp: [LF.G.p.hp, LF.G.b.hp], away: !!(LFOnline.room && LFOnline.room.away), foe: document.getElementById('foeN').textContent, note: document.getElementById('netWait').hidden ? '' : document.getElementById('netWait').textContent }));
const last = P => P.page.evaluate(() => { const h = LFProgress.pro.history[0]; return h && { id: h.id, res: h.res, ab: !!h.ab, n: LFProgress.pro.history.length }; });
async function home(P) { await P.page.evaluate(() => LFUI.results.skip()); await P.page.click('#res [data-act="home"]'); await P.page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home'); }
const stars = (P, own) => P.page.evaluate(o => LF.G.shots.filter(d => d.own === o).length, own);
const fire = (P, f) => P.page.waitForFunction(x => LF.shoot('p', LF.C.W * x, LF.H * 0.75, 0, -1), f, { timeout: 14000, polling: 200 }).then(() => true, () => false);   // a star, once the card is ready

try {
  // ---- 1. Alice and Bob matched: Alice searched first, so her phone runs the match ----
  let A = await phone('Alice'), B = await phone('Bob');
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 8000 });
  await battle(A); await A.page.waitForTimeout(400); await battle(B);
  await Promise.all([intoArena(A), intoArena(B)]);
  await Promise.all([playing(A), playing(B)]);
  const a0 = await st(A), b0 = await st(B), id = { A: a0.rk, B: b0.rk };
  check('matched live: Alice hosts, Bob is the guest', a0.role === 'host' && b0.role === 'guest' && a0.mode === 'online', [a0.role, b0.role]);
  const kb = await B.page.evaluate(() => JSON.parse(localStorage.getItem('lf.resume') || 'null'));
  check('the live match is kept on both phones as it goes', kb && kb.kind === 'live' && kb.rk === id.B && await A.page.evaluate(() => !!localStorage.getItem('lf.resume')), kb && kb.kind);

  // ---- 2. Bob's game is lost mid-match: Alice's match goes on; Bob's next start takes him straight back into it ----
  await A.page.evaluate(() => LF.shoot('p', LF.C.W / 2, LF.H * 0.75, 0, -1));
  const sB = await crash(B);
  await A.page.waitForFunction(() => LFOnline.room && LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  const a1 = await st(A); await A.page.waitForTimeout(800); const a2 = await st(A);
  check('Bob gone: Alice is told he is away, and her match waits for him, saying so', a1.away && a2.t === a1.t && a2.role === 'host' && a2.note === 'Waiting for Bob', [a1.away, a1.t, a2.t, a2.note]);
  B = await phone('Bob', sB);
  await B.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role === 'guest' && !LF.resume.wait, null, { timeout: 15000 }).catch(() => {});
  const b1 = await st(B);
  check('Bob\'s next start: straight back into the same match, as the guest', b1.scr === 'arena' && b1.role === 'guest' && b1.rk === id.B && b1.live === id.B && b1.n === b0.n, b1);
  await A.page.waitForFunction(() => LFOnline.room && !LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  await B.page.waitForTimeout(600);
  const [a3, b3] = [await st(A), await st(B)];
  check('...Alice is told he is back, and his phone shows her match (the same health, his and hers)', !a3.away && a3.role === 'host' && b3.hp[0] === a3.hp[1] && b3.hp[1] === a3.hp[0], [a3.hp, b3.hp]);
  await B.page.waitForFunction(() => !LF.resume.hold, null, { timeout: 10000 }).catch(() => {});
  await A.page.waitForTimeout(300);
  const a3b = await st(A); await A.page.waitForTimeout(800); const a3c = await st(A);
  check('...and once he can see it, her match goes on', a3c.t > a3b.t && !a3c.note, [a3b.t, a3c.t, a3c.note]);
  const bs0 = await stars(A, 'b');
  const fb = await fire(B, 0.4);
  check('...and what he plays now reaches her match', fb && await A.page.waitForFunction(n => LF.G.shots.filter(d => d.own === 'b').length > n || LF.G.p.hp < LF.G.p.max, bs0, { timeout: 4000 }).then(() => true, () => false));

  // ---- 3. now Alice's game is lost: Bob's board waits for her; her next start runs the match on from where it was ----
  const tA = (await st(A)).t, sA = await crash(A);
  await B.page.waitForFunction(() => LFOnline.room && LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  const b4 = await st(B); await B.page.waitForTimeout(800); const b5 = await st(B);
  check('Alice gone: Bob is told she is away, and his board waits for her, saying so', b4.away && b5.t === b4.t && b5.role === 'guest' && b5.note === 'Waiting for Alice', [b4.away, b4.t, b5.t, b5.note]);
  A = await phone('Alice', sA);
  await A.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role === 'host' && !LF.resume.wait, null, { timeout: 15000 }).catch(() => {});
  const a4 = await st(A);
  check('Alice\'s next start: straight back into the same match, running it again from where it was', a4.scr === 'arena' && a4.role === 'host' && a4.rk === id.A && a4.n === a0.n && Math.abs(a4.t - tA) < 2, [a4, tA]);
  await B.page.waitForFunction(() => LFOnline.room && !LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  await A.page.waitForFunction(() => !LF.resume.hold, null, { timeout: 10000 }).catch(() => {});
  const b6 = await st(B); await B.page.waitForTimeout(800); const b7 = await st(B);
  check('...and Bob\'s board goes on with her', !b6.away && b7.t > b6.t && !b7.note, [b6.away, b6.t, b7.t]);
  const as0 = await stars(B, 'b');
  const fa = await fire(A, 0.6);
  check('...and what she plays now reaches his phone', fa && await B.page.waitForFunction(n => LF.G.shots.filter(d => d.own === 'b').length > n || LF.G.p.hp < LF.G.p.max, as0, { timeout: 4000 }).then(() => true, () => false));

  // ---- 3b. Bob's own connection drops for a few seconds (no crash): neither board goes on meanwhile; then both do ----
  await B.page.evaluate(() => { window.__cut = true; window.__ws.at(-1).close(); });
  await B.page.waitForFunction(() => !LF.net.up, null, { timeout: 3000 }).catch(() => {});
  await A.page.waitForFunction(() => LFOnline.room && LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  const c1 = [await st(A), await st(B)]; await sleep(800); const c2 = [await st(A), await st(B)];
  check('Bob\'s connection drops: neither board goes on, his says it is reconnecting, hers waits for him', c2[0].t === c1[0].t && c2[1].t === c1[1].t && c2[1].note === 'Reconnecting…' && c2[0].note === 'Waiting for Bob', [c1.map(x => x.t), c2.map(x => x.t), c2.map(x => x.note)]);
  await sleep(1500);
  await B.page.evaluate(() => { window.__cut = false; });
  await B.page.waitForFunction(() => LF.net.up && LFOnline.room && !LFOnline.room.over, null, { timeout: 15000 }).catch(() => {});
  await A.page.waitForFunction(() => LFOnline.room && !LFOnline.room.away, null, { timeout: 5000 }).catch(() => {});
  await sleep(300); const c3 = [await st(A), await st(B)]; await sleep(800); const c4 = [await st(A), await st(B)];
  check('...back: the same match goes on on both phones, nothing said', c4[0].t > c3[0].t && c4[1].t > c3[1].t && !c4[0].note && !c4[1].note && c4[0].rk === id.A && c4[1].rk === id.B && c4[0].role === 'host' && c4[1].role === 'guest', [c3.map(x => x.t), c4.map(x => x.t), c4.map(x => x.note)]);

  // ---- 4. the match finishes as any other: settled once on each phone, and nothing kept any more ----
  await A.page.evaluate(() => LF.prog.hurt('b', 99999));
  await Promise.all([A.page.waitForSelector('#res', { timeout: 15000 }), B.page.waitForSelector('#res', { timeout: 15000 })]);
  const [la, lb] = [await last(A), await last(B)];
  check('finished: a win for Alice and a defeat for Bob, each once, neither left unfinished', la.id === id.A && la.res === 'win' && !la.ab && la.n === a0.n + 1 && lb.id === id.B && lb.res === 'loss' && !lb.ab && lb.n === b0.n + 1, [la, lb]);
  await sleep(800);
  check('...and neither phone keeps the match any more', await A.page.evaluate(() => !localStorage.getItem('lf.resume')) && await B.page.evaluate(() => !localStorage.getItem('lf.resume')));
  await home(A); await home(B);

  // ---- 5. back too late: the server has given the match to the one who stayed ----
  await battle(A); await A.page.waitForTimeout(400); await battle(B);
  await Promise.all([intoArena(A), intoArena(B)]);
  await Promise.all([playing(A), playing(B)]);
  const id5 = (await st(B)).rk, sB5 = await crash(B);
  await A.page.waitForSelector('#res', { timeout: 70000 }).catch(() => {});   // (the server keeps his place 45 s)
  const la5 = await last(A);
  check('Bob lost and not back in time: Alice wins', la5 && la5.res === 'win' && !la5.ab, la5);
  B = await phone('Bob', sB5);
  await B.page.waitForFunction(() => LF.scr === 'home' && !LF.prog.RK, null, { timeout: 25000 }).catch(() => {});
  const lb5 = await last(B), b8 = await st(B);
  check('...and his next start: Home, the match a defeat, nothing kept', b8.scr === 'home' && lb5.id === id5 && lb5.res === 'loss' && lb5.ab && !b8.live && await B.page.evaluate(() => !localStorage.getItem('lf.resume')), [b8.scr, lb5]);
  await home(A).catch(() => {});

  // ---- 6. a friend's duel from the Social tab comes back the same way ----
  const social = async P => { await idle(P.page); await P.page.click('.nv[data-go="social"]'); await P.page.waitForFunction(() => LF.scr === 'social' && document.querySelector('#socS .soc-acts')); await sleep(350); };
  await social(A); await social(B);
  await A.page.waitForFunction(() => document.querySelector('#socS .soc-near [data-ask]'), null, { timeout: 8000 });
  await A.page.click('#socS .soc-near [data-ask]');
  await B.page.waitForSelector('#askIn:not([hidden])', { timeout: 5000 });
  await B.page.click('#askIn [data-v="1"]');
  await Promise.all([A, B].map(P => P.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role && LF.net.mode === 'friend' && LF.G.phase === 'play', null, { timeout: 20000 })));
  const sB6 = await crash(B);
  B = await phone('Bob', sB6);
  await B.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role === 'guest' && LF.net.mode === 'friend' && !LF.resume.wait, null, { timeout: 15000 }).catch(() => {});
  const b9 = await st(B);
  await B.page.waitForTimeout(800);
  const [a10, b10] = [await st(A), await st(B)];
  check('a friend\'s duel: Bob\'s next start takes him back into it, and it goes on', b9.mode === 'friend' && b9.role === 'guest' && /Alice/.test(b9.foe) && a10.role === 'host' && a10.mode === 'friend' && b10.hp[0] === a10.hp[1], [b9, a10.hp, b10.hp]);
  await A.context.close(); await B.context.close();
} catch (err) { fail++; console.log('FAIL', err.stack || err.message); }

check('no page errors', !allErrors.length, allErrors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
