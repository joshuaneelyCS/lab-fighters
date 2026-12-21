// Headless checks of what keeps a phone cooler and the page under iOS's memory limit (2026-12-17). Friends' phones (an iPhone 15
// has half the memory of the owner's) grew hot in matches and had the game closed again and again just as a match started or
// ended, with the countdown, the versus, the victory film and the results playing. So, on a 3x screen like theirs:
//   1. the 3D scene is drawn at 2 pixels a point (its multisampled picture was 2.5), the flat canvases round it keep the screen's;
//   2. under a scene that fills the screen (the versus, the film, the results) the arena's canvases and the Home robot's are a
//      pixel big, and both have their pixels back the moment they can be seen;
//   3. the countdown's splatter is painted at 2x (its letters stay sharper than the screen);
//   4. the FIGHT tube (js/ui/tube.js) lets all of its memory go in a match and is made again back on Home, once the Chemical X has been
//      poured; the pour (js/ui/pour.js) makes its barrel back on Home, never under the film or the results.
// Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const context = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });   // an iPhone 15
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [], E = (f, a) => page.evaluate(f, a);
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  localStorage.setItem('lf.online.url', 'off');
  window.__pourGL = 0; const g = HTMLCanvasElement.prototype.getContext;   // (every WebGL context the pour makes)
  HTMLCanvasElement.prototype.getContext = function (k, ...a) { if (this.id === 'pourCv' && /webgl/.test(k)) window.__pourGL++; return g.call(this, k, ...a); };
});
await page.goto(URL_ + '?a3&av&tube=1&case=1');
await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && typeof HOMEBOT !== 'undefined' && HOMEBOT.state().ready && LF.arena3d().on, null, { timeout: 90000 });
await E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.goHome(); });
await sleep(1500);
const bot = () => E(() => { const c = document.getElementById('hmBot'); return { w: c.width, h: c.height, frames: HOMEBOT.state().frames }; });
const home0 = await bot();
check('on Home the robot is drawn at its full size', home0.w > 300 && home0.h > 300, home0);
check('on Home the FIGHT tube is made ready in an idle moment', await page.waitForFunction(() => LFUI.tube.ready, null, { timeout: 20000 }).then(() => true, () => false));
const tubeGone = () => E(() => ({ ready: LFUI.tube.ready, canvas: !!LFUI.tube.canvas, onPage: !!document.getElementById('fightTube') }));

// ---------- FIGHT: the search, the versus, a match ----------
await E(() => { LFCine.wear(['punk']); LFCine.roll(); document.querySelector('#hub .hbattle').click(); });
await page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 30000 }); await sleep(900);
const vs = await E(() => { const p = document.querySelector('#passHand canvas'), h = document.getElementById('hmBot'); return { scov: document.body.classList.contains('scov'), bot: h.width * h.height, hand: p ? p.width * p.height : 1 }; });
check('under the versus the Home robot and the Bad Pass\'s hand are a pixel big', vs.scov && vs.bot === 1 && vs.hand === 1, vs);
await page.waitForFunction(() => LF.scr === 'arena' && LF.arena3d().drawn, null, { timeout: 30000 });
check('...and the match after it is not covered', await E(() => !document.body.classList.contains('scov')));
await sleep(300); const tm = await tubeGone();
check('in the match the FIGHT tube has let all of it go', !tm.ready && !tm.canvas && !tm.onPage, tm);
await E(() => { LF.manual(true); LF.bot(false); LF.step(6.5); }); await sleep(300);
const m = await E(() => { const cv = document.getElementById('cv'), g = document.getElementById('cv3'), w = cv.getBoundingClientRect().width; return { flat: +(cv.width / w).toFixed(2), gl: +(g.width / w).toFixed(2), glCss: Math.round(g.getBoundingClientRect().width), css: Math.round(w) }; });
check('in a match the 3D scene is drawn at 2 pixels a point, the flat canvas over it sharper', m.gl <= 2.01 && m.gl >= 1.95 && m.flat > 2.4 && m.glCss === m.css, m);
const away = await bot();
check('...and the Home robot\'s canvas is a pixel big meanwhile', away.w === 1 && away.h === 1, away);
const art = await E(() => { const a = LF.countArt(); if (!a) return null; const c = a[3]; return { word: +(c.width / c.cssW).toFixed(2), splat: +(c.splat.width / c.cssW).toFixed(2) }; });
check('the countdown\'s letters are painted sharper than the screen, their splatter at 2x', art && art.word > 3.3 && art.splat <= 2.01 && art.splat >= 1.95, art);

