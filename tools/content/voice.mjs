// The clip factory's voiceover (tools/content/README.md): each line of a clip's script as a WAV, with when every word is said
// (for the captions). ElevenLabs when its key is on this Mac, otherwise the free Kokoro voice (voice_kokoro.py).
// Every line is kept (clips/cache/voice/), keyed by its words and the voice, so a line is only ever made, and paid for, once.
// The ElevenLabs key: ~/.lab-fighters/elevenlabs.key (one line), or ELEVENLABS_API_KEY. Never in the repo.
// The voice's settings: tools/content/voice.json. With "take": true a clip's lines are read in one go, as one performance (the
// way a person records a voiceover), then cut apart at the lines; otherwise each line on its own. Directions in brackets, like
// [excited] or [deadpan], are for ElevenLabs' v3 voices: never said, never in the captions (and left out for Kokoro).
// As a module: makeVoice(lines, {cache, engine}) -> [{text, file, dur, words: [{w, a, b}]}] (a, b: seconds into the line)
// From the shell: node tools/content/voice.mjs "A line." ["Another."]   (prints where each was saved; --engine kokoro to force it)
//                 node tools/content/voice.mjs --voices                 (lists the ElevenLabs voices on the account)
//                 node tools/content/voice.mjs --voice VOICE_ID "line"  (another ElevenLabs voice than voice.json's)
import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const SET = JSON.parse(fs.readFileSync(path.join(here, 'voice.json'), 'utf8'));
const VENV = process.env.LF_CONTENT_VENV || path.join(os.homedir(), '.lab-fighters/content-venv');
export function elevenKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const f = path.join(os.homedir(), '.lab-fighters/elevenlabs.key');
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : null;
}
const probe = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();

export const untag = s => s.replace(/\[[^\]]*\]\s*/g, '').replace(/\s+/g, ' ').trim();   // a line without its directions

