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
//   game.json              which game it was filmed from ({id, from: 'main' | 'here', commit}: game.mjs)
// Usage: node tools/content/film.mjs --out DIR [--seconds 75] [--fps 60] [--seed 7] [--name NAME] [--scene FILE] [--song ID] [--arena JSON] [--suit ID] [--dsf 2.5] [--here | --game DIR] [--every N] [--no-gpu] [--quiet]
// The game filmed is the game as it is now on GitHub's main (game.mjs: a fresh copy in clips/game), never this folder's copy, which
// may be behind it. --here films this folder's copy instead (a change not on main yet, the tests); --game DIR one already copied.
// --dsf: pixels per CSS pixel (2.5: 1080x1920 frames; 4: 1728x3072, for close-ups). Over 2.5, the game's own limits on how sharp
//   it draws (the 3D arena 2x, the board 2.5x, the robots 2x) are lifted for the film, in the page only: its files stay as they are.
// --every N: a picture only every N frames (a quick look at a scene while writing it; the clips need every frame).
// The match is a ranked one against a bot you outrank, so it is fought in your own arena (the classic lab), with the game's own sound.
// --song ID: the song on Aux (LF_CONFIG.songs; the arena's light show plays to it), instead of one the game picks.
// --arena JSON: your arena, as Edit Lab makes one: parts of js/arena-kit.js's catalogue ({"theme": "toxic"}, {"floor": "concrete-pad",
//   "setting": "rooftop", ...}); a part the game doesn't have stops the film. --suit ID: your robot's look (LF_CONFIG.skins).
// --scene FILE: a staged match instead (the bot off, one thing at a time): a list of steps, done in order, places as fractions of
//   the board (x across, y from their end to yours):
//   {"mark": name}                      a shot starts here (the editor cuts on marks; a name starting with _ is never shown)
//   {"wait": seconds} / {"wait": "go"}   / {"until": "hit", "own": "p", "max": 5}   (until the game logs that, or max seconds)
//   {"p": "draw", "card": "spear", "at": [0.5, 0.78]}   your side, with a finger: a card's letter (any card: the newer ones' as the
//                                                       game's own guide draws them; "size": how big, in arena units)
//   {"p": "flick", "to": "robot" | [x, y], "of": "frog", "len": 95}   your side: swipe from what's waiting (or your newest of that kind:
//                                                       a Croaker licks, an 8 Ball rolls, a cannon aims, an octopus reaches) at that;
//                                                       from Hazard Puffs it pulls just far enough to land one there ("hold": seconds held before letting go)
//   {"p": "turn", "by": 45}                             your side: turn your newest mirror (degrees, clockwise on the screen)
//   {"b": "shoot" | "wall" | "crawl" | "hand" | "bear" | "ball" | "frog" | "well" | "laser" | any card, "at": [x, y], "to": [x, y]}
//                                                       their side (the bot's moves, placed; "to" licks, rolls or aims theirs)
//   {"clear": true}                     an empty board (health and the clock stay as they are)   {"js": "..."}: anything else
// Needs playwright-core and chrome-headless-shell as the tests do (PLAYWRIGHT_CORE, CHROME_SHELL). Headless: no windows.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { gameToFilm, filesId } from './game.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const SHELL = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const args = process.argv.slice(2), flag = f => args.includes('--' + f), opt = (f, d) => { const i = args.indexOf('--' + f); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('out'); if (!OUT) { console.log('Usage: node tools/content/film.mjs --out DIR [--seconds 75] [--fps 60] [--seed 7]'); process.exit(1); }
const FPS = +opt('fps', 60), MAXS = +opt('seconds', 75), SEED = +opt('seed', 7), NAME = opt('name', 'LabRat'), QUIET = flag('quiet'), EVERY = Math.max(1, +opt('every', 1) | 0);
const SCENE = opt('scene') ? JSON.parse(fs.readFileSync(opt('scene'), 'utf8')) : null;
const SONG = opt('song', null), ARENA = opt('arena') ? JSON.parse(opt('arena')) : null, SUIT = opt('suit', null);
const VIEW = {width: 432, height: 768}, DSF = +opt('dsf', 2.5);   // 2.5: 1080x1920
const say = (...a) => { if (!QUIET) console.log(...a); };
const GAME = opt('game') ? (d => ({dir: d, id: fs.existsSync(path.join(d, '.id')) ? fs.readFileSync(path.join(d, '.id'), 'utf8').trim() : filesId(d), from: 'main',
  commit: fs.existsSync(path.join(d, '.commit')) ? fs.readFileSync(path.join(d, '.commit'), 'utf8').trim() : null}))(path.resolve(opt('game')))
  : gameToFilm({root, keep: path.join(root, 'clips/game'), here: flag('here'), say});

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
const SHARP = {};                  // the game's files as the film's page gets them: [what, instead] in each
const patch = (k, a, b) => (SHARP[k] = SHARP[k] || []).push([a, b]);
if (DSF > 2.5) {                   // sharper than a phone: the caps on the drawing's pixels raised to the film's (patterns, so a renamed variable doesn't lose them)
  patch('index.html', /const sharp = \(most, px[^)]*\) => [^\n;]+;/, 'const sharp = () => window.devicePixelRatio || 1;   /* (filmed sharp: every canvas at the film\'s pixels) */');   // the board, the 3D layer's size, full-screen scenes
  patch('js/arena3d.js', /(\w\.dpr=Math\.min\()2(,Math\.max\(1,)/, `$1${DSF}$2`);   // the 3D arena's own cap
  patch('js/avatar.js', /(dpr = Math\.min\(devicePixelRatio \|\| 1, )2(, Math\.sqrt\()[\d.e]+/, `$1${DSF}$2 1e12`);   // the robots' (and their pixel budget)
}
const soft = [];                   // patterns the game no longer has: drawn at its usual sharpness (track.json soft; the factory's test fails on it)
if (Object.keys(SHARP).length) {
  const which = u => u.protocol === 'file:' && Object.keys(SHARP).find(k => decodeURIComponent(u.pathname).endsWith(path.join(GAME.dir, k)));
  await context.route(u => !!which(u), async r => {
    const k = which(new URL(r.request().url()));
    let body = fs.readFileSync(path.join(GAME.dir, k), 'utf8');
    for (const [a, b] of SHARP[k]) {
      if (typeof a === 'string' ? body.includes(a) : a.test(body)) { body = body.replace(a, b); continue; }
      soft.push(k); console.log(`(film: ${k} no longer has ${String(a).slice(0, 50)}…: drawn at its usual sharpness, so close-ups will be soft)`);
    }
    await r.fulfill({body, contentType: k.endsWith('.html') ? 'text/html' : 'text/javascript'});
  });
}
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift'];   // every card
const FROM = {laser: 7, well: 10, tree: 10, puffs: 10, slime: 3, crayon: 7, springtail: 3, duplicator: 10, elytra: 7, bunny: 7, octo: 10, disco: 7, rift: 10};   // (a Prime card starts at level 7, a Hyper at 10)
const all = v => Object.fromEntries(KS.map(k => [k, typeof v === 'number' && v ? Math.max(v, FROM[k] || 0) : v]));
const OB = {v: 7, step: 'done', got: true, won: 40, opened: 12, chest: 0, old: false, mats: {Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3}, copies: all(0), lvl: all(6), own: all(6), bp: all(6)};
await page.addInitScript(`window.__filmSeconds = ${MAXS + 40};`);
await page.addInitScript({path: path.join(here, 'vclock.js')});
await page.addInitScript(([ob, name, suit]) => {
  window.WebSocket = class { constructor() { this.readyState = 3; } send() {} close() {} addEventListener() {} removeEventListener() {} };   // offline: no servers
  if (!sessionStorage.getItem('seeded')) {
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('labfighters', JSON.stringify({rec: {w: 31, l: 9}, muted: true, name, ob, sv: 2,
      pro: {tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000, rp: 1400, xp: 9000, claimed: {lab1: 1}, ...(suit ? {skins: [suit], skin: suit} : {})}}));
  }
}, [OB, NAME, SUIT]);
await page.goto(pathToFileURL(path.join(GAME.dir, 'index.html')).href + '?film&a3&av');   // a3, av: the 3D arena and the robots, which the game leaves off for test browsers
await page.waitForFunction(() => window.LF && window.LF.G && window.LFMatchmaking && window.LFProgress, null, {timeout: 60000});
await page.waitForTimeout(1500);
const wrong = await page.evaluate(([song, arena, suit]) => {   // the song, the arena and the look asked for: the game's own, or nothing is filmed
  const C = LF_CONFIG, bad = [];
  if (song && !C.songs.some(s => s.id === song)) bad.push(`no song "${song}" in the game now (one of: ${C.songs.map(s => s.id).join(', ')})`);
  if (suit && LFProgress.pro.skin !== suit) bad.push(`your robot doesn't wear "${suit}" (LF_CONFIG.skins: ${C.skins.map(s => s.id).join(', ')})`);
  if (arena) {
    const K = LFArenaKit, S = arena.setting && K.CATALOG.settings[arena.setting], cfg = Object.assign({format: K.FORMAT, v: K.VERSION, id: 'film', name: 'Film', theme: 'lab'}, S ? {deck: S.deck, walls: S.walls, platform: S.platform} : {}, arena);
    if (arena.setting && !S) bad.push(`no setting "${arena.setting}" (one of: ${Object.keys(K.CATALOG.settings).join(', ')})`);
    delete cfg.setting; const v = K.setHome(cfg); bad.push(...v.errors);
  }
  return bad;
}, [SONG, ARENA, SUIT]);
if (wrong.length) { console.log('  ' + wrong.join('\n  ')); await browser.close(); process.exit(1); }
if (ARENA) {                       // (from the top again, so the arena is built as this one from the start)
  await page.reload();
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFMatchmaking && window.LFProgress, null, {timeout: 60000});
  await page.waitForTimeout(1500);
}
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
await page.evaluate(([o, staged, song]) => {
  __film.start();
  const ob = LF.save(); for (const k in ob.own) ob.own[k] = 1;   // every card made (the save's own list is trimmed to the clearances claimed)
  startRanked(o);                  // a fresh board, the striped wall up, on the film's clock
  if (song) LF.G.aux.id = song;    // (this song on Aux, whoever's it is)
  if (staged) LF.bot(false);       // a staged match: their moves are the scene's
  LF.aux.vol = 0; LF.music.vol = 0;   // no music in the film's sound: the editor lays the same song under the whole clip, unbroken by its cuts
  LF.prog.HOST.setMuted(false);    // the sound starts with the film (its clock is the film's)
  const st = document.createElement('style');
  st.textContent = '#toast{display:none!important} #film-finger{position:fixed;z-index:99;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;pointer-events:none;' +
    'background:radial-gradient(#ffffffe6 0 36%,#ffffff99 38% 60%,#ffffff00 62%);box-shadow:0 0 0 1.5px #1e293b40,0 2px 10px #0f172a40;opacity:0}';
  document.head.appendChild(st);
  if (staged) st.textContent += ' #auxB,#talkB,#talkP,#arena>.talk{display:none!important}';   // (one thing at a time: no banners, no chat)
  const f = document.createElement('div'); f.id = 'film-finger'; document.body.appendChild(f);
}, [opp, !!SCENE, SONG]);
say(`Filming a ranked match against ${opp.name} (${opp.personality}), up to ${MAXS} s at ${FPS} fps`);

// ---------- the bottom side's player ----------
// Each card's gesture in a unit box, as tools/plays/record.mjs draws them (index.html's GEST), and its size in arena units.
const GEST = {
  spear: [[[-0.42, 0.26], [-0.21, 0], [0, -0.26], [0.21, 0], [0.42, 0.26]]],
  ball: [Array.from({length: 19}, (_, i) => [Math.sin(6.2832 * i / 17) * 0.4, -Math.cos(6.2832 * i / 17) * 0.4])],
  wall: [[[-0.6, 0], [0.6, 0]]],
  crawler: [[[-0.4, -0.4], [0.4, 0.4]], [[0.4, -0.4], [-0.4, 0.4]]],
  bear: [[[-0.5, -0.35], [-0.25, 0.35], [0, -0.1], [0.25, 0.35], [0.5, -0.35]]],
  hand: [Array.from({length: 13}, (_, i) => [-Math.cos(Math.PI * i / 12) * 0.42, -0.4 + Math.sin(Math.PI * i / 12) * 0.75])]
};
const curve = (ctrl, n = 64) => {   // a smooth line through points (Catmull-Rom), as a hand draws a round letter
  const P = [ctrl[0], ...ctrl, ctrl[ctrl.length - 1]], m = ctrl.length - 1, out = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n * m, k = Math.min(m - 1, Math.floor(u)), t = u - k, [a, b, c, d] = [P[k], P[k + 1], P[k + 2], P[k + 3]];
    out.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  return out;
};
GEST.laser = [[[-0.3, -0.45], [-0.3, 0.38], [0.4, 0.38]]];                                 // an L
GEST.mirror = [[[-0.45, 0.35], [-0.36, -0.35], [0, 0.18], [0.36, -0.35], [0.45, 0.35]]];   // an M
GEST.battery = [[[0.24, -0.5], [-0.13, 0.03], [0.13, -0.03], [-0.24, 0.5]]];               // a lightning bolt
GEST.frog = [Array.from({length: 41}, (_, i) => { const a = (-62 - 285 * i / 40) * Math.PI / 180; return [0.42 * Math.cos(a), 0.45 * Math.sin(a)]; })];   // a C: from its top round the left to its bottom
GEST.well = [curve([[0.27, -0.46], [0, -0.5], [-0.36, -0.26], [0, -0.02], [0.43, 0.24], [0, 0.5], [-0.43, 0.24], [0, -0.02], [0.36, -0.26], [0.22, -0.47]]).map(([x, y]) => [x * 0.62, y])];   // an 8, in one stroke
const SIZE = {spear: 120, ball: 110, wall: 110, crawler: 90, bear: 120, hand: 120, laser: 110, mirror: 120, battery: 110, frog: 110, well: 150, fungus: 130, tree: 130, puffs: 130, elytra: 130, duplicator: 130, slime: 130, bunny: 130, octo: 140, disco: 120, springtail: 130, crayon: 170};
const OWNG = await page.evaluate(() => JSON.parse(JSON.stringify(LF.GEST)));   // the newer cards' letters, as the game's own guide draws them
for (const k in OWNG) if (!GEST[k]) GEST[k] = OWNG[k];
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
function drawCard(plan, k, x, y, size = SIZE[k] || 120) {
  GEST[k].forEach((st, i) => { if (i) pause(plan, 0.06); stroke(plan, st.map(([u, v]) => [x + u * size, y + v * size])); });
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

// your newest thing of a kind that waits for a swipe (where a finger would start it), or null
const mine = kind => page.evaluate(k => {
  const G = LF.G, by = (a, ok) => a.filter(o => o.own === 'p' && ok(o)).sort((a, b) => b.born - a.born)[0];
  const o = ['spear', 'ball', 'slime', 'crayon', 'springtail', 'bunny'].includes(k) ? by(G.shots, d => d.staged && (d.el === k || k === 'spear' && !['ball', 'slime', 'crayon', 'springtail', 'bunny'].includes(d.el)))
    : by(G[{crawler: 'crawlers', bear: 'bears', laser: 'lasers', frog: 'frogs', well: 'wells', octo: 'octos', puffs: 'bags'}[k]] || [], o => o.st === 'idle');
  return o ? {kind: k, x: o.x, y: o.y - 8, at: [o.x, o.y]} : null;   // (a finger takes it a little above its middle; it is aimed from its middle)
}, kind);

// ---------- a staged match (--scene) ----------
const BH = await page.evaluate(() => typeof H === 'number' ? H : 640);   // the board: 400 across, BH from their end to yours
const pt = ([x, y]) => [x * 400, y * BH];
let si = 0, waitTo = -1, waitFor = null, sceneEnd = null, lastInfo = {gate: 5};
async function scene(f) {          // does the scene's next steps, up to one that has to wait
  while (SCENE && si < SCENE.length && !plan.length) {
    if (waitTo > f) return;
    if (waitFor) {
      const seen = waitFor.type === 'go' ? lastInfo.gate <= 0 : track.events.some(e => e.f >= waitFor.from && e.type === waitFor.type && (!waitFor.own || e.own === waitFor.own));
      if (!seen && f < waitFor.max) return;
      if (!seen) say(`  (no ${waitFor.type} came: going on)`);
      waitFor = null;
    }
    const s = SCENE[si++];
    if (s.mark) { track.events.push({f, type: 'mark', name: s.mark}); say(`  ${(f / FPS).toFixed(1)} s: ${s.mark}`); }
    if (s.wait === 'go') waitFor = {type: 'go', max: f + 30 * FPS};
    else if (typeof s.wait === 'number') waitTo = f + Math.round(s.wait * FPS);
    if (s.until) waitFor = {type: s.until, own: s.own, from: f, max: f + Math.round((s.max || 6) * FPS)};
    if (s.p === 'draw') drawCard(plan, s.card, ...pt(s.at), s.size);
    if (s.p === 'flick') {         // a swipe from the newest thing of yours that waits for one ({"of": "frog"}: that kind), at their robot or a place
      const st = s.of ? await mine(s.of) : (await state()).staged; if (!st) { say(`  (nothing waiting to flick at step ${si})`); continue; }
      const tg = s.to === 'robot' || !s.to ? await page.evaluate(() => { const r = LF.robot('b'); return [r.x != null ? r.x : 200, r.y]; })
        : s.to === 'mirror' ? await page.evaluate(() => { const m = LF.G.mirrors.filter(m => m.own === 'p').sort((a, b) => b.born - a.born)[0]; return m ? [m.x, m.y] : [200, 300]; }) : pt(s.to);
      const [ox, oy] = st.at || [st.x, st.y], d = Math.hypot(tg[0] - ox, tg[1] - oy) || 1;
      const len = s.len || (s.of === 'puffs' ? await page.evaluate(([d, pull]) => { const K = LF.CARDS.puffs, a = LF.C.throwMin * LF.C.W; return a + (pull - a) * Math.max(0, Math.min(1, (d / LF.H - K.near) / (K.reach - K.near))); }, [d, 168]) : 95);   // (168: BAG.pull in index.html)
      const lift = s.hold ? plan.length : -1;
      stroke(plan, [[st.x, st.y], [st.x + (tg[0] - ox) / d * len, st.y + (tg[1] - oy) / d * len]], s.speed || (s.hold ? 300 : 950));
      if (lift >= 0) plan.splice(plan.length - 1, 0, ...Array.from({length: Math.round(s.hold * FPS)}, () => []));   // held there, aiming, before the finger lifts
    }
    if (s.p === 'turn') {          // your newest mirror, turned by its end round its middle ({"by": degrees, + clockwise on the screen})
      const m = await page.evaluate(() => { const m = LF.G.mirrors.filter(m => m.own === 'p' && !m.set).sort((a, b) => b.born - a.born)[0]; return m && {x: m.x, y: m.y, a: m.a || 0, w: m.w}; });
      if (!m) { say(`  (no mirror to turn at step ${si})`); continue; }
      const r = m.w * 0.42, n = Math.max(8, Math.round(Math.abs(s.by) / 4)), pts = [];
      for (let i = 0; i <= n; i++) { const a = m.a + s.by * Math.PI / 180 * i / n; pts.push([m.x + Math.cos(a) * r, m.y + Math.sin(a) * r]); }
      pause(plan, 0.05); stroke(plan, pts, s.speed || 260);
    }
    if (s.b) {
      const [x, y] = pt(s.at || [0.5, 0.25]), to = s.to ? pt(s.to) : [x, BH], d = Math.hypot(to[0] - x, to[1] - y) || 1;
      const ok = await page.evaluate(([k, x, y, ux, uy, to]) => {
        LF.G.b.slots = LF.G.b.slots.map(() => null);   // (their moves are the scene's: never short of a slot or cooling)
        if (k === 'shoot') return LF.shoot('b', x, y, ux, uy);
        if (k === 'ball') return LF.ball('b', x, y, ux, uy);
        if (k === 'crawl') return LF.crawl('b', x, y, [ux, uy]);
        if (k === 'bear') return LF.bear('b', x, y) && LF.send('b', ux, uy);
        if (k === 'frog') return LF.frog('b', x, y) && (to ? LF.lick('b', ux, uy) : true);
        if (k === 'well') return LF.well('b', x, y) && (to ? LF.roll('b', ux, uy) : true);
        if (k === 'laser') return LF.laser('b', x, y) && (to ? LF.aim('b', ux, uy) : true);
        return LF.cast('b', k, x, y);
      }, [s.b, x, y, (to[0] - x) / d, (to[1] - y) / d, !!s.to]);
      if (!ok) say(`  (their ${s.b} didn't go down at step ${si})`);
    }
    if (s.clear) await page.evaluate(seed => {   // the Sandbox's Clear (an empty board), keeping both health bars and the clock
      const G0 = LF.G, hp = [G0.p.hp, G0.b.hp], clock = G0.clock, aux = G0.aux;
      LF.reset(seed); const G = LF.G; G.p.hp = hp[0]; G.b.hp = hp[1]; G.clock = clock; window.__logN = 0;
      if (aux) G.aux = aux;        // (and the song: a new board would pick another, and the light show would play to that)
      LF.aux.vol = 0; LF.music.vol = 0;
    }, SEED);
    if (s.js) await page.evaluate(s.js);
  }
  if (SCENE && si >= SCENE.length && !plan.length && sceneEnd == null && waitTo <= f && !waitFor) sceneEnd = f;
}

// ---------- filming ----------
const FR = path.join(OUT, 'frames');
fs.rmSync(path.join(OUT, 'game.json'), {force: true});   // (unmarked until it is whole)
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
  if (SCENE) await scene(f);
  else if (!plan.length && f >= after && !endAt) {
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
      ...G.bears.filter(o => o.st !== 'gone' && o.st !== 'idle').map(o => ({k: 'bear', own: o.own, at: sc(o.x, o.y)})),
      ...(G.wells || []).filter(o => o.st !== 'gone' && o.st !== 'idle').map(o => ({k: 'well', own: o.own, at: sc(o.x, o.y)})),
      ...(G.octos || []).filter(o => o.st !== 'gone' && o.st !== 'idle').map(o => ({k: 'octo', own: o.own, at: sc(o.x, o.y)})),
      ...(G.puffs || []).filter(o => o.x != null).map(o => ({k: 'puff', own: o.own, at: sc(o.x, o.y)}))];
    const log = G.log.slice(window.__logN || 0); window.__logN = G.log.length;
    return {t: +G.t.toFixed(3), hp: [Math.round(G.p.hp), Math.round(G.b.hp)], max: [G.p.max, G.b.max], gate: +G.gate.toFixed(2), phase: G.phase, scr: LF.scr,
      cine: !!(window.LFCine && LFCine.busy),   // the winner's film is playing
      winner: G.winner || null, moving, log: log.map(e => Object.assign({}, e, e.x != null ? {at: sc(e.x, e.y)} : {}))};
  }, [finger, finger ? 1 : Math.max(0, fade / 6), 1000 / FPS, (f + 1) / FPS]);
  if (!finger && fade > 0) fade--;
  lastInfo = info;
  if (f % EVERY === 0) {
    const shot = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 92, clip: {x: 0, y: 0, width: VIEW.width, height: VIEW.height, scale: DSF}});
    fs.writeFileSync(path.join(FR, String(f).padStart(6, '0') + '.jpg'), Buffer.from(shot.data, 'base64'));
  }
  const {log, ...fr} = info;
  fr.finger = finger ? [finger.x, finger.y] : null;
  track.frames.push(fr);
  for (const e of log) track.events.push(Object.assign({f}, e));
  if (SCENE && sceneEnd != null && endAt == null) endAt = f + 1;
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
track.soft = [...new Set(soft)];
track.probe = await page.evaluate(() => window.__filmProbe ? window.__filmProbe() : undefined);   // (a scene's {"js"} can leave a report for the track)
fs.writeFileSync(path.join(OUT, 'track.json'), JSON.stringify(track));
fs.writeFileSync(path.join(OUT, 'game.json'), JSON.stringify({id: EVERY > 1 ? 'a quick look' : GAME.id, from: GAME.from, commit: GAME.commit}) + '\n');   // (last: footage is only ever marked once it is whole, and a quick look never is)
if (errors.length) say('Page errors:\n  ' + errors.slice(0, 8).join('\n  '));
await browser.close();
