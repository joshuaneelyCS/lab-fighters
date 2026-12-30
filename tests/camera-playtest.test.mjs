// Headless checks for the camera playtest (developer only): the overhead camera and the 15° tilt, the chamber, the three drills.
//   1. the camera's math: a touch maps back to the very board point that was drawn there, in both views
//   2. regular matches stay overhead, and the playtest only opens for developers
//   3. its bars fit portrait phones, and the board keeps its size whatever the camera or drill
//   4. switching camera mid-shot leaves the match exactly as it was; the ricochet runs the same path every time, in either view
//   5. real touches land where they're drawn: strokes under the finger, walls on the marked tiles (the edge one too), stars blocked
//   6. what's drawn is where the board says: the ball and the crawlers are on screen at their projected places; the chamber shows only when tilted
//   7. the crawlers walk their lanes on a loop
//   8. the 3D arena: only the playtest fetches it; its camera is the game's own; each drill's models are in it, casting real shadows; without it the drawn chamber stands in
// Chrome headless shell, no windows.
// Usage: node tests/camera-playtest.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- 1. the camera's math, no browser ----------
if (want(1)) {
  globalThis.window = globalThis;
  require(path.join(path.dirname(FILE), 'js', 'camera.js'));   // it sets window.LFCamera (with the project's "type": "module" Node loads it as a module, so module.exports is never set)
  const L = globalThis.LFCamera;
  for (const [cw, ch] of [[366, 724], [342, 640], [406, 780], [520, 694]]) {
    const H = 400 * ch / cw, t = L.tilt(400, H, cw, ch, { far: [-6, 68] }), o = L.top(400, H, cw, ch);
    let err = 0, errTop = 0;
    for (let i = 0; i < 400; i++) {
      const x = (i * 37.3) % 400, y = (i * 91.7) % H;
      const p = t.project(x, y), q = t.unproject(p.x, p.y); err = Math.max(err, Math.hypot(q.x - x, q.y - y));
      const a = o.project(x, y), b = o.unproject(a.x, a.y); errTop = Math.max(errTop, Math.hypot(b.x - x, b.y - y));
    }
    const nl = t.project(0, H), nr = t.project(400, H), fl = t.project(0, 0), fr = t.project(400, 0);
    check(`${cw}×${ch}: a screen point maps back to its board point, both cameras`, err < 1e-6 && errTop < 1e-9, { err, errTop });
    check(`${cw}×${ch}: overhead is the game's own view (board fills the canvas)`, Math.abs(o.project(400, H).x - cw) < 1e-9 && Math.abs(o.project(400, H).y - ch) < 1e-9);
    const ratio = (fr.x - fl.x) / (nr.x - nl.x);
    check(`${cw}×${ch}: tilted, the far end is narrower and the whole board is on screen`, ratio > 0.8 && ratio < 0.95 && nl.x >= 0 && nr.x <= cw && fl.y > 0 && nl.y <= ch, { ratio: +ratio.toFixed(3), near: [nl.x, nr.x, nl.y].map(v => +v.toFixed(1)), farY: +fl.y.toFixed(1) });
    const k = [t.scaleAt(H), t.scaleAt(H / 2), t.scaleAt(0)].map(v => v / (cw / 400));
    check(`${cw}×${ch}: tilted, the board stays at a comparable scale (near, middle, far vs overhead)`, k[0] <= 1 && k[0] > 0.93 && k[2] > 0.8, k.map(v => +v.toFixed(3)));
    check(`${cw}×${ch}: no sideways turn: the board's centre line stays upright on screen`, Math.abs(t.project(200, 0).x - cw / 2) < 1e-9 && Math.abs(t.project(200, H).x - cw / 2) < 1e-9);
    check(`${cw}×${ch}: pitched ${L.DEG}° toward your end`, Math.abs(t.deg - 15) < 1e-9 && t.eye.y > H / 2 && t.eye.z > 0 && Math.abs(Math.atan2(t.eye.y - H / 2, t.eye.z) * 180 / Math.PI - 15) < 1e-9);
  }
}

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 2 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
async function open({ viewport = { width: 390, height: 844 }, query = '', route = null } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  if (route) await context.route(route, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  const ob = OWNED();
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(300);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
// into the playtest, once its 3D arena is up (o.no3d: its scripts refused, so the 2D arena stands in)
const playtest = async (o = {}) => {
  const t = await open(Object.assign({ query: '?dev=1&playtest' }, o, { route: o.no3d ? /js\/arena(3d|-models)\.js/ : null }));
  await t.page.waitForFunction(() => LFUI.playtest.on);
  await t.page.waitForFunction(() => { const a = LF.arena3d(); return a.on || a.err; }, null, { timeout: 30000 }).catch(() => {});
  await sleep(150); return t;
};
async function tap(t, sel) {
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error('no ' + sel);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
// a finger along board points, through whichever camera is on (end: false leaves it down)
async function stroke(t, pts, { ms = 260, end = true } = {}) {
  const sc = await E(t.page, ps => ps.map(p => LF.toScreen(p.x, p.y)), pts);
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(sc[0].x, sc[0].y) });
  for (let i = 1; i < sc.length; i++) { await sleep(ms / sc.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(sc[i].x, sc[i].y) }); }
  if (end) await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  return sc;
}
const line = (x0, y0, x1, y1, n = 14) => Array.from({ length: n + 1 }, (_, i) => ({ x: x0 + (x1 - x0) * i / n, y: y0 + (y1 - y0) * i / n }));
// the canvas's pixels round a screen point (CSS px): mean colour and the darkest / greenest pixel there
const probe = (t, x, y, r = 3) => E(t.page, ([x, y, r]) => {   // what's on screen there: the 3D scene with the 2D canvas over it (LF.pixels)
  const c = document.getElementById('cv'), b = c.getBoundingClientRect(), k = c.width / b.width;
  const d = LF.pixels(Math.round((x - b.left - r) * k), Math.round((y - b.top - r) * k), Math.max(1, Math.round(2 * r * k)), Math.max(1, Math.round(2 * r * k)));
  let n = 0, R = 0, G = 0, B = 0, dark = 255, green = -255;
  for (let i = 0; i < d.length; i += 4) { n++; R += d[i]; G += d[i + 1]; B += d[i + 2]; dark = Math.min(dark, (d[i] + d[i + 1] + d[i + 2]) / 3); green = Math.max(green, d[i + 1] - Math.max(d[i], d[i + 2])); }
  return { r: Math.round(R / n), g: Math.round(G / n), b: Math.round(B / n), dark: Math.round(dark), green };
}, [x, y, r]);
const snap = t => E(t.page, () => { const G = LF.G, r = v => Math.round(v * 1e6) / 1e6;
  return JSON.stringify({ t: G.t, shots: G.shots.map(d => [d.id, d.el, r(d.x), r(d.y), r(d.vx || 0), r(d.vy || 0), d.bnc, d.staged, d.last]), walls: [G.p, G.b].map(f => f.walls.map(w => [w.id, r(w.x1), r(w.x2), r(w.y), w.hp, r(w.age)])),
    crawlers: G.crawlers.map(c => [c.id, r(c.x), r(c.y), c.st, r(c.t), r(c.walk || 0)]), slots: [G.p.slots, G.b.slots], log: G.log.length, rs: LF.G.nid }); });

