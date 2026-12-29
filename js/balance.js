// Bad Chemistry's balance: every number that decides how strong, fast, long or costly a construct is, in this one file.
// The fight (index.html), the card texts, the live duels and the Balance Lab (balance-lab/) all read it, so no number is kept twice.
//
//   LFBalance.CONSTRUCTS   the constructs, in the order they are shown. Each: {id, name, rarity, type, ..., stats: [Stat]}
//   LFBalance.RARITIES     the rarities: the level a card starts at, how many levels an upgrade gives, how rare it is
//   LFBalance.BASICS       Alpha 2.0's 32 basics (js/core/classes.js). Each has numbers and rules of its own (KIT), but for the five that are an older construct (numOf(id): 'slime', 'ball', 'tree', 'bear', 'crawler')
//                          and the reflectors, which share one list ('mirror')
//   LFBalance.LIST         what the Balance Lab shows: the 32 by class, then the rest
//   LFBalance.stage(match, lv)   how often a basic of that level has evolved: 0 to 3
//   LFBalance.MATCH        the match's own settings: [Stat]
//   LFBalance.defaults()   a whole Config with the values below
//   LFBalance.clean(x)     any object -> {cfg, problems}: a whole Config with only known keys, the right types and values inside their limits
//   LFBalance.build(cfg, CARDS, C)   writes a Config into the fight's tables, in place
//   LFBalance.at(cfg, id, level)     what a construct's level-scaled stats come to at a level
//   LFBalance.diff(a, b), pack(cfg), unpack(p), hash(cfg)   comparing, sending and naming Configs
//   LFBalance.ours(p), heard({pack, name})   is a pack for this game, or from before the eight classes; what the server sent as a Config, whichever it is
//
// A new construct is one more entry in CONSTRUCTS: the Balance Lab shows it by itself.
//
/** @typedef {'num'|'int'|'bool'} StatType */
/** @typedef {'basics'|'life'|'move'|'ability'|'react'|'level'|'feel'} StatGroup */
/**
 * One setting. A Config holds a number (num, int) or true/false (bool) for it, under its key.
 * @typedef {Object} Stat
 * @property {string} k        its key in the Config and, unless `to` says otherwise, its field in CARDS
 * @property {string} label    its name in the Balance Lab
 * @property {StatType} type
 * @property {number|boolean} def
 * @property {number} [min]    the least and the most it may be (a Config from anywhere is held to them)
 * @property {number} [max]
 * @property {number} [show]   the Balance Lab shows and takes it this many times as big (a tiny number is hard to read and to type); what is kept, sent and fought with is the number itself
 * @property {number} [step]   what one notch of its slider is (typed values may be finer)
 * @property {string} [unit]
 * @property {StatGroup} group
 * @property {string} [note]
 * @property {string} [to]     the CARDS field it fills
 * @property {string} [c]      a field of the fight's C it fills as well
 * @property {boolean} [pct]   shown in percent, used as a share (33 -> 0.33)
 * @property {string} [up]     this is how much of that key's value a level adds, in percent (n: which level, 2 to 4)
 * @property {number} [n]
 */
