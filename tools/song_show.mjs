// Listens to a match song and writes down what is in it, for the arena's light show (js/show.js): js/song-shows.js.
//
//   node tools/song_show.mjs            every song in js/songs (tools/song_embed.py runs this by itself after adding one)
//   node tools/song_show.mjs --check    writes nothing: fails if a song has no notes, or old ones (another beat grid or sound file)
//   node tools/song_show.mjs --look     also prints each song's bars, to read by eye
//
// Nothing about a song is typed in by hand. Its own beat grid (bpm, t0, drop: tools/song_embed.py) says where its sixteenth notes are, and
// for each of them this notes, 0 (none) to f (as strong as this song gets):
//   k  a kick landing      s  a snare or clap landing      h  a hi-hat landing
//   b  how loud each of six bands is, low to high (six digits a sixteenth: the lights along the walls)
// and once: late, how far (s) the kicks really are after the grid's beats (a song's own late, from song_embed.py --late, goes first). And for each bar:
//   e  how much is going on in it (its lift: a quiet intro is low, a drop is f)
//   m  what it is to the show: '.' calm, '-' going, '=' full, '^' building up to a drop, '!' the bar a drop lands on
import { execFileSync } from 'child_process';
import { createHash } from 'crypto';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), dir = path.join(root, 'js/songs'), out = path.join(root, 'js/song-shows.js');
const CHECK = process.argv.includes('--check'), LOOK = process.argv.includes('--look');
const SR = 22050, N = 1024, BANDS = [[30, 90], [90, 220], [220, 600], [600, 1800], [1800, 5000], [5000, 10500]];

const cos = new Float64Array(N / 2), sin = new Float64Array(N / 2), win = new Float64Array(N);
for (let i = 0; i < N / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / N); sin[i] = Math.sin(2 * Math.PI * i / N); }
for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
const re = new Float64Array(N), im = new Float64Array(N);
function power(x, at) {               // the power in each band of the N samples round at
  for (let i = 0; i < N; i++) { re[i] = (x[at - N / 2 + i] || 0) * win[i]; im[i] = 0; }
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let len = 2; len <= N; len <<= 1) {
    const h = len >> 1, st = N / len;
    for (let i = 0; i < N; i += len) for (let j = 0; j < h; j++) {
      const c = cos[j * st], s = -sin[j * st], a = i + j, b = a + h, r = re[b] * c - im[b] * s, q = re[b] * s + im[b] * c;
      re[b] = re[a] - r; im[b] = im[a] - q; re[a] += r; im[a] += q;
    }
  }
  return BANDS.map(([f0, f1]) => { let p = 0; for (let i = Math.max(1, Math.round(f0 * N / SR)); i <= f1 * N / SR; i++) p += re[i] * re[i] + im[i] * im[i]; return p; });
}
const at = (v, q) => { const s = [...v].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
const hex = v => Math.max(0, Math.min(15, Math.round(v * 15))).toString(16);

function lateness(x, S, beat) {      // s from the grid's beats to the kicks' attacks: the bass's rises over the whole song from its drop on, laid over one beat
  const H = 110, E = [], n = Math.round(beat * SR / H), ph = new Float64Array(n); let y = 0, z = 0;
  for (let i = 0; i + H < x.length; i += H) { let q = 0; for (let j = 0; j < H; j++) { y += 0.04 * (x[i + j] - y); z += 0.04 * (y - z); q += z * z; } E.push(Math.sqrt(q / H)); }
  for (let f = 3; f < E.length; f++) { const t = f * H / SR - S.t0 - (S.drop - 1) * 4 * beat; if (t >= -0.05) ph[((Math.round(t * SR / H) % n) + n) % n] += Math.max(0, E[f] - E[f - 3]); }
  const w = Math.round(0.06 * SR / H); let best = 0, bf = 0;   // (within 60 ms either way: further, and it is the grid that is wrong)
  for (let k = -w; k <= w; k++) { const v = ph[(k + n) % n] + 0.5 * (ph[(k + n - 1) % n] + ph[(k + n + 1) % n]); if (v > best) { best = v; bf = k; } }
  return Math.abs(bf) === w ? 0 : bf * H / SR - 0.012;   // (the steepest of the rise is about 12 ms after it starts)
}

function listen(S) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-show-')), mp3 = path.join(tmp, 's.mp3');
  let x;
  try {
    fs.writeFileSync(mp3, Buffer.from(S.src.slice(S.src.indexOf(',') + 1), 'base64'));
    const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', mp3, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
    x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + (raw.length & ~3)));
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  // where the kicks really start, against the grid (a grid set by ear is a few hundredths of a second out: a light would show it)
  const step = 15 / S.bpm, beat = step * 4, late = S.late != null ? S.late : lateness(x, S, beat), T0 = S.t0 + late, bars = Math.floor((x.length / SR - T0) / (16 * step)), n = bars * 16;
  // the bands every 5 ms or so, then what each sixteenth has: its loudest, and how much louder that is than just before it
  const hop = 110, F = Math.floor(x.length / hop), P = BANDS.map(() => new Float64Array(F));
  for (let f = 0; f < F; f++) power(x, f * hop).forEach((p, b) => { P[b][f] = Math.log10(p + 1e-4); });
  const top = P.map(p => at(p, 0.98)), lin = P.map((p, b) => p.map(v => 10 ** Math.max(-3, v - top[b])));   // (1: as loud as it gets)
  const fr = t => t * SR / hop, span = (b, a, z) => { let m = 0; for (let f = Math.max(0, Math.round(a)); f <= Math.min(F - 1, Math.round(z)); f++) m = Math.max(m, lin[b][f]); return m; };
  const low = (b, a, z) => { let m = 9; for (let f = Math.max(0, Math.round(a)); f <= Math.min(F - 1, Math.round(z)); f++) m = Math.min(m, lin[b][f]); return m === 9 ? 0 : m; };
  const level = BANDS.map(() => []), rise = BANDS.map(() => []);
  for (let i = 0; i < n; i++) {
    const t = T0 + i * step, a = fr(t - step * 0.25), z = fr(t + step * 0.6);
    BANDS.forEach((_, b) => { const v = span(b, a, z); level[b].push(v); rise[b].push(Math.max(0, v - low(b, fr(t - step * 0.7), fr(t + step * 0.05)))); });
  }
  const norm = (v, lo = 0.5) => { const h = Math.max(1e-6, at(v, 0.97)); return v.map(q => { const k = Math.min(1, q / h); return k < lo * 0.5 ? 0 : k; }); };
  const kick = norm(rise[0].map((v, i) => v * (0.6 + 0.4 * Math.min(1, rise[1][i] * 2)))), snare = norm(rise[3].map((v, i) => Math.sqrt(v * rise[4][i]))), hat = norm(rise[5]);
  // the bars: how much is going on in each
  const raw = Array.from({ length: bars }, (_, r) => { let q = 0; for (let i = r * 16; i < r * 16 + 16; i++) q += 0.45 * Math.sqrt(level[0][i]) + 0.2 * Math.sqrt(level[1][i]) + 0.15 * Math.sqrt(level[3][i]) + 0.2 * Math.sqrt(level[5][i]); return q / 16; });
  const e0 = at(raw, 0.05), e1 = at(raw, 0.9), e = raw.map(v => Math.max(0, Math.min(1, (v - e0) / Math.max(1e-6, e1 - e0))));
  // a drop: a bar that is full after quieter ones, at least 8 bars after the last (and the song's own drop, which its grid names)
  const m = e.map(v => v > 0.68 ? '=' : v > 0.3 ? '-' : '.'), mean = (a, z) => { let q = 0, c = 0; for (let r = Math.max(0, a); r < Math.min(bars, z); r++) { q += e[r]; c++; } return c ? q / c : 0; };
  const drops = [S.drop - 1];
  const cand = []; for (let r = 4; r < bars - 2; r++) { const up = mean(r, r + 2) - Math.min(mean(r - 2, r), e[r - 1]); if (up > 0.28 && mean(r, r + 2) > 0.62) cand.push([up + ((r - (S.drop - 1)) % 8 === 0 ? 0.3 : 0), r]); }
  for (const [, r] of cand.sort((a, b) => b[0] - a[0])) if (drops.every(d => Math.abs(d - r) >= 8)) drops.push(r);
  for (const d of drops) { m[d] = '!'; for (let r = d - 1; r >= Math.max(0, d - 4) && m[r] !== '!'; r--) if (d - r <= 2 || e[r] < 0.68) m[r] = '^'; else break; }
  return { data: { of: createHash('sha1').update([S.bpm, S.t0, S.drop, S.src].join('|')).digest('hex').slice(0, 12), late: +late.toFixed(3), bars, k: kick.map(hex).join(''), s: snare.map(hex).join(''), h: hat.map(hex).join(''),
    b: Array.from({ length: n }, (_, i) => BANDS.map((_, b) => hex(Math.sqrt(level[b][i]))).join('')).join(''), e: e.map(hex).join(''), m: m.join('') }, drops };
}