// ---------- 2. regular matches are at the 15° tilt; the playtest (with its overhead camera) is for developers ----------
if (want(2)) {
  let t = await open();
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await t.page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 }).catch(() => {}); await sleep(300);
  let s = await E(t.page, () => ({ scr: LF.scr, cam: LF.camMode, pt: document.body.classList.contains('pt'), bar: getComputedStyle(document.getElementById('ptTop')).display, foe: getComputedStyle(document.getElementById('foeN')).display, dev: !!(LFUI.dev && LFUI.dev.on) }));
  check('a practice match: the 15° camera, the usual top plate, no playtest bars', s.scr === 'arena' && s.cam === 'tilt' && !s.pt && s.bar === 'none' && s.foe !== 'none' && !s.dev, s);
  await t.context.close();
  t = await open({ query: '?playtest' });
  s = await E(t.page, () => ({ on: LFUI.playtest.on, scr: LF.scr, cam: LF.camMode }));
  check('?playtest without developer tools: nothing opens', !s.on && s.scr !== 'arena' && s.cam === 'tilt', s);
  await t.context.close();
  t = await playtest();
  s = await E(t.page, () => ({ on: LFUI.playtest.on, scr: LF.scr, cam: LF.camMode, pt: document.body.classList.contains('pt'), bot: LF.G.bot && document.getElementById('foeN').textContent }));
  check('?dev=1&playtest opens it, starting overhead', s.on && s.scr === 'arena' && s.cam === 'top' && s.pt, s);
  await tap(t, '#ptCam [data-cam="tilt"]'); await sleep(80);
  check('the 15° Tilt button switches to the tilted camera', await E(t.page, () => LF.camMode === 'tilt' && document.body.classList.contains('pt-tilt')));
  const n0 = await E(t.page, () => LF.G.log.length);
  await sleep(1500);
  check('no bot plays in the playtest', await E(t.page, n0 => !LF.G.log.slice(n0).some(e => e.own === 'b' || /^bot/.test(e.type)), n0));
  await tap(t, '#ptTop [data-a="exit"]'); await sleep(400);
  s = await E(t.page, () => ({ scr: LF.scr, cam: LF.camMode, pt: document.body.classList.contains('pt'), on: LFUI.playtest.on }));
  check('Leave goes home, back to the game\'s own camera (the 15° tilt)', s.scr === 'home' && s.cam === 'tilt' && !s.pt && !s.on, s);
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await t.page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 }).catch(() => {}); await sleep(300);
  s = await E(t.page, () => ({ scr: LF.scr, cam: LF.camMode, deg: Math.round(LF.cam.deg) }));
  const botPlayed = await E(t.page, () => { LF.manual(true); const n0 = LF.G.log.length; for (let i = 0; i < 20 * 30; i++) LF.step(1 / 30, 30); return LF.G.log.slice(n0).some(e => e.own === 'b' || e.type === 'botcast'); });   // the bot's first try can take a while; it always tries
  check('...and the next match is at the 15° tilt, with its bot', s.scr === 'arena' && s.cam === 'tilt' && s.deg === 15 && botPlayed, s);
  check('no page errors (in and out)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. portrait phones: the bars fit, and the board keeps its size ----------
if (want(3)) {
  for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }, { width: 430, height: 932 }, { width: 375, height: 667 }]) {
    const t = await playtest({ viewport: vp });
    const sizes = [];
    for (const d of ['ric', 'wall', 'crawl']) for (const c of ['top', 'tilt']) {
      await E(t.page, ([d, c]) => { LFUI.playtest.pick(d); LF.pt && document.querySelector(`#ptCam [data-cam="${c}"]`).click(); }, [d, c]);
      await sleep(60);
      if (d === 'wall') await E(t.page, () => { const m = LFUI.playtest.D.marks; m[0].res = { x: 1, y: 1, dx: -12.3, dy: 7.7, off: 14.5, on: true, star: 'blocked' }; m[1].res = { x: 1, y: 1, dx: 3.1, dy: -24.4, off: 24.6, on: true, star: 'through' }; LFUI.playtest.act(); });   // the longest messages
      sizes.push(await E(t.page, () => { const a = document.getElementById('arena'); return [a.offsetWidth, a.offsetHeight, +LF.H.toFixed(2)]; }));
    }
    const fit = await E(t.page, () => {
      const out = [];
      for (const e of document.querySelectorAll('#ptTop button, #ptBot button, #ptMsg')) {
        const r = e.getBoundingClientRect();
        if (r.left < -0.5 || r.right > innerWidth + 0.5 || r.top < -0.5 || r.bottom > innerHeight + 0.5) out.push('outside: ' + (e.textContent || e.getAttribute('aria-label')));
        if (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 1) out.push('clipped: ' + e.textContent);
        if (e.tagName === 'BUTTON' && (r.height < 36 || r.width < 36)) out.push('small: ' + (e.textContent || e.getAttribute('aria-label')));
      }
      const a = document.getElementById('arena').getBoundingClientRect(), b = document.getElementById('ptBot').getBoundingClientRect(), tp = document.getElementById('ptTop').getBoundingClientRect();
      if (a.top < tp.bottom - 0.5 || a.bottom > b.top + 0.5) out.push('bars overlap the arena');
      return out;
    });
    check(`${vp.width}×${vp.height}: every control on screen, none clipped or too small to tap, none over the arena`, fit.length === 0, fit);
    check(`${vp.width}×${vp.height}: the board is the same size in every drill and both cameras`, sizes.every(s => JSON.stringify(s) === JSON.stringify(sizes[0])), sizes);
    if (vp.width === 390) { await E(t.page, () => { LFUI.playtest.pick('ric'); }); await shot(t, 'bars-390'); }
    const long = await E(t.page, () => {   // every message, the longest each drill can write, read whole in its two lines
      const P = LFUI.playtest, el = document.getElementById('ptMsg'), said = [], grab = () => said.push(el.textContent);
      LF.manual(true);
      P.pick('ric'); grab(); P.act(); LF.step(8, 60); grab();
      P.pick('wall'); grab();
      const m = P.D.marks; m[0].res = { x: 1, y: 1, dx: -123.4, dy: 123.4, off: 174.5, on: false }; m[1].res = { x: 1, y: 1, dx: 123.4, dy: -123.4, off: 174.5, on: false }; P.act(); grab();
      P.pick('crawl'); grab();
      LF.manual(false);
      const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight);
      return said.map(s => { const c = document.createElement('div'); c.style.cssText = `position:absolute;visibility:hidden;width:${el.clientWidth}px;font:${cs.font};white-space:pre-line`; c.textContent = s; document.body.appendChild(c); const n = Math.round(c.scrollHeight / lh); c.remove(); return n > 2 ? s : null; }).filter(Boolean);
    });
    check(`${vp.width}×${vp.height}: every drill's message fits its two lines (none cut off)`, long.length === 0, long);
    check(`${vp.width}×${vp.height}: no page errors`, t.errors.length === 0, t.errors.join(' | '));
    await t.context.close();
  }
}

