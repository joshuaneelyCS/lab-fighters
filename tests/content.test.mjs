// Headless checks for the clip factory (tools/content): a short real match is filmed at full phone size with its sound
// recorded in step (film.mjs), the words are drawn in the game's type (cards.mjs), and the free voice makes a line with
// word timings (voice.mjs, when the factory's Python is set up). Chrome's headless shell, no windows.
// Usage: node tests/content.test.mjs [keepDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { spawn, spawnSync, execFileSync } from 'child_process';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '..'), T = path.join(root, 'tools/content');
const dir = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'lf-content-'));
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };

// 1. four seconds of a ranked match: the countdown is on (--here: this copy of the game, the one under test, not main's)
const film = spawnSync('node', [path.join(T, 'film.mjs'), '--out', path.join(dir, 'film'), '--seconds', '4', '--seed', '3', '--here', '--quiet'], {encoding: 'utf8'});
check('the film runs', film.status === 0, (film.stderr || '').slice(-400));
const track = fs.existsSync(path.join(dir, 'film/track.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'film/track.json'), 'utf8')) : null;
const frames = fs.existsSync(path.join(dir, 'film/frames')) ? fs.readdirSync(path.join(dir, 'film/frames')).length : 0;
check('every frame is kept (60 a second)', frames === 240 && track && track.frames.length === 240, {frames});
const size = frames ? execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path.join(dir, 'film/frames/000100.jpg')]).toString().trim() : '';
check('frames are 1080x1920', size === '1080,1920', size);
check('the match is in the arena, the striped wall up and counting down', track && track.frames.every(f => f.scr === 'arena') && track.frames[0].gate > 4 && track.frames[239].gate < track.frames[0].gate - 3.5,
  track && [track.frames[0].gate, track.frames[239].gate]);
check('its clock moved a frame at a time', track && Math.abs(track.frames[239].t - track.frames[0].t - 239 / 60) < 0.05, track && [track.frames[0].t, track.frames[239].t]);
check('the game log came with it (the countdown beeps)', track && track.events.some(e => e.type === 'count'), track && track.events.map(e => e.type).slice(0, 8));
check('the page had no errors', track && !track.errors.length, track && track.errors.slice(0, 3));
const made = fs.existsSync(path.join(dir, 'film/game.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'film/game.json'), 'utf8')) : null;
check('the footage says which game it was filmed from (so footage of an older game is filmed again)', made && made.from === 'here' && /^here-[0-9a-f]{16}$/.test(made.id), made);
let dur = 0, peak = -200;
if (fs.existsSync(path.join(dir, 'film/game.wav'))) {
  dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(dir, 'film/game.wav')]).toString().trim();
  const vd = spawnSync('ffmpeg', ['-hide_banner', '-i', path.join(dir, 'film/game.wav'), '-af', 'volumedetect', '-f', 'null', '-'], {encoding: 'utf8'}).stderr;
  peak = +((vd.match(/max_volume: (-?[\d.]+) dB/) || [])[1] ?? -200);
}
check('the sound is as long as the film', Math.abs(dur - 4) < 0.05, dur);
check('the sound has the countdown in it', peak > -30, peak + ' dB');

// 1b. a staged match, filmed sharp: the bot off, their wall placed by the scene, marks where the shots start
const probe = "window.__osc = 0; const so = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { __osc++; return so.apply(this, a); }; " +
  "window.__filmProbe = () => ({osc: __osc, arena: LF.arenaKit().on && LF.room === 'home' && LF.arenaKit().id, rec: Object.values(LF.smpN).reduce((a, b) => a + b, 0)})";