/** @typedef {{id: string, name: string, short: string, also: string, formula: string, need: Object<string, number>, stat: string, rarity: 'Standard'|'Variant'|'Prime'|'Hyper'|'Secret', type: 'Projectile'|'Structure'|'Object'|'Specimen', stats: Stat[]}} Construct */
/** @typedef {{schema: number, name: string, match: Object<string, number|boolean>, cards: Object<string, Object<string, number|boolean>>}} Config */
(typeof window === 'undefined' ? globalThis : window).LFBalance = (() => {
  'use strict';
  const SCHEMA = 1, MAXLV = 999;
  const GROUPS = {basics: 'Basics', life: 'Lifetimes', move: 'Movement', ability: 'Ability', react: 'Reactions', bots: 'Bots', pay: 'Rewards', level: 'Level scaling', feel: 'Fine tuning'};

  // ---- the rarities ----
  // Alpha 2.0: every construct starts at level 1 and goes up one level at a time, whatever its rarity (js/core/mastery.js), so start and step are 1 for all.
  // The owner's (2026-12-18), from the commonest to the rarest. start: the level its cards come at; step: the levels one upgrade gives. So a Prime goes
  // 7, 12, 17... and a level is worth the same on any card: a level 12 Laser Cannon grew as much as a level 12 wall, so the same level is the almanac's balance.
  // worth: how many Standard cards one of its cards stands for: how much rarer it is in a specimen case (LF_CONFIG.cases), what it costs in the daily
  //   deals, how many recipes of atoms stand in for one.
  // need: its cards for the first upgrade, the second, the third...: past the end each takes as many more as the last one did (30, 40...). The same for every
  //   rarity, counted from the level it starts at (the owner, 2026-12-22): a Hyper's first upgrade, 10 to 20, takes 2 cards, as a Standard's 1 to 2 does. A rarer
  //   card is held back by how seldom it comes and by the credits, which pay for every level.
  // col, rgb: its colour on cards, words and light. secret: never said in words, only as ???.
  // The first Hyper is the Gravity 8 Ball (the owner, 2026-12-18; it was a Prime until then). Secret is Construct X's: its start and step are the Hyper's until the owner decides.
  const NEED = [2, 4, 10, 20];
  const RARITIES = {
    Standard: {name: 'Standard', rank: 0, start: 1, step: 1, worth: 1, need: NEED, col: '#f3f6ff', rgb: '226,236,255'},
    Variant: {name: 'Variant', rank: 1, start: 1, step: 1, worth: 6, need: NEED, col: '#1fa8ff', rgb: '48,172,255'},
    Prime: {name: 'Prime', rank: 2, start: 1, step: 1, worth: 25, need: NEED, col: '#ffd21f', rgb: '255,212,48'},
    Hyper: {name: 'Hyper', rank: 3, start: 1, step: 1, worth: 100, need: NEED, col: '#ff4fb5', rgb: '255,84,186'},
    Secret: {name: '???', rank: 4, start: 1, step: 1, worth: 100, need: NEED, col: '#b06bff', rgb: '176,107,255', secret: true}
  };
  const rarityOf = id => { const c = BY.get(id); return RARITIES[c && c.rarity] || RARITIES.Standard; };

  // ---- how a stat is written down ----
  const st = (group, k, label, def, min, max, step, unit = '', note = '', more = {}) => ({k, label, type: 'num', def, min, max, step, unit, group, note, ...more});
  const onoff = (group, k, label, def, note = '', more = {}) => ({k, label, type: 'bool', def, group, note, ...more});
  // A stat that grows with the card's level: its level 1 value, and how much levels 2, 3 and 4 add to it in percent. Each level after that adds what level 4 did.
  const grows = (group, k, label, def, min, max, step, unit, note, ups, more = {}) => [
    st(group, k, label, def, min, max, step, unit, note, {grows: true, ...more}),
    ...ups.map((u, i) => st('level', k + 'Up' + (i + 2), `${label}, level ${i + 2}`, u, 0, 400, 0.5, '%', i === 2 ? 'each level after this adds the same step again' : '', {up: k, n: i + 2}))];
  const STEADY = [10, 20, 32];                         // the usual growth: a star's damage and everything's health (50, 55, 60, 66, then 6 a level)
  const health = (def, note = '') => grows('basics', 'hp', 'Health', def, 1, 5000, 1, '', note, STEADY);
  const cool = def => st('basics', 'cd', 'Cooldown', def, 0.5, 120, 0.5, 's', 'before the Match page\u2019s multipliers: all cooldowns, then the start\u2019s or the late one');
  // Common sense fire rules (the owner, 2026-12-20): what would burn, burns until it is gone or water puts it out; on the rest a fire goes out by itself (puffs.fire)
  const burns = (def, note = '') => onoff('react', 'burns', 'Burns until it is gone', def, note || 'a puff\u2019s fire; water puts it out. Off: the fire goes out by itself');
  // The two lifetimes. p: seconds it may wait where it was drawn before it's sent (null: never waits). life: seconds once it is out. A negative number: off, with that many seconds ready for when it's switched on.
  const lives = (p, life, note = '') => [
    ...(p == null ? [] : [
      onoff('life', 'pOn', 'Placement lifetime on', p > 0, 'it goes if it isn\u2019t sent in time'),
      st('life', 'pLife', 'Placement lifetime', Math.abs(p), 0.5, 120, 0.5, 's', 'from being drawn until it is sent')]),
    onoff('life', 'lifeOn', 'Lifetime on', life > 0, note),
    st('life', 'life', 'Lifetime', Math.abs(life), 0.5, 180, 0.5, 's', p == null ? 'from being set down' : 'from being sent')];

  // ---- the constructs ----
  // The numbers are the owner's almanac (2026-12-18), its cooldowns doubled (then a quarter off them all: match.cdAll); what it leaves blank is as it was.
  const LCF = ((typeof window === 'undefined' ? globalThis : window).LFClass || {}).FEW;
  /** @type {Construct[]} */
  const CONSTRUCTS = [
    // the four forms. Alpha 2.0's basics (js/core/classes.js) are played as these: one of each for every class, all with these numbers for now
    {id: 'spear', name: 'Projectile', short: 'Projectile', also: 'Projectile', formula: '', need: {Na: 1, Cl: 1}, stat: 'Damage', rarity: 'Standard', type: 'Projectile', stats: [
      ...health(50, 'what a wall or crawler can take off it before it shatters'),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      cool(12), ...lives(10, -20),
      onoff('react', 'full', 'Full damage however hurt it is', true, 'one that broke through something still hits as hard. Off: it hits with the health it has left'),
      burns(false),
      st('move', 'speed', 'Speed', 0.21, 0.02, 1.5, 0.005, 'arena/s', 'arena heights a second', {c: 'shotSpeed'}),
      st('feel', 'r', 'Hit radius', 7, 2, 40, 0.5, 'units', 'the arena is 400 wide', {c: 'shotR'})]},

    {id: 'wall', name: 'Wall', short: 'Wall', also: 'Wall', formula: '', need: {Si: 1, O: 2}, stat: 'Health', rarity: 'Standard', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health', 100, 1, 5000, 1, '', '', [15, 30, 50], {also: 'lv'}),
      cool(14), ...lives(null, 14),
      burns(false),
      st('ability', 'w', 'Width', 0.2, 0.05, 0.6, 0.01, 'arena', 'share of the arena\u2019s width', {c: 'wallW'}),
      st('react', 'laserK', 'Laser damage taken', 0.5, 0, 5, 0.05, '×', 'on top of what a laser does to structures')]},

    {id: 'crawler', name: 'Acid Crawler', short: 'Crawler', also: 'Crawler', formula: 'HF', need: {H: 1, F: 1}, stat: 'Blast', rarity: 'Standard', type: 'Specimen', stats: [
      ...health(50),
      ...grows('basics', 'boom', 'Damage when full', 60, 0, 5000, 1, '', 'at the far end, or bursting', [10, 20, 33.3333], {to: 'lv'}),
      st('basics', 'bite', 'Damage when empty, at least', 10, 0, 5000, 1, '', 'at the far end'),
      st('basics', 'emptyK', 'Damage when empty', 0.75, 0, 1, 0.05, '×', 'of what a full one does (with four types there is no battery to fill it)'),
      st('ability', 'biteK', 'What it does to a specimen it meets', 0.6, 0, 5, 0.05, '× its damage', 'every bite'),
      st('ability', 'trapK', 'What each bite does to a trap holding it', 0.2, 0, 5, 0.05, '× its damage', 'how hard it fights to get out'),
      cool(16), ...lives(5, -20),
      st('move', 'speed', 'Speed', 0.085, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Climbing onto a wall', 0.45, 0.05, 5, 0.05, 's'),
      st('ability', 'feed', 'Eating a wall', 3, 0.5, 20, 0.1, 's', 'when both are the same level'),
      st('ability', 'gnaw', 'Eating a cannon', 3, 0.5, 20, 0.1, 's'),
      st('ability', 'sip', 'Eating a battery', 3, 0.5, 20, 0.1, 's'),
      st('ability', 'chew', 'Eating a rubber hand', 1.2, 0.2, 20, 0.1, 's', 'rubber is neither metal nor rock: as before'),
      st('ability', 'eatLd', 'Eating, per level of difference', 0.2, 0, 3, 0.05, 's', 'longer for higher level food, shorter for lower'),
      st('ability', 'meal', 'What a hand or cannon fills', 0.5, 0, 1, 0.05, 'full', 'a wall or battery fills it whole'),
      st('react', 'zoneMin', 'Acid lasts, empty', 2, 0.2, 60, 0.5, 's', 'no wall comes up in it'),
      burns(true),
      st('react', 'zone', 'Acid lasts, full', 7, 0.2, 60, 0.5, 's'),
      st('react', 'radius', 'Acid radius, full', 62, 5, 200, 1, 'units'),
      st('react', 'spill', 'Acid it starts with', 0.25, 0, 1, 0.05, 'full'),
      onoff('react', 'meltAll', 'Acid melts every construct in it', true, 'whatever stands in a pool, or is set down in one, either side\u2019s; what is flying or walking goes through. Off: only walls melt'),
      st('react', 'meltT', 'They melt in', 0.35, 0, 10, 0.05, 's'),
      st('react', 'poison', 'Poison damage', 3, 0, 200, 1, '', 'to a player whose end or robot the acid touches, each sting'),
      st('react', 'sting', 'Poison every', 0.5, 0.1, 5, 0.1, 's'),
      st('react', 'voltK', 'Charged blast', 1, 0, 5, 0.05, '×', 'damage of the charge it ate in a battery, when it lets go'),
      st('feel', 'size', 'Hit radius', 11, 4, 40, 0.5, 'units'),
      st('react', 'hunt', 'Turns for a mushroom at', 4, 0, 20, 0.1, 'rad/s', 'once it walks in the other side\u2019s mycelium'),
      st('react', 'hunts', 'How many mushrooms it goes after', 1, 0, 20, 1, '', 'then it walks on; it still eats one that stands in its way'),
      st('feel', 'aim', 'Widest aim', 60, 5, 90, 1, '°')]},

    {id: 'hand', name: 'Rubber Hand', short: 'Hand', also: 'Rubber Hand, Slingshot', formula: 'C₅H₈', need: {C: 5, H: 8}, stat: 'Reach', rarity: 'Variant', type: 'Structure', stats: [
      ...health(60, 'projectiles don\u2019t hurt it; every throw costs it some'),
      cool(24), ...lives(null, 12),
      ...grows('ability', 'reach', 'Reach', 46, 10, 150, 1, 'units', '', [8.6957, 17.3913, 26.087], {to: 'lv'}),
      st('level', 'most', 'Reach stops growing at', 70, 10, 200, 1, 'units'),
      st('ability', 'power', 'Returned damage', 1.2, 0.1, 5, 0.05, '×'),
      st('ability', 'speed', 'Returned speed', 1.5, 0.2, 4, 0.05, '×'),
      st('ability', 'cost', 'Health a throw takes', 33, 1, 100, 0.5, '%', 'when both are the same level', {pct: true}),
      st('ability', 'costLd', 'Per level of difference', 3.5, 0, 50, 0.1, '%', 'more for a higher level thing, less for a lower', {pct: true}),
      st('ability', 'blast', 'A bomb going off in it takes', 2, 0, 10, 0.5, 'throws'),
      onoff('ability', 'one', 'Throws one thing at a time', true, 'what comes into its reach meanwhile goes on past. Off: it can have several stars and bombs in hand at once'),
      burns(true),
      st('feel', 'hold', 'Holds before throwing', 0.5, 0.1, 3, 0.05, 's'),
      st('feel', 'toss', 'Throws a walker', 0.3, 0.05, 0.9, 0.05, 'arena')]},

    {id: 'ball', name: 'Bouncy Bomb', short: 'Bomb', also: 'Bouncy Bomb', formula: 'C₄H₆', need: {C: 4, H: 6}, stat: 'Damage', rarity: 'Standard', type: 'Projectile', stats: [
      ...health(50, 'every hit takes a share of it; at none it goes off'),
      ...grows('basics', 'dmg', 'Damage', 27, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      cool(8), ...lives(10, -20),
      st('move', 'speed', 'Speed', 1.1, 0.1, 5, 0.05, '× star'),
      st('ability', 'cost', 'Health a hit takes', 33, 1, 100, 0.5, '%', 'on a thing of its own level, or the arena\u2019s edge', {pct: true}),
      st('ability', 'costLd', 'Per level of difference', 3.5, 0, 50, 0.1, '%', 'more off a higher level thing, less off a lower', {pct: true}),
      st('react', 'knock', 'Knocks things away at', 170, 0, 800, 5, 'units/s', 'batteries, cannons and mirrors'),
      burns(true),
      st('feel', 'slide', 'Knocked things slow by', 400, 50, 3000, 10, 'units/s²'),
      st('feel', 'r', 'Hit radius', 9, 3, 40, 0.5, 'units')]},

    {id: 'laser', name: 'Laser Cannon', short: 'Laser', also: 'Laser Cannon', formula: 'CO₂', need: {C: 1, O: 2}, stat: 'Damage', rarity: 'Prime', type: 'Structure', stats: [
      ...health(50),
      onoff('basics', 'solid', 'Stars and bombs hit it', true, 'they take health off it, as off a battery. Off: a star flies over it, and a bomb only knocks it'),
      onoff('basics', 'selfHit', 'Its own beam can hit it', true, 'sent back at it by a mirror, the beam burns its own cannon. Off: it passes through it'),
      ...grows('basics', 'dmg', 'Damage', 90, 0, 5000, 1, '', 'a whole beam\u2019s, to a player', [10, 20, 33.3333], {to: 'lv'}),
      cool(28), ...lives(-10, 20, 'with no placement lifetime it runs from being set down, else from being aimed'),
      st('ability', 'charge', 'Charge time', 5, 0.2, 30, 0.1, 's'),
      st('ability', 'beam', 'Beam lasts', 3, 0.2, 15, 0.1, 's'),
      st('ability', 'drain', 'Energy a shot takes', 75, 0, 2000, 1, '', 'from the battery whose ring it stands in'),
      st('react', 'kObject', 'Damage to objects', 3, 0, 20, 0.1, '×', 'the 8 Ball (a mirror has its own; a beam passes over batteries)'),
      burns(false),
      st('react', 'kSpecimen', 'Damage to specimens', 3, 0, 20, 0.1, '×', 'crawlers, water bears, croakers'),
      st('react', 'kTrap', 'Damage to traps', 3, 0, 20, 0.1, '×', '0: the beam passes over them'),
      st('react', 'kStructure', 'Damage to structures', 2, 0, 20, 0.1, '×', 'walls, cannons, rubber hands (a wall resists on top)'),
      st('react', 'kProjectile', 'Damage to projectiles', 4, 0, 20, 0.1, '×', 'not in the almanac: as before'),
      st('feel', 'width', 'Beam width', 14, 2, 80, 1, 'units'),
      st('feel', 'legs', 'Most mirrors it turns off', 24, 1, 40, 1, '', '', {type: 'int'})]},

    {id: 'mirror', name: 'Reflector', short: 'Reflector', also: 'Reflector', formula: '', need: {Ag: 1}, stat: 'Width', rarity: 'Standard', type: 'Reflector', stats: [
      ...health(65),
      cool(12), ...lives(null, 5),
      burns(false),
      ...grows('ability', 'width', 'Width', 70, 15, 300, 1, 'units', '', [8.5714, 17.1429, 28.5714], {to: 'lv'}),
      st('level', 'most', 'Width stops growing at', 120, 15, 360, 1, 'units'),
      st('ability', 'turn', 'Turns either way', 90, 0, 90, 1, '°'),
      onoff('ability', 'shots', 'Reflects projectiles', true, 'one thrown at it flies back, now yours. Off: it shatters on it, as on a wall'),
      st('ability', 'wearK', 'What reflecting one costs', 0.5, 0, 3, 0.05, '× its damage', 'off the reflector\u2019s health; one that breaks it isn\u2019t reflected'),
      onoff('ability', 'lock', 'A beam locks it', true, 'once a beam has turned off it, it can\u2019t be turned any more. Off: it still can, if you haven\u2019t turned it yet'),
      st('react', 'laserK', 'Light damage taken', 0.3, 0, 5, 0.05, '×', 'of what the beam does to a player, for a whole beam')]},

    {id: 'beast', name: 'Specimen', short: 'Specimen', also: 'Specimen', formula: '', need: {}, stat: 'Damage', rarity: 'Standard', type: 'Specimen', stats: [
      ...health(65),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', 'when it walks into the other player\u2019s end', STEADY, {also: 'lv'}),
      cool(16), ...lives(12, 14, 'how long it walks'),
      burns(false),
      st('move', 'speed', 'Speed', 0.08, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Speed over a wall', 0.4, 0.05, 2, 0.05, '×'),
      onoff('ability', 'fight', 'Specimens fight', true, 'two of opposite sides that meet hurt each other; what has health left walks on'),
      st('ability', 'biteK', 'What it does to one it meets', 0.8, 0, 5, 0.05, '× its damage'),
      onoff('ability', 'breaks', 'Breaks walls', true, 'it stops at the other side\u2019s wall and bites through it. Off: it climbs over, as the Water Bear does'),
      st('ability', 'wallK', 'What each bite does to a wall', 0.6, 0, 5, 0.05, '× its damage', 'how often it bites: Match'),
      st('ability', 'trapK', 'What each bite does to a trap holding it', 0.2, 0, 5, 0.05, '× its damage', 'how hard it fights to get out'),
      st('feel', 'size', 'Hit radius', 13, 4, 40, 0.5, 'units')]},

    {id: 'trap', name: 'Trap', short: 'Trap', also: 'Trap', formula: '', need: {}, stat: 'Damage', rarity: 'Standard', type: 'Trap', stats: [
      ...health(45, 'a projectile goes on through it with what health it has left'),
      ...grows('basics', 'dmg', 'Damage', 15, 0, 5000, 1, '', 'each time it closes on a specimen', STEADY, {to: 'lv'}),
      cool(14), ...lives(-10, 18),
      burns(false),
      st('ability', 'every', 'Closes on it every', 0.6, 0.1, 5, 0.05, 's', 'while it holds one'),
      st('ability', 'snapK', 'The snap as it catches one', 1.5, 0, 10, 0.1, '× its damage'),
      onoff('ability', 'again', 'Opens again', true, 'once a specimen is gone, a trap with health left waits for another'),
      st('ability', 'arm', 'Ready again after', 0.5, 0, 20, 0.1, 's', 'opening; set down, it takes half a second at most'),
      st('feel', 'reach', 'Catches within', 21, 4, 80, 1, 'units', 'of its middle; the arena is 400 wide'),
      st('feel', 'r', 'Hit radius', 15, 3, 60, 0.5, 'units', 'how easily a projectile hits it'),
      st('feel', 'shut', 'Its jaws shut in', 0.13, 0.02, 2, 0.01, 's', 'only how it looks')]},

    {id: 'bear', name: 'Water Bear', short: 'Bear', also: 'Water Bear', formula: 'H₂O', need: {H: 2, O: 1}, stat: 'Trail', rarity: 'Standard', type: 'Specimen', stats: [
      ...health(74),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', 'when it walks into the other player\u2019s end', STEADY),
      cool(18), ...lives(12, 14, 'how long it walks (blank in the almanac: as before)'),
      st('move', 'speed', 'Speed', 0.075, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Speed over a wall', 0.55, 0.05, 2, 0.05, '×'),
      onoff('ability', 'fight', 'Specimens fight', true, 'it fights a specimen of theirs it meets. Off: they walk round each other'),
      st('ability', 'biteK', 'What it does to one it meets', 0.8, 0, 5, 0.05, '× its damage'),
      onoff('ability', 'breaks', 'Breaks walls', !!LCF, 'it stops at the other side\u2019s wall and wears through it. Off: it climbs over'),
      st('ability', 'wallK', 'What each hit does to a wall', 0.55, 0, 5, 0.05, '× its damage', 'one every 0.7 s'),
      st('ability', 'trapK', 'What each hit does to a trap holding it', 0.2, 0, 5, 0.05, '× its damage', 'how hard it fights to get out'),
      ...grows('ability', 'wet', 'Puddle radius', 10, 2, 60, 0.5, 'units', '', [10, 20, 30], {to: 'lv'}),
      st('level', 'most', 'Puddles stop growing at', 16, 2, 80, 0.5, 'units'),
      st('ability', 'trail', 'Trail size', 1, 0.2, 5, 0.05, '×', 'the trail\u2019s puddles, against the puddle radius'),
      st('ability', 'pud', 'Puddles last', 12, 1, 120, 0.5, 's'),
      onoff('ability', 'splashOn', 'Arrives in a puddle', true, 'fire there goes out, and nothing in it catches fire while it lasts'),
      st('ability', 'splash', 'That puddle\u2019s radius', 42, 5, 200, 1, 'units', 'an arena is 400 wide'),
      st('ability', 'splashT', 'That puddle lasts', 12, 1, 120, 0.5, 's'),
      st('react', 'near', 'Puts out fire this near it', 8, 0, 100, 1, 'units', 'waiting or walking, whatever it is on. Its puddles put out all they touch'),
      st('react', 'dissolve', 'A star ionizes its own water after', 0.8, 0.05, 10, 0.05, 's', 'in the water; it never hurts the bear', {c: 'dissolve'}),
      st('feel', 'drip', 'A puddle every', 8, 4, 40, 0.5, 'units'),
      st('feel', 'size', 'Hit radius', 13, 4, 40, 0.5, 'units')]},

    {id: 'battery', name: 'Lithium Battery', short: 'Battery', also: 'Battery', formula: 'LiC₆', need: {Li: 1, C: 6}, stat: 'Charge', rarity: 'Standard', type: 'Object', stats: [
      ...health(50, 'what stars, bombs and beams hurt'),
      ...grows('basics', 'charge', 'Charge', 150, 1, 9000, 1, '', 'what cannons draw and a discharge lets go', [10, 20, 33.3333], {to: 'lv'}),
      cool(12), ...lives(null, 10),
      st('ability', 'radius', 'Power radius', 70, 10, 250, 1, 'units', 'cannons inside it are powered'),
      st('react', 'reach', 'Discharge radius', 24, 2, 150, 1, 'units', 'how far the shock reaches out of ionized water'),
      st('react', 'chain', 'Chain jump', 52, 0, 250, 1, 'units', 'from each thing it destroys to the next'),
      onoff('react', 'traps', 'Its shock breaks traps', true, 'as it does every other machine and specimen in reach'),
      st('react', 'shockK', 'Discharge damage', 1, 0, 5, 0.05, '× charge', 'to a player it reaches'),
      onoff('react', 'burns', 'Fire heats it until it explodes', true, 'water in time cools it. Off: it only burns a little, as metal does'),
      st('react', 'heat', 'It explodes after', 3, 0.2, 30, 0.1, 's', 'on fire'),
      ...grows('react', 'blow', 'Explosion damage', 40, 0, 5000, 1, '', 'to constructs in the blast, never a player. What is left standing catches fire', STEADY),
      st('react', 'blowR', 'Explosion radius', 52, 5, 250, 1, 'units')]},

    {id: 'frog', name: 'Croaker', short: 'Croaker', also: 'Croaker, frog', formula: 'C₂H₄O', need: {C: 2, H: 4, O: 1}, stat: 'Stomach', rarity: 'Variant', type: 'Specimen', stats: [
      ...health(25),
      cool(16), ...lives(3, 14),
      burns(false),
      ...grows('ability', 'stomach', 'Stomach breaking point', 100, 1, 5000, 1, '', 'the health it can eat before it bursts', STEADY, {to: 'lv'}),
      st('ability', 'reach', 'Tongue reach', 0.4, 0.05, 1.2, 0.01, 'arena'),
      onoff('ability', 'eatFrog', 'Eats other Croakers', true),
      onoff('ability', 'eatShot', 'Eats Salt Ninja Stars', false, 'off since the almanac: only specimens and batteries, and bombs that blow it up'),
      onoff('ability', 'eatCell', 'Eats Lithium Batteries', true, 'charge and all: its health comes off the stomach, as a specimen\u2019s does'),
      onoff('ability', 'spring', 'Springs into what it can\u2019t eat', true, 'walls, mirrors, cannons and hands. Off: its tongue goes past them'),
      ...grows('ability', 'smash', 'Spring damage', 70, 0, 5000, 1, '', '', [10, 20, 31.4286], {to: 'smash'}),
      st('react', 'acid', 'Its acid pool', 16, 0, 100, 1, 'units', 'where it springs'),
      st('react', 'zone', 'That acid lasts', 5, 0.2, 60, 0.5, 's'),
      st('feel', 'lick', 'Tongue speed', 2.2, 0.2, 10, 0.1, 'arena/s'),
      st('feel', 'reel', 'Pulls a catch in', 0.38, 0.05, 3, 0.02, 's'),
      st('feel', 'gulp', 'Swallows', 0.5, 0.05, 5, 0.05, 's'),
      st('feel', 'tug', 'Tugs before it springs', 0.6, 0.05, 5, 0.05, 's'),
      st('feel', 'leap', 'Springs for', 0.24, 0.05, 2, 0.02, 's'),
      st('feel', 'size', 'Hit radius', 13, 4, 40, 0.5, 'units')]},

    // The Mimic Octopus (the owner, 2026-12-22): it puts something in its reach in its mouth, gives it back at half strength and makes one like it. The half health, the half damage, and a cooldown that waits for the copy and is half of that card's are the owner's; the rest are Claude's first numbers
    {id: 'octo', name: 'Mimic Octopus', short: 'Octopus', also: 'Octopus, Squiggles', formula: 'C₃H₄O₃', need: {C: 3, H: 4, O: 3}, stat: 'Reach', rarity: 'Prime', type: 'Specimen', stats: [
      ...health(55),
      ...grows('ability', 'reach', 'Reach', 200, 20, 1200, 5, 'units', 'the arena is 400 wide', [5, 10, 16], {to: 'lv'}),
      cool(24), ...lives(12, -20),
      onoff('ability', 'wait', 'Its cooldown waits for the copy', true, 'off: it has its own cooldown, from the moment it is drawn'),
      st('ability', 'cdK', 'Its cooldown after a copy', 0.5, 0, 3, 0.05, '×', 'of the copied card\u2019s. One that goes without copying anything has its own, above'),
      st('ability', 'hpK', 'Health left after its mouth', 0.5, 0.01, 2, 0.05, '×', 'of what the thing had: its copy gets the same'),
      st('ability', 'dmgK', 'Damage left after its mouth', 0.5, 0.01, 2, 0.05, '×', 'for what is thrown: its copy gets the same'),
      onoff('ability', 'spot', 'The copy takes its place', true, 'off: the copy stands in front of where the octopus was'),
      onoff('ability', 'theirs', 'Copies the other side\u2019s things', true),
      onoff('ability', 'mine', 'Copies its own side\u2019s things', true),
      onoff('ability', 'flying', 'Snatches what is flying', true, 'stars, bombs and the like, thrown already. Off: only while they wait'),
      st('ability', 'wide', 'A swipe finds things within', 40, 5, 180, 1, '°', 'either side of the way it points'),
      burns(false),
      st('feel', 'arm', 'Arm speed', 1.6, 0.1, 10, 0.1, 'arena/s'),
      st('feel', 'pull', 'Pulls it in', 0.4, 0.05, 3, 0.05, 's'),
      st('feel', 'chew', 'Chews', 0.7, 0.05, 5, 0.05, 's'),
      st('feel', 'spit', 'Spits both out', 0.6, 0.1, 5, 0.05, 's'),
      st('feel', 'size', 'Hit radius', 17, 4, 60, 0.5, 'units')]},
    // The rift: a decent sized piece of their side, and everything on it, gone for 15 s, then back exactly as it left (the owner, 2026-12-22). It hurts nothing. (Never call it a void: another game has that card)
    {id: 'rift', name: 'Dimension Rift', short: 'Rift', also: 'Dimension, portal, black hole', formula: 'Li\u2082SiO\u2083', need: {Li: 2, Si: 1, O: 3}, stat: 'Radius', rarity: 'Prime', type: 'Object', stats: [
      ...grows('ability', 'radius', 'Radius', 72, 10, 300, 1, 'units', 'the arena is 400 wide: whatever of theirs the ring touches goes', [4, 8, 12], {to: 'lv'}),
      st('ability', 'hold', 'Away for', 15, 0.5, 120, 0.5, 's', 'nothing happens to anything while it is away: it comes back as it was'),
      cool(34), ...lives(12, -1).slice(0, 2),
      st('ability', 'warn', 'Opens after', 0.8, 0, 10, 0.05, 's', 'from letting go: the ring and the cracks show on both phones'),
      st('move', 'reach', 'Range', 1, 0.1, 2, 0.01, 'arena', 'at the longest pull. It never leaves their half'),
      st('move', 'near', 'Shortest pull', 0.12, 0.01, 1, 0.01, 'arena'),
      onoff('ability', 'flying', 'Takes what is flying', true, 'stars, bombs and the like, thrown already. Off: only while they wait'),
      onoff('ability', 'mine', 'Takes its own side\u2019s things too', false)]},
    {id: 'well', name: 'Gravity 8 Ball', short: '8 Ball', also: 'Magic 8 Ball', formula: 'C₈H₈', need: {C: 8, H: 8}, stat: 'Field', rarity: 'Hyper', type: 'Object', stats: [
      ...health(100),
      ...grows('basics', 'charge', 'Charge', 100, 1, 9000, 1, '', 'its gravity runs on it', STEADY, {to: 'energy'}),
      st('basics', 'use', 'Charge used a second', 14, 0, 2000, 0.5, '', 'out of charge, it implodes'),
      burns(false),
      cool(24), ...lives(null, 7, 'it pulls from being set down'),
      ...grows('ability', 'field', 'Gravity radius', 110, 15, 300, 1, 'units', '', [7.1429, 14.2857, 22.619], {to: 'lv'}),
      st('level', 'most', 'Radius stops growing at', 160, 15, 400, 1, 'units'),
      st('ability', 'strength', 'Pull strength', 30, 0, 200, 0.5, '', 'at the level its card starts at'),
      st('level', 'strengthUp', 'Pull strength a level adds', 1, 0, 20, 0.1),
      st('level', 'strengthLd', 'Pull strength lost per level of difference', 1, 0, 20, 0.1, '', 'a level 10 wall takes 9 off a level 1 ball\u2019s'),
      st('level', 'strengthMin', 'Least pull strength', 3, 0, 200, 0.5),
      st('level', 'strengthMost', 'Most pull strength', 45, 1, 400, 0.5),
      st('ability', 'force', 'Pull of one strength', 0.028, 0, 0.3, 0.001, 'arena/s²'),
      onoff('ability', 'heavy', 'Moves things that stand', true, 'walls, cannons, mirrors, batteries, hands and whatever waits to be sent'),
      st('ability', 'heavyK', 'Standing things move at', 0.25, 0, 2, 0.01, 's of pull'),
      st('ability', 'heavyTop', 'Standing things move at most', 0.2, 0, 1, 0.005, 'arena/s'),
      st('react', 'bend', 'Bends laser beams', 1, 0, 5, 0.05, '×', '0: not at all'),
      onoff('react', 'crush', 'Crushes a hand that grabs it', true),
      onoff('react', 'mine', 'Pulls its own side\u2019s things too', false, 'off: only the other side\u2019s'),
      st('move', 'roll0', 'Shortest roll', 0.12, 0.02, 1, 0.01, 'arena'),
      st('move', 'roll1', 'Longest roll', 0.45, 0.02, 1.5, 0.01, 'arena'),
      st('move', 'slow', 'The floor slows it by', 0.5, 0.05, 5, 0.05, 'arena/s²'),
      st('feel', 'bounce', 'Speed kept off things', 0.45, 0, 1, 0.05, '×'),
      st('feel', 'side', 'Speed kept off the sides', 0.75, 0, 1, 0.05, '×'),
      st('feel', 'knock', 'Speed kept off another 8 Ball', 0.95, 0, 1, 0.05, '×', 'they meet as pool balls do'),
      st('feel', 'arm', 'Pulls after', 0, 0, 5, 0.05, 's'),
      st('feel', 'ramp', 'Comes on over', 0.25, 0.02, 5, 0.05, 's'),
      st('feel', 'max', 'Most all pulls add up to', 1.3, 0.05, 5, 0.05, 'arena/s²'),
      st('feel', 'core', 'Calm middle', 0.2, 0.05, 0.8, 0.05, 'field'),
      st('feel', 'soft', 'Softness toward its edge', 0.6, 0.02, 1, 0.02),
      st('feel', 'grip', 'Pull walkers feel', 0.9, 0, 5, 0.05, '×'),
      st('feel', 'slip', 'Their drift dies away', 2, 0.1, 20, 0.1, '/s'),
      st('feel', 'drift', 'Most they drift', 2.5, 0, 10, 0.05, '× walk'),
      st('feel', 'steer', 'A crawler turns back at', 1.6, 0, 10, 0.1, 'rad/s'),
      st('feel', 'mass', 'Other 8 Balls pull it', 0.5, 0, 5, 0.05, '×'),
      st('feel', 'hold', 'Lets a thing go after', 30, 0.1, 30, 0.1, 's', 'longer than it lasts: it holds on to the end'),
      st('feel', 'cling', 'Soaks up a shot\u2019s speed', 4, 0, 20, 0.1, '/s', 'so shots stay in the clump'),
      st('feel', 'fade', 'Over', 0.7, 0.05, 10, 0.05, 's'),
      st('feel', 'fast', 'Fastest a shot gets', 1.5, 1, 5, 0.05, '×'),
      st('feel', 'slack', 'Slowest a shot gets', 0.55, 0.1, 1, 0.05, '×')]},

    {id: 'fungus', name: 'Foxfire Fungus', short: 'Fungus', also: 'Foxfire, mushroom, mycelium', formula: 'C₂H₂O₄', need: {C: 2, H: 2, O: 4}, stat: 'Spread', rarity: 'Variant', type: 'Specimen', stats: [
      ...health(60, 'the mushroom\u2019s, once it is fully grown'),
      st('basics', 'sprout', 'Health as it sprouts', 40, 1, 100, 1, '%', 'of that: it gets the rest as it spreads', {pct: true}),
      cool(30), ...lives(null, 75, 'then it withers'),
      ...grows('ability', 'spread', 'Spread', 100, 5, 400, 1, '%', 'how fast its mycelium creeps out', [7, 14, 22], {to: 'lv'}),
      st('level', 'most', 'Spread stops growing at', 150, 5, 400, 1, '%'),
      st('ability', 'grow', 'At 100%, it creeps out at', 0.014, 0, 0.2, 0.0001, '', 'thousandths of the arena\u2019s length a second. 14 fills the floor in about 40 s, 5 covers a quarter of it by then, and at 1 it hardly gets off its mushroom', {show: 1000}),
      st('ability', 'reach', 'How far it can get', 150, 5, 400, 1, '% of the arena', 'from its mushroom: over 100, all the way to the other end, round whatever is in its way', {pct: true}),
      ...grows('ability', 'rot', 'Infestation', 1.7, 0, 100, 0.1, 'health/s', 'what it takes off their constructs standing in it', STEADY),
      st('ability', 'slow', 'Walkers in it move at', 0.7, 0.05, 1, 0.01, '×', 'theirs: crawlers, bears, a rolling 8 Ball'),
      st('ability', 'slowShot', 'Shots over it fly at', 0.82, 0.05, 1, 0.01, '×', 'their stars and bombs'),
      st('ability', 'tangle', 'A researcher in it cools down at', 0.75, 0.05, 1, 0.01, '×', 'once it has grown round their platform'),
      st('react', 'feed', 'Something destroyed in it feeds it for', 5, 0, 60, 0.5, 's'),
      st('react', 'feedK', 'Fed, it grows', 2, 1, 10, 0.05, '×'),
      st('react', 'feedMost', 'Fed for at most', 12, 0, 120, 0.5, 's'),
      st('react', 'wetK', 'With water on it, it grows', 1.8, 1, 10, 0.05, '×', 'anyone\u2019s water; what is wet goes quicker still'),
      onoff('react', 'soakOn', 'An enemy water bear feeds it', true, 'one that walks through it or stands in it'),
      st('react', 'soakK', 'Fed by an enemy bear, it grows', 2, 1, 10, 0.05, '×', 'on top of what water does'),
      st('react', 'soak', 'An enemy bear feeds it for', 6, 0, 60, 0.5, 's', 'after it was last in it'),
      st('react', 'cut', 'A star\u2019s salt keeps its cut clear', 9, 0, 60, 0.5, 's'),
      st('react', 'cutR', 'Half a cut\u2019s width', 8, 2, 60, 0.5, 'units'),
      st('react', 'scar', 'Where a wall stood stays bare', 15, 0, 60, 0.5, 's', 'it creeps back in from the edges, slowly'),
      onoff('react', 'melts', 'Melts in acid at once', true, 'as every construct does. Off: acid only takes its health, as below'),
      st('react', 'acid', 'Acid on the mushroom', 60, 0, 1000, 1, 'health/s'),
      onoff('react', 'inAcid', 'Can be planted in acid', false, 'off: nothing comes up there, and the card isn\u2019t spent'),
      st('react', 'graze', 'A crawler fills up on it', 0.3, 0, 20, 0.05, '% a cell', '', {pct: true}),
      st('react', 'grazeR', 'Half a crawler\u2019s trail through it', 12, 0, 60, 0.5, 'units'),
      st('react', 'blast', 'A bomb\u2019s blast reaches', 24, 0, 200, 1, 'units', 'mycelium and mushrooms'),
      onoff('react', 'bombLit', 'and sets it on fire', true, 'the fire creeps on through it. Off: the blast only burns a hole'),
      burns(true, 'the mushroom, once a puff\u2019s fire has reached it; water puts it out'),
      st('react', 'burnK', 'Fire damage it takes', 1, 0, 20, 0.1, '×', 'the mushroom, as much as anything else takes at 1 (the owner, 2026-12-21: it burns up, never all at once; 2 until then)'),
      onoff('react', 'race', 'Fire creeps on through its mycelium', true, 'as far as the next number says; water stops it. Off: fire burns a hole where it is'),
      st('react', 'raceR', 'It gets this far from where it took hold', 45, 0, 1000, 5, 'units', 'then it dies out: a burnt patch, not the whole of it (the owner, 2026-12-22). 1000: all that is joined up, as before'),
      st('react', 'raceV', 'It creeps through it at', 40, 5, 3000, 5, 'units/s', 'an arena is 400 wide (300 until 2026-12-21: the owner, slower, a flame front you can watch)'),
      st('feel', 'charT', 'Burnt mycelium stays charred for', 4, 0, 30, 0.5, 's', 'looks only: glowing, then black, then it falls to ash and is gone'),
      onoff('react', 'raceOn', 'and lights what stands in it', true, 'only things that burn until they are gone (and batteries)'),
      st('react', 'burnBare', 'Burnt ground stays bare for', 15, 0, 120, 0.5, 's', 'then it creeps back in from the edges, slowly (5 until 2026-12-21: with the slower fire it grew back right behind the flames)'),
      onoff('ability', 'hubsOn', 'Puts up more mushrooms once it is big', false, 'all of a colony\u2019s must die before it does. Off since 2026-12-23 (the owner)'),
      st('ability', 'hubs', 'How many more', 2, 1, 8, 1, '', 'they count among the most a side can have'),
      st('ability', 'hubsAt', 'They come up once it covers', 55, 1, 100, 1, '% of the arena', 'at about 57 the first one is fully grown', {pct: true}),
      st('ability', 'hubHp', 'Their health', 60, 1, 300, 1, '% of the first one\u2019s', '', {pct: true}),
      onoff('ability', 'hiveOn', 'A piece cut off grows a mushroom of its own', false, 'and goes on alone. Off: a piece cut off from its mushroom withers. Off since 2026-12-23 (the owner)'),
      st('react', 'dieback', 'One killed, others standing: it dies back', 70, 0, 400, 1, 'units', 'round where it stood'),
      st('react', 'dieBare', 'and grows back only slowly there for', 6, 0, 60, 0.5, 's'),
      onoff('react', 'outward', 'Dies from the mushroom outward', true, 'off: all over at once'),
      st('feel', 'solid', 'How solid its mycelium looks', 35, 10, 100, 1, '%', 'looks only: 100 is thick felt that hides the floor', {pct: true}),
      st('feel', 'young', 'At full speed after', 8, 0, 60, 0.5, 's'),
      st('feel', 'hives', 'Most mushrooms a side', 6, 1, 20, 1, '', 'counting those that come up out of its mycelium, if they may'),
      st('feel', 'least', 'A piece lives on from', 8, 1, 200, 1, 'cells', 'smaller ones wither, if pieces cut off may grow a mushroom'),
      st('feel', 'wither', 'Withers over', 2.5, 0.1, 20, 0.1, 's'),
      st('feel', 'size', 'Hit radius', 13, 4, 40, 0.5, 'units')]},

    {id: 'tree', name: 'Tree Wall', short: 'Tree', also: 'Living wall', formula: 'C₆H₁₀O₅', need: {C: 6, H: 10, O: 5}, stat: 'Health', rarity: 'Standard', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health, mature', 165, 1, 9000, 1, '', 'once it is fully grown', [15, 30, 50], {also: 'lv'}),
      st('basics', 'young', 'Health as a sapling', 32, 1, 100, 1, '%', 'of that: it gets the rest as it grows', {pct: true}),
      cool(16), ...lives(null, 26, 'then it withers'),
      onoff('basics', 'many', 'Several at once', true, 'off: one a side at a time'),
      st('ability', 'grow', 'Grows up in', 12, 0.5, 120, 0.5, 's', 'left alone, with no water'),
      ...grows('ability', 'regen', 'Regeneration, mature', 2, 0, 500, 0.1, 'health/s', 'it never stops', [15, 30, 50]),
      st('ability', 'w0', 'Width as a sapling', 0.15, 0.05, 1, 0.01, 'arena', 'a Silica Wall is 0.2'),
      st('ability', 'w1', 'Width, mature', 0.26, 0.05, 1, 0.01, 'arena'),
      st('react', 'wetK', 'With water on it, it grows', 2.5, 1, 20, 0.1, '×', 'anyone\u2019s: a puddle touching it, or a water bear'),
      st('react', 'wetRegen', 'With water on it, it heals', 2, 1, 20, 0.1, '×'),
      onoff('react', 'soakOn', 'An enemy water bear feeds it', true, 'one that walks into it or stands by it'),
      st('react', 'soakK', 'Fed by an enemy bear, it grows', 2, 1, 10, 0.05, '×', 'on top of what water does'),
      st('react', 'soak', 'An enemy bear feeds it for', 6, 0, 60, 0.5, 's', 'after it was last at it; it stays watered as long'),
      st('react', 'fire', 'Burns for', 6, 0, 60, 0.5, 's', 'a bomb that goes off or a laser sets it alight. It neither grows nor heals'),
      onoff('react', 'bounceLit', 'A bomb bouncing off it sets it alight', false, 'off: only one that goes off on it or near it does'),
      st('react', 'burn', 'Fire damage', 4, 0, 100, 0.5, '% a second', 'of its health', {pct: true}),
      onoff('react', 'burns', 'A puff\u2019s fire burns it down', true, 'water puts it out. Off: it burns as long as after a bomb'),
      onoff('react', 'burnsAny', 'So does a bomb\u2019s or a laser\u2019s fire', false, 'off: that goes out by itself'),
      st('react', 'douse', 'Water puts fire out', 20, 1, 60, 0.1, '×', 'faster'),
      st('react', 'spark', 'A blast this near sets it alight', 22, 0, 200, 1, 'units'),
      onoff('react', 'melts', 'Melts in acid at once', true, 'as every construct does. Off: acid only takes its health, as below'),
      st('react', 'acid', 'Acid damage', 8, 0, 100, 0.5, '% a second', 'of its health', {pct: true}),
      onoff('react', 'inAcid', 'Can be planted in acid', false, 'off: nothing comes up there, and the card isn\u2019t spent'),
      st('react', 'laserK', 'Laser damage taken', 1, 0, 5, 0.05, '×', 'on top of what a laser does to structures'),
      st('react', 'regrow', 'What a crawler ate grows back', 4, 0, 100, 0.5, '% a second', 'of its health, once the crawler is gone, at any age', {pct: true})]},
    // The bag of puffs: lobbed over walls, so the player's damage is kept below a star's, and it has to stand near the middle to reach them
    {id: 'puffs', name: 'Hazard Puffs', short: 'Puffs', also: 'Volcanic Crunch', formula: 'C₆H₁₀O₅', need: {C: 6, H: 10, O: 5}, stat: 'Damage', rarity: 'Hyper', type: 'Object', stats: [
      ...health(60, 'the bag\u2019s'),
      ...grows('basics', 'dmg', 'Damage to the player', 15, 0, 5000, 1, '', 'a puff that lands at their end; double by their robot', STEADY, {to: 'lv'}),
      ...grows('basics', 'burst', 'Damage to constructs', 30, 0, 5000, 1, '', 'to everything of theirs in the blast', STEADY),
      st('basics', 'ammo', 'Puffs in a bag', 3, 1, 20, 1, '', '', {type: 'int'}),
      cool(28), ...lives(8, 14, 'the bag, from its first puff'),
      st('move', 'reach', 'Range', 0.55, 0.1, 1.2, 0.01, 'arena', 'from the bag to where it lands'),
      st('move', 'near', 'Shortest shot', 0.12, 0.02, 1, 0.01, 'arena'),
      st('move', 'fly0', 'In the air, shortest shot', 1.1, 0.1, 6, 0.05, 's'),
      st('move', 'fly1', 'In the air, longest shot', 1.7, 0.1, 6, 0.05, 's'),
      st('ability', 'radius', 'Blast radius', 40, 5, 200, 1, 'units'),
      st('ability', 'charge', 'Charges for each puff', 2, 0, 10, 0.05, 's', 'let go, the bag charges this long, then the puff flies'),
      ...grows('ability', 'burn', 'Fire damage a second', 6, 0, 1000, 0.5, '', 'to constructs, never the player', STEADY),
      st('ability', 'fire', 'Fire lasts', 4, 0, 30, 0.1, 's', 'on what doesn\u2019t burn away: stone, metal, glass, salt'),
      st('ability', 'floor', 'The floor burns for', 3, 0, 30, 0.1, 's', 'where each puff lands: what stands or walks in it catches fire'),
      st('ability', 'floorR', 'Burning floor\u2019s radius', 26, 1, 100, 1, 'units'),
      st('ability', 'spread', 'Fire jumps', 26, 0, 200, 1, 'units', 'edge to edge'),
      st('ability', 'catch', 'Fire jumps after', 0.9, 0.05, 10, 0.05, 's'),
      onoff('react', 'both', 'Fire spreads to either side', true, 'off: only the other side\u2019s things catch it'),
      onoff('react', 'bat', 'A rubber hand throws puffs back', true),
      onoff('react', 'wetStop', 'Water stops its fire', true, 'a puff that comes down on water or a water bear lights nothing, and no fire gets across water'),
      onoff('react', 'soak', 'A water bear puts the bag out', true, 'theirs, walking over it: it is gone, with every puff left in it. Off: it walks round it'),
      burns(true, 'the bag itself'),
      st('feel', 'ash', 'What burns away crumbles to ash over', 1.4, 0.1, 6, 0.1, 's', 'looks only: a mushroom, the bag, a crawler, charred black, falls in on itself'),
      st('react', 'pull', 'Their 8 Ball drags a puff down', 1, 0, 5, 0.05, '×', 'out of the air, onto the ball. 0: not at all')]},
    // The slime: weaker than a star till it eats (the owner, 2026-12-21: less damage and a little less health; each construct it breaks, even a wall at 1%, makes it twice as strong)
    {id: 'slime', name: 'Sentient Slime', short: 'Slime', also: 'Slime', formula: 'C₃H₃NaO₂', need: {C: 3, H: 3, Na: 1, O: 2}, stat: 'Damage', rarity: 'Standard', type: 'Projectile', stats: [
      ...health(42, 'before it has eaten'),
      ...grows('basics', 'dmg', 'Damage', 34, 0, 5000, 1, '', 'before it has eaten', STEADY, {to: 'lv'}),
      cool(14), ...lives(10, -20),
      st('ability', 'grow', 'Stronger with each meal', 2, 1, 10, 0.05, '×', 'its damage and its health, for every construct of theirs it breaks, however little that had left'),
      st('ability', 'meals', 'Grows for this many meals', 0, 0, 50, 1, '', '0: there is no end to it', {type: 'int'}),
      onoff('ability', 'heal', 'A meal fills its health', true, 'off: it goes on with what the fight left it, times its growth'),
      st('ability', 'swell', 'Bigger with each meal', 0.3, 0, 2, 0.05, '×', 'of the size it starts at, added each time'),
      st('ability', 'big', 'Never bigger than', 2.4, 1, 8, 0.1, '×', 'the size it starts at'),
      burns(false),
      st('move', 'speed', 'Speed', 0.85, 0.1, 5, 0.05, '×', 'of a star’s'),
      st('feel', 'r', 'Hit radius', 9, 2, 40, 0.5, 'units', 'before it has eaten')]},
    // The springtail: a quick, weak shot that is back soon, but only from mycelium (the owner, 2026-12-21: only on mycelium, a projectile, pretty fast, a low cooldown). About half a star's damage, at a third of its wait or so
    {id: 'springtail', name: 'Springtail', short: 'Springtail', also: 'Springtail', formula: 'C₃H₈O₃', need: {C: 3, H: 8, O: 3}, stat: 'Damage', rarity: 'Variant', type: 'Projectile', stats: [
      ...health(20),
      ...grows('basics', 'dmg', 'Damage', 24, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      cool(5), ...lives(10, -20),
      onoff('ability', 'myc', 'Only on mycelium', true, 'off: it can be placed anywhere'),
      onoff('ability', 'own', 'Only on your own mycelium', false, 'off: the other side’s will do as well, wherever it has crept onto your half'),
      st('ability', 'snap', 'A near miss still counts within', 24, 0, 200, 1, 'units', 'drawn just off the mycelium, it goes to the nearest of it'),
      onoff('react', 'home', 'At home in mycelium', true, 'the other side’s neither wears it down nor slows it. Off: it does'),
      burns(false),
      st('move', 'speed', 'Speed', 1.9, 0.1, 5, 0.05, '×', 'of a star’s'),
      st('feel', 'r', 'Hit radius', 7.5, 2, 40, 0.5, 'units'),
      st('feel', 'big', 'Size', 9.5, 5, 24, 0.5, 'units', 'how big it looks: the ball it curls into, from its middle to its edge')]},
    // The crayon: a line of fire (the owner, 2026-12-21: it scribbles its way there, draws fire behind it, hits up to three things for less each time, and hits the player for all of it if it met nothing on the way)
    {id: 'crayon', name: 'Flaming Crayon', short: 'Crayon', also: 'Crayon', formula: 'CH₂', need: {C: 1, H: 2}, stat: 'Damage', rarity: 'Prime', type: 'Projectile', stats: [
      ...health(40, 'only while it waits, or against a beam: what it runs into never stops it, its last hit does'),
      ...grows('basics', 'dmg', 'Damage', 46, 0, 5000, 1, '', 'its first hit, and to the player if it has hit nothing', STEADY, {to: 'lv'}),
      cool(20), ...lives(10, -20),
      st('ability', 'hits', 'Goes out after', 3, 1, 20, 1, 'hits', '', {type: 'int'}),
      st('ability', 'fall', 'Each hit after the first', 0.6, 0, 1, 0.05, '×', 'of the one before it: 100, 60, 36%'),
      onoff('ability', 'pierce', 'Goes on through walls', true, 'a wall is one of its hits. Off: it goes out on a wall it doesn’t break'),
      st('move', 'speed', 'Speed', 1.2, 0.1, 5, 0.05, '×', 'of a star’s, toward where you aimed'),
      st('move', 'wide', 'Scribbles this far', 26, 0, 120, 1, 'units', 'to each side of where you aimed. 0: it flies straight'),
      st('move', 'wave', 'There and back takes', 72, 20, 800, 2, 'units', 'of the way it goes: less is a tighter scribble'),
      onoff('ability', 'light', 'Sets what it hits on fire', true),
      onoff('ability', 'trail', 'Draws a line of fire', true),
      st('ability', 'trailT', 'The line burns for', 2.5, 0.1, 30, 0.1, 's'),
      st('ability', 'trailR', 'How wide the line catches', 9, 1, 60, 1, 'units', 'to each side of it'),
      ...grows('ability', 'burn', 'Fire damage a second', 5, 0, 1000, 0.5, '', 'to constructs, never the player', STEADY),
      onoff('react', 'both', 'Its line burns either side’s things', false, 'off: only the other side’s catch it'),
      onoff('react', 'douse', 'Water puts it out', true, 'it ends at the first puddle or water bear it comes to, yours or theirs. Off: only its line of fire stops there'),
      burns(false),
      st('feel', 'r', 'Hit radius', 8, 2, 40, 0.5, 'units')]},
    // The Duplicator: whatever passes through its hologram, from either side and whoever's it is, comes out as two (the owner, 2026-12-21). Each copy is made out of its own health
    {id: 'duplicator', name: 'Duplicator', short: 'Duplicator', also: 'Duplicator, hologram', formula: 'AgCl', need: {Ag: 1, Cl: 1}, stat: 'Health', rarity: 'Variant', type: 'Object', stats: [
      ...grows('basics', 'hp', 'Health', 100, 1, 5000, 1, '', 'each copy it makes is taken out of it', STEADY, {also: 'lv'}),
      cool(24), ...lives(null, 12),
      burns(false),
      st('ability', 'cost', 'A copy costs', 50, 0, 5000, 1, 'health', 'it makes its last one with whatever it has left. 0: free'),
      st('level', 'costLd', 'A copy costs more, per level the thing is above it', 0.2, 0, 3, 0.01, '×', 'at 0.2 a thing 5 levels higher costs twice as much'),
      st('level', 'costLow', 'A copy costs less, per level the thing is below it', 0.04, 0, 1, 0.01, '×', 'never less than half'),
      onoff('level', 'ownLv', 'Copies have its own level', true, 'the one that went in keeps the level it had. Off: the copy has that too'),
      st('level', 'over', 'Can\u2019t copy a thing this many levels above it', 0, 0, 100, 1, 'levels', 'it goes straight through, still one. 0: it copies any level', {type: 'int'}),
      st('ability', 'most', 'Most copies', 0, 0, 50, 1, '', '0: as many as its health is good for', {type: 'int'}),
      st('ability', 'copyK', 'A copy has', 1, 0.05, 3, 0.05, '×', 'the damage and health its level gives it'),
      st('ability', 'gens', 'A thing can be doubled', 3, 1, 6, 1, 'times', 'by as many Duplicators, one after the other: 3 makes 8 of it', {type: 'int'}),
      onoff('ability', 'both', 'Works for either side\u2019s things', true, 'off: only its own side\u2019s'),
      onoff('ability', 'shots', 'Copies what is thrown', true, 'stars, bombs, slimes, crayons, springtails, bunnies'),
      onoff('ability', 'one', 'A wave or a flurry costs as one', true, 'each of its parts costs only its share of a copy. Off: every part costs a whole one'),
      onoff('ability', 'beams', 'Copies laser beams', true, 'a second beam beside the first, for as long as it burns. It costs as much as any copy, bit by bit'),
      onoff('ability', 'walkers', 'Copies what walks', true, 'crawlers and water bears'),
      onoff('ability', 'wells', 'Copies rolling 8 Balls', true),
      onoff('ability', 'puffs', 'Copies Hazard Puffs', true, 'the ones low enough to go through it'),
      st('ability', 'w', 'Width', 42, 20, 300, 1, 'units'),
      st('ability', 'arm', 'Ready after', 0.45, 0, 10, 0.05, 's', 'its hologram comes up'),
      st('move', 'gap', 'The two come out this far apart', 34, 4, 160, 1, 'units', 'the big ones, a little further'),
      st('move', 'splitT', 'They part over', 0.45, 0.02, 3, 0.05, 's')]},
    {id: 'elytra', name: 'Elytra Shield', short: 'Shield', also: 'Elytra Shield, scarab', formula: 'SiC', need: {Si: 1, C: 1}, stat: 'Shield', rarity: 'Variant', type: 'Object', stats: [
      ...grows('basics', 'hp', 'Shield', 100, 1, 5000, 1, '', 'the damage it takes for everything inside its bubble before it breaks', STEADY, {also: 'lv'}),
      cool(22), ...lives(null, 14),
      burns(false),
      st('ability', 'r', 'Bubble\u2019s radius', 48, 12, 200, 1, 'units', 'whatever of its side\u2019s is inside isn\u2019t hurt'),
      st('ability', 'arm', 'Bubble is up after', 0.4, 0, 10, 0.05, 's'),
      onoff('ability', 'shots', 'Thrown things put it on', true, 'stars, bombs, slimes, crayons, springtails, bunnies'),
      onoff('ability', 'walkers', 'Walkers put it on', true, 'crawlers, water bears, a leaping croaker'),
      onoff('ability', 'wells', 'Rolling 8 Balls put it on', true),
      onoff('ability', 'both', 'Either side can put it on', false, 'on: the first thing to touch it takes it, theirs too'),
      onoff('ability', 'drop', 'It drops when what wears it is gone', true, 'where that was, for the next one. Off: it goes with it. At the far end it always goes'),
      st('react', 'gnaw', 'A crawler\u2019s acid eats', 12, 0, 500, 1, 'a second', 'of the shield, when it tries to eat something inside')]},
    // The bunny: hops over everything and lands in fire (the owner, 2026-12-22: a hopping pattern, every hop the same distance, causing fire; how far you slide moves where the hops land).
    // What it does over its three landings is about a star and a half's damage, round each of them
    {id: 'bunny', name: 'Molten Bunny', short: 'Bunny', also: 'Bunny', formula: 'Na₂SiO₃', need: {Na: 2, Si: 1, O: 3}, stat: 'Damage', rarity: 'Standard', type: 'Projectile', stats: [
      ...health(40, 'only on the floor: nothing reaches it in the air'),
      ...grows('basics', 'dmg', 'Damage', 32, 0, 5000, 1, '', 'each landing, to everything of theirs round it, and to the player at the far end', STEADY, {to: 'lv'}),
      cool(20), ...lives(10, -20),
      st('move', 'hop', 'Each hop is this long', 0.17, 0.04, 0.6, 0.005, 'arena', 'share of the arena\u2019s height. Always the same'),
      st('move', 'slide', 'The landings move with your finger', 1, 0.1, 5, 0.05, '×', 'how far they all move on as you slide further, up to one whole hop'),
      st('move', 'high', 'A hop goes this high', 44, 5, 120, 1, 'units', 'over 50 it clears a Duplicator\u2019s hologram instead of going through it'),
      st('move', 'speed', 'Speed', 0.9, 0.1, 5, 0.05, '×', 'of a star’s'),
      st('move', 'rest', 'On the floor between hops', 0.12, 0, 3, 0.01, 's', 'when a star can hit it'),
      onoff('move', 'sides', 'Comes off the arena’s sides', true, 'and hops on. Off: it bursts there'),
      st('ability', 'hits', 'Is spent after', 3, 1, 20, 1, 'hits', 'landings that hit something. The others don\u2019t count', {type: 'int'}),
      st('ability', 'radius', 'A landing hits this far round', 24, 4, 120, 1, 'units'),
      onoff('ability', 'light', 'Its landings start fires', true, 'on what they hit, on mycelium and on the floor'),
      st('ability', 'floor', 'The floor burns for', 2.5, 0, 30, 0.1, 's', 'where it came down. 0: not at all'),
      st('ability', 'floorR', 'How wide the floor burns', 20, 1, 80, 1, 'units', 'round where it came down'),
      onoff('ability', 'ring', 'Appears in a circle of fire', true, 'real fire on the floor round where it was drawn: it lights their things and their mycelium. Off: it just appears'),
      st('ability', 'ringR', 'That circle is this wide', 30, 10, 100, 1, 'units', 'from the bunny out to the flames'),
      st('ability', 'ringT', 'The circle burns for', 2, 0.1, 30, 0.1, 's'),
      ...grows('ability', 'burn', 'Fire damage a second', 5, 0, 1000, 0.5, '', 'to constructs, never the player', STEADY),
      onoff('react', 'both', 'Hurts either side’s things', false, 'its landings and its fire. Off: only the other side’s'),
      onoff('react', 'douse', 'Water puts it out', true, 'a landing in a puddle or on a water bear is its last. Off: that landing only lights nothing'),
      burns(false),
      st('feel', 'r', 'Hit radius', 9, 2, 40, 0.5, 'units', 'on the floor'),
      st('feel', 'big', 'Size', 12, 5, 30, 0.5, 'units', 'how big it looks')]},
    // The disco ball: a beam goes in, a fan of every colour comes out (the owner, 2026-12-21: "it takes in light shots and turns it into a spread shot... doesn't reach as far, but it has like a radius on it"). The numbers are first guesses
    {id: 'disco', name: 'Disco Ball Refractor', short: 'Disco Ball', also: 'Disco Ball', formula: 'LiF', need: {Li: 1, F: 1}, stat: 'Reach', rarity: 'Standard', type: 'Object', stats: [
      ...health(60),
      cool(18), ...lives(null, 14),
      ...grows('ability', 'reach', 'The spread reaches', 0.55, 0.05, 2, 0.01, 'arena', 'share of the arena’s length, from the ball', [6, 12, 18], {to: 'lv'}),
      st('level', 'most', 'Reach stops growing at', 0.75, 0.05, 2, 0.01, 'arena'),
      st('ability', 'fan', 'The spread is this wide', 60, 5, 170, 1, '°', 'from one edge to the other'),
      st('ability', 'power', 'Its light together', 1.4, 0, 10, 0.05, '×', 'of the beam’s damage, shared evenly by its rays: up close all of them hit'),
      st('ability', 'rays', 'Rays', 14, 2, 40, 1, '', 'each is stopped by the first thing in its own way', {type: 'int'}),
      st('react', 'laserK', 'Light damage taken', 0.3, 0, 5, 0.05, '×', 'of what the beam does to a player, for a whole beam'),
      burns(false),
      st('feel', 'r', 'Hit radius', 13, 3, 40, 0.5, 'units')]}
  ];
  // ---- Alpha 2.0: the classes ----
  // Every construct is of a class; levelling it takes that class's points (need: which, js/core/mastery.js). The basics are of all seven
  const CLS = {crawler: 'reactive', hand: 'kinetic', ball: 'thermal', laser: 'charge', battery: 'charge', bear: 'fluid', frog: 'reactive', well: 'kinetic', fungus: 'biotic', tree: 'biotic', puffs: 'thermal', slime: 'kinetic',
    crayon: 'thermal', springtail: 'biotic', duplicator: 'charge', elytra: 'mineral', bunny: 'thermal', octo: 'fluid', disco: 'cryogenic', rift: 'cryogenic'};
  for (const c of CONSTRUCTS) { c.cls = CLS[c.id] || null; c.need = c.cls ? {[c.cls]: 1} : {}; }
  const LC = (typeof window === 'undefined' ? globalThis : window).LFClass;
  // Each of the 32 (the owner, 2026-12-28) is its form with numbers of its own (KIT[id][0]: what differs from the form's) and what it alone does (KIT[id][1]). The ones without an entry are an older construct,
  // with that one's numbers and rules. The owner's own words say what each does; the numbers, and all of the ones marked todo in js/core/classes.js, are first guesses.
  const both = (k, note) => onoff('react', k, 'Hurts either side\u2019s things', false, note || 'off: only the other side\u2019s');
  const KIT = {
    // kinetic: what goes in comes out again
    kinetic_wall: [{}, [
      st('ability', 'burstK', 'Lets go of what it took', 0.6, 0, 5, 0.05, '×', 'broken, it releases all the damage it ever took, times this, on everything round it'),
      st('ability', 'burstR', 'That reaches', 72, 10, 250, 1, 'units', 'round the wall; the arena is 400 wide'),
      both('burstAll')]],
    kinetic_trap: [{dmg: 24, snapK: 1, arm: 1.6}, [
      st('ability', 'hold', 'Springs after', 0.45, 0.05, 5, 0.05, 's', 'it catches it, and then throws it'),
      st('ability', 'toss', 'Throws it back', 0.3, 0.02, 0.9, 0.01, 'arena', 'toward where it came from; it walks on from there')]],
    kinetic_beast: [{hp: 60, dmg: 31, speed: 0.055}, [
      st('ability', 'gain', 'Faster every second', 18, 0, 200, 1, '%', 'of the speed it starts with. Its damage grows with it', {pct: true}),
      st('ability', 'top', 'Never faster than', 2.3, 1, 8, 0.1, '×', 'the speed it starts with'),
      onoff('ability', 'stall', 'A wall stops it', true, 'its first bite has all its speed in it, and then it starts slow again. Off: it keeps it')]],
    // fluid: in parts
    fluid_wall: [{hp: 26, w: 0.3}, [
      st('ability', 'parts', 'Sections', 4, 1, 8, 1, '', 'each with that health; a hit hurts only the ones it touches', {type: 'int'})]],
    fluid_shot: [{hp: 60, dmg: 55, speed: 0.18, r: 9}, [
      st('ability', 'wide', 'Width', 100, 20, 300, 1, 'units', 'the arena is 400 wide'),
      st('ability', 'parts', 'Parts', 5, 1, 9, 1, '', 'its health and its damage are shared out over them; what is stopped is gone, the rest goes on', {type: 'int'})]],
    fluid_trap: [{hp: 45, dmg: 16, snapK: 1}, [
      st('ability', 'pullR', 'Pulls from', 66, 10, 250, 1, 'units', 'of its middle'),
      st('ability', 'pull', 'Pulls at', 40, 0, 400, 1, 'units/s', 'at its edge; twice that near the middle')]],
    // thermal: molten
    thermal_wall: [{}, [
      st('ability', 'keepK', 'What it took becomes health', 0.55, 0, 5, 0.05, '×', 'broken, it is a Molten Kangaroo with that much health'),
      st('ability', 'keepMost', 'At most', 1.4, 0.1, 5, 0.05, '×', 'of the health a drawn one has')]],
    thermal_trap: [{hp: 45, dmg: 62, snapK: 1, arm: 3.2}, [
      st('ability', 'hold', 'Holds it for', 0.35, 0.05, 5, 0.05, 's', 'while it erupts under it; then it is ready again in the time above'),
      st('ability', 'floor', 'The floor burns for', 3, 0, 30, 0.1, 's', '0: not at all'),
      st('ability', 'floorR', 'How wide', 26, 1, 100, 1, 'units'),
      ...grows('ability', 'burn', 'Fire damage a second', 6, 0, 1000, 0.5, '', 'to the other side\u2019s things in it', STEADY),
      st('ability', 'splash', 'Erupting, it does to things near it', 0.5, 0, 5, 0.05, '× its damage', 'as wide as the floor burns')]],
    thermal_beast: [{hp: 62, dmg: 48}, [
      st('ability', 'hop', 'A hop', 46, 8, 200, 1, 'units', 'each as long as the last'),
      st('ability', 'air', 'In the air for', 62, 10, 95, 1, '%', 'of each hop: it goes over traps and other specimens there', {pct: true}),
      ...grows('ability', 'land', 'Landing damage', 12, 0, 1000, 0.5, '', 'to the other side\u2019s things where it lands', STEADY),
      st('ability', 'landR', 'That reaches', 30, 5, 150, 1, 'units')]],
    // cryogenic: slow
    cryogenic_wall: [{hp: 90}, [
      st('ability', 'slowR', 'Cold reaches', 78, 5, 250, 1, 'units', 'round the wall'),
      st('ability', 'slowK', 'Things in it go at', 0.5, 0.05, 1, 0.05, '×', 'the other side\u2019s, thrown or walking'),
      onoff('react', 'slowAll', 'Slows your own too', false)]],
    cryogenic_shot: [{hp: 11, dmg: 11, speed: 0.24, r: 4, cd: 12}, [
      st('ability', 'many', 'Shards', 6, 1, 12, 1, '', 'each with that health and damage', {type: 'int'}),
      st('ability', 'fan', 'Fan out by', 9, 0, 90, 0.5, '°', 'from one edge of the crowd to the other'),
      st('ability', 'loose', 'How loose the crowd is', 13, 2, 60, 0.5, 'units', 'between one and the next')]],
    cryogenic_trap: [{hp: 45, dmg: 11, snapK: 1, arm: 3}, [
      st('ability', 'hold', 'Freezes it for', 3.5, 0.1, 20, 0.1, 's', 'it can\u2019t bite its way out'),
      st('ability', 'coldK', 'Projectiles hit it for', 2, 0.1, 10, 0.1, '×', 'while it is frozen')]],
    cryogenic_beast: [{hp: 70, dmg: 45, speed: 0.055}, [
      st('ability', 'slowR', 'Cold reaches', 48, 5, 250, 1, 'units', 'round it'),
      st('ability', 'slowK', 'Things in it go at', 0.6, 0.05, 1, 0.05, '×', 'the other side\u2019s, thrown or walking'),
      st('ability', 'slideK', 'Slides at', 2.2, 1, 6, 0.1, '×', 'its walking pace'),
      st('ability', 'slideT', 'A slide lasts', 1.1, 0, 10, 0.1, 's', 'then it walks as long')]],
    // biotic: grows
    biotic_shot: [{hp: 25, dmg: 24, r: 8}, [
      st('ability', 'grow', 'Grows every second in flight', 35, 0, 300, 1, '%', 'its damage and its health, of what it starts with', {pct: true}),
      st('ability', 'growMost', 'Never bigger than', 2.8, 1, 10, 0.1, '×')]],
    biotic_trap: [{hp: 45, dmg: 13}, [
      st('ability', 'mealK', 'Grows with every specimen it eats', 40, 0, 300, 1, '%', 'its health and its damage, of what it starts with; a meal heals it', {pct: true}),
      st('ability', 'meals', 'Grows for this many', 4, 0, 20, 1, '', '', {type: 'int'}),
      st('ability', 'reachK', 'Its reach grows by', 0.5, 0, 2, 0.05, '×', 'of what its health and damage do')]],
    biotic_beast: [{hp: 70, dmg: 42}, [
      ...grows('ability', 'regen', 'Heals every second', 3, 0, 500, 0.5, 'health', 'all the time, up to its full health', STEADY)]],
    // reactive: changes what it touches
    reactive_wall: [{hp: 100}, [
      ...grows('ability', 'acid', 'Acid damage a second', 20, 0, 1000, 0.5, '', 'broken, it leaves a pool: to what stands or walks in it', STEADY),
      st('ability', 'poolR', 'The pool reaches', 58, 5, 200, 1, 'units'),
      st('ability', 'poolT', 'The pool lasts', 4.5, 0.2, 60, 0.1, 's'),
      both('acidAll')]],
    reactive_shot: [{hp: 48, dmg: 44}, [
      st('ability', 'nullT', 'Neutralizes for', 0, 0, 120, 0.5, 's', 'whatever it hits is just its health and its damage: nothing it alone can do. 0: for good'),
      onoff('ability', 'olds', 'Takes older cards\u2019 abilities too', true, 'a cannon it hits can\u2019t fire, a battery gives no power, a hand catches nothing, and so on')]],
    reactive_trap: [{hp: 60, dmg: 5, cd: 12, snapK: 1}, [
      st('ability', 'hold', 'Turns it in', 1.2, 0.1, 20, 0.1, 's', 'it can bite its way out until then'),
      st('ability', 'mineK', 'The trap gives', 0.5, 0, 3, 0.05, '× its health', 'to the specimen it turned; the trap is gone then'),
      st('ability', 'preyK', 'The specimen keeps', 0.5, 0, 3, 0.05, '× its health')]],
    // charge: links
    charge_wall: [{hp: 100}, [
      st('ability', 'linkUp', 'Adds to a wall near it', 12, 0, 200, 1, '%', 'of that wall\u2019s full health, both ways, as it comes up; it may go over full', {pct: true}),
      st('ability', 'linkR', 'Near is', 70, 5, 300, 1, 'units', 'from the edge of one to the edge of the other'),
      st('ability', 'linkMost', 'No wall over', 1.6, 1, 5, 0.05, '×', 'its full health')]],
    charge_shot: [{hp: 42, dmg: 43, speed: 0.36, cd: 11}, [
      st('ability', 'arcK', 'An arc does', 0.5, 0, 3, 0.05, '× its damage', 'to the nearest thing of theirs, and from that to the next, each with this much of the last'),
      st('ability', 'arcR', 'An arc jumps', 85, 5, 300, 1, 'units'),
      st('ability', 'arcs', 'Arcs', 3, 0, 12, 1, '', '', {type: 'int'})]],
    charge_trap: [{hp: 45, dmg: 10, snapK: 1.5}, [
      st('ability', 'chargeT', 'Fully charged in', 9, 0.5, 60, 0.5, 's', 'standing there with nothing in it'),
      st('ability', 'chargeK', 'Fully charged, it snaps for', 6, 1, 30, 0.1, '×', 'then it is empty again')]],
    charge_beast: [{hp: 64, dmg: 47}, [
      ...grows('ability', 'zap', 'Zap damage', 10, 0, 1000, 0.5, '', 'to the nearest thing of theirs', STEADY),
      st('ability', 'zapT', 'Zaps every', 1.1, 0.1, 20, 0.1, 's'),
      st('ability', 'zapR', 'Zaps as far as', 82, 5, 300, 1, 'units')]],
    // mineral: hard
    mineral_wall: [{hp: 125}, []],
    mineral_shot: [{}, []],
    mineral_trap: [{hp: 50, dmg: 15}, [
      st('ability', 'stoneK', 'What it kills turns to stone', 0.7, 0, 5, 0.05, '× its health', 'a small wall of yours, with this much of the full health it had. 0: it is just gone'),
      st('ability', 'stoneW', 'As wide as', 0.12, 0.03, 0.6, 0.01, 'arena'),
      st('ability', 'stoneT', 'It stands for', 12, 0.5, 120, 0.5, 's')]],
    mineral_beast: [{hp: 42, dmg: 42, speed: 0.06}, [
      ...grows('basics', 'shell', 'Shell', 30, 0, 5000, 1, '', 'takes every hit until it is broken', STEADY)]]
  };
  const numOf0 = b => b.own ? b.id : b.kind;
  const own = (f, id) => { const [def, more] = KIT[id]; return [...f.stats.map(s => { const {c, ...q} = s; return s.k in def ? {...q, def: def[s.k]} : q; }), ...more]; };   // (c: what the form's own number fills in the fight's C is the form's)
  const BASICS = !LC ? [] : LC.BASICS.map(b => { const f = CONSTRUCTS.find(c => c.id === b.kind); return {id: b.id, name: b.names[0], short: b.names[0], also: b.names[0], formula: '', need: {[b.cls]: 1}, stat: f.stat, rarity: 'Standard', type: f.type, cls: b.cls, form: b.form, kind: b.kind, names: b.names, own: !!KIT[b.id], todo: b.todo, stats: KIT[b.id] ? own(f, b.id) : f.stats}; });
  const OWN = BASICS.filter(b => b.own), ALL = CONSTRUCTS.concat(OWN);   // everything that has numbers
  const FORMS = ['spear', 'wall', 'beast', 'trap'];   // (what they are made from: no card is played with these any more)
  const LIST = !LC ? CONSTRUCTS : [...BASICS.filter(b => b.form !== 'mirror').map(b => b.own ? b : {...CONSTRUCTS.find(c => c.id === b.kind), name: b.names[0], cls: b.cls, basic: b.id}), ...CONSTRUCTS.filter(c => !FORMS.includes(c.id) && !BASICS.some(b => b.kind === c.id && b.form !== 'mirror') && !(LC.FEW && !LC.MORE && c.id === 'mirror'))];
  const FORMK = {spear: 1, wall: 1, mirror: 1, beast: 1, trap: 1}; for (const b of BASICS) FORMK[numOf0(b)] = 1;   // what evolves: every basic
  // What the fight needs of a construct that is no balance: drawing, set sizes, the timing of its moves
  const FIXED = {
    ball: {},
    laser: {aim: 180},
    bear: {look: 0.34},
    crawler: {stride: 12, look: 1.15},
    hand: {loop: 24, low: 20, air: 22},
    well: {r: 10, reach: 120}
  };

  // ---- the match ----
  /** @type {Stat[]} */
  // cdAll is the one to turn for every card at once (the owner, 2026-12-19: a quarter off them all). The start's and the late one work on what it leaves
  const MATCH = [
    st('basics', 'hp', 'Player health at level 1', 250, 10, 10000, 5, '', 'both players', {c: 'hp'}),
    st('basics', 'hpLv', 'Health each player level adds', 30, 0, 1000, 1, '', 'on top of that: 0, and a level makes no one tougher'),
    st('basics', 'cdAll', 'All cooldowns', 0.75, 0.05, 10, 0.05, '×', 'every card, all match. 0.75: a quarter shorter'),
    st('basics', 'clock', 'A match lasts', 120, 20, 900, 5, 's', 'then both health bars drain', {c: 'clock'}),
    st('basics', 'cdEarly', 'Cooldowns at the start', 1, 0.05, 10, 0.05, '×', 'on top of All cooldowns'),
    onoff('basics', 'lateOn', 'Late cooldowns on', true, 'off: cooldowns stay as they are at the start, all match'),
    st('basics', 'cdLate', 'Late cooldowns', 0.5, 0.05, 10, 0.05, '×', 'on top of All cooldowns. 0.5: half as long'),
    st('basics', 'late', 'Late cooldowns start with', 60, 0, 900, 5, 's left'),
    st('basics', 'taps', 'Taps to remove a construct', 3, 2, 8, 1, '', 'your own: quick ones, in the same spot', {type: 'int'}),
    st('basics', 'slots', 'Constructs cooling down at once', 3, 1, 8, 1, '', 'with that many cooling, the others wait, for both players', {type: 'int', c: 'slots'}),
    st('react', 'bite', 'Specimens bite every', 0.7, 0.1, 5, 0.05, 's', 'each other, walls, and a trap that holds them', {c: 'bite'}),
    st('react', 'robot', 'A hit on the robot itself', 2, 0, 10, 0.1, '×', 'against the wall beside it'),
    st('react', 'sliver', 'Breaks with this much health left', 2, 0, 20, 0.5, '%', 'of its own, or a single point: no construct stands on next to nothing. 0: it stands to the very last', {pct: true}),
    onoff('feel', 'endCount', 'Count down the last five seconds', true, '5, 4, 3, 2, 1 over the arena, with the beep'),
    st('feel', 'beastBig', 'Specimens look this big', 1.32, 0.5, 3, 0.02, '×', 'only how it looks', {c: 'beastBig'}),
    onoff('bots', 'styles', 'Bots have play styles', true, 'each bot goes for one of the four types: projectiles, walls, traps, specimens. Off: they all mix their cards alike'),
    st('bots', 'styleK', 'How much they stick to it', 1, 0, 1.5, 0.05, '×', 'how often an attack is one of their own cards. 0: as if off'),
    onoff('bots', 'botDefend', 'Bots mind their robot', true, 'they leave a drawing to block a shot, throw a star at one they can\u2019t block, or at your charging cannon (or wall its beam off), meet a crayon or a bunny with a water bear, and wall up once hurt. Off: they look at each shot once', {c: 'botDefend'}),
    st('bots', 'botBlockK', 'How much bots block', 1, 0, 3, 0.05, '×', 'how likely they are to stop a shot they see coming, on top of their skill', {c: 'botBlockK'}),
    st('bots', 'botOwn', 'Constructs of their own class', 80, 0, 100, 5, '%', 'how likely each of a bot\u2019s four is; the others are of any class', {pct: true}),
    onoff('bots', 'botOlds', 'Bots bring older cards', true, 'in their extra slots, those their clearance has opened. Off: only their four types'),
    onoff('bots', 'botEven', 'Opponents are at your level', true, 'they have your level, and each of their constructs the level of yours of the same type. Off: the levels players usually have at your clearance'),
    st('bots', 'botGap', 'Give or take', 1, 0, 30, 1, 'levels', 'how far from yours each of those levels may be. Never an evolution ahead of yours', {type: 'int'}),
    st('bots', 'botLv', 'Levels stronger than that', 0, -60, 60, 1, 'levels', 'on top, for every ranked bot. 5: five levels above you', {type: 'int'}),
    st('pay', 'payK', 'Credits', 1, 0, 10, 0.05, '×', 'for matches, gifts, goals, cases and clearances'),
    st('pay', 'ptsK', 'Class points', 1, 0, 10, 0.05, '×', 'in cases, gifts, clearances and the Bad Pass. What the Shop sells costs what it did'),
    st('level', 'evo1', 'First evolution at level', 25, 2, 999, 1, '', 'a basic\u2019s: a new name, a new look and the buffs below', {type: 'int'}),
    st('level', 'evo2', 'Second evolution at level', 50, 2, 999, 1, '', '', {type: 'int'}),
    st('level', 'evo3', 'Third evolution at level', 75, 2, 999, 1, '', '', {type: 'int'}),
    st('level', 'evoUp', 'Each evolution adds', 40, 0, 400, 1, '%', 'to a basic\u2019s damage and health, on top of what its levels give', {pct: true}),
    st('level', 'evoCd', 'Each evolution cuts the cooldown by', 10, 0, 30, 1, '%', 'of what it was at level 1', {pct: true}),
    st('level', 'evoSize', 'Each evolution grows it by', 9, 0, 50, 1, '%', 'only how big it looks', {pct: true}),
    onoff('level', 'evoAll', 'Special constructs get the buffs too', true, 'their damage and health, at the same levels, so that they keep up with the basics; no new name or look'),
    onoff('level', 'evoHp', 'Players\u2019 health evolves too', true, 'at the same levels and by as much, so that a fight stays as long as it was'),
    onoff('level', 'oldsLv', 'Older cards join at your level', true, 'one you open has the average level of the constructs in your first four slots. Off: it starts at level 1'),
    st('level', 'xpUse', 'XP a card gets each time it is used', 10, 0, 1000, 1, '', 'in a match against an opponent', {type: 'int'}),
    st('level', 'xpFoe', 'More for each level of a player you beat', 2, 0, 50, 0.1, '%', 'beating level 30 with 2%: 60% more XP for every card you used', {pct: true}),
    st('level', 'xpFirst', 'XP for its second level', 20, 1, 9999, 1, '', '', {type: 'int'}),
    st('level', 'xpMore', 'And more for each one after', 9, 0, 999, 0.5),
    st('level', 'xpRise', 'And steeper the higher it is', 0.6, 0, 20, 0.05, '%', 'by this much for each level it already has', {pct: true}),
    st('level', 'catSmall', 'XP in a Small Catalyst', 50, 1, 99999, 5, '', 'poured into any card you like, in the Lab', {type: 'int'}),
    st('level', 'catLarge', 'XP in a Large Catalyst', 300, 1, 99999, 10, '', '', {type: 'int'}),
    st('level', 'catAdvanced', 'XP in an Advanced Catalyst', 1500, 1, 99999, 50, '', '', {type: 'int'}),
    st('level', 'catGrow', 'More Catalysts in cases with each clearance', 40, 0, 500, 5, '%', '', {pct: true}),
    st('level', 'ptFirst', 'Class points for its second level', 3, 1, 999, 1, '', '', {type: 'int'}),
    st('level', 'ptMore', 'And more for each one after', 0.22, 0, 99, 0.01),
    st('level', 'costMin', 'Least health a hit or throw takes', 5, 1, 100, 1, '%', 'however much lower the other\u2019s level is', {pct: true}),
    st('level', 'eatMin', 'Shortest meal', 0.5, 0.1, 10, 0.1, 's', 'however much lower the food\u2019s level is')
  ];

  // ---- reading the list ----
  const AVAIL = {k: 'on', label: 'In the game', type: 'bool', def: true, group: 'basics', note: 'off: nobody can play it'};
  const BY = new Map(CONSTRUCTS.concat(BASICS).map(c => [c.id, c])), numOf = id => { const c = BY.get(id); return c && c.form ? numOf0(c) : id; };   // whose numbers a construct is played with
  const STATS = new Map(ALL.map(c => [c.id, new Map([AVAIL, ...c.stats].map(s => [s.k, s]))])), MSTATS = new Map(MATCH.map(s => [s.k, s]));
  const ids = () => ALL.map(c => c.id);
  const statOf = path => { const i = path.indexOf('.'), a = path.slice(0, i), k = path.slice(i + 1); return a === 'match' ? MSTATS.get(k) : STATS.get(a)?.get(k); };
  const tidy = v => Math.round(v * 1e6) / 1e6;         // no 0.30000000000000004 in a Config
  function fit(s, v) {                 // a value as its stat allows it, or undefined: not a value for it at all
    if (s.type === 'bool') return typeof v === 'boolean' ? v : undefined;
    if (typeof v !== 'number' || !Number.isFinite(v)) return undefined;
    const x = Math.min(s.max, Math.max(s.min, s.type === 'int' ? Math.round(v) : v));
    return tidy(x);
  }
  /** @returns {Config} */
  function defaults() {
    const cards = {}, match = {};
    for (const [id, m] of STATS) { cards[id] = {}; for (const s of m.values()) cards[id][s.k] = s.def; }
    for (const s of MATCH) match[s.k] = s.def;
    return {schema: SCHEMA, name: 'Standard Balance', match, cards};
  }
  /** @returns {{cfg: Config, problems: string[]}} */
  function clean(x) {
    const cfg = defaults(), problems = [];
    if (!x || typeof x !== 'object' || Array.isArray(x)) return {cfg, problems: ['This isn\u2019t a balance configuration.']};
    if (typeof x.name === 'string' && x.name.trim()) cfg.name = x.name.trim().slice(0, 60);
    const take = (from, to, stats, where) => {
      if (from == null) return;
      if (typeof from !== 'object') { problems.push(`${where}: not a list of settings`); return; }
      for (const k of Object.keys(from)) {
        const s = stats.get(k);
        if (!s) { problems.push(`${where}.${k}: unknown, left out`); continue; }
        const v = fit(s, from[k]);
        if (v === undefined) problems.push(`${where}.${k}: ${JSON.stringify(from[k])} isn\u2019t ${s.type === 'bool' ? 'true or false' : 'a number'}, so it stays ${s.def}`);
        else { if (v !== from[k] && Math.abs(v - from[k]) > 1e-6) problems.push(`${where}.${k}: ${from[k]} is outside ${s.min} to ${s.max}, so it is ${v}`); to[k] = v; }
      }
    };
    take(x.match, cfg.match, MSTATS, 'match');
    if (x.cards && typeof x.cards === 'object') for (const id of Object.keys(x.cards)) {
      if (STATS.has(id)) take(x.cards[id], cfg.cards[id], STATS.get(id), id); else problems.push(`${id}: no such construct, left out`);
    }
    return {cfg, problems};
  }
  const get = (cfg, path) => { const i = path.indexOf('.'), a = path.slice(0, i), k = path.slice(i + 1); return a === 'match' ? cfg.match[k] : cfg.cards[a] && cfg.cards[a][k]; };
  const set = (cfg, path, v) => { const i = path.indexOf('.'), a = path.slice(0, i), k = path.slice(i + 1), s = statOf(path), x = s && fit(s, v); if (x === undefined) return false; (a === 'match' ? cfg.match : cfg.cards[a])[k] = x; return true; };
  const paths = () => [...MATCH.map(s => 'match.' + s.k), ...ALL.flatMap(c => [...STATS.get(c.id).keys()].map(k => c.id + '.' + k))];
  /** What differs between two Configs: [{path, from, to}] */
  const diff = (a, b) => paths().map(path => ({path, from: get(a, path), to: get(b, path)})).filter(d => d.from !== d.to);
  // As the server keeps a path it has no underscore in it ('kineticwall.hp'): it takes only letters and digits there. wire: a path so; unwire: back
  const NOBAR = new Map(ALL.map(c => [c.id.replace(/_/g, ''), c.id])), wire = path => path.replace(/_/g, ''), unwire = path => { const i = path.indexOf('.'), id = NOBAR.get(path.slice(0, i)); return id ? id + path.slice(i) : path; };
  // Which game a pack was made for. Everything published, saved or tried before the eight classes (2026-12-28) was for other constructs, and even what has the same name still was tuned against them:
  // a pack without this mark, or with an older one, is not for this game (ours), and the numbers built in are played instead
  const ERA = 2, ours = p => !!p && typeof p === 'object' && (p['match.era'] >= ERA || !Object.keys(p).length);
  /** A Config as only what differs from the defaults: {'spear.hp': 60, 'match.era': 2} — small enough to send in a duel */
  const pack = cfg => Object.fromEntries([...diff(defaults(), cfg).map(d => [wire(d.path), d.to]), ['match.era', ERA]]);
  function unpack(p, name) {
    const cfg = defaults(); if (name) cfg.name = name;
    if (p && typeof p === 'object') for (const k of Object.keys(p)) set(cfg, unwire(k), p[k]);
    return cfg;
  }
  /** What came from the server ({pack, name}) as a Config: the numbers built in, if it was made for the game of before */
  const heard = r => r && ours(r.pack) ? unpack(r.pack, r.name) : defaults();
  // A short name for what a Config holds (not for how it's called): the same numbers, the same name
  function hash(cfg) {
    let h = 0x811c9dc5;
    for (const path of paths()) { const t = path + '=' + get(cfg, path) + ';'; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193); } }
    return (h >>> 0).toString(36);
  }

  // ---- levels ----
  // A card has no top level: past 4 each level adds what level 4 did. most: a size stops growing there.
  const curve = (u, lv) => lv <= 1 ? 1 : lv <= 4 ? 1 + u[lv - 2] / 100 : 1 + (u[2] + (lv - 4) * (u[2] - u[1])) / 100;
  const stage = (m, lv) => (lv >= m.evo1 ? 1 : 0) + (lv >= m.evo2 ? 1 : 0) + (lv >= m.evo3 ? 1 : 0);   // how often a basic of this level has evolved (m: a Config's match, or the fight's C)
  const evolved = (cfg, id, s, lv) => (FORMK[numOf(id)] ? !(s.to === 'lv' && s.k === 'width') : cfg.match.evoAll && !['units', 'arena', '%'].includes(s.unit)) ? 1 + stage(cfg.match, lv) * cfg.match.evoUp / 100 : 1;   // what that makes of its damage and its health (not of how wide a reflector is)
  const upsOf = (v, k) => [v[k + 'Up2'], v[k + 'Up3'], v[k + 'Up4']];
  // Whole numbers grow to whole numbers; one given with decimals keeps two of them.
  // A size (what has a most) grows from the level its card starts at: an 8 Ball comes as wide as it is written here, not seven levels wider.
  const grown = (v, s, lv, start = 1, evo = 1) => { const size = s.to === 'lv' && v.most != null, q = Number.isInteger(v[s.k]) ? 1 : 100, x = Math.max(0, Math.round(v[s.k] * curve(upsOf(v, s.k), size ? lv - start + 1 : lv) * evo * q) / q), top = size ? v.most : Infinity; return Math.min(x, Math.max(top, v[s.k])); };
  /** What a construct's growing stats come to at a level: [{k, label, unit, base, value}] */
  const at = (cfg, id, lv) => { const v = cfg.cards[numOf(id)]; return BY.get(id).stats.filter(s => s.grows).map(s => ({k: s.k, label: s.label, unit: s.unit, base: v[s.k], value: grown(v, s, lv, rarityOf(id).start, evolved(cfg, id, s, lv))})); };

  // ---- between levels ----
  // The formulas that go by the difference between two levels (gap: how many levels the other thing is above this one; below it, the gap is less than
  // nothing and works in this one's favour). Every answer stays inside sensible limits, however wide the gap. The fight and the Balance Lab both use these.
  const RULES = {
    share: (K, gap, min) => Math.min(1, Math.max(min, K.cost + K.costLd * gap)),          // the share of its health a bomb's hit, or a hand's throw, takes
    eat: (secs, per, gap, min) => Math.max(min, secs + per * gap),                         // seconds a crawler takes over a meal
    pull: (K, lv, gap, start = 1) => Math.min(K.strengthMost, Math.max(K.strengthMin, K.strength + K.strengthUp * Math.max(0, lv - start) - K.strengthLd * gap))   // an 8 Ball's strength against something (start: the level its card starts at)
  };
  /** What those come to for a construct of a level: [{label, unit, at(gap)}] */
  function gaps(cfg, id, lv = 1) {
    const v = cfg.cards[id], m = cfg.match, pct = {cost: v.cost / 100, costLd: v.costLd / 100};
    if (id === 'ball' || id === 'hand') return [{label: BY.get(id).stats.find(s => s.k === 'cost').label, unit: '%', at: g => 100 * RULES.share(pct, g, m.costMin / 100)}];
    if (id === 'crawler') return ['feed', 'gnaw', 'sip', 'chew'].map(k => ({label: BY.get(id).stats.find(s => s.k === k).label, unit: 's', at: g => RULES.eat(v[k], v.eatLd, g, m.eatMin)}));
    if (id === 'well') return [{label: 'Pull strength', unit: '', at: g => RULES.pull(v, lv, g, rarityOf(id).start)}];
    return [];
  }

  // ---- into the fight ----
  // CARDS and C are changed where they stand: the fight holds on to them. A growing stat is a list with every level in it (CARDS.spear.lv[0]: level 1).
  function build(cfg, CARDS, C) {
    for (const c of ALL) {
      const v = cfg.cards[c.id], K = CARDS[c.id] || (CARDS[c.id] = {}), {stats, ...who} = c;
      Object.assign(K, who, FIXED[c.id] || {}, {on: v.on !== false, start: rarityOf(c.id).start});
      for (const s of c.stats) {
        if (s.up) continue;
        const x = s.pct ? v[s.k] / 100 : v[s.k];
        if (s.grows) { const list = Array.from({length: MAXLV}, (_, i) => grown(v, s, i + 1, K.start, evolved(cfg, c.id, s, i + 1))); K[s.to || s.k] = list; if (s.also) K[s.also] = list; if (s.to && s.to !== s.k) K[s.k] = x; }
        else K[s.to || s.k] = x;
        if (s.c && C) C[s.c] = x;
      }
    }
    for (const b of BASICS) if (!b.own) { const {stats, ...who} = b, F = CARDS[b.kind]; CARDS[b.id] = Object.assign(CARDS[b.id] || {}, F, who); }   // one that is an older construct: that one's numbers, its own name and class
    for (const s of MATCH) if (C) { const x = s.pct ? cfg.match[s.k] / 100 : cfg.match[s.k]; C[s.c || s.k] = x; }
    return CARDS;
  }
  return {SCHEMA, MAXLV, GROUPS, RARITIES, rarityOf, CONSTRUCTS, BASICS, LIST, numOf, stage, MATCH, AVAIL, ids, of: id => BY.get(id), stats: id => id === 'match' ? MATCH : [...STATS.get(id).values()], statOf, fit, defaults, clean, get, set, paths, diff, wire, unwire, ERA, ours, heard, pack, unpack, hash, at, RULES, gaps, build};
})();
