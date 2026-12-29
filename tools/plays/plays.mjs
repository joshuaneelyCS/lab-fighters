// The plays tools/plays/record.mjs records for the Lab's "In action" clips: two or three for each card, in the order they show.
// Arena units: 400 wide, 800 tall; you play from the bottom (your end is near y 778, you draw on your half, below 368), they from the
// top (their end near y 22). Each play:
//   card, id     the clip is media/plays/<card>-<id>.mp4
//   title        its caption in the panel
//   seed         the arena's random seed
//   setup(G, LF) the arena before it starts (the other side's walls and the like), run in the page
//   script       its steps: ['draw', card, x, y] your construct appears there, as when you have drawn its shape; ['flick', points] a quick
//                swipe; ['throw', offsets, speed?] a flick from your waiting star, bomb, cannon or bear, the points relative to it;
//                ['stroke', points] a slow swipe; ['wait', s];
//                ['foe', (G, LF, arg) => ..., arg] the other side's move; ['until', (G, LF) => done, max s] waits for something
//   focus(G, LF) the arena y the camera should follow now (null: hold); while a finger is down it follows the finger
//   ease         how much of the way the camera moves each frame (default 0.09; higher pans faster)
//   expect(G,LF) true if the play went as its caption says (checked on every recording, from the game's log)

// helpers the plays' functions use, set up in the page (the functions run there, not here)
export function pageHelpers() {
  window.mine = (G, k = 'p') => G.shots.find(d => d.own === k);   // a side's star or bomb in play
  window.crawlY = (G, k = 'p') => { const c = G.crawlers.find(o => o.own === k && o.st !== 'gone'); return c ? LF.crawlPos(c).y : null; };   // a side's crawler
  window.bearOf = (G, k = 'p') => G.bears.find(o => o.own === k && o.st !== 'gone');   // a side's water bear
  window.saw = (G, type, f = () => true) => G.log.some(e => e.type === type && f(e));   // the log has one of these
  window.since = (G, type) => { const e = G.log.find(o => o.type === type); return e ? G.t - e.t : null; };   // seconds since the first one
}

