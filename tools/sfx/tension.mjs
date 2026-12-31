// The end of a match's two sounds (2026-12-30), made into takes for the owner to pick from: their announcer's "Double speed!" as the late cooldowns
// start, and the heartbeat of health in the red. What ElevenLabs is asked for, which of its takes are put forward, and what is done to each.
//   node tools/sfx/tension.mjs                  builds ready/ and list.json from the takes in PICK (nothing is asked for or paid)
//   node tools/sfx/tension.mjs --ask ds1 4      4 more takes of one of ASK (kept in LF_SFX/tension/, never in git)
// The announcer is the voice of the countdown and the knockout, and goes over the same loudspeakers (tools/announcer_pa.py). A heartbeat is one beat,
// cut out of a longer recording: a phone's speaker plays nothing much under 250 Hz, where a heart is, so its knock is brought up; and its two thumps are set
// GAP apart, as the bar's two jumps are (hpbeat in index.html), so it still fits the quickest beat, 0.58 s. The page plays it quickening, as in a match.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url'; import { elevenKey } from '../content/voice.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs'), T = path.join(OUT, 'tension'), R = path.join(OUT, 'ready'), SR = 44100;
const VOICE = 'iJohbsqhbjphJZN8V1rz';     // "Bad Chemistry Announcer", the owner's own on ElevenLabs
export const ASK = {
  ds1: {say: '[excited] [shouting] DOUBLE SPEED!'}, ds2: {say: '[shouting] Double... SPEED!'}, ds3: {say: '[excited] [shouting] DOUBLE SPEEEED!'},
  ds4: {say: "[hyped arena announcer] [shouting] IT'S DOUBLE SPEED!"}, dc1: {say: '[excited] [shouting] DOUBLE COOLDOWN SPEED!'},
  real: {sound: 'A steady human heartbeat, lub-dub, lub-dub, lub-dub, one per second. Loud, close, heavy chest thumps with a firm woody knock on each, clearly heard on a small phone speaker. No music, no voice.'},
  cine: {sound: 'Tense cinematic heartbeat, lub-dub, lub-dub, lub-dub, one per second. Huge punchy tom drum thuds with a gritty knock and a hard attack, thriller film sound design. No music, no voice.'},
  dark: {sound: 'Danger heartbeat for a video game, lub-dub, lub-dub, lub-dub, one per second. Heavy distorted thumps, each with a short dark electric buzz and crunch inside it. No music, no beeps, no voice.'},
  cine2: {sound: 'Suspense thriller heartbeat sound effect: two punchy low drum knocks close together, lub-dub, then a full second of silence, repeating slowly. Tight, dry, hard wooden attack, very loud. No music, no voice.'},
  knock: {sound: 'Heartbeat made of a heavy boxing glove hitting a leather punching bag: thump-thump, then silence, thump-thump, then silence. Slow, close, dry, punchy. No music, no voice.'},
  dark2: {sound: 'Danger heartbeat for a sci-fi game: buzz-thump, buzz-thump, then silence, repeating slowly once a second. Two short distorted bass synth thumps with an electric crackle, tight and dry. No music, no beeps, no voice.'}
};
// the takes put forward, in the page's order. Announcer: tempo (quicker, same pitch). Heartbeat: lub, dub (s into the take that each thump starts),
// keep (s of each), drive (how hard it is pushed, which gives a small speaker more of it to play; too hard and it buzzes), soft (dB the second is under the first)
export const PICK = {
  'double-speed': [{take: 'ds1-4'}, {take: 'ds3-2', tempo: 1.12}, {take: 'dc1-4', tempo: 1.12}],
  'hp-low': [{take: 'real-4', lub: 0.02, dub: 0.33, keep: 0.2, drive: 2.2}, {take: 'knock-1', lub: 1.2, dub: 1.36, keep: 0.15, drive: 1.4}, {take: 'dark2-4', lub: 0.01, dub: 0.21, keep: 0.19, drive: 5}]
};
const LEVEL = {'double-speed': -12, 'hp-low': -14}, GAP = 0.2, SOFT = 3, BEATS = [1, 1, 1, 0.78, 0.78, 0.78, 0.58, 0.58, 0.58, 0.58];   // (hpBeat in index.html)
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a], {maxBuffer: 1 << 28}), dB = x => 20 * Math.log10(Math.max(x, 1e-7));
const read = (f, af) => { const b = ff('-i', f, ...(af ? ['-af', af] : []), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const write = (x, f) => { const raw = f + '.f32'; fs.writeFileSync(raw, Buffer.from(x.buffer, x.byteOffset, x.byteLength)); ff('-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', raw, '-af', 'alimiter=limit=0.89:attack=0.5:release=40:level=false', '-c:a', 'pcm_s16le', f + '.wav'); fs.rmSync(raw); };
const loud = x => { const w = Math.round(SR * 0.05); let m = 0, at = 0; for (let i = 0; i + w <= x.length; i += w >> 2) { let e = 0; for (let j = i; j < i + w; j++) e += x[j] * x[j]; e = Math.sqrt(e / w); if (e > m) { m = e; at = i / SR; } } return [m, at]; };
const most = x => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0), level = (x, db) => { const g = 10 ** (db / 20) / loud(x)[0]; return x.map(v => v * g); };

async function ask(id, n) {
  const A = ASK[id], key = elevenKey(), k0 = fs.readdirSync(T).filter(f => f.startsWith(id + '-')).length; if (!A) throw new Error('No ' + id + ' in ASK');
  await Promise.all(Array.from({length: n}, async (_, i) => {
    const r = await fetch('https://api.elevenlabs.io/v1/' + (A.say ? `text-to-speech/${VOICE}` : 'sound-generation') + '?output_format=mp3_44100_192', {method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json'},
      body: JSON.stringify(A.say ? {text: A.say, model_id: 'eleven_v3', voice_settings: {stability: 0}} : {text: A.sound, duration_seconds: 6, prompt_influence: i % 2 ? 0.7 : 0.4, model_id: 'eleven_text_to_sound_v2'})});
    if (!r.ok) throw new Error(`ElevenLabs said ${r.status}: ${(await r.text()).slice(0, 200)}`);
    fs.writeFileSync(path.join(T, `${id}-${k0 + i + 1}.mp3`), Buffer.from(await r.arrayBuffer()));
  }));
}
function announcer(p, name) {     // the words alone, over the match's loudspeakers
  const src = path.join(T, p.take + '.mp3'), x = read(src), top = most(x); let a = 0, b = x.length; while (Math.abs(x[a]) < top * 0.04) a++; while (Math.abs(x[b - 1]) < top * 0.03) b--;
  const cut = path.join(T, 'cut.wav'); ff('-ss', Math.max(0, a / SR - 0.015).toFixed(3), '-to', (b / SR + 0.05).toFixed(3), '-i', src, ...(p.tempo ? ['-af', `atempo=${p.tempo}`] : []), '-ar', String(SR), cut);
  execFileSync('python3', [path.join(here, '../announcer_pa.py'), cut, T, 'x', 'pa-'], {stdio: ['ignore', 'ignore', 'inherit']});
  const y = level(read(path.join(T, 'pa-x.wav')), LEVEL['double-speed']); let z = y.length; const m = most(y); while (Math.abs(y[z - 1]) < m * 0.012) z--;
  const o = y.slice(0, z), nf = Math.min(z, Math.round(0.25 * SR)); for (let i = 0; i < nf; i++) o[z - 1 - i] *= Math.sin(i / nf * Math.PI / 2);
  for (const f of ['cut.wav', 'pa-x.wav']) fs.rmSync(path.join(T, f)); write(o, name); return o;
}
function heartbeat(p, name) {     // one beat: its two thumps, each cut out, its knock brought up
  const src = path.join(T, p.take + '.mp3'), raw = read(src, 'highpass=f=45'), top = Math.max(...[p.lub, p.dub].map(t => most(raw.slice(Math.round(t * SR), Math.round((t + p.keep) * SR)))));
  const x = read(src, `highpass=f=45,volume=${(p.drive / top).toFixed(3)},asoftclip=type=tanh,bass=g=-9:f=140:w=0.7,equalizer=f=420:t=q:w=0.8:g=8,equalizer=f=1100:t=q:w=0.9:g=6`);
  const o = new Float32Array(Math.round((GAP + p.keep) * SR)), n = Math.round(p.keep * SR), ni = Math.round(0.002 * SR);
  [p.lub, p.dub].forEach((t, k) => { const y = level(x.slice(Math.round(t * SR), Math.round(t * SR) + n), -k * (p.soft ?? SOFT)); for (let i = 0; i < y.length; i++) o[Math.round(k * GAP * SR) + i] += y[i] * Math.min(1, i / ni) * (i > n * 0.6 ? Math.cos((i / n - 0.6) / 0.4 * Math.PI / 2) : 1); });
  const y = level(o, LEVEL['hp-low']); write(y, name); return y;
}
const [cmd, id, n] = process.argv.slice(2); fs.mkdirSync(T, {recursive: true});
if (cmd === '--ask') { await ask(id, +(n || 3)); console.log(fs.readdirSync(T).filter(f => f.startsWith(id + '-')).join(' ')); } else {
  const LIST = path.join(OUT, 'list.json'), list = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  for (const [id, takes] of Object.entries(PICK)) {
    list[id] = takes.map((p, i) => {
      const file = `${id}-${'abc'[i]}`, name = path.join(R, file), y = (id === 'hp-low' ? heartbeat : announcer)(p, name); let heard = name + '.wav';
      if (id === 'hp-low') { const end = BEATS.reduce((a, b) => a + b, 0), q = new Float32Array(Math.round(end * SR)); let t = 0; for (const b of BEATS) { const at = Math.round(t * SR); y.forEach((v, j) => { if (at + j < q.length) q[at + j] += v; }); t += b; } write(q, heard = path.join(T, 'beats')); heard += '.wav'; }
      ff('-i', heard, '-c:a', 'libmp3lame', '-b:a', '128k', name + '.mp3'); if (id === 'hp-low') fs.rmSync(heard);
      const phone = read(name + '.wav', 'highpass=f=250:p=2,highpass=f=250:p=2');
      const t = {file, len: +(y.length / SR).toFixed(3), from: 'tension/' + p.take + '.mp3', tLoud: +loud(y)[1].toFixed(3)}; console.log(file.padEnd(16), t.len + ' s', 'on a phone ' + (dB(loud(phone)[0]) - dB(loud(read(name + '.wav'))[0])).toFixed(1) + ' dB under', t.from); return t;
    });
  }
  fs.writeFileSync(LIST, JSON.stringify(list, null, 1));
}
