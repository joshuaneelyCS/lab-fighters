// The six slots (the owner, 2027-01-01: "let's try 6... 3 on core and then 3 in special"; there were eight from 2026-12-29 on). Each slot is one shape you draw, and what the shape makes
// is whatever construct stands in its slot. The first three are the core: a line for a wall, an arrowhead (^) for a projectile and an X for a specimen. Each always holds one of its own
// kind: it changes places with another of them, and is never empty once you have one. The other three, L, 2 and the lightning bolt, are the special ones, and take any construct there is.
// Only data and pure rules.
// The h (the traps', which have had no constructs since 2026-12-30) and the U went: of the five special shapes there were, these three are mixed up least (a U is read as an arrowhead
// now and then). js/core/strokes.js still knows both, so that it can tell them from the rest; drawn, they make nothing.
//
//   LFSlots.SLOTS              [{id: the shape as js/core/strokes.js reads it, name, a: with its article, say: how to draw it, in words, pts: how it is drawn, in a box of 1 by 1}], in the order they stand in the Lab
//   LFSlots.SHAPES             their ids; at(shape) is a shape's place among them
//   LFSlots.CORE               the three kinds, in the order of their slots: [{id, name, one, cards}]. A construct in none of them is a special one: a new one goes in here if it is a wall, a projectile or a specimen
//   LFSlots.isCore(i)         is slot i a core one: it has a kind, and that kind has cards
//   LFSlots.kind(k)            'wall' | 'projectile' | 'specimen' | 'special'; core(k): the core slot of its kind (-1: it is a special one); fits(k, i): may it stand in slot i at all
//   LFSlots.home(k)            the slot it goes to first: its core slot, or the special one that suits it best (HOME)
//   LFSlots.START              what the slots hold to begin with, if nothing else is chosen: the constructs of the training, as far as there is room
//   LFSlots.now(deck)          a deck from when there were eight slots (WAS) as it is with these: what stood under a shape that is still here stays under it, and what stood under the h or the U
//                              goes into a special slot that was empty, if there is one. Any other deck as it is. clean and fill do this by themselves
//   LFSlots.clean(deck, own)   a deck as it may be: one place for each slot, each a construct you have and that fits there, or null, none twice
//   LFSlots.fill(deck, own, all)    the same, with every core slot filled as long as you have one of its kind (out of a special slot, if it is the only one), and then whatever of all is in no slot in the free ones
//   LFSlots.may(deck, k, i)    whether k can go into slot i as things stand: it fits, and the core slot it would leave gets one of its kind back
//   LFSlots.put(deck, k, i)    k into slot i: a new deck. If it was in another slot, the two change places. (Nothing changes if it may not.)
//   LFSlots.glyph(i)           its symbol, as a picture (class gly)
(typeof window === 'undefined' ? globalThis : window).LFSlots = (() => {
  const arc = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({length: n + 1}, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const SLOTS = [
    {id: 'dash', name: 'Line', a: 'a line', say: 'Swipe sideways', pts: [[[0.08, 0.5], [0.92, 0.5]]]},
    {id: 'tick', name: 'Arrowhead', a: 'an arrowhead', say: 'Draw an arrowhead', pts: [[[0.1, 0.78], [0.5, 0.2], [0.9, 0.78]]]},   // just the top of an arrow pointing up (the owner, 2026-12-30; it was a check mark, which is still read as one, and gave it its id)
    {id: 'cross', name: 'X', a: 'an X', say: 'Draw an X', pts: [[[0.14, 0.12], [0.86, 0.88]], [[0.86, 0.12], [0.14, 0.88]]]},
    {id: 'ell', name: 'L', a: 'an L', say: 'Draw an L', pts: [[[0.24, 0.08], [0.24, 0.92], [0.82, 0.92]]]},
    {id: 'two', name: '2', a: 'a 2', say: 'Draw a 2', pts: [[...arc(0.5, 0.33, 0.29, 0.25, 195, 390), [0.22, 0.92], [0.82, 0.92]]]},
    {id: 'bolt', name: 'Lightning bolt', a: 'a lightning bolt', say: 'Draw a lightning bolt', pts: [[[0.66, 0.06], [0.24, 0.52], [0.74, 0.46], [0.36, 0.94]]]}
  ];
  const SHAPES = SLOTS.map(s => s.id), at = shape => SHAPES.indexOf(shape);
  const CORE = [   // (the Springtail is on none of these, though it is thrown: it is a special one, and a Specimen by its type in js/balance.js. The owner, 2026-12-30)
    {id: 'wall', name: 'Walls', one: 'Wall', cards: ['wall', 'tree', 'tide', 'plasma']},
    {id: 'projectile', name: 'Projectiles', one: 'Projectile', cards: ['spear', 'ball', 'slime', 'crayon', 'arc', 'bulb', 'piranha']},
    {id: 'specimen', name: 'Specimens', one: 'Specimen', cards: ['crawler', 'bear', 'frog', 'bunny', 'octo', 'strider']}
  ];
  const core = k => CORE.findIndex(c => c.cards.includes(k)), kind = k => core(k) < 0 ? 'special' : CORE[core(k)].id, isCore = i => i >= 0 && i < CORE.length && CORE[i].cards.length > 0;
  const fits = (k, i) => isCore(i) ? core(k) === i : i >= 0 && i < SLOTS.length;
  const HOME = {hand: 'ell', laser: 'ell', ball: 'two', mirror: 'two', duplicator: 'two', battery: 'bolt'};
  const home = k => core(k) >= 0 ? core(k) : HOME[k] ? at(HOME[k]) : CORE.length;
  const START = ['wall', 'spear', 'crawler', 'laser', 'mirror', 'battery'], WAS = ['dash', 'tick', 'cross', 'aitch', 'ell', 'cup', 'two', 'bolt'];   // (WAS: the eight slots of 2026-12-29 to 31)
  const NEW = {wave: 'piranha'};       // a construct that took another's place: who had the old one has the new one, as far on as it was (loadOb in index.html too). The Cyber Piranhas, 2027-01-01
  const fresh = k => Object.hasOwn(NEW, k) ? NEW[k] : k, keys = o => o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [fresh(k), v])) : o;
  function record(o) {               // the same in a player's record (js/core/save.js): what is waiting to be shown, the last cases, today's deals and goals
    const list = v => Array.isArray(v) ? v.map(x => typeof x === 'string' ? fresh(x) : x) : v, of = (r, f) => r && Array.isArray(r.list) ? {...r, list: r.list.map(x => x && typeof x === 'object' ? f(x) : x)} : r;
    return {...o, won: list(o.won), opened: Array.isArray(o.opened) ? o.opened.map(x => x && typeof x === 'object' ? {...x, cards: keys(x.cards), bp: list(x.bp)} : x) : o.opened, deals: of(o.deals, d => d.cards ? {...d, cards: keys(d.cards)} : d), goals: of(o.goals, g => g.c ? {...g, c: fresh(g.c)} : g)};
  }
  function now(deck) {
    if (!Array.isArray(deck)) return deck;
    if (deck.some(k => fresh(k) !== k)) deck = deck.map(fresh); if (deck.length !== WAS.length) return deck;
    const D = SHAPES.map(s => deck[WAS.indexOf(s)] || null);
    for (const k of deck.filter((k, i) => k && at(WAS[i]) < 0)) { const i = D.findIndex((q, j) => !q && !isCore(j)); if (i >= 0) D[i] = k; }
    return D;
  }
  function clean(deck, own) {
    deck = now(deck); const seen = new Set(), ok = (k, i) => typeof k === 'string' && fits(k, i) && (!own || own(k)) && !seen.has(k) && (seen.add(k), true);
    return SLOTS.map((_, i) => Array.isArray(deck) && ok(deck[i], i) ? deck[i] : null);
  }
  function fill(deck, own, all) {
    const D = clean(deck, own), have = all.filter(k => !own || own(k));
    CORE.forEach((_, i) => {
      if (D[i]) return;
      const k = have.find(k => core(k) === i && !D.includes(k)) || D.find(k => k && core(k) === i); if (!k) return;
      const j = D.indexOf(k); if (j >= 0) D[j] = null; D[i] = k;
    });
    for (const k of have) {
      if (D.includes(k)) continue;
      const h = at(HOME[k]), i = h >= 0 && !isCore(h) && !D[h] ? h : D.findIndex((q, j) => !q && !isCore(j)); if (i < 0) break;
      D[i] = k;
    }
    return D;
  }
  function may(deck, k, i) {
    const j = deck.indexOf(k); if (!fits(k, i) || i === j) return false;
    return j < 0 || !isCore(j) || !!deck[i] && fits(deck[i], j);
  }
  function put(deck, k, i) {
    const D = deck.slice(), j = D.indexOf(k); if (!may(D, k, i)) return D;
    const was = D[i]; D[i] = k; if (j >= 0) D[j] = was;
    return D;
  }
  const glyph = i => `<svg class="gly" viewBox="0 0 1 1" aria-hidden="true">${SLOTS[i].pts.map(p => `<polyline points="${p.map(q => q.map(v => +v.toFixed(3)).join(',')).join(' ')}"/>`).join('')}</svg>`;
  return {SLOTS, SHAPES, CORE, HOME, START, NEW, record, at, core, isCore, kind, fits, home, now, clean, fill, may, put, glyph};
})();
