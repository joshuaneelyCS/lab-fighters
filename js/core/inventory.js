// Inventory: putting rewards into what you own. inv is the game's inventory, {mats, spare, lvl, bp, own} (your atoms, your
// spare cards of each construct, their levels, your blueprints and which constructs are yours), with
// {cards, craft, all} (the card list, which cards can be made and turn up in rewards, and those with the ones that are switched off: js/core/labs.js). Coins live on the progression record.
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
  const labElements = labN => [...new Set(CF().labs.filter(l => l.n <= labN).flatMap(l => l.elements))];
  function rollElements(n, inv, labN, r) {   // n elements, weighted toward the recipes of cards you have (or have blueprints for)
    const mine = inv.craft.filter(k => inv.own[k] || inv.bp[k]).flatMap(k => Object.keys(inv.cards[k].need));   // (a card from before clearances opened them still gets its atoms)
    const els = [...new Set(labElements(labN).concat(mine))].filter(m => m in inv.mats), w = {}, out = {};
    if (!els.length) return out;
    for (const m of els) w[m] = 0.6;
    for (const k of inv.craft) if (inv.own[k] || inv.bp[k]) for (const m in inv.cards[k].need) if (m in w) w[m] += inv.cards[k].need[m];
    const tot = els.reduce((t, m) => t + w[m], 0);
    for (let i = 0; i < n; i++) {
      let x = r() * tot, m = els[els.length - 1];
      for (const e of els) { if (x < w[e]) { m = e; break; } x -= w[e]; }
      out[m] = (out[m] || 0) + 1;
    }
    return out;
  }
  // n cards of up to `kinds` different constructs, of one rarity (or of any: no rar): yours that still go up (the lower ones more often, twice as
  // often for every two levels they are behind, so your cards rise together: the owner, 2027-01-01). Never one you don't have: clearances open those. Every kind gets at least one. {} when there is
  // nothing to give cards for (you have none of that rarity yet)
  const level = (inv, k) => (inv.lvl && inv.lvl[k]) || LFRarity.of(k).start;
  const ups = (inv, rar) => inv.craft.filter(k => inv.own[k] && !LFRarity.top(k, level(inv, k)) && (!rar || LFBalance.of(k).rarity === rar));
  function rollCards(n, kinds, inv, r, rar) {
    const out = {}, pool = ups(inv, rar), pick = [];
    while (pool.length && pick.length < Math.min(kinds, n)) {
      const w = pool.map(k => 2 ** (-level(inv, k) / 2)), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, i = 0;
      while (i < pool.length - 1 && x >= w[i]) x -= w[i++];
      pick.push(pool.splice(i, 1)[0]);
    }
    if (!pick.length) return out;
    for (const k of pick) out[k] = 1;
    for (let i = pick.length; i < n; i++) out[pick[Math.floor(r() * pick.length)]]++;
    return out;
  }
  function open(inv, labN, best = 0) { // the cards your clearances open, and those won on the way: each one's blueprint, once, and the atoms to make the first of it. Returns the new ones
    const open = labCards(labN, best), out = inv.craft.filter(k => open.has(k) && !inv.own[k] && !inv.bp[k]);
    for (const k of out) { inv.bp[k] = 1; for (const m in inv.cards[k].need) inv.mats[m] = (inv.mats[m] || 0) + inv.cards[k].need[m]; }
    return out;
  }
  function grant(pro, inv, got) {      // coins, Platinum Credits, construct cards, atoms and blueprints into what you own
    pro.coins += got.coins || 0;
    if (got.bucks > 0) pro.bucks = Math.min(9999999, (pro.bucks || 0) + got.bucks);
    for (const m in got.mats || {}) inv.mats[m] = (inv.mats[m] || 0) + got.mats[m];
    for (const k of got.bp || []) inv.bp[k] = 1;
    for (const k in got.cards || {}) {   // the first card of a construct you don't have is the construct itself
      let n = got.cards[k]; if (!(n > 0) || !(inv.all || inv.craft).includes(k)) continue;
      if (!inv.own[k]) { inv.own[k] = 1; inv.bp[k] = 1; n--; }
      if (inv.spare) inv.spare[k] = Math.min(9999, (inv.spare[k] || 0) + n);
    }
  }
  const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  const count = got => sum(got && got.mats), cardCount = got => sum(got && got.cards);
  return {rng, between, labCards, labElements, rollElements, rollCards, ups, open, grant, count, cardCount};
})();
