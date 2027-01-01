// The clip factory (tools/content/README.md): turns a recipe (tools/content/recipes/*.json) into a finished vertical clip for
// TikTok, Reels and Shorts, from real footage of the game. For each recipe:
//   1. footage: a real ranked match, filmed headless (film.mjs) from the game as it is now on GitHub's main (game.mjs), kept in
//      clips/footage/seed-N and filmed again whenever the game on main has changed since
//   2. the cut: the countdown, the biggest moments of the match, the knockout and the winner's film, joined by hard cuts
//   3. the voice: the recipe's lines (voice.mjs: ElevenLabs, or the free backup voice), one after another
//   4. the words: a hook to open on, captions that follow the voice word by word, the logo to end on (cards.mjs)
//   5. the look: the footage a little brighter and richer, its lights with a soft glow (look)
//   6. the camera: a window into each frame that leans in on a finger drawing, on hits and on the knockout
//   7. the sound: the match's sound, the song the match had on Aux (a recipe's "song") laid under the whole clip (stopping for the
//      knockout, as the game's does), the voice over both with the rest ducked under it, loudness set for the apps (-14 LUFS)
// Writes clips/<name>.mp4, clips/<name>.txt (what to post with it) and clips/<name>.jpg (a cover).
// Usage: node tools/content/make.mjs [recipe ...] [--out DIR] [--engine kokoro|elevenlabs] [--refilm] [--here] [--as-filmed] [--plan]
//   --here: film this folder's own copy of the game instead of main's (to try a change before it is on main)
//   --as-filmed: cut the footage there is again, without looking for a newer game (only the words changed, minutes later)
//   --plan: only a staged clip's timing (and its voice): which words come late, how long each shot is. From its footage if that is
//     up to date, or a quick look at the scene (footage-quick: a picture in ten), so writing a scene takes seconds, not minutes
//   no recipe: every recipe in tools/content/recipes. A recipe is a path or a name in that folder.
// Needs ffmpeg, the browser the tests use, and the content Python (tools/content/setup.sh). Headless: no windows.
import path from 'path';
import os from 'os';
import fs from 'fs';
import { execFileSync, spawnSync } from 'child_process';
import { fileURLToPath } from 'url';
import { makeVoice, speechSpan } from './voice.mjs';
import { gameToFilm } from './game.mjs';
import { tightPlan, runFrames } from './tight.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const args = process.argv.slice(2), flag = f => args.includes('--' + f), opt = (f, d) => { const i = args.indexOf('--' + f); return i >= 0 ? args[i + 1] : d; };
const OUT = path.resolve(opt('out', path.join(root, 'clips'))), ENGINE = opt('engine', null);
const VENV = process.env.LF_CONTENT_VENV || path.join(os.homedir(), '.lab-fighters/content-venv');
const names = args.filter((a, i) => !a.startsWith('--') && !['--out', '--engine'].includes(args[i - 1]));
const RDIR = path.join(here, 'recipes');
const recipes = (names.length ? names : fs.readdirSync(RDIR).filter(f => f.endsWith('.json')).sort())
  .map(n => fs.existsSync(n) ? n : path.join(RDIR, n.endsWith('.json') ? n : n + '.json'));
fs.mkdirSync(OUT, {recursive: true});
if (!fs.existsSync(path.join(OUT, '.gitignore'))) fs.writeFileSync(path.join(OUT, '.gitignore'), '*\n');   // clips are big: never in git
const W = 1080, H = 1920;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

// how much each thing the game logs is worth to a highlight reel
const WORTH = {hit: e => (e.dmg >= 50 ? 4 : e.dmg >= 15 ? 2 : 0.4), boom: 2.5, burst: 3, ate: 3, block: 1.5, crack: 1.2, bearhit: 1.5, grab: 1.5, fling: 2, handblast: 2.5,
  crawlhit: 2, snap: 1.5, latch: 1, ionize: 1.5, shock: 2, beam: 1.5, reflect: 2};
const worth = e => { const w = WORTH[e.type]; return typeof w === 'function' ? w(e) : w || 0; };

