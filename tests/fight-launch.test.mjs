// Headless checks for the FIGHT cinematic (js/ui/launch.js): the camera rushing through the lab's doors into the light, and
// the matchmaking screen coming up out of it. Chrome's headless shell, real touch taps, no windows. The matchmaking service is
// a stand-in the test controls, so nothing goes online.
// Usage: node tests/fight-launch.test.mjs [screenshotDir]   (stills of the cinematic go there, held at moments through it)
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });

// a profile that has finished training, on Home (the hub), with a matchmaking service the test answers by hand:
// __mm.n searches asked for, __mm.answer(opp) finds one, __mm.fail() fails, and a cancelled search says so
async function open(opts = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.launch);
  await page.evaluate(() => {
    LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
    const mm = window.__mm = { n: 0, cancelled: 0, res: null, rej: null };
    mm.answer = opp => mm.res && mm.res(opp || LFMatchmaking.makeOpponent(LFProgress.findRequest()));
    mm.fail = () => mm.rej && mm.rej(new Error('server down'));
    LFMatchmaking.use({ kind: 'test', find() {
      mm.n++; let settled = false;
      const promise = new Promise((res, rej) => { mm.res = v => { if (!settled) { settled = true; res(v); } }; mm.rej = e => { if (!settled) { settled = true; rej(e); } }; });
      return { promise, cancel() { if (settled) return false; mm.cancelled++; mm.rej(Object.assign(new Error('cancelled'), { cancelled: true })); return true; } };
    } });
  });
  if (!opts.reduce) await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
  await sleep(1800);                 // (the painting without its robot decodes in the first idle moment)
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function tapFight(page) {
  const r = await E(page, () => { const b = document.querySelector('.hbattle').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
  await page.touchscreen.tap(r.x, r.y);
}
// where the home's pieces are on screen (their boxes with every transform), and what is still showing
const scene = page => E(page, () => {
  const box = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), op: +cs.opacity, tf: cs.transform }; };
  const seen = b => !!b && b.op > 0.01 && b.r > 0 && b.l < innerWidth && b.b > 0 && b.t < innerHeight;
  const wrap = document.querySelector('#pgHome .hm-bg'), m = getComputedStyle(wrap).transform.match(/matrix\(([^,]+)/);
  const pl = document.querySelector('.lc-pl'), pr = document.querySelector('.lc-pr'), door = document.querySelector('.lc-door');
  const opened = pl && door ? (door.getBoundingClientRect().width / 2 - (pl.getBoundingClientRect().right - door.getBoundingClientRect().left)) / (door.getBoundingClientRect().width / 2) : null;
  const ui = { nav: box('#nav'), bar: box('#hub .labbar'), fight: box('#hub .hbattle'), res: box('#resbar'), top: box('#hub .hub-top') };
  const bot = box('#hmBot'), wht = document.querySelector('#launch .lw-white');
  return { zoom: m ? +(+m[1]).toFixed(3) : 1, ui, uiSeen: Object.entries(ui).filter(([, b]) => seen(b)).map(([k]) => k), fight: box('.hbattle'),
    robot: bot, robotSeen: seen(bot), opened: opened == null ? null : +opened.toFixed(3), white: wht ? +(+getComputedStyle(wht).opacity).toFixed(3) : null,
    launch: !!document.getElementById('launch'), mm: (document.getElementById('mm') || {}).className || null,
    lc: document.querySelectorAll('[class^="lc-"],[class*=" lc-"]').length - (document.getElementById('mm') ? document.querySelectorAll('#mm[class*="lc-"]').length : 0),
    anims: wrap.getAnimations().length, busy: LFUI.match.busy, n: __mm.n, vs: !!document.getElementById('vs'),
    head: (document.querySelector('#mm h2') || {}).textContent || null };
});