fs.writeFileSync(path.join(dir, 'scene.json'), JSON.stringify([{js: probe}, {mark: 'a'}, {b: 'wall', at: [0.5, 0.3]}, {b: 'crawl', at: [0.5, 0.35], to: [0.5, 1]}, {wait: 0.6}, {mark: '_end'}]));
const st = spawnSync('node', [path.join(T, 'film.mjs'), '--out', path.join(dir, 'stage'), '--seconds', '6', '--seed', '3', '--dsf', '4', '--scene', path.join(dir, 'scene.json'), '--here', '--quiet'], {encoding: 'utf8'});
const tr = fs.existsSync(path.join(dir, 'stage/track.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'stage/track.json'), 'utf8')) : null;
check('a staged match films', st.status === 0 && tr, (st.stderr || st.stdout || '').slice(-300));
const marks = tr ? tr.events.filter(e => e.type === 'mark').map(e => e.name) : [];
check('its marks are in the footage, and it stops when the scene is done', marks.join() === 'a,_end' && tr.frames.length < 60, {marks, frames: tr && tr.frames.length});
check('their wall went down where the scene put it', tr && tr.events.some(e => e.type === 'wall' && e.own === 'b'), tr && tr.events.map(e => e.type));
const big = tr ? execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path.join(dir, 'stage/frames/000010.jpg')]).toString().trim() : '';
check('filmed sharp for close-ups (1728x3072)', big === '1728,3072', big);
check('the game\'s own limits on sharpness were all lifted for it (close-ups stay crisp: film.mjs still knows them)', tr && Array.isArray(tr.soft) && !tr.soft.length, tr && tr.soft);
check('in your own 3D arena (the classic lab), with only the owner\'s recordings (no tones made in code)', tr && tr.probe && tr.probe.arena === 'lab' && tr.probe.osc === 0 && tr.probe.rec > 0, tr && tr.probe);

// 1c. the newer cards, drawn and used by a finger as a person would: each letter read as its card, each swipe doing its thing
const KIT = [{wait: 'go'}, {p: 'draw', card: 'battery', at: [0.1, 0.83]}, {wait: 0.7}, {p: 'draw', card: 'laser', at: [0.22, 0.76]}, {wait: 0.7},
  {p: 'flick', of: 'laser', to: [0.5, 0.8222]}, {wait: 0.4}, {p: 'draw', card: 'mirror', at: [0.5, 0.6]}, {wait: 0.6}, {p: 'turn', by: -45}, {wait: 0.4}, {clear: true},   // (every slot is busy by then, as a player's would be)
  {p: 'draw', card: 'frog', at: [0.8, 0.75]}, {wait: 0.8}, {p: 'flick', of: 'frog', to: [0.8, 0.4]}, {wait: 0.4},
  {p: 'draw', card: 'well', at: [0.3, 0.62]}, {wait: 0.5}, {p: 'flick', of: 'well', to: [0.3, 0.4], len: 60}, {wait: 0.5}, {mark: '_end'}];
KIT.unshift({js: "window.__filmProbe = () => { const h = LFArenaKit.home(); return {song: LF.G.aux && LF.G.aux.id, arena: LF.arenaKit().id, deck: h.deck, lights: h.lights, floor: h.floor, suit: LFProgress.pro.skin}; }"});
fs.writeFileSync(path.join(dir, 'kit.json'), JSON.stringify(KIT));
spawnSync('node', [path.join(T, 'film.mjs'), '--out', path.join(dir, 'kit'), '--seconds', '25', '--seed', '3', '--dsf', '1', '--fps', '30', '--scene', path.join(dir, 'kit.json'),
  '--song', 'daybreak', '--arena', '{"setting":"night-lab","floor":"concrete-pad","lights":"disco"}', '--suit', 'gold', '--here', '--quiet'], {encoding: 'utf8'});
