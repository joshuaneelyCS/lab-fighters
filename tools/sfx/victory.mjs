// The victory films' own sounds (js/cine.js, js/cine-wins.js), made with ElevenLabs, put into the game: js/cine-sounds.js (made by this, not by hand).
//   node tools/sfx/victory.mjs            builds the file from the takes
//   node tools/sfx/victory.mjs --wav DIR  ...and writes each sound as a WAV too, to look at or listen to
//   node tools/sfx/victory.mjs --ask ID N asks ElevenLabs for N takes of WORDS[ID] (credits: 11 a second of sound), to pick another from
// What each film has:
//   - its own piece of music (st-*): about three seconds that build to one hit, which lands with the photo (the freeze), then
//     rings away: gone by the time the robot holds its pose, which is silent but for the robot itself
//   - photo: the moment the picture is taken, the loudest thing in the film
//   - everything the robot does: its boots, its suit, its arms, what it throws and what blows up
// The takes are the owner's (source_assets/sounds/elevenlabs, git-ignored: ElevenLabs' terms allow them in the game, not as files).
// Written 2026-12-21, when the owner asked for music and movement of their own in the films. Which take is used was chosen by
// measuring them (tempo, where the last hit is, how much a phone's speaker plays), not by ear.
import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(here, '../..');
const SRC = process.env.LF_SFX || [path.join(ROOT, 'source_assets/sounds/elevenlabs'), path.join(os.homedir(), 'lab-fighters/source_assets/sounds/elevenlabs')].find(d => fs.existsSync(d));
const SR = 44100, arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };

// ---------- what ElevenLabs was asked for (eleven_text_to_sound_v2): [seconds, words] ----------
const MUS = ' Instrumental, no vocals.', FOL = ' Realistic close foley recording, dry, no music, no voice.', FX = ' Cinematic sound effect, no music.';
export const WORDS = {
  'st-eureka3': [5, 'The last few seconds of a quirky electronic science lab theme: a bubbly synth arpeggio races upward over a punchy electronic beat, then everything stops together on one bright huge synth chord that rings out alone and fades to silence.' + MUS],
  'st-punk2': [5.5, 'Virtuoso electric guitar shred solo: a lead guitarist plays a blazing run of very fast sixteenth notes up the neck with sweep picking and tapping over punk rock drums at 150 bpm, then slams one huge distorted power chord with a cymbal crash that rings out and fades. Tight studio recording, bright lead tone, no vocals.'],
  'st-chill4': [7, 'A laid-back lo-fi hip hop tag at 85 bpm: dusty boom bap drums, warm bass and a jazzy electric piano lick play for two bars, then the whole band stops together on one final warm electric piano chord that rings out alone and fades to silence.' + MUS],
  'st-superhero2': [5.5, 'Fast driving orchestral action music: urgent staccato strings and pounding war drums play a rising heroic riff for three seconds and stop on one colossal final drum and bass hit, then only its reverb fades to silence. Modern professional game soundtrack mix.' + MUS],
  'st-smooth': [6, 'Short super smooth 80s funk victory sting at 130 bpm: slap bass groove with finger snaps, tight drums and a clean wah guitar for three seconds, then the whole band stops dead on one tight stab that echoes and fades to silence. Modern professional game soundtrack mix.' + MUS],
  'st-overload2': [5.5, 'Dubstep build-up: a snare roll gets faster and a siren synth rises for two and a half seconds, everything goes silent for a moment, then one gigantic growling bass drop hits once and fades to silence.' + MUS],
  'st-highlight2': [5.5, 'Aggressive drift phonk beat at 140 bpm with a dark cowbell melody, distorted sliding 808 bass and hard drums plays for three seconds and stops on one huge final 808 hit, then only its tail fades to silence. Modern professional game soundtrack mix.' + MUS],
  punch: [1, 'A martial artist throws one lightning fast punch into the air: a sharp quick whoosh of a heavy sleeve ending in a hard snapping crack.' + FX],
  kick: [1, 'A martial artist throws one powerful high kick into the air: a deep fast whoosh ending in one hard heavy snap of thick fabric.' + FX],
  spinkick: [1.5, 'A martial artist leaps into a flying spinning kick: a fast swirling whoosh winding up, then one huge heavy whoosh straight past the listener.' + FX],
  snap: [2.5, 'A gigantic cinematic impact as a photo is taken: a deep explosive boom with a hard crack on top, then glittering sparks scattering and fading. Powerful, punchy, modern trailer sound design. No music.'],
  snap2: [2, 'One massive cinematic trailer slam: a huge punchy low hit with a cracking transient and a short dark reverb tail. Modern sound design, no music.'],
  shutter: [1, 'A big professional camera shutter fires once, loud and crisp: a hard mechanical clack-clack with a flash bulb pop.' + FOL],
  walk: [5, 'Heavy rubber work boots walking confidently on a concrete floor, steady even footsteps, close up.' + FOL],
  run: [4, 'Heavy boots sprinting on a concrete floor, fast hard footsteps, close up.' + FOL],
  slide2: [3, 'Sneakers scuffing on a gym floor: a dancer drags the sole of one shoe backward slowly, three separate soft rubbery scuffs.' + FOL],
  squeak: [1, 'A rubber sneaker sole squeaks once as it stops dead on a polished gym floor: one short sharp squeak.' + FOL],
  land: [1.2, 'Someone in heavy boots jumps down and lands hard with both feet on a concrete floor: one solid heavy thud with a little gear rattle.' + FOL],
  landsoft: [1, 'Two boots land lightly on a concrete floor after a small hop: a quick double thud.' + FOL],
  jump: [1, 'Someone in a thick suit jumps up off the floor: boots push off with a scuff and a fast whoosh of fabric.' + FOL],
  herofist: [2.5, 'A superhero lands on one knee and slams a fist into the ground: a massive ground-shaking slam, concrete cracks and rubble and dust scatter. Powerful cinematic sound effect, no music.'],
  swish: [0.8, 'A fast arm movement in a heavy nylon jacket: one quick sharp fabric swish.' + FOL],
  spin: [1, 'A dancer in a heavy nylon suit spins round once very fast: one swirling fabric whoosh.' + FOL],
  clench: [1, 'Leather gloves creak as a hand slowly tightens into a fist.' + FOL],
  suit: [2, 'A person in a stiff nylon jacket shifts their weight and straightens up: soft fabric movement.' + FOL],
  pat: [1.5, 'Someone in thick rubber gloves brushes dust off their hands: a few quick soft claps and wipes.' + FOL],
  buff: [1.5, 'Rubbing a glove quickly back and forth on nylon fabric to polish it: fast short squeaky rubs.' + FOL],
  servo2: [1, 'A tiny precise camera gimbal motor turns smoothly and stops: a short, soft, low electric whirr.' + FOL],
  launch: [2, 'A superhero blasts off the ground straight up: a deep explosive whoosh shooting upward and away with a burst of air.' + FX],
  flip: [1.5, 'A person does a backflip in slow motion: one deep, slow, heavy swooshing whoosh of air passing by.' + FX],
  smash: [1.2, 'A glass laboratory flask smashes on a concrete floor: one bright crash of breaking glass.' + FOL],
  charge: [3, 'Energy builds up inside a machine: a low electric hum rising in pitch and power with crackling sparks and a rattling metal frame, more and more intense to the very end. Sci-fi sound effect, no music.'],
  blast: [2.5, 'A huge energy explosion: a deep blast wave with crackling electricity, then debris falling.' + FX],
  hover: [4, 'A steady low electric energy hum of something hovering in the air, soft and even. Sci-fi sound effect, no music.'],
  visor: [1, 'A sci-fi helmet visor lights up: one short soft electronic power-on swell with a glassy shine. No music.']
};

