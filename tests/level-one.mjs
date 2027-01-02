// The fight tests check the almanac's numbers, and those are every card's at level 1. Since the rarities (2026-12-18) a Variant starts at level 3
// and a Prime at 7, stronger by as many levels, so these tests play every card at level 1, on both sides
// (and none comes up with the player's level, as they do since 2027-01-01):
//   await context.addInitScript(levelOne);      (before the page is opened)
// What a card's starting level really does is checked in tests/rarity.test.mjs.
export function levelOne() {
  let R;
  Object.defineProperty(window, 'LFRarity', { configurable: true, get: () => R, set(v) { R = Object.assign({}, v, { starts: list => Object.fromEntries(list.map(k => [k, 1])), fit: (k, lv) => Math.max(1, lv | 0), lift: (k, lv) => Math.max(1, lv | 0) }); } });
}

// The Foxfire Fungus puts up no new mushrooms since 2026-12-23 (the owner), but both ways it had are still there, as switches (fungus.hubsOn, fungus.hiveOn).
// The tests of what they do play with both on:   await context.addInitScript(newMushrooms);
export function newMushrooms() {
  let B;
  Object.defineProperty(window, 'LFBalance', { configurable: true, get: () => B, set(v) { const d = v.defaults; B = Object.assign(Object.create(v), { defaults() { const c = d.call(v); c.cards.fungus.hubsOn = c.cards.fungus.hiveOn = true; return c; } }); } });
}
