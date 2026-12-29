// Headless checks for the Founding Tester badge (js/core/tester.js): the owner's phone gives it as part of a gift, with a number of its own that is
// never given to anyone else; it stays in the save, and shows after the tester's name on the versus screen, in the arena, on the winner's film and on
// the results, on the other player's phone as well as their own, in a ranked match and a friend's duel; nobody else and no bot has one.
//   npm run server:dev, then node tests/tester-badge.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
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
const tags = (P, sel) => P.page.evaluate(s => [...document.querySelectorAll(s)].map(e => e.textContent.trim()).join('|'), sel);
const ON = { vs: ['#vs .who.top .tst', '#vs .who.bot .tst'], res: ['#res .who.top .tst', '#res .who.bot .tst'] };
async function gift(O, to, name, picks) {
  await social(O); await tap(O, `#socS [data-fr="${to}"]`); await O.page.waitForSelector('.soc-sh [data-v="send"]'); await tap(O, '.soc-sh [data-v="send"]');
  await O.page.waitForSelector('.gf-out .gf-g'); for (const s of picks) { await tap(O, `.gf-out ${s}`); await sleep(60); }
  const no = await O.page.evaluate(() => document.querySelector('.gf-out [data-k="tester"]').dataset.v); await sleep(200); await shot(O, 'b1-send');
  await tap(O, '.gf-out [data-v="send"]'); await until(O, n => document.getElementById('toast').textContent === 'Sent to ' + n, 6000, name); return no;
}
try {
  const O = await phone('Josh', { owner: true }), K = await phone('Sterling'), M = await phone('Maximilian Smith'), ko = await code(K), mo = await code(M);
  // ---------- the save and the gift, on one phone ----------
  const S = await M.page.evaluate(() => {
    const p = LFProgress.pro, T = LFTester, w = LFGifts.wire({ coins: 5, tester: 7 }), o = {};
    o.none = p.tester === 0 && T.mark('Na') === 'Na' && T.tag(0) === '' && T.of('Na') === 0; o.wire = JSON.stringify(w); o.clean = LFGifts.clean(w).tester; o.again = LFGifts.clean(LFGifts.clean(w)).tester;
    o.newer = LFGifts.newer(w) || LFGifts.newer(LFGifts.clean(w)); o.unknown = LFGifts.newer({ skins: ['tester-7', 'zebra'] }); o.bad = [0, -1, 1000, '3', 1.5].filter(n => T.ok(n)).length;
    o.save = LFSave.clean(Object.assign(JSON.parse(JSON.stringify(p)), { tester: 12, testers: { ABCD2345: 3, nope: 4 } })); o.save = [o.save.tester, JSON.stringify(o.save.testers)].join(); o.icon = LFUI.icon('Cl-t12').id;
    o.bots = 0; for (let i = 0; i < 300; i++) if (T.of(LFMatchmaking.makeOpponent(LFProgress.findRequest()).icon)) o.bots++;
    return o;
  });
  check('nobody starts with one, and no bot has one', S.none && S.bots === 0, S);
  check('it travels as something the server passes on, is read back, and a newer thing beside it still waits', S.wire === '{"coins":5,"skins":["tester-7"]}' && S.clean === 7 && S.again === 7 && !S.newer && S.unknown && !S.bad, S);
  check('the save keeps it, and the owner\'s list of whose is which', S.save === '12,{"ABCD2345":3}', S.save);
  check('the icon it rides on still reads as the icon', S.icon === 'Cl', S.icon);
  // ---------- given, each their own number ----------
  await O.page.evaluate(([a, b]) => { LFFriends.add({ code: a }); LFFriends.add({ code: b }); LFUI.social.render(); }, [ko, mo]);
  await until(O, () => LFOnline.social.giver);
  const n1 = await gift(O, ko, 'Sterling', ['[data-k="tester"]', '[data-k="skins"][data-v="subject"]']);
  check('the gift comes with the badge and the suit', await until(K, () => !!document.querySelector('.gf-in'), 8000) && /Founding Tester 1\|Test Subject/.test(await K.page.evaluate(() => [...document.querySelectorAll('.gf-in .gf-t')].map(t => t.getAttribute('aria-label')).join('|'))));
  await sleep(700); await shot(K, 'b2-gift'); await tap(K, '.gf-in [data-v="ok"]'); await idle(K);
  await O.page.evaluate(() => LF.goHome()); const n2 = await gift(O, mo, 'Maximilian Smith', ['[data-k="tester"]']);
  await until(M, () => !!document.querySelector('.gf-in')); await tap(M, '.gf-in [data-v="ok"]'); await idle(M);
  const num = P => P.page.evaluate(() => LFProgress.pro.tester);
  check('each tester has a number of their own', n1 === '1' && n2 === '2' && await num(K) === 1 && await num(M) === 2, [n1, n2]);
  check('the owner\'s phone remembers: Sterling would get the same one again, somebody new the next', await O.page.evaluate(c => [LFTester.numberFor(c), LFTester.numberFor('ZZZZ2222')].join(), ko) === '1,3');
  // ---------- a ranked match between two testers: seen on both phones ----------
  await O.context.close();
  await K.page.evaluate(() => LFProgress.setSkin('subject'));
  const fight = async P => { await idle(P); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm', { timeout: 12000 }); };
  await K.page.evaluate(() => LF.goHome()); await M.page.evaluate(() => LF.goHome());
  await fight(K); await sleep(300); await fight(M);
  await Promise.all([K, M].map(P => P.page.waitForSelector('#vs', { timeout: 15000 }))); await sleep(2400);
  const vs = []; for (const P of [K, M]) for (const s of ON.vs) vs.push(await tags(P, s));
  check('the versus screen: yours after your name, theirs after theirs, on both phones', vs.join() === '001,002,002,001', vs);
  const fits = P => P.page.evaluate(() => [...document.querySelectorAll('.px-nm>span,.cn-nm>span')].map(e => { const r = e.getBoundingClientRect(); return e.scrollWidth <= e.clientWidth + 1 && r.left >= 0 && r.right <= innerWidth + 1; }));
  check('...and the longest name still fits beside its badge', (await fits(K)).concat(await fits(M)).every(Boolean), [await fits(K), await fits(M)]);
  await shot(K, 'b3-versus');
  for (const P of [K, M]) await until(P, () => LF.scr === 'arena' && LF.net.role && LF.G.phase === 'play', 20000);
  check('the arena: theirs after their name', await tags(K, '#foeTs:not([hidden]) .tst') === '002' && await tags(M, '#foeTs:not([hidden]) .tst') === '001', [await tags(K, '#foeTs .tst'), await tags(M, '#foeTs .tst')]);
  const bar = await K.page.evaluate(() => { const n = document.querySelector('#foeH .name').getBoundingClientRect(), t = document.getElementById('foeTs').getBoundingClientRect(); return t.width > 20 && t.right <= n.right + 1 && t.top >= n.top - 1 && t.bottom <= n.bottom + 1; });
  check('...whole, inside the name\'s line', bar); await shot(K, 'b4-arena');
  await K.page.evaluate(() => LF.prog.hurt('b', 9999));
  await Promise.all([K, M].map(P => P.page.waitForSelector('#res', { timeout: 60000 }))); await sleep(2500);
  const rs = []; for (const P of [K, M]) for (const s of ON.res) rs.push(await tags(P, s));
  check('the results, on both phones', rs.join() === '001,002,002,001', rs); await shot(K, 'b6-results'); await shot(M, 'b7-results-lost');
  await K.page.evaluate(() => { LFUI.results.skip(); document.querySelector('#res [data-act="home"]').click(); LF.prog.HOST.practice(); });
  check('practice after it: the bot has none', await until(K, () => LF.scr === 'arena' && document.getElementById('foeTs').hidden, 8000));
  // ---------- the winner's film (the robot has to be drawn for it: ?av) ----------
  const fc = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), F = { page: await fc.newPage() };
  F.page.on('pageerror', e => allErrors.push('film: ' + e.message)); await fc.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await F.page.goto(URL_ + '?av'); await F.page.waitForFunction(() => window.LF && LF.G && window.LFAvatar && LFAvatar.ok);
  const names = await F.page.evaluate(() => [['Sterling', 1], ['Bob', 0]].map(([name, tester]) => { const f = LFCine.play({ id: 'punk', preview: true, over: true, who: { name, tester } }), t = f.el.querySelector('.cn-nm').textContent; f.stop(); return t; }).join('|'));
  check('the winner\'s film has it after their name, and only a tester\'s', names === 'Sterling001|Bob', names);
  if (SHOTS) { await F.page.evaluate(() => { document.querySelectorAll('#cine').forEach(e => e.remove()); LFCine.play({ id: 'punk', preview: true, over: true, who: { name: 'Sterling', tester: 1, skin: 'subject' } }); }); await until(F, () => !!document.querySelector('#cine.cn-name-on'), 25000); await sleep(600); await shot(F, 'b5-film'); }
  // ---------- a friend's duel says it itself ----------
  const D = await K.page.evaluate(() => LFTester.of(JSON.parse(JSON.stringify(LFUI.match.players({ name: 'X', icon: LFTester.mark('Na') }).foe)).icon));
  check('a duel\'s look carries it the same way', D === 1);
  check('no errors on any phone', !allErrors.length, allErrors.slice(0, 5));
} catch (err) { fail++; console.log('FAIL ', err && err.stack || err); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