// ---------- its end: the film, then the results ----------
await E(() => { LF.prog.hurt('b', 99999); for (let k = 0; k < 120; k++) LF.step(1 / 30); LF.manual(false); });
await page.waitForFunction(() => LFUI.results.film && LFUI.results.film.ready, null, { timeout: 30000 });
await sleep(500);
const f = await E(() => ({ scov: document.body.classList.contains('scov'), px: LF.nap.px(), on: LF.nap.on }));
check('under the victory film the arena\'s canvases are a pixel big', f.scov && f.on && f.px.every(v => v <= 1), f);
check('...and the Home robot\'s still', (await bot()).w === 1);
await E(() => { const g = LFUI.results.film; g.skip(); if (LFUI.results.film) LFUI.results.film.skip(); if (LFUI.results.film) LFUI.results.film.next && LFUI.results.film.next(); });
await page.waitForSelector('#res', { timeout: 10000 }); await sleep(900);
const r = await E(() => ({ scov: document.body.classList.contains('scov'), px: LF.nap.px() }));
check('under the results too', r.scov && r.px.every(v => v <= 1), r);
const pr = await E(() => ({ due: !!LFUI.pour.due, gl: __pourGL, cv: !!document.getElementById('pourCv'), tube: LFUI.tube.ready }));
check('the Chemical X won is to be poured, but nothing of the pour or the tube is made under the film or the results', pr.due && pr.gl === 0 && !pr.cv && !pr.tube, pr);
await E(() => { const p = LFUI.tube.prepare; window.__primed = []; LFUI.tube.prepare = function () { __primed.push({ pour: LFUI.pour.on, due: !!LFUI.pour.due, scr: LF.scr }); return p.apply(this, arguments); }; });

// ---------- Home again ----------
await E(() => document.querySelector('#res [data-act="home"]').click());
await page.waitForFunction(() => LF.scr === 'home', null, { timeout: 30000 }); await sleep(800);
const back = await bot();
check('back Home the robot is its full size again, and drawn', back.w === home0.w && back.h === home0.h && back.frames > away.frames, { back, home0 });
check('back Home the barrel comes up and pours', await page.waitForFunction(() => LFUI.pour.on, null, { timeout: 10000 }).then(() => true, () => false));
const made = await page.waitForFunction(() => LFUI.tube.ready, null, { timeout: 40000 }).then(() => true, () => false), primed = await E(() => __primed);
check('...and once it has poured, the FIGHT tube is made ready again', made && primed.length >= 1 && primed.every(p => !p.pour && !p.due && p.scr === 'home'), primed);

// ---------- the next match ----------
await E(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
await page.waitForFunction(() => LF.scr === 'arena' && !LF.nap.on, null, { timeout: 30000 }); await sleep(400);
const n = await E(() => ({ px: LF.nap.px(), on: LF.nap.on, gl: document.getElementById('cv3').width / document.getElementById('cv').getBoundingClientRect().width }));
check('the next match has its arena back, the 3D scene at 2x again', !n.on && n.px.slice(0, 3).every(v => v > 4e5) && Math.abs(n.gl - 2) < 0.02, n);
const t2 = await tubeGone(); check('...and the tube has let go again', !t2.ready && !t2.canvas, t2);
check('no errors', !errors.length, errors);

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