// ---------- the recipes ----------
// music: hit: where its last hit is in the take; at: where that goes in the film; in: where it comes in; photo: the freeze (a breath of quiet just
//        before it, so it lands harder; breath: false: none); join: [[a, b], [c, d]...]: played as one piece, those parts of the take one straight after another, each swapped for the next in 6 ms (cut
//        on a beat, where the next hit hides it: nothing is heard but the song going on), with hit counted in the joined piece; glue: how much of the room of what came before still rings on under the last part, in dB; ring: [a, b, s] a last chord that stops dead at b: held on, out of what is between a and b, dying away over s; hold: where the pose is held, and the music is gone. db: its level; low: more or less under 150 Hz, in dB; gain: [[film s, dB]...], more or less of it on the way
const V = 'victory/takes/';
export const M = {
  // the owner's own track, sent for this film (2026-12-21), as it is: it climbs for three seconds and its crash and boom are the picture
  'st-showoff':   {f: V + 'own-energetic', hit: 3.03, at: 3.32, in: 0.3, photo: 3.32, hold: 4.47, breath: false},
  'st-eureka':    {f: V + 'own-vial-and-venom', hit: 8.01, at: 3.12, in: 0.12, photo: 3.12, hold: 4.22, low: -7, db: -8, gain: [[0.12, 6], [2.1, 0]]},   // (the owner's "Vial and Venom", 120 bpm, sent for this film 2026-12-22: the last three seconds of its opening climb, in on a beat; the climb breaks off a breath before its own hit, the picture, and its low note rings on under it; kept down at its top, so the picture stays the loudest thing, and up at its start)
  'st-punk':      {f: V + 'st-punk2.4443cb.5', hit: 3.44, at: 3.2, in: 0, photo: 3.48, hold: 4.52, db: 1, gain: [[3.1, 0], [3.2, 4]], ring: [3.5, 4.04, 1.1]},   // (the fast run while it plays, a beat on every cut, the long bent note for the windmill, the big chord as it lands)
  'st-chill':     {f: V + 'st-chill4.a68cbd.8', hit: 4.69, at: 3.32, in: 0.12, photo: 3.32, hold: 4.27},
  'st-superhero': {f: V + 'st-superhero2.69adf1.7', hit: 2.53, at: 3.02, in: 0.49, photo: 3.02, hold: 4.42},
  'st-smooth':    {f: V + 'st-smooth.6109bb.6', hit: 3.3, at: 3.06, in: 0.285, photo: 3.06, hold: 4.35},
  'st-overload':  {f: V + 'own-gotcha-boss', join: [[14.05, 16.87], [25.11, 29.6]], glue: -9, hit: 2.675, at: 2.64, in: 0, photo: 2.8, hold: 4.14, breath: false},   // (the owner's "Gotcha Boss", 115 bpm: in on a snare five beats before its drop, the drop is the blast, and a sixth of a beat later it stops dead as the song itself ends, its last A ringing on under the picture)
  'st-highlight': {f: V + 'own-sideline-swagger', hit: 22.614, at: 3.877, in: 0.352, photo: 3.877, hold: 5.327, breath: false},   // (the owner's "Sideline Swagger", 170 bpm, sent for this film 2026-12-22: in on a kick ten beats before its last hit; the kick comes on every beat from the push off, through the flip, then the song's own two beats of silence as he comes down and lands, and its last hit is the dab and the picture)
  // cut out of a whole song of the owner's ("Apex Challenger", 140 bpm, all of it on E; 2026-12-21: "I don't want to sound like it was just part of a song that was cut off"). The bar of hi-hat rolls
  // before its chorus and the chorus's first bar, just as they are in the song; then, on the very next downbeat, the song's own last hit, which rings out to silence by itself. One cut, on the beat, under a hit as loud as the one it stands in for
  'st-ninja':     {f: V + 'own-apex-challenger', join: [[39.445, 42.876], [173.166, 177.6]], glue: -9, hit: 3.434, at: 3.644, in: 0.21, photo: 3.644, hold: 4.805, breath: false, low: -5, db: 1, gain: [[0.55, 0], [0.75, 3], [1.7, 3], [1.9, 0], [3.63, 0], [3.642, 3], [4.3, 3]]}   // (the rolls and the boom up a little; less of its deepest end, which a phone can't play and which holds the rest down)
};
// the rest: parts laid over each other: f: the take, a..b: the part of it, at: where in the sound it starts, db: how loud next to the others, rate: its pitch.
//        hit: the moment that is meant to be heard on the film's key (the sound starts that much early); ph: how loud it comes out (dB, as a phone plays it); room: how much of the concrete room is on it
//        linger: how much its tail is brought up, in dB; low: less of the bottom end, in dB (a phone hardly plays it, and it takes the room the rest needs); drive: pushed harder, so it comes out thicker and louder
const step = (f, a, ph = -17, o = {}) => ({p: [Object.assign({f: V + f, a: a - 0.03, b: a + 0.3}, o)], hit: 0.03, ph, low: -9, drive: 1.5, room: 0.3});
const S = {
  // the picture: the boom and crack with sparks falling off it, a trailer slam under it, and the camera's own clack on top
  photo: {p: [{f: V + 'snap.0ac730.1', a: 0.012, b: 2.45, db: 0}, {f: V + 'snap2.db1161.3', a: 0, b: 1.5, db: -1}, {f: V + 'shutter.c2a0bb.1', a: 0.0, b: 0.34, db: -1.5, hp: 700}, {f: 'ready/sparks-a', a: 0, b: 0.95, at: 0.1, db: -9, hp: 1500}, {f: 'ready/sparks-b', a: 0, b: 0.95, at: 0.34, db: -12, hp: 1800}],
    hit: 0.004, ph: -6, wide: true, vol: 1.4, low: -5, drive: 3, linger: 8, out: 0.7},
  // the logo card: a burst of spray as it hits the screen, and air as it goes
  card: {p: [{f: 'ready/spray-tag-a', a: 0, b: 0.47}, {f: V + 'landsoft.2d5916.1', a: 0.03, b: 0.3, db: -8}], hit: 0, ph: -19, room: 0.2},
  'card-off': {p: [{f: 'ready/cine-whoosh-a', a: 0, b: 0.49}], hit: 0.22, ph: -21},
  // boots: six different steps, four running ones, and coming down
  step1: step('walk.47f873.2', 1.02), step2: step('walk.47f873.2', 1.6), step3: step('walk.47f873.2', 2.17), step4: step('walk.47f873.2', 2.77),
  step5: step('walk.47f873.2', 3.96),
  run1: step('run.d2f000.2', 0.4, -16), run2: step('run.d2f000.2', 0.93, -16), run3: step('run.d2f000.2', 1.74, -16), run4: step('run.d2f000.2', 2.3, -16),
  land: {p: [{f: V + 'land.78b9d9.4', a: 0.02, b: 0.5}, {f: V + 'land.78b9d9.3', a: 0.06, b: 0.35, db: -5}], hit: 0.03, ph: -13.5, low: -4, drive: 1.5, room: 0.45},
  'land-soft': {p: [{f: V + 'landsoft.2d5916.1', a: 0.02, b: 0.35}], hit: 0.03, ph: -17, room: 0.4},
  jump: {p: [{f: V + 'jump.baba8c.4', a: 0.13, b: 0.62}], hit: 0.07, ph: -17, low: -6, room: 0.25},
  slide1: {p: [{f: V + 'slide2.4a6d5c.1', a: 0.47, b: 0.86}], hit: 0.02, ph: -19, room: 0.25}, slide2: {p: [{f: V + 'slide2.4a6d5c.4', a: 0.49, b: 0.88}], hit: 0.02, ph: -19, room: 0.25}, slide3: {p: [{f: V + 'slide2.4a6d5c.1', a: 1.32, b: 1.72}], hit: 0.02, ph: -19, room: 0.25},
  squeak: {p: [{f: V + 'squeak.d959f6.1', a: 0, b: 0.3}], hit: 0.005, ph: -18, room: 0.35},
  // the suit and its arms
  swish1: {p: [{f: V + 'swish.ac4f72.2', a: 0.04, b: 0.4}], hit: 0.12, ph: -19}, swish2: {p: [{f: V + 'swish.ac4f72.3', a: 0.05, b: 0.5}], hit: 0.2, ph: -19},
  spin: {p: [{f: V + 'spin.91af6d.4', a: 0.05, b: 0.65}], hit: 0.24, ph: -17.5, room: 0.15},
  punch: {p: [{f: V + 'punch.xb935s.2', a: 0.05, b: 0.62}], hit: 0.105, ph: -13.5, low: -5, drive: 1.5, room: 0.35},
  kick: {p: [{f: V + 'kick.xb935s.3', a: 0.0, b: 0.6}, {f: V + 'punch.xb935s.2', a: 0.08, b: 0.5, at: 0.02, rate: 0.86, db: -5}], hit: 0.1, ph: -12.5, low: -4, drive: 1.6, room: 0.4},
  spinkick: {p: [{f: V + 'spinkick.xb935s.4', a: 0.32, b: 1.1}], hit: 0.25, ph: -13, low: -4, drive: 1.4, room: 0.25},
  flip: {p: [{f: V + 'flip.9bed84.2', a: 0.1, b: 1.1, rate: 0.82}], hit: 0.42, ph: -16, room: 0.2},
  rustle: {p: [{f: V + 'suit.d76231.4', a: 0.1, b: 0.95}], hit: 0.3, ph: -24, room: 0.2},
  glove: {p: [{f: V + 'clench.70e426.2', a: 0, b: 0.6}], hit: 0.1, ph: -23, room: 0.15},
  servo: {p: [{f: V + 'servo2.0046fa.4', a: 0.3, b: 0.95}], hit: 0.1, ph: -25, room: 0.15},
  pat: {p: [{f: V + 'pat.088c97.4', a: 0.37, b: 1.1}], hit: 0.03, ph: -19, room: 0.25},
  buff: {p: [{f: V + 'buff.54b2d9.2', a: 0.06, b: 0.72}], hit: 0.03, ph: -21, room: 0.15},
  visor: {p: [{f: V + 'visor.f8b8c4.3', a: 0, b: 0.8}], hit: 0.02, ph: -18, room: 0.2},
  // what happens round it
  fist: {p: [{f: V + 'herofist.c6273a.2', a: 0.01, b: 1.35}, {f: V + 'land.78b9d9.4', a: 0.03, b: 0.35, at: 0.0, db: -4}], hit: 0.03, ph: -10.5, low: -4, drive: 2.2, room: 0.2, out: 0.5},
  fall: {p: [{f: V + 'flip.9bed84.2', a: 0.12, b: 0.46, rate: 1.1}], hit: 0.3, ph: -18},
  launch: {p: [{f: V + 'launch.333884.1', a: 0, b: 0.9}], hit: 0.1, ph: -13, room: 0.2},
  shake: {p: [{f: 'ready/flask-shake-a', a: 0.03, b: 0.98}], hit: 0, ph: -19.5, room: 0.15},
  toss: {p: [{f: V + 'swish.ac4f72.3', a: 0.05, b: 0.5, rate: 0.85}], hit: 0.23, ph: -18},
  smash: {p: [{f: V + 'smash.52fff2.2', a: 0, b: 0.75}], hit: 0.02, ph: -16, room: 0.25},
  blast: {p: [{f: V + 'blast.528ffc.4', a: 0.28, b: 1.75}, {f: V + 'herofist.c6273a.5', a: 0.06, b: 0.6, db: -3}], hit: 0.03, ph: -11, low: -4, drive: 2.2, room: 0.15, out: 0.6},
  erupt: {p: [{f: V + 'blast.528ffc.5', a: 0.31, b: 1.7}, {f: 'ready/eruption-b', a: 0.03, b: 1.05, db: -4}], hit: 0.03, ph: -11, low: -4, drive: 2.2, room: 0.15, out: 0.6},
  boom: {p: [{f: V + 'blast.528ffc.4', a: 0.28, b: 1.5, rate: 0.86, lp: 2600}], hit: 0.03, ph: -17, room: 0.6, out: 0.6},      // (further off, behind it)
  charge: {p: [{f: V + 'charge.684725.4', a: 0.02, b: 2.72}], hit: 2.6, ph: -17, low: -8, out: 0.06, swell: 10},
  hover: {p: [{f: V + 'hover.d3ef34.3', a: 0.5, b: 3.6}], hit: 0, ph: -29, in: 0.5, out: 0.6},
  alarm: {p: [{f: 'ready/lab-alarm-a', a: 0, b: 1.15}], hit: 0, ph: -26, room: 0.5, lp: 3000, out: 0.35},
  yawn: {p: [{f: 'ready/robot-yawn-a', a: 0, b: 0.93}], hit: 0, ph: -17, room: 0.25},
  spray1: {p: [{f: 'ready/spray-tag-a', a: 0, b: 0.47}], hit: 0, ph: -17.5, room: 0.2}, spray2: {p: [{f: 'ready/spray-tag-b', a: 0, b: 0.5}], hit: 0, ph: -17.5, room: 0.2}, spray3: {p: [{f: 'ready/spray-tag-c', a: 0, b: 0.47}], hit: 0, ph: -17.5, room: 0.2}
};

