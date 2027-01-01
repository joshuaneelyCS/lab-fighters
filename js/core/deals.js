// Daily deals: what the top of the Market sells today (LF_CONFIG.deals). One is free, the rest cost credits, and each can be had
// once. New ones at midnight where you are.
// The record is pro.deals {day: the day they are for (LFDaily.day), list: today's deals, got: the places in the list already taken}.
// The list is kept, not worked out again: upgrading a construct halfway through the day doesn't change what is on offer.
// A deal: {coins (before your level's share: LFLevel.credits) | bundle | cards: {construct: how many}}, price in credits (0: free; it grows with your level: LFLevel.price), was (its price before the discount). Never a
// case: those take Platinum Credits (a day's record from before 2026-12-17 that still holds one is made again).
// Nothing here touches the screen or saves: LFProgress does that, and js/ui/shop.js shows it. Every `now` is for tests.
window.LFDeals = (() => {
  const C = () => LF_CONFIG.deals, I = LFInventory, int = (v, hi = 1e7) => Math.max(0, Math.min(hi, Math.floor(+v || 0)));
  const fresh = () => ({day: 0, list: [], got: []});
  function clean(o) {                  // only deals that make sense, so a damaged save can't hand anything out
    const n = fresh();
    if (!o || typeof o !== 'object' || !Array.isArray(o.list)) return n;
    for (const d of o.list.slice(0, 12)) {
      if (!d || typeof d !== 'object') return fresh();
      const e = {price: int(d.price)}; if (d.was) e.was = int(d.was);
      if (d.cards && typeof d.cards === 'object') { const k = Object.keys(d.cards)[0]; if (!/^[a-z]{2,16}$/.test(k || '')) return fresh(); e.cards = {[k]: int(d.cards[k], 999)}; }
      else if (LF_CONFIG.bundles[d.bundle]) e.bundle = d.bundle;
      else if (d.coins > 0) e.coins = int(d.coins, 999);
      else return fresh();
      n.list.push(e);
    }
    n.day = int(o.day); n.got = Array.isArray(o.got) ? [...new Set(o.got.map(x => int(x, 99)))].filter(i => i < n.list.length) : [];
    return n;
  }
  function roll(seed, inv, labN, xp) {
    const r = I.rng(seed), D = C(), out = [Object.assign({price: 0}, D.free[Math.floor(r() * D.free.length)])];
    const rare = D.rare || {}, all = Object.keys(I.rollCards(99, 99, inv, r)), kinds = all.filter(k => !(LFBalance.of(k).rarity in rare)).slice(0, D.cards.length);   // a different construct in each, while there are enough
    for (const q in rare) { const k = all.find(k => LFBalance.of(k).rarity === q); if (r() < rare[q] && k && kinds.length) kinds[Math.min(kinds.length, D.cards.length) - 1] = k; }   // (a rare rarity: only so many days have one, in the last place)
    if (kinds.length) D.cards.forEach((_, i) => out.push(inCards(kinds[i % kinds.length], i, xp)));
    return out;
  }
  function inCards(k, i, xp) {         // the i-th deal in cards, of construct k: how many Standard cards, or as many of a rarer one as they are worth (at least one), at that price
    const D = C(), worth = LFRarity.of(k).worth, n = LFLevel.cards(D.cards[i] / worth, xp), at = LFLevel.price, was = at(n * worth * D.card, xp), price = at(n * worth * D.card * (1 - (D.off[i] || 0)), xp);
    return Object.assign({cards: {[k]: n}, price}, price < was ? {was} : {});
  }
  // a deal in a construct that has been switched off since (js/core/labs.js: here) is in another of yours now; the rest of the day's stay as they are. True when there was one
  function swap(pro, inv) {
    const r = pro.deals, kind = d => d.cards ? Object.keys(d.cards)[0] : null, gone = d => !!kind(d) && !LFLabs.here(kind(d)); if (!r.list.some(gone)) return false;
    const rare = C().rare || {}, has = new Set(r.list.map(kind)), all = Object.keys(I.rollCards(99, 99, inv, I.rng(`${pro.id}:deals${r.day}:swap`))).sort((a, b) => has.has(a) - has.has(b) || (LFBalance.of(a).rarity in rare) - (LFBalance.of(b).rarity in rare));
    if (!all.length) return false;
    let n = 0; r.list = r.list.map((d, i) => gone(d) ? inCards(all[n++ % all.length], i - 1, pro.xp) : d); return true;   // (the first is the free one: js/config.js)
  }
  // today's deals, made the first time they are asked for; true when they are new (the caller saves). A record from a day still to come
  // (the phone's date had been set ahead) starts again too; one day ahead is a flight west, and stays
  function today(pro, inv, labN, now) {
    const d = LFDaily.day(now), r = pro.deals || (pro.deals = fresh());
    if (r.list.length && r.day >= d && r.day <= d + 1) return swap(pro, inv);
    pro.deals = {day: d, list: roll(pro.id + ':deals' + d, inv, labN, pro.xp), got: []};
    return true;
  }
  const left = (now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;   // ms until the next ones
  function take(pro, inv, i, labN, now) {   // {deal, i, got}, or null: gone, not enough credits, or no longer today's
    if (today(pro, inv, labN, now)) return null;
    const r = pro.deals, d = r.list[i];
    if (!d || r.got.includes(i) || pro.coins < d.price) return null;
    pro.coins -= d.price; r.got.push(i);
    const out = {deal: d, i};
    if (d.cards) out.got = {coins: 0, cards: d.cards, mats: {}, bp: []};
    else if (d.coins) out.got = {coins: LFLevel.credits(d.coins, pro.xp), mats: {}, bp: []};
    else if (d.bundle) out.got = {coins: 0, mats: I.rollElements(LFRewards.atomsIn(d.bundle, pro.xp), inv, labN, I.rng(`${pro.id}:deal${r.day}:${i}`)), bp: []};
    if (out.got) I.grant(pro, inv, out.got);
    return out;
  }
  const free = pro => { const r = pro.deals; return !!r && r.list.some((d, i) => !d.price && !r.got.includes(i)); };
  return {fresh, clean, roll, today, left, take, free};
})();
