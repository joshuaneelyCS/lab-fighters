// Films the highlights the Lab Assistant's hologram plays on Home ("TOP PLAYS", js/ui/assistant.js): real plays of the game, shot like
// an action film: cameras that sweep, orbit and push in on the action, speed ramps into slow motion at the hit, the hit again from
// another side, motion blur, and a shake and a flash where something lands (the owner, 2026-12-21: "more animated, more action").
// Each play (plays.mjs) is the real game: the arena, the two robots, the constructs and their light, cast through the game's own hooks,
// its clock moved 1/240 s at a time. The room and its floor are left out, so only what moves is there, on black: what a hologram shows.
//   1. a first pass plays it without a camera and notes when each thing happened (the game's log) and where everything went (tracks)
//   2. the cameras are worked out here, from those: smooth, and knowing where the action goes next, as a camera operator would
//   3. a second pass plays it again, the very same, and draws each frame through its camera: a few moments of the game laid over
//      one another (motion blur), always a whole number of the game's steps apart, so slow motion runs as evenly as full speed
//   4. look.py makes them a hologram and ffmpeg a video
// Writes media/highlights/<id>.mp4 and <id>.webp (its still, for a phone that won't play video by itself), and js/highlights.js (the list
// the hologram reads: file, number of seconds, what is shown, when the replay starts).
// Usage: node tools/highlights/film.mjs [id ...] [--dry] [--raw] [--probe] [--keep DIR] [--size 432]
//   --dry   only the first pass: prints what happened and when      --raw   as the camera saw it, without the hologram's look
//   --probe the first pass, and where the tracked things were every 0.1 s
// Needs ffmpeg, a Python with numpy and pillow (LF_PYTHON, or the clip factory's), and playwright-core + chrome-headless-shell as the
// tests do (PLAYWRIGHT_CORE, CHROME_SHELL). Headless, on the graphics chip: no windows.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { PLAYS } from './plays.mjs';
import { add, wobble, drift } from './camera.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const SHELL = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const PY = process.env.LF_PYTHON || path.join(os.homedir(), '.lab-fighters/content-venv/bin/python');
const args = process.argv.slice(2), flag = f => args.includes('--' + f), opt = (f, d) => { const i = args.indexOf('--' + f); return i >= 0 ? args[i + 1] : d; };
const pick = args.filter((a, i) => !a.startsWith('--') && !['--keep', '--size'].includes(args[i - 1]));
const KEEP = opt('keep', null), SIZE = +opt('size', 432), SS = 2;      // SS: drawn at twice the size, and brought down by look.py
const FPS = 30, TICK = 240, PER = TICK / FPS;                         // frames a second in the video; steps a second in the game; steps a frame
const SHUTTER = 0.5, BLUR = 4;                                        // the shutter is open for half of each frame, seen at up to 4 moments
const OUT = path.join(root, 'media/highlights'), LIST = path.join(root, 'js/highlights.js');

