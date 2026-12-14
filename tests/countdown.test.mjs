// Headless checks for the countdown as a match starts (the owner's ask, 2026-12-14): 3, 2, 1, FIGHT! in the game's lettering
// (the owner's drip alphabet: css/type.css, js/spray.js), each number slamming down onto the screen on its beat with the owner's beep (the horn on
// FIGHT!) and the announcer over the loudspeakers on top; the striped wall, now a concrete bar with hazard tape along its top and
// a siren light spinning on each end, drops on FIGHT! and sinks into the floor. Chrome headless shell, no windows; the 3D arena
// in software (?a3) for the first part.
// Usage: node tests/countdown.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname)).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = (ob, muted) => ({ rec: { w: 3, l: 1 }, muted, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } });

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(muted = false, q = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: the spray font is in the page itself
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => localStorage.setItem('labfighters', JSON.stringify(s)), SAVE(DONE, muted));
  await page.goto(URL_ + q);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(async () => {   // sound on and the countdown's sounds decoded before the match starts
    LF.sounds();
    for (let i = 0; i < 100 && !(LF.sounds().tap); i++) await new Promise(r => setTimeout(r, 50));
  });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  if (q) await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.evaluate(() => { LF.manual(true); LF.bot(false); });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

{
  const { context, errors, E } = await open(false, '?a3');   // (the 3D arena: headless Chrome draws it in software, so only when asked)
  // ---------- 1. the font and the painted numbers ----------
  const art = await E(async () => {
    await LFSpray.ready;
    const a = LF.countArt(), opaque = c => { const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 200) n++; return n; };
    return { font: LFSpray.has(), cssFont: getComputedStyle(document.documentElement).getPropertyValue('--spray').includes('Drip'),
      words: [3, 2, 1, 0].map(n => a && a[n] && { n: a[n].dataset.n, w: a[n].width, h: a[n].height, paint: opaque(a[n]), splat: a[n].splat ? opaque(a[n].splat) : 0 }) };
  });
  check('the owner\'s drip lettering (Drip) is in the page and loaded, offline', art.font && art.cssFont, art);
  check('3, 2, 1 and FIGHT! are painted, each with its splatter', art.words.every(w => w && w.w > 100 && w.paint > 500 && w.splat > 200), art.words);

  // ---------- 2. the sounds decode ----------
  const snd = await E(async () => { for (let i = 0; i < 100; i++) { const s = LF.countSnds; if (Object.values(s).every(o => o.len)) break; await new Promise(r => setTimeout(r, 50)); } return LF.countSnds; });
  check('the beep, the horn and the announcer\'s four words decode from the page', Object.values(snd).every(o => o.len > 0.5) && Math.abs(snd.cbeep.len - 0.95) < 0.08 && Math.abs(snd.chorn.len - 2) < 0.08, snd);

  // ---------- 3. each number sets off early, lands on its beat with its sounds; FIGHT! drops the wall ----------
  const run = await E(() => {
    const G = LF.G, out = { count: [], beat: [], gate: null, snd: [], texts: [], before: null, things: [] }, S0 = LF.countSnds;
    const plays = () => { const s = LF.countSnds; return Object.fromEntries(Object.keys(s).map(k => [k, s[k].n - S0[k].n])); };
    let seen = 0;
    for (let i = 0; i < 60 * 6.5; i++) {
      const g0 = G.gate; LF.step(1 / 60, 60);
      for (const e of G.log.slice(seen)) {
        if (e.type === 'count') out.count.push([e.n, e.t, +document.querySelector('#count canvas[data-n]')?.dataset.n]);
        if (e.type === 'beep') out.beat.push([e.n, e.t, plays()]);
        if (e.type === 'gate') { out.gate = e.t; out.snd = plays(); }
      }
      seen = G.log.length;
      if (g0 > 3.02 && G.gate <= 3.02) out.before = plays();   // just before the 3 lands
      if (G.gate > 0 && G.gate < 4) { const T = LF.things3d().find(t => t.m === 'gate'); if (T && out.things.length < 1) out.things.push({ siren: T.siren, up: T.up, h: T.h }); }
      if (G.gdown != null && G.gdown > 0.15 && G.gdown < 0.2) { const T = LF.things3d().find(t => t.m === 'gate'); out.things.push(T ? { sinking: T.up } : { gone: true }); }
    }
    out.texts = G.texts.map(t => t.s); out.after = LF.things3d().some(t => t.m === 'gate'); out.gdown = G.gdown;
    return out;
  });
  const at = n => run.count.find(c => c[0] === n), beat = n => run.beat.find(b => b[0] === n);
  check('the numbers come in order, 3, 2, 1, FIGHT!, each shown on the screen', run.count.map(c => c[0]).join() === '3,2,1,0' && run.count.every(c => c[2] === c[0]), run.count);
  check('each sets off a moment early (0.13 s) so it lands on its beat', [3, 2, 1].every(n => at(n) && beat(n) && Math.abs(beat(n)[1] - at(n)[1] - 0.13) < 0.02) && at(0) && run.gate != null && Math.abs(run.gate - at(0)[1] - 0.13) < 0.02,
    { count: run.count.map(c => c.slice(0, 2)), beat: run.beat.map(b => b.slice(0, 2)), gate: run.gate });
  check('the beats are a second apart, the wall dropping on FIGHT! at 5 s', [3, 2, 1].every(n => Math.abs(beat(n)[1] - (5 - n)) < 0.02) && Math.abs(run.gate - 5) < 0.02, run.beat.map(b => b[1]));
  check('nothing sounds before the 3 lands', run.before && Object.values(run.before).every(v => v === 0), run.before);
  check('3, 2, 1: each lands with its beep and the announcer\'s word', [3, 2, 1].every((n, i) => { const p = beat(n)[2]; return p.cbeep === i + 1 && p['ann' + n] === 1 && p.chorn === 0; }), run.beat.map(b => b[2]));
  check('FIGHT!: the horn and the announcer, as the wall drops', run.snd.chorn === 1 && run.snd.ann0 === 1 && run.snd.cbeep === 3, run.snd);
  check('no old "Go!" text over the arena', !run.texts.includes('Go!'), run.texts);
  check('in 3D the wall stands with its sirens lit', run.things[0] && run.things[0].siren > 0.9 && run.things[0].up > 0.95, run.things[0]);
  check('it sinks into the floor as it drops, and is gone after', run.things.slice(1).some(t => t.sinking != null && t.sinking < 0.9 && t.sinking > 0) && !run.after, { things: run.things, after: run.after });
  check('no page errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

{ // ---------- 4. muted: the numbers still slam in, silently ----------
  const { context, errors, E } = await open(true);
  const m = await E(() => { const s0 = LF.countSnds; LF.step(5.2); const s = LF.countSnds; return { plays: Object.keys(s).reduce((a, k) => a + s[k].n - s0[k].n, 0), counts: LF.G.log.filter(e => e.type === 'count').length }; });
  check('muted: the countdown shows, with no sound', m.plays === 0 && m.counts === 4, m);
  check('no page errors (muted)', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
