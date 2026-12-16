// Headless checks for the Bad Pass, the battle pass: its rules (js/core/pass.js, LF_CONFIG.pass) and its own screen (js/ui/badpass.js).
// Its hand on Home: tests/bad-pass.test.mjs. Chrome's headless shell, no windows.
// Usage: node tests/bad-pass-screen.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import vm from 'vm';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- 1. the rules ----------
{
  globalThis.window = globalThis;
  for (const f of ['js/config.js', 'js/core/labs.js', 'js/core/level.js', 'js/core/rating.js', 'js/core/pass.js', 'js/core/save.js', 'js/core/inventory.js', 'js/core/milestones.js', 'js/core/rewards.js', 'js/core/ranked.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
  const C = LF_CONFIG.pass, P = LFPass, inv = { mats: {}, bp: {}, own: {}, cards: {}, craft: [] };
  const known = r => r && (r.coins > 0 || r.bucks > 0 || LF_CONFIG.bundles[r.bundle] || LF_CONFIG.cases[r.case] || LF_CONFIG.skins.some(s => s.id === r.skin && s.pass));
  check('every tier holds a free and a Bad reward the game knows', C.tiers.length === 30 && C.tiers.every(t => t.length === 2 && t.every(known)), C.tiers.filter(t => !t.every(known)));
  check('every colour marked as the pass\'s is on it, once', LF_CONFIG.skins.filter(s => s.pass).every(s => C.tiers.flat().filter(r => r.skin === s.id).length === 1));
  const back = C.tiers.flat().reduce((n, r) => n + (r.bucks || 0), 0);
  check('it never gives back the U-Bucks it costs', back < C.price, `${back} of ${C.price}`);
  // the odds shown before you unlock it are the ones cases are really drawn with (a new player, with blueprints left to find)
  for (const k of ['small', 'large', 'advanced']) {
    const K = LF_CONFIG.cases[k], N = 6000, bag = { mats: { Na: 0, Cl: 0, Si: 0, O: 0 }, bp: {}, own: {}, cards: { a: { need: { Na: 1 } } }, craft: ['a'] }, left = LFInventory.bpLeft; LFInventory.bpLeft = () => ['a']; let bk = 0, bp = 0, ok = true;
    for (let i = 0; i < N; i++) { const g = LFRewards.rollCase(k, bag, 1, 'odds:' + i), n = Object.values(g.mats).reduce((a, b) => a + b, 0), is = (v, r) => v >= r[0] && v <= r[1]; ok = ok && is(g.coins, K.coins) && is(n, K.elements) && (!g.bucks || is(g.bucks, K.bucks.n)); if (g.bucks) bk++; bp += g.bp.length; }
    LFInventory.bpLeft = left;
    check(`${k} cases really give what the odds say`, ok && Math.abs(bk / N - K.bucks.p) < 0.025 && Math.abs(bp / N - K.bp) < 0.025, { bucks: (bk / N).toFixed(3), of: K.bucks.p, blueprint: (bp / N).toFixed(3), from: K.bp });
  }
  const p = LFSave.fresh();
  check('you start on tier 1, its free reward ready, the Bad lane shut', P.at(p).tier === 1 && P.ready(p) === 1 && P.stateOf(p, 'f', 1) === 'ready' && P.stateOf(p, 'b', 1) === 'shut' && P.stateOf(p, 'f', 2) === 'locked', P.at(p));
  const r1 = LFRanked.settle(p, 'm-a', 'win'), r2 = LFRanked.settle(p, 'm-a', 'win');
  check('a ranked win earns its points, once', r1.pass.gained === C.points.win && p.pass.xp === C.points.win && r2 === r1, r1.pass);
  LFRanked.settle(p, 'm-b', 'loss'); LFRanked.settle(p, 'm-c', 'draw');
  check('a loss and a draw earn theirs, and a tier is reached', p.pass.xp === C.points.win + C.points.loss + C.points.draw && P.at(p).tier === 1 + Math.floor(p.pass.xp / C.need), P.at(p));
  const was = p.pass.xp, left = LFRanked.settle(p, 'm-d', 'loss', { abandoned: true });
  check('a match you left earns nothing', p.pass.xp === was && left.pass.gained === 0, left.pass);
  const coins = p.coins, out = P.claim(p, inv, 'f', 1, 1);
  check('a claim pays what the tier says, once', out && p.coins === coins + C.tiers[0][0].coins && P.claim(p, inv, 'f', 1, 1) === null && p.coins === coins + C.tiers[0][0].coins);
  check('nothing from a tier not reached, nor from the Bad lane before it is yours', P.claim(p, inv, 'f', 9, 1) === null && P.claim(p, inv, 'b', 1, 1) === null && P.claim(p, inv, 'f', 99, 1) === null && P.claim(p, inv, 'x', 1, 1) === null);
  p.bucks = C.price - 1; const poor = P.buy(p); p.bucks = C.price + 5; const rich = P.buy(p), again = P.buy(p);
  check('the Bad lane costs its price, once, and not a buck less', poor === false && rich === true && again === false && p.bucks === 5 && p.pass.own);
  P.claim(p, inv, 'b', 1, 1);
  check('its first reward is a robot colour, yours to keep', p.skins.includes(C.tiers[0][1].skin) && LFSave.clean(JSON.parse(JSON.stringify(p))).skins.includes(C.tiers[0][1].skin));
  p.pass.xp = 1e9; const all = LFSave.clean(JSON.parse(JSON.stringify(p))); let n = 0;
  for (let t = 1; t <= 30; t++) for (const l of ['f', 'b']) if (P.claim(all, inv, l, t, 1)) n++;
  check('at the last tier all that is left can be claimed, and no more points are earned', P.at(all).max && n === 58 && P.ready(all) === 0 && P.earn(all, 'win').gained === 0, n);
  const bad = LFSave.clean(Object.assign(LFSave.fresh(), { skin: 'chrome', pass: { id: C.id, xp: 150, own: false, got: { f1: 1, f2: 1, f3: 1, b1: 1, zz: 1 } } }));
  check('a damaged save keeps only what it could hold, and wears no colour it has not won', bad.pass.xp === 150 && Object.keys(bad.pass.got).join() === 'f1,f2' && bad.skin === 'classic', bad.pass);
  const old = LFSave.clean({ pass: { id: C.id + 7, xp: 900, own: true, got: { f1: 1 } } }), none = LFSave.clean({ rp: 10 });
  check('another pass starts afresh, and a save from before the pass has one', old.pass.xp === 0 && !old.pass.own && !Object.keys(old.pass.got).length && none.pass.id === C.id);
}

// ---------- 2. the screen ----------
const { chromium } = require(PW);
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
async function open(viewport, o = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (/Bad Pass/.test(m.text()) || m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (o.q || '')); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  await page.evaluate(([xp, bucks]) => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.dev.addPass(xp); LFProgress.dev.addBucks(bucks); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, [o.xp || 0, o.bucks || 0]);
  await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.ready && s.shown && !s.away && Math.abs(s.slide) < 0.03; }, null, { timeout: 15000 });
  return { context, page, errors };
}
const tap = async (page, q) => { const at = await page.evaluate(q => { const e = document.querySelector(q), r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return [x, y, !!t && (t === e || e.contains(t))]; }, q); await page.touchscreen.tap(at[0], at[1]); return at[2]; };
const into = async page => { await tap(page, '#passHand button'); await page.waitForFunction(() => LF.scr === 'pass' && LFUI.pass.state().at === 'pass', null, { timeout: 4000 }); await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.shown && Math.abs(s.lift) < 0.09; }, null, { timeout: 4000 }); await sleep(700); };
const pro = page => page.evaluate(() => JSON.parse(JSON.stringify(LFProgress.pro)));
const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('labfighters')).pro);
{
  const { context, page, errors } = await open({ width: 393, height: 852 }, { xp: 440, bucks: 400 });
  const b = await page.evaluate(() => { const n = document.querySelector('#passHand .ph-n'), r = n.getBoundingClientRect(), p = document.querySelector('#passHand button').getBoundingClientRect(); return { n: n.textContent, hid: n.hidden, on: r.left > p.left + p.width * 0.7 && r.right < p.right + 14 && r.top > p.top - 14 && r.bottom < p.top + p.height * 0.5, left: r.left }; });
  check('on Home the pass counts what waits, on its corner', b.n === '5' && !b.hid && b.on, b);
  await page.evaluate(() => { LFUI.pass.pause(); for (let i = 0; i < 25; i++) LFUI.pass.step(1 / 60); }); const l2 = await page.evaluate(() => { const l = document.querySelector('#passHand .ph-n').getBoundingClientRect().left; LFUI.pass.resume(); return l; });
  check('and the number rides along as it sways', Math.abs(l2 - b.left) > 0.05, [b.left, l2]);
  await into(page);
  const s = await page.evaluate(() => ({ rows: document.querySelectorAll('.bpr').length, cells: document.querySelectorAll('.bpc').length, ready: [...document.querySelectorAll('.bpc.ready')].map(e => e.dataset.lane + e.dataset.n).join(), shut: document.querySelectorAll('.bpc.b.shut').length, bar: document.querySelector('.bp-fill').textContent, or: document.querySelector('.bp-bar .or').textContent,
    words: document.querySelector('#bpS').innerText.split(/\s+/).filter(w => /[a-z]{3}/i.test(w)), fill: document.querySelector('.ln i').offsetHeight, y: ['4', '5', '6'].map(n => { const r = document.querySelector(`.bpr[data-t="${n}"]`); return r.offsetTop + r.offsetHeight / 2; }), y1: (r => r.offsetTop + r.offsetHeight / 2)(document.querySelector('.bpr')), nav: document.querySelector('.nv.on').dataset.go, bars: document.getElementById('resbar').classList.contains('on') }));
  check('all 30 tiers, both lanes; the free ones you reached are ready, the Bad ones shut', s.rows === 30 && s.cells === 60 && s.ready === 'f1,f2,f3,f4,f5' && s.shut === 5, s);
  const bd = await page.evaluate(() => { const off = (c, q) => { const a = document.querySelector(c).getBoundingClientRect(), b = document.querySelector(`${c} ${q}`).getBoundingClientRect(); return [Math.round(b.right - a.right), Math.round(b.top - a.top)]; }; return [off('.bpc.f.locked', '.st'), off('.bpc.b.locked', '.st')]; });
  check('each lock sits on the top right corner of its reward', bd.every(([x, y]) => x >= 0 && x <= 8 && y <= 0 && y >= -8), bd);
  check('your tier and its points, and the line filled that far', s.or === '5' && s.bar === '40/100' && s.fill + s.y1 > s.y[1] && s.fill + s.y1 < s.y[2], s);
  check('few words: only the lanes, Claim, Unlock and the colours\' names', s.words.every(w => ['free', 'bad', 'pass', 'claim', 'unlock', 'rubber', 'splat', 'chrome'].includes(w.toLowerCase())), [...new Set(s.words)]);
  check('Battle stays lit below, and the resource bar is Home\'s', s.nav === 'home' && !s.bars);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pass.png') });

  // ---- claiming ----
  const p0 = await pro(page); await page.evaluate(() => { document.querySelector('#bpB').scrollTop = 0; }); await sleep(100);
  await tap(page, '.bpc.f[data-n="1"]'); const s1 = await saved(page);
  check('a tap pays a reward at once, saved before it is shown', s1.pass.got.f1 === 1 && s1.coins === p0.coins + 30, s1.pass);
  check('the cell is marked as claimed', await page.evaluate(() => document.querySelector('.bpc.f[data-n="1"]').classList.contains('claimed')));
  await sleep(1700); check('the credits land in your balance', await page.evaluate(() => +document.querySelector('.bp-cash [data-coin] b').textContent) === p0.coins + 30);
  await tap(page, '.bpc.f[data-n="1"]'); await sleep(60); check('tapped again, it gives nothing more', (await pro(page)).coins === p0.coins + 30);
  await tap(page, '.bpc.f[data-n="4"]'); await sleep(500);
  const cs = await page.evaluate(() => ({ kit: LF.kit.K.on, cases: LFProgress.pro.cases.length, opened: LFProgress.pro.opened.length }));
  check('a case opens straight away', cs.kit && cs.cases === 0 && cs.opened === 1, cs);
  for (let i = 0; i < 40 && await page.evaluate(() => LF.kit.K.on); i++) { await page.evaluate(() => { const b = [...document.querySelectorAll('#kit button')].find(b => b.offsetWidth); if (b) b.click(); else document.getElementById('kit').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }); await sleep(250); }
  check('and you are back on the pass', await page.evaluate(() => !LF.kit.K.on && LF.scr === 'pass' && LFUI.pass.state().shown));
  const far = await page.evaluate(() => { const c = document.querySelector('.bpc.f[data-n="6"]'), was = LFProgress.coins(); c.click(); return { no: c.classList.contains('no'), coins: LFProgress.coins() === was, got: !!LFProgress.pro.pass.got.f6 }; });
  check('one you have not reached shakes its head', far.no && far.coins && !far.got, far);

  // ---- unlocking ----
  await page.evaluate(() => { document.querySelector('#bpB').scrollTop = 0; });
  await tap(page, '.bpc.b[data-n="2"]'); await sleep(350);
  check('a Bad one asks to unlock the pass; Not now changes nothing', await page.evaluate(() => { const s = document.querySelector('.sh'), ok = /Unlock the Bad Pass/.test(s.textContent) && /300/.test(s.textContent); s.querySelector('[data-v="0"]').click(); return ok; }) && !(await pro(page)).pass.own);
  await sleep(350); const hit = await tap(page, '[data-buy]'); await sleep(350);
  const od = await page.evaluate(() => { const K = LF_CONFIG.cases, r = a => `${a[0]}–${a[1]}`, n = {}; for (const t of LF_CONFIG.pass.tiers) if (t[1].case) n[t[1].case] = (n[t[1].case] || 0) + 1;
    const want = Object.keys(n).sort().map(k => [k, '×' + n[k], r(K[k].coins), r(K[k].elements), K[k].bp ? Math.round(K[k].bp * 100) + '%' : '–', Math.round(K[k].bucks.p * 100) + '%' + r(K[k].bucks.n)].join(' '));
    return { want, got: [...document.querySelectorAll('.sh .bp-odds tbody tr')].map(t => [t.dataset.case, ...[...t.children].map(c => c.textContent)].join(' ')).sort(), heads: [...document.querySelectorAll('.bp-odds thead th > span:last-child')].map(e => e.textContent).join() }; });
  check('before you pay: the odds of every kind of case in the Bad lane, as they are drawn', od.want.length === 3 && od.want.join('|') === od.got.join('|') && od.heads === 'Credits,Elements,Blueprint,U-Bucks', od);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'odds.png') });
  const b0 = (await pro(page)).bucks; await tap(page, '.sh [data-v="1"]'); await sleep(900);
  const u = await pro(page), w = await page.evaluate(() => ({ ...LFUI.pass.state(), buy: !!document.querySelector('[data-buy]'), ready: document.querySelectorAll('.bpc.b.ready').length }));
  check('the gold button unlocks it for its price', hit && u.pass.own && u.bucks === b0 - 300 && (await saved(page)).pass.own, { hit, own: u.pass.own, bucks: u.bucks });
  check('the gold says UNLOCKED, the button is gone and the Bad ones are ready', w.words === 1 && !w.buy && w.ready === 5, w);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'unlocked.png') });
  await sleep(3000); check('then it is the Bad Pass again', (await page.evaluate(() => LFUI.pass.state().words)) === 0);
  await tap(page, '.bpc.b[data-n="1"]'); await sleep(500); await tap(page, '.sh [data-v="1"]'); await sleep(400);
  const k = await pro(page); check('a colour is won and worn', k.skins.includes('rubber') && k.skin === 'rubber' && !(await page.evaluate(() => !!document.querySelector('.sh'))), [k.skins, k.skin]);

  // ---- back ----
  await tap(page, '#bpS [data-back]');
  check('back on Home the hand is there again, its number up to date', await page.waitForFunction(() => { const s = LFUI.pass.state(), n = document.querySelector('#passHand .ph-n'); return LF.scr === 'home' && s.at === 'home' && s.shown && Math.abs(s.slide) < 0.05 && !n.hidden && +n.textContent === LFPass.ready(LFProgress.pro); }, null, { timeout: 5000 }).then(() => true, () => false), await page.evaluate(() => [LFUI.pass.state(), LFPass.ready(LFProgress.pro)]));
  check('only one hand, ever', await page.evaluate(() => document.querySelectorAll('#passHand').length) === 1);
  await page.evaluate(() => LFUI.badpass && LF.prog.HOST.page('pass')); await sleep(120); await page.evaluate(() => LF.prog.HOST.page('shop')); await sleep(900);
  check('in and straight out to another page: nothing left running', await page.evaluate(() => { const s = LFUI.pass.state(); return LF.scr === 'shop' && !s.running; }), await page.evaluate(() => LFUI.pass.state()));
  await page.evaluate(() => LF.prog.HOST.page('home')); check('and Home has its hand', await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.at === 'home' && s.shown && Math.abs(s.slide) < 0.05; }, null, { timeout: 5000 }).then(() => true, () => false));
  check('no errors', !errors.length, errors);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G); const re = await pro(page);
  check('it is all still there after a restart', re.pass.own && re.pass.xp === 440 && re.pass.got.b1 === 1 && re.skin === 'rubber', re.pass);
  await context.close();
}
// ---------- 3. not enough bucks: the Shop's U-Bucks ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { bucks: 10 });
  await into(page); await tap(page, '[data-buy]'); await sleep(350);
  check('short of bucks, you see the odds before you are sent to buy any', await page.evaluate(() => LF.scr === 'pass' && !!document.querySelector('.sh .bp-odds') && document.querySelector('.sh [data-v="1"]').textContent === 'Get U-Bucks'));
  await tap(page, '.sh [data-v="1"]'); await sleep(900);
  check('without the bucks it takes you to where they are sold, and nothing is bought', await page.evaluate(() => { const r = document.getElementById('shopBucks').getBoundingClientRect(); return LF.scr === 'shop' && r.top < innerHeight && !LFProgress.pro.pass.own && LFProgress.bucks() === 10; }) && !errors.length, errors);
  await context.close();
}
// ---------- 4. the results say what a match earned ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { xp: 60, q: '?av' });
  await page.evaluate(() => { const o = LFMatchmaking.makeOpponent(LFProgress.findRequest()), id = LFProgress.startMatch(o); LFUI.results.show(LFProgress.endMatch(id, 'win')); }); await sleep(6500);
  const r = await page.evaluate(() => { const g = document.querySelector('.px-res .g.pa'), R = e => e.getBoundingClientRect(), a = [...document.querySelectorAll('.px-res .gain .g')].map(R); return { txt: g.textContent.trim(), on: g.classList.contains('on'), row: a.every(b => Math.abs(b.top - a[0].top) < 2), fits: a.every(b => b.left >= 0 && b.right <= innerWidth), unl: document.querySelector('.px-res .unl').textContent }; });
  check('after a match: its points, beside the RP and the credits, and the tier it reached', r.txt === '+50' && r.on && r.row && r.fits && /Bad Pass tier 2/.test(r.unl) && !errors.length, { ...r, errors });
  await context.close();
}
// ---------- 5. every screen ----------
for (const [w, h] of [[320, 568], [375, 667], [360, 840], [393, 852], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ width: w, height: h }, { xp: 940 });
  await into(page);
  const r = await page.evaluate(() => {
    const R = q => document.querySelector(q).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, P = LFUI.pass, c = document.querySelector('#passHand canvas');
    const u = P.state().unit, b = R('#passHand button'), x = b.left + 0.82 * u, y = b.top + 0.5 * u, gold = { left: x - 0.77 * u, right: x + 0.77 * u, top: y - 0.36 * u, bottom: y + 0.36 * u };   // the pass itself
    const cells = [...document.querySelectorAll('.bpc')].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), out = cells.filter(e => { const r = e.getBoundingClientRect(), t = e.querySelector('.tx').getBoundingClientRect(), i = e.firstElementChild.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || i.left < r.left - 1 || t.width && t.right > r.right - 3; });
    const at = R('.bpr.at'), body = R('#bpB'); let cut = 0;
    P.pause(); P.arrive(); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const g = o.getContext('2d', { willReadFrequently: true });
    for (let i = 0; i < 110; i++) { if (i === 70) P.unlocked(); P.step(1 / 60); if (i % 3) continue; g.clearRect(0, 0, o.width, o.height); g.drawImage(c, 0, 0); for (const q of [[0, 0, 1, o.height], [o.width - 1, 0, 1, o.height], [0, o.height - 1, o.width, 1]]) { const d = g.getImageData(...q).data; for (let k = 3; k < d.length; k += 4) if (d[k] > 20) cut++; } }
    P.resume();
    return { pass: Math.round(1.53 * u), back: hit(gold, R('.rw-back')), cash: ['.bp-cash [data-coin]', '.bp-cash [data-bucks]'].filter(q => hit(gold, R(q))).length, cashIn: R('.bp-cash').right <= innerWidth, bar: gold.bottom < R('.bp-bar').top, out: out.length, at: at.top > body.top && at.bottom < R('.bp-buy').top, rows: ((R('#nav').top - body.top) / 83).toFixed(1), buy: R('.bp-buy').bottom <= R('#nav').top + 2, cut };
  });
  check(`${w}x${h}: the pass is clear of the buttons and the bar, your tier in sight, nothing cut off`, !r.back && !r.cash && r.cashIn && r.bar && !r.out && r.at && r.buy && !r.cut && !errors.length, { ...r, errors });
  if (SHOTS) { await sleep(1500); await page.screenshot({ path: path.join(SHOTS, `pass-${w}.png`) }); }
  await page.evaluate(() => { LFUI.badpass.buy(); }); await sleep(450);
  const o = await page.evaluate(() => { const R = e => e.getBoundingClientRect(), c = document.querySelector('.sh .card'), b = document.querySelector('.sh [data-v="1"]'), T = R(document.querySelector('.bp-odds')), over = [...document.querySelectorAll('.bp-odds tbody td,.bp-odds thead span')].filter(e => { const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(), p = R(e.closest('td,th')); return r.width > p.width + 1; }).length; return { scrolls: c.scrollHeight > c.clientHeight + 1, seen: R(b).bottom <= innerHeight && R(c).top >= 0, in: T.left >= 0 && T.right <= innerWidth, over, btn: b.scrollWidth <= b.clientWidth + 1 }; });
  check(`${w}x${h}: the odds and both buttons fit without scrolling`, !o.scrolls && o.seen && o.in && !o.over && o.btn, o);
  await context.close();
}
// ---------- 6. less motion ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true, xp: 100, bucks: 300 });
  await tap(page, '#passHand button'); await sleep(400); const a = await page.evaluate(() => LFUI.pass.state()); await sleep(300); const b = await page.evaluate(() => LFUI.pass.state());
  check('less motion: the screen is there at once, the hand in it, still', a.at === 'pass' && a.shown && !a.running && a.frames === b.frames, a);
  await tap(page, '.bpc.f[data-n="1"]'); await sleep(80); check('a claim still pays and shows the balance', await page.evaluate(() => +document.querySelector('.bp-cash [data-coin] b').textContent === LFProgress.coins() && !!LFProgress.pro.pass.got.f1) && !errors.length, errors);
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
