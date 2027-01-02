// What a card's rarity decides, from one table (LFBalance.RARITIES in js/balance.js): the level it starts at, and how many of its cards the
// next level takes. An upgrade is one level, whatever the rarity, and a level costs the same credits and earns the same RP on every card, so
// that they all go up at one pace (the owner, 2027-01-01). Pure rules: nothing here saves or touches the screen.
// k: a construct's id. lv: its level.
window.LFRarity = (() => {
  const of = k => LFBalance.rarityOf(k), CF = () => LF_CONFIG, MAX = () => LFBalance.MAXLV;
  const next = (k, lv) => lv + 1;                                                              // the level its next upgrade takes it to
  const fit = (k, lv) => Math.min(MAX(), Math.max(of(k).start, Math.ceil(+lv || 0)));          // a level it can have: never under the one it starts at (a damaged save, or another phone)
  const top = (k, lv) => next(k, lv) > MAX();                                                  // no further (only a guard: cards have no top level)
  const need = (k, lv) => Math.max(1, Math.round(LFLevel.onward(of(k).need, 0, lv - 1) / of(k).worth));   // its cards for the next upgrade: as many as come to what a Standard takes from there
  const coins = (k, lv) => LFLevel.onward(CF().upgradeCoins, CF().upgradeCoinsStep, lv - 1);   // credits for it
  const rp = (k, lv) => LFLevel.forUpgrade(lv + 1);                                            // and the RP it earns
  // no card of yours stays further behind your level than player.cardGap: it comes up with you, for nothing (and earns no RP). you: your level
  const lift = (k, lv, you) => Math.max(fit(k, lv), Math.min(MAX(), (you | 0) - CF().player.cardGap));
  const atoms = k => of(k).worth;                                                              // the recipes of atoms that one more card of it is made from
  const starts = list => Object.fromEntries(list.map(k => [k, of(k).start]));                  // every card of a list at the level it starts at
  const by = (a, b) => of(a).rank - of(b).rank;                                                // sorts constructs from the commonest to the rarest
  return {of, next, fit, top, need, coins, rp, lift, atoms, starts, by};
})();