// ---------- sound, as arrays: [left, right] or [one] ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), dB = d => Math.pow(10, d / 20), inDb = v => 20 * Math.log10(Math.max(1e-7, v)), lerp = (a, b, k) => a + (b - a) * k;
const KEPT = {};
function load(f) {
  if (KEPT[f]) return KEPT[f];
  const file = ['.wav', '.mp3'].map(x => path.join(SRC, f + x)).find(p => fs.existsSync(p)); if (!file) throw new Error('No take ' + f + ' in ' + SRC);
  const b = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], {maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe']}), a = new Float32Array(b.buffer, b.byteOffset, b.length >> 2), n = a.length >> 1, L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) { L[i] = a[i * 2]; R[i] = a[i * 2 + 1]; }
  return KEPT[f] = [L, R];
}
const mono = x => x.length === 1 ? x : [x[0].map((v, i) => (v + x[1][i]) / 2)];
function cut(x, a, b, rate = 1) {      // from a to b s of it, played at rate (read between its samples: a cubic)
  const n = Math.max(1, Math.round((b - a) * SR / rate));
  return x.map(c => { const o = new Float32Array(n), g = i => c[i] || 0; for (let i = 0; i < n; i++) { const p = a * SR + i * rate, k = Math.floor(p), t = p - k, p0 = g(k - 1), p1 = g(k), p2 = g(k + 1), p3 = g(k + 2); o[i] = p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))); } return o; });
}
function biquad(x, type, f, q = 0.707) {
  const w = 2 * Math.PI * f / SR, c = Math.cos(w), al = Math.sin(w) / 2 / q, a0 = 1 + al, b = type === 'hp' ? [(1 + c) / 2, -(1 + c), (1 + c) / 2] : [(1 - c) / 2, 1 - c, (1 - c) / 2], a1 = -2 * c / a0, a2 = (1 - al) / a0;
  return x.map(s => { const o = new Float32Array(s.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < s.length; i++) { const v = (b[0] * s[i] + b[1] * x1 + b[2] * x2) / a0 - a1 * y1 - a2 * y2; x2 = x1; x1 = s[i]; y2 = y1; y1 = v; o[i] = v; } return o; });
}
function shelf(x, f, gain) {           // less (or more) of everything under f
  const A = Math.pow(10, gain / 40), w = 2 * Math.PI * f / SR, c = Math.cos(w), al = Math.sin(w) / 2 * Math.SQRT2, r = 2 * Math.sqrt(A) * al, a0 = (A + 1) + (A - 1) * c + r;
  const b = [A * ((A + 1) - (A - 1) * c + r) / a0, 2 * A * ((A - 1) - (A + 1) * c) / a0, A * ((A + 1) - (A - 1) * c - r) / a0], a1 = -2 * ((A - 1) + (A + 1) * c) / a0, a2 = ((A + 1) + (A - 1) * c - r) / a0;
  return x.map(s => { const o = new Float32Array(s.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < s.length; i++) { const v = b[0] * s[i] + b[1] * x1 + b[2] * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = s[i]; y2 = y1; y1 = v; o[i] = v; } return o; });
}
const each = (x, f) => { for (const c of x) for (let i = 0; i < c.length; i++) c[i] = f(c[i], i / SR); return x; };
function fades(x, a, b) { const n = x[0].length / SR; return each(x, (v, t) => v * clamp(t / Math.max(1e-4, a)) * Math.pow(Math.sin(clamp((n - t) / Math.max(1e-4, b)) * Math.PI / 2), 1.5)); }
function mix(parts, n) { const ch = Math.max(...parts.map(p => p.x.length)), o = [...Array(ch)].map(() => new Float32Array(n)); for (const {x, at = 0, g = 1} of parts) { const k = Math.round(at * SR); for (let c = 0; c < ch; c++) { const s = x[c] || x[0]; for (let i = Math.max(0, -k); i < s.length && i + k < n; i++) o[c][i + k] += s[i] * g; } } return o; }
// how loud it is where a phone's speaker plays (over 250 Hz): its loudest 50 ms, and what it is on average while it sounds
function level(x) {
  const y = biquad(biquad(mono(x), 'hp', 250), 'hp', 90)[0], w = Math.min(2205, y.length), r = []; let s = 0;
  for (let i = 0; i < y.length; i++) { s += y[i] * y[i]; if (i >= w) s -= y[i - w] * y[i - w]; if (i >= w - 1 && i % 110 === 0) r.push(Math.max(0, s / w)); }
  const m = Math.max(1e-12, ...r), on = r.filter(v => v > m * 0.01); return {max: inDb(Math.sqrt(m)), avg: inDb(Math.sqrt(on.reduce((a, b) => a + b, 0) / on.length))};
}
const peak = x => Math.max(...x.map(c => c.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
// never over top: turned down just before anything that would be, and back up after (5 ms ahead, 80 ms back)
function limit(x, top = 0.93) {
  const n = x[0].length, A = 220, g = new Float32Array(n + A).fill(1);
  for (let i = 0; i < n; i++) { let m = 0; for (const c of x) m = Math.max(m, Math.abs(c[i])); g[i] = m > top ? top / m : 1; }
  let cur = 1; const back = 1 - Math.exp(-1 / (0.08 * SR)), q = []; let h = 0;   // (the least of the next 5 ms, eased)
  const o = x.map(() => new Float32Array(n)); let sm = 1;
  for (let i = 0; i < n + A; i++) { while (q.length > h && g[q[q.length - 1]] >= g[i]) q.pop(); q.push(i); if (q[h] < i - A) h++; if (i < A) continue; const j = i - A, want = g[q[h]]; cur = want < cur ? want : cur + (want - cur) * back; sm += (cur - sm) * (cur < sm ? 0.03 : 1); for (let c = 0; c < x.length; c++) o[c][j] = clamp(x[c][j] * Math.min(sm, g[j] < 1 ? g[j] : 1), -top, top); }
  return o;
}
// a bare concrete room round it: four echoes going round, each a little duller, smeared (Schroeder's)
function room(x, wet) {
  const s = mono(x)[0], tail = 0.5, n = s.length + Math.round(tail * SR), o = new Float32Array(n), out = new Float32Array(n);
  for (const [d, k] of [[1557, 0.74], [1617, 0.73], [1491, 0.75], [1422, 0.76]]) { const b = new Float32Array(d); let p = 0, lo = 0; for (let i = 0; i < n; i++) { const v = b[p]; lo = lo * 0.35 + v * 0.65; b[p] = (s[i] || 0) + lo * k; p = (p + 1) % d; o[i] += v / 4; } }
  let y = o; for (const d of [225, 556]) { const b = new Float32Array(d), z = new Float32Array(n); let p = 0; for (let i = 0; i < n; i++) { const v = b[p], w = y[i] + v * 0.5; z[i] = v - w * 0.5; b[p] = w; p = (p + 1) % d; } y = z; }
  y = biquad([y], 'hp', 220)[0];
  for (let i = 0; i < n; i++) out[i] = (s[i] || 0) + y[i] * wet * 2.2;
  return [each([out], (v, t) => v * clamp((n / SR - t) / 0.2))[0]];
}
const along = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); return keys[keys.length - 1][1]; };

