// Headless checks for Customize Lab (js/ui/customize.js, js/core/mylab.js, js/core/cosmetics.js, tools/arena3d/showroom.mjs):
//   1. in Node: the inventory (five tabs of what a match shows, every item described, ids unique), the settings (each puts on its
//      room, light and platforms together), the DJ booth's and speakers' finishes (checked, resolved, sent to the other player),
//      ownership (starter items, grants, a damaged record can't hand anything out, locked items never reach the lab you fight in),
//      the draft (undo, redo, reset), saving, and that a lab saved before the top finishes existed still reads
//   2. in the game: My Lab on Home opens it in 3D (the battle's renderer, no second one); five tabs with a picture for every item;
//      a setting, a floor, the top's finishes and a light go on and the room is rebuilt with them; the battle view is the battle's own
//      camera; leaving unsaved asks first; SAVE makes it the lab you fight in; after a restart it is all still there, and a practice
//      battle is built from it (platforms, DJ booth and speakers in its finishes, the lava still breathing in the room's still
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
  check('five tabs (floor, walls, top, lights, setting), each with items to pick', JSON.stringify(CO.CATS.map(c => c.id)) === '["floors","walls","top","lights","setting"]' && cats.every(([, n]) => n >= 5), cats);
  check('every item has an id, name, few-word description, rarity, picture, asset, unlock rule and (no) price', all.every(i => i.id && i.name && i.desc && i.desc.split(' ').length <= 6 && CO.RARITY[i.rarity] && i.thumb && i.asset && i.unlock && i.price === null),
    all.filter(i => !(i.id && i.name && i.desc && i.desc.split(' ').length <= 6)).map(i => i.id));
  check('ids are unique; nothing placed (props, decals, signs) is in it', new Set(all.map(i => i.id)).size === all.length && !all.some(i => ['prop', 'decal', 'banner', 'ambience', 'deck', 'walls', 'platform'].includes(i.part)), all.length);
  check('every theme\'s parts are in the inventory', Object.keys(K.THEMES).every(t => { const c = K.validate(K.preset(t)).config; return ML.PARTS.every(p => p === 'setting' || CO.byPart(p, ML.partRef(c, p))); }));
  check('seven settings: underground, rooftop, cave, mansion, lava lake and the two lab themes', ['underground', 'night-lab', 'toxic-lab', 'rooftop', 'cave', 'mansion', 'lava'].every(id => SETS.includes(id) && CO.item('setting:' + id)), SETS);
  const C = K.CATALOG, bad = [];
  for (const id of SETS) { const S = C.settings[id]; if (!C.decks[S.deck] || !C.walls[S.walls] || !C.lighting[S.lighting] || !C.platforms[S.platform]) bad.push(id); }
  check('each setting names a room, a light and platforms the catalogue has', !bad.length, bad);
  const looks = new Set(SETS.map(id => { const S = C.settings[id]; return [S.deck, S.walls, S.lighting].join('/'); }));
  check('no two settings look the same', looks.size === SETS.length);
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
  check('without the test unlock: the Classic Lab\'s items are yours, others locked', CO.owned('floor:lab-tile') && CO.owned('setting:underground') && CO.owned('dj:black') && !CO.owned('floor:hex-epoxy') && !CO.owned('setting:lava') && !CO.owned('dj:gold'));
  check('an item handed out (a case, the shop...) is yours, and new until seen', CO.grant('setting:cave', 'case') && CO.owned('setting:cave') && CO.isNew('setting:cave') && CO.seen('setting:cave') && !CO.isNew('setting:cave') && !CO.grant('setting:cave', 'case'));
  const bad = CO.clean({ own: { 'floor:frost-tread': { s: 'hack' }, 'not an id': { s: 'case' }, 'floor:lab-tile': { s: 'starter' }, 'dj:gold': { s: 'season', t: 5, n: 1 } } });
  check('a damaged or edited record can\'t hand anything out', JSON.stringify(bad) === '{"v":1,"own":{"dj:gold":{"s":"season","t":5,"n":1}}}', bad);
  const lava = K.validate(K.preset('lab')).config; ML.setPart(lava, 'setting', 'lava'); lava.top = { dj: 'gold', speakers: 'gold' }; lava.floor = 'marble';
  const out = ML.session(lava).out();
  check('what you don\'t own never reaches the lab you fight in (back to the Classic Lab\'s)', out.deck === 'lab-deck' && out.walls === 'lab-panels' && out.platform === 'lab-steel' && out.lighting.preset === 'lab-day' && out.top.dj === 'black' && out.floor === 'lab-tile', [out.deck, out.top, out.floor]);
  const cave = K.validate(K.preset('lab')).config; ML.setPart(cave, 'setting', 'cave');
  check('...but what you do own stays', ML.session(cave).out().deck === 'cave-rock');
  check('...and a locked item can\'t be put on', ML.session(K.home()).equip('setting:lava').why === 'Locked');
  globalThis.LF_CONFIG = { lab: { devUnlockAll: true } };
  check('with the test unlock (for now) every item can be tried', CO.items().every(i => CO.owned(i.id)) && CO.source('setting:lava') === 'dev');
}
{
  const E = ML.session(K.home());
  check('a fresh draft is the lab you have, unchanged', !E.dirty() && !E.canUndo() && E.equipped('floor:lab-tile') && E.equipped('accent:auto') && E.equipped('setting:underground') && E.equipped('dj:black'));
  E.equip('accent:magenta'); E.equip('setting:mansion');
  check('a setting puts on its room, light and platforms together (the lamps back to the mood\'s own)', E.cfg.deck === 'parquet' && E.cfg.walls === 'mansion-wall' && E.cfg.lighting.preset === 'chandelier' && !E.cfg.lighting.accent && E.cfg.platform === 'brass-dais' && E.equipped('setting:mansion') && E.equipped('accent:auto') && !E.equipped('setting:underground'), E.cfg.lighting);
  E.equip('floor:marble'); E.equip('railing:brass-bars'); E.equip('curb:brass-curb'); E.equip('dj:gold'); E.equip('speakers:walnut'); E.equip('lighting:daylight'); E.equip('accent:ice');
  check('each part goes on, one of each kind, and the setting stays', E.cfg.floor === 'marble' && E.cfg.railing.style === 'brass-bars' && E.cfg.curb === 'brass-curb' && E.cfg.top.dj === 'gold' && E.cfg.top.speakers === 'walnut' && E.cfg.lighting.preset === 'daylight' && E.cfg.lighting.accent === '#6fe8ff' && E.equipped('setting:mansion') && E.dirty());
  E.undo(); E.undo(); E.undo();
  check('undo takes changes back in turn', E.cfg.top.speakers === 'black' && E.cfg.lighting.preset === 'chandelier' && E.cfg.top.dj === 'gold' && E.canRedo());
  E.redo();
  check('...and redo puts them back', E.cfg.top.speakers === 'walnut' && E.cfg.lighting.preset === 'chandelier');
  const n = E.past.length; E.equip('dj:gold');
  check('putting on what is on already changes nothing (no extra undo step)', E.past.length === n);
  E.reset('lab');
  check('reset: the Classic Lab again, which can be undone too', E.equipped('setting:underground') && E.cfg.top.dj === 'black' && !E.dirty() && E.canUndo());
  E.undo();
  const saved = ML.commit(E.out());
  check('saving makes it the lab you fight in', K.home().deck === 'parquet' && K.home().top.dj === 'gold' && saved.name && saved.id, [K.home().deck, saved.name]);
  E.saved(saved);
  check('...and there is nothing left to save', !E.dirty());
  globalThis.LFSave = { pro: { cosmetics: { v: 1, own: { 'dj:chrome': { s: 'case', t: 1 } } } }, persist() {} };
  const snap = ML.snapshot();
  localStorage.removeItem(K.HOME_KEY || 'lf.arena.home'); globalThis.LFSave.pro.cosmetics = { v: 1, own: {} };
  check('everything kept as one versioned document, for an account later', snap.format === 'lf-mylab-sync' && snap.v === 1 && ML.restore(snap) && K.home().deck === 'parquet' && CO.clean(globalThis.LFSave.pro.cosmetics).own['dj:chrome'], [snap.format, snap.v]);
  check('...and a document of any other kind is turned away', !ML.restore({ format: 'nope', home: {} }));
}

