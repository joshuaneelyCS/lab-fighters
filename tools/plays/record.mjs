// Records the Lab's "In action" clips: two or three real plays of every card, played through the game itself and saved as video.
// Each play is the real game: a practice arena, real touch events drawing the card's gesture and flicking it, the other side's moves
// cast through the game's own hooks, and the game's clock stepped a frame at a time (LF.manual + LF.step), so every clip is smooth
// and the same every time. A first pass plays it without the camera: it checks the play happened as its caption says (from the
// game's log) and plans a camera that follows the action, using the full width of the screen and gliding up and down it. A second
// pass plays it again and captures each frame through that camera. ffmpeg makes the frames an H.264 video.
// Writes media/plays/<card>-<play>.mp4 and js/plays.js (the list the panel reads: file, caption, length).
// Usage: node tools/plays/record.mjs [card|card-play ...] [--dry] [--frames DIR]
//   --dry      only the first pass: is every play still what its caption says (prints each play's log)
//   --frames   keep the captured frames in DIR (to look at them)
// Needs ffmpeg, and playwright-core + chrome-headless-shell as the tests do (PLAYWRIGHT_CORE, CHROME_SHELL). Headless: no windows.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { PLAYS, pageHelpers } from './plays.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const args = process.argv.slice(2), flag = f => args.includes('--' + f), opt = f => { const i = args.indexOf('--' + f); return i >= 0 ? args[i + 1] : null; };
const pick = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--frames');
const DRY = flag('dry'), KEEP = opt('frames');
const OUT = path.join(root, 'media/plays'), LIST = path.join(root, 'js/plays.js');
const FPS = 30;                          // frames a second, captured and played
const BOX = [332, 260];                  // the panel's "In action" box (points): the clip's shape
const VW = BOX[0] * 2, VH = BOX[1] * 2;  // the video, at twice that for sharp phone screens
const SPEED = 520;                       // a drawing finger, arena units a second
const sleep = ms => new Promise(r => setTimeout(r, ms));

// each card's gesture in a unit box (index.html's GEST, as the guide draws them), and the curve and bank flicks the lessons teach
const GEST = {
  spear: [[[-0.42, 0.26], [-0.21, 0], [0, -0.26], [0.21, 0], [0.42, 0.26]]],
  ball: [Array.from({ length: 19 }, (_, i) => [Math.sin(6.2832 * i / 17) * 0.4, -Math.cos(6.2832 * i / 17) * 0.4])],
  wall: [[[-0.6, 0], [0.6, 0]]],
  crawler: [[[-0.4, -0.4], [0.4, 0.4]], [[0.4, -0.4], [-0.4, 0.4]]],
  bear: [[[-0.5, -0.35], [-0.25, 0.35], [0, -0.1], [0.25, 0.35], [0.5, -0.35]]],
  laser: [[[-0.3, -0.45], [-0.3, 0.38], [0.4, 0.38]]],
  mirror: [[[-0.45, 0.35], [-0.36, -0.35], [0, 0.18], [0.36, -0.35], [0.45, 0.35]]],
  battery: [[[0.24, -0.5], [-0.13, 0.03], [0.13, -0.03], [-0.24, 0.5]]],
  hand: [Array.from({ length: 13 }, (_, i) => [-Math.cos(Math.PI * i / 12) * 0.42, -0.4 + Math.sin(Math.PI * i / 12) * 0.75])]
};
const SIZE = { spear: 120, ball: 110, wall: 110, crawler: 90, bear: 120, laser: 110, mirror: 120, battery: 110, hand: 120 };   // arena units

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