// ---------- footage ----------
let GAME = null;                   // the game being filmed (game.mjs): main as it is now, fetched once a run
const game = () => GAME || (GAME = gameToFilm({root, keep: path.join(OUT, 'game'), here: flag('here')}));
const filmedFrom = dir => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'game.json'), 'utf8')).id; } catch (e) { return null; } };
function footage(R, name) {
  const F = R.footage || {}, seed = F.seed ?? 7, scene = F.scene ? JSON.stringify(F.scene) : null;
  let dir = path.join(OUT, 'footage', scene ? 'scene-' + name : 'seed-' + seed), sf = path.join(dir, 'scene.json'), wf = path.join(dir, 'with.json');
  const as = JSON.stringify({song: R.song || null, arena: R.arena || null, suit: R.suit || null}), plain = JSON.stringify({song: null, arena: null, suit: null});   // the recipe's song, arena and robot's look: in the picture too (the light show, the room)
  const isStale = () => scene && (!fs.existsSync(sf) || fs.readFileSync(sf, 'utf8') !== scene) || (fs.existsSync(wf) ? fs.readFileSync(wf, 'utf8') : plain) !== as;   // (a staged match is filmed again when its scene changes, any when its song, arena or look does)
  let stale = isStale(), quick = false;
  if (flag('plan') && (stale || !fs.existsSync(path.join(dir, 'track.json')))) {   // only the timing: a quick look is enough (a picture in ten, small), kept apart from the real footage
    dir = path.join(OUT, 'footage-quick', path.basename(dir)); sf = path.join(dir, 'scene.json'); wf = path.join(dir, 'with.json'); stale = isStale(); quick = true;
  }
  const asFilmed = !stale && (flag('as-filmed') || flag('plan')) && fs.existsSync(path.join(dir, 'track.json'));   // (words changed right after filming: the same footage, cut again)
  const old = !asFilmed && filmedFrom(dir) !== game().id;   // (and any footage of another game than the one on main now: never an old version of the game)
  if (flag('refilm') || stale || old || !fs.existsSync(path.join(dir, 'track.json'))) {
    console.log(`  filming ${scene ? 'the staged match' : `a match (seed ${seed})`}${old && fs.existsSync(path.join(dir, 'track.json')) ? ' again: the game has changed since' : ''}: a few minutes`);
    fs.mkdirSync(dir, {recursive: true}); if (scene) fs.writeFileSync(sf + '.new', scene);
    const r = spawnSync('node', [path.join(here, 'film.mjs'), '--out', dir, '--seed', String(seed), '--seconds', String(F.seconds || (scene ? 90 : 110)),
      '--dsf', String(quick ? 1.5 : F.dsf || (scene ? 4 : 2.5)), ...(quick ? ['--every', '10', '--quiet'] : []), ...(scene ? ['--scene', sf + '.new'] : []),
      ...(R.song ? ['--song', R.song] : []), ...(R.arena ? ['--arena', JSON.stringify(R.arena)] : []), ...(R.suit ? ['--suit', R.suit] : []), ...(GAME.from === 'here' ? ['--here'] : ['--game', GAME.dir])], {stdio: 'inherit'});   // (staged: sharp enough for close-ups)
    if (r.status) throw new Error('filming failed');
    if (scene) fs.renameSync(sf + '.new', sf);
    fs.writeFileSync(wf, as);
  }
  const T = JSON.parse(fs.readFileSync(path.join(dir, 'track.json'), 'utf8'));
  T.dir = dir; T.src = f => path.join(dir, 'frames', String(f).padStart(6, '0') + '.jpg');
  const won = (T.frames.find(f => f.winner) || {}).winner;
  if (won !== 'p' && !scene) console.log(`  NOTE: in this match (seed ${seed}) the bottom player ${won ? 'loses' : "doesn't win"}: pick another seed for an ad`);
  const lumFile = path.join(dir, 'lum.json');   // how bright each frame is (measured once): the fades around the winner's film are cut out
  if (!fs.existsSync(lumFile) || fs.statSync(lumFile).mtimeMs < fs.statSync(path.join(dir, 'track.json')).mtimeMs)
    spawnSync(path.join(VENV, 'bin/python'), [path.join(here, 'edit.py'), '--lum', dir], {stdio: 'inherit'});
  T.lum = JSON.parse(fs.readFileSync(lumFile, 'utf8'));
  const med = [...T.lum].sort((a, b) => a - b)[T.lum.length >> 1];
  T.dark = T.lum.map(l => l < med * 0.35); T.med = med;
  return T;
}

