// Makes the game's missing sound effects with ElevenLabs (tools/sfx/README.md): each one of sounds.mjs asked for a few times over, every
// take trimmed, set to an even loudness and listened to (listen.swift), and the best ones put forward for the owner to review.
//   node tools/sfx/make.mjs [id ...]          every sound, or just these      --takes 4   how many of each to ask for
//   node tools/sfx/make.mjs id --again        new takes of it (the old ones are kept, and stay in the running)
// Nothing is paid for twice: a take is kept by its words, length and number. The key: ~/.lab-fighters/elevenlabs.key (see tools/content/voice.mjs).
// Out (LF_SFX, else source_assets/sounds/elevenlabs, never in git): takes/ as they came, ready/<id>-<a|b|...>.wav and .mp3, list.json.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { SOUNDS } from './sounds.mjs'; import { elevenKey } from '../content/voice.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs');
const T = path.join(OUT, 'takes'), R = path.join(OUT, 'ready'), W = path.join(OUT, 'work'), SR = 44100;
for (const d of [T, R, W]) fs.mkdirSync(d, {recursive: true});
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv[i + 1]; };
const per = +(opt('takes') || 4), again = argv.includes('--again'), only = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--takes');
for (const o of only) if (!SOUNDS.some(s => s.id === o)) throw new Error(`No sound called ${o}`);
const todo = SOUNDS.filter(s => !s.own && (!only.length || only.includes(s.id))), dB = x => 20 * Math.log10(Math.max(x, 1e-7));
const LIST = path.join(OUT, 'list.json'), list = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, 'utf8')) : {};
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], {maxBuffer: 1 << 28});

// ---------- asking for it
const key = elevenKey(); let cost = 0;
const tag = (s, w = 0) => crypto.createHash('sha1').update(s.prompts[w] + '|' + s.dur).digest('hex').slice(0, 6);
const wayOf = (s, f) => s.prompts.findIndex((p, w) => f.split('.')[1] === tag(s, w));
const had = s => fs.readdirSync(T).filter(f => f.startsWith(s.id + '.') && (s.round === 1 || wayOf(s, f) >= 0)).sort();   // <id>.<words' tag>.<n>.mp3 (remade for the owner: only the new ones)
async function ask(s, w, n) {
  const file = path.join(T, `${s.id}.${tag(s, w)}.${n}.mp3`); if (fs.existsSync(file)) return;
  if (!key) throw new Error('No ElevenLabs key: put it in ~/.lab-fighters/elevenlabs.key');
  for (let go = 0; ; go++) {
    const r = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', {method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json'},
      body: JSON.stringify({text: s.prompts[w], duration_seconds: s.dur, prompt_influence: n % 2 ? 0.35 : 0.65, model_id: 'eleven_text_to_sound_v2'})});
    if (r.ok) { cost += +(r.headers.get('character-cost') || 0); fs.writeFileSync(file, Buffer.from(await r.arrayBuffer())); return; }
    const why = (await r.text()).slice(0, 300);
    if (go > 5 || ![429, 500, 502, 503].includes(r.status)) throw new Error(`${s.id}: ElevenLabs said ${r.status}: ${why}`);
    await new Promise(f => setTimeout(f, 1500 * (go + 1)));
  }
}
const jobs = todo.flatMap(s => s.prompts.flatMap((p, w) => { const k = had(s).filter(f => f.includes(tag(s, w))).length, n = again ? k + per : per; return Array.from({length: n}, (_, i) => [s, w, i + 1]); }));
let at = 0; const fails = [];
await Promise.all(Array.from({length: 4}, async () => { while (at < jobs.length) { const [s, w, n] = jobs[at++]; try { await ask(s, w, n); } catch (e) { fails.push(e.message); } } }));
if (fails.length) console.log('FAILED', [...new Set(fails)].slice(0, 5));

