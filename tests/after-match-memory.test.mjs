// Headless checks of what a finished match leaves behind. iOS closes the game's page (it comes back on the loading screen) once
// its pictures pass 2 GB, and the moments after a match held the most: the arena, the victory film and the results at once, and a
// little more left over every match. So the arena is put away under the film and the results, the film's pictures are let go
// before the results make theirs, and going Home leaves nothing of either. And on Home the arena itself sleeps (arenaNap): its
// canvases a pixel big, the countdown's words and the match's song let go, so FIGHT's tube and the versus screen have the room (a
// match, Home, then another match used to close the app); the next match, and the Sandbox, have it all back as it was. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--allow-file-access-from-files', '--js-flags=--expose-gc'] });
const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {       // every canvas the page makes, kept track of (weakly), whether it is on the page or not
  const all = window.__cvs = [], make = document.createElement.bind(document);
  document.createElement = (n, o) => { const e = make(n, o); if (String(n).toLowerCase() === 'canvas') all.push(new WeakRef(e)); return e; };
  new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.nodeType === 1) for (const c of n.matches('canvas') ? [n] : n.querySelectorAll('canvas')) if (!all.some(r => r.deref() === c)) all.push(new WeakRef(c)); }).observe(document, { childList: true, subtree: true });
});
await page.goto(URL_ + '?a3&av');
await page.waitForFunction(() => window.LF && LF.G && window.LFCine && window.LFProgress && LF.arena3d().on, null, { timeout: 60000 });
await page.evaluate(() => {
  LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.goHome();
  window.big = root => [...root.querySelectorAll('canvas')].filter(c => c.width * c.height > 4).length;
  window.seen = s => getComputedStyle(document.querySelector(s)).display !== 'none';
  window.loose = () => __cvs.map(r => r.deref()).filter(c => c && !c.isConnected && c.width * c.height > 4).reduce((n, c) => n + c.width * c.height * 4 / 1048576, 0);   // MB in canvases that are off the page
});
const E = (f, a) => page.evaluate(f, a);

