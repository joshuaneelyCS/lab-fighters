// The owner's listening page (page.html) with every sound in ready/ and the films on it, as a folder to publish as a private artifact:
// LF_SFX/page/ (index.html, audio/, films/).   node tools/sfx/page.mjs
// What is still to be picked comes first (what is in the game for now on top, then the ones being remade), then the films, then what is in the game already (picks.mjs), to take out again.
// Each pick is saved in the page's own database: picks/<sound id> = {pick: 'a' | 'b' | 'c' | 'all' | 'redo' | 'out', note, takes: [the files it was about]}.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { SECTIONS, SOUNDS } from './sounds.mjs'; import { MATCH, TRIAL, REST, NO, fileOf } from './picks.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), OUT = process.env.LF_SFX || path.join(here, '../../source_assets/sounds/elevenlabs'), P = path.join(OUT, 'page');
const list = JSON.parse(fs.readFileSync(path.join(OUT, 'list.json'), 'utf8')), F = process.env.LF_FILMS || path.join(OUT, 'films');
const FILMS = [['showoff', 'The Showoff'], ['eureka', 'Experiment Gone Right'], ['punk', 'The Punk'], ['chill', 'The Unbothered'], ['superhero', 'The Superhero'], ['smooth', 'The Smooth One'], ['overload', 'The Overload'], ['highlight', 'The Highlight'], ['ninja', 'The Ninja']];   // (film them first: films.mjs)
const NOTE = {'End of a match': 'New. The announcer says “Double speed!” in 1 and 2, “Double cooldown speed!” in 3.'};   // a line over a group, which also puts it first
const OLD = s => /^(Every victory film|Film: )/.test(s.section);      // the films' first sounds, never picked: victory.mjs made new ones, heard in the films themselves
fs.rmSync(P, {recursive: true, force: true}); for (const d of ['audio', 'films']) fs.mkdirSync(path.join(P, d), {recursive: true});
const IN = new Set([...MATCH, ...REST]), gone = new Set(NO), open = SOUNDS.filter(s => list[s.id] && !IN.has(s.id) && !gone.has(s.id) && !OLD(s)), trial = new Set(TRIAL);
const item = s => ({id: s.id, name: s.name, when: s.when, set: list[s.id].length > 2 && s.round < 2 && !s.own && !trial.has(s.id), takes: list[s.id].map(t => t.file)});   // set: its takes are variations, all of them used
const films = FILMS.filter(([id]) => fs.existsSync(path.join(F, id + '.mp4'))).map(([id, name]) => { for (const x of ['.mp4', '.jpg']) fs.copyFileSync(path.join(F, id + x), path.join(P, 'films', id + x)); return {id: 'film-' + id, film: id, name, when: '', takes: []}; });
const sections = [{name: 'New takes', list: open.filter(s => s.round > 1).map(item)}, ...SECTIONS.map(([name]) => ({name, note: open.some(s => s.section === name) && NOTE[name] || (open.some(s => s.section === name && trial.has(s.id)) ? 'Take 1 is in the game for now.' : ''), list: open.filter(s => s.section === name && !(s.round > 1)).map(item)})).sort((a, b) => !!b.note - !!a.note),
  {name: 'Victory films', films: true, list: films},
  ...SECTIONS.map(([name]) => ({name, live: true, list: SOUNDS.filter(s => s.section === name && IN.has(s.id)).map(s => ({id: s.id, name: s.name, when: s.when, live: true, takes: [fileOf(s.id)]}))}))].filter(s => s.list.length).sort((a, b) => !!b.note - !!a.note);
for (const s of sections) for (const q of s.list) for (const f of q.takes) fs.copyFileSync(path.join(OUT, 'ready', f + '.mp3'), path.join(P, 'audio', f + '.mp3'));
fs.writeFileSync(path.join(P, 'index.html'), fs.readFileSync(path.join(here, 'page.html'), 'utf8').replace('/*DATA*/', () => JSON.stringify({sections}).replace(/</g, '\\u003c')));
console.log(P, fs.readdirSync(path.join(P, 'audio')).length + films.length * 2 + 1, 'files');
