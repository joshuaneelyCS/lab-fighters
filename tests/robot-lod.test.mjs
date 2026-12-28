// Headless checks for the matches' lighter robot (js/bot-lod.js, made by tools/rig/lod.mjs): it is made from the mesh the game has
// now, every robot in a match is drawn from it, and nobody can tell: the same frozen frames drawn with the full robots and
// with the lighter ones are compared pixel by pixel. Chrome's headless shell with the GPU, no windows.
// Usage: node tests/robot-lod.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const ALL = Object.fromEntries(['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'].map(k => [k, 1]));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=metal', '--enable-gpu'] });
const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });   // the biggest, sharpest iPhone
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(own => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })), ALL);
await page.goto(URL_ + '?frame=0&av&a3');
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home' && LF.arena3d().on && LFArena3D.has('bot'), null, { timeout: 90000 });
const E = (f, a) => page.evaluate(f, a);

const made = await E(async () => { const L = await LFAvatar.lite(), m = await LFAvatar.mesh(); return L && { pts: L.pts.length, shadow: L.shadow, tris: L.tris, idx: L.idx.length, ok: L.idx.every(i => i < L.pts.length) && L.pts.every(i => i < m.verts), full: m.tris }; });
check('the lighter robot was made from the robot the game has now (if not: node tools/rig/lod.mjs)', !!made, made || '');
check('it has about half the triangles, and its shadow an eighth', !!made && made.ok && made.idx === (made.shadow + made.tris) * 3 && made.tris < made.full * 0.6 && made.shadow < made.full * 0.13);

// a ranked match, its last frame kept: what the arena was given, drawn again and again with the clock stopped
await E(() => { const A = LFArena3D, d = A.draw; window.HOLD = false; A.draw = f => { if (window.HOLD) return true; window.F = f; return d.call(A, f); }; window.again = () => d.call(A, window.F); });
await E(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
await page.waitForFunction(() => LF.scr === 'arena' && LF.arena3d().drawn, null, { timeout: 30000 });
await page.waitForTimeout(5500);
const r = await E(async () => {
  const { scene, R } = LFArena3D.room.dbg, gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, now = performance.now.bind(performance), frames = [];
  const bots = () => { const a = []; scene.traverse(o => { if (o.isMesh && o.geometry.attributes.aB) a.push(o); }); return a; };
  let T = 0, tris = 0;
  const shot = lite => { LFArena3D.lite = lite; performance.now = () => T; R.info.autoReset = false; R.info.reset(); again(); tris = R.info.render.triangles; R.info.autoReset = true; const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); delete performance.now; return b; };
  const diff = (a, b) => { let seen = 0, big = 0; for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (d > 16) seen++; if (d > 64) big++; } return [seen, big]; };
  for (let k = 0; k < 3; k++) {
    window.HOLD = true; T = now(); shot(false); const full = shot(false), ft = tris, same = diff(full, shot(false)), lite = shot(true), lt = tris, sizes = [...new Set(bots().map(o => o.geometry.attributes.position.count))];
    frames.push({ same, off: diff(full, lite), ft, lt, sizes }); window.HOLD = false; await new Promise(r => setTimeout(r, 900));
  }
  // one brought up close gets the full mesh
  window.HOLD = true; const t = F.things.find(t => t.m === 'bot'), s = t.s; t.s = 3; again(); const near = Math.max(...bots().map(o => o.geometry.attributes.position.count)); t.s = s; again(); const back = Math.max(...bots().map(o => o.geometry.attributes.position.count)); window.HOLD = false;
  return { n: bots().length, px: w * h, frames, near, back };
});
check('a ranked match has nine robots, every one the lighter one', r.n === 9 && r.frames.every(f => f.sizes.length === 1 && f.sizes[0] === made.pts), [r.n, r.frames.map(f => f.sizes)]);
check('a frame is under two fifths of the triangles', r.frames.every(f => f.lt < f.ft * 0.4), r.frames.map(f => [f.ft, f.lt]));
check('the same frame twice is the same picture (the comparison is sound)', r.frames.every(f => f.same[0] === 0), r.frames.map(f => f.same));
check('nobody can tell: under one pixel in a thousand looks any different', r.frames.every(f => f.off[0] < r.px / 1000 && f.off[1] < r.px / 20000), r.frames.map(f => f.off));
check('a robot three times the size is drawn from the full mesh, and back', r.near > made.pts && r.back === made.pts, [r.near, r.back]);
check('no errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
