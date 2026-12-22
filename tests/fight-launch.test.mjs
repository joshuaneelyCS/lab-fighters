// Headless checks for FIGHT (js/ui/launch.js, js/ui/match.js, js/ui/tube.js): the glass tube drops over the robot on Home and onto
// its platform, seals it in, floats it up and shoots it down through the platform's open hatch, and the search goes on right there, its words in the glass, with a
// CANCEL right where FIGHT was, from the press on, that runs it all backwards. Chrome's headless shell (on the GPU, no windows), real touch taps.
// The matchmaking service is a stand-in the test controls, so nothing goes online.
// Usage: node tests/fight-launch.test.mjs [screenshotDir]   (stills go there, held at moments through it)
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
  if (opts.noGL) await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return this.id === 'fightTube' && /webgl/.test(k) ? null : g.call(this, k, ...a); }; addEventListener('DOMContentLoaded', () => { const t = LFGL.take; LFGL.take = (k, ...a) => k === 'tube' ? null : t(k, ...a); }); });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.launch);
  await page.evaluate(() => {
    LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
    window.SFX = []; const H = LFUI.H, s0 = H.sfx; H.sfx = (n, v) => { SFX.push(n); return s0(n, v); };   // every sound asked for
    const p0 = H.play; H.play = (k, o) => { SFX.push(k); return p0(k, o); };
    const mm = window.__mm = { n: 0, cancelled: 0, res: null, rej: null };
    mm.answer = opp => mm.res && mm.res(opp || LFMatchmaking.makeOpponent(LFProgress.findRequest()));
    mm.fail = () => mm.rej && mm.rej(new Error('server down'));
    LFMatchmaking.use({ kind: 'test', find() {
      mm.n++; let settled = false;
      const promise = new Promise((res, rej) => { mm.res = v => { if (!settled) { settled = true; res(v); } }; mm.rej = e => { if (!settled) { settled = true; rej(e); } }; });
      return { promise, cancel() { if (settled) return false; mm.cancelled++; mm.rej(Object.assign(new Error('cancelled'), { cancelled: true })); return true; } };
    } });
  });
  await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
  if (!opts.cold && !opts.noGL) await page.evaluate(() => LFUI.tube.prepare());   // (as an idle moment on Home does: js/ui/launch.js init)
  await sleep(300);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function tapFight(page) {
  const r = await E(page, () => { const b = document.querySelector('.hbattle').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
  await page.touchscreen.tap(r.x, r.y);
}
const tapCancel = async page => page.touchscreen.tap(...await E(page, () => { const r = document.querySelector('#mm [data-act="cancel"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
const scene = page => E(page, () => {
  const box = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); let op = 1; for (let q = e; q && q.nodeType === 1; q = q.parentElement) op *= +getComputedStyle(q).opacity; return { l: r.left, t: r.top, r: r.right, b: r.bottom, op }; };
  const seen = b => !!b && b.op > 0.01 && b.r > 0 && b.l < innerWidth && b.b > 0 && b.t < innerHeight;
  const ui = { nav: box('#nav'), fight: box('#hub .hbattle'), res: box('#resbar') }, x = document.querySelector('#mm .mm-x'), P = LFUI.launch.playing, T = LFUI.tube.state(), head = document.querySelector('#mm h2');
  return { ui: Object.entries(ui).filter(([, b]) => seen(b)).map(([k]) => k), playing: !!P, t: P ? +P.t.toFixed(2) : null, tube: T, onPage: !!document.querySelector('#pgHome > #fightTube'), robot: HOMEBOT.state().running,
    mm: document.getElementById('mm') ? document.getElementById('mm').className : null, head: head && head.textContent, headOp: head && +getComputedStyle(head).opacity,
    cancel: x ? { op: +getComputedStyle(x).opacity, off: x.disabled, h: Math.round(x.getBoundingClientRect().height), w: Math.round(x.getBoundingClientRect().width), x: x.getBoundingClientRect().left + x.offsetWidth / 2, y: x.getBoundingClientRect().top + x.offsetHeight / 2 } : null,
    anims: ['#nav', '#hub', '#resbar', '#hub .hbattle'].reduce((n, s) => n + document.querySelector(s).getAnimations().length, 0), busy: LFUI.match.busy, n: __mm.n, vs: !!document.getElementById('vs') };
});
const home = s => !s.busy && s.mm === null && !s.playing && !s.onPage && s.anims === 0 && s.ui.length === 3 && s.robot && !s.tube.buffers;
// what is on screen in a box (css px, its middle): the average colour, and how much its brightness varies
async function look(page, x, y, w, h) {
  const png = await page.screenshot({ clip: { x: x - w / 2, y: y - h / 2, width: w, height: h } });
  return page.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, n = d.length / 4; let r = 0, v = 0, b = 0, hi = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; v += d[i + 1]; b += d[i + 2]; if (Math.min(d[i], d[i + 1], d[i + 2]) > 190) hi++; } return { rgb: [r / n, v / n, b / n].map(Math.round), white: +(hi / n).toFixed(3) }; }, png.toString('base64'));
}
const seek = async (page, t) => { await E(page, t => LFUI.launch.playing.seek(t), t); await sleep(50); };

// ---------- 1. the press, held at moments through it ----------
{
  const t = await open();
  const before = await look(t.page, 195, 420, 120, 190), F = (await scene(t.page)).ui.length === 3 && await E(t.page, () => { const b = document.querySelector('.hbattle').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width, h: b.height }; });
  check('the tube can play from Home and is ready ahead of the press', await E(t.page, () => LFUI.launch.can() && LFUI.tube.ready));
  await tapFight(t.page); await sleep(60);
  const s0 = await scene(t.page);
  check('pressing FIGHT starts one search at once and the tube, on the Home page itself', s0.n === 1 && s0.busy && s0.playing && s0.onPage && !s0.robot, s0);
  const again = await E(t.page, () => LFUI.match.start({ cine: true }));
  await seek(t.page, 0);
  const first = await look(t.page, 195, 420, 120, 190);
  check('pressing again asks for no second search', again === false && (await scene(t.page)).n === 1);
  check('its first picture is Home as it was (robot and all)', first.rgb.every((v, i) => Math.abs(v - before.rgb[i]) < 10), { before, first });
  const T = await E(t.page, () => LFUI.launch.T), A = await E(t.page, () => { const at = LFUI.launch.at, P = LFAnim.sample('idle', 0), o = []; for (let t = 0; t <= 4; t += 0.02) { const s = at(t, P, 0.49, false); o.push({ t: +t.toFixed(2), z: s.z, bot: s.bot && s.bot.z, word: s.wordA, open: s.open, shaft: s.shaft }); } return o; });
  const AT = t => A.reduce((a, b) => Math.abs(b.t - t) < Math.abs(a.t - t) ? b : a);
  check('it peeks in, waits a beat, then drops and slams down round the robot', AT(0).z > 120 && AT(T.drop).z < 90 && AT(T.drop).z > 70 && AT(T.slam - 0.06).z > 15 && AT(T.slam).z < 6 && AT(1).z === 0, [0, T.drop, T.slam - 0.06, T.slam, 1].map(x => [x, +AT(x).z.toFixed(1)]));
  check('the robot floats up off its feet, then is shot down through the floor and away', AT(T.lift).bot < 0.05 && AT(T.wind).bot > 5 && AT(T.shot).bot > AT(T.wind).bot && AT(T.gone - 0.02).bot < -50 && AT(T.gone + 0.1).bot === null, [T.lift, T.wind, T.shot, T.gone - 0.02].map(x => [x, +(AT(x).bot || 0).toFixed(1)]));
  check('the hatch is shut under its feet, and wide open before it is shot down', AT(T.lift).open === 0 && AT(T.lift + 0.14).bot > 0.05 && AT(T.wind).open === 1 && AT(T.end).open === 1, [T.lift, T.lift + 0.14, T.wind].map(x => [x, +AT(x).open.toFixed(2)]));
  check('the words rise only once it has gone', AT(T.gone).word === 0 && AT(T.end).word === 1);
  const reach = await E(t.page, () => { const at = LFUI.launch.at, P = LFAnim.sample('idle', 0), T = LFUI.launch.T; let out = 0, top = 0; for (let t = T.slam - 0.05; t < T.gone; t += 0.02) { const s = at(t, P, 0.49, false).bot; if (!s) continue; const W = LFRig.solve(s.pose); for (const k of ['L', 'R']) out = Math.max(out, Math.hypot(W.hand[k].at[0], W.hand[k].at[1])); top = Math.max(top, 50 + s.z); } return { out: +out.toFixed(1), top: +top.toFixed(1) }; });
  check('it stays inside the glass, hands and helmet', reach.out < 19.5 && reach.top < 61, reach);
  await sleep(500);
  const at = {}; for (const ms of [0.5, 2.2, 3.7]) { await seek(t.page, ms); at[ms] = await scene(t.page); at[ms].glass = await look(t.page, 195, 345, 130, 110); }
  check('Home\'s bars and buttons have slid away', at[0.5].ui.length === 0, at[0.5].ui);
  const X = at[0.5].cancel;
  check('CANCEL is there from the press on, right where FIGHT was and a little smaller', X.op > 0.95 && !X.off && X.h >= 44 && Math.abs(X.x - F.x) < 1.5 && Math.abs(X.y - F.y) < 1.5 && X.w < F.w * 0.92 && X.w > F.w * 0.8, { F, X });
  const red = await look(t.page, X.x - X.w * 0.4, X.y, 12, 12);
  check('...drawn with its red art', red.rgb[0] > 200 && red.rgb[1] < 70 && red.rgb[2] < 70, red.rgb);
  check('waiting, the glass holds bright words', at[3.7].glass.white > 0.05 && at[3.7].glass.white < 0.5, at[3.7].glass);
  if (SHOTS) for (const s of [0, 0.2, 0.36, 0.5, 0.62, 0.7, 0.9, 1.1, 1.3, 1.7, 2.2, 2.6, 2.75, 2.89, 2.99, 3.2, 3.9]) { await seek(t.page, s); await t.page.screenshot({ path: path.join(SHOTS, `fight-${s.toFixed(2)}.png`) }); }
  const h = await E(t.page, () => { const L = LFUI.launch.playing, mid = () => LFUI.tube.hoses().map(q => { const i = 33; return [q.p[i], q.p[i + 1], q.p[i + 2], Math.max(...Array.from({ length: 21 }, (_, k) => Math.hypot(q.p[k * 3 + 3] - q.p[k * 3], q.p[k * 3 + 4] - q.p[k * 3 + 1], q.p[k * 3 + 5] - q.p[k * 3 + 2]) / (q.len / 21))) ]; });
    const o = {}; for (const t of [0.6, 0.8, 1.0, 4]) { L.seek(t); o[t] = mid(); } return o; });
  const moved = (a, b) => Math.max(...h[a].map((p, i) => Math.hypot(p[0] - h[b][i][0], p[1] - h[b][i][1], p[2] - h[b][i][2])));
  check('the hoses whip when it lands (their middles swing on after it has stopped) and never stretch', moved('0.8', '1') > 4 && Object.values(h).flat().every(p => Number.isFinite(p[0]) && p[3] < 1.35), { swing: +moved('0.8', '1').toFixed(1), stretch: Math.max(...Object.values(h).flat().map(p => p[3])).toFixed(2) });
  await E(t.page, () => LFUI.match.cancel()); await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 4000 }); await sleep(120);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 2. an opponent found at once: the robot is shot away first, then gold light, then the versus ----------
{
  const t = await open();
  await tapFight(t.page); await sleep(60);
  await E(t.page, () => __mm.answer()); await sleep(900);
  const a = await scene(t.page);
  check('found at once: no versus while the tube is still at work, and Cancel goes', !a.vs && a.playing && a.cancel.off && a.cancel.op < 0.05 && !/found/.test(a.mm), { vs: a.vs, mm: a.mm, cancel: a.cancel });
  await t.page.waitForFunction(() => document.querySelector('#mm.found'), null, { timeout: 5000 }); await sleep(330);
  const b = await scene(t.page), g = await look(t.page, 195, 440, 120, 60);
  check('once the robot is away: "Opponent found!", the light in the glass gold', b.t >= 3.4 && b.head === 'Opponent found!' && g.rgb[0] > g.rgb[2] + 25, { t: b.t, head: b.head, glass: g.rgb });
  if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, 'found.png') });
  await t.page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 4000 }).catch(() => {});
  const c = await scene(t.page);
  check('then the versus screen comes in over it, and only one search was made', c.vs && c.onPage && c.n === 1, { vs: c.vs, n: c.n, onPage: c.onPage });
  await sleep(1400);
  const d = await scene(t.page);
  check('...under which the tube goes and gives its memory back', d.mm === null && !d.onPage && !d.tube.buffers, { mm: d.mm, tube: d.tube });
  await t.page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 12000 }).catch(() => {});
  const e = await E(t.page, () => ({ scr: LF.scr, busy: LFUI.match.busy, playing: !!LFUI.launch.playing, anims: document.querySelector('#nav').getAnimations().length }));
  check('...and the match starts, nothing left over on Home', e.scr === 'arena' && !e.busy && !e.playing && e.anims === 0, e);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 3. still searching, in real time; its sounds; Cancel runs it all back ----------
{
  const t = await open();
  await tapFight(t.page); await sleep(4100);
  const a = await scene(t.page), kids = await E(t.page, () => [...document.getElementById('mm').children].map(e => e.className.split(' ')[0]));
  check('it stays right there, searching: no other screen, only Cancel over it', a.busy && a.onPage && a.t > 3 && !a.vs && a.headOp === 0 && kids.join() === 'mm-h,mm-x', { t: a.t, kids });
  check('a screen reader is told the same', a.head === 'Searching for opponent', a.head);
  const s = await E(t.page, () => SFX.filter(n => /^(t[fs]|tube|wait|found|scan|launch)/.test(n)));
  check('the tube falls, charges and shoots, and the waiting chime starts: each once, in order', s.join() === 'tfall,tshoot,wait', s);
  await tapCancel(t.page); await sleep(250);
  const b = await scene(t.page);
  check('Cancel: the search is called off at once and the clock runs back', await E(t.page, () => __mm.cancelled) === 1 && b.playing && b.t < 3.42, { t: b.t });
  await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 4000 }); await sleep(80);
  const c = await scene(t.page), toast = await E(t.page, () => document.getElementById('toast').textContent);
  check('...then Home exactly as it was, its memory given back', home(c), c);
  check('...saying so', /Search cancelled/.test(toast), toast);
  await tapFight(t.page); await sleep(120); await tapCancel(t.page); await sleep(150);
  const dbl = await scene(t.page);
  check('a double tap on FIGHT is not a Cancel', dbl.busy && dbl.n === 2 && !/back/.test(dbl.mm) && await E(t.page, () => __mm.cancelled) === 1, { n: dbl.n, mm: dbl.mm });
  await sleep(230); await tapCancel(t.page); await sleep(60);
  await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 4000 }); await sleep(80);
  const d = await scene(t.page);
  check('FIGHT works again, and Cancel as it falls puts Home back too', home(d) && d.n === 2, d);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 4. a search that fails ----------
{
  const t = await open();
  await tapFight(t.page); await sleep(400);
  await E(t.page, () => __mm.fail()); await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 4000 }); await sleep(80);
  const a = await scene(t.page), toast = await E(t.page, () => document.getElementById('toast').textContent);
  check('a failed search puts Home back and says so', home(a) && /No opponent/.test(toast), { a, toast });
  await t.context.close();
}

