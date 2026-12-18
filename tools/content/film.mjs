// Films a real match of Bad Chemistry for the clip factory (tools/content/README.md): the raw footage every clip is cut from.
// The game plays for real, headless, in a tall phone-shaped page (1080x1920). The page runs on a clock that moves one frame at a
// time (vclock.js), so the film is smooth however long each picture takes, and the game's own sound is rendered in step with it.
// The top side is the game's own ranked bot; the bottom side is played here, with a real finger drawing each card's letter and
// flicking it, the way a player does.
// Writes, in --out DIR:
//   frames/000000.jpg ...  every frame, 1080x1920
//   game.wav               the game's sound (sound effects, the match's music, the announcer), 48 kHz stereo
//   track.json             frame by frame: the match's time, both health bars, where the action is (for the editor's camera),
//                          the screen; and the game's log of what happened (hits, blocks, knockouts), each with its frame
// Usage: node tools/content/film.mjs --out DIR [--seconds 75] [--fps 60] [--seed 7] [--name NAME] [--no-gpu] [--quiet]
// Needs playwright-core and chrome-headless-shell as the tests do (PLAYWRIGHT_CORE, CHROME_SHELL). Headless: no windows.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const SHELL = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const args = process.argv.slice(2), flag = f => args.includes('--' + f), opt = (f, d) => { const i = args.indexOf('--' + f); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('out'); if (!OUT) { console.log('Usage: node tools/content/film.mjs --out DIR [--seconds 75] [--fps 60] [--seed 7]'); process.exit(1); }
const FPS = +opt('fps', 60), MAXS = +opt('seconds', 75), SEED = +opt('seed', 7), NAME = opt('name', 'LabRat'), QUIET = flag('quiet');
const VIEW = {width: 432, height: 768}, DSF = 2.5;   // 1080x1920
const say = (...a) => { if (!QUIET) console.log(...a); };

