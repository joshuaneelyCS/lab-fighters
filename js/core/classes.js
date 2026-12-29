// Alpha 2.0: the eight classes of construct, the four each class has, how a basic evolves, and the eight slots you put your constructs in.
// Only data and pure rules. What each one does and its numbers are its own, in js/balance.js (since 2026-12-28, the owner: until then the classes only looked different).
//
//   LFClass.CLASSES            [{id, name, main, dark, rgb, icon}], in the order they are shown
//   LFClass.FORMS              [{id, kind, name}]: kind is the construct of the fight a basic is played as
//   LFClass.BASICS             all 32: [{id: 'thermal_shot', cls, form, kind, base, names: [as drawn first, evolved once, twice, three times], todo}]. kind: what the fight plays it as; base: its form's own kind;
//                              todo: the owner has not designed it yet, so it is a stand-in
//   LFClass.kitOf(cls), now(id)     the four a class starts with; an id from before the eight classes as it is called now
//   LFClass.basic(id), cls(id), color(cls)      one of them (undefined: not one)
//   LFClass.SLOTS              the slots: [{id: the shape as js/core/strokes.js reads it, name, pts: how it is drawn, in a box of 1 by 1}]. Eight, or four with LF_CONFIG.few (FEW), each with
//                              the form it takes; then slotFor(card) is its slot, fits(card, slot) and inPlay(card) say what may be used. With LF_CONFIG.olds there are four more after those (MORE),
//                              form null, for the older cards and the mirrors (extra(card)); they may be empty
//   LFClass.clean(deck, own)   a deck as it may be: one place for each slot, each a construct you own or null, none twice. (With four types: the first four never empty)
(typeof window === 'undefined' ? globalThis : window).LFClass = (() => {
  const CLASSES = [
    {id: 'kinetic', name: 'Kinetic', main: '#8f5bff', dark: '#4a22a8', rgb: '143,91,255', icon: 'M12.00 1.60L14.14 6.83L19.35 4.65L17.17 9.86L22.40 12.00L17.17 14.14L19.35 19.35L14.14 17.17L12.00 22.40L9.86 17.17L4.65 19.35L6.83 14.14L1.60 12.00L6.83 9.86L4.65 4.65L9.86 6.83z'},
    {id: 'fluid', name: 'Fluid', main: '#1f8ef0', dark: '#0b4f9a', rgb: '31,142,240', icon: 'M12 2.5c3.2 4.3 6 7.3 6 11a6 6 0 0 1-12 0c0-3.700 2.800-6.700 6-11z'},
    {id: 'thermal', name: 'Thermal', main: '#ff5a1c', dark: '#8f1f06', rgb: '255,90,28', icon: 'M12 2.6c.7 3.2 5.6 5.3 5.6 10.6a5.6 5.6 0 0 1-11.2 0c0-2.3 1.1-3.8 2.3-5 .2 1.5.8 2.3 1.6 2.7C10 7.8 10.6 4.9 12 2.6z'},
    {id: 'cryogenic', name: 'Cryogenic', main: '#38cdf2', dark: '#0f6f94', rgb: '88,214,246', icon: 'M13.00 2.50L13.00 21.50L11.00 21.50L11.00 2.50zM20.73 8.12L4.27 17.62L3.27 15.88L19.73 6.38zM19.73 17.62L3.27 8.12L4.27 6.38L20.73 15.88zM11.63 6.59L8.32 4.01L9.37 2.67L12.68 5.25zM11.32 5.25L14.63 2.67L15.68 4.01L12.37 6.59zM16.50 8.98L17.08 4.82L18.77 5.06L18.18 9.22zM17.50 8.04L21.40 9.61L20.76 11.19L16.87 9.61zM16.87 14.39L20.76 12.81L21.40 14.39L17.50 15.96zM18.18 14.78L18.77 18.94L17.08 19.18L16.50 15.02zM12.37 17.41L15.68 19.99L14.63 21.33L11.32 18.75zM12.68 18.75L9.37 21.33L8.32 19.99L11.63 17.41zM7.50 15.02L6.92 19.18L5.23 18.94L5.82 14.78zM6.50 15.96L2.60 14.39L3.24 12.81L7.13 14.39zM7.13 9.61L3.24 11.19L2.60 9.61L6.50 8.04zM5.82 9.22L5.23 5.06L6.92 4.82L7.50 8.98z'},
    {id: 'biotic', name: 'Biotic', main: '#23ad58', dark: '#0f5c2c', rgb: '46,190,100', icon: 'M20 3.5C9.5 3.2 4 8.4 4.6 15.6L3 20.5l1.9.6 1.5-3.8C14.8 19 20.6 13.6 20 3.5z'},
    {id: 'reactive', name: 'Reactive', main: '#a3dc12', dark: '#4d6b05', rgb: '170,226,28', icon: 'M9.3 2.8h5.4v1.9h-.9v4.2l5 8.7a2.4 2.4 0 0 1-2.1 3.6H7.3a2.4 2.4 0 0 1-2.1-3.6l5-8.700V4.700h-.9z'},
    {id: 'charge', name: 'Charge', main: '#ffc91f', dark: '#8a6200', rgb: '255,201,31', icon: 'M13.8 2.5L5 13.4h5.800L9.400 21.500 19 9.900h-6z'},
    {id: 'mineral', name: 'Mineral', main: '#c9925a', dark: '#6b4318', rgb: '214,160,104', icon: 'M7.2 3.200h9.600L21.500 9 12 21.200 2.500 9z'}
  ];
  const FEW = typeof LF_CONFIG === 'undefined' || !!LF_CONFIG.few;   // (without the game's settings: as they are unless told otherwise)
  const OLDS = FEW && typeof LF_CONFIG !== 'undefined' && LF_CONFIG.olds || [], MORE = OLDS.length > 0;   // the older cards in play beside the four types
  const MIRROR = {id: 'mirror', kind: 'mirror', name: 'Reflector'};
  const FORMS = [
    {id: 'wall', kind: 'wall', name: 'Wall'},
    {id: 'shot', kind: 'spear', name: 'Projectile'},
    ...(FEW ? [{id: 'trap', kind: 'trap', name: 'Trap'}] : [MIRROR]),   // (traps only in the four-type game)
    {id: 'beast', kind: 'beast', name: 'Specimen'},
    ...(MORE ? [MIRROR] : [])         // (last, and no part of a class's own four: one of the older cards, a mirror for each class)
  ];
  // The owner's list (2026-12-28). kind: what the fight plays it as, when that isn't its form's own: one of the older constructs, with its rules (the Sentient Slime, the Bouncy Bomb, the Tree Wall, the Water Bear, the Acid Crawler).
  // todo: the owner hasn't designed this one yet. It is a stand-in of mine, so the class can be played, and everywhere it is shown it says so (MISSING): take the mark off once the owner has decided
  const KITS = {
    kinetic: {wall: {names: ['Crash Wall', 'Impact Wall', 'Shock Wall', 'Ground Zero']}, shot: {kind: 'slime', names: ['Sentient Slime', 'Snowball Slime', 'Avalanche Slime', 'Juggernaut Slime']},
      trap: {todo: true, names: ['Spring Plate', 'Launch Plate', 'Piston Plate', 'Mass Driver']}, beast: {names: ['Slinky', 'Steel Slinky', 'Turbo Slinky', 'Infinity Slinky']}},
    fluid: {wall: {names: ['Tide Wall', 'Surf Wall', 'Torrent Wall', 'Maelstrom Wall']}, shot: {names: ['Wave', 'Breaker', 'Tidal Wave', 'Tsunami']},
      trap: {todo: true, names: ['Whirlpool', 'Riptide', 'Undertow', 'Abyss']}, beast: {kind: 'bear', names: ['Water Bear', 'River Bear', 'Ocean Bear', 'Storm Bear']}},
    thermal: {wall: {names: ['Smelter Wall', 'Furnace Wall', 'Foundry Wall', 'Volcano Wall']}, shot: {kind: 'ball', names: ['Bouncy Bomb', 'Hot Bomb', 'Magma Bomb', 'Meteor Bomb']},
      trap: {todo: true, names: ['Magma Vent', 'Geyser', 'Eruptor', 'Caldera']}, beast: {names: ['Molten Kangaroo', 'Lava Kangaroo', 'Volcanic Kangaroo', 'Solar Kangaroo']}},
    cryogenic: {wall: {names: ['Frost Wall', 'Glacier Wall', 'Blizzard Wall', 'Absolute Zero']}, shot: {names: ['Ice Flurry', 'Hail', 'Ice Storm', 'Blizzard']},
      trap: {todo: true, names: ['Freeze Plate', 'Ice Trap', 'Deep Freeze', 'Cryo Chamber']}, beast: {todo: true, names: ['Penguin', 'Frost Penguin', 'Glacier Penguin', 'Emperor Zero']}},
    biotic: {wall: {kind: 'tree', names: ['Tree Wall', 'Grove Wall', 'Ancient Wall', 'World Tree']}, shot: {names: ['Thorn Ball', 'Bramble Ball', 'Briar Ball', 'Wild Thorn']},
      trap: {names: ['Venus Flytrap', 'Jungle Flytrap', 'Maneater', 'Titan Flytrap']}, beast: {todo: true, names: ['Axolotl', 'Crested Axolotl', 'Elder Axolotl', 'Axolotl King']}},
    reactive: {wall: {names: ['Acid Wall', 'Caustic Wall', 'Toxic Wall', 'Superacid Wall']}, shot: {names: ['Inhibitor', 'Suppressor', 'Neutralizer', 'Null Core']},
      trap: {names: ['Mutagen Pot', 'Converter', 'Mind Melter', 'Turncoat']}, beast: {kind: 'crawler', names: ['Acid Crawler', 'Caustic Crawler', 'Toxic Crawler', 'Hazard Crawler']}},
    charge: {wall: {names: ['Copper Wall', 'Coil Wall', 'Tesla Wall', 'Thunder Wall']}, shot: {names: ['Arc Bolt', 'Chain Bolt', 'Ball Lightning', 'Storm Bolt']},
      trap: {names: ['Capacitor', 'Supercapacitor', 'Tesla Trap', 'Reactor']}, beast: {names: ['Lab Bot', 'Volt Bot', 'Tesla Bot', 'Thunder Bot']}},
    mineral: {wall: {names: ['Silica Wall', 'Quartz Wall', 'Obsidian Wall', 'Diamond Wall']}, shot: {names: ['Salt Shuriken', 'Quartz Shuriken', 'Ruby Shuriken', 'Diamond Shuriken']},
      trap: {todo: true, names: ['Geode', 'Crystal Geode', 'Petrifier', 'Gorgon Geode']}, beast: {todo: true, names: ['Geode Beetle', 'Quartz Beetle', 'Obsidian Beetle', 'Diamond Beetle']}}
  };
  const MIRRORS = {kinetic: 'Chrome', fluid: 'Ripple', thermal: 'Heat', cryogenic: 'Ice', biotic: 'Shell', reactive: 'Etched', charge: 'Copper', mineral: 'Quartz'};
  for (const c in KITS) KITS[c].mirror = {names: ['Mirror', 'Prism', 'Reflector', 'Corona'].map(n => MIRRORS[c] + ' ' + n)};
  const BASICS = CLASSES.flatMap(c => FORMS.map(f => { const k = KITS[c.id][f.id]; return {id: c.id + '_' + f.id, cls: c.id, form: f.id, kind: k.kind || f.kind, base: f.kind, names: k.names, todo: !!k.todo}; }));
  const kitOf = c => FORMS.slice(0, 4).map(f => c + '_' + f.id);   // the four constructs a class starts with: wall, projectile, trap, specimen
  // the seven classes of before 2026-12-28, for a save from then: its levels, XP and points go to the class that took each one's place
  const WERE = {structural: 'mineral', gas: 'kinetic', conductive: 'charge', corrosive: 'reactive', life: 'biotic'};
  const now = id => { const [c, f] = String(id).split('_'); return WERE[c] ? WERE[c] + (f ? '_' + f : '') : id; };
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
  const SLOTS = FEW ? [...EIGHT.filter(s => ONLY[s.id]).map(s => ({...s, form: ONLY[s.id]})), ...(MORE ? EIGHT.filter(s => !ONLY[s.id]).map(s => ({...s, form: null})) : [])] : EIGHT;
  const OWN4 = 4, extrasOf = c => MORE ? ['hand', 'battery', 'laser', c + '_mirror'] : [];   // what the extra slots hold until you change them: the older cards that are yours from the start
  const START = FEW ? kitOf('kinetic').concat(extrasOf('kinetic')) : ['thermal_wall', 'thermal_shot', 'charge_mirror', 'fluid_beast', 'mineral_shot', 'biotic_beast', 'reactive_shot', 'kinetic_wall'];   // what a new player's slots hold (with four types, until they have chosen their class)
  const slotFor = k => FEW ? SLOTS.findIndex(s => BY.has(k) && BY.get(k).form === s.form) : -1;   // the one slot a card can go in (-1: any of them, or with four types, an extra one or none)
  const extra = k => MORE && (OLDS.includes(k) || BY.has(k) && BY.get(k).form === 'mirror');       // one for the extra slots
  const fits = (k, i) => !FEW || (i < OWN4 ? slotFor(k) === i : extra(k)), inPlay = k => !FEW || slotFor(k) >= 0 || extra(k);
  function clean(deck, own) {
    if (FEW) {
      const D = Array.isArray(deck) ? deck : [], mine = k => typeof k === 'string' && (!own || own(k)), L = D.filter(k => BY.has(k) && mine(k)), X = new Set();
      const four = SLOTS.slice(0, OWN4).map((_, i) => L.find(k => D[i] === k && fits(k, i)) || L.find(k => fits(k, i)) || START[i]), more = D.length > OWN4 ? D : four.concat(extrasOf(BY.get(four[0]).cls));   // (a deck from before the extra slots gets the ones to start with)
      return four.concat(SLOTS.slice(OWN4).map((_, i) => { const k = more[OWN4 + i]; return extra(k) && mine(k) && !X.has(k) && X.add(k) ? k : null; }));
    }
    const seen = new Set(), ok = k => typeof k === 'string' && (!own || own(k)) && !seen.has(k) && (seen.add(k), true);
    return SLOTS.map((_, i) => Array.isArray(deck) && ok(deck[i]) ? deck[i] : null);
  }
  const glyph = (i, cls = '') => `<svg class="gly ${cls}" viewBox="0 0 1 1" aria-hidden="true">${SLOTS[i].pts.map(p => `<polyline points="${p.map(q => q.map(v => +v.toFixed(3)).join(',')).join(' ')}"/>`).join('')}</svg>`;
  const icon = c => `<svg class="cli" viewBox="0 0 24 24" style="--cc:${CB.get(c).main}" aria-hidden="true"><path d="${CB.get(c).icon}"/></svg>`;
  return {CLASSES, FORMS, BASICS, kitOf, now, todo: id => !!(BY.get(id) || {}).todo, STAGES, SLOTS, START, basic: id => BY.get(id), cls: id => CB.get(id), color: id => (CB.get(id) || {}).main, FEW, MORE, slotFor, extra, fits, inPlay, clean, glyph, icon};
})();