// ---------- the cut: [first frame, last frame, kind] ----------
function autoCut(T, R) {
  const S = T.fps, N = T.frames.length, len = (R.length || 26) - (R.end === false ? 0 : 2.6);
  const ev = T.events, gate = (ev.find(e => e.type === 'gate') || {}).f, ko = T.frames.findIndex(f => f.phase === 'ko');
  const segs = [];
  if (gate != null) segs.push([Math.max(0, gate - Math.round(2.7 * S)), gate + Math.round(0.9 * S), 'intro']);
  let koSeg = null, vic = null;
  if (ko > 0) {
    let e = ko; while (e < Math.min(N - 1, ko + Math.round(2.9 * S)) && !T.dark[e + 1]) e++;   // the knockout, till the screen goes dark
    koSeg = [ko - Math.round(2.4 * S), Math.max(ko + S, e - 2), 'ko'];
    const film = T.frames.map((fr, i) => fr.cine ? i : -1).filter(i => i > ko);   // the winner's film: its last moments, where the name and WINS land
    if (film.length > S) {
      let z = film[film.length - 1], d = z;   // it ends in a fade to black: stop where that fade starts
      for (let k = z - Math.round(1.5 * S); k <= z; k++) if (T.lum[k] < T.lum[d]) d = k;
      if (T.dark[d]) { z = d; while (z > film[0] + S && T.lum[z] < 0.92 * T.lum[z - 3]) z--; z -= 2; }
      let a = film[0]; while (a < z && T.dark[a]) a++;   // (and it begins in the logo's wipe)
      vic = [Math.max(a + 2, z - Math.round(3.4 * S)), z, 'win'];
    }
    else {                       // (footage from before the film was noted: after the dark fade)
      let f = ko + Math.round(1.5 * S);
      while (f < N - 1 && !T.dark[f]) f++;
      while (f < N - 1 && T.dark[f]) f++;
      if (f < N - S) vic = [f + 2, Math.min(N - 1, f + Math.round(3.3 * S)), 'win'];
    }
  }
  // shots the script asks for: a line with "show": a card is said over the shot where that card is drawn (in the script's order)
  const shows = [];
  for (const k of R.shows || []) {
    const drawn = ev.filter(e => e.own === 'p' && (e.type === k || e.type === 'stage' && e.el === k) && e.f > (gate || 0) - S && (ko < 0 || e.f < ko - S * 2.6))
      .map(e => ({a: e.f - Math.round(1.1 * S), b: e.f + Math.round(2.4 * S)}))
      .filter(w => !shows.concat(segs).some(x => w.a < (x[1] ?? x.b) + S * 0.4 && w.b > (x[0] ?? x.a) - S * 0.4))
      .map(w => Object.assign(w, {score: ev.filter(x => x.f >= w.a && x.f <= w.b).reduce((t, x) => t + worth(x), 0)})).sort((x, y) => y.score - x.score);
    if (drawn[0]) shows.push([drawn[0].a, drawn[0].b, 'show:' + k]); else console.log(`  (no shot of a ${k} being drawn in this match)`);
  }
  const fixed = segs.concat(shows, koSeg ? [koSeg] : [], vic ? [vic] : []);
  const used = s => fixed.concat(segs.filter(x => x[2] === 'action')).some(([a, b]) => s[0] < b + S * 0.4 && s[1] > a - S * 0.4);
  let left = len - fixed.reduce((t, [a, b]) => t + (b - a + 1) / S, 0);
  if (shows.length && !R.fill) left = 0;   // the script's own shots are the clip (fill: true adds the best of the rest too)
  const cands = ev.filter(e => worth(e) >= 2 && e.f > (gate || 0) + S * 0.9 && (ko < 0 || e.f < ko - S * 2.6)).map(e => {
    const a = e.f - Math.round(1.6 * S), b = e.f + Math.round(1.7 * S);
    return {a, b, score: ev.filter(x => x.f >= a && x.f <= b).reduce((t, x) => t + worth(x), 0) + (T.frames.slice(a, b).some(fr => fr.finger) ? 1.5 : 0)};
  }).sort((x, y) => y.score - x.score);
  for (const c of cands) {
    if (left < 2.5) break;
    if (used([c.a, c.b])) continue;
    segs.push([c.a, c.b, 'action']); left -= (c.b - c.a + 1) / S;
  }
  const byTime = (x, y) => x[0] - y[0];
  return [...segs.filter(x => x[2] === 'intro'), ...shows, ...segs.filter(x => x[2] === 'action').sort(byTime), ...(koSeg ? [koSeg] : []), ...(vic ? [vic] : [])];
}

// ---------- a staged match's cut: one shot per scene mark, as long as its action and its words need ----------
// R.shots: [{mark, voice: line | [lines], tag, cam: {at: [x, y] of the frame, zoom, push}, after, min, len}], a line {text, on: event, own, lead}
// is said as that event happens in the shot (its first); R.outro: a line said over the end card.
const KEY = new Set(['hit', 'block', 'ate', 'dissolve', 'grab', 'fling', 'land', 'boom', 'burst', 'crack', 'bearhit', 'handblast', 'crawlhit', 'gate',
  'eat', 'froggone', 'rebound', 'reflect', 'wellhit',   // (a Croaker's meals and its end, a bomb's bank off a side, a beam off a mirror, a shot on an 8 Ball)
  'slurp', 'wax', 'ignite', 'cellblow', 'puffboom', 'hop', 'duplicate', 'equip', 'elyhit', 'octotake', 'octoout', 'octocopy', 'refract', 'grown']);   // (what the newer constructs do)