const box = { window: { dispatchEvent() {} }, CustomEvent: class {} };
const ids = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
for (const f of ids) vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), box);
const songs = box.window.LF_SONGS;
if (CHECK) {
  const have = { window: {} }; if (fs.existsSync(out)) vm.runInNewContext(fs.readFileSync(out, 'utf8'), have);
  const bad = Object.keys(songs).filter(id => { const S = songs[id], w = (have.window.LF_SHOWS || {})[id]; return !w || w.of !== createHash('sha1').update([S.bpm, S.t0, S.drop, S.src].join('|')).digest('hex').slice(0, 12); });
  if (bad.length) { console.error('no light show, or an old one, for: ' + bad.join(', ') + ' (run node tools/song_show.mjs)'); process.exit(1); }
  console.log('every song has its light show: ' + Object.keys(songs).join(', '));
} else {
  const lines = [];
  for (const id of Object.keys(songs)) {
    const S = songs[id], r = listen(S); lines.push(`  ${JSON.stringify(id)}: ${JSON.stringify(r.data)}`);
    console.log(`${id}: ${r.data.bars} bars, drops at bars ${r.drops.map(d => d + 1).sort((a, b) => a - b).join(', ')}, kicks ${Math.round(r.data.late * 1000)} ms after the grid`);
    if (LOOK) { console.log('  ' + r.data.m); console.log('  ' + r.data.e); for (const b of [S.drop - 1, S.drop, S.loop[0] + 7]) console.log(`  bar ${b + 1}  k ${r.data.k.slice(b * 16, b * 16 + 16)}  s ${r.data.s.slice(b * 16, b * 16 + 16)}  h ${r.data.h.slice(b * 16, b * 16 + 16)}`); }
  }
  fs.writeFileSync(out, `// What is in each match song, sixteenth by sixteenth, for the arena's light show (js/show.js). Made by tools/song_show.mjs, which says what the\n// letters mean: not by hand.\nwindow.LF_SHOWS = {\n${lines.join(',\n')}\n};\n`);
  console.log(`js/song-shows.js: ${Object.keys(songs).length} songs, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}
