// The eight slots (the owner, 2026-12-29: the original constructs, with eight slots you put them in). Each slot is one shape you draw, and what the shape makes is whatever
// construct stands in its slot. The first four are the core: a line for a wall, an arrowhead (^) for a projectile, an X for a specimen and a lowercase h for a trap. Each always holds one of its own
// kind ("you must have 4 core cards"): it changes places with another of them, and is never empty once you have one. The other four, L, U, 2 and the lightning bolt, are the special
// ones, and take any construct there is. Only data and pure rules.
// There is no trap for now (the owner, 2026-12-30, took the Rubber Hand, the Dimension Rift and the Gravity 8 Ball out of them): a kind with no cards has no core slot, so the h is a fifth
// special one. It is the traps' again by itself as soon as one stands in that list.
//
//   LFSlots.SLOTS              [{id: the shape as js/core/strokes.js reads it, name, a: with its article, say: how to draw it, in words, pts: how it is drawn, in a box of 1 by 1}], in the order they stand in the Lab
//   LFSlots.SHAPES             their ids; at(shape) is a shape's place among them
//   LFSlots.CORE               the four kinds, in the order of their slots: [{id, name, one, cards}]. A construct in none of them is a special one: a new one goes in here if it is a wall, a projectile, a specimen or a trap
//   LFSlots.isCore(i)         is slot i a core one: it has a kind, and that kind has cards
//   LFSlots.kind(k)            'wall' | 'projectile' | 'specimen' | 'trap' | 'special'; core(k): the core slot of its kind (-1: it is a special one); fits(k, i): may it stand in slot i at all
//   LFSlots.home(k)            the slot it goes to first: its core slot, or the special one most like the shape it was drawn with before there were slots (HOME)
//   LFSlots.START              what the slots hold once training has handed over its first eight constructs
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
    {id: 'aitch', name: 'Lowercase h', a: 'a lowercase h', say: 'Draw a lowercase h', pts: [[[0.23, 0.07], [0.23, 0.93], [0.23, 0.64], ...arc(0.5, 0.64, 0.27, 0.24, 180, 360), [0.77, 0.93]]]},   // in one line: down, back up and over (the owner, 2026-12-30; it was a capital H, which still makes one)
    {id: 'ell', name: 'L', a: 'an L', say: 'Draw an L', pts: [[[0.24, 0.08], [0.24, 0.92], [0.82, 0.92]]]},
    {id: 'cup', name: 'U', a: 'a U', say: 'Draw a U', pts: [[[0.16, 0.08], ...arc(0.5, 0.58, 0.34, 0.34, 180, 0), [0.84, 0.08]]]},
    {id: 'two', name: '2', a: 'a 2', say: 'Draw a 2', pts: [[...arc(0.5, 0.33, 0.29, 0.25, 195, 390), [0.22, 0.92], [0.82, 0.92]]]},
    {id: 'bolt', name: 'Lightning bolt', a: 'a lightning bolt', say: 'Draw a lightning bolt', pts: [[[0.66, 0.06], [0.24, 0.52], [0.74, 0.46], [0.36, 0.94]]]}
  ];
  const SHAPES = SLOTS.map(s => s.id), at = shape => SHAPES.indexOf(shape);
  const CORE = [   // (the Springtail is on none of these, though it is thrown: it is a special one, and a Specimen by its type in js/balance.js. The owner, 2026-12-30)
    {id: 'wall', name: 'Walls', one: 'Wall', cards: ['wall', 'tree', 'tide', 'plasma']},
    {id: 'projectile', name: 'Projectiles', one: 'Projectile', cards: ['spear', 'ball', 'slime', 'crayon', 'arc', 'bulb', 'wave']},
    {id: 'specimen', name: 'Specimens', one: 'Specimen', cards: ['crawler', 'bear', 'frog', 'bunny', 'octo', 'strider']},
    {id: 'trap', name: 'Traps', one: 'Trap', cards: []}
  ];
  const core = k => CORE.findIndex(c => c.cards.includes(k)), kind = k => core(k) < 0 ? 'special' : CORE[core(k)].id, isCore = i => i >= 0 && i < CORE.length && CORE[i].cards.length > 0;
  const fits = (k, i) => isCore(i) ? core(k) === i : i >= 0 && i < SLOTS.length;
  const HOME = {hand: 'aitch', laser: 'ell', ball: 'cup', bear: 'cup', mirror: 'two', duplicator: 'two', battery: 'bolt'};
  const home = k => core(k) >= 0 ? core(k) : HOME[k] ? at(HOME[k]) : CORE.length;
  const START = ['wall', 'spear', 'crawler', 'hand', 'laser', 'ball', 'mirror', 'battery'];
  function clean(deck, own) {
    const seen = new Set(), ok = (k, i) => typeof k === 'string' && fits(k, i) && (!own || own(k)) && !seen.has(k) && (seen.add(k), true);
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
  return {SLOTS, SHAPES, CORE, HOME, START, at, core, isCore, kind, fits, home, clean, fill, may, put, glyph};
})();