const kt = fs.existsSync(path.join(dir, 'kit/track.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'kit/track.json'), 'utf8')) : null;
const did = kt ? kt.events.filter(e => e.own === 'p').map(e => e.type) : [];
check('a finger draws a lightning bolt, an L, an M, a C and an 8, and each is read as its card', ['battery', 'cannon', 'mirror', 'frog', 'well'].every(k => did.includes(k)), did);
check('and swipes aim the cannon, turn the mirror, send the Croaker\'s tongue and roll the 8 Ball', ['aim', 'turn', 'lick', 'roll'].every(k => did.includes(k)), did);

const as = kt && kt.probe || {};   // (read at the end: after the scene's {"clear"}, which would pick another song)
check('a recipe\'s song, arena and robot are the ones filmed, and the song stays through a cleared board', kt && kt.song === 'daybreak' && as.song === 'daybreak' && as.arena === 'film' && as.deck === 'dark-deck' && as.lights === 'disco' && as.floor === 'concrete-pad' && as.suit === 'gold', as);
const no = spawnSync('node', [path.join(T, 'film.mjs'), '--out', path.join(dir, 'no'), '--seconds', '2', '--song', 'raw-contour', '--here', '--quiet'], {encoding: 'utf8'});
check('and a song that is not in the game stops the film, saying which there are', no.status === 1 && /no song "raw-contour"/.test(no.stdout) && /daybreak/.test(no.stdout), (no.stdout || '').slice(-300));

// 1d. the sound, to the last second of a long match (43 s): a star every 2 s, then an empty board for 3 s with nothing on it to hear, then a
// wall in the last second. Filmed with --music there is never a quiet moment, the cleared board included; without it the match's music is
// left out (make.mjs lays it), so the empty board is silent, and what does sound is heard to the end all the same.
{
  const long = [{wait: 'go'}];
  for (let i = 0; i < 17; i++) long.push({js: "for (const s of ['p', 'b']) LF.G[s].hp = LF.G[s].max"}, {b: 'shoot', at: [0.5, 0.2], to: [0.5, 1]}, {wait: 2});
  long.push({clear: true}, {mark: 'empty'}, {wait: 3}, {mark: 'wall'}, {b: 'wall', at: [0.5, 0.3]}, {wait: 1});
  fs.writeFileSync(path.join(dir, 'long.json'), JSON.stringify(long));
  const filmed = (name, wait, ...more) => new Promise(done => setTimeout(() => spawn('node', [path.join(T, 'film.mjs'), '--out', path.join(dir, name), '--seconds', '60', '--seed', '3', '--dsf', '1',
    '--every', '600', '--scene', path.join(dir, 'long.json'), '--song', 'daybreak', '--here', '--quiet', ...more], {stdio: 'ignore'}).on('close', done), wait));
  await Promise.all([filmed('long-music', 0, '--music'), filmed('long', 1000)]);   // (together, a second apart: they share the script that starts the browser)
  const heard = name => {          // how loud each half second is (dB), when the marks were, how long the film is
    const w = path.join(dir, name, 'game.wav'), j = path.join(dir, name, 'track.json'); if (!fs.existsSync(w) || !fs.existsSync(j)) return null;
    const b = fs.readFileSync(w).subarray(44), t = JSON.parse(fs.readFileSync(j, 'utf8')), step = 24000 * 4, db = [];
    for (let a = 0; a + step <= b.length; a += step) { let e = 0; for (let i = a; i < a + step; i += 2) e += (b.readInt16LE(i) / 32767) ** 2; db.push(Math.round(10 * Math.log10(e / (step / 2) + 1e-12))); }
    const at = m => t.events.find(e => e.type === 'mark' && e.name === m).f / t.fps;
    return {db, secs: t.frames.length / t.fps, empty: db.slice(Math.ceil(at('empty') * 2) + 3, Math.floor(at('wall') * 2)), end: db.slice(Math.ceil(at('wall') * 2)), errors: t.errors};
  };
  const M = heard('long-music'), N = heard('long');
  check('a long match filmed with --music has sound to its last second, never a silence (over 40 s)', M && M.secs > 40 && !M.errors.length && M.db.slice(3).every(d => d > -50) && M.end.length && M.end.every(d => d > -40), M);
  check('its music is there on its own too, on an empty board, and plays on when the board is cleared', M && M.empty.length >= 2 && M.empty.every(d => d > -45), M && M.empty);
  check('without --music the match\'s music is left out (the editor lays it), and every sound on the board is still heard to the end',
    N && N.secs > 40 && !N.errors.length && N.empty.length >= 2 && N.empty.every(d => d < -90) && N.end.length && N.end.at(-1) > -40, N);   // (the wall's own sound swells in)
}

// 1e. recipes with the game's opening: each "both" one marks where its own story starts, and that story starts with a shot of its own
const RD = path.join(T, 'recipes'), OPEN = JSON.parse(fs.readFileSync(path.join(RD, 'parts/opening.json'), 'utf8'));
const opened = fs.readdirSync(RD).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'))).filter(R => R.opening);
const partOf = R => JSON.parse(fs.readFileSync(path.join(RD, 'parts', ((R.opener || {}).part || 'opening') + '.json'), 'utf8'));
const storyOk = R => { const sc = R.footage.scene, k = sc.findIndex(s => s.story), own = sc.slice(k + 1).filter(s => s.mark).map(s => s.mark), names = partOf(R).scene.filter(s => s.mark).map(s => s.mark);
  return (R.opening === 'always' || k >= 0) && R.shots.some(s => s.mark === own[0]) && !own.some(m => names.includes(m)); };   // (a shot named like one of the opening's would show the opening's footage)
check('the opening introduces the game first (its name, the star, the wall), and every recipe that uses it says where its own story starts',
  OPEN.shots.map(s => s.mark).join() === 'intro,arena,star,wall' && opened.length >= 5 && opened.every(storyOk), opened.filter(R => !storyOk(R)).map(R => R.name));

// each opening shows only what its scene films, ends on an empty board with both sides at full health, and is said in words for shots it has;
// and no two of the clips with an opener of their own start with the same words, straight in or with the opening, or play the same song
const text = v => [].concat(v || []).map(l => typeof l === 'string' ? l : l.text).join(' ');
const parts = fs.readdirSync(path.join(RD, 'parts')).map(f => JSON.parse(fs.readFileSync(path.join(RD, 'parts', f), 'utf8')));
check('every opening: its shots are in its scene, and it ends on an empty board at full health', parts.length >= 4 && parts.every(O => O.shots.every(s => O.scene.some(x => x.mark === s.mark)) &&
  O.scene.findLastIndex(s => s.clear) > O.scene.findLastIndex(s => s.p || s.b) && O.scene.some(s => s.js && /hp/.test(s.js))));
const tags = [...opened, ...parts].flatMap(R => R.shots).map(s => s.tag).filter(Boolean), cardsJs = fs.readFileSync(path.join(T, 'cards.mjs'), 'utf8');
check('a card\'s label is what you draw, two spaces, its name, and the shape is never put in capitals (a small h stays small)',
  tags.length > 20 && tags.every(t => /^\S.*?  \S/.test(t)) && /\.tag i\{[^}]*text-transform:none/.test(cardsJs), tags.filter(t => !/^\S.*?  \S/.test(t)));
// since the six slots (2027-01-01) a shape makes what stands in its slot: a clip teaches only shapes there are slots for, and its scene puts the card it is about in that slot
new Function(fs.readFileSync(path.join(root, 'js/core/slots.js'), 'utf8'))();
const SLOT = {'—': 'dash', '^': 'tick', 'X': 'cross', 'L': 'ell', '2': 'two', 'ϟ': 'bolt'}, S = globalThis.LFSlots;
const said = {ell: /\ban? L\b/, cross: /\ban? X\b/, two: /\ba 2\b/, tick: /\ban arrow\b/, dash: /\ba line\b/, bolt: /\ba lightning bolt\b/};
const teaches = R => { const sh = R.shots.find(s => s.card) || {}, k = (sh.card || {}).of, t = SLOT[(sh.tag || '').split('  ')[0]], i = S.at(t), put = R.footage.scene.filter(s => s.js && s.js.includes(`[LFSlots.at('${t}')]:'${k}'`) || s.js && s.js.includes(`[LFSlots.home('${k}')]='${k}'`));
  return k && i >= 0 && S.fits(k, i) && put.length === 2 && said[t].test(R.post); };   // (put in its slot twice: before the countdown, and where the story starts)
check('a clip teaches the shape of a slot there is, for a construct that may stand there: in its label, its post and its scene',
  opened.filter(R => R.opener).every(teaches) && [...opened.filter(R => R.opener), ...parts].flatMap(R => R.shots).every(s => !s.tag || S.at(SLOT[s.tag.split('  ')[0]]) >= 0), opened.filter(R => R.opener && !teaches(R)).map(R => R.name));
const own = opened.filter(R => R.opener), firsts = own.flatMap(R => { const O = partOf(R), m = O.shots[0].mark; return [text(R.shots[0].voice), text(R.opener.say[m])]; });
check('clips with an opener of their own: its words are for shots that opening has, and no two start the same, end the same or play the same song',
  own.length >= 10 && own.every(R => Object.keys(R.opener.say).every(m => partOf(R).shots.some(s => s.mark === m))) && new Set(firsts).size === firsts.length &&
  new Set(own.map(R => R.outro)).size === own.length && new Set(own.map(R => R.song)).size === own.length, {firsts, songs: own.map(R => R.song)});

// 1f. the tight cut (tools/content/tight.mjs), on made-up footage: 7 s where nothing moves for 5, then a star flies for 2 and hits.
// Two lines: one, then "boom" on the hit. The words run on with no pause; the still part is cut, the flight played faster, and the
// hit still lands on "boom" (its sound starting "lead", 0.05 s, before it)
{
  const {tightPlan, TIGHT} = await import(path.join(T, 'tight.mjs'));
  const fr = Array.from({length: 600}, (_, f) => ({phase: 'play', gate: 0, finger: null, moving: f >= 300 && f < 420 ? [{at: [0, 0]}] : []}));
  const TT = {fps: 60, frames: fr, events: [{f: 0, type: 'mark', name: 'a'}, {f: 420, type: 'hit', own: 'p'}, {f: 599, type: 'mark', name: '_end'}]};
  const lines = [{text: 'one line first', shot: 0}, {text: 'boom', on: 'hit', shot: 0}];
  const vo = [{dur: 1.2, words: [{w: 'one', a: 0.08, b: 0.4}, {w: 'first', a: 0.8, b: 1.1}]}, {dur: 0.5, words: [{w: 'boom', a: 0.05, b: 0.4}]}];
  const P = tightPlan(TT, {shots: [{mark: 'a'}]}, lines, vo, new Set(['hit']));
  const runs = P.segs[0][5], upTo = runs.filter(r => r.f1 <= 420).reduce((s, r) => s + r.n, 0) / 60;
  const pause = vo[1].start + vo[1].words[0].a - (vo[0].start + vo[0].words[1].b);
  check('the tight cut: no pause between the lines, nothing still kept long, the flight sped up, and the hit lands on its word',
    pause < TIGHT.gap + 0.03 && Math.abs(upTo - (vo[1].start + vo[1].words[0].a + 0.05)) < 2.5 / 60 && runs.reduce((s, r) => s + r.f1 - r.f0, 0) < 420 && runs.some(r => r.speed > 1.5) && P.waits.every(([, w]) => w < 0.1),
    {pause: +pause.toFixed(3), hit: +upTo.toFixed(3), said: +(vo[1].start + vo[1].words[0].a + 0.05).toFixed(3), runs: runs.map(r => [r.f0, r.f1, r.speed]), waits: P.waits});
  // the same kind of moment twice (gulp, gulp): each line gets its own; and words that can't be there in time are reported
  const two = Object.assign({}, TT, {events: [TT.events[0], {f: 360, type: 'hit', own: 'p'}, {f: 420, type: 'hit', own: 'p'}, TT.events[2]]});
  const word = () => ({dur: 0.5, words: [{w: 'boom', a: 0.05, b: 0.4}]}), v2 = [vo[0], word(), word()], l2 = [lines[0], lines[1], Object.assign({}, lines[1])];
  const Q = tightPlan(two, {shots: [{mark: 'a', linger: 1}]}, l2, v2, new Set(['hit'])), q = Q.segs[0][5];
  const atF = f => { let n = 0; for (const r of q) { if (f < r.f1) return (n + Math.max(0, f - r.f0) / r.speed) / 60; n += r.n; } return n / 60; };
  const early = tightPlan(Object.assign({}, TT, {events: [TT.events[0], {f: 30, type: 'hit', own: 'p'}, TT.events[2]]}), {shots: [{mark: 'a'}]}, lines, [vo[0], word()], new Set(['hit']));
  check('two lines on the same kind of moment land one on each, a last shot can linger, and late words are reported',
    Math.abs(atF(360) - v2[1].start - 0.1) < 0.05 && Math.abs(atF(420) - v2[2].start - 0.1) < 0.05 && !Q.lates.length && q.reduce((s, r) => s + r.n, 0) / 60 - atF(420) > 0.9 && early.lates.length === 1,
    {hits: [atF(360), atF(420)], said: v2.map(v => v.start), lates: Q.lates, early: early.lates});
}

// 2. the words
fs.writeFileSync(path.join(dir, 'spec.json'), JSON.stringify({cards: [{id: 'cap', kind: 'caption', words: ['Draw', 'an', 'X'], hi: 2}, {id: 'hook', kind: 'hook', text: 'Every letter is a *weapon*'}, {id: 'end', kind: 'end', title: 'Coming soon to iPhone', sub: '@anythstudios'}, {id: 'card', kind: 'card', of: 'bunny', w: 0.46},
  {id: 'arrow', kind: 'tag', text: '^  Salt Ninja Star'}, {id: 'plain', kind: 'tag', text: 'Salt Ninja Star'}]}));
const cards = spawnSync('node', [path.join(T, 'cards.mjs'), path.join(dir, 'spec.json'), path.join(dir, 'cards')], {encoding: 'utf8'});
const boxes = cards.status === 0 ? JSON.parse(fs.readFileSync(path.join(dir, 'cards/cards.json'), 'utf8')) : {};
check('the cards are drawn', cards.status === 0 && boxes.cap && boxes.hook && boxes.end, (cards.stderr || '').slice(-300));
check('the hook is big and sharp (two lines across the frame)', boxes.hook && boxes.hook.w > 900 && boxes.hook.h > 250, boxes.hook);
check('a construct\'s own card can be laid beside it (the game\'s picture of it)', boxes.card && Math.abs(boxes.card.w - 0.46 * 1080 - 70) < 8 && boxes.card.h > boxes.card.w && fs.statSync(boxes.card.file).size > 100000, boxes.card);
const lime = f => { const b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vf', 'crop=iw/2-80:ih-90:80:45', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], {maxBuffer: 1 << 26}); let n = 0; for (let i = 0; i < b.length; i += 3) if (b[i] > 180 && b[i] < 210 && b[i + 1] > 240 && b[i + 2] < 90) n++; return n; };   // (the lime in its left half: its frame's side, and the symbol)
check('a label has the slot\'s own symbol in front of the name, big enough to read', boxes.arrow && lime(boxes.arrow.file) > lime(boxes.plain.file) + 500, boxes.arrow && [lime(boxes.arrow.file), lime(boxes.plain.file)]);
check('the end card fills the frame', boxes.end && boxes.end.w === 1080 && boxes.end.h === 1920, boxes.end);

// 3. the free voice, if the factory's Python is set up
const venv = process.env.LF_CONTENT_VENV || path.join(os.homedir(), '.lab-fighters/content-venv');
if (fs.existsSync(path.join(venv, 'bin/python'))) {
  const v = spawnSync('node', [path.join(T, 'voice.mjs'), '--engine', 'kokoro', '[excited] Draw an X, and it hatches.'], {encoding: 'utf8'});   // (a direction in brackets is never said or shown)
  const words = (v.stdout.match(/@[\d.]+/g) || []).map(s => +s.slice(1));
  check('the free voice makes a line with a time for each word', v.status === 0 && words.length === 6 && words.every((t, i) => !i || t > words[i - 1]), v.stdout.trim().split('\n').pop());
} else console.log('SKIP  the free voice (run tools/content/setup.sh)');

if (!process.argv[2]) fs.rmSync(dir, {recursive: true, force: true});
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
