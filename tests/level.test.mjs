// Headless checks for your level: card upgrades earn RP, RP raises your level, your level sets your health in battle
// (a ranked bot has the level its clearance usually brings, whatever yours is), older saves get RP for the upgrades they already made, and the level
// shows on the Battle page, in your profile, on the versus screen and in a banner after each upgrade.
// Chrome's headless shell, no windows. Usage: node tests/level.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const PHONE = { width: 390, height: 844 };

async function open(query = '') {
  const context = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  return { context, page, errors };
}
const ready = page => page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
const reload = async page => { await page.reload(); await ready(page); await page.waitForTimeout(150); };
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function graduate(page) {
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
}
// upgrade a card the real way: in the Lab, its panel's Upgrade button (enough cards and coins first)
async function labUpgrade(page, k) {
  await page.evaluate(k => {
    const o = LF.ob, need = LF.CARDS[k].need;
    for (const m in need) o.mats[m] += need[m] * 12; o.cards[k] += 12;
    LFProgress.pro.coins += 1000; LFProgress.save();
    LF.showScr('build'); LF.openSheet(k);
  }, k);
  await page.waitForSelector('#dpUp.ready');
  const why = await page.evaluate(() => (document.querySelector('#dpFoot .dp-why') || {}).textContent || '');
  await page.click('#dpUp');
  await page.waitForSelector('.lvrib');
  const rib = await page.evaluate(() => { const r = document.querySelector('.lvrib'); return { text: r.textContent.replace(/\s+/g, ' ').trim(), up: r.classList.contains('up'), taps: getComputedStyle(r).pointerEvents }; });
  await page.evaluate(() => { LF.closeSheet(); document.querySelectorAll('.lvrib').forEach(e => e.remove()); });
  await sleep(150);
  return { why, rib };
}