// ---------- trimming it and setting its loudness
// a beat's speed, from how well its hits line up with themselves a beat later (looked for within a quarter of the speed asked for)
function speed(src, bpm) {
  const raw = ff('-i', src, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'), x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), h = 40, e = [];
  for (let i = 0; i + h <= x.length; i += h) { let v = 0; for (let j = i; j < i + h; j++) v += x[j] * x[j]; e.push(Math.log(v / h + 1e-5)); }
  const d = e.map((v, i) => Math.max(0, v - (e[i - 1] ?? v))), at = L => { let s = 0; for (let i = 0; i + 2 * L < d.length; i++) s += d[Math.round(i)] * ((d[Math.round(i + L)] || 0) + 0.5 * (d[Math.round(i + 2 * L)] || 0)); return s / (d.length - 2 * L); };
  let best = 0, b = bpm; for (let k = 0.78; k <= 1.28; k += 0.004) { const L = 60 / (bpm * k) * 200, v = at(L) + at(L + 0.5) + at(L - 0.5); if (v > best) { best = v; b = bpm * k; } }
  return b;
}
function clean(s, src, name) {
  if (s.bpm) { const b = speed(src, s.bpm), f = path.join(W, name + '.beat.wav'); ff('-i', src, '-af', `atempo=${(s.bpm / b).toFixed(4)}`, f); src = f; }
  const raw = ff('-i', src, '-af', 'highpass=f=28', '-ac', '2', '-ar', SR, '-f', 'f32le', '-'), x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), n = x.length / 2;
  const win = Math.round(SR * 0.005), lv = []; let peak = 0, clip = 0;
  for (let i = 0; i + win <= n; i += win) { let e = 0; for (let j = i; j < i + win; j++) { const a = x[2 * j], b = x[2 * j + 1]; e += (a * a + b * b) / 2; peak = Math.max(peak, Math.abs(a), Math.abs(b)); if (Math.abs(a) > 0.995) clip++; } lv.push(Math.sqrt(e / win)); }
  const top = Math.max(...lv), iTop = lv.indexOf(top); let a = 0, b = lv.length;
  while (a < lv.length && lv[a] < top * (s.shape === 'hit' ? 0.06 : 0.02)) a++;                       // from where it starts
  while (b > a && lv[b - 1] < top * 0.004) b--;                                                          // to where it has died away
  a = Math.max(0, a * 0.005 - 0.004); b = b * 0.005;
  a += (s.start || [])[Math.max(0, wayOf(s, name))] || 0;                                                // (one that takes a moment to get going: from there)
  if (s.shape === 'build') { b = Math.min(b, iTop * 0.005 + 0.06); a = Math.max(a, b - s.keep); }          // (one that builds ends as it peaks)
  if (s.shape === 'even' && b - a > s.keep) {                                                              // (one that goes on: its most even stretch)
    const k = Math.round(s.keep / 0.005), low = i => { const q = []; for (let j = i; j < i + k; j += 20) q.push(Math.max(...lv.slice(j, j + 20))); q.sort((g, h) => g - h); return q[Math.floor(q.length * 0.15)]; };
    let top2 = -1; for (let i = Math.round(a / 0.005); i + k <= b / 0.005; i += 10) { const v = low(i); if (v > top2 * 1.05) { top2 = v; a = i * 0.005; } } b = a + s.keep;
  }
  const cut = b - a > s.keep, len = Math.min(b - a, s.keep), fade = s.shape === 'build' ? 0.03 : Math.min(cut ? Math.max(0.03, len * 0.22) : 0.03, 0.5);
  const i0 = Math.round(a * SR), m = Math.max(1, Math.round(len * SR)), y = new Float32Array(m * 2), nf = Math.round(fade * SR), ni = Math.round(0.002 * SR);
  for (let i = 0; i < m; i++) { const k = Math.min(1, i / ni) * (i > m - nf ? Math.cos((i - m + nf) / nf * Math.PI / 2) : 1); y[2 * i] = (x[2 * (i0 + i)] || 0) * k; y[2 * i + 1] = (x[2 * (i0 + i) + 1] || 0) * k; }
  if (s.trail) {                 // (a burst and what follows it: that is brought to a steady fall, so a phone's speaker still has it at the end. trail: from so many dB under the burst, to)
    const h = Math.round(SR * 0.02), q = []; for (let i = 0; i < m; i += h) { let e = 0, c = 0; for (let j = Math.max(0, i - 4 * h); j < Math.min(m, i + 5 * h); j++, c++) e += (y[2 * j] ** 2 + y[2 * j + 1] ** 2) / 2; q.push(Math.sqrt(e / c)); }
    const from = 0.35, top3 = Math.max(...q.slice(0, Math.ceil(from * 50))), want = q.map((v, i) => { const t = i * h / SR; return t < from ? 0 : Math.max(-14, Math.min(18, dB(top3) - s.trail[0] - (s.trail[1] - s.trail[0]) * (t - from) / (len - from) - dB(v))); });
    const soft = want.map((v, i) => { const w = want.slice(Math.max(0, i - 5), i + 6); return w.reduce((g, u) => g + u, 0) / w.length; });
    for (let i = 0; i < m; i++) { const k = i / h, j = Math.min(soft.length - 1, Math.floor(k)), z = Math.min(soft.length - 1, j + 1), f = 10 ** ((soft[j] + (soft[z] - soft[j]) * (k - j)) / 20) * (i > m - nf ? Math.cos((i - m + nf) / nf * Math.PI / 2) : 1); y[2 * i] *= f; y[2 * i + 1] *= f; }
  }
  const w50 = Math.min(m, Math.round(SR * 0.05)), hop = Math.max(1, Math.round(w50 / 4)); let loud = 0, tLoud = 0; const env = [];
  for (let i = 0; i + w50 <= m; i += hop) { let e = 0; for (let j = i; j < i + w50; j++) e += (y[2 * j] ** 2 + y[2 * j + 1] ** 2) / 2; const r = Math.sqrt(e / w50); env.push(r); if (r > loud) { loud = r; tLoud = i / SR; } }
  const g = Math.min(10 ** (s.level / 20) / loud, 8 / 1); for (let i = 0; i < y.length; i++) y[i] *= g;
  const f32 = path.join(W, name + '.f32'), wav = path.join(W, name + '.wav'); fs.writeFileSync(f32, Buffer.from(y.buffer));
  ff('-f', 'f32le', '-ar', SR, '-ac', '2', '-i', f32, '-af', 'alimiter=limit=0.89:attack=0.5:release=40:level=false', '-c:a', 'pcm_s16le', wav); fs.rmSync(f32);
  ff('-i', wav, '-af', `adelay=200:all=1,apad=whole_dur=${Math.max(1.6, len + 0.6).toFixed(2)}`, '-ac', '1', path.join(W, name + '.ear.wav'));   // (the classifier needs a second or more to listen to)
  let late = 0; for (let i = 0; i < env.length; i++) if (i * hop / SR > tLoud + 0.3 && env[i] > loud * 0.5) late = Math.max(late, env[i] / loud);
  const tail = cut ? dB(Math.sqrt(x.slice(2 * (i0 + m), 2 * (i0 + m) + 2 * w50).reduce((q, v) => q + v * v, 0) / (2 * w50)) / loud) : -99;
  // where its sound sits, low or high, at its start and its end: rising (over 1) or falling
  const mid = (from, to) => { let z = 0, e = 0; for (let i = from + 1; i < to; i++) { const u = y[2 * i] + y[2 * i + 1], v = y[2 * i - 2] + y[2 * i - 1]; z += (u - v) ** 2; e += u * u; } return Math.sqrt(z / (e || 1)); };
  const q = Math.floor(m / 4), lean = mid(Math.floor(q * (s.shape === 'build' ? 0.2 : 0)), q * 2) && mid(q * 2, q * 4) / mid(0, q * 2);
  const mean = [...env].sort((g, h) => g - h)[Math.floor(env.length * 0.15)] / loud;
  return {name, wav, lean: +lean.toFixed(2), even: +mean.toFixed(3), len: +len.toFixed(3), tLoud: +tLoud.toFixed(3), late: +late.toFixed(2), tail: +tail.toFixed(1), clip: +(clip / n).toFixed(4), quiet: +dB(top).toFixed(1), full: env.filter(r => r > loud * 0.05).length * hop / SR / s.keep};
}
// ---------- how well a take fits what was asked
const VOICE = ['speech', 'shout', 'yell', 'screaming', 'whispering', 'singing', 'choir_singing', 'rapping', 'humming', 'laughter', 'babble', 'crowd'];
function score(s, t) {
  const p = k => t.heard[k] || 0, hit = Math.max(0, ...s.hear.map(p)), voice = Math.max(...VOICE.map(p)), music = Math.max(p('keyboard_musical'), p('singing'));
  const ban = Math.max(0, ...s.ban.map(p));
  let q = hit - 1.2 * ban - (s.ban.length ? 0.35 * p('keyboard_musical') : 0) - (s.tune ? 0.7 : 1.5) * voice - (s.tune || s.ban.length || s.hear.includes('synthesizer') ? 0 : 0.6 * music);
  if (s.shape === 'hit') { q += t.tLoud < 0.12 ? 0.4 : -Math.min(0.8, t.tLoud); if (!s.tune) q -= 0.3 * t.late; }
  if (s.shape === 'build') q += (t.tLoud > t.len * 0.6 ? 0.4 : -0.4) - (t.len < s.keep * 0.6 ? 0.8 : 0);
  if (s.shape === 'swell') q += t.tLoud > t.len * 0.25 ? 0.5 : -0.6;
  if (s.after) q += t.len - t.tLoud > s.after ? 0.4 : -0.6;
  if (s.shape === 'even') q += t.even > 0.12 && t.len > s.keep * 0.9 ? 0.5 : -0.5;
  if (s.pitch) q += 0.5 * Math.max(-1, Math.min(1, Math.log2(t.lean || 1) * 1.5 * s.pitch));
  if (t.full < 0.4 && s.keep > 0.4) q -= 0.5 * (0.4 - t.full) / 0.4;
  if (t.tail > -14) q -= 0.25;
  if (t.clip > 0.01) q -= 0.2;
  if (t.quiet < -38) q -= 0.5;
  return +q.toFixed(3);
}
const all = [];
for (const s of todo) for (const f of had(s)) all.push([s, clean(s, path.join(T, f), f.replace(/\.mp3$/, '')), f]);
if (all.length) {
  const bin = path.join(W, 'listen'); execFileSync('swiftc', ['-O', path.join(here, 'listen.swift'), '-o', bin], {stdio: ['ignore', 'ignore', 'pipe']});
  const heard = {}; for (let i = 0; i < all.length; i += 60) for (const l of execFileSync(bin, all.slice(i, i + 60).map(q => path.join(W, q[1].name + '.ear.wav')), {maxBuffer: 1 << 26}).toString().trim().split('\n')) { const j = JSON.parse(l); heard[path.basename(j.file, '.ear.wav')] = j.heard; }
  for (const [s, t, f] of all) { t.heard = heard[t.name] || {}; t.score = score(s, t); t.from = f; }
}
for (const s of todo) {
  const mine = all.filter(q => q[0] === s).map(q => q[1]).sort((a, b) => b.score - a.score), ways = s.prompts.length > 1 ? s.prompts.map((p, w) => mine.find(t => s.use && t.from.startsWith(`${s.id}.${tag(s, w)}.${s.use[w]}.`)) || mine.find(t => wayOf(s, t.from) === w)).filter(Boolean) : [];
  const best = [...ways, ...mine.filter(t => !ways.includes(t))].slice(0, s.takes);   // (several ideas of it: the best of each)
  for (const f of fs.readdirSync(R)) if (f.startsWith(s.id + '-') && /^(r\d+)?[a-z]\.(wav|mp3)$/.test(f.slice(s.id.length + 1))) fs.rmSync(path.join(R, f));
  list[s.id] = best.map((t, i) => { const n = `${s.id}-${s.round > 1 ? 'r' + s.round : ''}${'abcdef'[i]}`; fs.copyFileSync(t.wav, path.join(R, n + '.wav')); ff('-i', t.wav, '-c:a', 'libmp3lame', '-b:a', '128k', path.join(R, n + '.mp3')); const top = Object.entries(t.heard).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + ' ' + v); return {file: n, len: t.len, score: t.score, from: t.from, tLoud: t.tLoud, tail: t.tail, heard: top}; });
}
fs.writeFileSync(LIST, JSON.stringify(list, null, 1));
console.log(`${todo.length} sounds, ${all.length} takes, ${cost} credits used`);
