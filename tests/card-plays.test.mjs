// Headless checks for the Lab's "In action" clips (tools/plays/record.mjs records them): every card has two or three, each a real
// H.264 video on disk, and a card's panel plays them one after another with a caption and a bar each; a tap skips on, the next page
// pauses it, closing the panel lets it go, a clip that won't load falls back to the sketch, and reduced motion waits for a tap.
// Chrome headless shell, no windows.
// Usage: node tests/card-plays.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const ROOT = path.dirname(FILE);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = { v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

// ---------- 1. the list and the files ----------
const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'js/plays.js'), 'utf8'))(w);
const L = w.LF_PLAYS || {};
check('every card has two or three clips', KS.every(k => L[k] && L[k].length >= 2 && L[k].length <= 3), Object.fromEntries(KS.map(k => [k, (L[k] || []).length])));
const files = Object.values(L).flat().map(c => ({ c, f: path.join(ROOT, c.src.split('?')[0]) }));
const bad = files.filter(({ f }) => { if (!fs.existsSync(f)) return true; const b = fs.readFileSync(f); return b.length < 20000 || b.toString('latin1', 4, 8) !== 'ftyp'; });
check('every clip is an MP4 on disk under media/plays', files.length && !bad.length, bad.map(b => b.c.src));
check('every clip has a caption, a length and a version on its address', files.every(({ c }) => c.title && c.title.length <= 60 && c.s > 1.5 && c.s < 12 && /\?v=[0-9a-f]{8}$/.test(c.src)), files.filter(({ c }) => !(c.title && c.s)).map(({ c }) => c.src));
const extra = fs.readdirSync(path.join(ROOT, 'media/plays')).filter(f => !files.some(({ f: g }) => path.basename(g) === f));
check('nothing in media/plays that the list leaves out', !extra.length, extra);

// ---------- 2. the panel ----------
const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function open({ reduce = false } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OWNED);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(300);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const state = page => E(page, () => {
  const a = document.querySelector('#dpSc .dp-act'), v = a && a.querySelector('video.clip');
  return { clip: !!v, src: v ? v.getAttribute('src') : null, t: v ? +v.currentTime.toFixed(2) : 0, paused: v ? v.paused : null, ready: v ? v.readyState : 0, err: v && v.error ? v.error.code : null,
    cap: a && a.querySelector('.clipcap') ? a.querySelector('.clipcap').textContent : null, bars: a ? a.querySelectorAll('.clipbar i').length : 0,
    done: a ? [...a.querySelectorAll('.clipbar i')].map(i => i.classList.contains('done')) : [], fill: a && a.querySelector('.clipbar b') ? a.querySelector('.clipbar b').style.width : '',
    cast: a && a.querySelector('.dp-cast .gly') ? 'its shape' : null, sketch: !!(a && a.querySelector('svg.stroke')), go: !!(a && a.querySelector('.clipgo') && !a.querySelector('.clipgo').hidden) };
});
const opened = async (page, k) => { await E(page, k => LF.openSheet(k), k); await sleep(500); };

{
  const t = await open();
  const P = t.page;
  // every card's panel starts its first clip, captioned, with a bar per clip
  const firsts = [];
  for (const k of KS) {
    await opened(P, k);
    const s = await state(P);
    firsts.push({ k, ok: s.clip && s.src === L[k][0].src && s.cap === L[k][0].title && s.bars === L[k].length && !!s.cast === await E(P, k => LF.ob.deck.includes(k), k), s });
    await E(P, () => LF.closeSheet(true)); await sleep(150);
  }
  const off = firsts.filter(f => !f.ok);
  check('each card’s panel starts on its first clip, captioned, a bar for each, under the shape that makes it (if it is in a slot)', !off.length, off);
  // it really plays
  await opened(P, 'spear');
  await P.waitForFunction(() => { const v = document.querySelector('#dpSc video.clip'); return v && v.currentTime > 0.6; }, null, { timeout: 8000 }).catch(() => {});
  let s = await state(P);
  check('the clip plays (H.264 in the browser), its bar filling', s.t >= 0.5 && !s.paused && s.err == null && parseFloat(s.fill) > 5, s);
  if (SHOTS) await P.screenshot({ path: path.join(SHOTS, 'plays-spear.png') });
  // the end of a clip moves on to the next, and the last back round to the first
  await E(P, () => document.querySelector('#dpSc video.clip').dispatchEvent(new Event('ended')));
  await sleep(200); s = await state(P);
  check('when a clip ends the next one plays, and the first bar stays full', s.src === L.spear[1].src && s.cap === L.spear[1].title && s.done.join() === 'true,false,false', s);
  await E(P, () => { const v = document.querySelector('#dpSc video.clip'); v.dispatchEvent(new Event('ended')); v.dispatchEvent(new Event('ended')); });
  await sleep(200); s = await state(P);
  check('after the last one it goes back round to the first', s.src === L.spear[0].src && s.done.every(d => !d), s);
  // a tap skips on
  await P.touchscreen.tap(195, 470); await sleep(250); s = await state(P);
  check('a tap on the clip skips to the next one', s.src === L.spear[1].src, s);
  // the next page pauses it, coming back carries on
  await E(P, () => document.querySelector('#dpDots [data-pg="1"]').click()); await sleep(700); s = await state(P);
  check('turning to Statistics pauses the clip', s.paused === true, s);
  await E(P, () => document.querySelector('#dpDots [data-pg="0"]').click()); await sleep(900); s = await state(P);
  check('turning back to In action carries on playing it', s.paused === false, s);
  // closing the panel lets it go
  const v0 = await E(P, () => { window.__v = document.querySelector('#dpSc video.clip'); return !!window.__v; });
  await E(P, () => LF.closeSheet()); await sleep(600);
  const gone = await E(P, () => ({ paused: window.__v.paused, src: window.__v.getAttribute('src') }));
  check('closing the panel stops the clip and lets its video go', v0 && gone.paused && !gone.src, gone);
  // a clip that won't load: the sketch instead
  await E(P, () => { window.LF_PLAYS.mirror = [{ src: 'media/plays/nope.mp4', title: 'Missing', s: 3 }, { src: 'media/plays/nope2.mp4', title: 'Missing too', s: 3 }]; });
  await opened(P, 'mirror'); await sleep(600); s = await state(P);
  check('a clip that won’t load falls back to the drawn sketch', !s.clip && s.sketch, s);
  await E(P, () => LF.closeSheet(true));
  check('no page errors', !t.errors.length, t.errors);
  await t.context.close();
}
{
  const t = await open({ reduce: true });
  const P = t.page;
  await opened(P, 'wall'); await sleep(600);
  let s = await state(P);
  check('reduced motion: the first clip waits, with a play button', s.clip && s.paused && s.go, s);
  await P.touchscreen.tap(195, 470); await sleep(700); s = await state(P);
  check('reduced motion: a tap plays it', s.paused === false && !s.go && s.src === L.wall[0].src, s);
  check('no page errors (reduced motion)', !t.errors.length, t.errors);
  await t.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