// ---- 1. the rules ----
{
  const { page, context, errors } = await open();
  const r = await page.evaluate(() => ({
    lv: [0, 19, 20, 99, 100, 259, 260].map(x => LFLevel.of(x).level),
    hp: [1, 2, 3, 8].map(LFLevel.hp),
    up: [2, 3, 4, 5, 6, 7, 8, 9].map(LFLevel.forUpgrade), coins: [1, 2, 3, 4, 5, 6, 7, 8].map(n => LFProgress.upgradeCoins('spear', n)),
    cards: LFLevel.fromCards({ spear: 4, wall: 2, crawler: 1 }),
    past: [LFLevel.need(18), LFLevel.need(19), LFLevel.need(20)],
    top: LFLevel.of(1e7), maxHp: LFLevel.maxHp(),
    k: LFLevel.of(40).k,
    allCards: LFLevel.of(LFLevel.fromCards(Object.fromEntries(LF.prog.HOST.CRAFT.map(k => [k, 4])))).level,
    start: Array.from({ length: 200 }, () => LFLevel.botLevel(0))
  }));
  check('levels: 20 RP for level 2, 100 for 3, 260 for 4', JSON.stringify(r.lv) === '[1,1,2,2,3,3,4]', r.lv);
  check('health: 250 at level 1, +30 a level', JSON.stringify(r.hp) === '[250,280,310,460]', r.hp);
  check('an upgrade earns more RP the higher the level it reaches, with no end to it', JSON.stringify(r.up) === '[10,20,30,40,50,60,70,80]', r.up);
  check('and costs more coins, with no end to it', JSON.stringify(r.coins) === '[50,100,200,350,550,775,1025,1300]', r.coins);
  check('a card at level 4 is worth 60 RP, at level 2 10, at level 1 nothing', r.cards === 70, r.cards);
  check('past the table, each level needs 270 more RP', JSON.stringify(r.past) === '[5200,5470,5740]', r.past);
  check('the top level stops the climb', r.top.level === 99 && r.top.max && r.top.k === 1 && r.maxHp === 3190, r.top);
  check('the bar: a quarter of the way through level 2', Math.abs(r.k - 0.25) < 1e-9, r.k);
  check('every card at level 4 makes you about level 5', r.allCards >= 4 && r.allCards <= 6, r.allCards);
  check('a ranked bot at 0 Chemical X is level 1 or 2', r.start.every(x => x === 1 || x === 2) && r.start.includes(1));
  const up = await page.evaluate(() => {
    const C = LF.CARDS, at = (k, n) => C[k].lv[n - 1], L = [1, 2, 3, 4, 5, 8, 12, 30, 60];
    return { star: [4, 5, 6, 12].map(n => at('spear', n)), wall: at('wall', 12), sizes: ['mirror', 'hand', 'bear'].map(k => [at(k, 5), at(k, 12), at(k, 60)]),
      even: L.every(n => C.crawler.hp[n - 1] === at('spear', n)), stands: L.every(n => C.mirror.hp[n - 1] > at('spear', n)), grows: Object.keys(C).every(k => [4, 5, 11, 29].every(n => C[k].lv[n] > C[k].lv[n - 1] || C[k].hp && C[k].hp[n] > C[k].hp[n - 1])),
      bot: Array.from({ length: 100 }, () => LFMatchmaking.makeOpponent(Object.assign(LFProgress.findRequest(), { rp: 400, level: 20, levels: { spear: 20 }, play: 20 }))).map(o => [o.level, o.levels.spear]) };
  });
  check('cards have no top level: past 4 each level adds what the last one did, and every one adds something', JSON.stringify(up.star) === '[66,72,78,114]' && up.wall === 310 && up.grows, up);
  check('...a size stops growing before it fills the arena', JSON.stringify(up.sizes) === '[[98,120,120],[54,70,70],[14,16,16]]', up.sizes);
  check('...a crawler still matches a star of its level, and a mirror still stands one', up.even && up.stands, up);
  check('a level 20 player at clearance 2 meets bots of clearance 2: levels 6 to 8, cards to match', up.bot.every(([l, s]) => l >= 6 && l <= 8 && Math.abs(s - l) <= 1), up.bot.slice(0, 5));
  const fresh = await page.evaluate(() => ({ xp: LFProgress.pro.xp, lv: LFProgress.level().level, max: LF.G.p.max, hp: LF.G.p.hp }));
  check('a new player: 0 RP, level 1, 250 health', fresh.xp === 0 && fresh.lv === 1 && fresh.max === 250 && fresh.hp === 250, fresh);
  check('no page errors (rules)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. upgrading cards in the Lab earns RP, and a level ----
{
  const { page, context, errors } = await open();
  await graduate(page);
  await page.waitForFunction(() => document.querySelector('#resbar.on .tube.lv'));
  const hub0 = await page.evaluate(() => ({ badge: (document.querySelector('#resbar [data-lv]') || {}).textContent, bar: !!document.querySelector('#resbar [data-lvbar]'), label: document.querySelector('#resbar .tube.lv').getAttribute('aria-label') }));
  check('Home shows your level at the top left, with an RP bar', hub0.badge === '1' && hub0.bar && /level 1/.test(hub0.label), hub0);
  await shot(page, 'l01-hub');
  const a = await labUpgrade(page, 'spear');
  check('the Lab says what an upgrade earns', /\+10 RP/.test(a.why), a.why);
  const p1 = await page.evaluate(() => ({ xp: LFProgress.pro.xp, lv: LFProgress.level().level }));
  check('a first upgrade (to level 2): +10 RP, still level 1', p1.xp === 10 && p1.lv === 1, p1);
  check('...and a banner says so, letting taps through', /\+10 RP/.test(a.rib.text) && /10 \/ 20 RP to level 2/.test(a.rib.text) && !a.rib.up && a.rib.taps === 'none', a.rib);
  await page.evaluate(() => { LF.ob.cards.wall += 12; LFProgress.pro.coins += 500; LFProgress.save(); LF.showScr('build'); LF.openSheet('wall'); });
  await page.waitForSelector('#dpUp.ready');
  await page.click('#dpUp');
  await page.waitForSelector('.lvrib.up');
  await sleep(500);
  await shot(page, 'l02-level-up');
  const up = await page.evaluate(() => ({ text: document.querySelector('.lvrib').textContent.replace(/\s+/g, ' ').trim(), xp: LFProgress.pro.xp, lv: LFProgress.level().level, hp: LFProgress.maxHp() }));
  check('a second: level 2, and the banner shows the health it adds', up.xp === 20 && up.lv === 2 && up.hp === 280 && /Level 2!/.test(up.text) && /250 → 280/.test(up.text), up);
  await page.evaluate(() => { LF.closeSheet(); document.querySelectorAll('.lvrib').forEach(e => e.remove()); });
  const b = await labUpgrade(page, 'spear');   // level 2 → 3: 20 RP
  const p3 = await page.evaluate(() => LFProgress.pro.xp);
  check('higher upgrades earn more: level 3 is +20 RP', p3 === 40 && /\+20 RP/.test(b.rib.text), { xp: p3, rib: b.rib.text });
  await reload(page);
  const again = await page.evaluate(() => ({ xp: LFProgress.pro.xp, lv: LFProgress.level().level }));
  check('RP and level are saved', again.xp === 40 && again.lv === 2, again);
  // your profile
  await page.evaluate(() => LF.goHome());
  await page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh'));
  await page.click('#homeName .nm-n');   // (your name: js/ui/hub.js)
  await page.waitForSelector('.sh .pf-lv');
  await shot(page, 'l03-profile');
  const pf = await page.evaluate(() => document.querySelector('.sh .pf-lv').textContent.replace(/\s+/g, ' ').trim());
  check('your profile: level, RP to the next, and health now and next', /Level 2/.test(pf) && /20 \/ 80 RP to level 3/.test(pf) && /280/.test(pf) && /310 at level 3/.test(pf), pf);
  await page.evaluate(() => document.querySelector('.sh .x').click());
  await sleep(300);
  check('no page errors (upgrades)', errors.length === 0, errors.join(' | '));

  // ---- 3. your health in battle ----
  await page.evaluate(() => LF.prog.practice());
  await page.waitForFunction(() => LF.scr === 'arena');
  await sleep(200);
  const pr = await page.evaluate(() => ({ p: [LF.G.p.hp, LF.G.p.max], b: [LF.G.b.hp, LF.G.b.max], n: document.getElementById('hpYouN').textContent, aria: document.getElementById('hpYou').getAttribute('aria-valuemax') }));
  check('practice: you start a battle with your level\'s health (280), and so does the practice bot', pr.p.join() === '280,280' && pr.b.join() === '280,280' && pr.n === '280' && pr.aria === '280', pr);
  const tags = () => page.evaluate(() => ['lvYou', 'lvBot'].map(i => { const e = document.getElementById(i), r = e.getBoundingClientRect(), b = e.parentNode.querySelector('.hp').getBoundingClientRect(); return { t: e.hidden ? '' : e.textContent, on: r.bottom <= b.top + 3 && r.left >= 0 && r.right <= b.right + 2, h: r.height }; }));
  const tg = await tags();
  check('each side\'s level stands on its health bar, in practice both yours', tg.every(x => x.t === 'LV 2' && x.on && x.h >= 12), tg);
  await page.evaluate(() => LF.prog.hurt('p', 65));
  const bar = await page.evaluate(() => ({ hp: LF.G.p.hp, w: document.querySelector('#hpYou i').style.width }));
  check('a hit takes from it, and the bar is measured against 280', bar.hp === 215 && Math.abs(parseFloat(bar.w) - 100 * 215 / 280) < 0.01, bar);
  // the Sandbox refills to your full health
  await page.evaluate(() => LF.prog.sandbox({ bot: 'off' }));
  await sleep(200);
  await page.evaluate(() => LF.prog.hurt('p', 999));
  const sb = await page.evaluate(() => [LF.G.p.hp, LF.G.p.max]);
  check('the Sandbox refills you to your full health', sb.join() === '280,280', sb);
  // ranked: the bot brings the level of its clearance
  await page.evaluate(() => LF.goHome());   // (out of the Sandbox)
  await page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy);
  await page.click('#hub [data-act="battle"]');
  await page.waitForSelector('#vs', { timeout: 8000 });
  await page.waitForTimeout(400);
  await shot(page, 'l04-versus');
  const vs = await page.evaluate(() => [...document.querySelectorAll('#vs .vlv')].map(e => e.textContent));
  await page.click('#vs');
  await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK && LF.G.phase === 'play', null, { timeout: 6000 });
  const rk = await page.evaluate(() => ({ lv: LF.prog.RK.opp.level, b: [LF.G.b.hp, LF.G.b.max], p: [LF.G.p.hp, LF.G.p.max], n: document.getElementById('hpBotN').textContent, tag: document.getElementById('lvBot').textContent, mine: document.getElementById('lvYou').textContent }));
  check('ranked: the first bots are level 1 to 3, with that level\'s health', [1, 2, 3].includes(rk.lv) && rk.b[0] === rk.b[1] && rk.b[1] === 250 + 30 * (rk.lv - 1) && rk.n === String(rk.b[1]) && rk.p.join() === '280,280', rk);
  check('the versus screen keeps to names and ratings: levels and health show in the arena', vs.length === 0, vs);
  check('...and both levels stand on the health bars', rk.tag === 'LV ' + rk.lv && rk.mine === 'LV 2', rk);
  await page.evaluate(() => LF.prog.hurt('b', 999));
  await page.waitForSelector('#res', { timeout: 8000 });
  check('no page errors (battle)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. older saves, training, and the dev menu ----
{
  const { page, context, errors } = await open();
  await graduate(page);
  // a save from before levels: cards already upgraded, no RP field
  await page.evaluate(() => {
    const doc = JSON.parse(localStorage.getItem(LF_CONFIG.save.key));
    delete doc.pro.xp; doc.ob.lvl.spear = 4; doc.ob.lvl.wall = 3; doc.ob.lvl.crawler = 2;
    localStorage.setItem(LF_CONFIG.save.key, JSON.stringify(doc));
  });
  await reload(page);
  const old = await page.evaluate(() => ({ xp: LFProgress.pro.xp, lv: LFProgress.level().level, saved: JSON.parse(localStorage.getItem(LF_CONFIG.save.key)).pro.xp }));
  check('an older save gets RP for the upgrades it already made (60 + 30 + 10)', old.xp === 100 && old.lv === 3 && old.saved === 100, old);
  // RP never drops below what your cards are worth, and never counts twice
  await reload(page);
  check('...once: a reload doesn\'t add it again', (await page.evaluate(() => LFProgress.pro.xp)) === 100);
  check('no page errors (older save)', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  // training: you bring your level's health; its bots stay at level 1
  const { page, context, errors } = await open();
  await page.evaluate(() => { LFProgress.pro.xp = 100; LFProgress.save(); });
  await reload(page);
  await page.evaluate(() => { LF.tutStart(); LF.tutGo('match'); });
  await sleep(200);
  const t = await page.evaluate(() => ({ mode: LF.T.mode, p: LF.G.p.max, b: LF.G.b.max }));
  check('training: you have your level\'s health (310), its bots the standard 250', t.mode === 'tut' && t.p === 310 && t.b === 250, t);
  check('no page errors (training)', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  const { page, context, errors } = await open('?dev=1');
  await graduate(page);
  await page.click('#devBtn').catch(() => page.evaluate(() => document.getElementById('devBtn').click()));
  await page.waitForSelector('.dev [data-a="xp"]');
  const st0 = await page.evaluate(() => document.getElementById('devSt').textContent);
  await page.click('.dev [data-a="xp"]');
  await sleep(200);
  const d = await page.evaluate(() => ({ xp: LFProgress.pro.xp, lv: LFProgress.level().level, st: document.getElementById('devSt').textContent, rib: !!document.querySelector('.lvrib.up') }));
  check('dev: +50 RP, a level up and its banner; the status line shows level and health', /level 1 \(0 RP, 250 health\)/.test(st0) && d.xp === 50 && d.lv === 2 && d.rib && /level 2 \(50 RP, 280 health\)/.test(d.st), { st0, d });
  check('no page errors (dev)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
