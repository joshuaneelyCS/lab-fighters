// The owner's listening page (page.html) with every sound in ready/ and the films on it, as a folder to publish as a private artifact:
// LF_SFX/page/ (index.html, audio/, films/).   node tools/sfx/page.mjs
// Each pick is saved in the page's own database: picks/<sound id> = {pick: 'a' | 'b' | 'all' | 'redo', note, takes: [the files it was about]}.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { SECTIONS, SOUNDS } from './sounds.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs'), P = path.join(OUT, 'page');
const list = JSON.parse(fs.readFileSync(path.join(OUT, 'list.json'), 'utf8')), FILMS = [['showoff', 'The Showoff'], ['eureka', 'Experiment Gone Right'], ['punk', 'The Punk'], ['chill', 'The Unbothered']];
fs.rmSync(P, {recursive: true, force: true}); for (const d of ['audio', 'films']) fs.mkdirSync(path.join(P, d), {recursive: true});
const sections = SECTIONS.map(([name]) => ({name, list: SOUNDS.filter(s => s.section === name && list[s.id]).map(s => ({id: s.id, name: s.name, when: s.when, takes: list[s.id].map(t => t.file)}))}));
for (const s of sections) for (const q of s.list) for (const f of q.takes) fs.copyFileSync(path.join(OUT, 'ready', f + '.mp3'), path.join(P, 'audio', f + '.mp3'));
const films = FILMS.filter(([id]) => fs.existsSync(path.join(OUT, 'films', id + '.mp4'))).map(([id, name]) => { for (const x of ['.mp4', '.jpg']) fs.copyFileSync(path.join(OUT, 'films', id + x), path.join(P, 'films', id + x)); return {id, name}; });
fs.writeFileSync(path.join(P, 'index.html'), fs.readFileSync(path.join(here, 'page.html'), 'utf8').replace('/*DATA*/', () => JSON.stringify({sections, films}).replace(/</g, '\\u003c')));
console.log(P, fs.readdirSync(path.join(P, 'audio')).length + films.length * 2 + 1, 'files');
