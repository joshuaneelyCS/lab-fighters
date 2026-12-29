// Gifts in the game (js/ui/send.js, js/core/gifts.js): the owner's phone has Send on a friend's card, a player's doesn't; the owner
// picks Credits, Platinum Credits, a robot colour, a construct, a case and the Bad Pass and sends them; the friend's phone shows who it
// is from and what came, everything is in their save at once and saved to their account, Collect brings the money to the bar and
// opens the case, and it never comes twice. A gift that comes during a match waits for the menu; one sent while their game is closed
// comes when it's opened. Two headless phones against a local server started with the test flag (?gift=1 makes the owner's phone):
//   npm run server:dev, then node tests/gift.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(WS);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const run = Math.random().toString(36).slice(2, 8);

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (P, name) => { if (SHOTS) await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const until = (P, f, ms = 8000, arg) => P.page.waitForFunction(f, arg, { timeout: ms }).then(() => true, () => false);

async function phone(name, { owner = false } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(u => { if (location.protocol === 'file:') localStorage.setItem('lf.online.url', u); }, `${WS}?net=${run}-${name}${owner ? '&gift=1' : ''}`);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(name + ': ' + e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|net::|WebSocket|status of 409/.test(m.text())) { errors.push(m.text()); allErrors.push(name + ': ' + m.text()); } });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => LF.prog.HOST.setName(n), name);
  const P = { page, context, errors, name };
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  return P;
}
async function tap(P, sel) {
  const r = await P.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error(P.name + ': no ' + sel);
  await P.page.touchscreen.tap(r.x, r.y);
}
const idle = P => P.page.waitForFunction(() => !document.querySelector('.ov,.sh') && !LF.kit.K.on, null, { timeout: 8000 });
async function social(P) { await idle(P); await tap(P, '.nv[data-go="social"]'); await P.page.waitForFunction(() => LF.scr === 'social' && document.querySelector('#socS .soc-acts')); await sleep(350); }
const code = P => P.page.evaluate(() => LFOnline.social.code);
const toast = P => P.page.evaluate(() => document.getElementById('toast').textContent);
const state = P => P.page.evaluate(() => { const p = LFProgress.pro; return { coins: p.coins, bucks: p.bucks, skins: p.skins.slice(), fungus: !!LF.ob.own.fungus, pass: !!(p.pass && p.pass.own), cases: p.cases.length, opened: p.opened.length, gifts: p.gifts.slice(), acc: LFAccount.info.state }; });
const collect = async P => { await P.page.evaluate(() => LF.kit.skip()); await until(P, () => !document.getElementById('kitGo').hidden, 8000); await P.page.click('#kitGo'); await until(P, () => !LF.kit.K.on); await sleep(400); };
async function send(O, to, picks) {   // the owner's phone: the friend's card, Send, the picks, Send
  await social(O);
  await tap(O, `#socS [data-fr="${to}"]`);
  await O.page.waitForSelector('.soc-sh [data-v="send"]', { timeout: 4000 });
  await tap(O, '.soc-sh [data-v="send"]');
  await O.page.waitForSelector('.gf-out .gf-g');
  for (const [sel, n] of picks) for (let i = 0; i < n; i++) { await tap(O, `.gf-out ${sel}`); await sleep(60); }
  const sheet = await O.page.evaluate(() => ({ title: document.querySelector('.gf-out h2').textContent, on: [...document.querySelectorAll('.gf-out .gf-t.on')].map(b => b.dataset.k + ':' + (b.dataset.v || '') + ':' + b.querySelector('b').textContent), off: document.querySelector('.gf-out [data-v="send"]').disabled }));
  await shot(O, 'g-send-' + picks.length);
  await tap(O, '.gf-out [data-v="send"]');
  return sheet;
}