// ---------- 4. switching camera mid-shot changes nothing in the match; the ricochet repeats ----------
if (want(4)) {
  const t = await playtest();
  await E(t.page, () => LF.manual(true));
  const run = async switches => {   // fire the drill's bomb and run it out, switching camera at the given times
    await E(t.page, () => { LF.pt && document.querySelector('#ptCam [data-cam="top"]').click(); LFUI.playtest.pick('ric'); LFUI.playtest.act(); });
    let tt = 0, same = true; const at = [];
    for (const sw of switches) {
      await E(t.page, s => LF.step(s, 60), sw - tt); tt = sw;
      const a = await snap(t);
      await E(t.page, () => document.querySelector(`#ptCam [data-cam="${LF.camMode === 'tilt' ? 'top' : 'tilt'}"]`).click());
      const b = await snap(t); same = same && a === b; at.push(await E(t.page, () => LF.camMode));
      if (a !== b) console.log('  differs:', a, '\n          ', b);
    }
    await E(t.page, () => { for (let i = 0; i < 900 && !LFUI.playtest.D.done; i++) LF.step(1 / 60, 60); });   // the same 60 steps a second as the switches use
    const r = await E(t.page, () => { const D = LFUI.playtest.D, b = D.ball; return { ev: LF.G.log.filter(e => e.id === b.id && ['rebound', 'boom'].includes(e.type)).map(e => `${e.type === 'boom' ? 'boom' : 'bounce'}:${e.on}@${e.x.toFixed(2)},${e.y.toFixed(2)}`), done: D.done, msg: document.getElementById('ptMsg').textContent }; });
    return Object.assign(r, { same, at });
  };
  const plain = await run([]);
  check('the ricochet: off the right side, off their wall, and its third hit (the left side) sets it off', plain.done && plain.ev.length === 3 && /^bounce:edge@39[01]/.test(plain.ev[0]) && /^bounce:wall/.test(plain.ev[1]) && /^boom:edge@9\./.test(plain.ev[2]), plain);
  const sw = await run([0.6, 1.3, 1.9, 2.6, 3.4]);
  check('switching camera mid-flight (five times) leaves every shot, wall, timer and the clock exactly as they were', sw.same && sw.at.join() === 'tilt,top,tilt,top,tilt', sw.at);
  check('...and the bomb takes the very same path, to the hundredth of a unit', JSON.stringify(sw.ev) === JSON.stringify(plain.ev), { plain: plain.ev, switched: sw.ev });
  await E(t.page, () => document.querySelector('#ptCam [data-cam="tilt"]').click());
  const again = await run([]);
  check('Fire runs it again from the same start, the same way', JSON.stringify(again.ev) === JSON.stringify(plain.ev), again.ev);
  await E(t.page, () => { LFUI.playtest.pick('ric'); LFUI.playtest.act(); LF.step(1.2, 60); });
  const mid = await snap(t);
  await E(t.page, () => { const b = document.querySelector('#ptTop [data-a="reset"]'); b.click(); });
  const reset = await E(t.page, () => ({ shots: LF.G.shots.length, walls: LF.G.b.walls.length, t: LF.G.t, done: LFUI.playtest.D.done, trail: LFUI.playtest.D.trail.length }));
  check('Reset Drill: the bomb gone, their wall back, the clock at zero', JSON.parse(mid).shots.length === 1 && reset.shots === 0 && reset.walls === 1 && reset.t === 0 && !reset.done && reset.trail === 0, reset);
  // a crawler mid-stride, too
  await E(t.page, () => { LFUI.playtest.pick('crawl'); LF.step(2.3, 60); });
  const c0 = await snap(t);
  await E(t.page, () => document.querySelector(`#ptCam [data-cam="${LF.camMode === 'tilt' ? 'top' : 'tilt'}"]`).click());
  check('switching camera mid-stride leaves the crawlers exactly where they were', c0 === await snap(t));
  check('no page errors (switching)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. real touches land where they're drawn ----------
if (want(5)) {
  for (const cam of ['tilt', 'top']) {
    const t = await playtest();
    await E(t.page, c => { document.querySelector(`#ptCam [data-cam="${c}"]`).click(); LFUI.playtest.pick('wall'); LF.manual(true); }, cam);
    const M = await E(t.page, () => LFUI.playtest.D.marks.map(m => ({ n: m.n, cx: m.cx, cy: m.cy, edge: m.edge })));
    // while the finger is down, the stroke is drawn under it
    const A = M[0], pts = line(A.cx - 45, A.cy, A.cx + 45, A.cy);
    const sc = await stroke(t, pts, { end: false });
    const under = await E(t.page, () => { const d = LF.drawing; return d && d.pts[d.pts.length - 1]; });
    await E(t.page, () => LF.step(1 / 60));
    const ink = await probe(t, sc[sc.length - 3].x, sc[sc.length - 3].y, 1.5);
    await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    check(`${cam}: while drawing, the stroke is at the board point under the finger`, under && Math.hypot(under.x - pts[pts.length - 1].x, under.y - pts[pts.length - 1].y) < 1.2, { under, want: pts[pts.length - 1] });
    check(`${cam}: ...and its orange ink is on screen right there`, ink.r > 200 && ink.r - ink.b > 90, ink);
    // a wall on tile A, then on the edge tile B: measured against each tile's centre; then a star comes down each
    const B = M[1];
    await sleep(60);
    await stroke(t, line(B.cx - 25, B.cy, B.cx + 25, B.cy));   // from the board's very edge
    await sleep(60);
    const placed = await E(t.page, () => ({ res: LFUI.playtest.D.marks.map(m => m.res && { off: m.res.off, on: m.res.on }), walls: LF.G.p.walls.map(w => ({ x1: w.x1, x2: w.x2, y: w.y })), msg: document.getElementById('ptMsg').textContent }));
    check(`${cam}: the wall swiped across tile A lands on its centre (within a unit)`, placed.res[0] && placed.res[0].off < 1 && placed.res[0].on, placed);
    check(`${cam}: the one swiped across edge tile B lands on its centre too`, placed.res[1] && placed.res[1].off < 1 && placed.res[1].on, placed.res);
    check(`${cam}: both walls stand across their tiles' centres`, placed.walls.length === 2 && M.every(m => placed.walls.some(w => w.x1 <= m.cx && w.x2 >= m.cx && Math.abs(w.y - m.cy) < 1)), placed.walls);
    await E(t.page, () => { for (let i = 0; i < 400 && LFUI.playtest.D.marks.some(m => !m.res || !/blocked|through/.test(m.res.star || '')); i++) LF.step(1 / 30, 30); });
    const res = await E(t.page, () => ({ stars: LFUI.playtest.D.marks.map(m => m.res && m.res.star), msg: document.getElementById('ptMsg').textContent, hp: LF.G.p.hp }));
    check(`${cam}: the Salt Ninja Star down each tile is blocked by its wall`, res.stars.join() === 'blocked,blocked' && /A: 0(\.\d)? off/.test(res.msg) && /blocked ✓[^]*blocked ✓/.test(res.msg), res);
    // a swipe beside the tile, and one at the very bottom corner of the board: measured from where they really are
    await E(t.page, () => LF.pt && document.querySelector('#ptTop [data-a="reset"]').click());
    await sleep(40);
    await stroke(t, line(A.cx - 20, A.cy + 40, A.cx + 60, A.cy + 40));
    await sleep(40);
    const off = await E(t.page, () => LFUI.playtest.D.marks[0].res);
    check(`${cam}: a swipe 20 right and 40 down of A's centre reads exactly that, off the tile`, off && Math.abs(off.dx - 20) < 1 && Math.abs(off.dy - 40) < 1 && !off.on, off);
    const corner = await E(t.page, () => { const H = LF.H, p = LF.toScreen(3, H - 3), r = document.getElementById('cv').getBoundingClientRect(); return { inside: p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom }; });
    check(`${cam}: the board's near corners are on screen, so they can be touched`, corner.inside, corner);
    if (cam === 'tilt') await shot(t, 'wall-tilt');
    check(`${cam}: no page errors (touch)`, t.errors.length === 0, t.errors.join(' | '));
    await t.context.close();
  }
}

// ---------- 6. what's drawn is where the board says it is ----------
if (want(6)) {
  const t = await playtest();
  // (with the hazard stripes on: marks at known spots on the floor, which is plain without them)
  await t.page.waitForFunction(() => LF.arenaKit().built && !LF.arenaKit().busy, null, { timeout: 60000 });
  await E(t.page, () => LF.arenaSet(Object.assign(LFArenaKit.preset('lab'), { markings: 'lab-hazard' })).then(() => true));
  await E(t.page, () => { LF.manual(true); LFUI.playtest.pick('ric'); LFUI.playtest.act(); LF.step(1.4, 60); });
  for (const cam of ['top', 'tilt']) {
    await E(t.page, c => { document.querySelector(`#ptCam [data-cam="${c}"]`).click(); LF.step(0, 60); }, cam);
    const b = await E(t.page, () => { const d = LFUI.playtest.D.ball; return LF.toScreen(d.x, d.y); });
    const ball = await probe(t, b.x, b.y, 2.5);
    check(`${cam}: the bomb is drawn at its board position`, ball.dark < 110, ball);
    const top = await E(t.page, () => { const r = document.getElementById('cv').getBoundingClientRect(); return { x: r.left + r.width * 0.3, y: r.top + 6 }; });   // (beside their robot's platform, in the middle)
    const far = await probe(t, top.x, top.y, 2);
    const wall = await E(t.page, () => { const w = LF.G.b.walls[0]; return { at: LF.toScreen((w.x1 + w.x2) / 2, w.y), k: LF.camMode === 'tilt' ? LF.cam.scaleAt(w.y) : LF.S }; });
    const rock = await probe(t, wall.at.x, wall.at.y - 6 * wall.k, 2);
    check(`${cam}: their Silica Wall is drawn standing on its board position`, rock.r > rock.b + 12 && rock.dark < 235, rock);   // warm stone, not the cool grey floor (it is pale pink sandstone: not much darker than the floor)
    if (cam === 'top') check('overhead: the top of the screen is the far end of the board (its hazard tape)', far.dark < 90, far);
    else {
      const fw = await E(t.page, () => { const r = document.getElementById('cv').getBoundingClientRect(), p = LF.cam.project(120, 0, 16); return { x: r.left + p.x, y: r.top + p.y }; });
      const face = await probe(t, fw.x, fw.y, 1);
      check('tilted: above the far end, the arena\'s far wall shows (its striped kerb, not the floor\'s light tiles)', face.dark < 160 && !(face.r > 240 && face.g > 240), { face, top: far });
    }
  }
  // the tilt lays the painted floor where the camera puts the board: the hazard tape (12 deep: LFArenaKit's lab-hazard) is drawn along each end, and not past it
  const tape = await E(t.page, () => {
    const c = document.getElementById('cv'), k = c.width / c.getBoundingClientRect().width, H = LF.H, cam = LF.cam;
    const min = (x, y) => { const p = cam.project(x, y), d = LF.pixels(Math.round(p.x * k) - 24, Math.round(p.y * k) - 2, 48, 4); let m = 255; for (let i = 0; i < d.length; i += 4) m = Math.min(m, (d[i] + d[i + 1] + d[i + 2]) / 3); return Math.round(m); };
    return { far: min(68, 6), farOff: min(68, 36), near: min(332, H - 6), nearOff: min(332, H - 36) };
  });
  check('tilted: the painted floor lies where the camera puts the board: its hazard tape along each end, and plain floor beside it', tape.far < tape.farOff - 40 && tape.near < tape.nearOff - 40, tape);
  await E(t.page, () => { LFUI.playtest.pick('crawl'); LF.step(1.5, 60); });
  for (const cam of ['tilt', 'top']) {
    await E(t.page, c => { document.querySelector(`#ptCam [data-cam="${c}"]`).click(); LF.step(0, 60); }, cam);
    const cs = await E(t.page, () => LF.G.crawlers.map(c => { const k = LF.camMode === 'tilt' ? LF.cam.scaleAt(c.y) : LF.S; return { own: c.own, at: LF.toScreen(c.x, c.y), k }; }));
    for (const c of cs) {
      const best = [];
      for (const dy of [-4, -8, -12, -16]) best.push((await probe(t, c.at.x, c.at.y + dy * c.k, 2.5)).green);
      check(`${cam}: ${c.own === 'p' ? 'your' : 'their'} crawler is drawn at its board position`, Math.max(...best) > 25, best);
    }
    await shot(t, 'crawl-' + cam);
  }
  check('no page errors (drawing)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. the crawlers walk their lanes on a loop ----------
if (want(7)) {
  const t = await playtest();
  await E(t.page, () => { LF.manual(true); LFUI.playtest.pick('crawl'); });
  const r = await E(t.page, () => {
    const seen = { p: new Set(), b: new Set() }, xs = { p: new Set(), b: new Set() };
    for (let i = 0; i < 40 * 30; i++) {
      LF.step(1 / 30, 30);
      for (const c of LF.G.crawlers) { seen[c.own].add(c.id); xs[c.own].add(Math.round(c.x)); }
    }
    return { p: seen.p.size, b: seen.b.size, xp: [...xs.p], xb: [...xs.b], hp: [LF.G.p.hp, LF.G.b.hp], phase: LF.G.phase };
  });
  check('yours and theirs each walk the length of the board and start again (at least twice in 40 s)', r.p >= 2 && r.b >= 2, r);
  check('...each in its own lane, straight down it', r.xp.length === 1 && r.xb.length === 1 && r.xp[0] === 110 && r.xb[0] === 290, r);
  check('...and nobody loses: health stays full, the match stays on', r.hp[0] === 250 && r.hp[1] === 250 && r.phase === 'play', r);
  const g = await E(t.page, () => { LFUI.playtest.pick('ric'); LFUI.playtest.act(); const g0 = LF.G.gate, b = LF.G.shots[LF.G.shots.length - 1]; let top = b.y;
    for (let i = 0; i < 150; i++) { LF.step(1 / 30, 30); if (LF.G.shots.includes(b)) top = Math.min(top, b.y); } return { g0, top: Math.round(top), mid: Math.round(LF.H / 2), wall: LF.G.b.walls.map(w => Math.round(w.y)) }; });
  check('no striped wall in the drills: a bomb fired at once flies on past the middle (to their wall) within 5 s', g.g0 === 0 && g.top < g.mid - 30, g);
  check('no page errors (crawlers)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 8. the 3D arena: a real scene through the game's own camera; the models where the board says, casting real shadows ----------
if (want(8)) {
  {                               // a regular game is seen through the 15° camera; a headless run like this one keeps the 2D stand-in unless it asks (?a3)
    const t = await open();
    await E(t.page, () => LF.step(0.5));
    const r = await E(t.page, () => ({ a3: LF.arena3d(), script: !!document.querySelector('script[src^="js/arena3d.js"]'), cv3: !!document.getElementById('cv3'), cam: LF.cam.mode, deg: LF.cam.deg }));
    check('regular matches are seen at the 15° tilt; a headless run doesn\'t fetch the 3D arena unless it asks (tests/arena-3d.test.mjs does)', !r.a3.want && !r.script && !r.cv3 && r.cam === 'tilt' && Math.round(r.deg) === 15, r);
    await t.context.close();
  }
  const t = await playtest();
  const a = await E(t.page, () => LF.arena3d());
  check('the playtest opens on the 3D arena: the engine and all four models (bomb, star, rock, crawler)', a.on && a.drawn && ['bomb', 'star', 'ridge', 'crawler'].every(m => a.info.models.includes(m)), a);
  for (const c of ['top', 'tilt']) {   // only the camera changes: straight down, or 15° off it
    await tap(t, `#ptCam [data-cam="${c}"]`); await sleep(60);
    const m = await E(t.page, () => {
      LF.step(0); const cam = LF.cam, k = document.getElementById('cv').width / cam.cw; let e = 0;
      for (const [x, y, z] of [[0, 0, 0], [400, 0, 0], [200, 375, 0], [37, 700, 40], [350, 90, 25], [200, LF.H, 0], [10, 10, 60]]) { const a = LFArena3D.project(x, y, z), b = cam.project(x, y, z); e = Math.max(e, Math.abs(a.x - b.x * k), Math.abs(a.y - b.y * k)); }
      return { e, mode: cam.mode, deg: cam.deg, drawn: LF.arena3d().drawn };
    });
    check(`${c}: the scene is seen through the game's own camera (${c === 'top' ? 'straight down' : '15° off it'}): board points, on the floor or up off it, land within half a pixel of where it puts them`,
      m.drawn && m.e < 0.5 && Math.abs(m.deg - (c === 'top' ? 0 : 15)) < 1e-9, m);
  }
  const things = (d, act, secs) => E(t.page, ([d, act, secs]) => { LF.manual(true); LFUI.playtest.pick(d); if (act) LFUI.playtest.act(); LF.step(secs, 60); LF.step(0); return LF.arena3d().info.things.filter(m => m !== 'dais' && m !== 'bot').sort(); }, [d, act, secs]);   // (less the robots on their platforms, always there)
  const ric = await things('ric', true, 0.5), wall = await things('wall', true, 0.4), crawl = await things('crawl', false, 1);
  check('each drill\'s things are its models: the ricochet\'s rock and bomb, the wall drill\'s stars, the crawlers (just out of their eggs)', ric.join() === 'bomb,ridge' && wall.filter(m => m === 'star').length === 2 && crawl.filter(m => m !== 'egg').join() === 'crawler,crawler', { ric, wall, crawl });
  // real shadows: the window's light casts them straight away from where it comes from (the light the 3D arena is given: LF.arenaKit().lamp); with shadows off that floor is as bright as anywhere
  const sh = await E(t.page, () => {
    document.querySelector('#ptCam [data-cam="top"]').click();
    LFUI.playtest.pick('ric'); LFUI.playtest.act(); LF.step(0.45, 60);
    const d = LF.G.shots.find(q => q.el === 'ball'), c = document.getElementById('cv'), k = c.width / c.getBoundingClientRect().width;
    const lum = (x, y) => { const p = LF.cam.project(x, y), q = LF.pixels(Math.round(p.x * k) - 1, Math.round(p.y * k) - 1, 3, 3); let s = 0; for (let i = 0; i < q.length; i += 4) s += q[i] + q[i + 1] + q[i + 2]; return s / (q.length / 4) / 3; };
    const [lx, ly] = LF.arenaKit().lamp, n = Math.hypot(d.x - lx, d.y - ly), ux = (d.x - lx) / n, uy = (d.y - ly) / n;   // away from the light
    const at = () => ({ lit: lum(d.x + ux * 10, d.y + uy * 10), away: lum(d.x - ux * 15.6, d.y - uy * 15.6) });
    const on = at(); LFArena3D.shadows = false; const off = at(); LFArena3D.shadows = true;
    return { on, off, away: [+ux.toFixed(2), +uy.toFixed(2)] };
  });
  check('the bomb casts a real shadow on the floor, straight away from the window\'s light (darker there than with shadows off)', sh.on.lit < sh.off.lit - 15, sh);
  check('...and none toward the light', Math.abs(sh.on.away - sh.off.away) < 3, sh);
  await shot(t, 'arena3d');
  // out of the playtest: the game's own camera, the 15° tilt, still through the 3D arena
  const out = await E(t.page, () => { document.querySelector('#ptTop [data-a="exit"]').click(); return new Promise(r => setTimeout(() => r({ drawn: LF.arena3d().drawn, a3: document.body.classList.contains('a3'), cam: LF.cam.mode, deg: Math.round(LF.cam.deg) }), 100)); });
  check('leaving the playtest goes back to the game\'s own camera, the 15° tilt, still drawn by the 3D arena', out.drawn && out.a3 && out.cam === 'tilt' && out.deg === 15, out);
  check('no page errors (3D arena)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
  {                               // without the 3D arena (its scripts refused): the drawn chamber stands in, in either view
    const t = await playtest({ no3d: true });
    const r = await E(t.page, () => { document.querySelector('#ptCam [data-cam="tilt"]').click(); LFUI.playtest.pick('crawl'); LF.step(0.6); return { a3: LF.arena3d(), cam: LF.cam.mode }; });
    const fw = await E(t.page, () => { const r = document.getElementById('cv').getBoundingClientRect(), p = LF.cam.project(120, 0, 16); return { x: r.left + p.x, y: r.top + p.y }; });
    const face = await probe(t, fw.x, fw.y, 1);
    check('without the 3D arena the drawn chamber stands in: the tilt still draws its far wall round the board (cool grey, not the floor\'s white), nothing breaks', !r.a3.on && !!r.a3.err && !r.a3.drawn && r.cam === 'tilt' && face.dark < 225 && face.b > face.r && t.errors.length === 0, { r, face, errors: t.errors });
    await t.context.close();
  }
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
