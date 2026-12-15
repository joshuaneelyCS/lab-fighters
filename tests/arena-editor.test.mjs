// Headless checks for the arena editor (arena-editor/index.html, developers only): it builds the home arena with the game's own
// room code and checks; parts swap; props are added, moved, snapped to slots and refused on the playfield; a model dropped in is
// checked, measured, previewed and used; a bad file is refused with the reason; arenas save, copy, export and import unchanged and
// become this device's home arena (which the game then reads); the battle camera frames the board as the game does.
// Chrome headless shell, no windows. Usage: node tests/arena-editor.test.mjs [path/to/arena-editor/index.html]
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.resolve(process.argv[2] || path.join(ROOT, 'arena-editor/index.html'));
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 500)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/GPU stall/.test(m.text())) errors.push(m.text()); });
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LFEditor && LFEditor.ready, null, { timeout: 60000 });
const E = (fn, arg) => page.evaluate(fn, arg);

const r0 = await E(() => ({ v: LFEditor.validation, st: LFEditor.stats, id: LFEditor.cfg.id, props: LFEditor.cfg.props.length, H: LFEditor.S.H }));
check('the editor opens on the home arena (the classic lab), built with no problems', r0.id === 'lab' && r0.props === 5 && !r0.v.errors.length && r0.st.props === 5, r0);
check('...its board as long as a battle\'s on the reference phone', Math.abs(r0.H - 827.35) < 0.2, r0.H);
check('...within the draw budget', r0.st.calls <= 48, r0.st);

const sw = await E(() => LFEditor.change(c => { c.floor = 'concrete-pad'; c.lighting.preset = 'night-shift'; c.railing.style = 'bar-rail'; }).then(() => ({ id: LFEditor.room.spec.floor.id, light: LFEditor.room.spec.lighting.id, rail: LFEditor.room.spec.railing.id, e: LFEditor.validation.errors })));
check('floor, lighting and railing swap', sw.id === 'concrete-pad' && sw.light === 'night-shift' && sw.rail === 'bar-rail' && !sw.e.length, sw);

const add = await E(() => LFEditor.addItem('prop', 'beacon-pole').then(it => ({ it, sel: LFEditor.S.sel, made: LFEditor.room.made.filter(m => m.kind === 'prop').length })));
check('a prop is added on a free slot and selected', add.it.slot && add.sel && add.sel.id === add.it.id && add.made === 6, add);
const onField = await E(() => LFEditor.moveSel(200, 300, 0).then(() => ({ e: LFEditor.validation.errors, it: LFEditor.cfg.props.find(p => p.id === LFEditor.S.sel.id) })));
check('dragged onto the playfield it is refused (and kept, so it can be moved back out)', onField.e.some(e => /stands on the playfield/.test(e)) && onField.it && onField.it.at, onField);
const snapped = await E(() => { const s = LFArenaKit.SLOTS['side-l2'], H = LFEditor.S.H; return LFEditor.moveSel(s.at[0] + 8, s.at[1] + 6, 0).then(() => ({ e: LFEditor.validation.errors, it: LFEditor.cfg.props.find(p => p.id === LFEditor.S.sel.id) })); });
check('dropped near a slot it snaps onto it, and the problem is gone', snapped.it.slot === 'side-l2' && !snapped.it.at && !snapped.e.length, snapped);
const free = await E(() => LFEditor.moveSel(-70, 300, 0).then(() => LFEditor.cfg.props.find(p => p.id === LFEditor.S.sel.id)));
check('dropped in the open it keeps its place, measured from the nearer end', !free.slot && free.from === 'far' && free.at[0] === -70 && free.at[1] === 300, free);
const nearEnd = await E(() => LFEditor.moveSel(-70, LFEditor.S.H - 40, 0).then(() => LFEditor.cfg.props.find(p => p.id === LFEditor.S.sel.id)));
check('...from your end when it is nearer that one (so it stays put on any phone)', nearEnd.from === 'near' && nearEnd.at[1] === -40, nearEnd);

