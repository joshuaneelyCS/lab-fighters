// Inventory: putting rewards into what you own. inv is the game's inventory, {mats, spare, lvl, bp, own} (your atoms, your
// spare cards of each construct, their levels, your blueprints and which constructs are yours), with
// {cards, craft} (the card list and which cards can be made). Coins live on the progression record.
// Nothing here saves: the caller saves the record and the inventory together, in one write.
window.LFInventory = (() => {
  const CF = () => LF_CONFIG;
  function rng(seed) {                 // a small seeded generator: the same seed always rolls the same rewards
    let h = 1779033703 ^ seed.length;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    let s = h >>> 0;
    return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const between = (r, [a, b]) => a + Math.floor(r() * (b - a + 1));
  const labCards = (labN, best = 0) => new Set(CF().labs.filter(l => l.n <= labN).flatMap(l => LFLabs.opens(l).filter(o => l.n < labN || o.at <= Math.max(best, l.min)).map(o => o.k)));   // best: the most Chemical X you have had
  // n points of the classes (inv.mats), leaning toward those of the cards you play with (inv.deck), strongly, since they can all be of one class: a few classes at a time, so that each comes to something
  function rollElements(n, inv, labN, r) {
    const pool = Object.keys(inv.mats), w = {}, out = {}, pick = [], many = n < 15 ? 2 : n < 40 ? 3 : n < 100 ? 5 : pool.length;
    for (const m of pool) w[m] = 1;
    for (const k of inv.deck || []) if (k && inv.cards[k] && inv.cards[k].cls in w) w[inv.cards[k].cls] += 4;
    const draw = L => { let x = r() * L.reduce((t, m) => t + w[m], 0); for (const m of L) { if (x < w[m]) return m; x -= w[m]; } return L[L.length - 1]; };
    while (pick.length < Math.min(many, n) && pick.length < pool.length) pick.push(draw(pool.filter(m => !pick.includes(m))));
    for (const m of pick) out[m] = 1;
    for (let i = pick.length; i < n; i++) out[draw(pick)]++;
    return out;
  }
  // n cards of up to `kinds` different constructs, of one rarity (or of any: no rar): yours that still go up (the higher ones a little less
  // often, so your cards rise together). Never one you don't have: clearances open those. Every kind gets at least one. {} when there is
  // nothing to give cards for (you have none of that rarity yet)
  const level = (inv, k) => (inv.lvl && inv.lvl[k]) || LFRarity.of(k).start;
  const ups = (inv, rar) => inv.craft.filter(k => inv.own[k] && !LFRarity.top(k, level(inv, k)) && (!rar || LFBalance.of(k).rarity === rar));
  function rollCards(n, kinds, inv, r, rar) {
    const out = {}, pool = ups(inv, rar), pick = [];
    while (pool.length && pick.length < Math.min(kinds, n)) {
      const w = pool.map(k => 1 / level(inv, k)), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, i = 0;
      while (i < pool.length - 1 && x >= w[i]) x -= w[i++];
      pick.push(pool.splice(i, 1)[0]);
    }
    if (!pick.length) return out;
    for (const k of pick) out[k] = 1;
    for (let i = pick.length; i < n; i++) out[pick[Math.floor(r() * pick.length)]]++;
    return out;
  }
  // the level an older card (LFClass.extra) joins at: that of your own four, so that it stands up to what they stand up to (js/balance.js, match.oldsLv)
  function joins(inv) {
    if (LFMastery.match().oldsLv === false) return 1;
    const L = (inv.deck || []).slice(0, 4).filter(k => LFClass.slotFor(k) >= 0).map(k => level(inv, k)); return L.length ? Math.max(1, Math.floor(L.reduce((a, b) => a + b, 0) / L.length)) : 1;
  }
  function open(inv, labN, best = 0) { // the cards your clearances open, and those won on the way: yours at once (Alpha 2.0: nothing to build). Returns the new ones
    const open = labCards(labN, best), out = inv.craft.filter(k => open.has(k) && !inv.own[k]);
    for (const k of out) { inv.own[k] = inv.bp[k] = 1; if (LFClass.extra(k) && inv.lvl) inv.lvl[k] = LFRarity.fit(k, Math.max(level(inv, k), joins(inv))); const i = LFClass.extra(k) && !(inv.deck || []).includes(k) ? (inv.deck || []).indexOf(null) : -1; if (i >= 0 && LFClass.fits(k, i)) inv.deck[i] = k; }   // (an older card goes straight into an extra slot, if one is empty)
    return out;
  }
  function grant(pro, inv, got) {      // coins, Platinum Credits, Catalysts, construct cards, atoms and blueprints into what you own
    pro.coins += got.coins || 0;
    for (const s in got.cats || {}) if (inv.cats && LF_CONFIG.catalysts[s] && got.cats[s] > 0) inv.cats[s] = Math.min(9999, (inv.cats[s] || 0) + got.cats[s]);
    if (got.bucks > 0) pro.bucks = Math.min(9999999, (pro.bucks || 0) + got.bucks);
    for (const m in got.mats || {}) inv.mats[m] = (inv.mats[m] || 0) + got.mats[m];
    for (const k of got.bp || []) inv.bp[k] = 1;
    for (const k in got.cards || {}) {   // the first card of a construct you don't have is the construct itself
      let n = got.cards[k]; if (!(n > 0) || !inv.craft.includes(k)) continue;
      if (!inv.own[k]) { inv.own[k] = 1; inv.bp[k] = 1; n--; }
      if (inv.spare) inv.spare[k] = Math.min(9999, (inv.spare[k] || 0) + n);
    }
  }
  const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  const count = got => sum(got && got.mats), cardCount = got => sum(got && got.cards);
  return {rng, between, labCards, rollElements, rollCards, ups, joins, open, grant, count, cardCount};
})();