// ---------- the browser: headless, on the graphics chip ----------
const exe = path.join(os.tmpdir(), 'lf-highlights-shell.sh');
fs.writeFileSync(exe, `#!/bin/bash\nargs=()\nfor a in "$@"; do case "$a" in --use-angle=*|--enable-unsafe-swiftshader) ;; *) args+=("$a");; esac; done\nexec "${SHELL}" "\${args[@]}" --use-angle=metal --enable-gpu --ignore-gpu-blocklist\n`, { mode: 0o755 });
const browser = await chromium.launch({ executablePath: exe, headless: true });
const context = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(u => !/^(file:|data:|blob:)/.test(u.href), r => r.abort());   // nothing goes out
const errors = []; let page = null;
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs'], all = v => Object.fromEntries(KS.map(k => [k, v]));
async function open() {               // a fresh game for every play: one that ends in a knockout leaves the arena for the results
  if (page) await page.close();
  page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript('window.__filmSeconds = 400;');
  await page.addInitScript({ path: path.join(root, 'tools/content/vclock.js') });
  await page.addInitScript(ob => {
    window.WebSocket = class { constructor() { this.readyState = 3; } send() {} close() {} addEventListener() {} removeEventListener() {} };
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 31, l: 9 }, muted: true, name: 'LabRat', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000, rp: 1400, xp: 9000, claimed: { lab1: 1 } } }));
  }, { v: 7, step: 'done', got: true, won: 40, opened: 12, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(6), own: all(6), bp: all(6) });
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?film&a3&av');   // a3, av: the 3D arena and the robots, which the game leaves off for test browsers
  await page.waitForFunction(() => window.LF && LF.G && window.LFMatchmaking && window.LFProgress, null, { timeout: 60000 });
  await page.waitForTimeout(1200);

  // into an arena, and the film's own cameras in place of the game's
  await page.evaluate(() => {
    if (window.LFLooks && LFLooks.all) LFLooks.all(LFProgress.pro);
    const o = LFMatchmaking.makeOpponent({ rp: 900, own: ['spear'], matches: 30 }); window.__opp = o; startRanked(o);
  });
  await page.waitForFunction(() => LF.scr === 'arena' && LF.arena3d().drawn, null, { timeout: 60000 });
  await page.waitForTimeout(3000);
  await page.evaluate(SZ => {
    const cut = () => { LFArena3D.still = false; LFArena3D.room.show(false); };
    const F = window.__hl = { cam: null, want: null, pic: null, black: document.createElement('canvas'), acc: new Map() };
    const V = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], norm: a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
    // cam: {at: [x, y, up], to: [x, y, up], fov (degrees, top to bottom), roll}; board units: x across, y from their end (0) to yours
    const aim = c => eye => {
      const P = [c.at[0], c.at[2], c.at[1]], T = [c.to[0], c.to[2], c.to[1]], z = V.norm(V.sub(P, T)), r = (c.roll || 0) * Math.PI / 180, up = [Math.sin(r), Math.cos(r), 0], x = V.norm(V.cross(up, z)), y = V.cross(z, x);
      eye.matrixWorld.set(x[0], y[0], z[0], P[0], x[1], y[1], z[1], P[1], x[2], y[2], z[2], P[2], 0, 0, 0, 1); eye.matrixWorldInverse.copy(eye.matrixWorld).invert();
      const n = 4, t = n * Math.tan(c.fov * Math.PI / 360); eye.projectionMatrix.makePerspective(-t, t, t, -t, n, 4000); eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    };
    const draw0 = LFArena3D.draw;
    LFArena3D.draw = f => { F.last = f; if (!F.cam) return draw0(f); cut();
      const ok = draw0(Object.assign({}, f, { px: [SZ, SZ], aim: aim(F.cam), cam: null, still: false, things: f.things.filter(t => !/^(djdesk|speaker|phones)$/.test(String(t.m)) && !(t.m === 'bot' && Math.abs(t.x - 200) > 50) && !F.skip.test(String(t.m))) }));   // (not the DJ, his booth and speakers: only the fight)
      if (F.want) { try { F.pic = shot(LFArena3D.room.dbg.R.domElement, F.cam); } catch (e) { F.err = String(e.stack); } F.want = false; } return ok; };
    F.skip = /^$/;
    // the picture: on the left what the camera sees on black, over a floor of light lines; on the right its outline (white where anything solid is)
    const pic = F.black, g = pic.getContext('2d'); pic.width = SZ * 2; pic.height = SZ;
    function shot(gl, c) {
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, SZ * 2, SZ); g.save(); g.beginPath(); g.rect(0, 0, SZ, SZ); g.clip();
      const P = [c.at[0], c.at[2], c.at[1]], T = [c.to[0], c.to[2], c.to[1]], z = V.norm(V.sub(P, T)), r = (c.roll || 0) * Math.PI / 180, x = V.norm(V.cross([Math.sin(r), Math.cos(r), 0], z)), y = V.cross(z, x), k = SZ / 2 / Math.tan(c.fov * Math.PI / 360);
      const see = (bx, by) => { const d = V.sub([bx, -1, by], P), q = -(d[0] * z[0] + d[1] * z[1] + d[2] * z[2]); return q < 6 ? null : [SZ / 2 + k * (d[0] * x[0] + d[1] * x[1] + d[2] * x[2]) / q, SZ / 2 - k * (d[0] * y[0] + d[1] * y[1] + d[2] * y[2]) / q, q]; };
      const line = (a, b) => { const N = 48; for (let i = 0; i < N; i++) { const at = u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], m = at((i + .5) / N), p = see(...at(i / N)), q = see(...at((i + 1) / N)); if (!p || !q) continue;
        const far = Math.hypot(m[0] - c.to[0], m[1] - c.to[1]), w = Math.max(0, 1 - far / 420); g.globalAlpha = .5 * w * w; g.lineWidth = Math.max(1.2, Math.min(5, 900 / p[2])); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } };
      g.strokeStyle = '#4aa8c8'; for (let v = -200; v <= 600; v += 50) line([v, c.to[1] - 450], [v, c.to[1] + 450]); for (let v = Math.ceil((c.to[1] - 450) / 50) * 50; v <= c.to[1] + 450; v += 50) line([-200, v], [600, v]);
      g.globalAlpha = 1; g.drawImage(gl, 0, 0); g.restore();
      const a = document.createElement('canvas'); a.width = a.height = SZ; const h = a.getContext('2d'); h.drawImage(gl, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#fff'; h.fillRect(0, 0, SZ, SZ); g.drawImage(a, SZ, 0);
      return pic;
    }
    // one moment of a frame (j of n), seen through cam: the moments are laid over one another, each weighing the same; the last gives the frame
    F.grab = (cam, key, j, n) => {
      F.cam = cam; F.want = true; F.pic = null; LF.step(0); F.cam = null;
      if (!F.pic) return { err: F.err || 'no picture' };
      let a = F.acc.get(key); if (!a) { a = document.createElement('canvas'); a.width = SZ * 2; a.height = SZ; F.acc.set(key, a); }
      const h = a.getContext('2d'); h.globalAlpha = j === 0 ? 1 : 1 / (j + 1); h.drawImage(F.pic, 0, 0); h.globalAlpha = 1;
      if (j < n - 1) return null;
      F.acc.delete(key); return { url: a.toDataURL('image/png') };
    };
  }, SIZE * SS);
  await page.evaluate(() => __film.start());
}

