// The fight tests check the almanac's numbers, and those are every card's at level 1. Since the rarities (2026-12-18) a Variant starts at level 3
// and a Prime at 7, stronger by as many levels, so these tests play every card at level 1, on both sides:
//   await context.addInitScript(levelOne);      (before the page is opened)
// What a card's starting level really does is checked in tests/rarity.test.mjs.
export function levelOne() {
  let R;
  Object.defineProperty(window, 'LFRarity', { configurable: true, get: () => R, set(v) { R = Object.assign({}, v, { starts: list => Object.fromEntries(list.map(k => [k, 1])), fit: (k, lv) => Math.max(1, lv | 0) }); } });
}