// ---------- the page ----------
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
await page.waitForFunction(() => window.LF && window.LF.G);
await sleep(300);
await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);   // Practice is on the Social tab
await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click());
await page.waitForFunction(() => LF.scr === 'arena');
await sleep(300);
await page.evaluate(() => {
  LF.manual(true); LF.bot(false);
  const st = document.createElement('style');   // nothing over the floor but the play: no title card, no toasts
  st.textContent = '#banner,#toast{display:none!important} #rec-finger{position:fixed;z-index:99;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;background:radial-gradient(#ffffffd9 0 38%,#ffffff8c 40% 62%,#ffffff00 64%);box-shadow:0 0 0 1.5px #1e293b38,0 2px 8px #0f172a33;opacity:0}' +
    ' #rec-fast{position:fixed;z-index:99;left:40px;top:40px;padding:3px 9px 3px 8px;border-radius:99px;pointer-events:none;background:#0f172acc;color:#fff;font:800 15px/1.15 Barlow,system-ui,sans-serif;letter-spacing:.02em}' +
    ' #rec-fast::before{content:"\\25B6\\25B6 ";font-size:10px;vertical-align:1px;letter-spacing:-2px;margin-right:3px}';
  document.head.appendChild(st);
  const f = document.createElement('div'); f.id = 'rec-finger'; document.body.appendChild(f);
  const b = document.createElement('div'); b.id = 'rec-fast'; b.textContent = '2×'; document.body.appendChild(b);   // drawn once, laid over the faster stretches
});
const BADGE = path.join(os.tmpdir(), 'lf-play-2x.png');
await page.evaluate(() => { document.body.style.visibility = 'hidden'; document.getElementById('rec-fast').style.visibility = 'visible'; });   // alone, so its corners stay clear
await page.locator('#rec-fast').screenshot({ path: BADGE, omitBackground: true });
await page.evaluate(() => { document.body.style.visibility = ''; document.getElementById('rec-fast').remove(); });
await page.evaluate(pageHelpers);
const cdp = await context.newCDPSession(page);
const cv = await page.evaluate(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
// The camera works in screen pixels, since the game's own camera is tilted (the far end smaller): its window is the canvas's full width
// and the panel box's shape, gliding between their health bar (above their end line; the name over it stays out) and your end, above your
// card slots. HOLD: where it waits before anything has moved.
const WP = cv.w * BOX[1] / BOX[0];
const VIEW = await page.evaluate(() => ({ lo: document.getElementById('hpwBot').getBoundingClientRect().top - 6,
  hi: Math.min(document.getElementById('slotsYou').getBoundingClientRect().top, LF.toScreen(200, LF.H).y), hold: LF.toScreen(200, LF.H * 0.62).y }));

// ---------- playing one ----------
const along = (pts, step) => {                 // points spaced step apart along a polyline
  const out = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay);
    let s = step - carry;
    while (s <= d) { out.push([ax + (bx - ax) * s / d, ay + (by - ay) * s / d]); s += step; }
    carry = d - (s - step);
  }
  const z = pts[pts.length - 1], l = out[out.length - 1];
  if (Math.hypot(z[0] - l[0], z[1] - l[1]) > 0.5) out.push(z);
  return out;
};
const shape = (k, x, y, s = SIZE[k]) => GEST[k].map(st => st.map(([u, v]) => [x + u * s, y + v * s]));

// A play's script, as frames: each frame some touch events, then one step of the game (1/30 s, as two 1/60 s ticks).
function framesOf(script) {
  const F = [], add = (o = {}) => F.push(o);
  const stroke = (pts, speed = SPEED) => {     // one finger along arena points: down, a move every half frame, up
    const per = speed / FPS / 2, P = along(pts, per);
    add({ touch: [['touchStart', P[0]]] });
    for (let i = 1; i < P.length; i += 2) add({ touch: [['touchMove', P[i]]].concat(P[i + 1] ? [['touchMove', P[i + 1]]] : []) });
    add({ touch: [['touchEnd', P[P.length - 1]]] });
  };
  for (const s of script) {
    const [op, ...a] = s;
    if (op === 'draw') { const [k, x, y, sz] = a; shape(k, x, y, sz).forEach((st, i) => { if (i) for (let j = 0; j < 3; j++) add(); stroke(st); }); }
    else if (op === 'stroke') stroke(a[0], a[1]);
    else if (op === 'flick') stroke(a[0], a[1] || 900);          // a flick is quicker than drawing
    else if (op === 'wait') for (let i = 0, n = Math.round(a[0] * FPS); i < n; i++) add();
    else if (op === 'foe') add({ foe: a[0], arg: a[1] });        // the other side's move, through the game's hooks
    else if (op === 'until') add({ until: a[0], max: a[1], speed: a[2] || 1 });   // wait until something has happened (or max seconds), at speed
    else if (op === 'fast') add({ until: () => false, max: a[0], speed: a[1] || 2 });   // a stretch played faster (a "2×" badge shows)
    else throw new Error('unknown step ' + op);
  }
  return F;
}

// arena units to the page's CSS pixels through the game's own camera (LF.toScreen: tilted, the far end smaller), so a touch lands on the
// arena point the play means, as the game's toL reads it back (a flick from a waiting star starts on it, not beside it)
const toScreen = ([x, y]) => page.evaluate(([x, y]) => LF.toScreen(x, y), [x, y]);
async function touch(type, p) {
  const s = await toScreen(p);
  await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: s.x, y: s.y, id: 1, radiusX: 6, radiusY: 6, force: 1 }] });
  return s;
}