// parts of a take, one straight after another: each comes up over 6 ms as the one before goes down, ending where the next one starts
function joined(src, parts, glue) {
  const X = Math.round(0.006 * SR), n = parts.map(([a, b]) => Math.round((b - a) * SR)), len = n.reduce((a, b) => a + b, 0), out = src.map(() => new Float32Array(len)); let at = 0;
  parts.forEach(([a], k) => {
    const a0 = Math.round(a * SR), pre = k ? X : 0, last = k === parts.length - 1;
    src.forEach((c, h) => { for (let i = -pre; i < n[k]; i++) { let g = 1; if (k && i < 0) g = Math.sin((i + X) / X * Math.PI / 2); if (!last && i >= n[k] - X) g = Math.cos((i - n[k] + X) / X * Math.PI / 2); out[h][at + i] += (c[a0 + i] || 0) * g; } });
    at += n[k];
  });
  if (glue) {                          // what the last beat before the last part leaves ringing in the room (its echoes only, not itself)
    const j = len - n[n.length - 1], w = Math.round(0.4 * SR), tail = room([mono(out)[0].slice(j - w, j)], 1)[0], g = dB(glue);
    out.forEach(c => { for (let i = 0; w + i < tail.length && j + i < len; i++) c[j + i] += tail[w + i] * g; });
  }
  return out;
}
function music(id) {
  const m = M[id], r = m.rate || 1, end = m.hold + 0.06, from = m.hit - (m.at - m.in) * r, src = m.join ? joined(load(m.f), m.join, m.glue) : load(m.f);
  let x = cut(src, Math.max(0, from), Math.max(0, from) + (end - m.in) * r, r);
  if (m.dull) { const lo = biquad(biquad(x, 'lp', 650), 'lp', 900), [a, b, c, d] = m.dull; x = x.map((ch, k) => ch.map((v, i) => { const t = m.in + i / SR, w = clamp((t - a) / (b - a)) * clamp((d - t) / (d - c)); return v * (1 - w) + lo[k][i] * w * 1.5; })); }
  if (m.ring) {                        // little overlapping pieces of the chord, from here and there in it (90 ms apart, 180 ms long): it goes on without a seam
    const [a, b, secs] = m.ring, src = cut(load(m.f), a, b, r), w = Math.round(0.18 * SR), h = w >> 1, at0 = Math.round((m.at - m.in + (b - m.hit) / r) * SR) - h, n = src[0].length - w; let seed = 7;
    x = x.map(c => c.map((v, i) => i < at0 ? v : v * clamp(1 - (i - at0) / h)));
    for (let k = 0; at0 + k * h < x[0].length; k++) { seed = (seed * 16807) % 2147483647; const from = Math.round(n * (0.35 + 0.65 * seed / 2147483647)), g = Math.pow(10, -1.6 * (k * h / SR) / secs); for (let c = 0; c < x.length; c++) for (let i = 0; i < w && at0 + k * h + i < x[c].length; i++) x[c][at0 + k * h + i] += src[c][from + i] * g * Math.sin(Math.PI * i / w) * 0.75; }
  }
  if (m.low) x = shelf(x, 150, m.low);
  const lift = dB(-19 + (m.db || 0) - level(x).avg);
  each(x, (v, u) => {
    const t = m.in + u, P = m.photo; let g = m.gain ? along(m.gain, t) : 0;
    g += along(m.breath === false ? [[P + 0.35, 0], [m.hold - 0.35, -5]] : [[P - 0.085, 0], [P - 0.03, -20], [P - 0.004, -20], [P, m.at === P ? 0 : -3], [P + 0.35, -2], [m.hold - 0.35, -8]], t);   // (the breath before the picture, and out of its way after)
    return v * lift * dB(g) * clamp(u / (m.rise || 0.004)) * Math.pow(clamp((m.hold + 0.02 - t) / 0.5), 1.4);
  });
  return {x: limit(x), at: 0, wide: true};
}
function sound(id) {
  const s = S[id];
  const parts = s.p.map(p => { let x = cut(load(p.f), Math.max(0, p.a), p.b, p.rate || 1); if (!s.wide) x = mono(x); if (p.hp) x = biquad(x, 'hp', p.hp); if (p.lp || s.lp) x = biquad(x, 'lp', p.lp || s.lp); fades(x, s.in || 0.002, s.out || Math.min(0.12, x[0].length / SR * 0.35)); const at = p.at || 0; return {x, at, g: dB((p.db || 0) - level(x).max)}; });
  let x = mix(parts, Math.max(...parts.map(p => Math.round(p.at * SR) + p.x[0].length)));
  if (s.swell) { const n = x[0].length / SR; each(x, (v, t) => v * dB(-s.swell * (1 - t / n))); }
  if (s.low) x = shelf(x, 190, s.low);
  if (s.drive) { const k = s.drive / peak(x); each(x, v => Math.tanh(v * k)); }
  if (s.linger) each(x, (v, t) => v * dB(s.linger * clamp((t - 0.12) / 0.5)));   // (what falls away after it, brought up)
  if (s.room) x = room(x, s.room);
  const g = dB(s.ph - level(x).max) / (s.vol || 1); each(x, v => v * g);
  x = limit(x);
  let n = x[0].length; const quiet = peak(x) * dB(-46); while (n > 1 && x.every(c => Math.abs(c[n - 1]) < quiet)) n--;   // (nothing after it has died away)
  return {x: fades(x.map(c => c.slice(0, n)), 0, 0.03), at: s.hit, vol: s.vol, wide: s.wide};
}
function mp3(x, wide) {
  const n = x[0].length, b = new Float32Array(n * x.length); for (let i = 0; i < n; i++) for (let c = 0; c < x.length; c++) b[i * x.length + c] = x[c][i];
  const f = path.join(os.tmpdir(), `lf-victory-${process.pid}.mp3`), raw = f + '.f32';   // (into a file, not a pipe: only there can it write how much silence an MP3 starts with, 25 ms, which the phone then leaves out)
  fs.writeFileSync(raw, Buffer.from(b.buffer));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', String(x.length), '-i', raw, '-c:a', 'libmp3lame', '-b:a', wide ? '128k' : '64k', '-map_metadata', '-1', '-f', 'mp3', f], {stdio: ['ignore', 'pipe', 'pipe']});
  const out = fs.readFileSync(f); fs.rmSync(f); fs.rmSync(raw); return out;
}
function wav(x) { const n = x[0].length, ch = x.length, b = Buffer.alloc(44 + n * ch * 2); b.write('RIFF'); b.writeUInt32LE(36 + n * ch * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(ch, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * ch * 2, 28); b.writeUInt16LE(ch * 2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * ch * 2, 40); for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) b.writeInt16LE(Math.round(clamp(x[c][i], -1, 1) * 32767), 44 + (i * ch + c) * 2); return b; }