// ---------- the browser: headless, on the graphics chip unless --no-gpu ----------
let exe = SHELL;
if (!flag('no-gpu')) {
  exe = path.join(os.tmpdir(), 'lf-film-shell.sh');
  fs.writeFileSync(exe, `#!/bin/bash\nargs=()\nfor a in "$@"; do case "$a" in --use-angle=*|--enable-unsafe-swiftshader) ;; *) args+=("$a");; esac; done\n` +
    `exec "${SHELL}" "\${args[@]}" --use-angle=metal --enable-gpu --ignore-gpu-blocklist\n`, {mode: 0o755});
}
const browser = await chromium.launch({executablePath: exe, headless: true});
const context = await browser.newContext({viewport: VIEW, deviceScaleFactor: DSF, isMobile: true, hasTouch: true});
// only the game's own files and its fonts: nothing goes to the game's servers (no matchmaking, no accounts)
await context.route(u => !/^(file:|data:|blob:)/.test(u.href) && !/fonts\.(googleapis|gstatic)\.com/.test(u.hostname), r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = {v: 7, step: 'done', got: true, won: 40, opened: 12, chest: 0, old: false, mats: {Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3}, copies: all(0), lvl: all(6), own: all(6), bp: all(6)};
await page.addInitScript(`window.__filmSeconds = ${MAXS + 40};`);
await page.addInitScript({path: path.join(here, 'vclock.js')});
await page.addInitScript(([ob, name]) => {
  window.WebSocket = class { constructor() { this.readyState = 3; } send() {} close() {} addEventListener() {} removeEventListener() {} };   // offline: no servers
  if (!sessionStorage.getItem('seeded')) {
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('labfighters', JSON.stringify({rec: {w: 31, l: 9}, muted: true, name, ob, sv: 2,
      pro: {tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000, rp: 1400, xp: 9000, claimed: {lab1: 1}}}));
  }
}, [OB, NAME]);
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?film&a3&av');   // a3, av: the 3D arena and the robots, which the game leaves off for test browsers
await page.waitForFunction(() => window.LF && window.LF.G && window.LFMatchmaking && window.LFProgress, null, {timeout: 60000});
await page.waitForTimeout(1500);
const cdp = await context.newCDPSession(page);

// ---------- into a ranked match against the bot, once to load the arena, then for real on the film's clock ----------
const opp = await page.evaluate(seed => {
  let r = seed * 2654435761 >>> 0;   // the same opponent and the same match every time for a seed
  Math.random = () => { r = r + 0x6D2B79F5 >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const o = LFMatchmaking.makeOpponent({rp: Math.round(LFProgress.pro.rp * 0.7), own: ['spear', 'wall', 'crawler', 'ball', 'bear', 'hand'], matches: 30});
  startRanked(o);
  return o;
}, SEED);
await page.waitForFunction(() => LF.scr === 'arena' && LF.arena3d().drawn, null, {timeout: 60000}).catch(() => say('(the 3D arena did not report drawn: filming anyway)'));
await page.waitForTimeout(2500);
await page.evaluate(() => LF.goHome());   // (out of the warm-up match, so nothing of it is left over the real one)
await page.waitForTimeout(1500);
await page.evaluate(o => {
  __film.start();
  startRanked(o);                  // a fresh board, the striped wall up, on the film's clock
  LF.aux.vol = 0; LF.music.vol = 0;   // no music in the film's sound: the editor lays the same song under the whole clip, unbroken by its cuts
  LF.prog.HOST.setMuted(false);    // the sound starts with the film (its clock is the film's)
  const st = document.createElement('style');
  st.textContent = '#toast{display:none!important} #film-finger{position:fixed;z-index:99;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;pointer-events:none;' +
    'background:radial-gradient(#ffffffe6 0 36%,#ffffff99 38% 60%,#ffffff00 62%);box-shadow:0 0 0 1.5px #1e293b40,0 2px 10px #0f172a40;opacity:0}';
  document.head.appendChild(st);
  const f = document.createElement('div'); f.id = 'film-finger'; document.body.appendChild(f);
}, opp);
say(`Filming a ranked match against ${opp.name} (${opp.personality}), up to ${MAXS} s at ${FPS} fps`);

// ---------- the bottom side's player ----------
// Each card's gesture in a unit box, as tools/plays/record.mjs draws them (index.html's GEST), and its size in arena units.
const GEST = {
  spear: [[[-0.42, 0.26], [-0.21, 0], [0, -0.26], [0.21, 0], [0.42, 0.26]]],
  ball: [Array.from({length: 19}, (_, i) => [Math.sin(6.2832 * i / 17) * 0.4, -Math.cos(6.2832 * i / 17) * 0.4])],
  wall: [[[-0.6, 0], [0.6, 0]]],
  crawler: [[[-0.4, -0.4], [0.4, 0.4]], [[0.4, -0.4], [-0.4, 0.4]]],
  bear: [[[-0.5, -0.35], [-0.25, 0.35], [0, -0.1], [0.25, 0.35], [0.5, -0.35]]]
};
const SIZE = {spear: 120, ball: 110, wall: 110, crawler: 90, bear: 120};
let rs = SEED * 7919 >>> 0;
const rnd = () => { rs = rs + 0x6D2B79F5 >>> 0; let t = rs; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + (b - a) * rnd();
const along = (pts, step) => {
  const out = [pts[0]]; let carry = 0;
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
// a plan is a list of frames, each some touches (arena points); a stroke moves at `speed` arena units a second
function stroke(plan, pts, speed = 560) {
  const P = along(pts, speed / FPS);
  plan.push([['touchStart', P[0]]]);
  for (let i = 1; i < P.length; i++) plan.push([['touchMove', P[i]]]);
  plan.push([['touchEnd', P[P.length - 1]]]);
}
const pause = (plan, s) => { for (let i = 0, n = Math.round(s * FPS); i < n; i++) plan.push([]); };
function drawCard(plan, k, x, y) {
  GEST[k].forEach((st, i) => { if (i) pause(plan, 0.06); stroke(plan, st.map(([u, v]) => [x + u * SIZE[k], y + v * SIZE[k]])); });
}
// what to do next, from the board as it is (S): returns a plan, or null to wait
function decide(S) {
  const free = S.free, busy = k => S.cool.includes(k);
  const incoming = S.foeShots.find(d => d.y > 150 && d.y < 470 && !S.walled.includes(d.id));
  if (incoming && free && !busy('wall') && rnd() < 0.8) {   // their star is coming: a wall in its lane
    const plan = []; drawCard(plan, 'wall', Math.max(70, Math.min(330, incoming.ex)), 470); return {plan, note: 'wall', id: incoming.id};
  }
  if (S.staged && S.gate <= 0) {   // something of ours is waiting: throw it at their robot (now and then off a side wall)
    const s = S.staged, tx = 200 + rr(-60, 60), ty = 30, d = Math.hypot(tx - s.x, ty - s.y), ux = (tx - s.x) / d, uy = (ty - s.y) / d;
    const plan = []; pause(plan, rr(0.05, 0.25));
    if (s.kind === 'shot' && rnd() < 0.3) { const side = s.x < 200 ? 1 : -1; stroke(plan, Array.from({length: 13}, (_, i) => [s.x - side * Math.sin(Math.PI * i / 12) * 26, s.y - i * 8.5]), 900); }
    else stroke(plan, [[s.x, s.y], [s.x + ux * 95, s.y + uy * 95]], 950);
    return {plan, note: 'throw ' + s.kind};
  }
  if (S.staged || !free) return null;
  const opts = [['spear', 4], ['crawler', 2.4], ['ball', 1.8], ['bear', 1.4]].filter(([k]) => !busy(k) && S.deck.includes(k));
  if (!opts.length) return null;
  let w = rnd() * opts.reduce((a, [, n]) => a + n, 0), k = opts[0][0];
  for (const [kk, n] of opts) { if ((w -= n) <= 0) { k = kk; break; } }
  const plan = []; pause(plan, S.gate > 0 ? 0.1 : rr(0.25, 0.9));
  drawCard(plan, k, rr(100, 300), k === 'crawler' ? rr(500, 560) : rr(540, 620));
  return {plan, note: 'draw ' + k};
}
const state = () => page.evaluate(() => {
  const G = LF.G, p = G.p, sk = s => s && (s.kind || s.k || s.card);
  const staged = [...G.shots.filter(d => d.staged && d.own === 'p').map(d => ({kind: 'shot', x: d.x, y: d.y - 8, t: d.born || 0})),
    ...G.crawlers.filter(o => o.own === 'p' && o.st === 'idle').map(o => ({kind: 'crawler', x: o.x, y: o.y - 8, t: o.born || 0})),
    ...G.bears.filter(o => o.own === 'p' && o.st === 'idle').map(o => ({kind: 'bear', x: o.x, y: o.y - 10, t: o.born || 0}))].sort((a, b) => b.t - a.t)[0] || null;
  const foeShots = G.shots.filter(d => d.own === 'b' && !d.staged && d.vy > 0).map(d => ({id: d.id, y: d.y, ex: d.x + d.vx / d.vy * (470 - d.y)}));
  return {gate: G.gate, phase: G.phase, free: p.slots.filter(s => !s).length, cool: p.slots.map(sk).filter(Boolean), staged, foeShots,
    deck: ['spear', 'wall', 'crawler', 'ball', 'bear'], walled: window.__walled || []};
});

// ---------- filming ----------
const FR = path.join(OUT, 'frames');
fs.rmSync(FR, {recursive: true, force: true}); fs.mkdirSync(FR, {recursive: true});
const track = {fps: FPS, w: VIEW.width * DSF, h: VIEW.height * DSF, dsf: DSF, seed: SEED, opp: {name: opp.name, personality: opp.personality}, frames: [], events: [],
  // the song on Aux (the editor plays it), and where each robot stands on the screen (CSS pixels: times dsf for the frame's)
  ...await page.evaluate(() => { const at = s => { const r = LF.robot(s), p = LF.toScreen(r.x != null ? r.x : 200, r.y); return [Math.round(p.x), Math.round(p.y)]; };
    return {song: LF.G.aux && LF.G.aux.id || null, robots: {p: at('p'), b: at('b')}}; })};
let plan = [], finger = null, fade = 0, after = 0, endAt = null, lastLog = 0;
const t0 = Date.now();
const touch = async (type, p) => {
  const s = await page.evaluate(([x, y]) => LF.toScreen(x, y), p);
  await cdp.send('Input.dispatchTouchEvent', {type, touchPoints: type === 'touchEnd' ? [] : [{x: s.x, y: s.y, id: 1, radiusX: 6, radiusY: 6, force: 1}]});
  return s;
};
for (let f = 0; f < MAXS * FPS; f++) {
  if (!plan.length && f >= after && !endAt) {
    const S = await state();
    if (S.phase === 'play' || S.gate > 0) {
      const d = decide(S);
      if (d) { plan = d.plan; if (d.id != null) await page.evaluate(id => { (window.__walled ||= []).push(id); }, d.id); after = f + plan.length + Math.round(FPS * (S.gate > 0 ? 0.3 : rr(0.15, 0.6))); }
      else after = f + 6;
    }
  }
  const step = plan.shift();
  if (step) for (const [type, p] of step) { const s = await touch(type, p); finger = type === 'touchEnd' ? null : s; if (type === 'touchEnd') fade = 6; }
  const info = await page.evaluate(async ([fing, op, ms, aud]) => {
    const el = document.getElementById('film-finger');
    if (fing) { el.style.transform = `translate(${fing.x}px,${fing.y}px)`; el.style.opacity = 1; } else el.style.opacity = op;
    await __film.advance(ms, aud);
    const G = LF.G, sc = (x, y) => { const s = LF.toScreen(x, y); return [Math.round(s.x * 10) / 10, Math.round(s.y * 10) / 10]; };
    const moving = [...G.shots.filter(d => !d.staged).map(d => ({k: 'shot', own: d.own, at: sc(d.x, d.y)})),
      ...G.crawlers.filter(o => o.st !== 'gone' && o.st !== 'idle').map(o => { const c = LF.crawlPos(o); return {k: 'crawler', own: o.own, at: sc(c.x, c.y)}; }),
      ...G.bears.filter(o => o.st !== 'gone' && o.st !== 'idle').map(o => ({k: 'bear', own: o.own, at: sc(o.x, o.y)}))];
    const log = G.log.slice(window.__logN || 0); window.__logN = G.log.length;
    return {t: +G.t.toFixed(3), hp: [Math.round(G.p.hp), Math.round(G.b.hp)], max: [G.p.max, G.b.max], gate: +G.gate.toFixed(2), phase: G.phase, scr: LF.scr,
      cine: !!(window.LFCine && LFCine.busy),   // the winner's film is playing
      winner: G.winner || null, moving, log: log.map(e => Object.assign({}, e, e.x != null ? {at: sc(e.x, e.y)} : {}))};
  }, [finger, finger ? 1 : Math.max(0, fade / 6), 1000 / FPS, (f + 1) / FPS]);
  if (!finger && fade > 0) fade--;
  const shot = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 92, clip: {x: 0, y: 0, width: VIEW.width, height: VIEW.height, scale: DSF}});
  fs.writeFileSync(path.join(FR, String(f).padStart(6, '0') + '.jpg'), Buffer.from(shot.data, 'base64'));
  const {log, ...fr} = info;
  fr.finger = finger ? [finger.x, finger.y] : null;
  track.frames.push(fr);
  for (const e of log) track.events.push(Object.assign({f}, e));
  if (endAt == null && (info.winner || info.scr !== 'arena')) { endAt = f + Math.round(FPS * 14); say(`  frame ${f}: ${info.winner ? 'winner ' + info.winner : 'left the arena'}`); }
  if (endAt != null && f >= endAt) break;
  if (Date.now() - lastLog > 10000) { lastLog = Date.now(); say(`  ${(f / FPS).toFixed(1)} s filmed, ${((f + 1) / ((Date.now() - t0) / 1000)).toFixed(1)} frames/s, hp ${info.hp.join(' / ')}, ${info.scr}`); }
}
const n = track.frames.length, secs = n / FPS;
say(`Filmed ${n} frames (${secs.toFixed(1)} s) in ${((Date.now() - t0) / 1000).toFixed(0)} s`);

// ---------- the sound ----------
const parts = [];
if (await page.evaluate(() => __film.hasAudio())) {
  for (let i = 0; ; i++) { const b = await page.evaluate(([s, i]) => __film.audio(s, i), [secs, i]); if (!b) break; parts.push(Buffer.from(b, 'base64')); }
}
const pcm = Buffer.concat(parts), wav = Buffer.alloc(44);
wav.write('RIFF', 0); wav.writeUInt32LE(36 + pcm.length, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(48000, 24); wav.writeUInt32LE(48000 * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(path.join(OUT, 'game.wav'), Buffer.concat([wav, pcm]));
let peak = 0; for (let i = 0; i < pcm.length; i += 2) peak = Math.max(peak, Math.abs(pcm.readInt16LE(i)));
say(`Sound: ${(pcm.length / 4 / 48000).toFixed(1)} s, peak ${(20 * Math.log10(peak / 32767 || 1e-9)).toFixed(1)} dB`);
track.errors = errors;
fs.writeFileSync(path.join(OUT, 'track.json'), JSON.stringify(track));
if (errors.length) say('Page errors:\n  ' + errors.slice(0, 8).join('\n  '));
await browser.close();