// ElevenLabs: the text as a WAV (at E.tempo: a little quicker, same pitch) and, letter by letter, when each is said
async function elevenRaw(text, file, key, E) {
  const ask = () => fetch(`https://api.elevenlabs.io/v1/text-to-speech/${E.voice_id}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json'},
    body: JSON.stringify({text, model_id: E.model_id, voice_settings: E.voice_settings})
  });
  let r = await ask();
  for (let n = 0; r.status === 429 && n < 20; n++) { await new Promise(go => setTimeout(go, 3000 + Math.random() * 4000)); r = await ask(); }   // (too many at once, with several clips being made: a moment, then again; nothing was charged)
  if (!r.ok) throw new Error(`ElevenLabs said ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const j = await r.json(), k = E.tempo || 1;
  const mp3 = file.replace(/\.wav$/, '.mp3');
  fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, ...(k !== 1 ? ['-af', `atempo=${k}`] : []), '-ar', '48000', '-ac', '1', file]);
  fs.rmSync(mp3);
  const al = j.alignment || j.normalized_alignment;
  return {chars: al.characters, a: al.character_start_times_seconds.map(t => t / k), b: al.character_end_times_seconds.map(t => t / k)};
}
// letters [from, to) of an alignment as words, times from t0; a direction in brackets is no word
function wordsOf(al, from, to, t0) {
  const words = []; let cur = null, tag = false;
  for (let i = from; i < to; i++) {
    const ch = al.chars[i];
    if (ch === '[') tag = true;
    if (tag) { if (ch === ']') tag = false; continue; }
    if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } continue; }
    if (!cur) cur = {w: '', a: +(al.a[i] - t0).toFixed(3), b: 0};
    cur.w += ch; cur.b = +(al.b[i] - t0).toFixed(3);
  }
  if (cur) words.push(cur);
  return words;
}
async function eleven(text, file, key, E) { const al = await elevenRaw(text, file, key, E); return wordsOf(al, 0, al.chars.length, 0); }
// How long each take laughs, in seconds (voice_laughs.swift: Apple's sound classifier, on this Mac). Built once, kept with the voice
// cache; where it can't be built (no Swift) no take is marked down for laughing.
export function laughsIn(files, dir) {
  const src = path.join(here, 'voice_laughs.swift'), id = crypto.createHash('sha1').update(fs.readFileSync(src)).digest('hex').slice(0, 8), bin = path.join(dir, `laughs-${id}`);
  try {
    if (!fs.existsSync(bin)) { const tmp = `${bin}.${process.pid}`; execFileSync('swiftc', ['-O', src, '-o', tmp], {stdio: ['ignore', 'ignore', 'pipe']}); fs.renameSync(tmp, bin); }
    return execFileSync(bin, files).toString().trim().split('\n').map(l => JSON.parse(l).laughs);
  } catch (e) { console.warn('voice: laughs not measured (' + String(e.message).split('\n')[0] + ')'); return files.map(() => 0); }
}
// A take's score: how far its pitch moves (semitones), less for one that drags, and less for each second of laughing beyond what the
// script asks for (a second for each [laughs]). A giggle throws the pitch about, so before 2026-12-23 it helped a take win.
export const scoreTake = (g, quick, text) => +(g.spread - 3 * (g.dur / quick - 1) - 2 * Math.max(0, (g.laughs || 0) - (text.match(/\[[^\]]*(?:laugh|giggl|chuckl)[^\]]*\]/gi) || []).length)).toFixed(3);
// E.takes readings of the whole script, and the liveliest kept (voice_lively.py: how far its pitch moves, less for a take that
// drags or giggles): each reading is a new performance, and some come out flat or robotic (the owner, 2026-12-21: "more enthusiasm", "other
// times they sounded very AI"). What each scored is kept beside the take (.pick.json).
async function bestTake(text, takeFile, key, E) {
  const n = Math.max(1, E.takes | 0);
  if (n === 1) return elevenRaw(text, takeFile, key, E);
  const tries = [];
  for (let i = 0; i < n; i++) { const f = takeFile.replace(/\.wav$/, `-try${i}.wav`); tries.push({f, al: await elevenRaw(text, f, key, E)}); }
  const got = execFileSync(path.join(VENV, 'bin/python'), [path.join(here, 'voice_lively.py')], {input: tries.map(t => t.f).join('\n')}).toString().trim().split('\n').map(l => JSON.parse(l));
  const quick = Math.min(...got.map(g => g.dur)), laughs = laughsIn(tries.map(t => t.f), path.dirname(takeFile));
  tries.forEach((t, i) => { Object.assign(t, got[i], {laughs: laughs[i]}); t.score = scoreTake(t, quick, text); });
  const best = tries.reduce((m, t) => t.score > m.score ? t : m);
  fs.copyFileSync(best.f, takeFile);
  fs.writeFileSync(takeFile.replace(/\.wav$/, '.pick.json'), JSON.stringify(tries.map(x => { const {f, al, ...r} = x; return Object.assign(r, {kept: x === best || undefined}); })));
  for (const t of tries) fs.rmSync(t.f, {force: true});
  return best.al;
}
// one take of every line, cut apart where one line ends and the next begins (in the quiet between them, with a short fade)
async function elevenTake(todo, key, E, takeFile) {
  const parts = [], spans = [];
  for (const o of todo) {          // (a line ends as a sentence, or as it was written: "a rubber hand,")
    const t = /[\w"')\]]$/.test(o.text.trim()) ? o.text.trim() + '.' : o.text.trim();
    spans.push([parts.join(' ').length + (parts.length ? 1 : 0)]); parts.push(t); spans[spans.length - 1].push(parts.join(' ').length);
  }
  const text = parts.join(' '), al = await bestTake(text, takeFile, key, E), len = probe(takeFile);
  const first = (s, e) => { for (let i = s; i < e; i++) if (!/\s/.test(al.chars[i])) return i; return s; };
  const last = (s, e) => { for (let i = e - 1; i >= s; i--) if (!/\s/.test(al.chars[i])) return i; return e - 1; };
  const on = spans.map(([s, e]) => [al.a[first(s, e)], al.b[last(s, e)]]);
  todo.forEach((o, i) => {
    const a = Math.max(i ? (on[i - 1][1] + on[i][0]) / 2 : 0, on[i][0] - 0.08), b = Math.min(i < todo.length - 1 ? (on[i][1] + on[i + 1][0]) / 2 : len, on[i][1] + 0.18);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', takeFile, '-af', `atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=N/SR/TB,afade=t=in:d=0.012,areverse,afade=t=in:d=0.03,areverse`, o.file]);
    o.words = wordsOf(al, spans[i][0], spans[i][1], a);
  });
}

// where a line's speech starts and ends (the voice leaves a little quiet round it; a laugh counts as speech)
export function speechSpan(file) {
  const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], {maxBuffer: 1 << 28});
  const n = raw.length / 2, win = 80, lv = [];
  for (let i = 0; i + win <= n; i += win) { let e = 0; for (let j = i; j < i + win; j++) { const v = raw.readInt16LE(j * 2) / 32768; e += v * v; } lv.push(Math.sqrt(e / win)); }
  const peak = Math.max(...lv, 1e-6), on = lv.map(v => v > peak * 0.08);
  const a = on.indexOf(true), b = on.lastIndexOf(true);
  return [Math.max(0, a) * win / 8000, (b < 0 ? lv.length : b + 1) * win / 8000];
}
// Kokoro gives no timings: the words share the speech by how long they are to say (vowel groups, with a little for each letter)
function spread(text, [a, b]) {
  const ws = text.split(/\s+/).filter(Boolean), weight = w => (w.replace(/[^a-z]/gi, '').match(/[aeiouy]+/gi) || ['']).length + w.length * 0.12 + (/[,.!?;:]$/.test(w) ? 0.6 : 0);
  const tot = ws.reduce((s, w) => s + weight(w), 0) || 1;
  let t = a;
  return ws.map(w => { const d = (b - a) * weight(w) / tot, o = {w, a: +t.toFixed(3), b: +(t + d).toFixed(3)}; t += d; return o; });
}