async function stagedCut(T, R) {
  const S = T.fps, N = T.frames.length, marks = T.events.filter(e => e.type === 'mark'), lines = [];
  R.shots.forEach((sh, k) => [].concat(sh.voice || []).forEach(l => lines.push(Object.assign({}, typeof l === 'string' ? {text: l} : l, {shot: k}))));
  if (R.outro) lines.push({text: R.outro, outro: true});
  const vo = await makeVoice(lines.map(l => l.text), {cache: path.join(OUT, 'cache', 'voice'), engine: ENGINE, voice: R.voice_id});
  if (R.tight !== false) {         // cut like a Short, no pauses (tight.mjs); "tight": false for the older cut below, where the words wait for the action
    for (const v of vo) v.span = speechSpan(v.file);   // (where its sound starts and ends: a laugh before the first word is sound too)
    const P = tightPlan(T, R, lines, vo, KEY);
    for (const [where, s] of P.waits) if (s > 0.25) console.log(`  (the words wait ${s.toFixed(1)} s at ${where}: shorten what's before it, or say more)`);
    for (const [where, s] of P.lates) if (s > 0.15) console.log(`  (the words come ${s.toFixed(1)} s late at ${where}: say less before it, or wait longer in the scene)`);
    return {lines, vo, segs: P.segs, cursor: P.cursor, tight: true};
  }
  const segs = []; let clip = 0, cursor = R.voice_start ?? 0.25;
  R.shots.forEach((sh, k) => {
    const m = marks.find(e => e.name === sh.mark); if (!m) throw new Error(`no "${sh.mark}" in the footage: film it again (--refilm)`);
    const a = m.f + Math.round((sh.skip || 0) * S), next = marks.find(e => e.f > m.f), lim = (next ? next.f : N) - 1;
    const key = T.events.filter(e => e.f >= a && e.f <= lim && KEY.has(e.type));
    let said = 0;
    vo.forEach((v, i) => {
      const L = lines[i]; if (L.shot !== k) return;
      let want = clip + 0.12;
      if (L.on) { const e = T.events.find(e => e.f >= a && e.f <= lim && e.type === L.on && (!L.own || e.own === L.own)); if (e) want = clip + (e.f - a) / S - (L.lead ?? 0.05); else console.log(`  (no ${L.on} in the ${sh.mark} shot)`); }
      v.start = Math.max(cursor, want); cursor = v.start + v.dur + (L.gap ?? 0.1); said = Math.max(said, cursor - clip);
    });
    const act = key.length ? (key[key.length - 1].f - a) / S + (sh.after ?? 0.9) : 0;
    const len = Math.min(sh.len ?? Math.max(act, said + 0.2, sh.min ?? 1.2), (lim - a + 1) / S);
    if (said + 0.2 > len + 0.05) console.log(`  (the ${sh.mark} shot's words run ${(said + 0.2 - len).toFixed(1)} s into the next: shorten them, or wait longer in the scene)`);
    const b = a + Math.round(len * S) - 1;
    segs.push([a, b, sh.mark, Object.assign({}, sh.cam || {}), sh]);
    clip += (b - a + 1) / S;
  });
  return {lines, vo, segs, cursor};
}

// ---------- the camera: for each frame of a segment, the window into it ----------
// (in the filmed frame's pixels, which may be sharper than the clip's: T.w x T.h)
const framesOf = sg => sg[5] ? sg[5].flatMap(runFrames) : Array.from({length: sg[1] - sg[0] + 1}, (_, i) => sg[0] + i);   // (a tight shot's runs, or every frame)
function camera(T, sg) {
  const [a, b, kind, cam] = sg, fl = framesOf(sg);
  const FW = T.w || W, FH = T.h || H, d = T.dsf;
  const box = (z, cx, cy) => { const w = FW / z, h = FH / z; return [clamp(cx - w / 2, 0, FW - w), clamp(cy - h / 2, 0, FH - h), w, h].map(v => +v.toFixed(2)); };
  if (cam) {                       // a staged shot: steady, pushing in slowly. at: where (fractions of the frame); to: {at, zoom} it moves to
    const z0 = cam.zoom ?? 1.06, push = cam.push ?? 0.03, at = cam.at || [0.5, 0.5], to = cam.to || null, out = [], n = Math.max(1, fl.length - 1);
    let tgt = null;
    if (cam.follow) {              // or after what's happening (the finger drawing, what's moving, where things land), gliding
      let last = [at[0] * FW, at[1] * FH];
      tgt = [];
      for (const f of fl) {
        const fr = T.frames[f], pts = fr.moving.map(m => m.at).concat(fr.finger ? [fr.finger, fr.finger] : []).filter(p => p && p[0] != null && p[1] != null);
        for (const e of T.events) if (e.at && e.at[0] != null && e.at[1] != null && f >= e.f && f < e.f + T.fps * 0.8 && KEY.has(e.type)) pts.push(e.at, e.at);
        if (pts.length) last = [pts.reduce((t, p) => t + p[0], 0) / pts.length * d, pts.reduce((t, p) => t + p[1], 0) / pts.length * d + (cam.lead || 0) * FH];
        tgt.push(last.slice());
      }
      const k = 0.035;             // (both ways: it sets off before things move, and never jerks)
      for (let i = 1; i < tgt.length; i++) for (let j = 0; j < 2; j++) tgt[i][j] = tgt[i - 1][j] + (tgt[i][j] - tgt[i - 1][j]) * k;
      for (let i = tgt.length - 2; i >= 0; i--) for (let j = 0; j < 2; j++) tgt[i][j] = tgt[i + 1][j] + (tgt[i][j] - tgt[i + 1][j]) * k;
    }
    fl.forEach((f, i) => {
      const u = i / n, s = u * u * (3 - 2 * u);
      let z = z0, cx = at[0] * FW, cy = at[1] * FH;
      if (to) { z = z0 + ((to.zoom ?? z0) - z0) * s; cx += ((to.at || at)[0] * FW - cx) * s; cy += ((to.at || at)[1] * FH - cy) * s; }
      if (tgt) [cx, cy] = tgt[i];
      out.push(box(z * (1 + push * u), cx, cy));
    });
    return out;
  }
  const S = T.fps, dd = W / (FW / d), rob = T.robots || {p: [216, 670], b: [216, 150]};
  const still = kind === 'intro' || kind === 'win';
  const tgt = [];
  for (const f of fl) {
    const fr = T.frames[f];
    let z = 1, cx = W / 2, cy = H / 2;
    if (!still) {
      const mine = fr.moving.filter(m => m.own === 'p'), all = fr.moving;
      if (fr.finger) { z = 1.24; cx = fr.finger[0] * dd; cy = fr.finger[1] * dd - 120; }
      else if (all.length) {
        const m = (mine.length ? mine : all).slice(-1)[0];
        z = 1.1; cx = W / 2 + (m.at[0] * dd - W / 2) * 0.5; cy = m.at[1] * dd;
      }
      let best = null;   // a hit, a blast, a bite close by in time: lean in on it
      for (const e of T.events) {
        if (Math.abs(e.f - f) > S * 0.45 || worth(e) < 2) continue;
        const at = e.type === 'hit' || e.type === 'crawlhit' && !e.at ? rob[e.target === 'p' ? 'p' : 'b'] : e.at && e.at[0] != null && (e.at[0] || e.at[1]) ? e.at : null;
        if (!at) continue;
        const k = 1 - Math.abs(e.f - f) / (S * 0.45);
        if (!best || k * worth(e) > best.k) best = {k: k * worth(e), at, w: k};
      }
      if (best) { const w = Math.min(1, best.w * 1.4); z = z + (1.3 - z) * w; cx = cx + (best.at[0] * dd - cx) * w; cy = cy + (best.at[1] * dd - cy) * w; }
      if (kind === 'ko' && f >= T.frames.findIndex(x => x.phase === 'ko')) { z = 1; cx = W / 2; cy = H / 2; }   // the knockout's words fill the screen: all of it
    }
    tgt.push([z, cx * FW / W, cy * FH / H]);
  }
  const k = 0.07, s = tgt.map(v => v.slice());   // smoothed both ways, so it moves before things happen, not after
  for (let i = 1; i < s.length; i++) for (let j = 0; j < 3; j++) s[i][j] = s[i - 1][j] + (s[i][j] - s[i - 1][j]) * k;
  for (let i = s.length - 2; i >= 0; i--) for (let j = 0; j < 3; j++) s[i][j] = s[i + 1][j] + (s[i][j] - s[i + 1][j]) * k;
  return s.map(([z, cx, cy]) => box(z, cx, cy));
}