// one pass of a play: returns what the camera should follow, frame by frame, and the play's log
async function run(play, { shoot = null } = {}) {
  await page.evaluate(([seed, setup]) => {
    let r = seed * 2654435761 >>> 0;   // Math.random seeded too (puddles, sparks): both passes, and every recording, come out the same
    Math.random = () => { r = r + 0x6D2B79F5 >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.b.slots = LF.G.b.slots.map(() => null);
    if (setup) (0, eval)('(' + setup + ')')(LF.G, LF);
    LF.G.log.length = 0; window.__t0 = LF.G.t;
    LF.step(0); document.getElementById('rec-finger').style.opacity = 0;
  }, [play.seed ?? 3, play.setup ? play.setup.toString() : null]);
  const focus = [], speeds = [], cam = shoot && shoot.cam;
  let finger = null, fade = 0, n = 0;
  for (const step of play.script) {
    let s = step;
    if (s[0] === 'throw') {                      // a flick from your waiting star, bomb, crawler, cannon or bear, wherever it is now
      const at = await page.evaluate(() => {     // (the point a touch is measured from, as the game's nearAim does)
        const G = LF.G, c = [...G.shots.filter(d => d.staged && d.own === 'p').map(d => ({ x: d.x, y: d.y - 8, t: d.born ?? 0 })),
          ...G.lasers.filter(o => o.own === 'p' && o.st === 'idle').map(o => ({ x: o.x, y: o.y, t: o.born })),
          ...G.crawlers.filter(o => o.own === 'p' && o.st === 'idle').map(o => ({ x: o.x, y: o.y - 8, t: o.born })),
          ...G.bears.filter(o => o.own === 'p' && o.st === 'idle').map(o => ({ x: o.x, y: o.y - 10, t: o.born }))];
        return c.sort((a, b) => b.t - a.t)[0] || null;
      });
      if (!at) throw new Error(`${play.card}-${play.id}: nothing waiting to throw`);
      s = ['flick', s[1].map(([dx, dy]) => [at.x + dx, at.y + dy]), s[2]];
    }
    for (const f of framesOf([s])) {
      if (f.until) {                             // keep stepping until it's true
        const max = Math.round(f.max * FPS / f.speed);
        for (let j = 0; j < max; j++) {
          const done = await page.evaluate(c => (0, eval)('(' + c + ')')(LF.G, LF), f.until.toString());
          if (done) break;
          await frame(null, f.speed);
        }
        continue;
      }
      await frame(f);
    }
  }
  async function frame(f, speed = 1) {
    if (f && f.foe) await page.evaluate(([c, a]) => (0, eval)('(' + c + ')')(LF.G, LF, a), [f.foe.toString(), f.arg]);
    if (f && f.touch) for (const [type, p] of f.touch) { const s = await touch(type, p); finger = type === 'touchEnd' ? null : { s, p }; if (type === 'touchEnd') fade = 5; }
    const fy = await page.evaluate(([c, fing, op, sp]) => {
      LF.step(sp / 30, 60);
      const el = document.getElementById('rec-finger');
      if (fing) { el.style.transform = `translate(${fing.x}px,${fing.y}px)`; el.style.opacity = 1; } else el.style.opacity = op;
      const y = c ? (0, eval)('(' + c + ')')(LF.G, LF) : null;
      return y == null ? null : LF.toScreen(200, y).y;   // the play's focus is an arena row: where it is on screen
    }, [play.focus ? play.focus.toString() : null, finger && finger.s, finger ? 1 : Math.max(0, fade / 5), speed]);
    speeds.push(speed);
    if (!finger && fade > 0) fade--;
    focus.push(finger ? finger.s.y : fy);
    if (cam) {
      const top = cam[Math.min(n, cam.length - 1)];
      await page.screenshot({ path: path.join(shoot.dir, String(n).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92, clip: { x: cv.x, y: top, width: cv.w, height: WP } });
    }
    n++;
  }
  const log = await page.evaluate(() => LF.G.log.map(e => Object.assign({}, e, { t: +(e.t - window.__t0).toFixed(2) })));
  const ok = await page.evaluate(c => !!(0, eval)('(' + c + ')')(LF.G, LF), play.expect.toString());
  return { focus, speeds, log, ok, n };
}

// the camera: follows the focus (screen rows) with no lag (smoothed forward and back), its window kept inside VIEW; returns each frame's top
function camera(focus, ease = 0.09, hold = VIEW.hold) {   // ease: how much of the way the camera moves each frame
  const f = focus.slice();
  let last = f.find(v => v != null) ?? hold;
  for (let i = 0; i < f.length; i++) { if (f[i] == null) f[i] = last; else last = f[i]; }
  const a = ease, s = f.slice();
  for (let i = 1; i < s.length; i++) s[i] = s[i - 1] + (s[i] - s[i - 1]) * a;
  for (let i = s.length - 2; i >= 0; i--) s[i] = s[i + 1] + (s[i] - s[i + 1]) * a;
  return s.map(c => Math.min(VIEW.hi - WP, Math.max(VIEW.lo, c - WP / 2)));
}

// ---------- every play ----------
const want = p => !pick.length || pick.includes(p.card) || pick.includes(p.card + '-' + p.id);
const todo = PLAYS.filter(want);
if (!todo.length) { console.log('No plays match ' + pick.join(' ')); process.exit(1); }
if (!DRY) fs.mkdirSync(OUT, { recursive: true });
const done = [];
let bad = 0;
for (const play of todo) {
  const name = `${play.card}-${play.id}`;
  const a = await run(play);
  console.log(`${a.ok ? 'ok  ' : 'BAD '} ${name}  ${(a.n / FPS).toFixed(1)} s  "${play.title}"`);
  if (DRY || !a.ok) {
    if (!a.ok || DRY) console.log('     ' + a.log.filter(e => !['botcast', 'botmiss'].includes(e.type)).map(e => `${e.t} ${e.type}${e.own ? ':' + e.own : ''}${e.target ? '>' + e.target : ''}${e.dmg != null ? ' ' + e.dmg : ''}${e.on ? ' on ' + e.on : ''}${e.msg ? ' ' + e.msg : ''}${e.type === 'stage' ? ` @${e.x},${e.y}` : ''}`).join(' | '));
    if (!a.ok) bad++;
    continue;
  }
  const dir = KEEP ? path.join(KEEP, name) : fs.mkdtempSync(path.join(os.tmpdir(), 'lf-play-'));
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cam = camera(a.focus, play.ease);
  const b = await run(play, { shoot: { dir, cam } });
  if (!b.ok) { console.log(`BAD  ${name}: the second pass came out different`); bad++; continue; }
  if (b.n !== a.n) console.log(`     (the second pass took ${b.n} frames, the first ${a.n})`);
  const file = path.join(OUT, name + '.mp4');
  const runs = [];                               // the frames played faster, as [first, last]
  b.speeds.forEach((v, i) => { if (v > 1) { const r = runs[runs.length - 1]; if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]); } });
  const vf = `[0]scale=${VW}:${VH}:flags=lanczos,setsar=1[v];[1]scale=iw*${(VW / (cv.w * 2)).toFixed(4)}:-1[b];` +
    `[v][b]overlay=x=W-w-14:y=14:enable='${runs.length ? runs.map(([p, q]) => `between(n,${p},${q})`).join('+') : '0'}',format=yuv420p`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-i', BADGE,
    '-filter_complex', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-profile:v', 'high', '-movflags', '+faststart', '-an', file]);
  if (!KEEP) fs.rmSync(dir, { recursive: true, force: true });
  done.push({ play, name, s: b.n / FPS, kb: Math.round(fs.statSync(file).size / 1024) });
  console.log(`     ${name}.mp4  ${done[done.length - 1].kb} KB`);
}
if (errors.length) { console.log('Page errors:\n  ' + errors.join('\n  ')); bad++; }
await browser.close();