// ---------- one pass of a play ----------
// What the first pass follows, as [x, y, up] (null when it isn't there): your and their thrown things, both robots' heads, the first of
// each kind of construct on the board, and whatever the play adds (its track(G, LF)).
const TRACK = `(G, LF) => { const sh = s => { const d = G.shots.find(q => q.own === s); return d ? [d.x, d.y, d.z || 0] : null; }, r = s => [200, LF.standY(s), 62];
  const o = { me: sh('p'), foe: sh('b'), P: r('p'), B: r('b') };
  for (const k of ['hands', 'frogs', 'bears', 'wells', 'crawlers', 'lasers', 'mirrors', 'eggs']) { const d = (G[k] || []).find(q => q && q.x != null && q.y != null); o[k.slice(0, -1)] = d ? [d.x, d.y, d.z || 0] : null; }
  return o; }`;
async function run(play, caps) {     // caps: null (the first pass), or the moments to draw, in the game's order: {tk (its step), cam, key, j, n, file}
  await page.evaluate(({ seed, setup, skins, track }) => {
    let r = seed * 2654435761 >>> 0; Math.random = () => { r = r + 0x6D2B79F5 >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    LFProgress.pro.skin = skins[0]; if (LF.prog.RK && LF.prog.RK.opp) LF.prog.RK.opp.skin = skins[1]; __opp.skin = skins[1];
    LF.reset(seed); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    for (const s of ['p', 'b']) { LF.G[s].slots = LF.G[s].slots.map(() => null); }
    if (setup) (0, eval)('(' + setup + ')')(LF.G, LF);
    LF.G.log.length = 0; window.__logN = 0; window.__t0 = LF.G.t; __hl.cam = null; __hl.acc.clear(); window.__vars = {};
    window.__trk = []; window.__track = track ? (0, eval)('(' + track + ')') : null;
  }, { seed: play.seed || 3, setup: play.setup ? play.setup.toString() : null, skins: play.skins || ['classic', 'red'],
    track: caps ? null : `(G, LF) => Object.assign((${TRACK})(G, LF), ${play.track ? `(${play.track})(G, LF)` : '{}'})` });
  const todo = (play.script || []).slice().sort((a, b) => a[0] - b[0]); let k = 0;
  const n = Math.max(Math.round(play.secs * TICK), caps && caps.length ? caps[caps.length - 1].tk : 0);
  for (let i = 0; i <= n; i++) {
    while (todo.length && todo[0][0] <= i / TICK + 1e-6) { const s = todo.shift(); await page.evaluate(c => (0, eval)('(' + c + ')')(LF.G, LF), s[1].toString()); }
    if (caps && k >= caps.length) break;
    if (caps) while (k < caps.length && caps[k].tk <= i) {
      const c = caps[k++], r = await page.evaluate(([cam, key, j, n]) => __hl.grab(cam, key, j, n), [c.cam, c.key, c.j, c.n]);
      if (r && r.err) throw new Error('no picture: ' + r.err + ' ' + await page.evaluate(() => LF.scr + ' ' + JSON.stringify(LF.arena3d()).slice(0, 300)));
      if (r && r.url) fs.writeFileSync(c.file, Buffer.from(r.url.split(',')[1], 'base64'));
    }
    await page.evaluate(async T => { LF.step(1 / T, T); const G = LF.G; for (; __logN < G.log.length; __logN++) G.log[__logN].at_ = G.t - __t0;
      if (__track) __trk.push([+(G.t - __t0).toFixed(4), __track(G, LF)]); await __film.advance(1000 / T); }, TICK);
  }
  return page.evaluate(() => ({ log: LF.G.log.map(e => Object.assign({}, e, { t: +(e.at_ || 0).toFixed(3) })), trk: __trk }));
}

// where a tracked thing was at t (the game's seconds), smoothed over about w seconds either side: still where it was last seen once
// it's gone, and where it was first seen before it came
function tracker(trk) {
  const S = {};
  for (const [t, o] of trk) for (const [k, p] of Object.entries(o)) if (p) (S[k] = S[k] || { t: [], p: [] }), S[k].t.push(t), S[k].p.push(p.map(Number));
  const at = (k, t) => {
    const s = S[k]; if (!s) return null;
    let lo = 0, hi = s.t.length - 1; if (t <= s.t[0]) return s.p[0].slice(); if (t >= s.t[hi]) return s.p[hi].slice();
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s.t[m] <= t) lo = m; else hi = m; }
    const u = (t - s.t[lo]) / (s.t[hi] - s.t[lo] || 1); return s.p[lo].map((v, i) => v + (s.p[hi][i] - v) * u);
  };
  return (k, t, w = 0.05) => {
    if (!S[k]) return null; if (!w) return at(k, t);
    let sum = null, ws = 0;
    for (let i = -4; i <= 4; i++) { const q = at(k, t + i * w / 2), g = Math.exp(-i * i / 8); sum = sum ? sum.map((v, j) => v + q[j] * g) : q.map(v => v * g); ws += g; }
    return sum.map(v => v / ws);
  };
}

