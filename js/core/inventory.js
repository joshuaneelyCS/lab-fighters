// Inventory: putting rewards into what you own. inv is the game's inventory, {mats, bp, own} (your elements, blueprints
// and cards), with {cards, craft} (the card list and which cards can be made). Coins live on the progression record.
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
  const labCards = labN => new Set(CF().labs.filter(l => l.n <= labN).flatMap(l => l.cards));
  const labElements = labN => [...new Set(CF().labs.filter(l => l.n <= labN).flatMap(l => l.elements))];
  function rollElements(n, inv, labN, r) {   // n elements, weighted toward the recipes of cards you have (or have blueprints for)
    const els = labElements(labN).filter(m => m in inv.mats), w = {}, out = {};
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
  const bpLeft = (inv, labN) => inv.craft.filter(k => !inv.bp[k] && !inv.own[k] && labCards(labN).has(k));   // blueprints still to find
  function grant(pro, inv, got) {      // coins, Universal Bucks, elements and blueprints into what you own
    pro.coins += got.coins || 0;
    if (got.bucks > 0) pro.bucks = Math.min(9999999, (pro.bucks || 0) + got.bucks);
    for (const m in got.mats || {}) inv.mats[m] = (inv.mats[m] || 0) + got.mats[m];
    for (const k of got.bp || []) inv.bp[k] = 1;
  }
  const count = got => Object.values((got && got.mats) || {}).reduce((a, b) => a + b, 0);
  return {rng, between, labCards, labElements, rollElements, bpLeft, grant, count};
})();
