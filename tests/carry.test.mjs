// Headless checks that a save from before the eight classes (2026-12-28) opens in this game with nothing lost (js/core/carry.js, index.html loadOb and specialize).
// tests/old-saves.json: the whole storage of three phones, made with the game as it was (commit e6218fe): one some weeks in, one in the middle of its training, one far up.
// Usage: node tests/carry.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs'; import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), PAGE = pathToFileURL(path.join(ROOT, 'index.html')).href, SAVES = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/old-saves.json'), 'utf8'));
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
const read = p => p.evaluate(() => { LFSave.persist(); const s = JSON.parse(localStorage.labfighters), ob = LF.ob, P = LFSave.pro; return { scr: LF.scr, wheel: LFUI.spec.on, spec: ob.spec || null, head: ob.head || null, was: ob.was || null, v: ob.v, sv: s.sv, name: s.name, rec: s.rec,
  xp: P.xp, lv: LFLevel.of(P.xp).level, rp: P.rp, best: P.best, coins: P.coins, bucks: P.bucks, wins: P.wins, matches: P.matches, tut: P.tutorial, skins: P.skins, looks: P.looks,
  lvl: Object.fromEntries(LFClass.BASICS.map(b => [b.id, ob.lvl[b.id]])), old: Math.max(...Object.keys(ob.lvl).filter(k => !LFClass.basic(k)).map(k => ob.lvl[k])), mats: ob.mats, deck: ob.deck, cardLv: LFLevel.fromCards ? 1 : 0 }; });
async function phone(store) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await ctx.route(/^(https?|wss?):/, r => r.abort());
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await p.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, store);
  const go = async () => { await p.goto(PAGE + '?spec'); await p.waitForFunction(() => window.LF && LF.ob && LF.scr === 'home', null, { timeout: 40000 }); await p.waitForTimeout(1200); };
  await go(); return { ctx, p, errors, go };
}
try {
  for (const [id, store] of Object.entries(SAVES)) {
    const was = JSON.parse(store.labfighters), P0 = was.pro, x = await phone(store), a = await read(x.p), lv0 = { mid: 9, train: 1, high: 20 }[id];
    check(`${id}: opens on Home without an error, by the same name`, a.scr === 'home' && !x.errors.length && a.name === was.name, [a.scr, x.errors]);
    check(`${id}: Chemical X, wins, matches, the premium currency and looks are as they were`, a.rp === P0.rp && a.best === P0.best && a.wins === P0.wins && a.matches === P0.matches && JSON.stringify(a.rec) === JSON.stringify(was.rec) && a.bucks === (P0.bucks || 0) && (P0.skins || []).every(s => a.skins.includes(s)), [[a.rp, P0.rp], [a.best, P0.best], [a.wins, P0.wins], [a.matches, P0.matches], [a.bucks, P0.bucks], a.skins, P0.skins]);
    check(`${id}: credits are worth no less`, a.coins >= P0.coins && (P0.coins ? a.coins > P0.coins || lv0 > 5 : true), [P0.coins, a.coins]);
    check(`${id}: the level is this game's own for the same player (${lv0} was ${a.lv})`, id === 'train' ? a.lv === 1 : id === 'mid' ? a.lv >= 36 && a.lv <= 46 : a.lv === 99, a.lv);
    check(`${id}: the old constructs' levels don't count here, and all of the old lab is kept as it was`, a.old === 1 && a.was && JSON.stringify(a.was.lvl) === JSON.stringify(was.ob.lvl) && JSON.stringify(a.was.mats) === JSON.stringify(was.ob.mats), [a.old]);
    check(`${id}: the save says it is this game's`, a.v === 10 && a.sv === 3, [a.v, a.sv]);
    check(`${id}: it asks for a specialization`, await x.p.waitForFunction(() => LFUI.spec.on, null, { timeout: 20000 }).then(() => true, () => false));
    await x.go(); const b = await read(x.p);
    check(`${id}: opened again, nothing is turned over twice`, b.coins === a.coins && b.xp === a.xp && JSON.stringify(b.head) === JSON.stringify(a.head), [a.coins, b.coins, a.xp, b.xp]);
    await x.p.evaluate(() => LFUI.H.spec.pick('thermal')); const c = await read(x.p), kit = ['wall', 'shot', 'trap', 'beast'].map(f => c.lvl['thermal_' + f]);
    check(`${id}: the class chosen starts as far on as they were (${kit.join(', ')}), and only that one`, c.spec === 'thermal' && !c.head && (id === 'train' ? kit.every(v => v === 1) : kit.every(v => v > 20) && Math.max(...kit) - Math.min(...kit) <= 1) && c.lvl.fluid_wall === 1, [kit, c.spec, c.head]);
    if (a.head) check(`${id}: with the points their spare cards and atoms came to (${a.head.pts})`, (c.mats.thermal || 0) === (b.mats.thermal || 0) + a.head.pts, [c.mats, a.head]);
    await x.p.evaluate(() => LFUI.H.spec.pick('fluid')); const d = await read(x.p);
    check(`${id}: choosing another class later gives nothing twice`, d.lvl.fluid_wall === 1 && d.xp === c.xp && d.coins === c.coins, d.lvl);
    await x.ctx.close();
  }
} catch (err) { check('it ran to the end', false, String(err.stack || err)); }
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
