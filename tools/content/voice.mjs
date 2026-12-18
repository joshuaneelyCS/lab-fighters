// The clip factory's voiceover (tools/content/README.md): each line of a clip's script as a WAV, with when every word is said
// (for the captions). ElevenLabs when its key is on this Mac, otherwise the free Kokoro voice (voice_kokoro.py).
// Every line is kept (clips/cache/voice/), keyed by its words and the voice, so a line is only ever made, and paid for, once.
// The ElevenLabs key: ~/.lab-fighters/elevenlabs.key (one line), or ELEVENLABS_API_KEY. Never in the repo.
// The voice's settings: tools/content/voice.json.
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

// ElevenLabs: the line and, letter by letter, when each is said; turned into words
async function eleven(text, file, key, E) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${E.voice_id}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json'},
    body: JSON.stringify({text, model_id: E.model_id, voice_settings: E.voice_settings})
  });
  if (!r.ok) throw new Error(`ElevenLabs said ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  const mp3 = file.replace(/\.wav$/, '.mp3');
  fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-ar', '48000', '-ac', '1', file]);
  fs.rmSync(mp3);
  const al = j.alignment || j.normalized_alignment, words = [];
  let cur = null;
  al.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } return; }
    if (!cur) cur = {w: '', a: al.character_start_times_seconds[i], b: 0};
    cur.w += ch; cur.b = al.character_end_times_seconds[i];
  });
  if (cur) words.push(cur);
  return words;
}

// where a line's speech starts and ends (the voice leaves a little quiet round it)
function speechSpan(file) {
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
  const out = [], todo = [];
  for (const text of lines) {
    const id = crypto.createHash('sha1').update(use + '|' + who + '|' + text).digest('hex').slice(0, 16);
    const file = path.join(cache, `${use}-${id}.wav`), meta = file.replace(/\.wav$/, '.json');
    const o = {text, file, meta, engine: use};
    if (fs.existsSync(meta)) Object.assign(o, JSON.parse(fs.readFileSync(meta, 'utf8')));
    else todo.push(o);
    out.push(o);
  }
  if (todo.length && use === 'elevenlabs') for (const o of todo) o.words = await eleven(o.text, o.file, key, E);
  if (todo.length && use === 'kokoro') {
    execFileSync(path.join(VENV, 'bin/python'), [path.join(here, 'voice_kokoro.py'), SET.kokoro.voice, String(SET.kokoro.speed)],
      {input: JSON.stringify(todo.map(o => ({text: o.text, file: o.file}))), env: Object.assign({}, process.env, {VIRTUAL_ENV: VENV, PATH: path.join(VENV, 'bin') + ':' + process.env.PATH}), stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 26});
    for (const o of todo) o.words = spread(o.text, speechSpan(o.file));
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