try {
  const O = await phone('Josh', { owner: true }), K = await phone('Kid');
  const ko = await code(K), oo = await code(O);
  await O.page.evaluate(c => { LFFriends.add({ code: c }); LFUI.social.render(); }, ko);
  await K.page.evaluate(c => { LFFriends.add({ code: c }); LFUI.social.render(); }, oo);
  await until(O, () => LFOnline.social.giver, 6000);
  check('the server tells the owner\'s phone it may send gifts, and nobody else\'s', await O.page.evaluate(() => LFOnline.social.giver) && !(await K.page.evaluate(() => LFOnline.social.giver)));
  const dev = P => P.page.evaluate(() => [LFProgress.pro.skin, LFProgress.pro.skins.includes('dev'), LFProgress.hasSkin('dev')].join());
  check('so the owner\'s phone has the developer\'s suit, and wears it; nobody else\'s has it', await dev(O) === 'dev,true,true' && await dev(K) === 'classic,false,false', [await dev(O), await dev(K)]);

  // ---- 1. Send is on the owner's phone only ----
  await social(K);
  await tap(K, `#socS [data-fr="${oo}"]`); await K.page.waitForSelector('.soc-sh');
  check('a player\'s friend card has no Send', await K.page.evaluate(() => !document.querySelector('.soc-sh [data-v="send"]')));
  await K.page.evaluate(() => document.querySelector('.soc-sh .x').click()); await sleep(300);
  await K.page.evaluate(() => LF.goHome()); await idle(K);

  // ---- 2. the owner sends a bit of everything ----
  const before = await state(K);
  check('the kid hasn\'t the Foxfire Fungus, the gold robot or the Bad Pass yet', !before.fungus && !before.skins.includes('gold') && !before.pass, before);
  const sheet = await send(O, ko, [['[data-k="coins"]', 2], ['[data-k="bucks"]', 1], ['[data-k="skins"][data-v="gold"]', 1], ['[data-k="skins"][data-v="subject"]', 1], ['[data-k="cards"][data-v="fungus"]', 2], ['[data-k="cases"][data-v="small"]', 1], ['[data-k="pass"]', 1]]);
  check('the sheet is theirs and shows each pick with its amount', sheet.title === 'Kid' && sheet.on.join() === 'coins::1,000,bucks::100,pass::,cases:small:×1,skins:gold:,skins:subject:,cards:fungus:×5' && !sheet.off, sheet);
  check('the owner hears it was sent', await until(O, () => /Sent to Kid/.test(document.getElementById('toast').textContent), 5000), await toast(O));

  // ---- 3. it comes up on the kid's Home, from the owner, and is in the save at once ----
  check('the gift comes up on the kid\'s phone', await until(K, () => !!document.querySelector('.gf-in'), 8000));
  const pop = await K.page.evaluate(() => ({ from: document.querySelector('.gf-in h2').textContent, pic: document.querySelector('.gf-in .gf-from img').src.split('/').pop(), tiles: [...document.querySelectorAll('.gf-in .gf-t')].map(t => t.getAttribute('aria-label')), x: !!document.querySelector('.gf-in .x') }));
  check('it says who it is from (the owner in the developer\'s suit) and shows each thing, and can only be collected', pop.from === 'Josh' && /^bot-dev\./.test(pop.pic) && pop.tiles.join('|') === '1,000 Credits|100 Platinum Credits|Bad Pass|Gold|Test Subject|1 Small Specimen Case|5 Foxfire Fungus' && !pop.x, pop);
  const now = await state(K);
  check('everything is in the save: credits, Platinum, the colour, the construct, the pass, the case', now.coins === before.coins + 1000 && now.bucks === before.bucks + 100 && now.skins.includes('gold') && now.fungus && now.pass && now.cases === before.cases + 1 && now.gifts.length === 1, now);
  const bar = await K.page.evaluate(() => document.querySelector('#resbar [data-coin] b').textContent);
  check('the bar keeps the old balance until it lands', bar === before.coins.toLocaleString('en-US') || bar === String(before.coins), bar);
  await sleep(700); await shot(K, 'g-in');
  check('the account has it, and then the server forgets it', await until(K, () => LFAccount.info.state === 'saved', 8000));
  await tap(K, '.gf-in [data-v="ok"]');
  check('Collect: the case opens', await until(K, () => LF.kit.K.on, 8000));
  await collect(K);
  const after = await state(K);
  check('...and the bar shows the new balance', await until(K, c => document.querySelector('#resbar [data-coin] b') && document.querySelector('#resbar [data-coin] b').textContent.replace(/\D/g, '') === String(c), 6000, after.coins), after.coins);
  check('the case was opened, nothing left over', after.cases === 0 && after.opened === before.opened + 1, after);
  check('the gold robot is theirs to wear, and the testers\' suit', await K.page.evaluate(() => LFProgress.setSkin('gold') && LFProgress.setSkin('subject') && LFProgress.setSkin('gold')));

  // ---- 4. never twice: the page opened again ----
  await K.page.reload(); await K.page.waitForFunction(() => window.LFProgress && LFProgress.pro && LF.scr === 'home', null, { timeout: 15000 });
  await sleep(3500);
  const again = await state(K);
  check('opened again, the gift doesn\'t come back', !(await K.page.evaluate(() => !!document.querySelector('.gf-in'))) && again.coins === after.coins && again.gifts.length === 1, again);

  // ---- 5. during a match it waits for the menu ----
  await K.page.evaluate(() => LF.prog.HOST.practice()); await until(K, () => LF.scr === 'arena', 6000);
  await send(O, ko, [['[data-k="coins"]', 1]]);
  check('in a match, it is held', await until(K, () => LFUI.send.queue.length === 1, 6000) && !(await K.page.evaluate(() => !!document.querySelector('.gf-in'))) && (await state(K)).coins === after.coins);
  await K.page.evaluate(() => LF.goHome());
  check('back on Home, it comes up', await until(K, () => !!document.querySelector('.gf-in'), 8000) && (await state(K)).coins === after.coins + 500);
  await tap(K, '.gf-in [data-v="ok"]'); await idle(K);

  // ---- 5b. in the Laboratory: it comes up there, and the construct is there behind it at once (a friend was sent cards and didn't see them, 2026-12-19) ----
  await tap(K, '.nv[data-go="build"]'); await until(K, () => LF.scr === 'build');
  const cell = k => K.page.evaluate(k => document.querySelector(`#cardsL .hcell[data-k="${k}"]`).className.includes('s-own'), k), had = await cell('frog');
  await send(O, ko, [['[data-k="cards"][data-v="frog"]', 1]]);
  check('in the Laboratory a gift comes up too, and its construct is built there at once', !had && await until(K, () => !!document.querySelector('.gf-in'), 8000) && await cell('frog'), had);
  await tap(K, '.gf-in [data-v="ok"]'); await idle(K);
  check('a gift with something newer than this copy of the game is left on the server till it has updated, not thrown away', await K.page.evaluate(() => LFGifts.newer({ coins: 0, skins: [], songs: [], cards: { frog: 1, zebra: 2 }, cases: {}, pass: false }) && !LFGifts.newer({ coins: 5, skins: ['gold'], songs: [], cards: { frog: 1 }, cases: { small: 1 }, pass: true })));

  // ---- 6. sent while their game is closed: it comes when it's opened ----
  await K.page.goto('about:blank');
  await send(O, ko, [['[data-k="bucks"]', 2]]);
  check('the owner hears it was sent, though the kid isn\'t there', await until(O, () => /Sent to Kid/.test(document.getElementById('toast').textContent), 5000));
  const b0 = again.bucks;
  await K.page.goto(URL_); await K.page.waitForFunction(() => window.LFProgress && LFProgress.pro && LF.scr === 'home', null, { timeout: 15000 });
  check('the kid opens the game: there it is', await until(K, () => !!document.querySelector('.gf-in'), 12000) && (await state(K)).bucks === b0 + 500, await state(K));
  await tap(K, '.gf-in [data-v="ok"]');

  check('no errors on either phone', !allErrors.length, allErrors.slice(0, 5));
  await O.context.close(); await K.context.close();
} catch (err) { fail++; console.log('FAIL ', err && err.stack || err); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