// ---------- the song on Aux, from the game's own file (the game filmed: main's) ----------
function song(id) {
  const file = path.join(game().dir, 'js/songs', id + '.js'); if (!fs.existsSync(file)) return null;
  const w = {dispatchEvent: () => true}; new Function('window', fs.readFileSync(file, 'utf8'))(w);   // (the file tells the page it has loaded)
  const S = w.LF_SONGS[id], mp3 = path.join(OUT, 'cache', `song-${id}-${game().id}.mp3`);   // (a song made again in the game is a new file here)
  if (!fs.existsSync(mp3)) { fs.mkdirSync(path.dirname(mp3), {recursive: true}); fs.writeFileSync(mp3, Buffer.from(S.src.slice(S.src.indexOf(',') + 1), 'base64')); }
  return {file: mp3, drop: S.t0 + (S.drop - 1) * 4 * 60 / S.bpm, name: S.name};
}

// ---------- one clip ----------
// The opening (recipes/parts/opening.json) introduces the game before a recipe's own story: its name, one on one against real
// players, you draw your cards, a star to hit them and a wall against theirs (the owner, 2026-12-21: "introduce the game", "I don't
// get any context"). A recipe's "opening": "always" puts it first; "both" makes the clip twice, NAME.mp4 jumping straight in and
// NAME-intro.mp4 with the opening, to see which keeps people watching (the owner, the same day). With it, the recipe's scene
// steps up to its {"story": true} (its own short intro) and its shots before the story's first mark are left out.
// Not the same one every time (the owner, 2026-12-22: "the intro every time says the same thing and that gets repetitive"): a recipe's
// "opener": {"part": a file in recipes/parts, "say": {mark: its voice, ...}} picks which opening it has and says it in its own words.
function versions(R0, name) {
  if (!R0.opening) return [[R0, name]];
  const O = JSON.parse(fs.readFileSync(path.join(RDIR, 'parts', ((R0.opener || {}).part || 'opening') + '.json'), 'utf8')), say = (R0.opener || {}).say || {};
  for (const k in say) if (!O.shots.some(s => s.mark === k)) throw new Error(`the opening has no "${k}" shot to say that over (it has ${O.shots.map(s => s.mark).join(', ')})`);
  O.shots = O.shots.map(s => say[s.mark] ? Object.assign({}, s, {voice: say[s.mark]}) : s);
  const sc = R0.footage.scene, rest = sc.slice(sc.findIndex(s => s.story) + 1);
  const first = (rest.find(s => s.mark) || {}).mark, j = Math.max(0, R0.shots.findIndex(s => s.mark === first));
  const withIt = Object.assign({}, R0, {footage: Object.assign({}, R0.footage, {scene: O.scene.concat(rest)}), shots: O.shots.concat(R0.shots.slice(j))});
  return R0.opening === 'both' ? [[R0, name], [withIt, name + '-intro']] : [[withIt, name]];
}
async function make(file) {
  const R0 = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [R, name] of versions(R0, R0.name || path.basename(file, '.json'))) await clip(R, name);
}
async function clip(R, name) {
  console.log(`${name}`);
  const T = footage(R, name), S = T.fps;
  let lines = (R.voice || []).map(l => typeof l === 'string' ? {text: l} : l), segs, vo = null, said = 0, tight = false;
  if (R.shots) ({lines, vo, segs, cursor: said, tight = false} = await stagedCut(T, R));
  else {
    R.shows = lines.filter(l => l.show).map(l => l.show);
    segs = Array.isArray(R.cut) ? R.cut.map(([a, b, k]) => [Math.round(a * S), Math.round(b * S), k || 'action']) : autoCut(T, R);
  }
  if (R.shots && flag('plan')) {
    let t = 0;
    segs.forEach((sg, k) => {
      const n = framesOf(sg).length / S; console.log(`  ${t.toFixed(1)} s  ${sg[2]}, ${n.toFixed(1)} s`); t += n;
      vo.forEach((v, i) => { if (lines[i].shot === k) console.log(`      ${v.start.toFixed(1)}-${(v.start + v.dur).toFixed(1)}  ${lines[i].text}${lines[i].on ? `  (on ${lines[i].on})` : ''}`); });
    });
    return console.log(`  ${t.toFixed(1)} s, then the end card`);
  }
  const work = path.join(OUT, 'cache', 'work-' + name);
  fs.rmSync(work, {recursive: true, force: true}); fs.mkdirSync(work, {recursive: true});

  // the frames, and where things land in the clip
  const frames = [], at = {}, cuts = [], gateF = (T.events.find(e => e.type === 'gate') || {}).f;
  for (const sg of segs) {
    const cam = camera(T, sg);
    cuts.push(frames.length);
    framesOf(sg).forEach((f, i) => {
      if (!(sg[2] in at)) at[sg[2]] = frames.length / S;
      if (T.frames[f].phase === 'ko' && at._koHit == null) at._koHit = frames.length / S;
      if (gateF != null && f >= gateF && f <= gateF + 3 && at._go == null) at._go = frames.length / S;   // (a sped-up run may step over it; _go, _koHit: a shot may be named "go")
      frames.push({src: T.src(f), crop: cam[i], ov: []});
    });
  }
  const outro = vo ? vo.find((v, i) => lines[i].outro) : null;   // (a staged cut's last line is said over the end card: it stays till it's done)
  const body = frames.length / S, endLen = R.end === false ? 0 : Math.max(2.6, outro ? outro.dur + 0.3 + 0.5 : 0);
  for (let i = 0, n = Math.round(endLen * S), last = frames[frames.length - 1]; i < n; i++) frames.push({src: last.src, crop: last.crop, ov: [], dim: Math.min(0.5, i / 12)});
  const dur = frames.length / S;

  // the voice, line after line: {"show": card} waits for its shot, {"at": "ko"} leads into the knockout (done before the announcer)
  let t = R.voice_start ?? 0.3;
  if (vo) { t = said; vo.forEach((v, i) => {   // (tight: its words start as the end card comes, right after the last line's)
    const w0 = tight && v.words.length ? v.words[0].a : 0;
    if (lines[i].outro) { v.start = Math.max(t - w0, body + (tight ? 0.1 : 0.3) - w0, 0); t = v.start + v.dur; }
  }); }   // (a staged cut has placed its lines: only the end card's is left)
  else vo = lines.length ? await makeVoice(lines.map(l => l.text), {cache: path.join(OUT, 'cache', 'voice'), engine: ENGINE, voice: R.voice_id}) : [];
  if (!R.shots) vo.forEach((v, i) => {
    const L = lines[i], want = L.at === 'ko' ? (at.ko ?? t) + 0.1 : typeof L.at === 'number' ? L.at : L.show && at['show:' + L.show] != null ? at['show:' + L.show] + 0.15 : t;
    v.start = Math.max(t, want); t = v.start + v.dur + (lines[i].gap ?? 0.12);
  });
  if (t > dur) console.log(`  the voice runs ${(t - dur).toFixed(1)} s past the end: shorten the lines or lengthen the clip ("length")`);

  // the words: captions in groups of up to three words, the one being said in lime
  const cards = [], show = [];   // show: [card, from, to, how]
  const words = vo.flatMap(v => { v.words = v.words.map(w => ({w: w.w, a: v.start + w.a, b: v.start + w.b, line: v})); return v.words; });
  const groups = [];
  for (const w of words) {
    const g = groups[groups.length - 1], txt = g ? g.map(x => x.w).join(' ') + ' ' + w.w : w.w;
    const lastShort = g && w === w.line.words[w.line.words.length - 1] && w.w.replace(/[^\w']/g, '').length <= 5 && txt.length <= 23;   // (a short last word isn't left alone)
    if (!g || g.length >= 3 && !lastShort || txt.length > 18 && !lastShort || /[.,!?;:]$/.test(g[g.length - 1].w) || g[0].line !== w.line) groups.push([w]); else g.push(w);
  }
  groups.forEach((g, k) => {   // (a group comes 0.04 s before its first word, and the one before it goes just then)
    const end = Math.min(groups[k + 1] ? groups[k + 1][0].a - 0.04 : Infinity, g[g.length - 1].b + 0.45, g[0].line.start + g[0].line.dur + 0.3);
    const clean = g.map(w => w.w.replace(/[.,!?;:"]+$/, '').replace(/^"/, ''));
    g.forEach((w, i) => {
      const id = `cap${k}_${i}`; cards.push({id, kind: 'caption', words: clean, hi: i});
      show.push([id, i ? w.a : g[0].a - 0.04, g[i + 1] ? g[i + 1].a : end, i ? 'cut' : 'pop', H * (R.caption_y || 0.37)]);
    });
  });
  if (R.hook) { cards.push({id: 'hook', kind: 'hook', text: R.hook}); show.push(['hook', 0.04, R.hook_s || 2.4, 'pop', H * 0.215]); }
  if (R.shots) segs.forEach((sg, k) => {   // each staged shot's card: its letter and its name, for as long as the shot
    const sh = sg[4], a = at[sg[2]], b = k + 1 < segs.length ? at[segs[k + 1][2]] : body;
    if (sh.card) { cards.push({id: 'card' + k, kind: 'card', of: sh.card.of, w: sh.card.w}); show.push(['card' + k, a + (sh.card.after ?? 0.1), b - 0.04, 'pop', H * sh.card.at[1], W * sh.card.at[0]]); }   // (its card beside it)
    if (!sh.tag) return;
    cards.push({id: 'shot' + k, kind: 'tag', text: sh.tag}); show.push(['shot' + k, a + 0.08, b - 0.04, 'pop', H * (sh.tag_y ?? 0.13)]);
  });
  for (const [i, g] of (R.tags || []).entries()) { cards.push({id: 'tag' + i, kind: 'tag', text: g.text}); show.push(['tag' + i, g.at, g.at + (g.s || 1.6), 'pop', H * (g.y || 0.6)]); }
  if (endLen) { cards.push({id: 'end', kind: 'end', title: R.cta || 'Coming soon to iPhone', sub: R.handle || '@anythstudios'}); show.push(['end', body + 0.15, dur + 1, 'end', H / 2]); }
  fs.writeFileSync(path.join(work, 'cards-spec.json'), JSON.stringify({cards}));
  execFileSync('node', [path.join(here, 'cards.mjs'), path.join(work, 'cards-spec.json'), path.join(work, 'cards'), game().dir], {stdio: ['ignore', 'ignore', 'inherit']});   // (the game's own logo and type, as on main)
  const boxes = JSON.parse(fs.readFileSync(path.join(work, 'cards', 'cards.json'), 'utf8'));
  frames.forEach((fr, i) => {
    const tt = i / S;
    for (const [id, a, b, how, y, x] of show) {
      if (tt < a || tt >= b) continue;
      const u = (tt - a) * S, outA = Math.min(1, (b - tt) * S / 4);   // frames since it came; a short fade as it goes
      let alpha = 1, scale = 1;
      if (how === 'pop') { alpha = Math.min(1, u / 3) * (id === 'hook' ? outA : 1); scale = 1 + 0.22 * (1 - ease(u / 6)); }
      if (how === 'end') { alpha = Math.min(1, u / 9); scale = 1.06 - 0.06 * ease(u / 40); }
      fr.ov.push([id, +alpha.toFixed(3), +scale.toFixed(4), x ?? boxes[id].x + boxes[id].w / 2, how === 'end' ? H / 2 : y]);
    }
  });

  // the sound
  const inputs = ['-i', path.join(T.dir, 'game.wav')], parts = [];
  const pieces = segs.flatMap(sg => sg[5] ? sg[5].map(r => [r.f0, r.f1, r.speed, r.n]) : [[sg[0], sg[1] + 1, 1, sg[1] - sg[0] + 1]]);
  pieces.forEach(([f0, f1, sp, n], i) => {
    const len = n / S, tempo = Math.abs(sp - 1) > 0.01 ? `atempo=${sp},` : '';
    parts.push(`[1:a]atrim=start=${(f0 / S).toFixed(4)}:end=${(f1 / S).toFixed(4)},asetpts=PTS-STARTPTS,${tempo}apad=whole_dur=${len.toFixed(4)},atrim=end=${len.toFixed(4)},afade=t=in:d=0.008,afade=t=out:st=${Math.max(0, len - 0.012).toFixed(4)}:d=0.012[g${i}]`);
  });
  parts.push(`${pieces.map((_, i) => `[g${i}]`).join('')}concat=n=${pieces.length}:v=0:a=1,apad=whole_dur=${dur.toFixed(3)}[game]`);
  const sg = R.music !== false && T.song ? song(T.song) : null;
  if (sg) {
    inputs.push('-i', sg.file);
    const k = inputs.length / 2, dropAt = at._go ?? 0.6, ss = sg.drop - dropAt, koT = at._koHit != null ? at._koHit + 0.05 : 1e9;
    const lead = ss < 0 ? `adelay=${Math.round(-ss * 1000)}|${Math.round(-ss * 1000)},` : '';
    parts.push(`[${k}:a]atrim=start=${Math.max(0, ss).toFixed(3)},asetpts=PTS-STARTPTS,${lead}volume=${R.music_vol ?? 0.42},` +
      `volume='if(between(t,${koT.toFixed(3)},${(body + 0.05).toFixed(3)}),0,1)':eval=frame,afade=t=out:st=${(dur - 0.7).toFixed(3)}:d=0.7,apad=whole_dur=${dur.toFixed(3)},atrim=end=${dur.toFixed(3)}[mus]`);
  }
  if (vo.length) {
    vo.forEach((v, i) => { inputs.push('-i', v.file); const k = inputs.length / 2, ms = Math.round(v.start * 1000); parts.push(`[${k}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${R.voice_vol ?? 1.4},adelay=${ms}|${ms}[v${i}]`); });
    parts.push(`${vo.map((_, i) => `[v${i}]`).join('')}amix=inputs=${vo.length}:normalize=0:duration=longest,apad=whole_dur=${dur.toFixed(3)},asplit=3[vo1][vo2][vo3]`);
    parts.push(`[game][vo1]sidechaincompress=threshold=0.015:ratio=7:attack=12:release=320[duck]`);
    // the song gives way to the voice far less than the game's sound does, so each clip's song is heard all through it (the owner,
    // 2026-12-22: different songs "to show the variety"): about 13 LU under the voice while it talks
    parts.push(sg ? `[mus][vo3]sidechaincompress=threshold=0.015:ratio=2.3:attack=20:release=260[song]` : `[vo3]volume=0[song]`);
    parts.push(`[duck][song][vo2]amix=inputs=3:normalize=0,atrim=end=${dur.toFixed(3)},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`);
  } else parts.push(`${sg ? '[game][mus]amix=inputs=2:normalize=0,' : '[game]'}atrim=end=${dur.toFixed(3)},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`);
  const out = path.join(OUT, name + '.mp4');
  const plan = {fps: S, w: W, h: H, out, look: R.look === false ? null : look(T), cards: Object.fromEntries(Object.entries(boxes)), frames: frames.map(({src, crop, ov, dim}) => ({src, crop, ov, dim})),
    audio: {inputs: inputs.map((x, i) => x), filter: parts.join(';'), map: '[aout]'}};
  fs.writeFileSync(path.join(work, 'plan.json'), JSON.stringify(plan));
  console.log(`  ${segs.length} shots, ${dur.toFixed(1)} s, ${vo.length} voice lines (${vo[0] ? vo[0].engine : 'no voice'}), music: ${sg ? sg.name : 'none'}`);
  const r = spawnSync(path.join(VENV, 'bin/python'), [path.join(here, 'edit.py'), path.join(work, 'plan.json')], {stdio: ['ignore', 'ignore', 'inherit']});
  if (r.status) throw new Error('the editor failed');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.min(1.2, dur / 2)), '-i', out, '-frames:v', '1', '-q:v', '3', path.join(OUT, name + '.jpg')]);
  const ai = vo.length ? '\n\n(When posting: turn on the app\'s "AI-generated" label. The voiceover is made by AI.)' : '';
  fs.writeFileSync(path.join(OUT, name + '.txt'), (R.post || '') + ai + '\n');
  fs.rmSync(work, {recursive: true, force: true});
  const rel = path.relative(process.cwd(), out); console.log(`  -> ${rel.startsWith("..") ? out : rel}`);
}

// the picture's look (edit.py): the footage a little brighter, its colours richer, a soft glow round its lights (the owner, 2026-12-22:
// "brighten it up... make it a little more aesthetic"). A dark arena is lifted more than a light one: by how bright its footage is.
// Only the footage, never the words. "look": false in a recipe leaves it as filmed.
function look(T) {
  const dark = clamp((120 - T.med) / 50, 0, 1), mix = (a, b) => +(a + (b - a) * dark).toFixed(3);   // 0: a light arena, 1: a dark one
  return {gamma: mix(1, 0.77), contrast: mix(0.4, 0.3), sat: mix(1.22, 1.17), glow: mix(0.14, 0.32), at: Math.round(mix(196, 150))};
}

let bad = 0;
for (const r of recipes) { try { await make(r); } catch (e) { bad++; console.log(`  FAILED: ${e.message}`); } }
process.exit(bad ? 1 : 0);
