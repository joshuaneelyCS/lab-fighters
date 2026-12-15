// The lab's cosmetic inventory: every customization item a player can put in their laboratory, what it is, and whether they
// own it. Only what a match shows: the floor and its lines, the railing and edge round it, the DJ booth and speakers at the top,
// the light, and the setting (where the arena is: underground, on a rooftop, in a cave...). An item is a part from the modular
// arena's catalogue (js/arena-kit.js), dressed for players: a name, a description, a category, a rarity, a picture and how it is
// unlocked. Nothing here draws or builds (js/core/mylab.js and js/arena-kit.js do); it runs in Node too, for the tests and later a server.
//
// Ownership lives in the save (pro.cosmetics, js/core/save.js), written with the rest in one go, so a reward that hands out an item
// (a case, the shop, an achievement, a season, a level) is never half-saved. Items in the Classic Lab are everyone's from the start.
// While LF_CONFIG.lab.devUnlockAll is on (for now: nothing is sold or won yet), every item is available to try.
//
//   LFCosmetics.items()           every item: {id, part, ref, name, desc, cat, group, rarity, theme, thumb, asset, unlock, price}
//   LFCosmetics.item(id)          one item; byPart(part, ref): the item for a catalogue part
//   LFCosmetics.inCat(cat)        a category's items, in the order the inventory shows them
//   LFCosmetics.owned(id)         whether the player has it; grant(id, source): give it (saved); seen(id): no longer new
//   LFCosmetics.bind({get, save}) where ownership is kept (index.html binds the save; the tests their own)
//   LFCosmetics.register(item)    a cosmetic from elsewhere in the game ('victory:<id>', js/cine.js); extras(part): those
(function () {
  const G = typeof globalThis !== 'undefined' ? globalThis : window;
  const FORMAT = 'lf-cosmetic', VERSION = 1;
  // what an item's rarity looks like (the inventory's frame and the light round it)
  const RARITY = {
    common: {name: 'Common', col: '#a9c3cf', rank: 0},
    rare: {name: 'Rare', col: '#3cc8ff', rank: 1},
    epic: {name: 'Epic', col: '#b06bff', rank: 2},
    legendary: {name: 'Legendary', col: '#ffb52e', rank: 3}
  };
  // how an item can come to you: starter (everyone's), or later the shop, a specimen case, an achievement, a season, a level, a gift.
  // dev: handed out to try it (LF_CONFIG.lab.devUnlockAll)
  const SOURCES = ['starter', 'dev', 'shop', 'case', 'achievement', 'season', 'level', 'gift'];
  // the inventory's tabs, in order: only what a match shows. parts: what kind of thing each holds (its rows)
  const CATS = [
    {id: 'floors', name: 'Floor', short: 'Floor', parts: ['floor', 'markings']},
    {id: 'walls', name: 'Walls', short: 'Walls', parts: ['railing', 'curb']},
    {id: 'top', name: 'Top', short: 'Top', parts: ['dj', 'speakers']},
    {id: 'lights', name: 'Lights', short: 'Lights', parts: ['lighting', 'accent']},
    {id: 'setting', name: 'Setting', short: 'Setting', parts: ['setting']}
  ];
  const GROUPS = {floor: 'Floor', markings: 'Lines', railing: 'Railing', curb: 'Edge', dj: 'DJ booth', speakers: 'Speakers', lighting: 'Mood', accent: 'Lamps', setting: ''};
  // which catalogue table each part comes from
  const TABLE = {floor: 'floors', markings: 'markings', railing: 'railings', curb: 'curbs', dj: 'booths', speakers: 'booths', lighting: 'lighting', setting: 'settings'};
  // the lamps' colour (the railing's lamps, the curb's lights and the glow round them): a lighting trim (lighting.accent). auto: the mood's own
  const LAMPS = [
    {ref: 'auto', name: 'Mood Colour', col: null},
    {ref: 'amber', name: 'Amber', col: '#ffa630'},
    {ref: 'ice', name: 'Ice', col: '#6fe8ff'},
    {ref: 'toxic', name: 'Toxic', col: '#7dff3a'},
    {ref: 'magenta', name: 'Magenta', col: '#ff4fd8'},
    {ref: 'violet', name: 'Violet', col: '#9a5cff'},
    {ref: 'alarm', name: 'Alarm Red', col: '#ff3b3b'}
  ];
  // what players read when they tap an item, and its rarity
  const DRESS = {
    'floor:lab-tile': ['Classic lab tiles.', 'common'],
    'floor:tread-steel': ['Diamond-plate steel.', 'rare'],
    'floor:hex-epoxy': ['Seamless hex epoxy.', 'epic'],
    'floor:sand-tile': ['Warm sandstone tiles.', 'rare'],
    'floor:frost-tread': ['Ice-blue tread plate.', 'epic'],
    'floor:marble': ['Polished white marble.', 'legendary'],
    'floor:concrete-pad': ['Poured concrete.', 'common'],
    'markings:lab-hazard': ['Hazard stripes, dashed middle.', 'common'],
    'markings:none': ['Just the floor.', 'common'],
    'markings:clean': ['Plain lines.', 'common'],
    'markings:neon-lines': ['Cyan glow stripes.', 'rare'],
    'markings:toxic-lines': ['Acid-green stripes.', 'epic'],
    'railing:glass-rail': ['Safety glass on steel posts.', 'common'],
    'railing:bar-rail': ['Yellow safety bars.', 'rare'],
    'railing:neon-glass': ['Green glass, toxic lamps.', 'epic'],
    'railing:brass-bars': ['Brass bars, warm lamps.', 'epic'],
    'railing:ember-glass': ['Smoked glass, ember lamps.', 'legendary'],
    'railing:none': ['Nothing in the way.', 'common'],
    'curb:steel-curb': ['Brushed steel.', 'common'],
    'curb:black-steel': ['Blackened steel.', 'rare'],
    'curb:hazard-curb': ['Hazard yellow.', 'epic'],
    'curb:brass-curb': ['Polished brass.', 'epic'],
    'curb:stone-curb': ['Carved stone.', 'rare'],
    'dj:black': ['The house booth.', 'common'], 'speakers:black': ['The house speakers.', 'common'],
    'dj:chrome': ['Mirror chrome.', 'rare'], 'speakers:chrome': ['Mirror chrome.', 'rare'],
    'dj:hazard': ['Hazard yellow.', 'rare'], 'speakers:hazard': ['Hazard yellow.', 'rare'],
    'dj:walnut': ['Old walnut wood.', 'epic'], 'speakers:walnut': ['Old walnut wood.', 'epic'],
    'dj:obsidian': ['Black glass, lava trim.', 'epic'], 'speakers:obsidian': ['Black glass, lava trim.', 'epic'],
    'dj:gold': ['Solid gold.', 'legendary'], 'speakers:gold': ['Solid gold.', 'legendary'],
    'lighting:lab-day': ['Bright lab light.', 'common'],
    'lighting:daylight': ['Open sky, full sun.', 'rare'],
    'lighting:night-shift': ['Blue night, glowing lamps.', 'rare'],
    'lighting:chandelier': ['Warm golden light.', 'epic'],
    'lighting:crystal': ['Cold crystal glow.', 'epic'],
    'lighting:toxic-alert': ['Green alert glow.', 'epic'],
    'lighting:ember': ['Red-hot lava light.', 'legendary'],
    'accent:auto': ['The mood\'s own colour.', 'common'],
    'accent:amber': ['Warm amber lamps.', 'common'],
    'accent:ice': ['Cold blue lamps.', 'rare'],
    'accent:toxic': ['Radioactive green lamps.', 'rare'],
    'accent:magenta': ['Hot pink lamps.', 'epic'],
    'accent:violet': ['Deep violet lamps.', 'epic'],
    'accent:alarm': ['Red alarm lamps.', 'legendary'],
    'setting:underground': ['A lab deep underground.', 'common'],
    'setting:night-lab': ['The lab after dark.', 'rare'],
    'setting:toxic-lab': ['The containment wing.', 'epic'],
    'setting:rooftop': ['A sunny rooftop.', 'rare'],
    'setting:cave': ['A cave lit by crystals.', 'epic'],
    'setting:mansion': ['A mansion\'s ballroom.', 'epic'],
    'setting:lava': ['An island in a lava lake.', 'legendary']
  };
  const THEMEOF = {lab: 'Classic Lab', 'night-shift': 'Night Shift', toxic: 'Toxic Lab'};

  // ---------------------------------------------------------------- the registry, made from the catalogue
  let ALL = null, BY = null;
  const K = () => G.LFArenaKit;
  function build() {
    if (ALL) return;
    ALL = []; BY = new Map();
    const kit = K(), C = kit.CATALOG, starter = kit.validate(kit.preset('lab')).config;
    const isStarter = (part, ref) => part === 'accent' ? ref === 'auto' : part === 'railing' ? ref === 'none' || ref === starter.railing.style : part === 'markings' ? ref === 'none' || ref === starter.markings
      : part === 'lighting' ? ref === starter.lighting.preset : part === 'dj' || part === 'speakers' ? ref === starter.top[part]
      : part === 'setting' ? ref === 'underground' : starter[part] === ref;
    const add = (part, ref, o) => {
      const id = part + ':' + ref, d = DRESS[id] || [], st = isStarter(part, ref);
      ALL.push(Object.assign({
        format: FORMAT, v: VERSION, id, part, ref, name: o.name || ref, desc: d[0] || o.desc || '', rarity: d[1] || (RARITY[o.rarity] ? o.rarity : st ? 'common' : 'rare'),
        cat: CATS.find(c => c.parts.includes(part)).id, group: GROUPS[part] || '', theme: o.theme || null, themeName: THEMEOF[o.theme] || null,
        thumb: {kind: part, ref},                           // how the inventory draws its picture
        asset: {kind: part, ref},                           // what it puts in the arena config
        unlock: st ? {starter: true} : {via: ['case', 'shop', 'season']},   // how it is won (none of these hand anything out yet)
        price: null                                         // what it costs in the shop, once it is sold: {coins} or {bucks}
      }, o.extra || {}));
      BY.set(id, ALL[ALL.length - 1]);
    };
    for (const part of ['floor', 'markings', 'railing', 'curb', 'dj', 'speakers', 'lighting', 'setting']) {
      for (const [ref, e] of Object.entries(C[TABLE[part]])) add(part, ref, {name: e.name, theme: e.theme, desc: e.desc, rarity: e.rarity,   // (a painted floor brings its own description and rarity)
        extra: part === 'lighting' ? {col: e.accent || null} : part === 'setting' ? {parts: {deck: e.deck, walls: e.walls, lighting: e.lighting, platform: e.platform}} : {}});
      if (part === 'lighting') for (const L of LAMPS) add('accent', L.ref, {name: L.name, extra: {col: L.col}});
    }
    // the order within a tab: by row, then the starter first, then by rarity, then by name
    const PORD = {floor: 0, markings: 1, railing: 0, curb: 1, dj: 0, speakers: 1, lighting: 0, accent: 1};
    ALL.sort((a, b) => (PORD[a.part] || 0) - (PORD[b.part] || 0) || (b.unlock.starter ? 1 : 0) - (a.unlock.starter ? 1 : 0) || RARITY[a.rarity].rank - RARITY[b.rarity].rank || a.name.localeCompare(b.name));
  }
  const items = () => { build(); return ALL.slice(); };
  const item = id => { if (EXTRA.has(id)) return EXTRA.get(id); build(); return BY.get(id) || null; };
  const byPart = (part, ref) => item(part + ':' + ref);
  const inCat = cat => items().filter(i => i.cat === cat);

  // ---------------------------------------------------------------- cosmetics from elsewhere in the game
  // Things that aren't part of a lab register here so that winning, owning and the save work the same way for them: the
  // victory cinematics (js/cine.js: 'victory:<id>'). They stay out of items() (the Customize Lab's inventory) and out of its tabs.
  const EXTRA = new Map();
  function register(o) {
    if (!o || !/^[a-z]{2,10}:[a-z0-9-]{1,48}$/.test(o.id || '') || o.id.split(':')[0] !== o.part) throw new Error('LFCosmetics.register: an id of part:ref');
    const it = Object.assign({format: FORMAT, v: VERSION, name: o.ref, desc: '', rarity: 'common', cat: null, group: '', theme: null, themeName: null,
      thumb: {kind: o.part, ref: o.ref}, asset: null, unlock: {via: ['case', 'shop', 'season']}, price: null}, o);
    if (!RARITY[it.rarity]) it.rarity = 'common';
    if (!it.unlock || typeof it.unlock !== 'object') it.unlock = {via: ['case', 'shop', 'season']};
    EXTRA.set(it.id, it);
    return it;
  }
  const extras = part => [...EXTRA.values()].filter(i => !part || i.part === part);
  const unregister = id => EXTRA.delete(id);

  // ---------------------------------------------------------------- ownership
  // Kept in the save as pro.cosmetics: {v: 1, own: {id: {s: source, t: when, n: 1 while it's new}}}
  let bound = null, mem = {v: VERSION, own: {}};
  const doc = () => { const d = bound ? bound.get() : mem; if (d && !d.own) d.own = {}; return d || mem; };
  const persist = () => { if (bound && bound.save) bound.save(); };
  const devAll = () => { const L = G.LF_CONFIG && G.LF_CONFIG.lab; return !L || L.devUnlockAll !== false; };
  function owned(id) {
    const it = item(id); if (!it) return false;
    return !!it.unlock.starter || !!doc().own[id] || devAll();
  }
  function source(id) { const it = item(id); if (!it) return null; if (it.unlock.starter) return 'starter'; const o = doc().own[id]; return o ? o.s : devAll() ? 'dev' : null; }
  function grant(id, src = 'gift') {   // an item won some way: yours from now on (and new until you've seen it)
    const it = item(id); if (!it || !SOURCES.includes(src)) return false;
    const d = doc(); if (d.own[id] || it.unlock.starter) return false;
    d.own[id] = {s: src, t: Date.now(), n: 1}; persist(); return true;
  }
  function isNew(id) { const o = doc().own[id]; return !!(o && o.n); }
  function seen(id) { const o = doc().own[id]; if (o && o.n) { delete o.n; persist(); return true; } return false; }
  // a damaged or hand-edited record can't hand out extras: only known shapes survive (js/core/save.js calls this)
  function clean(o) {
    const n = {v: VERSION, own: {}};
    if (!o || typeof o !== 'object' || !o.own || typeof o.own !== 'object') return n;
    for (const [id, e] of Object.entries(o.own)) {
      if (!/^[a-z]{2,10}:[a-z0-9-]{1,48}$/.test(id) || !e || typeof e !== 'object' || !SOURCES.includes(e.s) || e.s === 'starter') continue;
      n.own[id] = {s: e.s, t: Math.max(0, Math.floor(+e.t || 0))}; if (e.n) n.own[id].n = 1;
      if (Object.keys(n.own).length >= 2000) break;
    }
    return n;
  }
  const API = {FORMAT, VERSION, RARITY, SOURCES, CATS, GROUPS, LAMPS, items, item, byPart, inCat, owned, source, grant, isNew, seen, clean, devAll, register, unregister, extras,
    bind(b) { bound = b; }, rebuild() { ALL = null; build(); }, stale() { ALL = null; }};   // stale: the catalogue has changed (read again when next asked)
  G.LFCosmetics = API;
})();