export const PLAYS = [
  // ---------- Salt Ninja Star ----------
  {
    card: 'spear', id: 'hit', title: 'Throw it: a hit',
    script: [['draw', 'spear', 200, 560], ['wait', 0.35], ['throw', [[0, 0], [0, -90]]], ['until', G => G.log.some(e => e.type === 'hit'), 6], ['wait', 1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : null; },
    expect: G => G.log.some(e => e.type === 'hit' && e.target === 'b')
  },
  {
    card: 'spear', id: 'curve', title: 'Slide it in a curve, round a wall',
    setup: (G, LF) => { LF.castWall('b', 'wall', 200, 300); LF.step(2.5); },
    script: [['draw', 'spear', 200, 600], ['wait', 0.35],
      ['throw', Array.from({ length: 13 }, (_, i) => [-Math.sin(Math.PI * i / 12) * 26, -i * 8.5])],
      ['until', G => G.log.some(e => e.type === 'hit' || e.type === 'block' || e.type === 'crack'), 7], ['wait', 1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : null; },
    expect: G => G.log.some(e => e.type === 'hit' && e.target === 'b') && !G.log.some(e => e.type === 'block')
  },
  {
    card: 'spear', id: 'wall', title: 'A wall takes the hit and stops it',
    setup: (G, LF) => { LF.castWall('b', 'wall', 200, 330); LF.step(2.5); },
    script: [['draw', 'spear', 200, 580], ['wait', 0.35], ['throw', [[0, 0], [0, -90]]], ['until', G => G.log.some(e => e.type === 'block'), 6], ['wait', 1.1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : 330; },
    expect: G => G.log.some(e => e.type === 'block' && e.own === 'b' && !e.broke) && !G.log.some(e => e.type === 'hit')
  },
  // ---------- Silica Wall ----------
  {
    card: 'wall', id: 'block', title: 'It stops their star',
    setup: (G, LF) => { LF.shoot('b', 200, 110, 0, 1); LF.step(1.0); },
    script: [['wait', 0.2], ['draw', 'wall', 200, 560], ['until', G => saw(G, 'block'), 4], ['wait', 1.5]],   // to the end of the wall's grind up
    focus: G => { const d = mine(G, 'b'); return d ? (d.y + 560) / 2 : 540; },
    expect: G => saw(G, 'block', e => e.own === 'p') && !saw(G, 'hit')
  },
  {
    card: 'wall', id: 'crawler', title: 'An Acid Crawler eats it, then bursts',
    setup: (G, LF) => { LF.crawl('b', 200, 200); LF.step(0.6); },
    script: [['draw', 'wall', 200, 540], ['wait', 1], ['until', G => saw(G, 'burst') || saw(G, 'ate'), 12, 2], ['wait', 1.4]],
    focus: G => { const y = crawlY(G, 'b'); return y == null ? 540 : Math.max(y, 470); },
    expect: G => saw(G, 'burst', e => e.own === 'b')
  },
  // ---------- Acid Crawler ----------
  {
    card: 'crawler', id: 'bite', title: 'Send it: it walks over and bursts',
    script: [['draw', 'crawler', 200, 520], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 1], ['until', G => saw(G, 'arrive'), 10, 2], ['wait', 1.1]],
    focus: G => { const y = crawlY(G); return y == null ? null : y - 30; },
    expect: G => saw(G, 'arrive', e => e.own === 'p') && saw(G, 'hit', e => e.target === 'b')
  },
  {
    card: 'crawler', id: 'eat', title: 'It eats their wall, then bursts into acid',
    setup: (G, LF) => { LF.castWall('b', 'wall', 200, 290); LF.step(2.5); },
    script: [['draw', 'crawler', 200, 520], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 1], ['until', G => saw(G, 'burst'), 12, 2], ['wait', 1.5]],
    focus: G => { const y = crawlY(G); return y == null ? 290 : y - 40; },
    expect: G => saw(G, 'burst', e => e.own === 'p')
  },
  {
    card: 'crawler', id: 'cut', title: 'Their star breaks it: it bursts into acid',
    script: [['draw', 'crawler', 200, 440], ['wait', 0.5], ['foe', (G, LF) => LF.shoot('b', 200, 130, 0, 1)], ['until', G => !crawlY(G), 5], ['wait', 1]],
    focus: G => { const y = crawlY(G), d = mine(G, 'b'); return y == null ? null : d ? (y + d.y) / 2 : y - 40; },
    expect: G => G.log.some(e => e.type === 'crawler' && e.own === 'p') && saw(G, 'pop', e => e.own === 'p') && !saw(G, 'hit')
  },
  // ---------- Rubber Hand ----------
  {
    card: 'hand', id: 'boost', title: 'It catches your star and throws it harder',
    script: [['draw', 'hand', 200, 470], ['wait', 0.25], ['draw', 'spear', 200, 680], ['wait', 0.3], ['throw', [[0, 0], [0, -90]]],
      ['until', G => saw(G, 'hit'), 8], ['wait', 1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : null; },
    expect: G => saw(G, 'fling', e => e.own === 'p') && saw(G, 'hit', e => e.target === 'b')
  },
  {
    card: 'hand', id: 'back', title: 'It catches their star and sends it back',
    setup: (G, LF) => { LF.shoot('b', 200, 110, 0, 1); LF.step(0.8); },
    script: [['wait', 0.2], ['draw', 'hand', 200, 560], ['until', G => saw(G, 'hit'), 9], ['wait', 1]],
    focus: G => { const d = mine(G, 'b') || mine(G); return d ? d.y : null; },   // their star coming in, then flung back as yours
    expect: G => saw(G, 'grab') && saw(G, 'hit', e => e.target === 'b')
  },
  // ---------- Bouncy Bomb ----------
  {
    card: 'ball', id: 'bank', title: 'It banks off both sides',
    script: [['draw', 'ball', 200, 640], ['wait', 1.6], ['throw', [[0, 0], [75, -50]]], ['until', G => saw(G, 'boom') || saw(G, 'hit'), 8], ['wait', 1.1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : null; },
    expect: G => G.log.filter(e => e.type === 'rebound').length === 2 && saw(G, 'hit', e => e.target === 'b')
  },
  {
    card: 'ball', id: 'round', title: 'Bank it off the side, round their wall',
    setup: (G, LF) => { LF.castWall('b', 'wall', 200, 300); LF.step(2.5); },
    script: [['draw', 'ball', 200, 640], ['wait', 1.6], ['throw', [[0, 0], [50, -90]]], ['until', G => saw(G, 'boom') || saw(G, 'hit'), 8], ['wait', 1.1]],
    focus: G => { const d = mine(G); return d ? d.y - 40 : null; },
    expect: G => saw(G, 'rebound') && saw(G, 'hit', e => e.target === 'b') && G.b.walls.length === 1
  },
  // ---------- Laser Cannon ----------
  {
    card: 'laser', id: 'beam', title: 'Swipe to aim: it burns through walls',
    setup: (G, LF) => { LF.battery('p', 146, 676); LF.castWall('b', 'wall', 200, 300); LF.step(2.5); LF.shoot('p', 200, 520); LF.step(1.5); G.p.slots = G.p.slots.map(() => null); },   // a cannon goes down only by a battery of yours; their wall has taken a star (a fresh one soaks a whole beam of the same level)
    script: [['draw', 'laser', 200, 650], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 0.8], ['until', G => saw(G, 'fire'), 6, 2], ['until', G => saw(G, 'hit'), 3.2], ['until', G => !G.lasers.some(c => c.st === 'fire'), 3.6], ['wait', 0.5]],   // the beam burns the wall away, then reaches them, to the end of its 3 s
    focus: G => { const a = since(G, 'aim'); return a == null ? null : saw(G, 'fire') ? 175 : a > 3.6 ? 330 : 600; },   // the cannon charging, the wall, then their end
    expect: G => saw(G, 'fire') && saw(G, 'hit', e => e.target === 'b') && !G.b.walls.length
  },
  {
    card: 'laser', id: 'mirror', title: 'Their Mirror bounces it back at you',   // (set down as the cannon is nearly charged: a mirror lasts 5 s)
    setup: (G, LF) => { LF.battery('p', 146, 676); LF.step(0.6); G.p.slots = G.p.slots.map(() => null); },
    script: [['draw', 'laser', 200, 650], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 0.8], ['until', G => since(G, 'aim') > 3.5, 6, 2], ['foe', (G, LF) => { G.b.slots = G.b.slots.map(() => null); LF.mirror('b', 200, 250); }], ['until', G => saw(G, 'fire'), 6], ['until', G => !G.lasers.some(c => c.st === 'fire'), 3.6], ['wait', 0.5]],
    focus: G => { const a = since(G, 'aim'), f = since(G, 'fire'); return a == null ? null : f != null ? (f < 0.35 ? 330 : 650) : a > 3.6 ? 330 : 600; },   // their mirror, then your end
    expect: G => saw(G, 'reflect') && (saw(G, 'hit', e => e.target === 'p') || saw(G, 'zap', e => e.own === 'p'))   // (straight back, it burns your cannon)
  },
  // ---------- Mirror ----------
  {
    card: 'mirror', id: 'back', title: 'In their laser: the beam goes back',
    setup: (G, LF) => { LF.battery('b', 262, 118); LF.laser('b', 200, 140); LF.aim('b', 0, 1); LF.step(3.2); },
    script: [['draw', 'mirror', 200, 520], ['wait', 0.6], ['until', G => saw(G, 'fire'), 5, 2], ['until', G => !G.lasers.some(c => c.st === 'fire'), 3.6], ['wait', 0.5]],
    focus: G => { const f = since(G, 'fire'); return f == null ? 480 : f < 0.25 ? 440 : 175; }, ease: 0.22,   // the mirror, then quickly their end, for the hit
    expect: G => saw(G, 'reflect', e => e.own === 'p') && (saw(G, 'hit', e => e.target === 'b') || saw(G, 'zap', e => e.own === 'b'))   // (straight back: their own cannon is what it burns)
  },
  {
    card: 'mirror', id: 'angle', title: 'Angled in, angled out: still back at them',
    setup: (G, LF) => { LF.battery('b', 70, 118); LF.laser('b', 130, 140); LF.aim('b', 0.17, 0.985); LF.step(3.2); },
    script: [['draw', 'mirror', 195, 515], ['wait', 0.6], ['until', G => saw(G, 'fire'), 5, 2], ['until', G => !G.lasers.some(c => c.st === 'fire'), 3.6], ['wait', 0.5]],
    focus: G => { const f = since(G, 'fire'); return f == null ? 480 : f < 0.25 ? 440 : 175; }, ease: 0.22,
    expect: G => saw(G, 'reflect', e => e.own === 'p') && saw(G, 'hit', e => e.target === 'b')
  },
  // ---------- Water Bear ----------
  {
    card: 'bear', id: 'walk', title: 'Swipe it: it climbs walls, leaving water',
    setup: (G, LF) => { LF.castWall('b', 'wall', 200, 300); LF.step(2.5); },
    script: [['draw', 'bear', 200, 600], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 1], ['until', G => { const b = bearOf(G); return !b || b.y < 240; }, 10, 2], ['wait', 0.8]],
    focus: G => { const b = bearOf(G); return b ? b.y - 30 : null; },
    expect: G => saw(G, 'send', e => e.own === 'p') && (bearOf(G) || { y: 0 }).y < 260 && G.puds.length > 10
  },
  {
    card: 'bear', id: 'star', title: 'Their star ionizes it, and it walks on',
    script: [['draw', 'bear', 200, 610], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 1.4], ['foe', (G, LF) => LF.shoot('b', 200, 130, 0, 1)], ['until', G => saw(G, 'bearhit'), 6], ['wait', 2]],
    focus: G => { const b = bearOf(G), d = mine(G, 'b'); return b && d ? (b.y + d.y) / 2 : b ? b.y - 40 : null; },
    expect: G => saw(G, 'bearhit', e => e.own === 'p' && !e.broke) && bearOf(G).ion && !saw(G, 'hit') && !G.shots.length
  },
  // ---------- Lithium Battery ----------
  {
    card: 'battery', id: 'shock', title: 'Salt ionizes the bear’s water: the battery shocks them',
    setup: (G, LF) => { LF.bear('p', 200, 450); LF.send('p', 0, -1); LF.step(7.2); G.p.slots = G.p.slots.map(() => null); },   // its trail to their end, laid quickly enough to be wet still (puddles dry up after 12 s)
    script: [['draw', 'battery', 262, 480], ['wait', 0.4], ['draw', 'spear', 200, 600, 100], ['wait', 0.35], ['throw', [[0, 0], [0, -90]]],
      ['until', G => saw(G, 'discharge'), 4], ['wait', 1.6]],
    focus: G => saw(G, 'discharge') ? 160 : null,
    expect: G => saw(G, 'discharge', e => e.ends.includes('b')) && saw(G, 'hit', e => e.target === 'b')
  },
  {
    card: 'battery', id: 'crawler', title: 'A crawler eats it and shorts out on them',
    script: [['draw', 'battery', 200, 440], ['wait', 0.35], ['draw', 'crawler', 200, 600], ['wait', 0.35], ['throw', [[0, 0], [0, -80]]], ['wait', 1], ['until', G => saw(G, 'arrive'), 14, 2], ['wait', 1.2]],
    focus: G => { const y = crawlY(G); return y == null ? null : y - 30; },
    expect: G => saw(G, 'arrive', e => e.volt) && saw(G, 'hit', e => e.target === 'b')
  }
];
