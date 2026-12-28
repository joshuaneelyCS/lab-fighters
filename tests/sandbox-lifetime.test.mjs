// Headless checks for the Sandbox's Lifetime switch (the owner, 2026-12-18: "people should be able to turn off lifetime so they can kind of set up
// stuff"). Off: nothing you set down runs out of time, on either half; a water bear walks on, an 8 Ball you sent pulls on. Put on again, everything has
// its full time from then. It is kept for next time, and no other battle knows of it. Real taps on its menu. Chrome's headless shell, no windows.
// node tests/sandbox-lifetime.test.mjs [a folder for pictures]
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import { pathToFileURL, fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2];
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function open(width = 390, height = 844) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort()); page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 20000 });
  const E = (f, a) => page.evaluate(f, a); await E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.prog.sandbox({ bot: 'off', cd: 'none' }); }); await sleep(500);
  return { context, page, errors, E };
}
const menu = async t => { if (await t.E(() => document.getElementById('sbMenu').hidden)) { await t.page.tap('#sbOpt'); await t.page.waitForFunction(() => !document.getElementById('sbMenu').hidden && !document.getElementById('sbMenu').getAnimations().length); } };
const life = async t => { await menu(t); await t.page.tap('#sbMenu [data-sbtog="life"]'); await t.page.tap('#sbOpt'); await sleep(60); };
// on a clean board: one of everything that stands or waits, each out of the others' way, on half s; then sec seconds. What is left, and whether any shows a time bar
const left = (t, sec, sets) => t.E(([sec, sets]) => {
  const all = () => LF.things().concat(LF.G.rifts.filter(o => o.st !== 'gone').map(o => ['rift', o]));   // (a Dimension Rift keeps a clock of its own, so it isn't one of the things)
  LF.CARDS.springtail.myc = false; const H = LF.H, out = {};   // (a springtail anywhere, not only on mycelium)
  for (const s of ['p', 'b']) for (const k of sets) {
    const G = document.getElementById('sbClear') && (LF.reset ? LF.reset() : 0, LF.G); for (const a of ['shots', 'crawlers', 'hands', 'lasers', 'mirrors', 'bears', 'traps', 'cells', 'frogs', 'wells', 'fungi', 'bags', 'puffs', 'dups', 'elys', 'octos', 'discos', 'rifts']) LF.G[a].length = 0; LF.G.p.walls.length = LF.G.b.walls.length = 0;
    LF.cast(s, k, 195, s === 'p' ? H * 0.7 : H * 0.3); LF.step(0.1); const n0 = all().length, bar = all().some(([c, o]) => LF.timeK(o, c) != null); for (let i = 0; i < sec * 20; i++) LF.step(0.05); out[s + ' ' + k] = [n0, all().length, bar];
  }
  return out;
}, [sec, sets]);

const PARTS = k => / fluid_wall$/.test(k) ? 4 : 1;   // (a Tide Wall is four sections, each a wall of its own)
const t = await open(), K = await t.E(() => LFBalance.ids());
await t.E(() => { for (const k of LFBalance.ids()) for (const q of ['p', 'b']) if (LF.G[q].lv) LF.G[q].lv[k] = 1; });
await menu(t); let r = await t.E(() => { const b = document.querySelector('#sbMenu [data-sbtog="life"]'); return [b.getAttribute('aria-checked'), b.closest('.sbrow').querySelector('b').textContent, [...document.querySelectorAll('#sbMenu .sbrow>b')].map(x => x.textContent).join()]; });
check('the options have a Lifetime switch, on to begin with', r[0] === 'true' && r[1] === 'Lifetime', r);
const longest = await t.E(() => Math.max(...LFBalance.ids().map(k => Math.max(LF.lifeFull(k, 1), LF.lifeFull(k, 0)))));
await t.page.tap('#sbOpt');
r = await left(t, longest + 2, K); check(`on: whatever is set down is gone by itself within ${longest} s, with its time shown`, Object.entries(r).every(([k, q]) => q[0] === PARTS(k) && q[1] === 0 && q[2]), r);

await life(t); r = await t.E(() => [LF.prog.SB.life, document.querySelector('#sbMenu [data-sbtog="life"]').getAttribute('aria-checked'), JSON.parse(localStorage.getItem('lf.sandbox')).life]); check('a tap switches it off, and it is kept', r[0] === false && r[1] === 'false' && r[2] === false, r);
r = await left(t, longest * 3, K); check('off: every one of them still stands, on both halves, three times as long after, and shows no time', Object.entries(r).every(([k, q]) => q[0] === PARTS(k) && q[1] >= PARTS(k) && !q[2]), r);   // (a fungus puts up more mushrooms)