// ---------- the list the panel reads ----------
if (!DRY && done.length) {
  const have = new Set(fs.readdirSync(OUT).filter(f => f.endsWith('.mp4')).map(f => f.slice(0, -4)));
  const list = {};
  for (const p of PLAYS) {
    const name = `${p.card}-${p.id}`, file = path.join(OUT, name + '.mp4');
    if (!have.has(name)) continue;
    const v = crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
    const d = done.find(x => x.name === name), s = d ? d.s : (prev()[p.card] || []).find(x => x.src.includes(name + '.mp4'))?.s;
    (list[p.card] ||= []).push({ src: `media/plays/${name}.mp4?v=${v}`, title: p.title, s: s ? +s.toFixed(1) : undefined });
  }
  fs.writeFileSync(LIST, `// The Lab's "In action" clips: real plays of each card, recorded from the game by tools/plays/record.mjs (which writes this file).\n` +
    `// Each: the video, its caption, its length in seconds.\nwindow.LF_PLAYS = ${JSON.stringify(list, null, 1).replace(/\n\s*/g, ' ')};\n`);
  console.log(`Wrote ${path.relative(root, LIST)}: ${Object.values(list).flat().length} clips, ${Math.round(fs.readdirSync(OUT).reduce((t, f) => t + fs.statSync(path.join(OUT, f)).size, 0) / 1024)} KB in media/plays`);
}
function prev() {                              // the list as it was (for clips not recorded this time)
  try { const w = {}; new Function('window', fs.readFileSync(LIST, 'utf8'))(w); return w.LF_PLAYS || {}; } catch (e) { return {}; }
}
process.exit(bad ? 1 : 0);
