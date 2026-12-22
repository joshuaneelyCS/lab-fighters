// The ElevenLabs sounds the owner has said yes to, or wants in for now (picks.mjs), into the game: js/sounds.js (made by this, not by hand), one MP3 each.   node tools/sfx/embed.mjs
// A name here is also the sound's name in the game: sfx('bear-deploy'), or an older name that stands for it (SFXREC in index.html).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url'; import { MATCH, TRIAL, REST, fileOf } from './picks.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs');
const VOL = {match: 1, rest: 1.35};    // in a match, as loud as the owner's own sounds there; elsewhere a little louder, as theirs are
const list = JSON.parse(fs.readFileSync(path.join(OUT, 'list.json'), 'utf8')); let size = 0, secs = 0;
const line = (id, kind) => {
  const take = list[id] && list[id].find(t => t.file === fileOf(id)); if (!take) throw new Error(`No sound ready for ${id}`);
  const mp3 = execFileSync('ffmpeg', ['-v', 'error', '-i', path.join(OUT, 'ready', take.file + '.wav'), '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '96k', '-map_metadata', '-1', '-f', 'mp3', '-'], {maxBuffer: 1 << 26});
  size += mp3.length; secs += take.len; return `  '${id}': {vol: ${VOL[kind]}${kind === 'match' ? ', match: true' : ''}, src: 'data:audio/mpeg;base64,${mp3.toString('base64')}'}`;
};
const body = [...[...MATCH, ...TRIAL].map(id => line(id, 'match')), ...REST.map(id => line(id, 'rest'))].join(',\n');
fs.writeFileSync(path.join(here, '../../js/sounds.js'), `// The moments without a recording of the owner's: sounds made with ElevenLabs, each one the owner's pick, or in for now at their request. Made by tools/sfx/embed.mjs, not by hand.\nwindow.LFSounds = {\n${body}\n};\n`);
console.log(`js/sounds.js: ${MATCH.length + TRIAL.length + REST.length} sounds, ${secs.toFixed(1)} s, ${Math.round(size / 1024)} KB of MP3`);
