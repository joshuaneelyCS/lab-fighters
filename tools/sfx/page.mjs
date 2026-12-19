// The owner's listening page (page.html) with every sound in ready/ and the films on it, as a folder to publish as a private artifact:
// LF_SFX/page/ (index.html, audio/, films/).   node tools/sfx/page.mjs
// What is still to be picked comes first (the ones being remade on top), then the films, then what is in the game already (picks.mjs), to take out again.
// Each pick is saved in the page's own database: picks/<sound id> = {pick: 'a' | 'b' | 'c' | 'all' | 'redo' | 'out', note, takes: [the files it was about]}.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { SECTIONS, SOUNDS } from './sounds.mjs'; import { MATCH, REST, NO, fileOf } from './picks.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs'), P = path.join(OUT, 'page');
const list = JSON.parse(fs.readFileSync(path.join(OUT, 'list.json'), 'utf8')), FILMS = [['showoff', 'The Showoff'], ['eureka', 'Experiment Gone Right'], ['punk', 'The Punk'], ['chill', 'The Unbothered']];
fs.rmSync(P, {recursive: true, force: true}); for (const d of ['audio', 'films']) fs.mkdirSync(path.join(P, d), {recursive: true});
const IN = new Set([...MATCH, ...REST]), gone = new Set(NO), open = SOUNDS.filter(s => list[s.id] && !IN.has(s.id) && !gone.has(s.id));
const item = s => ({id: s.id, name: s.name, when: s.when, set: list[s.id].length > 2 && s.round < 2, takes: list[s.id].map(t => t.file)});   // set: its takes are variations, all of them used
const sections = [{name: 'New takes', list: open.filter(s => s.round > 1).map(item)}, ...SECTIONS.map(([name]) => ({name, list: open.filter(s => s.section === name && !(s.round > 1)).map(item)})),
  ...SECTIONS.map(([name]) => ({name, live: true, list: SOUNDS.filter(s => s.section === name && IN.has(s.id)).map(s => ({id: s.id, name: s.name, when: s.when, live: true, takes: [fileOf(s.id)]}))}))].filter(s => s.list.length);
for (const s of sections) for (const q of s.list) for (const f of q.takes) fs.copyFileSync(path.join(OUT, 'ready', f + '.mp3'), path.join(P, 'audio', f + '.mp3'));
const films = FILMS.filter(([id]) => fs.existsSync(path.join(OUT, 'films', id + '.mp4'))).map(([id, name]) => { for (const x of ['.mp4', '.jpg']) fs.copyFileSync(path.join(OUT, 'films', id + x), path.join(P, 'films', id + x)); return {id, name}; });
fs.writeFileSync(path.join(P, 'index.html'), fs.readFileSync(path.join(here, 'page.html'), 'utf8').replace('/*DATA*/', () => JSON.stringify({sections, films}).replace(/</g, '\\u003c')));
console.log(P, fs.readdirSync(path.join(P, 'audio')).length + films.length * 2 + 1, 'files');
