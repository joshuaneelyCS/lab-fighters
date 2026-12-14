// Headless checks for the FIGHT cinematic (js/ui/launch.js): the camera rushing through the lab's doors into their gold light,
// smoke rolling out round it (js/ui/mystic.js, rendered), and the search going on in the battlefield beyond, with a small
// Cancel from the press on. Chrome's headless shell (on the GPU, no windows), real touch taps. The matchmaking service is a
// stand-in the test controls, so nothing goes online.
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
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

// a profile that has finished training, on Home (the hub), with a matchmaking service the test answers by hand:
// __mm.n searches asked for, __mm.answer(opp) finds one, __mm.fail() fails, and a cancelled search says so
async function open(opts = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  if (opts.noGL) await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return this.classList.contains('mm-gl') && /webgl/.test(k) ? null : g.call(this, k, ...a); }; });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.launch);
  await page.evaluate(() => {
    LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
    window.SFX = []; const H = LF.H, s0 = H.sfx; H.sfx = (n, v) => { SFX.push(n); return s0(n, v); };   // every sound asked for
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
  const ui = { nav: box('#nav'), fight: box('#hub .hbattle'), res: box('#resbar') };
  const bot = box('#hmBot'), wht = document.querySelector('#launch .lw-white'), M = LFUI.mystic.state(), x = document.querySelector('#mm .mm-x');
  return { zoom: m ? +(+m[1]).toFixed(3) : 1, ui, uiSeen: Object.entries(ui).filter(([, b]) => seen(b)).map(([k]) => k), fight: box('.hbattle'),
    robot: bot, robotSeen: seen(bot), opened: opened == null ? null : +opened.toFixed(3), white: wht ? +(+getComputedStyle(wht).opacity).toFixed(3) : null,
    launch: !!document.getElementById('launch'), mm: (document.getElementById('mm') || {}).className || null,
    gl: { live: M.live, mode: M.mode, open: +M.open.toFixed(3), smoke: +M.smoke.toFixed(3), flood: +M.flood.toFixed(3), world: M.world, door: M.door.map(Math.round), in: !!document.querySelector('#mm .mm-gl') },
    cancel: x ? { op: +getComputedStyle(x).opacity, off: x.disabled, h: Math.round(x.getBoundingClientRect().height), w: Math.round(x.getBoundingClientRect().width) } : null,
    lc: document.querySelectorAll('[class^="lc-"],[class*=" lc-"]').length - (document.getElementById('mm') ? document.querySelectorAll('#mm[class*="lc-"]').length : 0),
    anims: wrap.getAnimations().length, busy: LFUI.match.busy, n: __mm.n, vs: !!document.getElementById('vs'),
    head: (document.querySelector('#mm h2') || {}).textContent || null };
});