// Three opponents, played three times over, each always with the same film: a bot in its own arena (one of each), and one in yours. What a match
// leaves on Home differs from one to the next without anything leaking (up to 15 MB): after a bot's arena, that arena's floor markings are held until
// the arena is next drawn, and an arena's, a card's and a film's pictures are painted once and kept. So the first time round is to get those made,
// and then each match is held against the same match, a round later.
await E(() => {
  const of = arena => { for (let n = 0; n < 500; n++) { const o = LFMatchmaking.makeOpponent(LFProgress.findRequest()); if (!arena || LF.botArena(o).k === arena) return o; } throw new Error('no bot for ' + arena); };
  window.__opps = [of('bot-night-shift'), of('bot-lab'), of()];
});
const loose = [], arenas = [], KINDS = 3;
for (let i = 0; i < KINDS * 3; i++) {
  await E(i => { LFCine.wear([['punk', 'showoff', 'eureka'][i]]); LFCine.roll(); LF.prog.startRanked({...JSON.parse(JSON.stringify(__opps[i])), rp: i < 2 ? LFProgress.pro.rp + 50 : -1}); }, i % KINDS);
  await page.waitForFunction(() => LF.scr === 'arena' && LF.arena3d().drawn, null, { timeout: 30000 });
  await E(() => { LF.manual(true); LF.bot(false); LF.step(6.5); }); arenas.push(await E(() => LF.arenaKit().away || 'yours'));
  if (!i) check('in a match the arena is on screen', await E(() => seen('#cv') && !document.body.classList.contains('scov')));
  // what there is the moment the results appear
  await E(() => { window.__at = null; new MutationObserver((L, o) => { const r = document.getElementById('res'); if (!r) return; o.disconnect(); const c = document.getElementById('cine'); window.__at = { film: c ? big(c) : 0, stage: !!document.querySelector('.cn-stage'), cover: document.body.classList.contains('scov') }; }).observe(document.body, { childList: true }); });
  await E(() => { LF.prog.hurt('b', 99999); for (let k = 0; k < 120; k++) LF.step(1 / 30); LF.manual(false); });
  await page.waitForFunction(() => LFUI.results.film && LFUI.results.film.ready, null, { timeout: 30000 });
  await sleep(400);
  const f = await E(() => ({ arena: seen('#cv') || seen('#cv3'), scov: document.body.classList.contains('scov'), big: big(document.getElementById('cine')) }));
  if (!i) check('the film puts the arena away under it', !f.arena && f.scov && f.big > 0, f);
  await E(() => { const g = LFUI.results.film; g.skip(); if (LFUI.results.film) LFUI.results.film.skip(); if (LFUI.results.film) LFUI.results.film.next && LFUI.results.film.next(); });
  await page.waitForSelector('#res', { timeout: 10000 });
  const at = await E(() => __at);
  if (!i) check('the film\'s pictures are gone before the results make theirs', at && at.film === 0 && !at.stage && at.cover, at);
  await sleep(900);
  if (!i) check('the results keep the arena away too, and the film has gone', await E(() => document.body.classList.contains('scov') && !seen('#cv') && !document.getElementById('cine')));
  await page.waitForSelector('#res [data-act="home"]', { timeout: 10000 });
  await E(() => { window.__res = new WeakRef(document.getElementById('res')); window.__rc = [...document.querySelectorAll('#res canvas')].map(c => new WeakRef(c)); document.querySelector('#res [data-act="home"]').click(); });
  await sleep(700);
  await E(() => document.querySelectorAll('#promo [data-act="go"]').forEach(b => b.click())); await sleep(700);
  for (let k = 0; k < 2; k++) { await E(() => gc()); await sleep(200); }   // (what nothing holds any more doesn't count)
  const h = await E(() => ({ scr: LF.scr, scov: document.body.classList.contains('scov'), res: !!document.getElementById('res'), kept: __rc.map(r => r.deref()).filter(c => c && c.width * c.height > 4).length, loose: +loose().toFixed(2) }));
  if (!i) {
    const n = await page.waitForFunction(() => LF.nap.on && !LF.nap.song(), null, { timeout: 8000 }).then(() => true, () => false), z = await E(() => ({ px: LF.nap.px(), words: LF.nap.words(), song: LF.nap.song(), mcov: document.body.classList.contains('mcov') }));
    check('...and there the arena sleeps: its canvases are a pixel big, the countdown\'s and the knockout\'s words and the song are gone', n && z.px.every(v => v <= 1) && !z.words && !z.song && z.mcov, z);
    await E(() => { dispatchEvent(new Event('resize')); LF.step(0.1); }); await sleep(200);
    check('...and nothing wakes it there', await E(() => LF.nap.on && LF.nap.px().every(v => v <= 1)));
  }
  if (!i) check('back Home: nothing covers the arena any more, and the results\' canvases have let their pixels go', h.scr === 'home' && !h.scov && !h.res && h.kept === 0, h);
  loose.push(h.loose);
}
const more = loose.slice(-KINDS).map((v, k) => +(v - loose[KINDS + k]).toFixed(2));
check('three kinds of match, each in the arena it should be', arenas.every((a, i) => a === ['bot-night-shift', 'bot-lab', 'yours'][i % KINDS]), arenas);
check('match after match, nothing more is left over in canvases off the page', more.every(v => v < 0.3), { MB: loose, more });
// a crate that can't be drawn (the phone won't give it its graphics) shows its plain picture, and keeps no canvas for it, however often it is tried
const crates = await E(async () => {
  const P = WebGLRenderingContext.prototype, tex = P.texImage2D, held = () => LFGL.all().filter(e => e.kind === 'crate').length, o = []; P.texImage2D = () => { throw new Error('(the test: no pictures)'); };
  try { for (let k = 0; k < 3; k++) { LFUI.crate.free(); await LFUI.crate.prepare(); o.push([LFUI.crate.state().plain, held()]); } } finally { P.texImage2D = tex; }
  LFUI.crate.free(); await LFUI.crate.prepare(); o.push([LFUI.crate.state().plain, held()]); return o;
});
check('a crate that could not be drawn leaves nothing behind, and is drawn again once it can be', crates.every(([plain, n], k) => plain === k < 3 && n === 1), crates);
await E(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 30000 }); await sleep(500);
check('and the next match has its arena back', await E(() => seen('#cv') && !document.body.classList.contains('scov') && LF.arena3d().drawn));
check('...at its full size again, and asleep no more', await E(() => !LF.nap.on && LF.nap.px().slice(0, 3).every(v => v > 4e5)), await E(() => LF.nap.px()));
// the Sandbox, left and come back to: the same picture, to the pixel (its floor, its robots, the room)
await E(() => { LF.manual(true); LF.prog.sandbox(); }); await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.SB, null, { timeout: 30000 }); await sleep(1200);
const look = () => E(() => { const c = document.getElementById('cv'), P = LF.pixels(0, 0, c.width, c.height), o = []; for (let i = 0; i < P.length; i += 4 * 997) o.push(P[i], P[i + 1], P[i + 2]); return { o, w: c.width, h: c.height }; });
await look(); const was = await look(), n0 = await E(() => LF.nap.n);
await E(() => LF.goHome()); await page.waitForFunction(() => LF.nap.on, null, { timeout: 8000 }).catch(() => {});
check('left for Home, the Sandbox\'s arena sleeps too', await E(n => LF.nap.on && LF.nap.n === n + 1, n0));
await E(() => LF.prog.sandbox()); await sleep(1200); await look(); const now = await look();
const off = was.o.reduce((n, v, i) => n + (Math.abs(v - now.o[i]) > 24 ? 1 : 0), 0) / was.o.length;
check('back in it, it looks just as it did', now.w === was.w && now.h === was.h && off < 0.02, { off: +off.toFixed(4), size: [was.w, was.h, now.w, now.h] });
check('no errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