// ---------- 5. pressed before it is ready; the graphics taken away partway ----------
{
  const t = await open({ cold: true });
  await tapFight(t.page); await sleep(30);
  const a = await scene(t.page);
  check('pressed before the tube is ready: the search starts, Cancel is there, the tube comes when it can', a.n === 1 && a.busy && a.playing && !a.tube.ready, a);
  await t.page.waitForFunction(() => LFUI.launch.playing && LFUI.launch.playing.on, null, { timeout: 6000 });
  await sleep(1000);
  await E(t.page, () => LFUI.tube.canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()); await sleep(300);
  const b = await scene(t.page);
  check('the graphics taken away: the search goes on, said in plain words', b.busy && /plain/.test(b.mm) && b.headOp === 1 && !b.onPage && b.n === 1, b);
  await E(t.page, () => __mm.answer()); await t.page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 4000 }).catch(() => {});
  check('...and an opponent found then still goes to the versus', (await scene(t.page)).vs);
  await t.context.close();
}

// ---------- 6. less motion: no drop, the tube and its words are simply there ----------
{
  const t = await open({ reduce: true });
  await tapFight(t.page); await sleep(500);
  const a = await scene(t.page), g = await look(t.page, 195, 345, 130, 110), s = await E(t.page, () => SFX.filter(n => /^(t[fs]|tube)/.test(n)));
  check('with reduced motion nothing falls: the tube stands there with its words', a.onPage && a.t >= 2.75 && a.ui.length === 0 && g.white > 0.05 && s.length === 0, { t: a.t, ui: a.ui, g, s });
  await tapCancel(t.page); await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 3000 }); await sleep(80);
  const b = await scene(t.page); check('...and Cancel fades it away', !b.onPage && !b.busy && b.anims === 0 && b.ui.length === 3, b);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 7. no WebGL2: the plain layer ----------
{
  const t = await open({ noGL: true });
  await tapFight(t.page); await t.page.waitForSelector('#mm.plain', { timeout: 6000 }); await sleep(700);
  const a = await scene(t.page), fits = await E(t.page, () => { const h = document.querySelector('#mm h2'); return h.scrollWidth <= h.clientWidth; });
  check('without WebGL2: the search on a plain layer, its line and Cancel', a.busy && a.headOp === 1 && fits && a.cancel.op > 0.9, a);
  await tapCancel(t.page); await sleep(500);
  const b = await scene(t.page); check('...and Cancel goes back', !b.busy && b.mm === null && b.ui.length === 3, b);
  check('no page errors', !t.errors.length, t.errors.slice(0, 3));
  await t.context.close();
}

