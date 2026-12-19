// What a card's rarity decides, from one table (LFBalance.RARITIES in js/balance.js): the level it starts at, how many levels an
// upgrade gives it, and what that upgrade takes. Pure rules: nothing here saves or touches the screen.
// k: a construct's id. lv: a level it can have: a Prime is only ever at 7, 12, 17...
window.LFRarity = (() => {
  const of = k => LFBalance.rarityOf(k), CF = () => LF_CONFIG;
  const done = (k, lv) => Math.max(0, Math.round((lv - of(k).start) / of(k).step));            // the upgrades a card at this level has had
  const next = (k, lv) => lv + of(k).step;                                                     // the level its next upgrade takes it to
  // the level itself if the card can have it, else the next one up it can: levels from before the rarities (2026-12-18), or from another phone
  function fit(k, lv) {
    const R = of(k), n = Math.max(0, Math.ceil(((+lv || 0) - R.start) / R.step)), top = Math.floor((LFBalance.MAXLV - R.start) / R.step);
    return R.start + R.step * Math.min(n, top);
  }
  const top = (k, lv) => next(k, lv) > LFBalance.MAXLV;                                        // no further (only a guard: cards have no top level)
  const need = (k, lv) => LFLevel.onward(of(k).need, 0, done(k, lv));                          // its cards for the next upgrade
  const sum = (lv, n, f) => { let t = 0; for (let i = 0; i < n; i++) t += f(lv + i); return t; };
  const coins = (k, lv) => sum(lv, of(k).step, l => LFLevel.onward(CF().upgradeCoins, CF().upgradeCoinsStep, l - 1));   // credits for it: every level it gives is paid for
  const rp = (k, lv) => sum(lv, of(k).step, l => LFLevel.forUpgrade(l + 1));                    // and the RP it earns, the same way
  const atoms = k => of(k).worth;                                                              // the recipes of atoms that stand in for one missing card of it
  const starts = list => Object.fromEntries(list.map(k => [k, of(k).start]));                  // every card of a list at the level it starts at
  const by = (a, b) => of(a).rank - of(b).rank;                                                // sorts constructs from the commonest to the rarest
  return {of, done, next, fit, top, need, coins, rp, atoms, starts, by};
})();