async function ask(id, n) {
  const [secs, text] = WORDS[id], key = fs.readFileSync(path.join(os.homedir(), '.lab-fighters/elevenlabs.key'), 'utf8').trim(), dir = path.join(SRC, V), tag = 'x' + Date.now().toString(36).slice(-5); fs.mkdirSync(dir, {recursive: true});
  for (let i = 1; i <= n; i++) {
    const r = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', {method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json'}, body: JSON.stringify({text, duration_seconds: secs, prompt_influence: 0.4, model_id: 'eleven_text_to_sound_v2'})});
    if (!r.ok) throw new Error(`${id}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    fs.writeFileSync(path.join(dir, `${id}.${tag}.${i}.mp3`), Buffer.from(await r.arrayBuffer())); console.log(`${id}.${tag}.${i}.mp3`);
  }
}

if (process.argv[2] === '--ask') await ask(process.argv[3], +process.argv[4] || 4);
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = arg('--wav'), out = []; let size = 0; if (dir) fs.mkdirSync(dir, {recursive: true});
  for (const id of [...Object.keys(M), ...Object.keys(S)]) {
    const s = M[id] ? music(id) : sound(id), b = mp3(s.x, s.wide), l = level(s.x); size += b.length;
    if (dir) fs.writeFileSync(path.join(dir, id + '.wav'), wav(s.x));
    console.log(id.padEnd(13), (s.x[0].length / SR).toFixed(2) + ' s', `peak ${inDb(peak(s.x) * (s.vol || 1)).toFixed(1)}`, `phone ${(l.max + inDb(s.vol || 1)).toFixed(1)} avg ${(l.avg + inDb(s.vol || 1)).toFixed(1)}`, Math.round(b.length / 1024) + ' KB');
    out.push(`  '${id}': {vol: ${s.vol || 1}, at: ${s.at}, src: 'data:audio/mpeg;base64,${b.toString('base64')}'}`);
  }
  fs.writeFileSync(path.join(ROOT, 'js/cine-sounds.js'), `// The victory films' sounds (js/cine.js): each film's own music (st-...), the picture being taken, and everything the robot does. Made with ElevenLabs\n// by tools/sfx/victory.mjs, not by hand. vol: how loud; at: how far into it the moment is that the film's key means (it starts that much early).\nwindow.LFCineSounds = {\n${out.join(',\n')}\n};\n`);
  console.log(`js/cine-sounds.js: ${out.length} sounds, ${Math.round(size / 1024)} KB of MP3`);
}