// the two that keep their own time
const clear = () => t.E(() => { for (const a of ['shots', 'crawlers', 'hands', 'lasers', 'mirrors', 'bears', 'traps', 'cells', 'frogs', 'wells', 'fungi', 'bags', 'puffs', 'dups', 'elys', 'octos', 'discos', 'rifts']) LF.G[a].length = 0; LF.G.p.walls.length = LF.G.b.walls.length = 0; });
await clear(); r = await t.E(() => { const H = LF.H; LF.well('p', 195, H * 0.7); LF.roll('p', 0, -1, H * 0.2); const w = LF.G.wells[0]; for (let i = 0; i < 1200; i++) LF.step(1 / 30); return [LF.G.wells.length, w.st, LF.wellOn(w), w.pow === w.cap, LF.G.log.filter(l => l.type === 'wellgone').length]; });
check('an 8 Ball you sent is still pulling 40 s later, with all of its charge', r[0] === 1 && r[1] === 'open' && r[2] === 1 && r[3], r);
r = await t.E(() => { const K = LF.CARDS.bear, far = () => { const a = LF.bearRoute(195, LF.H * 0.9, 0, -1), z = a[a.length - 1]; return Math.round(a[0].y - z.y); }, save = K.life, out = []; K.life = 2; out.push(far()); LF.prog.SB.life = true; out.push(far()); LF.prog.SB.life = false; K.life = save; return out; });
check('a water bear walks on to their end, where it would have soaked away', r[0] > r[1] * 2, r);
await clear(); r = await t.E(() => { const K = LF.CARDS.bear, save = K.life; K.life = 2; LF.bear('p', 195, LF.H * 0.85); LF.send('p', 0, -1); const b = LF.G.bears[0]; for (let i = 0; i < 90; i++) LF.step(1 / 30); const o = [b.st, +b.t.toFixed(1)]; K.life = save; return o; }); check('...and really does', r[0] === 'walk' && r[1] > 2.5, r);

// on again, with a board set up
await clear(); await t.E(() => { const H = LF.H; LF.cast('p', 'wall', 90, H * 0.8); LF.cast('p', 'spear', 300, H * 0.8); LF.cast('b', 'mirror', 320, H * 0.2); LF.well('p', 195, H * 0.62); LF.roll('p', 0, -1, 10); for (let i = 0; i < 900; i++) LF.step(1 / 30); });
const before = await t.E(() => LF.things().map(q => q[0]).sort().join()); await life(t);
r = await t.E(() => { LF.step(0.05); return [LF.things().map(q => q[0]).sort().join(), LF.things().map(([k, o]) => [k, +LF.timeK(o, k).toFixed(2)])]; });
check('on again: all of it still there, each with its full time from now', before.split(',').length === 4 && r[0] === before && r[1].every(q => q[1] > 0.85), { before, r });
r = await t.E(s => { for (let i = 0; i < s * 20; i++) LF.step(0.05); return LF.things().length; }, longest + 2); check('...and then it runs out as ever', r === 0, r);

// kept for next time, and the Sandbox's alone
await life(t); await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 20000 }); await t.E(() => LF.prog.sandbox()); await sleep(300);
r = await t.E(() => [LF.prog.SB.life, LF.lifeFull('wall', 0)]); check('next time it is as you left it', r[0] === false && r[1] === 0, r);
r = await t.E(() => { LF.prog.practice(); return [!!LF.prog.SB, LF.lifeFull('wall', 0), LF.lifeFull('spear', 1), LF.CARDS.wall.life, LF.CARDS.spear.pLife]; }); check('a practice match has lifetimes all the same', !r[0] && r[1] === r[3] && r[2] === r[4] && r[1] > 0, r);
check('no page errors', !t.errors.length, t.errors); await t.context.close();

for (const [w, h] of [[320, 568], [375, 667], [390, 844]]) {
  const q = await open(w, h); await menu(q); if (SHOTS) await q.page.screenshot({ path: path.join(SHOTS, `sbmenu-${w}.png`) });
  r = await q.E(() => { const M = document.getElementById('sbMenu').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(), c = document.getElementById('sbClear').getBoundingClientRect(); return { top: Math.round(M.top), bottom: Math.round(M.bottom), nav: Math.round(n.top), h: innerHeight, left: Math.round(M.left), right: Math.round(M.right), slots: Math.round(document.getElementById('slotsYou').getBoundingClientRect().top), hit: document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2)?.closest('#sbClear') != null }; });
  check(`${w} × ${h}: the options fit above your slots, down to Clear`, r.bottom <= r.slots && r.left >= 0 && r.right <= w && r.hit, r); await q.context.close();
}
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
