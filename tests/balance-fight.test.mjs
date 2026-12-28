// Headless check that a published balance is in the next match, also on a phone that has had the game open all along (the owner, 2026-12-20: they had just
// published that rubber hands don't grow, and met a level 6 one that was bigger than theirs). FIGHT, a duel's versus and the menu pages ask for the newest
// numbers (LFBalanceNet.fresh); a match never waits for them, and one being played keeps what it began with.
// Needs a local server with a key of its own: npm run server:dev (LAB_KEY local-balance-lab-key).
// Usage: node tests/balance-fight.test.mjs [ws://127.0.0.1:8799/ws] [key]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import '../js/core/classes.js';
import '../js/balance.js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', KEY = process.argv[3] || 'local-balance-lab-key', API = WS.replace(/^ws/, 'http').replace(/\/ws$/, '/balance/');
await needServer(WS);
const B = globalThis.LFBalance;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const nap = ms => new Promise(r => setTimeout(r, ms));

// the Balance Lab's side: what it sends when Publish is pressed
const call = async (what, body) => (await fetch(API + what, { method: 'POST', body: JSON.stringify(body) })).json();
const { token } = await call('login', { key: KEY });
async function publish(over) {
  const cfg = B.defaults(); for (const k in over) B.set(cfg, k, over[k]);
  const hash = B.hash(cfg), all = await call('all', { token });
  await call('test', { token, base: all.test ? all.test.rev : 0, name: 'Test', hash, pack: B.pack(cfg) });
  const r = await call('publish', { token, live: all.live ? all.live.v : 0, hash, name: 'Test', changes: [] });
  if (!r.ok) throw new Error('not published: ' + r.e);
  return hash;
}
const FLAT = { 'hand.reachUp2': 1, 'hand.reachUp3': 1, 'hand.reachUp4': 1 }, n = Date.now() % 1000;   // (the local database remembers the last run: other numbers each time)

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu'] }), errors = [];
try {
  await publish({ 'spear.hp': 100 + n });                  // what was out as the game was opened: hands grow
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); context.setDefaultTimeout(90000);
  await context.addInitScript(u => localStorage.setItem('lf.online.url', u), WS);
  const page = await context.newPage(), E = (f, a) => page.evaluate(f, a), till = (f, a) => page.waitForFunction(f, a); page.on('pageerror', e => errors.push(e.message));
  let asks = 0; page.on('request', r => { if (/balance\/live/.test(r.url())) asks++; });
  await page.goto(URL_); await till(() => window.LF && LF.G && window.LFProgress && LFProgress.pro);
  await E(() => { LF.prog.HOST.setName('Ana'); Object.assign(LF_CONFIG.online, { wait: 120, alone: 5 }); LF.prog.HOST.dev.skipTutorial(); LF.prog.HOST.dev.unlockCards(); });
  if (await page.$('#tdone')) await page.click('#tdone [data-act="go"]'); await till(() => !document.getElementById('tdone') && LF.scr === 'home' && LFOnline.up);
  await till(h => LF.BALS.live.cfg.cards.spear.hp === h, 100 + n);
  const hands = () => E(() => { const G = LF.G; G.p.lv.hand = 3; G.b.lv.hand = 6; return [LF.CARDS.hand.lv[2], LF.CARDS.hand.lv[5], LF.BAL.id]; });
  const home = () => till(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy);
  const fight = async () => { await home(); await page.click('#hub [data-act="battle"]'); await page.waitForSelector('#mm'); };
  const arena = async () => { await page.waitForSelector('#vs'); await nap(700); await page.click('#vs').catch(() => {}); await till(() => LF.scr === 'arena' && !LFUI.match.busy); };
  const leave = () => E(() => LF.prog.HOST.goHome());
  let r = await hands(); check('as the game was opened: a level 6 hand reaches further than a level 3', r[1] > r[0], r);

  // published while the game stays open on Home
  await nap(1500); let was = asks; const flat = await publish({ 'spear.hp': 100 + n, ...FLAT }); await nap(1500);
  r = await hands(); check('published, nothing pressed: the phone hasn\'t heard', r[2] !== flat && asks === was, [r, asks - was]);
  await fight(); await till(h => LF.BAL.id === h, flat); check('FIGHT: it has the new numbers while it searches', await E(() => LF.scr) === 'home' && asks === was + 1, asks - was);
  await arena(); r = await hands(); check('the match has them', r[2] === flat, r);
  r = await E(() => { const G = LF.G; LF.manual(true); LF.bot(false); G.gate = 0; G.wait = 0; LF.cast('p', 'hand', 120, LF.H * 0.8); LF.cast('b', 'hand', 280, LF.H * 0.2); return [G.hands.map(h => [h.own, h.lv, h.r]), G.b.max > 0]; });
  check('...and a bot\'s level 6 hand reaches exactly as far as your level 3', r[0].length === 2 && r[0][0][1] !== r[0][1][1] && r[0][0][2] === r[0][1][2], r);

  // published in the middle of a match: it goes on as it began, and the next one has it
  const third = await publish({ 'spear.hp': 2000 + n, ...FLAT }); await E(() => LFBalanceNet.refresh()); await till(h => LFBalanceNet.live && LF.BALS.live.cfg.cards.spear.hp === h, 2000 + n);
  check('a match being played keeps what it began with', await E(() => LF.BAL.id) === flat && third !== flat);

  // no answer: the match starts all the same, with what the phone had
  await E(() => LF.manual(false)); await leave(); await home();
  await context.route(/\/balance\/live/, async q => { await nap(25000); await q.abort().catch(() => {}); });
  const fourth = await publish({ 'spear.hp': 3000 + n }); const t0 = Date.now(); await fight(); await arena();
  check('the server doesn\'t answer: the match starts anyway, with the last the phone heard of (what came during the match before)', await E(() => LF.BAL.id) === third && Date.now() - t0 < 20000, Date.now() - t0);
  await context.unroute(/\/balance\/live/);

  // a menu page asks as it opens (practice and the Sandbox start at once from there), but not at every tap
  await leave(); await home(); await nap(Math.max(0, t0 + 32000 - Date.now())); await E(() => LF.prog.HOST.page('build')); await till(h => LF.BAL.id === h, fourth); check('a menu page opened later: it catches up', true);
  was = asks; await E(() => { for (let i = 0; i < 6; i++) { LF.prog.HOST.page('build'); LF.prog.HOST.page('home'); } }); check('going from page to page doesn\'t ask again and again', asks === was, asks - was);

  // a duel with a friend: each round's versus asks
  was = asks; await E(() => { window.vs = LFUI.match.duel(LFMatchmaking.makeOpponent(LFProgress.findRequest()), () => {}); }); for (let i = 0; i < 100 && asks === was; i++) await nap(100); check('a duel\'s versus asks too', asks === was + 1, asks - was); await E(() => window.vs.close());
  check('no errors', !errors.length, errors);
} catch (e) { check('the test ran to its end', false, String(e.stack || e)); }
await browser.close();
await publish({ 'spear.hp': 50 + (n % 7) / 100 }).catch(() => {});   // (the local server goes back to about what it started with)
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