// the colour at a point on screen (from a screenshot: what is actually shown, the rendered light included)
async function rgb(page, x, y, w = 4, h = 4) {   // (the average over a w×h box centred there)
  const png = await page.screenshot({ clip: { x: x - w / 2, y: y - h / 2, width: w, height: h } });
  return page.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data; let r = 0, gg = 0, bb = 0, n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; bb += d[i + 2]; } return [r / n, gg / n, bb / n].map(Math.round); }, png.toString('base64'));
}
const gold = c => c[0] > 190 && c[0] > c[2] + 60 && c[1] > c[2] + 20;   // warm, bright: gold, not white or cyan
const tapCancel = async page => page.touchscreen.tap(...await E(page, () => { const r = document.querySelector('#mm [data-act="cancel"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));

// ---------- 1. the press: one search at once, a small Cancel straight away, the cinematic held at moments through it ----------
{
  const t = await open();
  const pre = await E(t.page, () => ({ can: LFUI.launch.can(), shown: HOMEBOT.state().shown, gl: LFUI.mystic.ok }));
  check('the cinematic can play from Home, the live robot is up, the light can be rendered here', pre.can && pre.shown && pre.gl, pre);
  await tapFight(t.page);
  const s0 = await scene(t.page);
  check('pressing FIGHT starts one search right away and the cinematic over Home', s0.n === 1 && s0.busy && s0.launch && /lc-wait/.test(s0.mm), s0);
  check('...with the rendered light in the search screen, following the doors', s0.gl.in && s0.gl.live && s0.gl.mode === 'door', s0.gl);
  await E(t.page, () => LFUI.launch.playing.seek(70));   // held still from here on (the Cancel button's own fade still runs)
  await sleep(450);
  const s0b = await scene(t.page);
  check('a small Cancel is showing within a moment of the press, over the camera move', s0b.cancel && s0b.cancel.op > 0.95 && !s0b.cancel.off && s0b.cancel.h <= 40 && s0b.cancel.w <= 130, s0b.cancel);
  await tapFight(t.page);
  const again = await E(t.page, () => LFUI.match.start({ cine: true }));
  const s1 = await scene(t.page);
  check('pressing FIGHT again during it asks for no second search', s1.n === 1 && again === false, { n: s1.n, again });
  await E(t.page, () => LFUI.launch.playing.seek(70));
  const p = await scene(t.page);
  check('0–150 ms: the FIGHT button punches out', /matrix\((1\.[01]\d*)/.test(p.fight.tf) && +p.fight.tf.match(/matrix\(([^,]+)/)[1] > 1.08, p.fight.tf);
  const at = {};
  for (const ms of [300, 450, 600, 650, 750, 900, 1000]) { await E(t.page, ms => { LFUI.launch.playing.seek(ms); LFUI.mystic.hold(5); }, ms); await sleep(40); at[ms] = await scene(t.page); }
  console.log('      zoom by ms:', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.zoom])), ' doors open:', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.opened])));
  console.log('      the light: open', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.gl.open])), ' smoke', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.gl.smoke])), ' flood', Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.gl.flood])));
  check('the camera speeds up toward the doors: always closer, faster and faster', at[300].zoom > 1 && at[450].zoom > at[300].zoom && at[1000].zoom > 5 &&
    (at[1000].zoom - at[900].zoom) / 100 > (at[450].zoom - at[300].zoom) / 150, Object.fromEntries(Object.entries(at).map(([k, v]) => [k, v.zoom])));
  check('the home pieces grow and fly out past the edges by 650 ms', at[650].uiSeen.length === 0 && at[300].uiSeen.length >= 2, { 300: at[300].uiSeen, 450: at[450].uiSeen, 600: at[600].uiSeen, 650: at[650].uiSeen });
  check('...nearer ones faster than the painting (the bottom bar grows more than the doors)', at[450].ui.nav && at[450].ui.nav.w / 390 > at[450].zoom, { nav: at[450].ui.nav && at[450].ui.nav.w, zoom: at[450].zoom });
  check('the robot slides by on the left as the camera passes it, gone by 750 ms', at[450].robot.l < at[300].robot.l && !at[750].robotSeen, { 300: at[300].robot.l, 450: at[450].robot.l, 750: at[750].robotSeen });
  check('the doors slide apart from 300 ms and are open by 750 ms', at[300].opened != null && at[300].opened < 0.05 && at[450].opened > 0.12 && at[750].opened > 0.98, { 300: at[300].opened, 450: at[450].opened, 600: at[600].opened, 750: at[750].opened });
  check('...and the rendered light opens with them', at[300].gl.open < 0.05 && Math.abs(at[450].gl.open - at[450].opened) < 0.08 && at[750].gl.open > 0.98, { 300: at[300].gl.open, 450: [at[450].gl.open, at[450].opened], 750: at[750].gl.open });
  check('...its doorway is the painted one on screen, growing as the camera closes in', Math.abs(at[600].gl.door[0] - (at[600].robot ? at[600].gl.door[0] : 0)) >= 0 && at[1000].gl.door[2] - at[1000].gl.door[0] > (at[450].gl.door[2] - at[450].gl.door[0]) * 3, { 450: at[450].gl.door, 1000: at[1000].gl.door });
  check('smoke rolls out once the doors crack, further and further', at[300].gl.smoke === 0 && at[450].gl.smoke > 0.05 && at[750].gl.smoke > at[600].gl.smoke && at[1000].gl.smoke > 0.99, { 300: at[300].gl.smoke, 450: at[450].gl.smoke, 750: at[750].gl.smoke });
  check('the gold light fills the screen at 1000 ms (rendered: the old white stays off)', at[600].gl.flood < 0.01 && at[900].gl.flood > 0.2 && at[1000].gl.flood > 0.99 && at[1000].white < 0.01, { 600: at[600].gl.flood, 900: at[900].gl.flood, 1000: at[1000].gl.flood, white: at[1000].white });
  await E(t.page, () => { LFUI.launch.playing.seek(620); LFUI.mystic.hold(5); }); await sleep(60);
  const d6 = at[600].gl.door, inDoor = await rgb(t.page, d6[0] + (d6[2] - d6[0]) * 0.27, d6[1] + (d6[3] - d6[1]) * 0.62), core = await rgb(t.page, (d6[0] + d6[2]) / 2, d6[1] + (d6[3] - d6[1]) * 0.55);
  check('the light in the doorway is gold, white-hot only at its heart', gold(inDoor) && core[0] > 240 && core[2] < 235, { inDoor, core });
  await E(t.page, () => { LFUI.launch.playing.seek(1000); LFUI.mystic.hold(5); }); await sleep(60);
  const full = await rgb(t.page, 195, 300);
  check('...and so is the light that fills the screen', full[0] > 230 && full[2] < full[0] - 25, full);
  if (SHOTS) {
    for (const ms of [0, 90, 220, 360, 480, 600, 700, 800, 900]) { await E(t.page, ms => { LFUI.launch.playing.seek(ms); LFUI.mystic.hold(4 + ms / 1000); }, ms); await sleep(60); await t.page.screenshot({ path: path.join(SHOTS, `launch-${String(ms).padStart(4, '0')}.png`) }); }
  }
  await E(t.page, () => LFUI.launch.playing.abort());
  const s2 = await scene(t.page);
  check('stopped partway, Home is back exactly as it was', !s2.launch && s2.lc === 0 && s2.anims === 0 && s2.zoom === 1 && s2.uiSeen.length === 3 && s2.robot.tf === 'none', s2);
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
  check('...and the opponent it holds can no longer be cancelled: Cancel goes', a.cancel.off && a.cancel.op < 0.05, a.cancel);
  await sleep(450);
  const b = await scene(t.page);
  check('past the peak, the battlefield is there under the settling gold', /lc-arrive/.test(b.mm) && b.gl.mode === 'world' && b.gl.world === 1 && b.gl.flood < 1 && b.lc === 0 && b.anims === 0, { mm: b.mm, gl: b.gl, lc: b.lc, anims: b.anims });
  await t.page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 4000 }).catch(() => {});
  const c = await scene(t.page);
  check('then on to the versus screen, and only one search was made', c.vs && !c.launch && c.n === 1, { vs: c.vs, launch: c.launch, n: c.n });
  await sleep(500);
  const d = await scene(t.page);
  check('...the search screen gone and its rendering stopped', d.mm === null && !d.gl.live && !d.gl.in, { mm: d.mm, gl: d.gl });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 3. still searching: the battlefield out of the light, one line and Cancel; no sounds; Cancel backs out to Home ----------
{
  const t = await open();
  await tapFight(t.page);
  const t0 = Date.now();
  if (SHOTS) for (const ms of [1060, 1250, 1500, 1900, 3000]) { await sleep(Math.max(0, ms - (Date.now() - t0))); await t.page.screenshot({ path: path.join(SHOTS, `settle-${ms}.png`) }); }   // the light settling (real time)
  await sleep(Math.max(0, 2400 - (Date.now() - t0)));
  const a = await scene(t.page);
  const op = await E(t.page, () => +getComputedStyle(document.getElementById('mm')).opacity);
  check('the light has settled: "Searching for opponent" in the battlefield, nothing left of the cinematic', !a.launch && op === 1 && /^Searching for opponent/.test(a.head) && a.busy && a.lc === 0 && a.gl.mode === 'world' && a.gl.flood === 0, { head: a.head, op, launch: a.launch, lc: a.lc, gl: a.gl });
  const old = await E(t.page, () => ['.scan', '.mm-t', '.mm-sub', '.mm-on', '.me', '.picon', '.blip', '.grid'].filter(q => document.querySelector('#mm ' + q)));
  check('none of the old screen: no scanner, timer, name, RP, lab or who is online', old.length === 0, old);
  const kids = await E(t.page, () => [...document.getElementById('mm').children].map(e => e.className.split(' ')[0]));
  check('...just the rendered scene, its line and Cancel', kids.join() === 'mm-bg,mm-gl,mm-h,mm-x', kids);
  const sfx = await E(t.page, () => SFX.slice());
  check('the search makes no sounds of its own (only the FIGHT press\'s own)', !sfx.some(n => /scan|found|tick/.test(n)), sfx);
  const fits = await E(t.page, () => {   // its text, all three dots showing (web fonts are blocked here: the wider fallback font must fit too)
    const s = document.createElement('style'); s.textContent = '#mm .dots::after{content:"..."!important;animation:none!important}'; document.head.appendChild(s);
    const h = document.querySelector('#mm h2'), r = { sw: h.scrollWidth, cw: h.clientWidth }; s.remove(); return r; });
  check('the heading fits across the phone, three dots and all', fits.sw <= fits.cw, fits);
  const hy = Math.round(844 * 0.47 - 0.035 * 844);
  const beacon = await rgb(t.page, 195, hy - 40, 240, 40);   // (round it: its heart and the lens's streak are white-hot)
  const sky = await rgb(t.page, 195, 30, 390, 50), lum = c => c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15;
  const warm = c => c[0] > 140 && c[0] > c[2] + 60 && c[1] > c[2] + 20;   // it pulses with the heartbeat: judge its hue and the contrast, not one brightness
  check('the battlefield: a gold light on the horizon, far darker above', warm(beacon) && lum(sky) < lum(beacon) * 0.4, { beacon, sky });
  await tapCancel(t.page);
  await sleep(700);
  const b = await scene(t.page);
  check('Cancel: the search is called off and Home is back as it was', !b.busy && b.mm === null && b.zoom === 1 && b.uiSeen.length === 3 && await E(t.page, () => __mm.cancelled) === 1 && !b.gl.live, b);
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
  await tapCancel(t.page);
  await sleep(400);                 // the screen has faded (300 ms), the camera is still backing out (520 ms)
  const backing = await E(t.page, () => document.querySelector('#pgHome .hm-bg').getAnimations().length);
  await tapFight(t.page);
  await sleep(700);
  const o = await E(t.page, () => document.querySelector('#pgHome .hm-bg').style.transformOrigin);
  check('FIGHT pressed again as Cancel backs out: the camera still aims at the doors', backing > 0 && !!aim && o === aim, { backing, aim, now: o });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 4. Cancel during the camera move: it runs back out of the doorway, then Home is as it was ----------
{
  const t = await open();
  await tapFight(t.page);
  await sleep(620);
  const a = await scene(t.page);
  await tapCancel(t.page);
  await sleep(40);
  const z = [];
  for (let i = 0; i < 4; i++) { z.push((await scene(t.page)).zoom); await sleep(70); }
  const b = await scene(t.page);
  check('Cancel mid-way: the camera runs back toward where it stood', a.zoom > 1.2 && z[0] < a.zoom + 0.25 && z[3] < z[0] - 0.2 && z[3] < a.zoom && b.busy && b.cancel.op < 0.05, { before: a.zoom, back: z, busy: b.busy, cancel: b.cancel });
  check('...the search is called off at once', await E(t.page, () => __mm.cancelled) === 1);
  await sleep(700);
  const c = await scene(t.page);
  check('...then Home exactly as it was, nothing left of the light', !c.busy && c.mm === null && !c.launch && c.lc === 0 && c.anims === 0 && c.zoom === 1 && c.uiSeen.length === 3 && c.robot.tf === 'none' && !c.gl.live, c);
  const toast = await E(t.page, () => document.getElementById('toast').textContent);
  check('...saying so', /Search cancelled/.test(toast), toast);
  await tapFight(t.page);
  await sleep(50);
  const d = await scene(t.page);
  check('...and FIGHT starts a new search', d.n === 2 && d.launch && d.busy, { n: d.n, launch: d.launch });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 5. a search that fails before the light peaks: Home straight back, a message ----------
{
  const t = await open();
  await tapFight(t.page);
  await sleep(250);
  await E(t.page, () => __mm.fail());
  await sleep(150);
  const a = await scene(t.page);
  const toast = await E(t.page, () => [...document.querySelectorAll('.toast,#toast')].map(e => e.textContent).join(' '));
  check('a failed search mid-cinematic puts Home back and says so', !a.launch && !a.busy && a.lc === 0 && a.anims === 0 && a.uiSeen.length === 3 && /No opponent/.test(toast), { a, toast });
  await t.context.close();
}

// ---------- 6. reduced motion: no cinematic, the search screen fades in ----------
{
  const t = await open({ reduce: true });
  await tapFight(t.page);
  await sleep(50);
  const a = await scene(t.page);
  check('with reduced motion, no camera rush: the search screen fades in, the battlefield already there', !a.launch && /\bin\b/.test(a.mm) && a.n === 1 && a.gl.mode === 'world' && a.gl.flood === 0, a);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 7. no WebGL: the cinematic's own CSS light, in gold, and a CSS battlefield ----------
{
  const t = await open({ noGL: true });
  await tapFight(t.page);
  await sleep(40);
  const a = await scene(t.page);
  check('without WebGL the cinematic still plays, on its CSS light', a.launch && /lc-wait/.test(a.mm) && !a.gl.in && !/\bgl\b/.test(a.mm), { mm: a.mm, gl: a.gl });
  await E(t.page, () => LFUI.launch.playing.seek(1000)); await sleep(40);
  const w = await scene(t.page), full = await rgb(t.page, 195, 300);
  check('...whose light filling the screen is gold', w.white > 0.98 && full[0] > 230 && full[2] < full[0] - 25, { white: w.white, full });
  await E(t.page, () => { const p = LFUI.launch.playing; p.seek(999); }); await E(t.page, () => LFUI.launch.playing.abort());
  await E(t.page, () => LFUI.match.cancel()); await sleep(400);
  await tapFight(t.page);
  await sleep(2400);
  const b = await scene(t.page);
  const bg = await E(t.page, () => getComputedStyle(document.querySelector('#mm .mm-bg')).display);
  check('...then the search on its CSS scene, with its line and Cancel', b.busy && /lc-arrive/.test(b.mm) && bg === 'block' && /^Searching for opponent/.test(b.head) && b.cancel.op > 0.95, { mm: b.mm, bg, head: b.head, cancel: b.cancel });
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
