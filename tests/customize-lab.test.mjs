// Headless checks for Customize Lab (js/ui/customize.js, js/core/mylab.js, js/core/cosmetics.js, tools/arena3d/showroom.mjs):
//   1. in Node: the inventory (six tabs of what a match shows, every item described, ids unique), each tab changing one thing and leaving
//      the rest (lights never the brightness, a setting never the mood), the settings (each puts on its room and platforms together), the DJ booth's and speakers' finishes (checked, resolved, sent to the other player),
//      ownership (starter items, grants, a damaged record can't hand anything out, locked items never reach the lab you fight in),
//      the draft (undo, redo, reset), saving, and that a lab saved before the top finishes existed still reads
//   2. in the game, on a portrait phone: Edit Lab on the Sandbox opens it in 3D (the battle's renderer, no second one) with the Sandbox's
//      arena in it, its board waiting as you left it; six tabs with a picture for every item; the top tab's camera on the DJ;
//      every wall with lights at its foot; a setting, a floor, the top's finishes, lights and a mood go on and the room is rebuilt with them; the battle view is the battle's own
//      camera; leaving without Done asks first and changes nothing; DONE makes it the lab you fight in and goes straight back to the
//      Sandbox, its floor drawn anew and its board as it was; after a restart it is all still there, and a practice
//      battle is built from it (platforms, DJ booth and speakers in its finishes, the dance floor still glowing in the room's still
//      picture) with the board and camera as before
// Chrome headless shell, no windows. Usage: node tests/customize-lab.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import vm from 'vm';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.resolve(process.argv[2] || path.join(ROOT, 'index.html'));
const BASE = path.dirname(FILE);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 600)) : ''}`); };

// ---------- 1. in Node ----------
globalThis.window = globalThis;
const MEM = {};
globalThis.localStorage = { getItem: k => (k in MEM ? MEM[k] : null), setItem: (k, v) => { MEM[k] = String(v); }, removeItem: k => { delete MEM[k]; } };
for (const f of ['js/camera.js', 'js/arena-kit.js', 'js/core/cosmetics.js', 'js/core/mylab.js']) vm.runInThisContext(fs.readFileSync(path.join(BASE, f), 'utf8'), { filename: f });
const K = globalThis.LFArenaKit, CO = globalThis.LFCosmetics, ML = globalThis.LFMyLab;
const SETS = Object.keys(K.CATALOG.settings);
{
  const all = CO.items(), cats = CO.CATS.map(c => [c.id, CO.inCat(c.id).length]);
  check('six tabs (floor, walls, lights, top, mood, setting), each with items to pick', JSON.stringify(CO.CATS.map(c => c.id)) === '["floors","walls","lights","top","mood","setting"]' && cats.every(([, n]) => n >= 2), cats);
  check('two walls (glass, bars) in one tab and two lights (yellow, blue and pink) in another, each with one more that comes with the Quantum Graffiti suit; no edges or lamp colours', JSON.stringify(['walls', 'lights'].map(c => CO.inCat(c).map(i => i.id))) === '[["railing:glass-rail","railing:bar-rail","railing:pipe-rail"],["lights:yellow","lights:disco","lights:spray"]]' && !all.some(i => i.part === 'curb' || i.part === 'accent'), CO.inCat('walls').map(i => i.id));
  check('every item has an id, name, few-word description, rarity, picture, asset, unlock rule and (no) price', all.every(i => i.id && i.name && i.desc && i.desc.split(' ').length <= 6 && CO.RARITY[i.rarity] && i.thumb && i.asset && i.unlock && i.price === null),
    all.filter(i => !(i.id && i.name && i.desc && i.desc.split(' ').length <= 6)).map(i => i.id));
  check('ids are unique; nothing placed (props, decals, signs) is in it', new Set(all.map(i => i.id)).size === all.length && !all.some(i => ['prop', 'decal', 'banner', 'ambience', 'deck', 'walls', 'platform'].includes(i.part)), all.length);
  check('every theme\'s parts are in the inventory', Object.keys(K.THEMES).every(t => { const c = K.validate(K.preset(t)).config; return ML.PARTS.every(p => p === 'setting' || CO.byPart(p, ML.partRef(c, p))); }));
  check('the mood is day or night, nothing else, and everyone has both', JSON.stringify(CO.inCat('mood').map(i => [i.name, !!i.unlock.starter])) === '[["Day",true],["Night",true]]', CO.inCat('mood').map(i => i.name));
  check('every floor has lines: there is no "no lines" to pick', !CO.byPart('markings', 'none') && Object.values(K.CATALOG.markings).every(m => m.ends && m.center) && Object.values(K.THEMES).every(t => K.CATALOG.markings[t.markings]), Object.keys(K.CATALOG.markings));
  check('four settings: Underground Lab, Disco, Paint Yard and Quantum Tide (the owner, 2026-12-23)', CO.inCat('setting').map(i => i.name).sort().join() === 'Disco,Paint Yard,Quantum Tide,Underground Lab', CO.inCat('setting').map(i => i.name));
  check('no setting has a back wall, a bench or anything standing round it', !K.CATALOG.walls && !Object.keys(K.SLOTS).some(s => /^(bench|wall)-/.test(s)) && Object.keys(K.THEMES).every(t => !K.resolve(K.preset(t)).props.length));
  const gone = ['roof-concrete', 'cave-rock', 'parquet', 'lava-crust', 'toxic-deck'], under = c => c.deck === 'lab-deck' && c.platform === 'lab-steel' && c.floor === 'concrete-pad' && c.top.dj === 'gold' && !c.props.length && !c.banners.length;
  const was = d => ({ theme: 'lab', deck: d, walls: 'basalt-wall', platform: 'night-chrome', floor: 'concrete-pad', top: { dj: 'gold' }, props: [{ asset: 'chem-drum', slot: 'corner-fl' }], banners: [{ banner: 'bad-chem-logo', slot: 'wall-c' }] });
  check('a lab saved in a setting that is gone is in the Underground Lab, the rest of it kept, with nothing wrong said', gone.every(d => { const v = K.validate(Object.assign({ v: 3 }, was(d))); return v.ok && !v.warnings.length && under(v.config); }));
  check('...and so is one an older phone sends in a duel', gone.every(d => { const w = was(d); delete w.props; delete w.banners; return under(K.forMatch({ role: 'guest', theirs: w })); }) && K.forMatch({ role: 'guest', theirs: { id: 'toxic', name: 'Toxic Lab', theme: 'toxic' } }).deck === 'lab-deck');
  const C = K.CATALOG, bad = [];
  for (const id of SETS) { const S = C.settings[id]; if (!C.decks[S.deck] || !C.platforms[S.platform] || S.sky.length !== 2 || 'lighting' in S) bad.push(id); }
  check('each setting names a room, its sky by day and at night and platforms the catalogue has, and no light of its own', !bad.length, bad);
  check('no two settings look the same (each has its own ground)', new Set(SETS.map(id => C.settings[id].deck)).size === SETS.length);
  check('each setting is found again from the room it builds', SETS.every(id => { const c = K.validate(K.preset('lab')).config; ML.setPart(c, 'setting', id); return ML.partRef(c, 'setting') === id; }));
}
{
  // the top: the DJ booth and speakers
  const v = K.validate(Object.assign(K.preset('lab'), { top: { dj: 'gold', speakers: 'walnut' } }));
  const r = K.resolve(v.config);
  check('the top\'s finishes are checked, resolved with their colours', v.ok && r.top.dj.id === 'gold' && r.top.dj.body && r.top.speakers.id === 'walnut' && r.top.speakers.trim, r.top);
  const b = K.validate(Object.assign(K.preset('lab'), { top: { dj: 'diamond' } }));
  check('...a finish that doesn\'t exist is an error, and the theme\'s is kept', !b.ok && b.errors.some(e => /top\.dj/.test(e)) && b.config.top.dj === 'black', b.errors);
  const old = K.preset('lab'); delete old.top;
  const o = K.validate(old);
  check('a lab saved before the top existed still reads (the theme\'s booth and speakers)', o.ok && o.config.top.dj === 'black' && o.config.top.speakers === 'black');
  const w = K.wire(v.config), w0 = K.wire(K.validate(K.preset('lab')).config);
  check('the other player is sent the top only when it differs from the theme', JSON.stringify(w.top) === '{"dj":"gold","speakers":"walnut"}' && w0.top === undefined, [w.top, w0.top]);
}
{
  // ownership
  globalThis.LF_CONFIG = { lab: { devUnlockAll: false } };
  const own = { v: 1, own: {} }; CO.bind({ get: () => own, save: () => {} });
  check('without the test unlock: the Classic Lab\'s items are yours, others locked', CO.owned('floor:lab-tile') && CO.owned('setting:underground') && CO.owned('dj:black') && !CO.owned('floor:concrete-pad') && CO.owned('markings:lab-hazard') && CO.owned('railing:glass-rail') && CO.owned('lights:yellow') && !CO.owned('setting:night-lab') && !CO.owned('dj:gold'));
  check('an item handed out (a case, the shop...) is yours, and new until seen', CO.grant('setting:night-lab', 'case') && CO.owned('setting:night-lab') && CO.isNew('setting:night-lab') && CO.seen('setting:night-lab') && !CO.isNew('setting:night-lab') && !CO.grant('setting:night-lab', 'case'));
  const bad = CO.clean({ own: { 'floor:concrete-pad': { s: 'hack' }, 'not an id': { s: 'case' }, 'floor:lab-tile': { s: 'starter' }, 'dj:gold': { s: 'season', t: 5, n: 1 } } });
  check('a damaged or edited record can\'t hand anything out', JSON.stringify(bad) === '{"v":2,"own":{"dj:gold":{"s":"season","t":5,"n":1}}}', bad);
  const vet = CO.clean({ v: 1, own: {} }, true), late = CO.clean({ v: 2, own: {} }, true), young = CO.clean({ v: 1, own: {} }, false);
  check('whoever had finished training before the lab items were for sale keeps them all; anyone since starts with the Classic Lab', vet.all === 1 && CO.clean(vet, true).all === 1 && !late.all && !young.all, { vet, late, young });
  const lava = K.validate(K.preset('lab')).config; ML.setPart(lava, 'setting', 'yard'); lava.top = { dj: 'gold', speakers: 'gold' }; lava.floor = 'concrete-pad';
  const out = ML.session(lava).out();
  check('what you don\'t own never reaches the lab you fight in (back to the Classic Lab\'s)', out.markings === 'lab-hazard' && out.deck === 'lab-deck' && out.platform === 'lab-steel' && out.lighting.preset === 'lab-day' && out.top.dj === 'black' && out.floor === 'lab-tile', [out.deck, out.top, out.floor]);
  const cave = K.validate(K.preset('lab')).config; ML.setPart(cave, 'setting', 'night-lab');
  check('...but what you do own stays', ML.session(cave).out().deck === 'dark-deck');
  check('...and a locked item can\'t be put on', ML.session(K.home()).equip('dj:gold').why === 'Locked');
  globalThis.LF_CONFIG = { lab: { devUnlockAll: true } };
  check('with the test unlock (for now) every item can be tried, except what comes with a robot suit', CO.items().every(i => CO.owned(i.id) === !i.unlock.skin) && CO.source('dj:gold') === 'dev');
}
{
  // the Quantum Graffiti suit's own arena (the Bad Pass): six items that are yours with the suit, and no other way
  const SIX = ['floor:quantum-graffiti', 'markings:spray-tape', 'railing:pipe-rail', 'lights:spray', 'setting:quantum-tide', 'setting:yard'];
  let skins = []; const own = { v: 1, own: {} }; CO.bind({ get: () => own, save: () => {}, skins: () => skins });
  check('exactly those six come with the suit, and the suit is a real one', JSON.stringify(CO.items().filter(i => i.unlock.skin).map(i => i.id).sort()) === JSON.stringify([...SIX].sort()) && CO.items().filter(i => i.unlock.skin).every(i => i.unlock.skin === 'graffiti'));
  check('without the suit they are locked, test unlock or not', SIX.every(i => !CO.owned(i) && CO.source(i) === null) && ML.session(K.home()).equip(SIX[0]).why === 'Locked');
  const g = K.validate(K.preset('graffiti')).config;
  const bare = ML.session(g).out();
  check('...and never reach the lab you fight in', bare.floor !== 'quantum-graffiti' && bare.markings !== 'spray-tape' && bare.railing.style !== 'pipe-rail' && bare.lights !== 'spray' && bare.deck !== 'quantum-void', bare);
  skins = ['dev']; check('the game\'s maker can look at them', SIX.every(i => CO.owned(i)));
  skins = ['graffiti']; check('with the suit all six are yours', SIX.every(i => CO.owned(i) && CO.source(i) === 'skin'));
  const was = K.home(), E = ML.session(was), on = c => [c.floor, c.markings, c.railing.style, c.lights, c.deck].join();
  E.equip(SIX[0]);
  check('its floor puts the whole arena on in one tap', on(E.out()) === 'quantum-graffiti,spray-tape,pipe-rail,spray,quantum-void', on(E.out()));
  E.undo(); check('...and one undo takes it all off again', on(E.out()) === on(ML.session(was).out()), on(E.out()));
  const v = K.validate(g); check('the arena is a theme too, and the other player is sent all of it', v.ok && on(K.validate(K.wire(v.config)).config) === on(g), K.validate(K.wire(v.config)).errors);
}
{
  const E = ML.session(K.home());
  check('a fresh draft is the lab you have, unchanged', !E.dirty() && !E.canUndo() && E.equipped('floor:lab-tile') && E.equipped('railing:glass-rail') && E.equipped('lights:yellow') && E.equipped('setting:underground') && E.equipped('dj:black'));
  E.equip('lights:disco'); E.equip('setting:night-lab');
  check('a setting puts on its room and platforms together (the lights on the walls and the mood left as they are)', E.cfg.deck === 'dark-deck' && E.cfg.lighting.preset === 'lab-day' && E.cfg.platform === 'night-chrome' && E.equipped('setting:night-lab') && E.equipped('lights:disco') && !E.equipped('setting:underground'), E.cfg);
  E.equip('floor:concrete-pad'); E.equip('railing:bar-rail'); E.equip('lights:yellow'); E.equip('dj:gold'); E.equip('lighting:night-shift'); E.equip('speakers:walnut'); E.equip('lights:disco');
  check('each part goes on, one of each kind, and the setting stays', E.cfg.floor === 'concrete-pad' && E.cfg.railing.style === 'bar-rail' && E.cfg.lights === 'disco' && E.cfg.top.dj === 'gold' && E.cfg.top.speakers === 'walnut' && E.cfg.lighting.preset === 'night-shift' && E.equipped('setting:night-lab') && E.dirty());
  E.undo(); E.undo(); E.undo();
  check('undo takes changes back in turn', E.cfg.lights === 'yellow' && E.cfg.top.speakers === 'black' && E.cfg.lighting.preset === 'lab-day' && E.cfg.top.dj === 'gold' && E.canRedo());
  E.redo();
  check('...and redo puts them back', E.cfg.lighting.preset === 'night-shift' && E.cfg.top.speakers === 'black');
  const n = E.past.length; E.equip('dj:gold');
  check('putting on what is on already changes nothing (no extra undo step)', E.past.length === n);
  E.reset('lab');
  check('reset: the Classic Lab again, which can be undone too', E.equipped('setting:underground') && E.cfg.top.dj === 'black' && !E.dirty() && E.canUndo());
  E.undo();
  const saved = ML.commit(E.out());
  check('saving makes it the lab you fight in', K.home().deck === 'dark-deck' && K.home().top.dj === 'gold' && saved.name && saved.id, [K.home().deck, saved.name]);
  E.saved(saved);
  check('...and there is nothing left to save', !E.dirty());
  globalThis.LFSave = { pro: { cosmetics: { v: 1, own: { 'dj:chrome': { s: 'case', t: 1 } } } }, persist() {} };
  const snap = ML.snapshot();
  localStorage.removeItem(K.HOME_KEY || 'lf.arena.home'); globalThis.LFSave.pro.cosmetics = { v: 1, own: {} };
  check('everything kept as one versioned document, for an account later', snap.format === 'lf-mylab-sync' && snap.v === 1 && ML.restore(snap) && K.home().deck === 'dark-deck' && CO.clean(globalThis.LFSave.pro.cosmetics).own['dj:chrome'], [snap.format, snap.v]);
  check('...and a document of any other kind is turned away', !ML.restore({ format: 'nope', home: {} }));
}
{
  // the walls and the lights on them: two parts, each its own
  const R = c => K.resolve(K.validate(c).config), was = s => K.validate(Object.assign(K.preset('lab'), { railing: { style: s, accent: '#ff8a3d' } }));
  check('walls that are gone become the nearest of the two there are', ['neon-glass', 'ember-glass', 'none'].every(s => was(s).ok && was(s).config.railing.style === 'glass-rail') && was('brass-bars').config.railing.style === 'bar-rail' && JSON.stringify(was('glass-rail').config.railing) === '{"style":"glass-rail"}', was('none').errors);
  const y = R(K.preset('lab')), d = R(Object.assign(K.preset('lab'), { lights: 'disco' })), b = R(Object.assign(K.preset('lab'), { lights: 'disco', railing: { style: 'bar-rail' } }));
  check('yellow or blue and pink lights go with either wall', y.lights.id === 'yellow' && y.lights.tubes.length === 1 && d.lights.id === 'disco' && d.lights.tubes.length === 2 && d.railing.id === 'glass-rail' && b.lights.id === 'disco' && b.railing.id === 'bar-rail', [y.lights.id, d.lights.tubes, b.railing.id]);
  // each part changes one thing: every lights, mood and setting together
  const C = K.CATALOG, set = id => ({ deck: C.settings[id].deck, platform: C.settings[id].platform });
  const bright = r => JSON.stringify([r.lighting.key, r.lighting.hemi, r.lighting.env, r.lighting.exposure, r.lighting.floor || 1]), mix = (l, m, s) => R(Object.assign(K.preset('lab'), { lights: l, lighting: { preset: m } }, set(s)));
  const L_ = Object.keys(C.lights), M_ = Object.keys(C.lighting);
  check('how bright it is comes from the mood alone: the same with any lights, in any setting', M_.every(m => new Set(L_.flatMap(l => SETS.map(s => bright(mix(l, m, s))))).size === 1) && bright(mix('yellow', M_[0], 'underground')) !== bright(mix('yellow', M_[1], 'underground')));
  check('night is darker than day with any lights in any setting: the key light, the floor, past the walls and the sky', L_.every(l => SETS.every(s => { const a = mix(l, 'lab-day', s).lighting, b = mix(l, 'night-shift', s).lighting, sum = h => parseInt(h.slice(1, 3), 16) + parseInt(h.slice(3, 5), 16) + parseInt(h.slice(5), 16); return b.key.k < a.key.k * 0.7 && b.floor < 0.7 && b.room < a.room * 0.5 && sum(b.void) < sum(a.void) && !b.sun; })));
  check('...but never darker than the cards can be read in', L_.every(l => SETS.every(s => { const b = mix(l, 'night-shift', s).lighting; return b.key.k >= 1.4 && b.hemi.k >= 0.45; })));
  check('the lights\' colours are theirs alone, day or night, wherever it is', L_.every(l => new Set(M_.flatMap(m => SETS.map(s => JSON.stringify(mix(l, m, s).lights.tubes)))).size === 1) && M_.every(m => mix('disco', m, 'underground').lights.tubes.length === 2));
  check('the sunny patches of a window only where there is one, by day', SETS.every(s => !!mix('yellow', 'lab-day', s).lighting.sun === !!C.settings[s].window) && !!C.settings.underground.window);
  const E1 = ML.session(K.preset('lab')), rest = (c, ...but) => JSON.stringify(Object.fromEntries(Object.entries(c).filter(([k]) => !but.includes(k))));
  const only = (id, ...keys) => { const b = JSON.parse(JSON.stringify(E1.cfg)), was_ = rest(b, ...keys); E1.equip(id); return rest(E1.cfg, ...keys) === was_ && JSON.stringify(E1.cfg) !== JSON.stringify(b); };
  check('putting one on changes that part of the lab and nothing else', only('lights:disco', 'lights') && only('lighting:night-shift', 'lighting') && only('setting:night-lab', 'deck', 'platform') && only('railing:bar-rail', 'railing') && only('markings:neon-lines', 'markings') && only('floor:concrete-pad', 'floor') && only('dj:gold', 'top'), E1.cfg);
  // a lab saved when the lights darkened the room and drew the middle line
  const v1 = o => K.validate(Object.assign({ format: 'lf-arena', v: 1, name: 'Old', theme: 'lab' }, o));
  const o1 = v1({ lights: 'disco', markings: 'none', lighting: { preset: 'lab-day' } }), o2 = v1({ lights: 'yellow', markings: 'none', lighting: { preset: 'lab-day' } }), o3 = v1({ lights: 'disco', markings: 'neon-lines', lighting: { preset: 'lab-day', k: 1.1 } });
  check('an older lab with the blue and pink lights comes back as it looked: night, the line of light across its middle', o1.ok && o1.config.v === K.VERSION && o1.config.lighting.preset === 'night-shift' && o1.config.markings === 'disco-lines' && o3.config.markings === 'neon-lines' && o3.config.lighting.preset === 'night-shift' && o3.config.lighting.k === 1.1, o1.config);
  check('...one with yellow lights stays in the day, and gets lines', o2.ok && o2.config.lighting.preset === 'lab-day' && o2.config.markings === 'lab-hazard', o2.config);
  check('...and saved again it stays as it is (by day with those lights, if you like)', K.validate(Object.assign({}, o1.config, { lighting: { preset: 'lab-day' } })).config.lighting.preset === 'lab-day');
  check('moods that are gone become day or night, with nothing said', [['daylight', 'lab-day'], ['chandelier', 'lab-day'], ['crystal', 'night-shift'], ['ember', 'night-shift'], ['toxic-alert', 'night-shift']].every(([a, b]) => { const v = v1({ lights: 'yellow', lighting: { preset: a } }); return v.ok && !v.warnings.length && v.config.lighting.preset === b; }));
  const bad = K.validate(Object.assign(K.preset('lab'), { lights: 'lasers' }));
  check('lights that don\'t exist are an error, and the theme\'s are kept', !bad.ok && bad.config.lights === 'yellow', bad.errors);
  const old = K.validate(K.preset('lab')).config; delete old.lights; old.curb = 'brass-curb'; old.railing = { style: 'neon-glass' };
  localStorage.setItem(K.KEYS.home, JSON.stringify(old));
  const h = K.home();
  check('a lab saved before this comes back with glass walls, yellow lights and the one edge there is now', h.railing.style === 'glass-rail' && h.lights === 'yellow' && h.curb === K.validate(K.preset('lab')).config.curb, [h.railing, h.lights, h.curb]);
  localStorage.removeItem(K.KEYS.home);
  const w = K.wire(d.lights && K.validate(Object.assign(K.preset('lab'), { lights: 'disco' })).config);
  check('in a duel the other player is told the lights when they differ from the theme\'s', w.lights === 'disco' && K.forMatch({ role: 'guest', theirs: w }).lights === 'disco' && K.wire(K.validate(K.preset('lab')).config).lights === undefined, w);
  check('the concrete is the glossy floor; a painted floor without a word on it is a little glossy', K.CATALOG.floors['concrete-pad'].gloss >= 0.8 && K.CATALOG.floors['lab-tile'].gloss < 0.5, [K.CATALOG.floors['concrete-pad'].gloss, K.CATALOG.floors['lab-tile'].gloss]);
}
{
  // painted floors (js/arena-floors.js): one picture of the whole playfield
  globalThis.localStorage.removeItem(K.KEYS.home);
  const n0 = CO.inCat('floors').length, warn = console.warn; console.warn = () => {};
  K.addFloors([{ id: 'test-paint', name: 'Test Paint', desc: 'A test floor.', rarity: 'epic', col: '#7799aa', thumb: 'data:image/webp;base64,AAAA', v: 'abc' }, { id: 'Bad Id' }, null]);
  console.warn = warn;
  const F = K.CATALOG.floors['test-paint'], it = CO.item('floor:test-paint');
  check('a painted floor joins the inventory with its own name, words, rarity and picture', it && CO.inCat('floors').length === n0 + 1 && it.name === 'Test Paint' && it.desc === 'A test floor.' && it.rarity === 'epic' && it.cat === 'floors' && F.thumb, it);
  check('...its picture is fetched from its own script only when it is put on', F.layout.src === 'js/arena-floors/test-paint.js?v=abc' && !F.layout.img, F.layout);
  check('...one with a bad id is left out', !K.CATALOG.floors['Bad Id']);
  const E = ML.session(K.preset('lab'));
  E.equip('floor:test-paint');
  check('a painted floor keeps the lines, and the kit\'s splats and tags stay off it', E.cfg.floor === 'test-paint' && E.cfg.markings === 'lab-hazard' && E.cfg.decals.length === 4 && K.resolve(E.cfg).decals.length === 0 && K.resolve(E.cfg).floor.layout.id === 'test-paint', [E.cfg.markings, K.resolve(E.cfg).decals.length]);
  E.equip('markings:neon-lines');
  check('...other lines can be put on it, and saving keeps them', E.cfg.markings === 'neon-lines' && E.out().markings === 'neon-lines');
  E.undo(); E.undo();
  check('...and undo takes them back in turn', E.cfg.floor === 'lab-tile' && E.cfg.markings === 'lab-hazard');
  const w = K.wire(Object.assign(K.preset('lab'), { floor: 'test-paint' })), there = K.forMatch({ role: 'guest', theirs: w });
  delete K.CATALOG.floors['test-paint']; CO.stale();
  const without = K.forMatch({ role: 'guest', theirs: w });
  check('in a duel the guest is told which painted floor, not sent its picture; a copy of the game without it shows the lab\'s floor', JSON.stringify(w).length < 300 && there.floor === 'test-paint' && without.floor === 'lab-tile', [JSON.stringify(w), without.floor]);
  // how the picture (twice as long as wide) covers boards of every length
  const at = H => K.layoutFit(H), len = f => f[1] - f[0];
  check('a phone about twice as long as it is wide shows the whole picture', [760, 800, 827, 860].every(H => len(at(H).u) === 1 && len(at(H).v) === 1 && Math.abs(at(H).stretch - 1) < 0.08), at(827));
  check('a short board loses a little of both ends, a long one a little of both sides, evenly, never stretched over 8%', [533, 600, 900, 1000].every(H => { const f = at(H); return Math.abs(f.u[0] + f.u[1] - 1) < 1e-9 && Math.abs(f.v[0] + f.v[1] - 1) < 1e-9 && Math.abs(f.stretch - 1) <= 0.0801 && Math.abs((H / len(f.v)) / (400 / len(f.u)) / 2 - f.stretch) < 1e-6; }) && len(at(533).v) < 0.75 && len(at(1000).u) > 0.85, [at(533), at(1000)]);
}

// ---------- 2. in the game ----------
const { chromium } = require('/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(); const errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own: { spear: 1, wall: 1 }, bp: { spear: 1, wall: 1 } }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })); });
const URL_ = pathToFileURL(FILE).href + '?a3';
const load = async () => { await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && document.querySelector('#hub .hbattle')); await page.waitForTimeout(500); };
const sandbox = async () => { await page.tap('.nv[data-go="sandbox"]'); await page.waitForFunction(() => LF.scr === 'arena' && LF.arenaKit().on && !LF.arenaKit().busy, null, { timeout: 60000 }); await page.waitForTimeout(600); };
const editLab = async () => { await page.tap('#sbEdit'); await page.waitForFunction(() => LFUI.customize.isOpen, null, { timeout: 60000 }); };
const gone = () => page.waitForFunction(() => !LFUI.customize.isOpen && document.getElementById('myLab').hidden, null, { timeout: 60000 });
const board = () => page.evaluate(() => ({ scr: LF.scr, sb: !!LF.prog.SB, t: LF.G.t, wall: LF.G.p.walls.map(w => w.id), hp: [LF.G.p.hp, LF.G.b.hp] }));
// the Sandbox's floor as it is on the screen: the middle of its near half (the board is empty there)
const floorPx = async () => { const at = await page.evaluate(() => LF.toScreen(200, LF.prog.HOST.lab.H * 0.62)), png = (await page.screenshot({ clip: { x: at.x - 12, y: at.y - 12, width: 24, height: 24 } })).toString('base64');
  return page.evaluate(async src => { const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, s = [0, 0, 0]; for (let k = 0; k < d.length; k += 4) for (let j = 0; j < 3; j++) s[j] += d[k + j]; return s.map(v => Math.round(v / (d.length / 4))); }, png); };
const st = () => page.evaluate(() => { const s = LFUI.customize.state(); delete s.cfg; return s; });
const idle = () => page.waitForFunction(() => !LFUI.customize.state().building, null, { timeout: 30000 });
try {
  await load();
  const before = await page.evaluate(() => ({ H: LF.prog.HOST.lab.H, W: LF.C.W, cam: LF.cam && [LF.cam.F, LF.cam.eye && LF.cam.eye.z].map(v => +(+v).toFixed(3)), modular: LFArenaKit.enabled(), chosen: LFArenaKit.chosen() }));
  check('Home has no My Lab button; the lab is the modular one before anything is saved', !(await page.evaluate(() => /my lab/i.test(document.getElementById('pgHome').textContent))) && before.modular && !before.chosen);
  await page.evaluate(() => LFUI.sandbox.set('bot', 'off'));   // (nothing thrown, so the board stays as it is set up)
  await sandbox();
  const sb = await page.evaluate(() => { const R = q => document.querySelector(q).getBoundingClientRect(), e = R('#sbEdit'), g = R('#sbOpt'), hp = R('#hpwBot'), T = LF.things3d(), dj = T.find(t => t.m === 'djdesk'), sp = T.filter(t => t.m === 'speaker'), px = (t, dx) => LF.cam.project(t.x + dx * t.s, t.y, 0).x;
    const hit = document.elementFromPoint(e.left + e.width / 2, e.top + e.height / 2); return { text: document.getElementById('sbEdit').textContent.trim(), w: e.width, h: e.height, left: e.left, right: innerWidth - e.right, row: Math.abs(e.top + e.height / 2 - g.top - g.height / 2), gear: g.left - e.right, over: hp.top - e.bottom, tap: !!hit && !!hit.closest('#sbEdit'), dj: px(dj, -10) - e.right, sp: e.left - Math.max(...sp.map(t => px(t, 6))) }; });
  check('the Sandbox has an Edit Lab button in its top bar, level with the options: big enough for a thumb, on nothing (not on the DJ, the speakers or the health bar)', sb.text === 'Edit Lab' && sb.w >= 88 && sb.h >= 44 && sb.row < 1 && sb.left > 0 && sb.gear > 0 && sb.over >= 0 && sb.tap && sb.dj > -4 && sb.sp > 0, sb);
  await page.evaluate(() => { LF.prog.HOST.pt.cast('p', 'wall', 120, LF.prog.HOST.lab.H * 0.8); }); await page.waitForTimeout(1200);
  const was = await board(), px0 = await floorPx();
  await editLab(); await idle(); await page.waitForTimeout(1400);
  const on = await board(), cfg0 = await page.evaluate(() => ({ draft: LFUI.customize.E.cfg, arena: LF.arenaKit().cfg }));
  await page.waitForTimeout(700); const on2 = await board();
  check('one tap on it opens the arena the Sandbox is in, its board waiting meanwhile', JSON.stringify(cfg0.draft) === JSON.stringify(cfg0.arena) && on.scr !== 'arena' && on.sb && was.wall.length === 1 && on.wall[0] === was.wall[0] && on2.t === on.t, [was, on, on2.t]);
  const o = await page.evaluate(() => ({ shell: document.getElementById('shell').hidden, cv: !!document.querySelector('#myLab .ml-view canvas#cv3'), tabs: [...document.querySelectorAll('.ml-tab')].map(t => t.textContent.trim()),
    cards: document.querySelectorAll('.ml-card').length, info: LFUI.customize.lab.info(), title: document.querySelector('.ml-title').textContent }));
  check('it opens over the menus (hidden), drawing with the battle\'s own 3D canvas', o.shell && o.cv && o.info.open && o.info.frames > 0, o.info);
  check('six tabs (Floor, Walls, Lights, Top, Mood, Setting) and the first one\'s items', JSON.stringify(o.tabs) === '["Floor","Walls","Lights","Top","Mood","Setting"]' && o.cards >= 5, [o.tabs, o.cards]);
  const tb = await page.evaluate(() => [...document.querySelectorAll('.ml-tab')].map(t => { const r = t.getBoundingClientRect(), i = t.querySelector('i').getBoundingClientRect(); return { l: r.left, r: r.right, w: r.width, h: r.height, word: i.width <= r.width }; }));
  check('...all six on the screen at once, each a thumb wide, its word inside it', tb[0].l >= 0 && tb[5].r <= 390 && tb.every(t => t.w >= 44 && t.h >= 44 && t.word), tb);
  for (const c of ['walls', 'lights', 'top', 'mood', 'setting', 'floors']) { await page.click(`.ml-tab[data-cat="${c}"]`); await page.waitForTimeout(150); }
  await page.waitForFunction(() => LFUI.customize.state().thumbs >= LFCosmetics.items().length, null, { timeout: 60000 }).catch(() => {});
  const th = await page.evaluate(() => ({ n: LFUI.customize.state().thumbs, all: LFCosmetics.items().length, imgs: document.querySelectorAll('.ml-card img').length, cards: document.querySelectorAll('.ml-card').length }));
  check('every item gets a picture', th.n === th.all && th.imgs === th.cards, th);
  // the top tab: the camera on the DJ, then on the speakers as they change
  const seen = m => page.evaluate(m => { const L = LFUI.customize.lab, T = LF.prog.HOST.lab.things(LFArenaKit.resolve(LFUI.customize.E.cfg)).filter(t => t.m === m), v = document.querySelector('.ml-top').getBoundingClientRect().bottom, d = document.querySelector('.ml-dr').getBoundingClientRect().top;
    const p = T.map(t => L.project(t.x, t.y, 12)); return { x: p.reduce((a, q) => a + q.x, 0) / p.length / innerWidth, in: p.every(q => q.x > 0 && q.x < innerWidth && q.y > v && q.y < d), d: L.info().cam.d }; }, m);
  await page.click('.ml-tab[data-cat="top"]'); await page.waitForTimeout(1000); const djAt = await seen('djdesk');
  check('the top tab goes in close on the DJ, in the middle of the screen', djAt.in && Math.abs(djAt.x - 0.5) < 0.12 && djAt.d < 700, djAt);
  await page.evaluate(() => LFUI.customize.tapItem('speakers:gold')); await idle(); await page.waitForTimeout(1000); const spAt = await seen('speaker');
  check('...and to the speakers as you put a finish on them', spAt.in && Math.abs(spAt.x - 0.5) < 0.12 && spAt.d < 700, spAt);
  await page.click('[data-a="undo"]'); await idle();
  // every wall has lights along its foot
  const foot = await page.evaluate(async () => {
    const wait = async () => { for (let i = 0; i < 200 && LFUI.customize.state().building; i++) await new Promise(r => setTimeout(r, 50)); }, out = {}, K = LFArenaKit, own = JSON.stringify(LFUI.customize.E.cfg);
    for (const w of Object.keys(K.CATALOG.railings)) for (const l of ['yellow', 'disco']) {
      await LFUI.customize.lab.set(K.resolve(Object.assign(K.preset('lab'), { railing: { style: w }, lights: l })));
      let n = 0; LFArena3D.room.dbg.ROOM.live.traverse(o => { if (o.name === 'curb:lights') n += o.isInstancedMesh ? o.count : 1; }); out[w + ' ' + l] = n;
    }
    await LFUI.customize.lab.set(K.resolve(LFUI.customize.E.cfg)); await wait(); return { out, same: JSON.stringify(LFUI.customize.E.cfg) === own };
  });
  check('every wall has light tubes along its foot, whatever colour they are (the spray pipes too)', foot.same && Object.values(foot.out).length === 6 && Object.values(foot.out).every(n => n >= 16), foot.out);
  await page.click('.ml-tab[data-cat="setting"]'); await page.click('.ml-card[data-id="setting:night-lab"]');
  await idle();
  const lv = await page.evaluate(() => { const r = LFArena3D.room.dbg.ROOM; return { cfg: LFUI.customize.E.cfg, spec: r && r.spec && [r.spec.deck.id, r.spec.lighting.id], on: document.querySelector('.ml-card[data-id="setting:night-lab"]').classList.contains('on'), animated: LFArena3D.room.info().counts && LFArena3D.room.info().counts.animated }; });
  check('a setting goes on: the room is rebuilt as a dance floor, its card marked', lv.cfg.deck === 'dark-deck' && lv.spec && lv.spec[0] === 'dark-deck' && lv.spec[1] === 'lab-day' && lv.on, lv.spec);
  await page.click('.ml-tab[data-cat="top"]'); await page.click('.ml-card[data-id="dj:gold"]'); await page.click('.ml-card[data-id="speakers:chrome"]');
  await page.click('.ml-tab[data-cat="floors"]'); await page.click('.ml-card[data-id="floor:concrete-pad"]');
  await page.click('.ml-tab[data-cat="walls"]'); await page.click('.ml-card[data-id="railing:bar-rail"]'); await page.click('.ml-tab[data-cat="lights"]'); await page.click('.ml-card[data-id="lights:disco"]');
  await idle(); await page.waitForTimeout(400);
  const eq = await page.evaluate(() => {
    const T = LF.prog.HOST.lab.things(LFArenaKit.resolve(LFUI.customize.E.cfg)), desk = T.find(t => t.m === 'djdesk'), sp = T.filter(t => t.m === 'speaker'), dais = T.filter(t => t.m === 'dais');
    const cols = new Set(); LFArena3D.room.dbg.scene.traverse(o => { const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m.color) cols.add('#' + m.color.getHexString()); });
    return { cfg: LFUI.customize.E.cfg, desk: desk && desk.fin && desk.fin.id, sp: sp.map(t => t.fin && t.fin.id), dais: dais.map(t => t.fin && t.fin.id), gold: cols.has('#8a6524'), chrome: cols.has('#aeb7c2') };
  });
  check('the DJ booth and speakers take their finishes (in the room itself too)', eq.desk === 'gold' && eq.sp.length === 2 && eq.sp.every(x => x === 'chrome') && eq.gold && eq.chrome, eq);
  check('the platforms are the setting\'s, and the floor, the walls and their lights are on', eq.dais.length === 2 && eq.dais.every(x => x === 'night-chrome') && eq.cfg.floor === 'concrete-pad' && eq.cfg.railing.style === 'bar-rail' && eq.cfg.lights === 'disco', eq.dais);
  // the lights shine in the floor: the same spot under a lamp, yellow and blue and pink, on concrete and on the matter tile, at night
  const shine = await page.evaluate(async () => {
    const wait = async () => { for (let i = 0; i < 200 && LFUI.customize.state().building; i++) await new Promise(r => setTimeout(r, 50)); };
    const was = JSON.stringify(LFUI.customize.E.cfg), H = LF.prog.HOST.lab.H, R = LFArena3D.room, out = {};
    LFUI.customize.tapItem('lighting:night-shift');
    const at = (g, x, y) => { const d = g.getImageData(x - 6, y - 6, 12, 12).data, s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k] / 144; return s.map(Math.round); };
    for (const f of ['concrete-pad', 'lab-tile']) for (const l of ['yellow', 'disco']) {
      LFUI.customize.tapItem('floor:' + f); LFUI.customize.tapItem('lights:' + l); await wait();
      const cv = R.bake({ W: 400, H, k: 1 }), g = cv.getContext('2d'); R.dbg.ROOM.bake.visible = true;
      const mid = Math.round(H / 2);
      out[f + ' ' + l] = { lamp: at(g, l === 'yellow' ? 300 : 320, Math.round(H * 0.09)), plain: at(g, 200, Math.round(H * 0.3)), mid: at(g, 200, mid) };
    }
    const plain = async () => { await wait(); const g = R.bake({ W: 400, H, k: 1 }).getContext('2d'); R.dbg.ROOM.bake.visible = true; return at(g, 200, Math.round(H * 0.3)); };
    const day = {}; for (const l of ['yellow', 'disco']) { LFUI.customize.tapItem('lights:' + l); LFUI.customize.tapItem('lighting:lab-day'); const d = await plain(); LFUI.customize.tapItem('lighting:night-shift'); day[l] = [d, await plain()]; }
    const line = async m => { LFUI.customize.tapItem('markings:' + m); await wait(); return !!R.dbg.ROOM.bake.getObjectByName('mid:line'); };
    out.line = [await line('disco-lines'), await line('lab-hazard')];
    while (JSON.stringify(LFUI.customize.E.cfg) !== was && LFUI.customize.E.undo()); await wait();
    return { out, day, back: JSON.stringify(LFUI.customize.E.cfg) === was };
  });
  const O = shine.out, sum = c => c[0] + c[1] + c[2], luma = c => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722, lift = k => sum(O[k].lamp) - sum(O[k].plain);
  check('the yellow lights shine yellow in the concrete, the blue and pink ones pink', O['concrete-pad yellow'].lamp[0] > O['concrete-pad yellow'].lamp[2] + 25 && O['concrete-pad disco'].lamp[0] > O['concrete-pad disco'].lamp[1] + 60 && O['concrete-pad disco'].lamp[2] > O['concrete-pad disco'].lamp[1] + 60 && shine.back, O);
  check('...stronger than in the tile, which is less glossy', lift('concrete-pad disco') > lift('lab-tile disco') * 1.3 && lift('concrete-pad yellow') > lift('lab-tile yellow') * 1.3, ['concrete-pad disco', 'lab-tile disco', 'concrete-pad yellow', 'lab-tile yellow'].map(k => [k, lift(k)]));
  check('the floor is much darker at night than by day, with either lights', ['yellow', 'disco'].every(l => luma(shine.day[l][1]) < luma(shine.day[l][0]) * 0.85), shine.day);
  check('the line of light across the middle comes with the disco lines, not with the lights', O.line[0] && !O.line[1], O.line);
  // a painted floor: a picture with a different colour in each corner
  const pt = await page.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d');
    [['#c04040', 0, 0], ['#40a050', 128, 0], ['#4060c0', 0, 256], ['#808080', 128, 256]].forEach(([q, x, y]) => { g.fillStyle = q; g.fillRect(x, y, 128, 256); });
    const url = c.toDataURL('image/png');
    LFArenaKit.addFloors([{ id: 'four', name: 'Four', rarity: 'rare', col: '#888888', thumb: url }, { id: 'gone', name: 'Gone', col: '#d0d0d0', thumb: url }]);
    LFArenaKit.CATALOG.floors.four.layout.src = 'data:text/javascript,' + encodeURIComponent(`(window.LFFloorPics = window.LFFloorPics || {}).four = ${JSON.stringify(url)};`);   // (as js/arena-floors/<id>.js is)
    LFUI.customize.setCat('floors');
    const bakeAt = () => { const H = LF.prog.HOST.lab.H, R = LFArena3D.room, k0 = R.dbg.LIT.k.value; R.dbg.LIT.k.value = 0; const b = R.bake({ W: 400, H, k: 1 }).getContext('2d'); R.dbg.LIT.k.value = k0; R.dbg.ROOM.bake.visible = true;
      return [[100, H * 0.3], [300, H * 0.3], [100, H * 0.7], [300, H * 0.7]].map(([x, y]) => [...b.getImageData(Math.round(x), Math.round(y), 1, 1).data].slice(0, 3)); };
    const wait = async () => { for (let i = 0; i < 200 && LFUI.customize.state().building; i++) await new Promise(r => setTimeout(r, 50)); };
    const card = !!document.querySelector('.ml-card[data-id="floor:four"]');
    const was = JSON.stringify(LFUI.customize.E.cfg);
    LFUI.customize.tapItem('lighting:lab-day'); LFUI.customize.tapItem('lights:yellow'); LFUI.customize.tapItem('floor:four'); await wait();
    const px = bakeAt(), painted = LFArena3D.room.info().painted, marks = LFUI.customize.E.cfg.markings, on = document.querySelector('.ml-card[data-id="floor:four"]').classList.contains('on');
    LFUI.customize.tapItem('floor:gone'); await wait();
    const miss = { painted: LFArena3D.room.info().painted, px: bakeAt(), err: LFUI.customize.state().err };
    while (JSON.stringify(LFUI.customize.E.cfg) !== was && LFUI.customize.E.undo()); await wait();
    LFUI.customize.setCat('lights');
    return { card, px, painted, marks, on, miss, back: JSON.stringify(LFUI.customize.E.cfg) === was };
  });
  const near = (a, b, d = 34) => a.every((v, i) => Math.abs(v - b[i]) <= d);
  check('a painted floor covers the whole playfield once, the right way up and round (its far end at the top)', pt.card && pt.on && pt.marks === 'lab-hazard' && pt.painted && pt.painted[0] === 256 && near(pt.px[0], [192, 64, 64]) && near(pt.px[1], [64, 160, 80]) && near(pt.px[2], [64, 96, 192]) && near(pt.px[3], [128, 128, 128]), pt);
  check('...by day a grey in it stays the grey it was drawn', near(pt.px[3], [128, 128, 128], 16), pt.px[3]);   // (the window's light falls off a little across the board)
  check('...and a floor whose picture can\'t be had shows a plain floor of its colour, not a broken one', pt.miss.painted === null && !pt.miss.err && pt.miss.px[0][0] > 150 && near(pt.miss.px[0], pt.miss.px[3], 25) && pt.back, pt.miss);
  await page.click('[data-a="undo"]'); await idle();
  check('undo from the screen', await page.evaluate(() => LFUI.customize.E.cfg.lights === 'yellow' && !document.querySelector('.ml-card[data-id="lights:disco"]').classList.contains('on')));
  await page.click('[data-a="redo"]'); await idle();
  // the battle's own view
  await page.click('.ml-side [data-a="view"]'); await page.waitForTimeout(1400);
  const bv = await page.evaluate(() => { const L = LFUI.customize.lab, c = LF.prog.HOST.lab.cam, H = LF.prog.HOST.lab.H, pts = [[0, 0], [400, 0], [200, H / 2], [0, H], [400, H]];
    return { view: L.info().view, flying: L.info().flying, d: Math.max(...pts.map(([x, y]) => { const a = L.project(x, y, 0), b = c.project(x, y); return Math.hypot(a.x - b.x, a.y - b.y); })) }; });
  check('the battle view is the battle\'s own camera (every corner of the board where a battle puts it)', bv.view === 'battle' && !bv.flying && bv.d < 1.5, bv);
  await page.click('.ml-bv [data-a="view"]'); await page.waitForTimeout(900);
  // leaving unsaved asks first
  await page.click('[data-a="close"]'); await page.waitForSelector('.sh [data-v="0"]');
  await page.click('.sh [data-v="0"]'); await page.waitForTimeout(400);
  check('leaving with changes unsaved asks first (Stay keeps you in)', await page.evaluate(() => LFUI.customize.isOpen && LFUI.customize.state().dirty));
  const dn = await page.evaluate(() => { const b = document.querySelector('.ml-done'), r = b.getBoundingClientRect(); return { label: b.textContent.trim(), w: r.width, h: r.height, right: innerWidth - r.right, top: r.top }; });
  check('a clear DONE button, at the top right', dn.label === 'DONE' && dn.w >= 88 && dn.h >= 44 && dn.right > 0 && dn.right < 30 && dn.top >= 0 && dn.top < 60, dn);
  const back = async () => Object.assign(await board(), await page.evaluate(() => ({ shell: document.getElementById('shell').hidden, page: LF.page, nav: document.querySelector('.nv.on').dataset.go, cv: !!document.getElementById('cv3') && !document.getElementById('cv3').closest('#myLab'), kit: LF.arenaKit().cfg, built: LF.arenaKit().on && !LF.arenaKit().busy, home: LFArenaKit.home(), own: LFArenaKit.enabled() && LFArenaKit.chosen() })));
  // the X: back without the changes
  await page.tap('[data-a="close"]'); await page.waitForSelector('.sh [data-v="1"]'); await page.waitForTimeout(400); await page.tap('.sh [data-v="1"]'); await gone();
  const x = await back(), pxX = await floorPx();
  check('leaving without Done goes back to the Sandbox with its arena as it was, nothing saved', x.scr === 'arena' && x.sb && x.kit.deck === cfg0.arena.deck && x.kit.floor === 'lab-tile' && x.built && !x.own && near(px0, pxX, 12), [x.kit.deck, x.own, px0, pxX]);
  // Done with nothing changed: back, and it isn't taken for a lab of your own
  await editLab(); await idle(); await page.waitForTimeout(500); await page.tap('.ml-done'); await gone();
  const same = await back();
  check('Done with nothing changed just goes back', same.scr === 'arena' && same.sb && !same.own && same.built, [same.scr, same.own]);
  // two taps: Edit Lab, a change, Done
  await editLab(); await idle();
  await page.evaluate(() => { for (const i of ['setting:night-lab', 'floor:concrete-pad', 'railing:bar-rail', 'lights:disco', 'dj:gold', 'speakers:chrome']) LFUI.customize.tapItem(i); }); await idle(); await page.waitForTimeout(400);
  await page.tap('.ml-done'); await gone();
  const sv = await back(), px1 = await floorPx();
  check('DONE: straight back in the Sandbox, the 3D canvas and the bottom bar with it', sv.scr === 'arena' && sv.sb && !sv.shell && sv.nav === 'sandbox' && sv.page === 'sandbox' && sv.cv, [sv.scr, sv.page, sv.nav, sv.cv]);
  check('...its arena the one you made, built before it shows, and the lab you fight in from now on', sv.built && sv.kit.deck === 'dark-deck' && sv.kit.floor === 'concrete-pad' && sv.home.deck === 'dark-deck' && sv.home.top.dj === 'gold' && sv.own, [sv.kit.deck, sv.kit.floor, sv.home.deck]);
  check('...you see it: the floor on the screen has gone from the light tile to the dark concrete', px0[0] - px1[0] > 40 && px0[1] - px1[1] > 40, [px0, px1]);
  await page.waitForTimeout(900); const go = await board();
  check('...and the board is as you left it, playing on', go.wall[0] === was.wall[0] && go.t > on.t && go.t < on.t + 60, [was.t, on.t, go.t, go.wall]);
  await page.evaluate(() => { LF.prog.HOST.pt.cast('p', 'wall', 280, LF.prog.HOST.lab.H * 0.7); }); await page.waitForTimeout(500);
  check('...you can make things in it at once', (await board()).wall.length === 2);
  // a restart
  await load();
  await page.waitForFunction(() => LF.arenaKit().built, null, { timeout: 60000 });
  const after = await page.evaluate(() => ({ H: LF.prog.HOST.lab.H, W: LF.C.W, cam: LF.cam && [LF.cam.F, LF.cam.eye && LF.cam.eye.z].map(v => +(+v).toFixed(3)), kit: LF.arenaKit() }));
  check('after a restart: your lab is built for battle', after.kit.cfg.deck === 'dark-deck' && after.kit.cfg.top.dj === 'gold' && after.kit.cfg.floor === 'concrete-pad' && after.kit.cfg.railing.style === 'bar-rail' && after.kit.cfg.lights === 'disco', after.kit.cfg && after.kit.cfg.deck);
  check('the board and the battle camera are exactly as before', after.H === before.H && after.W === before.W && JSON.stringify(after.cam) === JSON.stringify(before.cam), [before, after.H, after.cam]);
  await sandbox(); await editLab(); await idle();
  const re = await page.evaluate(() => ({ deck: LFUI.customize.E.cfg.deck, dirty: LFUI.customize.state().dirty, on: !!document.querySelector('.ml-card.on') }));
  check('...and Edit Lab opens on it, nothing changed', re.deck === 'dark-deck' && !re.dirty && re.on, re);
  await page.tap('.ml-done'); await gone(); await page.evaluate(() => LF.prog.HOST.goHome());
  // a practice battle in your lab
  await page.evaluate(() => LF.prog.practice && LF.prog.practice());
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 }).catch(() => {});
  await page.waitForFunction(() => LF.arenaKit().on, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(800);
  const fight = await page.evaluate(() => { const T = LF.things3d(); return { scr: LF.scr, on: LF.arenaKit().on, dais: T.filter(t => t.m === 'dais').map(t => t.fin && t.fin.id), desk: T.filter(t => t.m === 'djdesk').map(t => t.fin && t.fin.id), sp: T.filter(t => t.m === 'speaker').map(t => t.fin && t.fin.id) }; });
  check('in a practice battle in your lab: platforms, DJ booth and speakers in its finishes', fight.scr === 'arena' && fight.on && fight.dais.length === 2 && fight.dais.every(d => d === 'night-chrome') && fight.desk[0] === 'gold' && fight.sp.length === 2 && fight.sp.every(x => x === 'chrome'), fight);
  const glowAt = () => page.evaluate(() => { const r = LFArena3D.room.info(), live = LFArena3D.room.dbg.ROOM.live, d = live.children.filter(o => /deck/.test(o.name));
    return { still: r.still, decks: d.filter(o => o.visible).length, k: d[0] && d[0].material.emissiveIntensity }; });
  const g0 = await glowAt(); await page.waitForTimeout(1200); const g1 = await glowAt();
  check('in a battle the room is drawn as its still picture, but the dance floor keeps glowing (drawn live)', g1.still && g1.still.on && g1.decks >= 1 && Math.abs(g1.k - g0.k) > 1e-3, [g0, g1]);
  check('no errors on the page', errors.length === 0, errors.slice(0, 5));
} catch (e) {
  check('the browser checks ran to the end', false, String(e && e.stack || e).slice(0, 900));
} finally { await browser.close(); }

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