// ---- FIGHT and CANCEL are never there together, even while the tube is still being made; FIGHT AGAIN skips the drop and the shot ----
{
  const t = await open(); await sleep(400);
  const both = await E(t.page, async () => { const make = LFUI.tube.prepare, was = Object.getOwnPropertyDescriptor(LFUI.tube, 'ready'); Object.defineProperty(LFUI.tube, 'ready', { configurable: true, get: () => false }); LFUI.tube.prepare = () => new Promise(r => setTimeout(() => { Object.defineProperty(LFUI.tube, 'ready', was); LFUI.tube.prepare = make; make().then(r); }, 900));
    document.querySelector('#hub .hbattle').click(); const t0 = performance.now(), L = [];
    while (performance.now() - t0 < 800) { const x = document.querySelector('#mm .mm-x'); L.push([Math.round(performance.now() - t0), +getComputedStyle(document.getElementById('hub')).opacity, x ? +getComputedStyle(x).opacity : 0]); await new Promise(r => requestAnimationFrame(r)); } return L; });
  check('FIGHT has gone before CANCEL comes, though the tube isn\'t ready yet', both.every(([, f, x]) => f < 0.05 || x < 0.05) && both.at(-1)[1] === 0 && both.at(-1)[2] === 1, both.filter(([, f, x]) => f >= 0.05 && x >= 0.05));
  await t.page.waitForFunction(() => LFUI.launch.playing && LFUI.launch.playing.t > 0.8, null, { timeout: 9000 }); await E(t.page, () => LFUI.match.cancel()); await t.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 6000 }); await sleep(500);
  check('...and Cancel still brings FIGHT back', await E(t.page, () => getComputedStyle(document.getElementById('hub')).opacity === '1'));
  const ag = await E(t.page, async () => { LFUI.match.start({ quiet: true, cine: true, again: true }); await new Promise(r => setTimeout(r, 60)); const hub = +getComputedStyle(document.getElementById('hub')).opacity; await new Promise(r => setTimeout(r, 900)); const P = LFUI.launch.playing; return { hub, still: P && P.still, t: P && P.t, end: LFUI.launch.T.end, on: P && P.on, bot: P && LFUI.launch.at(P.t, null, 0, true).bot, busy: LFUI.match.busy }; });
  check('FIGHT AGAIN: the tube is there searching at once, nothing dropped, nobody shot', ag.hub === 0 && ag.still && ag.on && ag.t > ag.end && ag.bot === null && ag.busy, ag);
  await t.page.context().close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