// ---------- 2. in the game ----------
const { chromium } = require('/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(); const errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own: { spear: 1, wall: 1 }, bp: { spear: 1, wall: 1 } }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })); });
const URL_ = pathToFileURL(FILE).href + '?a3';
const load = async () => { await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && document.querySelector('.hub-lab')); await page.waitForTimeout(500); };
const st = () => page.evaluate(() => { const s = LFUI.customize.state(); delete s.cfg; return s; });
const idle = () => page.waitForFunction(() => !LFUI.customize.state().building, null, { timeout: 30000 });
try {
  await load();
  const before = await page.evaluate(() => ({ H: LF.prog.HOST.lab.H, W: LF.C.W, cam: LF.cam && [LF.cam.F, LF.cam.eye && LF.cam.eye.z].map(v => +(+v).toFixed(3)), modular: LFArenaKit.enabled(), chosen: LFArenaKit.chosen() }));
  check('Home has a My Lab button, and the lab is the modular one before anything is saved', !!(await page.$('.hub-lab')) && before.modular && !before.chosen);
  await page.click('.hub-lab');
  await page.waitForFunction(() => LFUI.customize.isOpen, null, { timeout: 60000 });
  await idle(); await page.waitForTimeout(1400);
  const o = await page.evaluate(() => ({ shell: document.getElementById('shell').hidden, cv: !!document.querySelector('#myLab .ml-view canvas#cv3'), tabs: [...document.querySelectorAll('.ml-tab')].map(t => t.textContent.trim()),
    cards: document.querySelectorAll('.ml-card').length, info: LFUI.customize.lab.info(), title: document.querySelector('.ml-title').textContent }));
  check('it opens over Home (hidden), drawing with the battle\'s own 3D canvas', o.shell && o.cv && o.info.open && o.info.frames > 0, o.info);
  check('five tabs (Floor, Walls, Top, Lights, Setting) and the first one\'s items', JSON.stringify(o.tabs) === '["Floor","Walls","Top","Lights","Setting"]' && o.cards >= 5, [o.tabs, o.cards]);
  for (const c of ['walls', 'top', 'lights', 'setting', 'floors']) { await page.click(`.ml-tab[data-cat="${c}"]`); await page.waitForTimeout(150); }
  await page.waitForFunction(() => LFUI.customize.state().thumbs >= LFCosmetics.items().length, null, { timeout: 60000 }).catch(() => {});
  const th = await page.evaluate(() => ({ n: LFUI.customize.state().thumbs, all: LFCosmetics.items().length, imgs: document.querySelectorAll('.ml-card img').length, cards: document.querySelectorAll('.ml-card').length }));
  check('every item gets a picture', th.n === th.all && th.imgs === th.cards, th);
  await page.click('.ml-tab[data-cat="setting"]'); await page.click('.ml-card[data-id="setting:lava"]');
  await idle();
  const lv = await page.evaluate(() => { const r = LFArena3D.room.dbg.ROOM; return { cfg: LFUI.customize.E.cfg, spec: r && r.spec && [r.spec.deck.id, r.spec.walls.id, r.spec.lighting.id], on: document.querySelector('.ml-card[data-id="setting:lava"]').classList.contains('on'), animated: LFArena3D.room.info().counts && LFArena3D.room.info().counts.animated }; });
  check('a setting goes on: the room is rebuilt as a lava lake, its card marked', lv.cfg.deck === 'lava-crust' && lv.spec && lv.spec[0] === 'lava-crust' && lv.spec[1] === 'basalt-wall' && lv.spec[2] === 'ember' && lv.on, lv.spec);
  await page.click('.ml-tab[data-cat="top"]'); await page.click('.ml-card[data-id="dj:gold"]'); await page.click('.ml-card[data-id="speakers:chrome"]');
  await page.click('.ml-tab[data-cat="floors"]'); await page.click('.ml-card[data-id="floor:marble"]');
  await page.click('.ml-tab[data-cat="lights"]'); await page.click('.ml-card[data-id="accent:magenta"]');
  await idle(); await page.waitForTimeout(400);
  const eq = await page.evaluate(() => {
    const T = LF.prog.HOST.lab.things(LFArenaKit.resolve(LFUI.customize.E.cfg)), desk = T.find(t => t.m === 'djdesk'), sp = T.filter(t => t.m === 'speaker'), dais = T.filter(t => t.m === 'dais');
    const cols = new Set(); LFArena3D.room.dbg.scene.traverse(o => { const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m.color) cols.add('#' + m.color.getHexString()); });
    return { cfg: LFUI.customize.E.cfg, desk: desk && desk.fin && desk.fin.id, sp: sp.map(t => t.fin && t.fin.id), dais: dais.map(t => t.fin && t.fin.id), gold: cols.has('#8a6524'), chrome: cols.has('#aeb7c2') };
  });
  check('the DJ booth and speakers take their finishes (in the room itself too)', eq.desk === 'gold' && eq.sp.length === 2 && eq.sp.every(x => x === 'chrome') && eq.gold && eq.chrome, eq);
  check('the platforms are the setting\'s, and the floor and lamps are on', eq.dais.length === 2 && eq.dais.every(x => x === 'basalt-dais') && eq.cfg.floor === 'marble' && eq.cfg.lighting.accent === '#ff4fd8', eq.dais);
  await page.click('[data-a="undo"]'); await idle();
  check('undo from the screen', await page.evaluate(() => !LFUI.customize.E.cfg.lighting.accent && !document.querySelector('.ml-card[data-id="accent:magenta"]').classList.contains('on')));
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
  await page.click('.ml-save'); await page.waitForTimeout(500);
  const sv = await page.evaluate(() => ({ dirty: LFUI.customize.state().dirty, home: LFArenaKit.home(), on: LFArenaKit.enabled() && LFArenaKit.chosen(), label: document.querySelector('.ml-save').textContent.trim() }));
  check('SAVE: the lab you fight in from now on', !sv.dirty && sv.home.deck === 'lava-crust' && sv.home.top.dj === 'gold' && sv.on && sv.label === 'SAVED', [sv.home.deck, sv.label]);
  await page.click('[data-a="close"]');
  await page.waitForFunction(() => !LFUI.customize.isOpen, null, { timeout: 10000 }); await page.waitForTimeout(600);
  const back = await page.evaluate(() => ({ shell: document.getElementById('shell').hidden, page: LF.page, cv: !!document.getElementById('cv3') && !document.getElementById('cv3').closest('#myLab') }));
  check('closing goes back to Home; the 3D canvas goes back to the battle', !back.shell && back.page === 'home' && back.cv, back);
  await page.waitForFunction(() => LF.arenaKit().built && !LF.arenaKit().busy, null, { timeout: 30000 });
  // a restart
  await load();
  await page.waitForFunction(() => LF.arenaKit().built, null, { timeout: 60000 });
  const after = await page.evaluate(() => ({ H: LF.prog.HOST.lab.H, W: LF.C.W, cam: LF.cam && [LF.cam.F, LF.cam.eye && LF.cam.eye.z].map(v => +(+v).toFixed(3)), kit: LF.arenaKit() }));
  check('after a restart: your lab is built for battle', after.kit.cfg.deck === 'lava-crust' && after.kit.cfg.top.dj === 'gold' && after.kit.cfg.floor === 'marble', after.kit.cfg && after.kit.cfg.deck);
  check('the board and the battle camera are exactly as before', after.H === before.H && after.W === before.W && JSON.stringify(after.cam) === JSON.stringify(before.cam), [before, after.H, after.cam]);
  await page.click('.hub-lab'); await page.waitForFunction(() => LFUI.customize.isOpen, null, { timeout: 60000 }); await idle();
  const re = await page.evaluate(() => ({ deck: LFUI.customize.E.cfg.deck, dirty: LFUI.customize.state().dirty, on: !!document.querySelector('.ml-card.on') }));
  check('...and Customize Lab opens on it, nothing to save', re.deck === 'lava-crust' && !re.dirty && re.on, re);
  await page.evaluate(() => LFUI.customize.close(true)); await page.waitForFunction(() => !LFUI.customize.isOpen);
  // a practice battle in your lab
  await page.evaluate(() => LF.prog.practice && LF.prog.practice());
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 }).catch(() => {});
  await page.waitForFunction(() => LF.arenaKit().on, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(800);
  const fight = await page.evaluate(() => { const T = LF.things3d(); return { scr: LF.scr, on: LF.arenaKit().on, dais: T.filter(t => t.m === 'dais').map(t => t.fin && t.fin.id), desk: T.filter(t => t.m === 'djdesk').map(t => t.fin && t.fin.id), sp: T.filter(t => t.m === 'speaker').map(t => t.fin && t.fin.id) }; });
  check('in a practice battle in your lab: platforms, DJ booth and speakers in its finishes', fight.scr === 'arena' && fight.on && fight.dais.length === 2 && fight.dais.every(d => d === 'basalt-dais') && fight.desk[0] === 'gold' && fight.sp.length === 2 && fight.sp.every(x => x === 'chrome'), fight);
  const glowAt = () => page.evaluate(() => { const r = LFArena3D.room.info(), live = LFArena3D.room.dbg.ROOM.live, d = live.children.filter(o => /deck/.test(o.name));
    return { still: r.still, decks: d.filter(o => o.visible).length, k: d[0] && d[0].material.emissiveIntensity }; });
  const g0 = await glowAt(); await page.waitForTimeout(1200); const g1 = await glowAt();
  check('in a battle the room is drawn as its still picture, but the lava keeps breathing (drawn live)', g1.still && g1.still.on && g1.decks >= 1 && Math.abs(g1.k - g0.k) > 1e-3, [g0, g1]);
  check('no errors on the page', errors.length === 0, errors.slice(0, 5));
} catch (e) {
  check('the browser checks ran to the end', false, String(e && e.stack || e).slice(0, 900));
} finally { await browser.close(); }

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
