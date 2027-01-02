// Bad Chemistry's balance: every number that decides how strong, fast, long or costly a construct is, in this one file.
// The fight (index.html), the card texts, the live duels and the Balance Lab (balance-lab/) all read it, so no number is kept twice.
//
//   LFBalance.CONSTRUCTS   the constructs, in the order they are shown. Each: {id, name, rarity, type, ..., stats: [Stat]}
//   LFBalance.RARITIES     the rarities: the level a card starts at, how many levels an upgrade gives, how rare it is
//   LFBalance.MATCH        the match's own settings: [Stat]
//   LFBalance.defaults()   a whole Config with the values below
//   LFBalance.clean(x)     any object -> {cfg, problems}: a whole Config with only known keys, the right types and values inside their limits
//   LFBalance.build(cfg, CARDS, C)   writes a Config into the fight's tables, in place
//   LFBalance.at(cfg, id, level)     what a construct's level-scaled stats come to at a level
//   LFBalance.diff(a, b), pack(cfg), unpack(p), hash(cfg)   comparing, sending and naming Configs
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
  const GROUPS = {basics: 'Basics', life: 'Lifetimes', move: 'Movement', ability: 'Ability', react: 'Reactions', level: 'Level scaling', feel: 'Fine tuning'};

  // ---- the rarities ----
  // From the commonest to the rarest. start: the level its cards come at (the owner's, 2026-12-18). A level is worth the same on any card: a level 12 Laser Cannon grew as much as a level 12 wall.
  // One pace for every card (the owner, 2027-01-01: "make sure that the progression of card levels is the same throughout all cards along with the player"): an upgrade is one level, whatever
  //   the rarity. Until then it gave 1, 3, 5 or 10, so nobody's cards could be level with each other: a level 16 player's Hyper was at 10 or at 20.
  // worth: how many Standard cards one of its cards stands for: how much rarer it is in a specimen case (LF_CONFIG.cases), what it costs in the daily
  //   deals, how many recipes of atoms stand in for one, and how many fewer of them a level takes (js/core/rarity.js: need).
  // need: the Standard cards for the way from level 1 to 2, 2 to 3...: past the end each level takes as many more as the last one did (30, 40...). A rarer card takes as many as come to the same
  //   worth, and never less than one: from level 12 to 13 it is 100 of a Standard, 17 of a Variant, 4 of a Prime, 1 of a Hyper. (From 2026-12-22 it was this list for every rarity, counted from the level it starts at.)
  // col, rgb: its colour on cards, words and light. secret: never said in words, only as ???.
  // The first Hyper is the Gravity 8 Ball (the owner, 2026-12-18; it was a Prime until then). Secret is Construct X's: its start is the Hyper's until the owner decides.
  const NEED = [2, 4, 10, 20];
  const RARITIES = {
    Standard: {name: 'Standard', rank: 0, start: 1, worth: 1, need: NEED, col: '#f3f6ff', rgb: '226,236,255'},
    Variant: {name: 'Variant', rank: 1, start: 3, worth: 6, need: NEED, col: '#1fa8ff', rgb: '48,172,255'},
    Prime: {name: 'Prime', rank: 2, start: 7, worth: 25, need: NEED, col: '#ffd21f', rgb: '255,212,48'},
    Hyper: {name: 'Hyper', rank: 3, start: 10, worth: 100, need: NEED, col: '#ff4fb5', rgb: '255,84,186'},
    Secret: {name: '???', rank: 4, start: 10, worth: 100, need: NEED, col: '#b06bff', rgb: '176,107,255', secret: true}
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
  /** @type {Construct[]} */
  const CONSTRUCTS = [
    {id: 'spear', name: 'Salt Ninja Star', short: 'Salt Star', also: 'Salt Shuriken', formula: 'NaCl', need: {Na: 1, Cl: 1}, stat: 'Damage', rarity: 'Standard', type: 'Projectile', stats: [
      ...health(50, 'what a wall or crawler can take off it before it shatters'),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      cool(12), ...lives(10, -20),
      onoff('react', 'full', 'Full damage however hurt it is', true, 'one that broke through something still hits as hard. Off: it hits with the health it has left'),
      burns(false),
      st('move', 'speed', 'Speed', 0.21, 0.02, 1.5, 0.005, 'arena/s', 'arena heights a second', {c: 'shotSpeed'}),
      st('feel', 'r', 'Hit radius', 7, 2, 40, 0.5, 'units', 'the arena is 400 wide', {c: 'shotR'})]},

    {id: 'wall', name: 'Silica Wall', short: 'Wall', also: 'Silica Wall', formula: 'SiO₂', need: {Si: 1, O: 2}, stat: 'Health', rarity: 'Standard', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health', 100, 1, 5000, 1, '', '', [15, 30, 50], {also: 'lv'}),
      cool(14), ...lives(null, 14),
      burns(false),
      st('ability', 'w', 'Width', 0.2, 0.05, 0.6, 0.01, 'arena', 'share of the arena\u2019s width', {c: 'wallW'}),
      st('react', 'laserK', 'Laser damage taken', 0.5, 0, 5, 0.05, '×', 'on top of what a laser does to structures')]},

    {id: 'crawler', name: 'Acid Crawler', short: 'Crawler', also: 'Crawler', formula: 'HF', need: {H: 1, F: 1}, stat: 'Blast', rarity: 'Standard', type: 'Specimen', stats: [
      ...health(50),
      ...grows('basics', 'boom', 'Damage when full', 60, 0, 5000, 1, '', 'at the far end, or bursting', [10, 20, 33.3333], {to: 'lv'}),
      st('basics', 'bite', 'Damage when empty', 10, 0, 5000, 1, '', 'at the far end'),
      cool(20), ...lives(5, -20),
      st('move', 'speed', 'Speed', 0.085, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Climbing onto a wall', 0.45, 0.05, 5, 0.05, 's'),
      // One pace for all it eats, in health a second (the owner, 2026-12-30: "instead of having separate times for each individual thing, his ability is eating health per second"; until then
      // a wall, a cannon and a battery took 3 s, a hand and a mushroom 1.2 s). It grows as a wall's health does, so a wall of its own level takes it 3 s at any level
      ...grows('ability', 'eat', 'Eats', 33, 1, 5000, 1, 'health/s', 'whatever it is eating, when both are the same level', [15, 30, 50]),
      st('ability', 'eatGap', 'Per level of difference, it eats', 2, 0, 30, 0.5, '% slower', 'on higher level food, which has more health too; as much faster on lower', {pct: true}),
      st('ability', 'meal', 'What a hand, cannon or mushroom fills', 0.5, 0, 1, 0.05, 'full', 'eaten whole; a whole wall fills it up'),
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
      ...grows('basics', 'dmg', 'Damage', 20, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      cool(8), ...lives(10, -20),
      st('move', 'speed', 'Speed', 1.1, 0.1, 5, 0.05, '× star'),
      st('ability', 'cost', 'Health a hit takes', 33, 1, 100, 0.5, '%', 'on a thing of its own level, or the arena\u2019s edge', {pct: true}),
      st('ability', 'costLd', 'Per level of difference', 3.5, 0, 50, 0.1, '%', 'more off a higher level thing, less off a lower', {pct: true}),
      st('ability', 'bounce', 'A bounce does', 1, 0, 5, 0.05, '× its damage', 'to whatever it comes off, every time: walls, mirrors, disco balls, 8 Balls, shields, batteries and cannons. 0: none. Going off always does all of it'),
      onoff('ability', 'bounceOwn', 'A bounce hurts your own things too', true, 'on its way back. Off: only the other side’s'),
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
      st('react', 'kObject', 'Damage to objects', 3, 0, 20, 0.1, '×', 'the 8 Ball, batteries (a mirror has its own)'),
      onoff('react', 'hitCell', 'Hits batteries', true, 'off: its beam passes over them'),
      onoff('react', 'ownCell', 'Hits its own side\u2019s batteries', false, 'a cannon stands by its own battery, so most shots across it would break it'),
      burns(false),
      st('react', 'kSpecimen', 'Damage to specimens', 3, 0, 20, 0.1, '×', 'crawlers, water bears, croakers, bunnies'),
      st('react', 'kStructure', 'Damage to structures', 2, 0, 20, 0.1, '×', 'walls, cannons, rubber hands (a wall resists on top)'),
      st('react', 'kProjectile', 'Damage to projectiles', 4, 0, 20, 0.1, '×', 'not in the almanac: as before'),
      st('feel', 'width', 'Beam width', 14, 2, 80, 1, 'units'),
      st('feel', 'legs', 'Most mirrors it turns off', 24, 1, 40, 1, '', '', {type: 'int'})]},

    {id: 'mirror', name: 'Mirror', short: 'Mirror', also: 'Mirror', formula: 'Ag', need: {Ag: 1}, stat: 'Width', rarity: 'Standard', type: 'Object', stats: [
      ...health(65),
      cool(12), ...lives(null, 5),
      burns(false),
      ...grows('ability', 'width', 'Width', 70, 15, 300, 1, 'units', '', [8.5714, 17.1429, 28.5714], {to: 'lv'}),
      st('level', 'most', 'Width stops growing at', 120, 15, 360, 1, 'units'),
      st('ability', 'turn', 'Turns either way', 90, 0, 90, 1, '°'),
      onoff('ability', 'lock', 'A beam locks it', true, 'once a beam has turned off it, it can\u2019t be turned any more. Off: it still can, if you haven\u2019t turned it yet'),
      st('react', 'laserK', 'Light damage taken', 0.3, 0, 5, 0.05, '×', 'of what the beam does to a player, for a whole beam')]},

    {id: 'bear', name: 'Water Bear', short: 'Bear', also: 'Water Bear', formula: 'H₂O', need: {H: 2, O: 1}, stat: 'Trail', rarity: 'Standard', type: 'Specimen', stats: [
      ...health(65),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', 'when it walks into the other player\u2019s end', STEADY),
      cool(18), ...lives(12, 14, 'how long it walks (blank in the almanac: as before)'),
      st('move', 'speed', 'Speed', 0.075, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Speed over a wall', 0.55, 0.05, 2, 0.05, '×'),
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
      onoff('ability', 'eatTail', 'Eats Springtails', false, 'waiting or in the air. Off since 2027-01-01: a Springtail is a projectile again, and it leaves those alone'),
      onoff('ability', 'eatBunny', 'Eats Molten Kangaroos', true, 'on the floor: its tongue goes under one in the air. They are specimens too. Off: it goes past them'),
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

    {id: 'fungus', name: 'Foxfire Fungus', short: 'Fungus', also: 'Foxfire, mushroom, mycelium', formula: 'C₂H₂O₄', need: {C: 2, H: 2, O: 4}, stat: 'Spread', rarity: 'Variant', type: 'Object', stats: [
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

    // The owner, 2026-12-29: "This is a specimen card that when it eats a wall it leaves a spore and mycelium starts to spread". The rest here (its numbers, that it eats only walls, walks on
    // to the next one, and what it does at the far end) is a first go at it. Its mycelium is the Foxfire Fungus's: how it slows and wears things down is set there
    {id: 'strider', name: 'Spore Strider', short: 'Strider', also: 'Spore Strider, walking mushroom, spore, mycelium', formula: 'C₄H₄O₄', need: {C: 4, H: 4, O: 4}, stat: 'Damage', rarity: 'Variant', type: 'Specimen', stats: [
      ...health(45),
      ...grows('basics', 'hit', 'Damage', 20, 0, 5000, 1, '', 'at the far end', STEADY, {to: 'lv'}),
      cool(22), ...lives(5, 20, 'it finishes the wall it is eating first'),
      st('move', 'speed', 'Speed', 0.1, 0.01, 0.6, 0.005, 'arena/s'),
      st('move', 'climb', 'Before it starts to eat', 0.35, 0.05, 5, 0.05, 's', 'once it has reached a wall'),
      st('ability', 'feed', 'Eating a wall', 3, 0.5, 20, 0.1, 's', 'when both are the same level. It eats nothing else, and walks round everything else'),
      st('ability', 'eatLd', 'Eating, per level of difference', 0.2, 0, 3, 0.05, 's', 'longer for higher level food, shorter for lower'),
      onoff('ability', 'goesOn', 'Walks on once it has eaten', true, 'to the next wall, or their end. Off: it is spent on the first wall it eats'),
      onoff('ability', 'spore', 'Leaves a spore where the wall stood', true, 'and mycelium spreads from it. Off: it only eats'),
      ...grows('ability', 'seedHp', 'The spore’s health', 30, 1, 5000, 1, '', 'killed, its mycelium dies with it', STEADY),
      st('ability', 'seedLife', 'The spore lives', 40, 1, 180, 0.5, 's', 'then it withers, and its mycelium with it'),
      st('ability', 'seedGrow', 'Its mycelium creeps out at', 0.01, 0, 0.2, 0.0001, '', 'thousandths of the arena’s length a second. A Foxfire Fungus’s: 14', {show: 1000}),
      st('ability', 'seedReach', 'How far it spreads', 18, 1, 400, 1, '% of the arena', 'from the spore', {pct: true}),
      onoff('react', 'home', 'At home in mycelium', true, 'theirs neither slows it nor wears it down'),
      burns(true),
      st('feel', 'size', 'Hit radius', 11, 4, 40, 0.5, 'units'),
      st('feel', 'tall', 'How tall it stands', 28, 14, 90, 1, 'units', 'its looks only: the arena is 400 wide'),
      st('feel', 'seed', 'How big its spore grows', 23, 10, 80, 1, 'units', 'its looks only'),
      st('feel', 'aim', 'Widest aim', 60, 5, 90, 1, '°')]},

    {id: 'tree', name: 'Tree Wall', short: 'Tree', also: 'Living wall', formula: 'C₆H₁₀O₅', need: {C: 6, H: 10, O: 5}, stat: 'Health', rarity: 'Hyper', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health, mature', 240, 1, 9000, 1, '', 'once it is fully grown', [15, 30, 50], {also: 'lv'}),
      st('basics', 'young', 'Health as a sapling', 25, 1, 100, 1, '%', 'of that: it gets the rest as it grows', {pct: true}),
      cool(40), ...lives(null, 75, 'then it withers'),
      onoff('basics', 'many', 'Several at once', true, 'off: one a side at a time'),
      st('ability', 'grow', 'Grows up in', 18, 0.5, 120, 0.5, 's', 'left alone, with no water'),
      ...grows('ability', 'regen', 'Regeneration, mature', 2, 0, 500, 0.1, 'health/s', 'it never stops', [15, 30, 50]),
      st('ability', 'w0', 'Width as a sapling', 0.14, 0.05, 1, 0.01, 'arena', 'a Silica Wall is 0.2'),
      st('ability', 'w1', 'Width, mature', 0.36, 0.05, 1, 0.01, 'arena'),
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
    {id: 'slime', name: 'Sentient Slime', short: 'Slime', also: 'Slime', formula: 'C₃H₃NaO₂', need: {C: 3, H: 3, Na: 1, O: 2}, stat: 'Damage', rarity: 'Variant', type: 'Projectile', stats: [
      ...health(42, 'before it has eaten'),
      ...grows('basics', 'dmg', 'Damage', 38, 0, 5000, 1, '', 'before it has eaten', STEADY, {to: 'lv'}),
      cool(16), ...lives(10, -20),
      st('ability', 'grow', 'Stronger with each meal', 2, 1, 10, 0.05, '×', 'its damage and its health, for every construct of theirs it breaks, however little that had left'),
      st('ability', 'meals', 'Grows for this many meals', 0, 0, 50, 1, '', '0: there is no end to it', {type: 'int'}),
      onoff('ability', 'heal', 'A meal fills its health', true, 'off: it goes on with what the fight left it, times its growth'),
      st('ability', 'swell', 'Bigger with each meal', 0.3, 0, 2, 0.05, '×', 'of the size it starts at, added each time'),
      st('ability', 'big', 'Never bigger than', 2.4, 1, 8, 0.1, '×', 'the size it starts at'),
      burns(false),
      st('move', 'speed', 'Speed', 0.85, 0.1, 5, 0.05, '×', 'of a star’s'),
      st('feel', 'r', 'Hit radius', 9, 2, 40, 0.5, 'units', 'before it has eaten')]},
    // The springtail: a quick, weak shot, from anywhere, and back twice as soon from mycelium (the owner, 2027-01-01: "able to be placed on things other than mycelium... its normal cooldown is 9, but then it's halved when it's placed on mycelium.
    // So there's kind of like synergy there"; until then only on mycelium). A Projectile again since that day too ("let's call the springtail a projectile"; a special one and a Specimen from 2026-12-30).
    // cd is the one on mycelium, as it always was, so what the owner had published for it (4.5) still means the same; anywhere else it is cdOff times that: 9
    {id: 'springtail', name: 'Springtail', short: 'Springtail', also: 'Springtail', formula: 'C₃H₈O₃', need: {C: 3, H: 8, O: 3}, stat: 'Damage', rarity: 'Variant', type: 'Projectile', stats: [
      ...health(20),
      ...grows('basics', 'dmg', 'Damage', 24, 0, 5000, 1, '', '', STEADY, {to: 'lv'}),
      st('basics', 'cd', 'Cooldown on mycelium', 4.5, 0.5, 120, 0.5, 's', 'placed on mycelium. Before the Match page\u2019s multipliers: all cooldowns, then the start\u2019s or the late one'),
      st('basics', 'cdOff', 'Cooldown anywhere else', 2, 1, 10, 0.1, '×', 'of the one on mycelium: 2 makes 4.5 s into 9. 1: the same everywhere'),
      ...lives(10, -20),
      onoff('ability', 'myc', 'Only on mycelium', false, 'on: it can\u2019t be placed anywhere else'),
      onoff('ability', 'own', 'Only your own mycelium counts', false, 'off: the other side’s will do as well, wherever it has crept onto your half'),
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
    // The Lightning Arc (the owner, 2026-12-29: "fast", "the same curving mechanisms as the salt shuriken", "when it hits things, it scatters and it can travel through objects that are connected in a radius"). The numbers are Claude's first guesses
    {id: 'arc', name: 'Lightning Arc', short: 'Arc', also: 'Lightning Arc', formula: 'O₃', need: {O: 3}, stat: 'Damage', rarity: 'Prime', type: 'Projectile', stats: [
      ...health(30, 'only while it waits, or against a beam: it ends on the first thing it hits'),
      ...grows('basics', 'dmg', 'Damage', 36, 0, 5000, 1, '', 'to what it hits first', STEADY, {to: 'lv'}),
      cool(18), ...lives(10, -20),
      onoff('ability', 'scatter', 'Scatters when it hits', true, 'its lightning jumps to everything of theirs close by, and on from each of those. Off: it only hurts what it hits'),
      st('ability', 'jump', 'Jumps this far', 70, 5, 400, 1, 'units', 'from the edge of one thing to the edge of the next; the arena is 400 wide'),
      st('ability', 'hops', 'Jumps on', 3, 1, 20, 1, 'times', 'from the thing it hit to the ones round it is the first', {type: 'int'}),
      st('ability', 'fall', 'Damage after each jump', 0.7, 0, 1, 0.05, '×', 'of the one before it: 100, 70, 49, 34%'),
      onoff('ability', 'edges', 'Scatters off their end and the sides too', true, 'off: only when it hits a construct'),
      onoff('ability', 'player', 'Can jump to the player', false, 'to one whose end is within a jump of something it struck. Off: only a straight hit, or ionized water, hurts the player'),
      burns(false),
      onoff('react', 'grab', 'A Rubber Hand can catch it', false, 'and throw it back. Off: it flies on past the hand, as past one that is busy. Its jumps still strike the hand'),
      onoff('react', 'water', 'Charges ionized water', true, 'it goes into the water it touches, as a battery’s discharge does. How far that reaches and jumps are the battery’s settings'),
      st('react', 'waterK', 'Its damage through water', 1, 0, 10, 0.05, '×', 'of its damage, to everything the water reaches and a player whose end it gets to. A battery destroys things outright'),
      onoff('react', 'waterOwn', 'Through water it hurts your own things too', true, 'as a battery’s discharge does'),
      onoff('react', 'waterEnds', 'The water takes all of it', true, 'off: it flies on'),
      st('move', 'speed', 'Speed', 2.6, 0.1, 6, 0.05, '×', 'of a star’s; it curves as a star does'),
      st('feel', 'r', 'Hit radius', 7.5, 2, 40, 0.5, 'units'),
      st('feel', 'hop', 'Each bounce is this long', 72, 20, 300, 1, 'units', 'looks only, as the five below: it hits all along its way. Its first two are shorter'),
      st('feel', 'high', 'Bounces this high', 24, 0, 120, 1, 'units'),
      st('feel', 'zig', 'Zigzags this far', 12, 0, 40, 0.5, 'units', 'it comes down this far to one side of its way, then to the other. 0: in a line'),
      st('feel', 'lean', 'Bounces bow out', 0, 0, 3, 0.05, '× their height', 'left and right in turn, which rounds its corners. 0: straight from one to the next'),
      st('feel', 'tail', 'Bounces it still shows', 1.8, 0.3, 6, 0.1, '', 'behind it, going out'),
      st('feel', 'thick', 'Thickness', 1, 0.2, 4, 0.05, '×')]},
    // The Duplicator: whatever passes through its hologram, from either side and whoever's it is, comes out as two (the owner, 2026-12-21). Each copy is made out of its own health
    // The Thorn Bulb (the owner, 2026-12-29: "Let this one curve and bounce off walls until it collides with something", "Maximum 3 wall bounces", "it grows the more it's on the field. So if you throw it farther back, it grows bigger... it starts small and it swells and grows up as it crosses the arena, does more damage the
    // longer it's on the field"). The numbers are Claude's first guesses: thrown from the middle line it is about a star's worth, from the very back a good half more
    {id: 'bulb', name: 'Thorn Bulb', short: 'Bulb', also: 'Thorn Bulb, thornvine', formula: 'C₂H₄', need: {C: 2, H: 4}, stat: 'Damage', rarity: 'Variant', type: 'Projectile', stats: [
      ...health(20, 'as it leaves the hand: what a hit of theirs has to get through'),
      ...grows('basics', 'dmg', 'Damage', 20, 0, 5000, 1, '', 'as it leaves the hand, before it has grown', STEADY, {to: 'lv'}),
      cool(16), ...lives(10, -20),
      st('ability', 'peak', 'Full grown, it hits', 4, 1, 20, 0.1, '×', 'as hard as it left the hand. It gets there evenly, with every step it flies'),
      st('ability', 'full', 'Full grown after', 0.9, 0.05, 5, 0.05, '×', 'the length of the arena, flown. From the middle line to their end is about 0.47, from the very back about 0.93'),
      onoff('ability', 'hpOn', 'Its health grows too', true, 'off: it only hits harder'),
      st('ability', 'big', 'Size when full grown', 3.2, 1, 8, 0.1, '×', 'of the size it starts at, and it hits that much wider'),
      onoff('ability', 'through', 'Goes on through what it breaks', false, 'as a star does, as long as it has health left. Off: it bursts on the first thing it hits'),
      onoff('ability', 'wait', 'Grows while it waits too', false, 'off: only in flight. On: it swells where you placed it as well, before you throw it'),
      st('ability', 'waitT', 'Waiting, full grown after', 12, 0.5, 120, 0.5, 's', 'only with the switch above on'),
      burns(true),
      st('move', 'speed', 'Speed', 0.85, 0.1, 5, 0.05, '×', 'of a star’s; it curves as a star does'),
      onoff('move', 'sides', 'Comes off the arena’s sides', true, 'and flies on, still growing. Off: it bursts on the first one it reaches'),
      st('move', 'bounces', 'At most this many times', 3, 0, 20, 1, '', 'the next side it reaches, it bursts on. A Rubber Hand’s throw starts the count again'),
      st('feel', 'hop', 'It bounces this high', 0.9, 0, 4, 0.05, '×', 'of its size, as it rolls. Only how it looks: it still hits whatever is in its way. 0: it rolls flat along the floor'),
      st('feel', 'hopT', 'A bounce takes', 0.44, 0.15, 2, 0.01, 's', 'a little less while it is small, more full grown. Only how it looks'),
      st('feel', 'r', 'Hit radius', 7, 2, 40, 0.5, 'units', 'before it has grown')]},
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
      onoff('ability', 'one', 'A pack of Cyber Piranhas costs as one', true, 'each piranha of it costs its share of a copy. Off: every one costs a whole copy'),
      onoff('ability', 'shots', 'Copies what is thrown', true, 'stars, bombs, slimes, crayons, springtails, kangaroos, lightning arcs, thorn bulbs, waves'),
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
      onoff('ability', 'shots', 'Thrown things put it on', true, 'stars, bombs, slimes, crayons, springtails, kangaroos, lightning arcs, thorn bulbs, waves'),
      onoff('ability', 'walkers', 'Walkers put it on', true, 'crawlers, water bears, a leaping croaker'),
      onoff('ability', 'wells', 'Rolling 8 Balls put it on', true),
      onoff('ability', 'both', 'Either side can put it on', false, 'on: the first thing to touch it takes it, theirs too'),
      onoff('ability', 'drop', 'It drops when what wears it is gone', true, 'where that was, for the next one. Off: it goes with it. At the far end it always goes'),
      st('react', 'gnaw', 'A crawler\u2019s acid eats', 12, 0, 500, 1, 'a second', 'of the shield, when it tries to eat something inside')]},
    // The Molten Kangaroo (a bunny till 2027-01-01, the owner; its id still is, so saves, duels and packs go on): hops over everything and lands in fire (the owner, 2026-12-22: a hopping pattern, every hop the same distance, causing fire; how far you slide moves where the hops land).
    // What it does over its three landings is about a star and a half's damage, round each of them
    {id: 'bunny', name: 'Molten Kangaroo', short: 'Kangaroo', also: 'Kangaroo', formula: 'Na₂SiO₃', need: {Na: 2, Si: 1, O: 3}, stat: 'Damage', rarity: 'Standard', type: 'Specimen', stats: [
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
      st('ability', 'ringR', 'That circle is this wide', 30, 10, 100, 1, 'units', 'from it out to the flames'),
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
      st('feel', 'r', 'Hit radius', 13, 3, 40, 0.5, 'units')]},
    // The Brick Wall (the owner, 2027-01-01: "replace the water wall with this. And how I want it, instead of the whole wall having a whole HP, let's have each individual brick have a certain amount of HP. So each brick has
    // its own HP"). It took the Tide Wall's place, and who had that has it: its rarity, its clearance and its width, and the cooldown and endless lifetime the owner had tuned for it. Its name, its health and its
    // recipe (sodium disilicate, the glaze fired onto coloured bricks) are Claude's: a brick is good for one star of its own level
    {id: 'brick', name: 'Brick Wall', short: 'Bricks', also: 'Brick Wall, bricks, toy bricks, blocks, tide wall', formula: 'Na₂Si₂O₅', need: {Na: 2, Si: 2, O: 5}, stat: 'Health', rarity: 'Variant', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health of a brick', 50, 1, 5000, 1, '', 'each has this much of its own', [15, 30, 50], {also: 'lv'}),
      cool(7), ...lives(null, -14),
      burns(false),
      st('ability', 'parts', 'Bricks', 4, 1, 8, 1, '', 'side by side, each with its own health: one that breaks leaves a gap, and the others stand on', {type: 'int'}),
      st('ability', 'w', 'Width', 0.3, 0.05, 0.75, 0.01, 'arena', 'all its bricks together: share of the arena’s width'),
      onoff('ability', 'both', 'A hit on a joint hurts both bricks', false, 'off: a hit only ever hurts the one brick it lands on. On: every brick a thrown thing touches takes all of it'),
      onoff('ability', 'run', 'An 8 Ball drags it as one piece', true, 'bricks still locked to each other move together; a gap makes two pieces of it. Off: each brick is dragged by itself'),
      st('react', 'laserK', 'Laser damage taken', 0.5, 0, 5, 0.05, '×', 'on top of what a laser does to structures')]},
    // The Cyber Piranhas (the owner, 2027-01-01: "let's replace the wave projectile with something else, maybe like a multi group projectile", then "I want to be like a pack of piranhas, robot piranhas" and
    // "Cyber piranhas that go through water get 50% speed and 20% increase in damage"). They have the Wave's recipe and place (hydrogen peroxide: what it touches bubbles). What water does is the owner's; the
    // other numbers are Claude's first guesses
    {id: 'piranha', name: 'Cyber Piranhas', short: 'Piranhas', also: 'Cyber Piranhas, robot piranhas, piranha, fish, pack, group', formula: 'H₂O₂', need: {H: 2, O: 2}, stat: 'Damage', rarity: 'Variant', type: 'Projectile', stats: [
      ...health(50, 'shared out evenly over its piranhas'),
      ...grows('basics', 'dmg', 'Damage', 50, 0, 5000, 1, '', 'all its piranhas together, shared out evenly over them', STEADY, {to: 'lv'}),
      cool(16), ...lives(10, -20),
      st('ability', 'parts', 'Piranhas', 5, 1, 9, 1, '', 'each is stopped by itself: what is stopped is gone, the rest swim on', {type: 'int'}),
      st('ability', 'wide', 'Width', 104, 0, 300, 1, 'units', 'from the outermost on one side to the outermost on the other, as they leave; the arena is 400 wide'),
      st('ability', 'deep', 'Arrowhead', 44, -120, 120, 1, 'units', 'how far the outermost swim behind the one in the middle. 0: side by side'),
      st('ability', 'fan', 'Spreads out', 6, 0, 90, 0.5, '°', 'between the ways the two outermost go. 0: they stay as close as they left'),
      onoff('ability', 'hunt', 'They go for what they pass', true, 'something of the other side’s near their way: they turn in and bite it, as many as it takes to break it. Not for walls, Rubber Hands, 8 Balls or Duplicators. Off: each swims straight on'),
      st('ability', 'near', 'From how near', 90, 0, 400, 1, 'units', 'from a piranha to what it goes for; the arena is 400 wide'),
      st('ability', 'turn', 'How fast they turn', 300, 20, 2000, 10, '°/s'),
      burns(false),
      onoff('react', 'wetOn', 'Water speeds them up', true, 'each that goes through water, anyone\u2019s (a puddle), is quicker and bites harder from there on. It counts once'),
      st('react', 'wetSpeed', 'After water, speed', 1.5, 0.2, 5, 0.05, '×', 'of what it was'),
      st('react', 'wetDmg', 'After water, damage', 1.2, 0.2, 10, 0.05, '×', 'of what it was'),
      st('move', 'speed', 'Speed', 1.1, 0.1, 5, 0.05, '×', 'of a star’s'),
      st('feel', 'long', 'Length', 38, 10, 120, 1, 'units', 'of each piranha, nose to tail. Only how it looks: what it hits with is its hit radius'),
      st('feel', 'r', 'Hit radius', 7.5, 2, 40, 0.5, 'units', 'of each piranha')]},
    // The Plasma Wall (the owner, 2026-12-30: "an electric type wall"). Two close together became one wall until 2027-01-01, when the owner asked for arcs between the two instead. The name and the numbers are
    // Claude's first guesses, and so is that the arcs stop things too
    {id: 'plasma', name: 'Plasma Wall', short: 'Plasma', also: 'Plasma Wall, electric wall', formula: 'H₂', need: {H: 2}, stat: 'Health', rarity: 'Prime', type: 'Structure', stats: [
      ...grows('basics', 'hp', 'Health', 70, 1, 5000, 1, '', '', [15, 30, 50], {also: 'lv'}),
      cool(14), ...lives(null, 18),
      // The owner, 2027-01-01: "the laser walls can't be lit on fire"
      onoff('react', 'fireproof', 'Fire can\u2019t light it', true, 'a blast still hurts it, but nothing sets it on fire. Off: a fire on it goes out by itself, as on stone'),
      burns(false, 'only with the switch above off'),
      onoff('ability', 'link', 'Arcs to a Plasma Wall near it', true, 'lightning runs from the one to the other, across the gap. They stay two walls, each with its own health. Off: they stand side by side'),
      st('ability', 'near', 'It arcs to one this close', 56, 0, 400, 1, 'units', 'from the end of one to the nearest of the other; the arena is 400 wide'),
      st('ability', 'wait', 'They arc after', 0.3, 0, 5, 0.05, 's', 'both have stood this long'),
      onoff('ability', 'stops', 'The arcs stop things too', true, 'projectiles and lasers, as the walls do: the wall nearer to the hit takes it. Off: the arcs are only to be seen, and things fly through the gap'),
      st('ability', 'w', 'Width', 0.2, 0.05, 0.6, 0.01, 'arena', 'share of the arena’s width'),
      st('react', 'laserK', 'Laser damage taken', 1, 0, 5, 0.05, '×', 'on top of what a laser does to structures')]}
  ];
  // What the fight needs of a construct that is no balance: drawing, set sizes, the timing of its moves
  const FIXED = {
    ball: {},
    laser: {aim: 180},
    bear: {look: 0.34},
    crawler: {stride: 12, look: 1.15},
    strider: {stride: 1.02},   // how far a cycle of its legs takes it, in its own heights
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
    onoff('basics', 'earlyOn', 'A drawing a moment too early waits', true, 'it is made as soon as its use, or its own cooldown, is back. Off: it is refused'),
    st('basics', 'early', 'How early it may be', 0.5, 0, 5, 0.05, 's', 'before that use is back. Any earlier is refused'),
    st('basics', 'taps', 'Taps to remove a construct', 3, 2, 8, 1, '', 'your own: quick ones, in the same spot', {type: 'int'}),
    st('react', 'robot', 'A hit on the robot itself', 2, 0, 10, 0.1, '×', 'against the wall beside it'),
    st('react', 'sliver', 'Breaks with this much health left', 2, 0, 20, 0.5, '%', 'of its own, or a single point: no construct stands on next to nothing. 0: it stands to the very last', {pct: true}),
    onoff('feel', 'endCount', 'Count down the last five seconds', true, '5, 4, 3, 2, 1 over the arena, with the beep'),
    onoff('feel', 'callLate', 'Announce the late cooldowns', true, '\u201c2\u00d7 cooldown speed\u201d slams over the arena with the horn, then the clock says 2\u00d7. Off: a small line of text'),
    onoff('feel', 'callVoice', '\u201cDouble speed!\u201d', true, 'your announcer calls it as the words land. Only when they say 2\u00d7'),
    onoff('feel', 'warnOn', 'Health bars change colour', true, 'yellow, then red and beating like a heart, both players\u2019. Off: they keep their side\u2019s colour'),
    st('feel', 'warnHalf', 'Yellow from', 50, 0, 100, 1, '%', 'of full health left', {pct: true}),
    st('feel', 'warnLow', 'Red from', 25, 0, 100, 1, '%', 'of full health left', {pct: true}),
    onoff('feel', 'warnEdge', 'Screen edges beat red too', true, 'while your own health is in the red'),
    onoff('feel', 'warnBeat', 'Heartbeat you can hear', true, 'while your own health is in the red: a thump with each beat of the bar'),
    onoff('feel', 'styles', 'Bots have play styles', true, 'each bot is built round a few cards and goes for those: bears, cannons, frogs, mycelium... Off: they all mix their cards alike'),
    st('feel', 'styleK', 'How much they stick to it', 1, 0, 1.5, 0.05, '×', 'how often an attack is one of their own cards. 0: as if off'),
    onoff('level', 'botNear', 'Bots\u2019 cards are near yours', true, 'a ranked bot comes down to the cards in your slots when its clearance\u2019s are higher. It never goes up with them. Off: its clearance alone decides'),
    st('level', 'botAbove', 'Most a bot\u2019s card is above yours', 2, 0, 30, 1, 'levels', 'over the average of your six. With the switch above on', {type: 'int'}),
    onoff('feel', 'botDefend', 'Bots mind their robot', true, 'they leave a drawing to block a shot, throw a star at one they can\u2019t block, or at your charging cannon (or wall its beam off), meet a crayon or a kangaroo with a water bear, and wall up once hurt. Off: they look at each shot once', {c: 'botDefend'}),
    st('feel', 'botBlockK', 'How much bots block', 1, 0, 3, 0.05, '×', 'how likely they are to stop a shot they see coming, on top of their skill', {c: 'botBlockK'}),
    st('feel', 'botRest', 'How long bots rest between moves', 1, 0, 4, 0.05, '×', 'they look at the board before they make the next thing: about 3 seconds, a little less the better they are, half that after a block. 0: the next thing comes as soon as they can make it', {c: 'botRest'}),
    st('feel', 'botOut', 'Most a bot sends at you at once', 2, 1, 20, 1, '', 'while this much of its own is flying, walking or charging at you, it sends nothing more. It still blocks', {type: 'int', c: 'botOut'}),
    st('level', 'lvMark', 'An arrow on their card from', 2, 0, 30, 1, 'levels', 'over or under the average of the cards you play with: red and up, it is higher; green and down, lower. 0: no arrows'),
    st('level', 'hpTick', 'A mark on health bars every', 100, 0, 5000, 10, 'health', 'so that a level shows: the more marks, the more health. 0: none'),
    st('level', 'costMin', 'Least health a hit or throw takes', 5, 1, 100, 1, '%', 'however much lower the other\u2019s level is', {pct: true}),
    st('level', 'eatMin', 'Shortest meal', 0.5, 0.1, 10, 0.1, 's', 'however much lower the food\u2019s level is')
  ];

  // ---- reading the list ----
  const AVAIL = {k: 'on', label: 'In the game', type: 'bool', def: true, group: 'basics', note: 'off: it isn\u2019t shown anywhere, and nobody can play it. Players keep theirs for when it is back'};
  const BY = new Map(CONSTRUCTS.map(c => [c.id, c]));
  const STATS = new Map(CONSTRUCTS.map(c => [c.id, new Map([AVAIL, ...c.stats].map(s => [s.k, s]))])), MSTATS = new Map(MATCH.map(s => [s.k, s]));
  const ids = () => CONSTRUCTS.map(c => c.id);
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
  const paths = () => [...MATCH.map(s => 'match.' + s.k), ...CONSTRUCTS.flatMap(c => [...STATS.get(c.id).keys()].map(k => c.id + '.' + k))];
  /** What differs between two Configs: [{path, from, to}] */
  const diff = (a, b) => paths().map(path => ({path, from: get(a, path), to: get(b, path)})).filter(d => d.from !== d.to);
  /** A Config as only what differs from the defaults: {'spear.hp': 60} — small enough to send in a duel */
  const pack = cfg => Object.fromEntries(diff(defaults(), cfg).map(d => [d.path, d.to]));
  function unpack(p, name) {
    const cfg = defaults(); if (name) cfg.name = name;
    if (p && typeof p === 'object') for (const k of Object.keys(p)) set(cfg, k, p[k]);
    return cfg;
  }
  // Numbers published or tried while the game had the eight classes (2026-12-28 and 29: they say match.era 2) are for another game. This one plays with those built in instead
  const ours = p => !!p && typeof p === 'object' && !p['match.era'];
  /** A balance as the server or the phone has it ({pack, name}), as a Config */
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
  const upsOf = (v, k) => [v[k + 'Up2'], v[k + 'Up3'], v[k + 'Up4']];
  // Whole numbers grow to whole numbers; one given with decimals keeps two of them.
  // A size (what has a most) grows from the level its card starts at: an 8 Ball comes as wide as it is written here, not seven levels wider.
  const grown = (v, s, lv, start = 1) => { const size = s.to === 'lv' && v.most != null, q = Number.isInteger(v[s.k]) ? 1 : 100, x = Math.max(0, Math.round(v[s.k] * curve(upsOf(v, s.k), size ? lv - start + 1 : lv) * q) / q), top = size ? v.most : Infinity; return Math.min(x, Math.max(top, v[s.k])); };
  /** What a construct's growing stats come to at a level: [{k, label, unit, base, value}] */
  const at = (cfg, id, lv) => BY.get(id).stats.filter(s => s.grows).map(s => ({k: s.k, label: s.label, unit: s.unit, base: cfg.cards[id][s.k], value: grown(cfg.cards[id], s, lv, rarityOf(id).start)}));

  // ---- between levels ----
  // The formulas that go by the difference between two levels (gap: how many levels the other thing is above this one; below it, the gap is less than
  // nothing and works in this one's favour). Every answer stays inside sensible limits, however wide the gap. The fight and the Balance Lab both use these.
  const RULES = {
    share: (K, gap, min) => Math.min(1, Math.max(min, K.cost + K.costLd * gap)),          // the share of its health a bomb's hit, or a hand's throw, takes
    eat: (secs, per, gap, min) => Math.max(min, secs + per * gap),                         // seconds a Spore Strider takes over a wall
    bite: (rate, per, gap) => rate * Math.max(0.2, 1 - per * gap),                         // health a second an Acid Crawler eats: rate on food of its own level, never under a fifth of it
    pull: (K, lv, gap, start = 1) => Math.min(K.strengthMost, Math.max(K.strengthMin, K.strength + K.strengthUp * Math.max(0, lv - start) - K.strengthLd * gap))   // an 8 Ball's strength against something (start: the level its card starts at)
  };
  /** What those come to for a construct of a level: [{label, unit, at(gap)}] */
  function gaps(cfg, id, lv = 1) {
    const v = cfg.cards[id], m = cfg.match, pct = {cost: v.cost / 100, costLd: v.costLd / 100};
    if (id === 'ball' || id === 'hand') return [{label: BY.get(id).stats.find(s => s.k === 'cost').label, unit: '%', at: g => 100 * RULES.share(pct, g, m.costMin / 100)}];
    if (id === 'crawler') {
      const pace = g => RULES.bite(grown(v, statOf('crawler.eat'), lv), v.eatGap / 100, g), food = (k, g) => grown(cfg.cards[k], statOf(k + '.hp'), Math.max(1, lv + g), rarityOf(k).start);
      return [{label: 'Health it eats a second', unit: '', at: pace}, ...['wall', 'laser', 'battery', 'hand'].map(k => ({label: 'A whole ' + BY.get(k).name, unit: 's', at: g => Math.max(m.eatMin, food(k, g) / pace(g))}))];
    }
    if (id === 'well') return [{label: 'Pull strength', unit: '', at: g => RULES.pull(v, lv, g, rarityOf(id).start)}];
    return [];
  }

  // ---- into the fight ----
  // CARDS and C are changed where they stand: the fight holds on to them. A growing stat is a list with every level in it (CARDS.spear.lv[0]: level 1).
  function build(cfg, CARDS, C) {
    for (const c of CONSTRUCTS) {
      const v = cfg.cards[c.id], K = CARDS[c.id] || (CARDS[c.id] = {}), {stats, ...who} = c;
      Object.assign(K, who, FIXED[c.id] || {}, {on: v.on !== false, start: rarityOf(c.id).start});
      for (const s of c.stats) {
        if (s.up) continue;
        const x = s.pct ? v[s.k] / 100 : v[s.k];
        if (s.grows) { const list = Array.from({length: MAXLV}, (_, i) => grown(v, s, i + 1, K.start)); K[s.to || s.k] = list; if (s.also) K[s.also] = list; if (s.to && s.to !== s.k) K[s.k] = x; }
        else K[s.to || s.k] = x;
        if (s.c && C) C[s.c] = x;
      }
    }
    for (const s of MATCH) if (C) { const x = s.pct ? cfg.match[s.k] / 100 : cfg.match[s.k]; C[s.c || s.k] = x; }
    return CARDS;
  }
  return {SCHEMA, MAXLV, GROUPS, RARITIES, rarityOf, CONSTRUCTS, MATCH, AVAIL, ids, of: id => BY.get(id), stats: id => id === 'match' ? MATCH : [...STATS.get(id).values()], statOf, fit, defaults, clean, get, set, paths, diff, pack, unpack, ours, heard, hash, at, RULES, gaps, build};
})();