// ---------- 1. the press: one search at once, the cinematic held at moments through it ----------
{
  const t = await open();
  const pre = await E(t.page, () => ({ can: LFUI.launch.can(), shown: HOMEBOT.state().shown }));
  check('the cinematic can play from Home, the live robot is up', pre.can && pre.shown, pre);
  await tapFight(t.page);
  const s0 = await scene(t.page);
  check('pressing FIGHT starts one search right away and the cinematic over Home', s0.n === 1 && s0.busy && s0.launch && /lc-wait/.test(s0.mm), s0);
  await tapFight(t.page);
  const again = await E(t.page, () => LFUI.match.start({ cine: true }));
  const s1 = await scene(t.page);
  check('pressing FIGHT again during it asks for no second search', s1.n === 1 && again === false, { n: s1.n, again });
  await E(t.page, () => LFUI.launch.playing.seek(70));
  const p = await scene(t.page);
  check('0–150 ms: the FIGHT button punches out', /matrix\((1\.[01]\d*)/.test(p.fight.tf) && +p.fight.tf.match(/matrix\(([^,]+)/)[1] > 1.08, p.fight.tf);
  const at = {};
  for (const ms of [300, 450, 600, 650, 750, 900, 1000]) { await E(t.page, ms => LFUI.launch.playing.seek(ms), ms); at[ms] = await scene(t.page); }
  console.log('      zoom by ms:', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.zoom])), ' doors open:', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.opened])));
  check('the camera speeds up toward the doors: always closer, faster and faster', at[300].zoom > 1 && at[450].zoom > at[300].zoom && at[1000].zoom > 5 &&
    (at[1000].zoom - at[900].zoom) / 100 > (at[450].zoom - at[300].zoom) / 150, Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.zoom])));
  check('the home pieces grow and fly out past the edges by 650 ms', at[650].uiSeen.length === 0 && at[300].uiSeen.length >= 2, { 300: at[300].uiSeen, 450: at[450].uiSeen, 600: at[600].uiSeen, 650: at[650].uiSeen });
  check('...nearer ones faster than the painting (the bottom bar grows more than the doors)', at[450].ui.nav && at[450].ui.nav.w / 390 > at[450].zoom, { nav: at[450].ui.nav && at[450].ui.nav.w, zoom: at[450].zoom });
  check('the robot slides by on the left as the camera passes it, gone by 750 ms', at[450].robot.l < at[300].robot.l && !at[750].robotSeen, { 300: at[300].robot.l, 450: at[450].robot.l, 750: at[750].robotSeen });
  check('the doors slide apart from 300 ms and are open by 750 ms', at[300].opened != null && at[300].opened < 0.05 && at[450].opened > 0.12 && at[750].opened > 0.98, { 300: at[300].opened, 450: at[450].opened, 600: at[600].opened, 750: at[750].opened });
  check('the light fills the screen at 1000 ms', at[600].white < 0.05 && at[900].white > 0.2 && at[1000].white > 0.98, { 600: at[600].white, 900: at[900].white, 1000: at[1000].white });
  if (SHOTS) {
    for (const ms of [0, 90, 220, 360, 480, 600, 700, 800, 900]) { await E(t.page, ms => LFUI.launch.playing.seek(ms), ms); await sleep(30); await t.page.screenshot({ path: path.join(SHOTS, `launch-${String(ms).padStart(4, '0')}.png`) }); }
  }
  await E(t.page, () => LFUI.launch.playing.abort());
  const s2 = await scene(t.page);
  check('stopped partway, Home is back exactly as it was', !s2.launch && s2.lc === 0 && s2.anims === 0 && s2.zoom === 1 && s2.uiSeen.length === 5 && s2.robot.tf === 'none', s2);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 2. an opponent found at once: the cinematic still plays out before the versus ----------
{
  const t = await open();
  await tapFight(t.page);
  await sleep(60);
  await E(t.page, () => __mm.answer());
  await sleep(700);
  const a = await scene(t.page);
  check('found at once: no versus while the camera is still rushing in', !a.vs && a.launch, { vs: a.vs, launch: a.launch });
  check('...and the opponent it holds can no longer be cancelled', await E(t.page, () => document.querySelector('#mm [data-act="cancel"]').disabled));
  await sleep(500);
  const b = await scene(t.page);
  check('past the peak, the matchmaking screen is there under the settling light', /lc-arrive/.test(b.mm) && b.white < 1 && b.lc === 0 && b.anims === 0, b);
  await t.page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 4000 }).catch(() => {});
  const c = await scene(t.page);
  check('then on to the versus screen, and only one search was made', c.vs && !c.launch && c.n === 1, { vs: c.vs, launch: c.launch, n: c.n });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 3. still searching: the screen comes up out of the light; Cancel backs out to Home ----------
{
  const t = await open();
  await tapFight(t.page);
  const t0 = Date.now();
  if (SHOTS) for (const ms of [1060, 1250, 1500, 1900]) { await sleep(Math.max(0, ms - (Date.now() - t0))); await t.page.screenshot({ path: path.join(SHOTS, `settle-${ms}.png`) }); }   // the light settling (real time)
  await sleep(Math.max(0, 2300 - (Date.now() - t0)));
  const a = await scene(t.page);
  const op = await E(t.page, () => +getComputedStyle(document.getElementById('mm')).opacity);
  check('the light has settled: "Searching for opponent..." with the scanner, nothing left of the cinematic', !a.launch && op === 1 && /Searching for opponent/.test(a.head) && a.busy && a.lc === 0, { head: a.head, op, launch: a.launch, lc: a.lc });
  const fits = await E(t.page, () => {   // its text, all three dots showing (web fonts are blocked here: the wider fallback font must fit too)
    const s = document.createElement('style'); s.textContent = '#mm .dots::after{content:"..."!important;animation:none!important}'; document.head.appendChild(s);
    const h = document.querySelector('#mm h2'), r = { sw: h.scrollWidth, cw: h.clientWidth }; s.remove(); return r; });
  check('the heading fits across the phone, three dots and all', fits.sw <= fits.cw, fits);
  await t.page.touchscreen.tap(...await E(t.page, () => { const r = document.querySelector('#mm [data-act="cancel"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  await sleep(700);
  const b = await scene(t.page);
  check('Cancel: the search is called off and Home is back as it was', !b.busy && b.mm === null && b.zoom === 1 && b.uiSeen.length === 5 && await E(t.page, () => __mm.cancelled) === 1, b);
  await tapFight(t.page);
  await sleep(50);
  const c = await scene(t.page);
  check('FIGHT works again after a cancel', c.n === 2 && c.launch, { n: c.n, launch: c.launch });
  // pressed again while Cancel's camera move is still running: the cinematic keeps its own aim
  const aim = await E(t.page, () => document.querySelector('#pgHome .hm-bg').style.transformOrigin);
  await E(t.page, () => LFUI.launch.playing.abort());
  await E(t.page, () => LFUI.match.cancel());
  await sleep(600);
  await tapFight(t.page);
  await sleep(1300);
  await t.page.touchscreen.tap(...await E(t.page, () => { const r = document.querySelector('#mm [data-act="cancel"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  await sleep(400);                 // the screen has faded (300 ms), the camera is still backing out (520 ms)
  const backing = await E(t.page, () => document.querySelector('#pgHome .hm-bg').getAnimations().length);
  await tapFight(t.page);
  await sleep(700);
  const o = await E(t.page, () => document.querySelector('#pgHome .hm-bg').style.transformOrigin);
  check('FIGHT pressed again as Cancel backs out: the camera still aims at the doors', backing > 0 && !!aim && o === aim, { backing, aim, now: o });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 4. a search that fails before the light peaks: Home straight back, a message ----------
{
  const t = await open();
  await tapFight(t.page);
  await sleep(250);
  await E(t.page, () => __mm.fail());
  await sleep(150);
  const a = await scene(t.page);
  const toast = await E(t.page, () => [...document.querySelectorAll('.toast,#toast')].map(e => e.textContent).join(' '));
  check('a failed search mid-cinematic puts Home back and says so', !a.launch && !a.busy && a.lc === 0 && a.anims === 0 && a.uiSeen.length === 5 && /No opponent/.test(toast), { a, toast });
  await t.context.close();
}

// ---------- 5. reduced motion: no cinematic, the screen simply fades in ----------
{
  const t = await open({ reduce: true });
  await tapFight(t.page);
  await sleep(50);
  const a = await scene(t.page);
  check('with reduced motion, no camera rush: the matchmaking screen fades in as before', !a.launch && /\bin\b/.test(a.mm) && a.n === 1, a);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