// ---------- every play ----------
const todo = PLAYS.filter(p => !pick.length || pick.includes(p.id));
if (!todo.length) { console.log('No plays match ' + pick.join(' ')); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
let bad = 0;
for (const play of todo) {
  await open();
  const { log, trk } = await run(play, null), marks = {}, K = tracker(trk);
  for (const [name, f] of Object.entries(play.marks || {})) { const e = log.find(f); if (!e) { console.log(`BAD  ${play.id}: "${name}" never happened`); bad++; } else marks[name] = e.t; }
  console.log(`${play.id}: ${Object.entries(marks).map(([k, v]) => k + ' ' + v + ' s').join(', ')}`);
  if (flag('probe')) for (let t = 0; t <= play.secs; t += 0.1) { const o = trk.find(q => q[0] >= t - 1e-6); if (o) console.log(`  ${t.toFixed(1)} ` + Object.entries(o[1]).filter(([, p]) => p).map(([k, p]) => k + ' ' + p.map(v => Math.round(v)).join(',')).join('  ')); }
  if (flag('dry') || flag('probe') || Object.keys(marks).length < Object.keys(play.marks || {}).length) { console.log('  ' + log.map(e => `${e.t} ${e.type}${e.own ? ':' + e.own : ''}${e.target ? '>' + e.target : ''}${e.dmg != null ? ' ' + Math.round(e.dmg) : ''}`).join(' | ').slice(0, 2400)); continue; }

  // the shots, one after another, as frames: each at a whole step of the game, its speed (shot.speed: a number, or (t, marks) => a
  // number, for a ramp) deciding how many steps on the next frame is
  const dir = KEEP ? path.join(KEEP, play.id) : fs.mkdtempSync(path.join(os.tmpdir(), 'lf-hl-')); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const frames = [], cuts = [], flashes = []; let replay = null;
  for (const s of play.shots) {
    const a = Math.round(s.from(marks) * TICK), z = Math.round(s.to(marks) * TICK), sp = t => typeof s.speed === 'function' ? s.speed(t, marks) : (s.speed || 1);
    const tks = []; for (let t = a; t < z || !tks.length;) { tks.push(t); t += Math.max(1, Math.round(sp(t / TICK) * PER)); }
    const f0 = frames.length; cuts.push({ f: f0, kind: s.cut || 'tear' }); if (s.replay && replay == null) replay = f0 / FPS;
    tks.forEach((tk, i) => frames.push({ n: frames.length, shot: s, i, of: tks.length, tk, d: (tks[i + 1] ?? tk + (tks[i] - (tks[i - 1] ?? tk - PER))) - tk }));
    for (const h of [].concat(s.flash || play.flash || [])) { const at = Math.round(h(marks) * TICK), fr = frames.slice(f0).find(c => c.tk >= at); if (fr && fr.tk - at < PER * 2) flashes.push(fr.n); }
  }
  // each frame's camera, at each of its moments: the shot's own, then the hand-held drift, then the shake after a hit
  const caps = [];
  for (const c of frames) {
    const s = c.shot, hits = [].concat(s.shake === false ? [] : (s.shake || play.shake || [])).map(h => Math.round(h.at(marks) * TICK));
    const seen = hits.map(at => { const fr = frames.find(q => q.shot === s && q.tk + q.d > at); return fr && fr.tk - at < PER * 2 ? fr.i : null; });   // (a shot that starts well after it doesn't shake)
    const m = Math.min(BLUR, Math.max(1, Math.floor(c.d * SHUTTER)));
    for (let j = 0; j < m; j++) {
      const o = Math.round(j * c.d * SHUTTER / m), tk = c.tk + o, i = c.i + o / c.d, u = c.of > 1 ? i / (c.of - 1) : 0, t = tk / TICK, sec = (c.n + o / c.d) / FPS;   // (spread over the open shutter)
      const v = s.cam({ u, q: (tk - s.from(marks) * TICK) / ((s.to(marks) - s.from(marks)) * TICK || 1), t, m: marks, k: K, sec });
      let at = add(v.at, drift(sec, 3)), to = add(v.to, drift(sec * 0.8, 7), 0.6), fov = v.fov || 50, roll = v.roll || 0;
      seen.forEach((f, h) => {
        if (f == null || i < f) return;
        const H = [].concat(s.shake || play.shake)[h], e = (i - f) / FPS, A = (H.amp || 1) * Math.exp(-e / (H.decay || 0.28)), w = wobble(e, h * 5 + 1);
        at = add(at, w, 5 * A); to = add(to, wobble(e, h * 5 + 9), 3 * A); roll += w[2] * 3 * A; fov -= 7 * (H.amp || 1) * Math.exp(-e / 0.1);   // (and a punch in)
      });
      caps.push({ tk, cam: { at, to, fov, roll }, key: c.n, j, n: m, file: path.join(dir, String(c.n).padStart(4, '0') + '.png') });
    }
  }
  const f = frames.length;
  await run(play, caps.sort((a, b) => a.tk - b.tk || a.key - b.key || a.j - b.j));
  fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify({ cuts: cuts.map(c => c.f), kinds: cuts.map(c => c.kind), flashes, n: f, size: SIZE, still: play.still != null ? Math.round(play.still * FPS) : flashes.length ? Math.min(f - 1, flashes[0] + 8) : f >> 1 }));
  console.log(`  ${f} frames, ${(f / FPS).toFixed(1)} s, ${caps.length} moments drawn, cuts at ${cuts.map(c => c.f + (c.kind === 'tear' ? '' : ' ' + c.kind)).join(', ')}${flashes.length ? ', hits at ' + flashes.join(' ') : ''}`);
  if (flag('raw')) continue;
  execFileSync(PY, [path.join(here, 'look.py'), dir], { stdio: 'inherit' });
  const file = path.join(OUT, play.id + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'h%04d.png'), '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '26', '-profile:v', 'high', '-colorspace', 'bt709', '-movflags', '+faststart', '-an', file]);
  fs.copyFileSync(path.join(dir, 'still.webp'), path.join(OUT, play.id + '.webp'));
  play.done = { s: f / FPS, replay };
  console.log(`  ${play.id}.mp4  ${Math.round(fs.statSync(file).size / 1024)} KB`);
  if (!KEEP) fs.rmSync(dir, { recursive: true, force: true });
}
// ---------- the list the hologram reads ----------
if (!flag('dry') && !flag('raw') && !flag('probe')) {
  const was = (() => { try { const w = {}; new Function('window', fs.readFileSync(LIST, 'utf8'))(w); return w.LF_HIGHLIGHTS || []; } catch (e) { return []; } })(), v = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
  const list = PLAYS.map(p => { const f = path.join(OUT, p.id); if (!fs.existsSync(f + '.mp4')) return null; const old = was.find(x => x.id === p.id) || {}, d = p.done || old; if (!d.s) return null;
    return { id: p.id, cards: p.cards, name: p.name, src: `media/highlights/${p.id}.mp4?v=${v(f + '.mp4')}`, still: `media/highlights/${p.id}.webp?v=${v(f + '.webp')}`, s: +d.s.toFixed(2), replay: d.replay == null ? null : +d.replay.toFixed(2) }; }).filter(Boolean);
  fs.writeFileSync(LIST, `// The highlights the Lab Assistant's hologram plays on Home: real plays, filmed from the game by tools/highlights/film.mjs (which writes\n// this file). Each: the constructs in it (it isn't played while one of them is switched off in the balance), its name, the video and a still of it, its length and where its replay starts, in seconds.\nwindow.LF_HIGHLIGHTS = ${JSON.stringify(list, null, 1).replace(/\n  +/g, ' ').replace(/\n }/g, ' }')};\n`);
  console.log(`Wrote js/highlights.js: ${list.length} highlights, ${Math.round(fs.readdirSync(OUT).reduce((t, f) => t + fs.statSync(path.join(OUT, f)).size, 0) / 1024)} KB`);
}
if (errors.length) { console.log('Page errors:\n  ' + [...new Set(errors)].join('\n  ')); bad++; }
await browser.close();
process.exit(bad ? 1 : 0);
