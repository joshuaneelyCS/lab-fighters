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
  for (const f of ['js/config.js', 'js/balance.js', 'js/core/labs.js', 'js/core/level.js', 'js/core/rarity.js', 'js/core/rating.js', 'js/core/looks.js', 'js/core/pass.js', 'js/core/save.js', 'js/core/inventory.js', 'js/core/milestones.js', 'js/core/rewards.js', 'js/core/ranked.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
  const C = LF_CONFIG.pass, P = LFPass, inv = { mats: {}, bp: {}, own: {}, cards: {}, craft: [] };
  const known = r => ['coins', 'bucks'].includes(r) || !!LFBalance.RARITIES[r] || !!r && (r.coins > 0 || r.bucks > 0 || !!LF_CONFIG.bundles[r.bundle] || !!LF_CONFIG.cases[r.case] || LF_CONFIG.skins.some(s => s.id === r.skin && s.pass));
  check('every tier holds a free and a Bad reward the game knows', C.tiers.length === 30 && C.tiers.every(t => t.length === 2 && t.every(known)), C.tiers.filter(t => !t.every(known)));
  check('every colour marked as the pass\'s is on it, once', LF_CONFIG.skins.filter(s => s.pass).every(s => C.tiers.flat().filter(r => r.skin === s.id).length === 1));
  // what the owner asked for (2026-12-21): the pass 50,000 credits and 6,000 a level, 500 Platinum Credits and 25 a level, 200, 100, 30 and 4 cards; the free side about a third of it
  const at = level => { const q = LFSave.fresh(); q.xp = LFLevel.floor ? LFLevel.floor(level) : LFLevel.at ? LFLevel.at(level) : 0; while (LFLevel.of(q.xp).level < level) q.xp += 10; return q; }, add = (lane, q) => { const o = { coins: 0, bucks: 0, skins: [] }; for (let t = 1; t <= C.tiers.length; t++) { const r = P.reward(lane, t, q); if (r.cards) o[r.cards] = (o[r.cards] || 0) + r.n; else if (r.skin) o.skins.push(r.skin); else for (const k of ['coins', 'bucks']) o[k] += r[k] || 0; } return o; };
  const b10 = add('b', at(10)), f10 = add('f', at(10)), b1 = add('b', at(1));
  check('at level 10 the pass pays 110,000 credits, 750 Platinum Credits, 200, 100, 30 and 4 cards, and the Quantum Graffiti suit, tier by tier', b10.coins === 110000 && b10.bucks === 750 && [b10.Standard, b10.Variant, b10.Prime, b10.Hyper].join() === '200,100,30,4' && b10.skins.join() === 'graffiti' && b1.coins === 56000 && b1.bucks === 525, { b10, b1 });
  check('the free side pays about a third of everything, and no suit', ['coins', 'bucks', 'Standard', 'Variant', 'Prime', 'Hyper'].every(k => f10[k] / b10[k] >= 0.24 && f10[k] / b10[k] <= 0.36) && !f10.skins.length, f10);
  check('and the pass says so before you buy it: the same sums', ['b', 'f'].every(l => { const g = P.gives(l, at(10)), a = l === 'b' ? b10 : f10; return g.coins === a.coins && g.bucks === a.bucks && Object.keys(g.cards).every(k => g.cards[k] === a[k]); }), P.gives('b', at(10)));
  // what LF_CONFIG.cases says a case holds is what cases are really drawn with (a new player; no construct they don't have in any: lab clearances open those)
  for (const k of ['small', 'large', 'advanced']) {
    const K = LF_CONFIG.cases[k], N = 6000, sum = o => Object.values(o).reduce((a, b) => a + b, 0), is = (v, r) => v >= r[0] && v <= r[1];
    const bag = { mats: { Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0 }, bp: {}, own: { spear: 1, wall: 1 }, lvl: {}, cards: { spear: { need: { Na: 1, Cl: 1 } }, wall: { need: { Si: 1, O: 2 } }, crawler: { need: { H: 1, F: 1 } } }, craft: ['spear', 'wall', 'crawler'] }; const cards = LFRewards.range(K.cards.Standard.n, 'Standard', bag, 5); let bk = 0, nw = 0, ok = true;   // (fewer with only two Standards to spread them over, since 2027-01-01)
    for (let i = 0; i < N; i++) { const g = LFRewards.rollCase(k, bag, 5, 'odds:' + i); ok = ok && is(g.coins, K.coins) && is(sum(g.mats), K.elements) && is(sum(g.cards), cards) && (!g.bucks || is(g.bucks, K.bucks.n)); if (g.bucks) bk++; if (Object.keys(g.cards).some(c => !bag.own[c])) nw++; }
    check(`${k} cases really give what their numbers say`, ok && Math.abs(bk / N - K.bucks.p) < 0.025 && nw === 0, { bucks: (bk / N).toFixed(3), of: K.bucks.p, new: nw });
  }
  const p = LFSave.fresh();
  check('you start on tier 1, its free reward ready, the Bad lane shut', P.at(p).tier === 1 && P.ready(p) === 1 && P.stateOf(p, 'f', 1) === 'ready' && P.stateOf(p, 'b', 1) === 'shut' && P.stateOf(p, 'f', 2) === 'locked', P.at(p));
  const r1 = LFRanked.settle(p, 'm-a', 'win'), r2 = LFRanked.settle(p, 'm-a', 'win');
  const W = LF_CONFIG.rating.win;
  check('a ranked win puts into the pass what it puts into your flask, once', r1.pass.gained === W && r1.rp.delta === W && p.pass.xp === W && r2 === r1, [r1.pass, r1.rp]);
  const lost = LFRanked.settle(p, 'm-b', 'loss');
  check('a loss takes some out of the flask, never out of the pass', lost.rp.delta < 0 && lost.pass.gained === 0 && p.pass.xp === W, [lost.pass, lost.rp]);
  LFRanked.settle(p, 'm-c', 'win'); check('and the next win reaches a tier', p.pass.xp === 2 * W && P.at(p).tier === 1 + Math.floor(2 * W / C.need) && P.at(p).tier === 2, P.at(p));
  const was = p.pass.xp, left = LFRanked.settle(p, 'm-d', 'loss', { abandoned: true });
  check('a match you left earns nothing', p.pass.xp === was && left.pass.gained === 0, left.pass);
  const coins = p.coins, first = P.reward('f', 1, p).coins, out = P.claim(p, inv, 'f', 1, 1);
  check('a claim pays what the tier says, once', out && first > 0 && p.coins === coins + first && P.claim(p, inv, 'f', 1, 1) === null && p.coins === coins + first);
  check('nothing from a tier not reached, nor from the Bad lane before it is yours', P.claim(p, inv, 'f', 9, 1) === null && P.claim(p, inv, 'b', 1, 1) === null && P.claim(p, inv, 'f', 99, 1) === null && P.claim(p, inv, 'x', 1, 1) === null);
  p.bucks = C.price - 1; const poor = P.buy(p); p.bucks = C.price + 5; const rich = P.buy(p), again = P.buy(p);
  check('the Bad lane costs its price, once, and not a buck less', poor === false && rich === true && again === false && p.bucks === 5 && p.pass.own);
  P.claim(p, inv, 'b', 1, 1);
  check('its first reward is a robot colour, yours to keep', p.skins.includes(C.tiers[0][1].skin) && LFSave.clean(JSON.parse(JSON.stringify(p))).skins.includes(C.tiers[0][1].skin));
  const held = LFSave.clean(Object.assign(LFSave.fresh(), { skins: ['rubber'], pass: { id: C.id, v: 2, xp: 19 * C.need, own: true, got: { f1: 1, b1: 1 } } }));
  check('the gift for buying the pass is the Quantum Graffiti suit with its arena, on tier 1', C.tiers[0][1].skin === 'graffiti' && C.tiers[0][1].arena === 'quantum-graffiti', C.tiers[0]);
  check('whoever claimed tier 1 when it held Rubber has the suit waiting there, once, and keeps Rubber', P.stateOf(held, 'b', 1) === 'ready' && P.claim(held, inv, 'b', 1, 1).skin.id === 'graffiti' && held.skins.join() === 'rubber,graffiti' && P.stateOf(held, 'b', 1) === 'claimed' && P.claim(held, inv, 'b', 1, 1) === null, held.skins);
  p.pass.xp = 1e9; const all = LFSave.clean(JSON.parse(JSON.stringify(p))); let n = 0;
  for (let t = 1; t <= 30; t++) for (const l of ['f', 'b']) if (P.claim(all, inv, l, t, 1)) n++;
  all.bucks = 999; check('at the last tier all that is left can be claimed, and it is full: no more goes in, nor can be bought', P.at(all).max && n === 58 && P.ready(all) === 0 && P.earn(all, W).gained === 0 && P.fillCost(all) === 0 && P.fill(all) === null && all.bucks === 999, n);
  // filling a tier for Platinum Credits
  const f = LFSave.fresh(), whole = P.fillCost(f); P.earn(f, 20); const part = P.fillCost(f);
  check('a tier partly full costs that much less to fill', whole === C.fill && part === Math.ceil(C.fill * (C.need - 20) / C.need) && part < whole, { whole, part });
  f.bucks = part - 1; const no = P.fill(f), still = P.at(f).tier; f.bucks = part + 7; const yes = P.fill(f);
  check('Platinum Credits fill it to the brim: the next tier, nothing left over, and not a buck less', no === null && still === 1 && yes && yes.to === 2 && yes.cost === part && f.bucks === 7 && P.at(f).tier === 2 && P.at(f).into === 0, { yes, at: P.at(f), bucks: f.bucks });
  check('what filling it all would cost is more than the Bad lane itself', C.fill * (C.tiers.length - 1) > C.price, C.fill * (C.tiers.length - 1));
  let kept = true; for (const xp of [0, 60, 150, 1234, 2850]) { const o = LFSave.clean(Object.assign(LFSave.fresh(), { pass: { id: C.id, xp, own: true, got: { f1: 1 } } })), a = P.at(o), t = 1 + Math.floor(xp / 100); if (a.tier !== t || Math.abs(a.into / C.need - (xp % 100) / 100) > 0.021 || !o.pass.own || o.pass.got.f1 || LFSave.clean(JSON.parse(JSON.stringify(o))).pass.xp !== o.pass.xp) kept = false; }
  check('a pass from before Chemical X keeps its tier and how far into it, and may claim the rewards it holds now (new on 2026-12-21)', kept);
  const bad = LFSave.clean(Object.assign(LFSave.fresh(), { skin: 'chrome', pass: { id: C.id, v: 3, xp: 75, own: false, got: { f1: 1, f2: 1, f3: 1, b1: 1, zz: 1 } } }));
  check('a damaged save keeps only what it could hold, and wears no colour it has not won', bad.pass.xp === 75 && Object.keys(bad.pass.got).join() === 'f1,f2' && bad.skin === 'classic', bad.pass);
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
  const { context, page, errors } = await open({ width: 393, height: 852 }, { xp: 220, bucks: 400 });
  const b = await page.evaluate(() => { const n = document.querySelector('#passHand .ph-n'), r = n.getBoundingClientRect(), p = document.querySelector('#passHand button').getBoundingClientRect(); return { n: n.textContent, hid: n.hidden, on: r.left > p.left + p.width * 0.7 && r.right < p.right + 14 && r.top > p.top - 14 && r.bottom < p.top + p.height * 0.5, left: r.left }; });
  check('on Home the pass counts what waits, on its corner', b.n === '5' && !b.hid && b.on, b);
  await page.evaluate(() => { LFUI.pass.pause(); for (let i = 0; i < 25; i++) LFUI.pass.step(1 / 60); }); const l2 = await page.evaluate(() => { const l = document.querySelector('#passHand .ph-n').getBoundingClientRect().left; LFUI.pass.resume(); return l; });
  check('and the number rides along as it sways', Math.abs(l2 - b.left) > 0.05, [b.left, l2]);
  await into(page);
  const s = await page.evaluate(() => ({ rows: document.querySelectorAll('.bpr').length, cells: document.querySelectorAll('.bpc').length, ready: [...document.querySelectorAll('.bpc.ready')].map(e => e.dataset.lane + e.dataset.n).join(), shut: document.querySelectorAll('.bpc.b.shut').length, bar: document.querySelector('.bp-fill').textContent, or: document.querySelector('.bp-bar .or').textContent,
    words: document.querySelector('#bpS').innerText.split(/\s+/).filter(w => /[a-z]{3}/i.test(w)), fill: document.querySelector('.ln i').offsetHeight, liq: [getComputedStyle(document.querySelector('#bpS')).getPropertyValue('--liq'), LFLabs.of(LFProgress.pro.rp).liquid], name: document.querySelector('.bp-x em').textContent, y: ['4', '5', '6'].map(n => { const r = document.querySelector(`.bpr[data-t="${n}"]`); return r.offsetTop + r.offsetHeight / 2; }), nav: (n => getComputedStyle(n).visibility + (n.getBoundingClientRect().top >= innerHeight))(document.getElementById('nav')), bars: document.getElementById('resbar').classList.contains('on') }));
  check('all 30 tiers, both lanes; the free ones you reached are ready, the Bad ones shut', s.rows === 30 && s.cells === 60 && s.ready === 'f1,f2,f3,f4,f5' && s.shut === 5, s);
  const lk = await page.evaluate(() => [...document.querySelectorAll('.bpc')].map(e => [e.dataset.lane, !!e.querySelector('.lk')]));
  check('a padlock on every Bad reward, none on the free ones', lk.every(([l, k]) => k === (l === 'b')), lk.filter(([l, k]) => k !== (l === 'b')));
  check('your tier and how full it is of Chemical X, in your clearance\'s colour, and the tube filled that far', s.or === '5' && s.bar === '20/50' && s.name === 'Chemical X' && s.liq[0].trim() === s.liq[1] && Math.abs(s.fill - (s.y[1] + (s.y[2] - s.y[1]) * 0.4)) < 2, s);
  check('few words: only its liquid, the lanes\' names, Claim, Unlock and the colours\' names', s.words.every(w => ['bad', 'pass', 'chemical', 'free', 'claim', 'unlock', 'graffiti'].includes(w.toLowerCase())), [...new Set(s.words)]);
  check('it has the whole screen: the bottom bar is off it, and the resource bar is Home\'s', s.nav === 'hiddentrue' && !s.bars, s.nav);
  const pics = await page.evaluate(async () => { const l = new Set([...document.querySelectorAll('#bpS img')].map(i => i.src)); for (const sh of document.styleSheets) { let R = []; try { R = [...sh.cssRules]; } catch (e) {} for (const c of R) for (const m of (c.cssText || '').matchAll(/url\("([^"]*badpass\/[^"]+)"\)/g)) l.add(new URL(m[1], sh.href).href); } return Promise.all([...l].map(u => new Promise(ok => { const i = new Image(); i.onload = () => ok([u.split('/').pop(), i.naturalWidth > 0]); i.onerror = () => ok([u.split('/').pop(), false]); i.src = u; }))); });
  check('every picture of it is there', pics.length >= 11 && pics.every(p => p[1]), pics);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pass.png') });

  // ---- claiming ----
  const FREE1 = await page.evaluate(() => LFProgress.passReward('f', 1).coins), p0 = await pro(page); await page.evaluate(() => { document.querySelector('#bpB').scrollTop = 0; }); await sleep(100);
  await tap(page, '.bpc.f[data-n="1"]'); const s1 = await saved(page);
  check('a tap pays a reward at once, saved before it is shown', s1.pass.got.f1 === 1 && s1.coins === p0.coins + FREE1, s1.pass);
  check('the cell is marked as claimed', await page.evaluate(() => document.querySelector('.bpc.f[data-n="1"]').classList.contains('claimed')));
  await page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 15000 }); await sleep(300); check('the credits land in your balance', await page.evaluate(() => +document.querySelector('.bp-head [data-coin] b').textContent.replace(/\D/g, '')) === p0.coins + FREE1);
  await tap(page, '.bpc.f[data-n="1"]'); await sleep(60); check('tapped again, it gives nothing more', (await pro(page)).coins === p0.coins + FREE1);
  // ---- cards: a construct you have, shown before you claim it; they pour out in front of you and go to the Laboratory ----
  await page.evaluate(() => LFUI.badpass.go(2)); await sleep(120); const c0 = await page.evaluate(() => { const r = LFProgress.passReward('f', 2); return { k: r.card, n: r.n, has: LFProgress.inv().spare[r.card] || 0, own: !!LFProgress.inv().own[r.card], shown: document.querySelector('.bpc.f[data-n="2"] .q').textContent, card: !!document.querySelector('.bpc.f[data-n="2"] .cdi') }; });
  await tap(page, '.bpc.f[data-n="2"]'); await sleep(300); const c1 = await page.evaluate(k => ({ n: JSON.parse(localStorage.getItem('labfighters')).ob.cards[k] || 0, now: LFProgress.inv().spare[k] || 0, seen: !!LFUI.haul.cur }), c0.k);
  check('cards are of a construct you have, their number on them, and are yours at once', c0.own && c0.card && c0.k && c0.shown === '×' + c0.n && c1.now === c0.has + c0.n && c1.n === c1.now && c1.seen, { c0, c1 });
  await page.evaluate(() => { const C = LFUI.haul.cur; if (C) C.finish(); }); await page.waitForFunction(() => !LFUI.haul.cur, null, { timeout: 8000 }); await sleep(1300);
  check('and you are back on the pass', await page.evaluate(() => !LF.kit.K.on && LF.scr === 'pass' && LFUI.pass.state().shown));
  const far = await page.evaluate(() => { const c = document.querySelector('.bpc.f[data-n="6"]'), was = LFProgress.coins(); c.click(); return { no: c.classList.contains('no'), coins: LFProgress.coins() === was, got: !!LFProgress.pro.pass.got.f6 }; });
  check('one you have not reached shakes its head', far.no && far.coins && !far.got, far);

  // ---- unlocking ----
  await page.evaluate(() => { document.querySelector('#bpB').scrollTop = 0; });
  await tap(page, '.bpc.b[data-n="2"]'); await sleep(350);
  check('a Bad one asks to unlock the pass; its X changes nothing', await page.evaluate(() => { const s = document.querySelector('.sh'), ok = s.querySelector('h2').textContent === 'Bad Pass' && /300/.test(s.querySelector('[data-v="1"]').textContent) && /^Unlock the Bad Pass: 300 /.test(s.querySelector('[data-v="1"]').getAttribute('aria-label')) && !/Not now/.test(s.textContent); s.querySelector('.x').click(); return ok; }) && !(await pro(page)).pass.own);
  await sleep(350); const hit = await tap(page, '[data-buy]'); await sleep(350);
  const od = await page.evaluate(() => ({ n: [...document.querySelectorAll('.sh .bp-all > img')].filter(i => i.naturalWidth && /offer/.test(i.src)).length, tiles: document.querySelectorAll('.sh .bp-sum > span').length, keys: [...document.querySelectorAll('.sh button')].map(b => b.getAttribute('aria-label')) }));
  const sums = await page.evaluate(() => { const g = LFPass.gives('b', LFProgress.pro); return { got: [...document.querySelectorAll('.sh .bp-sum .q')].map(e => e.textContent.replace(/,/g, '')).join(), want: [g.coins, g.bucks, g.cards.Standard, g.cards.Variant, g.cards.Prime, g.cards.Hyper].join() }; });
  check('before you pay: the Shop\'s picture of it, all that is in it added up at your level, and the price; an X, no Not now, and no odds, as nothing in it is drawn at random', od.n === 1 && od.tiles === 6 && sums.got === sums.want && od.keys.length === 2 && od.keys[0] === 'Close', { od, sums });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'unlock.png') });
  const b0 = (await pro(page)).bucks; await tap(page, '.sh [data-v="1"]'); await sleep(900);
  const u = await pro(page), w = await page.evaluate(() => ({ ...LFUI.pass.state(), buy: !!document.querySelector('[data-buy]'), ready: document.querySelectorAll('.bpc.b.ready').length }));
  check('the pink key unlocks it for its price', hit && u.pass.own && u.bucks === b0 - 300 && (await saved(page)).pass.own, { hit, own: u.pass.own, bucks: u.bucks });
  check('the gold says UNLOCKED, the button is gone and the Bad ones are ready', w.words === 1 && !w.buy && w.ready === 5, w);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'unlocked.png') });
  // ---- the gift for buying it: the suit, then its arena ----
  const gift = () => page.evaluate(() => { const s = document.querySelector('.sh'); return s && { t: s.querySelector('h2').textContent, keys: [...s.querySelectorAll('button')].map(b => b.textContent).join(), land: !!s.querySelector('.land img'), fits: (r => r.top >= 0 && r.bottom <= innerHeight)(s.querySelector('.card').getBoundingClientRect()) }; });
  await page.waitForSelector('.sh .bp-new', { timeout: 8000 }); await sleep(500); const g1 = await gift(), gs = await saved(page);
  check('the suit is handed over at once, saved before it is shown', g1.t === 'Quantum Graffiti' && g1.keys === 'Later,Wear it' && g1.fits && gs.skins.includes('graffiti') && gs.pass.got.b1 === 1, g1);
  await tap(page, '.sh [data-v="1"]'); await page.waitForSelector('.sh .land', { timeout: 8000 }); await sleep(700); const g2 = await gift(), h0 = await page.evaluate(() => [LFArenaKit.chosen(), LFCosmetics.item('floor:' + LF_CONFIG.pass.tiers[0][1].arena).unlock.skin, LFCosmetics.owned('floor:quantum-graffiti')]);
  check('then the arena that comes with it, not put on until you say so', g2.t === 'Quantum Graffiti Arena' && g2.keys === 'Later,Use it' && g2.land && g2.fits && (await pro(page)).skin === 'graffiti' && !h0[0] && h0[1] === 'graffiti' && h0[2], [g2, h0]);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'gift-arena.png') });
  await tap(page, '.sh [data-v="1"]'); await sleep(500);
  const h1 = await page.evaluate(() => { const c = LFArenaKit.home(); return { on: LFArenaKit.chosen(), all: [c.floor, c.markings, c.railing.style, c.lights, c.deck].join(), sheet: !!document.querySelector('.sh') }; });
  check('a tap and it is the arena you fight in, all of it', h1.on && h1.all === 'quantum-graffiti,spray-tape,pipe-rail,spray,quantum-void' && !h1.sheet, h1);
  // ---- the next tier, for Platinum Credits ----
  await page.evaluate(() => LFUI.badpass.render()); await sleep(200); const q0 = await pro(page), at0 = await page.evaluate(() => LFPass.at(LFProgress.pro));
  const line = await page.evaluate(() => { const b = document.querySelector('.bp-bar [data-fill]'), R = q => document.querySelector(q).getBoundingClientRect(), to = R('.bp-bar .or.to'), bar = R('.bp-bar'), k = b.getBoundingClientRect(); return { n: document.querySelectorAll('[data-fill]').length, t: +document.querySelector('.bp-bar .or.to').textContent, cost: +b.textContent, want: LFPass.fillCost(LFProgress.pro), row: R('.bp-fill').right < to.left + 4 && to.right < k.left && k.right < bar.right && k.top > bar.top && k.bottom < bar.bottom }; });
  check('after the bar, the next tier and what filling the rest costs', line.n === 1 && line.t === at0.tier + 1 && line.cost === line.want && line.cost === 18 && line.row, line);
  const hitF = await tap(page, '[data-fill]'); await sleep(400);
  const ask = await page.evaluate(() => { const s = document.querySelector('.sh'); return { t: s.querySelector('h2').textContent, price: s.querySelector('[data-v="1"]').textContent, two: [...s.querySelectorAll('.bp-two [role=img]')].map(e => e.getAttribute('aria-label')), extra: s.querySelectorAll('table,.bp-no').length }; });
  check('a tap shows the tier and both its rewards first', hitF && ask.t === 'Tier 6' && ask.price === '18' && ask.two.length === 2 && !ask.extra, ask);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'fill.png') });
  await tap(page, '.sh .x'); await sleep(300); const q1 = await pro(page); check('the X costs nothing', q1.bucks === q0.bucks && q1.pass.xp === q0.pass.xp);
  await tap(page, '[data-fill]'); await sleep(400); await tap(page, '.sh [data-v="1"]'); await sleep(1500);
  const q2 = await saved(page), v = await page.evaluate(() => ({ or: document.querySelector('.bp-bar .or').textContent, bar: document.querySelector('.bp-fill').textContent, ready: document.querySelectorAll('.bpr[data-t="6"] .bpc.ready').length, cost: +document.querySelector('[data-fill]').textContent, fill: document.querySelector('.ln i').offsetHeight, y: (r => r.offsetTop + r.offsetHeight / 2)(document.querySelector('.bpr[data-t="6"]')) }));
  check('the pink key fills the tier: paid, saved, both its rewards ready, the tube up to it', q2.bucks === q0.bucks - 18 && q2.pass.xp === 250 && v.or === '6' && v.bar === '0/50' && v.ready === 2 && v.cost === 30 && Math.abs(v.fill - v.y) < 2, { v, bucks: q2.bucks });
  // ---- the foot looks ahead ----
  const foot = await page.evaluate(async () => { const b = document.getElementById('bpB'), f = document.querySelector('.bp-next'), out = []; for (const t of [0, 9, 19, 29]) { LFUI.badpass.go(t + 1); await new Promise(r => setTimeout(r, 120)); out.push(f.hidden ? 0 : +f.querySelector('.or').textContent); } return out; });
  check('the foot shows the next big tier past what you can see, and goes at the end', foot.join() === '10,20,30,0', foot);
  await page.evaluate(() => { document.getElementById('bpB').scrollTop = 0; }); await sleep(120); await tap(page, '.bp-next'); await sleep(900);
  check('a tap on it takes you there', await page.evaluate(() => { const r = document.querySelector('.bpr[data-t="10"]').getBoundingClientRect(), b = document.getElementById('bpB').getBoundingClientRect(), f = document.querySelector('.bp-next').getBoundingClientRect(); return r.top >= b.top - 1 && r.bottom <= f.top + 1; }));
  await page.evaluate(() => { document.getElementById('bpB').scrollTop = 0; });

  await sleep(2400); check('then it is the Bad Pass again', (await page.evaluate(() => LFUI.pass.state().words)) === 0);
  await tap(page, '.bpc.b[data-n="1"]'); await sleep(400);
  const k = await pro(page); check('the suit is won and worn, its tier marked as claimed', k.skins.includes('graffiti') && k.skin === 'graffiti' && await page.evaluate(() => !document.querySelector('.sh') && document.querySelector('.bpc.b[data-n="1"]').classList.contains('claimed')), [k.skins, k.skin]);

  // ---- back ----
  await tap(page, '#bpS [data-back]');
  check('back on Home the hand is there again, its number up to date', await page.waitForFunction(() => { const s = LFUI.pass.state(), n = document.querySelector('#passHand .ph-n'); return LF.scr === 'home' && s.at === 'home' && s.shown && Math.abs(s.slide) < 0.05 && !n.hidden && +n.textContent === LFPass.ready(LFProgress.pro); }, null, { timeout: 5000 }).then(() => true, () => false), await page.evaluate(() => [LFUI.pass.state(), LFPass.ready(LFProgress.pro)]));
  check('only one hand, ever', await page.evaluate(() => document.querySelectorAll('#passHand').length) === 1);
  await page.evaluate(() => LFUI.badpass && LF.prog.HOST.page('pass')); await sleep(120); await page.evaluate(() => LF.prog.HOST.page('shop')); await sleep(900);
  check('in and straight out to another page: nothing left running', await page.evaluate(() => { const s = LFUI.pass.state(); return LF.scr === 'shop' && !s.running; }), await page.evaluate(() => LFUI.pass.state()));
  await page.evaluate(() => LF.prog.HOST.page('home')); check('and Home has its hand', await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.at === 'home' && s.shown && Math.abs(s.slide) < 0.05; }, null, { timeout: 5000 }).then(() => true, () => false));
  check('no errors', !errors.length, errors);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G); const re = await pro(page);
  check('it is all still there after a restart', re.pass.own && re.pass.xp === 250 && re.pass.got.b1 === 1 && re.skin === 'graffiti', re.pass);
  await context.close();
}
// ---------- 3. not enough bucks: the Shop's Platinum Credits ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { bucks: 10 });
  await into(page); await tap(page, '[data-buy]'); await sleep(350);
  check('short of bucks, you see what you get before you are sent to buy any', await page.evaluate(() => LF.scr === 'pass' && document.querySelectorAll('.sh .bp-sum > span').length === 6 && document.querySelector('.sh [data-v="1"]').textContent === 'Get Platinum'));
  await tap(page, '.sh [data-v="1"]'); await sleep(900);
  check('without the bucks it takes you to where they are sold, and nothing is bought', await page.evaluate(() => { const r = document.getElementById('shopBucks').getBoundingClientRect(); return LF.scr === 'shop' && r.top < innerHeight && !LFProgress.pro.pass.own && LFProgress.bucks() === 10; }) && !errors.length, errors);
  await context.close();
}
// ---------- 4. the results say what a match earned ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { xp: 30, q: '?av' });
  await page.evaluate(() => { const o = LFMatchmaking.makeOpponent(LFProgress.findRequest()), id = LFProgress.startMatch(o); LFUI.results.show(LFProgress.endMatch(id, 'win')); }); await sleep(6500); await page.waitForFunction(() => document.querySelector('.px-res .g.co.on') && !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(700);   // (the credits fall last)
  const r = await page.evaluate(() => { const g = document.querySelector('.px-res .g.rp'), R = e => e.getBoundingClientRect(), a = [...document.querySelectorAll('.px-res .px-gain .g')].map(R); return { txt: g.textContent.trim(), on: g.classList.contains('on'), row: a.every(b => Math.abs(b.bottom - a[0].bottom) < 2), fits: a.every(b => b.left >= 0 && b.right <= innerWidth), low: document.querySelector('.px-res .low').textContent.trim() }; });
  check('after a match: your Chemical X beside the credits; the pass it filled is seen on Home, not told here', r.txt === '+30' && r.on && r.row && r.fits && r.low === '' && !errors.length, { ...r, errors });
  await context.close();
}
// ---------- 5. every screen ----------
const sizes = [[320, 568], [375, 667], [360, 840], [393, 852], [440, 956], [768, 1024], [820, 1180]], screen = async (w, h) => {
  const { context, page, errors } = await open({ width: w, height: h }, { xp: 420, bucks: 500 });   // on tier 9: the next is the first big one, a case and a robot
  await into(page);
  const r = await page.evaluate(() => {
    const R = q => document.querySelector(q).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, P = LFUI.pass, c = document.querySelector('#passHand canvas');
    const u = P.state().unit, b = R('#passHand button'), x = b.left + 0.82 * u, y = b.top + 0.5 * u, gold = { left: x - 0.77 * u, right: x + 0.77 * u, top: y - 0.36 * u, bottom: y + 0.36 * u };   // the pass itself
    const cells = [...document.querySelectorAll('.bpc')].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), out = cells.filter(e => { const r = e.getBoundingClientRect(), q = e.querySelector('.q'), t = q && q.getBoundingClientRect(), i = e.firstElementChild.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || i.left < r.left - 1 || i.right > r.right + 1 || t && (t.left < r.left || t.right > r.right); });
    const at = R('.bpr.at'), body = R('#bpB'); let cut = 0;
    P.pause(); P.arrive(); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const g = o.getContext('2d', { willReadFrequently: true });
    for (let i = 0; i < 110; i++) { if (i === 70) P.unlocked(); P.step(1 / 60); if (i % 3) continue; g.clearRect(0, 0, o.width, o.height); g.drawImage(c, 0, 0); for (const q of [[0, 0, 1, o.height], [o.width - 1, 0, 1, o.height], [0, o.height - 1, o.width, 1]]) { const d = g.getImageData(...q).data; for (let k = 3; k < d.length; k += 4) if (d[k] > 20) cut++; } }
    P.resume();
    return { pass: Math.round(1.53 * u), back: hit(gold, R('.bp-back')), cash: ['.bp-head [data-coin]', '.bp-head [data-bucks]'].filter(q => hit(gold, R(q))).length, cashIn: R('.bp-head [data-bucks]').right <= innerWidth && R('.bp-back').right < R('.bp-head [data-coin]').left && R('.bp-head [data-coin]').right < R('.bp-head [data-bucks]').left, bar: gold.bottom < R('.bp-bar').top, out: out.length, at: at.bottom > body.top + at.height * 0.6 && at.bottom < R('.bp-next').top, next: R('.bpr.at + .bpr').bottom <= R('.bp-next').top + 1, rows: ((R('.bp-next').top - body.top) / at.height).toFixed(1), whole: (k => Math.abs(k - Math.round(k)) * at.height)((at.top - body.top) / at.height) < 1.5, line: cells.every(e => { const k = e.querySelector('.key'), o = k && e.parentElement.querySelectorAll('.bpc .key'); return !k || o.length < 2 || Math.abs(o[0].getBoundingClientRect().top - o[1].getBoundingClientRect().top) < 1; }), buy: R('.bp-lanes .key').right <= R('.bp-lanes .b').right && R('.bp-lanes .key b').right < R('.bp-lanes .key').right - 8 && R('.bp-bar .key').right < R('.bp-bar').right && document.querySelector('.bp-x em').scrollWidth <= document.querySelector('.bp-x').clientWidth + 2, cut };
  });
  check(`${w}x${h}: the pass is clear of the buttons and the bar, your tier and the next in sight, a whole tier at the top, the keys in line, nothing cut off`, !r.back && !r.cash && r.cashIn && r.bar && !r.out && r.at && r.next && r.whole && r.line && r.buy && !r.cut && !errors.length, { ...r, errors });
  if (SHOTS) { await sleep(1500); await page.screenshot({ path: path.join(SHOTS, `pass-${w}.png`) }); }
  await page.evaluate(() => { LFUI.badpass.buy(); }); await sleep(450);
  const o = await page.evaluate(() => { const R = e => e.getBoundingClientRect(), c = document.querySelector('.sh .card'), b = document.querySelector('.sh [data-v="1"]'), x = R(document.querySelector('.sh .x')), T = R(document.querySelector('.sh .bp-all')), over = [...document.querySelectorAll('.sh .bp-sum .q')].filter(e => R(e).width > R(e.parentElement).width + 1).length; return { scrolls: c.scrollHeight > c.clientHeight + 1, seen: R(b).bottom <= innerHeight && R(c).top >= 0 && x.top > R(c).top && x.right < R(c).right, in: T.left >= 0 && T.right <= innerWidth, over, btn: b.scrollWidth <= b.clientWidth + 1 }; });
  check(`${w}x${h}: what it costs, all that is in it and the X fit without scrolling`, !o.scrolls && o.seen && o.in && !o.over && o.btn, o);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `buy-${w}.png`) });
  await page.evaluate(() => document.querySelector('.sh .x').click()); await sleep(300); await page.evaluate(() => { LFUI.badpass.fill(); }); await sleep(400);
  check(`${w}x${h}: so does the next tier's`, await page.evaluate(() => { const c = document.querySelector('.sh .card'), R = c.getBoundingClientRect(); return c.scrollHeight <= c.clientHeight + 1 && R.top >= 0 && R.bottom <= innerHeight && !!document.querySelector('.sh .bp-two'); }));
  await context.close();
};
await Promise.all([0, 1, 2].map(async () => { while (sizes.length) await screen(...sizes.shift()); }));   // (three at a time)
// ---------- 6. less motion ----------
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true, xp: 50, bucks: 300 });
  await tap(page, '#passHand button'); await sleep(400); const a = await page.evaluate(() => LFUI.pass.state()); await sleep(300); const b = await page.evaluate(() => LFUI.pass.state());
  check('less motion: the screen is there at once, the hand in it, still', a.at === 'pass' && a.shown && !a.running && a.frames === b.frames, a);
  await tap(page, '.bpc.f[data-n="1"]'); await sleep(80); check('a claim still pays and shows the balance', await page.evaluate(() => +document.querySelector('.bp-head [data-coin] b').textContent.replace(/\D/g, '') === LFProgress.coins() && !!LFProgress.pro.pass.got.f1) && !errors.length, errors);
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
