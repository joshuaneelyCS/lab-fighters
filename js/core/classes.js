// Alpha 2.0: the seven classes of construct, the four basics each class has, how a basic evolves, and the eight slots you put your constructs in.
// Only data and pure rules: what a basic does and its numbers are its form's, in js/balance.js (Projectile, Wall, Reflector, Specimen). The classes differ only in how they look, for now.
//
//   LFClass.CLASSES            [{id, name, main, dark, rgb, icon}], in the order they are shown
//   LFClass.FORMS              [{id, kind, name}]: kind is the construct of the fight a basic is played as
//   LFClass.BASICS             all 28: [{id: 'thermal_shot', cls, form, kind, names: [as drawn first, evolved once, twice, three times]}]
//   LFClass.basic(id), cls(id), color(cls)      one of them (undefined: not one)
//   LFClass.SLOTS              the slots: [{id: the shape as js/core/strokes.js reads it, name, pts: how it is drawn, in a box of 1 by 1}]. Eight, or four with LF_CONFIG.few (FEW), each with
//                              the form it takes; then slotFor(card) is its slot, fits(card, slot) and inPlay(card) say what may be used
//   LFClass.clean(deck, own)   a deck as it may be: eight places, each a construct you own or null, none twice
(typeof window === 'undefined' ? globalThis : window).LFClass = (() => {
  const CLASSES = [
    {id: 'thermal', name: 'Thermal', main: '#ff5a1c', dark: '#8f1f06', rgb: '255,90,28', icon: 'M12 2.6c.7 3.2 5.6 5.3 5.6 10.6a5.6 5.6 0 0 1-11.2 0c0-2.3 1.1-3.8 2.3-5 .2 1.5.8 2.3 1.6 2.7C10 7.8 10.600 4.900 12 2.600z'},
    {id: 'fluid', name: 'Fluid', main: '#1f8ef0', dark: '#0b4f9a', rgb: '31,142,240', icon: 'M12 2.500c3.200 4.300 6 7.300 6 11a6 6 0 0 1-12 0c0-3.700 2.800-6.700 6-11z'},
    {id: 'structural', name: 'Structural', main: '#c08a45', dark: '#6b4318', rgb: '192,138,69', icon: 'M12 2.500l8 4.600v9.800l-8 4.600-8-4.600V7.100z'},
    {id: 'gas', name: 'Gas', main: '#a98bff', dark: '#4a2fa8', rgb: '169,139,255', icon: 'M7.500 18.500a4.300 4.300 0 0 1-.6-8.500A5.600 5.600 0 0 1 17.600 9.200a4.700 4.700 0 0 1-.6 9.300z'},
    {id: 'conductive', name: 'Conductive', main: '#ffc91f', dark: '#8a6200', rgb: '255,201,31', icon: 'M13.800 2.500L5 13.400h5.800L9.400 21.500 19 9.900h-6z'},
    {id: 'corrosive', name: 'Corrosive', main: '#7fd61a', dark: '#356b0a', rgb: '127,214,26', icon: 'M9.300 2.800h5.400v1.900h-.9v4.200l5 8.700a2.400 2.400 0 0 1-2.100 3.600H7.300a2.400 2.400 0 0 1-2.100-3.600l5-8.700V4.700h-.9z'},
    {id: 'life', name: 'Life', main: '#ff5fa2', dark: '#a01f5c', rgb: '255,95,162', icon: 'M20 3.500C9.500 3.200 4 8.400 4.600 15.600L3 20.500l1.900.6 1.500-3.800C14.800 19 20.600 13.600 20 3.500z'}
  ];
  const FEW = typeof LF_CONFIG === 'undefined' || !!LF_CONFIG.few;   // (without the game's settings: as they are unless told otherwise)
  const FORMS = [
    {id: 'shot', kind: 'spear', name: 'Projectile'},
    {id: 'wall', kind: 'wall', name: 'Wall'},
    {id: 'mirror', kind: 'mirror', name: 'Reflector'},
    {id: 'beast', kind: 'beast', name: 'Specimen'},
    ...(FEW ? [{id: 'trap', kind: 'trap', name: 'Trap'}] : [])   // (only in the four-type game)
  ];
  const NAMES = {
    thermal: {shot: ['Ember', 'Fireball', 'Magma Comet', 'Solar Flare'], wall: ['Kiln Wall', 'Furnace Wall', 'Lava Wall', 'Volcano Wall'], mirror: ['Heat Mirror', 'Forge Mirror', 'Sun Mirror', 'Corona Mirror'], beast: ['Ember Worm', 'Vent Worm', 'Magma Worm', 'Inferno Wyrm'], trap: ['Cinder Trap', 'Ember Maw', 'Magma Maw', 'Volcano Maw']},
    fluid: {shot: ['Droplet', 'Water Jet', 'Torrent', 'Tsunami Core'], wall: ['Ice Wall', 'Glacier Wall', 'Tidal Wall', 'Maelstrom Wall'], mirror: ['Ripple Mirror', 'Ice Mirror', 'Mercury Mirror', 'Ocean Mirror'], beast: ['Water Flea', 'Copepod', 'Armored Krill', 'Tide Titan'], trap: ['Tide Pool', 'Anemone', 'Riptide', 'Kraken Pit']},
    structural: {shot: ['Pebble', 'Boulder', 'Iron Slug', 'Meteorite'], wall: ['Stone Wall', 'Concrete Wall', 'Steel Wall', 'Titanium Wall'], mirror: ['Chrome Mirror', 'Steel Mirror', 'Titanium Mirror', 'Diamond Mirror'], beast: ['Pill Bug', 'Ironclad Beetle', 'Steel Beetle', 'Titan Beetle'], trap: ['Snap Trap', 'Iron Jaws', 'Steel Jaws', 'Titan Jaws']},
    gas: {shot: ['Vapor Puff', 'Neon Orb', 'Plasma Orb', 'Nebula'], wall: ['Fog Wall', 'Smoke Wall', 'Storm Wall', 'Cyclone Wall'], mirror: ['Mist Mirror', 'Mirage', 'Neon Mirror', 'Aurora Mirror'], beast: ['Mist Moth', 'Smoke Moth', 'Storm Moth', 'Nebula Moth'], trap: ['Mist Snare', 'Smoke Snare', 'Storm Cage', 'Nebula Cage']},
    conductive: {shot: ['Spark', 'Volt Orb', 'Ball Lightning', 'Tesla Core'], wall: ['Copper Wall', 'Coil Wall', 'Tesla Wall', 'Thunder Wall'], mirror: ['Copper Mirror', 'Silver Mirror', 'Gold Mirror', 'Superconductor'], beast: ['Spark Ray', 'Volt Ray', 'Tesla Ray', 'Thunder Manta'], trap: ['Shock Plate', 'Coil Trap', 'Tesla Trap', 'Thunder Cage']},
    corrosive: {shot: ['Acid Drop', 'Caustic Orb', 'Aqua Regia', 'Superacid'], wall: ['Rust Wall', 'Slag Wall', 'Acid Wall', 'Toxic Wall'], mirror: ['Etched Mirror', 'Caustic Mirror', 'Toxic Mirror', 'Acid Prism'], beast: ['Acid Snail', 'Caustic Snail', 'Toxic Snail', 'Venom Titan'], trap: ['Acid Pit', 'Caustic Pit', 'Toxic Pitcher', 'Venom Maw']},
    life: {shot: ['Seed', 'Spore Pod', 'Pollen Bomb', 'World Seed'], wall: ['Coral Wall', 'Reef Wall', 'Bone Wall', 'Living Wall'], mirror: ['Shell Mirror', 'Pearl Mirror', 'Rose Mirror', 'Living Mirror'], beast: ['Axolotl', 'Crested Axolotl', 'Elder Axolotl', 'Axolotl King'], trap: ['Sprout Trap', 'Flytrap', 'Crimson Flytrap', 'Man-Eater']}
  };
  const BASICS = CLASSES.flatMap(c => FORMS.map(f => ({id: c.id + '_' + f.id, cls: c.id, form: f.id, kind: f.kind, names: NAMES[c.id][f.id]})));
  const BY = new Map(BASICS.map(b => [b.id, b])), CB = new Map(CLASSES.map(c => [c.id, c]));
  const STAGES = 4;                  // as it comes, and three evolutions
  // The eight slots, in the order they stand in the Lab. Each is one shape you draw; what it makes is whatever construct is in it
  const arc = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({length: n + 1}, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const EIGHT = [
    {id: 'dash', name: 'Line', pts: [[[0.08, 0.5], [0.92, 0.5]]]},
    {id: 'tick', name: 'Tick', pts: [[[0.1, 0.55], [0.38, 0.86], [0.92, 0.14]]]},
    {id: 'ell', name: 'L', pts: [[[0.24, 0.08], [0.24, 0.92], [0.82, 0.92]]]},
    {id: 'cup', name: 'U', pts: [[[0.16, 0.08], ...arc(0.5, 0.58, 0.34, 0.34, 180, 0), [0.84, 0.08]]]},
    {id: 'two', name: '2', pts: [[...arc(0.5, 0.33, 0.29, 0.25, 195, 390), [0.22, 0.92], [0.82, 0.92]]]},
    {id: 'aitch', name: 'H', pts: [[[0.2, 0.08], [0.2, 0.92]], [[0.2, 0.5], [0.8, 0.5]], [[0.8, 0.08], [0.8, 0.92]]]},
    {id: 'cross', name: 'X', pts: [[[0.14, 0.12], [0.86, 0.88]], [[0.86, 0.12], [0.14, 0.88]]]},
    {id: 'bolt', name: 'Bolt', pts: [[[0.66, 0.06], [0.24, 0.52], [0.74, 0.46], [0.36, 0.94]]]}
  ];
  // Only four of them for now (LF_CONFIG.few), each for one form: a slot then holds a card of its own form and no other, and is never empty. In this order each beats the next, and the last the first
  const ONLY = {dash: 'wall', tick: 'shot', cup: 'trap', cross: 'beast'};
  const SLOTS = FEW ? EIGHT.filter(s => ONLY[s.id]).map(s => ({...s, form: ONLY[s.id]})) : EIGHT;
  const START = FEW ? ['thermal_wall', 'thermal_shot', 'structural_trap', 'fluid_beast'] : ['thermal_wall', 'thermal_shot', 'conductive_mirror', 'fluid_beast', 'structural_shot', 'life_beast', 'corrosive_shot', 'gas_wall'];   // what a new player's slots hold
  const slotFor = k => FEW ? SLOTS.findIndex(s => BY.has(k) && BY.get(k).form === s.form) : -1;   // the one slot a card can go in (-1: any of them, or with four, none)
  const fits = (k, i) => !FEW || slotFor(k) === i, inPlay = k => !FEW || slotFor(k) >= 0;
  function clean(deck, own) {
    if (FEW) { const L = (Array.isArray(deck) ? deck : []).filter(k => BY.has(k) && (!own || own(k))); return SLOTS.map((_, i) => L.find(k => deck[i] === k && fits(k, i)) || L.find(k => fits(k, i)) || START[i]); }
    const seen = new Set(), ok = k => typeof k === 'string' && (!own || own(k)) && !seen.has(k) && (seen.add(k), true);
    return SLOTS.map((_, i) => Array.isArray(deck) && ok(deck[i]) ? deck[i] : null);
  }
  const glyph = (i, cls = '') => `<svg class="gly ${cls}" viewBox="0 0 1 1" aria-hidden="true">${SLOTS[i].pts.map(p => `<polyline points="${p.map(q => q.map(v => +v.toFixed(3)).join(',')).join(' ')}"/>`).join('')}</svg>`;
  const icon = c => `<svg class="cli" viewBox="0 0 24 24" style="--cc:${CB.get(c).main}" aria-hidden="true"><path d="${CB.get(c).icon}"/></svg>`;
  return {CLASSES, FORMS, BASICS, STAGES, SLOTS, START, basic: id => BY.get(id), cls: id => CB.get(id), color: id => (CB.get(id) || {}).main, FEW, slotFor, fits, inPlay, clean, glyph, icon};
})();