export async function makeVoice(lines, {cache = path.join(root, 'clips/cache/voice'), engine = null, voice = null} = {}) {
  fs.mkdirSync(cache, {recursive: true});
  const clips = path.join(root, 'clips');   // (clips/ is never committed: made here too when a line is made on its own)
  if (cache.startsWith(clips + path.sep) && !fs.existsSync(path.join(clips, '.gitignore'))) fs.writeFileSync(path.join(clips, '.gitignore'), '*\n');
  const key = elevenKey(), use = engine || (key ? 'elevenlabs' : 'kokoro');
  if (use === 'elevenlabs' && !key) throw new Error('No ElevenLabs key: put it in ~/.lab-fighters/elevenlabs.key');
  const E = Object.assign({}, SET.elevenlabs, voice ? {voice_id: voice} : {});   // (a recipe or --voice can name another ElevenLabs voice)
  const plain = o => JSON.stringify(o, (k, v) => k.startsWith('_') ? undefined : v);   // (a voice's notes don't make it new)
  const who = use === 'elevenlabs' ? plain(E) : plain(SET.kokoro);
  const out = [], todo = [], take = use === 'elevenlabs' && E.take && lines.length > 1;
  const tid = take ? crypto.createHash('sha1').update(use + '|' + who + '|' + lines.join('\n')).digest('hex').slice(0, 12) : '';
  for (const [n, text] of lines.entries()) {
    const id = take ? `take${tid}-${n}` : crypto.createHash('sha1').update(use + '|' + who + '|' + text).digest('hex').slice(0, 16);
    const file = path.join(cache, `${use}-${id}.wav`), meta = file.replace(/\.wav$/, '.json');
    const o = {text, file, meta, engine: use};
    if (fs.existsSync(meta)) Object.assign(o, JSON.parse(fs.readFileSync(meta, 'utf8')));
    else todo.push(o);
    out.push(o);
  }
  if (todo.length && take) { await elevenTake(out, key, E, path.join(cache, `${use}-take${tid}.wav`)); todo.splice(0, todo.length, ...out); }   // (a take is all or nothing)
  else if (todo.length && use === 'elevenlabs') for (const o of todo) o.words = await eleven(o.text, o.file, key, E);
  if (todo.length && use === 'kokoro') {
    execFileSync(path.join(VENV, 'bin/python'), [path.join(here, 'voice_kokoro.py'), SET.kokoro.voice, String(SET.kokoro.speed)],
      {input: JSON.stringify(todo.map(o => ({text: untag(o.text), file: o.file}))), env: Object.assign({}, process.env, {VIRTUAL_ENV: VENV, PATH: path.join(VENV, 'bin') + ':' + process.env.PATH}), stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 26});
    for (const o of todo) o.words = spread(untag(o.text), speechSpan(o.file));
  }
  for (const o of todo) { o.dur = probe(o.file); fs.writeFileSync(o.meta, JSON.stringify({dur: o.dur, words: o.words})); }
  return out.map(({meta, ...o}) => o);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  if (a.includes('--voices')) {
    const key = elevenKey(); if (!key) { console.log('No ElevenLabs key yet: put it in ~/.lab-fighters/elevenlabs.key'); process.exit(1); }
    const r = await fetch('https://api.elevenlabs.io/v1/voices', {headers: {'xi-api-key': key}}), j = await r.json();
    for (const v of j.voices || []) console.log(v.voice_id, v.name, v.labels ? JSON.stringify(v.labels) : '');
    process.exit(0);
  }
  const opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  const engine = opt('--engine'), voice = opt('--voice'), lines = a.filter((x, i) => !x.startsWith('--') && !['--engine', '--voice'].includes(a[i - 1]));
  for (const v of await makeVoice(lines, {engine, voice})) console.log(`${v.engine}  ${v.dur.toFixed(2)} s  ${v.file}\n  ${v.words.map(w => `${w.w}@${w.a.toFixed(2)}`).join(' ')}`);
}
