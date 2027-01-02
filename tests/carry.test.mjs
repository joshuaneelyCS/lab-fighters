// Saves from the two days of the eight classes, opened in the original game again (js/core/carry.js): the lab of before is back, and nobody loses anything.
// tests/old-saves.json: the storage of three phones made with the game before the classes (commit e6218fe): one some weeks in, one in the middle of its training, one far up. tests/class-saves.json: what the class
// version (8ed900b) made of them, before a class was chosen (waiting) and after some matches (played), and of one player who began there. All of them are opened at once.
// Usage: node tests/carry.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs'; import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), PAGE = pathToFileURL(path.join(ROOT, 'index.html')).href, load = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', f), 'utf8'));
const OLD = load('old-saves.json'), NEW = load('class-saves.json');
// (the two far ones were put together by hand, and say they are still in training: whoever really is that far has it behind them, has its nine constructs, and the RP their upgrades gave)
const NINE = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'battery', 'bear'], trained = o => { Object.assign(o, { step: 'done', got: true, won: 3, opened: 3, cp: 3, chest: 0, kits: 1, clr: 1, nine: 1 }); for (const k of NINE) o.own[k] = o.bp[k] = 1; };
for (const who of ['mid', 'high']) { const s = JSON.parse(OLD[who].labfighters); trained(s.ob); s.pro.tutorial = true; if (who === 'high') s.pro.xp = 30110; OLD[who].labfighters = JSON.stringify(s); }
for (const id in NEW) if (/^(mid|high)/.test(id)) { const s = JSON.parse(NEW[id].labfighters); trained(s.ob.was); NEW[id].labfighters = JSON.stringify(s); }
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
async function phone(save) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await ctx.route(/^(https?|wss?):/, r => r.abort());
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await p.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', s); localStorage.setItem('lf.resume', '{"v":1}'); } }, save);
  const go = async () => { await p.goto(PAGE); await p.waitForFunction(() => window.LF && LF.ob && LF.scr, null, { timeout: 60000 }); await p.waitForTimeout(1200); };
  const read = () => p.evaluate(() => { LFSave.persist(); const s = JSON.parse(localStorage.labfighters), o = s.ob, P = s.pro; return { scr: LF.scr, least: LFProgress.level().level - LF_CONFIG.player.cardGap, sv: s.sv, v: o.v, step: o.step, lvl: o.lvl, own: o.own, bp: o.bp, mats: o.mats, cards: o.cards, comb: o.comb, deck: o.deck, was: o.was, alpha: o.alpha,
    xp: P.xp, lv: LFLevel.of(P.xp).level, coins: P.coins, bucks: P.bucks, rp: P.rp, best: P.best, stats: P.stats, looks: P.looks, skins: P.skins, tut: P.tutorial, live: P.live, name: s.name, text: JSON.stringify([P, Object.assign({}, o, { alpha: 0 })]), top: Math.max(...Object.keys(o.own).filter(k => o.own[k]).map(k => o.lvl[k])) }; });
  await go(); return { ctx, p, errors, go, read };
}
const CLS = /"(kinetic|fluid|thermal|cryogenic|biotic|reactive|charge|mineral)[_"]/;
async function one(id) {
  const from = JSON.parse(NEW[id].labfighters), who = id.split('-')[0], old = OLD[who] && JSON.parse(OLD[who].labfighters), said = [], say = (n, ok, d) => said.push([`${id}: ${n}`, ok, d]);
  const x = await phone(NEW[id].labfighters), a = await x.read(), plain = old && await phone(OLD[who].labfighters), b = old && await plain.read();
  say('opens without an error, under the same name', !x.errors.length && a.name === from.name, x.errors);
  say('the save is this game\'s, and no older one or the class version writes over it', a.v === 9 && a.sv === 4 && !a.was && a.live === null, [a.v, a.sv, a.live]);
  say('Chemical X, matches, Platinum and looks are as they were', a.rp === from.pro.rp && a.best === Math.max(from.pro.best, from.pro.rp) && a.stats.matches === from.pro.stats.matches && a.stats.wins === from.pro.stats.wins && a.bucks === from.pro.bucks && same(a.looks, from.pro.looks) && same(a.skins, from.pro.skins), [a.rp, a.stats, a.bucks]);
  say('nothing of the classes is left in what the game reads', !CLS.test(a.text), (a.text.match(CLS) || [])[0]);
  say('what you had of them is noted', !!a.alpha && a.alpha.spec === from.ob.spec, a.alpha);
  say('every slot holds a construct of theirs, none twice, and all six are full once there are enough', a.deck.length === 6 && a.deck.every(k => !k || a.own[k]) && new Set(a.deck.filter(Boolean)).size === Math.min(6, Object.values(a.own).filter(Boolean).length), a.deck);
  if (old && who !== 'train') {
    // (the save with what the class days won is a little further on, and cards come up with your level since 2027-01-01)
    say('the lab is back: every construct at its level, with its cards', same(a.lvl, Object.fromEntries(Object.entries(b.lvl).map(([k, lv]) => [k, b.own[k] ? Math.max(lv, a.least) : lv]))) && same(a.own, b.own) && same(a.cards, b.cards) && same(a.comb, b.comb) && a.step === b.step, [a.lvl, b.lvl]);
    say('and its atoms, never fewer', Object.keys(b.mats).every(k => a.mats[k] >= b.mats[k]), [a.mats, b.mats]);
    say(`the level is the one of before, or higher for what was won since (${b.lv}, now ${a.lv})`, a.lv >= b.lv && a.lv <= b.lv + 1, [a.xp, b.xp]);
    say(`credits are worth what they were (${b.coins}, now ${a.coins})`, /played/.test(id) ? a.coins > b.coins : Math.abs(a.coins - b.coins) <= 1 + b.coins * 0.01, [a.coins, b.coins]);
  } else {
    const n = Object.values(a.own).filter(Boolean).length;
    if (a.tut) say(`trained: the training is behind them, with its nine constructs (${n}, level ${a.lv}, best card ${a.top})`, a.step === 'done' && n >= 9 && a.lv >= 1 && a.top <= a.lv + 12, [a.step, a.own, a.lvl]);
    else say('still in training: it goes on', a.step !== 'done', a.step);
    say(`credits on this game's scale (${from.pro.coins}, now ${a.coins})`, a.coins > 0 && a.coins <= from.pro.coins, a.coins);
    if (id === 'began-played') { say('as far on as they had come', a.lv >= 2 && a.xp > 0 && a.xp >= await x.p.evaluate(() => LFLevel.fromCards(LF.ob.lvl)), [a.xp, a.lv]); say('what stood in their last four slots stands under the same shape, and what was under their h in a slot that was free', a.deck[3] === 'battery' && a.deck.includes('laser'), a.deck); }
  }
  await x.go(); const c = await x.read();
  say('opened again, nothing is turned back twice', same([a.xp, a.coins, a.lvl, a.mats, a.deck, a.cards], [c.xp, c.coins, c.lvl, c.mats, c.deck, c.cards]) && !x.errors.length, [a.coins, c.coins, x.errors]);
  await x.ctx.close(); if (plain) await plain.ctx.close(); return said;
}
try {
  const ids = Object.keys(NEW), all = [];
  for (let i = 0; i < ids.length; i += 4) all.push(...await Promise.all(ids.slice(i, i + 4).map(id => one(id).catch(e => [[`${id}: it ran to the end`, false, String(e.stack || e)]]))));
  for (const said of all) for (const s of said) check(...s);
  // someone who left the class version in the middle of its training, never having played before: from the beginning, here
  const s = JSON.parse(NEW['began-training'].labfighters); s.pro.tutorial = false; s.ob.step = 'done'; const y = await phone(JSON.stringify(s)), d = await y.read();
  check('closed in the middle of their training, never played before: Dr. Sky\'s training here, from the start', d.step === 'spear' && !d.tut && !y.errors.length, [d.step, d.tut, y.errors]);
  // numbers published for the classes are not played with
  const e = await y.p.evaluate(() => [LFBalance.hash(LFBalance.heard({ pack: { 'match.era': 2, 'spear.hp': 999 } })) === LFBalance.hash(LFBalance.defaults()), LFBalance.heard({ pack: { 'spear.hp': 60 } }).cards.spear.hp]);
  check('a balance made for the classes is left out, one of this game is played with', e[0] && e[1] === 60, e); await y.ctx.close();
} catch (err) { check('it ran to the end', false, String(err.stack || err)); }
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