// a model dropped in: checked, measured, previewed, used
const glb = fs.readFileSync(path.join(ROOT, 'arena-assets/props/gas-cylinders.glb')).toString('base64');
const imp = await E(async b => {
  const u = Uint8Array.from(atob(b), c => c.charCodeAt(0));
  const I = await LFEditor.importBytes('My Tank.glb', u);
  I.meta.fit = { axis: 'height', size: 90 }; await new Promise(r => setTimeout(r, 50));
  return { id: I.meta.id, errors: I.check.errors, size: I.meta.stats && I.meta.stats.size, three: I.three, cli: document.querySelector('pre.cli') && document.querySelector('pre.cli').textContent };
}, glb);
check('a dropped model is checked and measured (and previewed)', imp.id === 'my-tank' && !imp.errors.length && imp.size && imp.three && imp.three.tris > 0, imp);
check('...with the command that imports it for the game', /import\.mjs .*--id my-tank/.test(imp.cli || '') && /pack\.mjs/.test(imp.cli || ''), imp.cli);
const used = await E(async () => { await LFEditor.keepImport(true); return { e: LFEditor.validation.errors, w: LFEditor.validation.warnings, made: LFEditor.room.made.map(m => m.obj.name), last: LFEditor.cfg.props[LFEditor.cfg.props.length - 1] }; });
check('...used in the arena at once', used.made.includes('prop:my-tank') && used.last.asset === 'my-tank' && !used.e.length, used);
const bad = await E(async () => { const I = await LFEditor.importBytes('thing.gltf', new TextEncoder().encode('{"asset":{"version":"2.0"}}')); const J = await LFEditor.importBytes('photo.bmp', new Uint8Array(64)); return [I.check.errors, J.check.errors]; });
check('a .gltf or an unknown file is refused, saying what to do (and nothing else)', bad[0].length === 1 && /export it as one \.glb/.test(bad[0][0]) && bad[1].length === 1 && /\.glb models/.test(bad[1][0]), bad);

const pic = await E(async () => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ff3fb4'; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.fill();
  const b = await new Promise(r => c.toBlob(r, 'image/png')), u = new Uint8Array(await b.arrayBuffer());
  const I = await LFEditor.importBytes('Pink Blob.png', u); const errs = I.check.errors.slice();
  await LFEditor.keepImport(true);
  const d = LFEditor.cfg.decals[LFEditor.cfg.decals.length - 1], m = LFEditor.room.made.find(x => x.kind === 'decal' && x.id === d.id);
  return { errs, kind: I.meta.kind, d, drawn: !!m, img: !!(m && m.obj.material.map && m.obj.material.map.image && m.obj.material.map.image.width === 128), e: LFEditor.validation.errors };
});
check('a dropped picture becomes a decal, drawn with its picture', !pic.errs.length && pic.kind === 'decal' && pic.d.decal === 'pink-blob' && pic.drawn && pic.img && !pic.e.length, pic);

// saving, copying, exporting, importing
const saved = await E(() => { LFEditor.change(c => { c.name = 'Test Lab'; }); return LFEditor.rebuild().then(() => { document.getElementById('save').click(); return LFArenaKit.library().map(c => c.name); }); });
check('an arena is saved to the library', saved.includes('Test Lab'), saved);
const round = await E(async () => {
  const before = JSON.stringify(LFEditor.config());
  await LFEditor.setCfg(JSON.parse(before));
  return { same: JSON.stringify(LFEditor.config()) === before };
});
check('an exported config loads back unchanged', round.same, round);
const copy = await E(() => { document.getElementById('saveCopy').click(); return new Promise(r => setTimeout(r, 400)).then(() => ({ lib: LFArenaKit.library().map(c => c.id), id: LFEditor.cfg.id })); });
check('...and copied under its own name', copy.lib.includes('test-lab-copy') && copy.id === 'test-lab-copy', copy);
// home arena: not while a model is only in this editor; fine once it is gone
const home1 = await E(() => { document.getElementById('home').click(); return LFArenaKit.home().id; });
check('it can\'t be the home arena while it uses a model or picture the game doesn\'t have yet', home1 !== 'test-lab-copy', home1);
const home2 = await E(async () => { await LFEditor.change(c => { c.props = c.props.filter(p => p.asset !== 'my-tank'); c.decals = c.decals.filter(d => d.decal !== 'pink-blob'); }); document.getElementById('home').click(); return { home: LFArenaKit.home().id, on: LFArenaKit.enabled() }; });
check('...and becomes it (the modular arena turned on in the game) once it doesn\'t', home2.home === 'test-lab-copy' && home2.on, home2);

// the battle camera
const bc = await E(async () => { LFEditor.setMode('battle'); await new Promise(r => setTimeout(r, 200)); const cv = document.getElementById('view3d'); return { w: cv.clientWidth, h: cv.clientHeight, hud: document.getElementById('hud').style.display }; });
check('the battle camera shows the phone\'s frame with its HUD bands', Math.abs(bc.w / bc.h - 440 / 956) < 0.01 && bc.hud === 'block', bc);
const px = await E(() => { const d = LFEditor.shot(); return d.length; });
check('...and draws the arena', px > 20000, px);
check('no errors on the page', !errors.length, errors);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
