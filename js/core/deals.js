// Daily deals: what the top of the Market sells today (LF_CONFIG.deals). One is free, the rest cost credits, and each can be had
// once. New ones at midnight where you are.
// The record is pro.deals {day: the day they are for (LFDaily.day), list: today's deals, got: the places in the list already taken}.
// The list is kept, not worked out again: upgrading a construct halfway through the day doesn't change what is on offer.
// A deal: {coins | bundle | cards: {construct: how many} | case: tier}, price (0: free), was (its price before the discount).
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
      if (d.cards && typeof d.cards === 'object') { const k = Object.keys(d.cards)[0]; if (!/^[a-z]{2,16}$/.test(k || '')) return fresh(); e.cards = {[k]: int(d.cards[k], 99)}; }
      else if (LF_CONFIG.cases[d.case]) e.case = d.case;
      else if (LF_CONFIG.bundles[d.bundle]) e.bundle = d.bundle;
      else if (d.coins > 0) e.coins = int(d.coins, 999);
      else return fresh();
      n.list.push(e);
    }
    n.day = int(o.day); n.got = Array.isArray(o.got) ? [...new Set(o.got.map(x => int(x, 99)))].filter(i => i < n.list.length) : [];
    return n;
  }
  function roll(seed, inv, labN) {
    const r = I.rng(seed), D = C(), out = [Object.assign({price: 0}, D.free[Math.floor(r() * D.free.length)])];
    const kinds = Object.keys(I.rollCards(D.cards.length, D.cards.length, inv, labN, r));   // a different construct in each, while there are enough
    if (kinds.length) D.cards.forEach((n, i) => {
      const was = n * D.card, price = Math.round(was * (1 - (D.off[i] || 0)));
      out.push(Object.assign({cards: {[kinds[i % kinds.length]]: n}, price}, price < was ? {was} : {}));
    });
    if (D.last) { const it = LF_CONFIG.shop.find(s => s.case === D.last.case); out.push(Object.assign({case: D.last.case, price: D.last.price}, it && it.price > D.last.price ? {was: it.price} : {})); }
    return out;
  }
  // today's deals, made the first time they are asked for; true when they are new (the caller saves). A record from a day still to come
  // (the phone's date had been set ahead) starts again too; one day ahead is a flight west, and stays
  function today(pro, inv, labN, now) {
    const d = LFDaily.day(now), r = pro.deals || (pro.deals = fresh());
    if (r.list.length && r.day >= d && r.day <= d + 1) return false;
    pro.deals = {day: d, list: roll(pro.id + ':deals' + d, inv, labN), got: []};
    return true;
  }
  const left = (now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;   // ms until the next ones
  function take(pro, inv, i, labN, now) {   // {deal, i, got, case}, or null: gone, not enough credits, or no longer today's
    if (today(pro, inv, labN, now)) return null;
    const r = pro.deals, d = r.list[i];
    if (!d || r.got.includes(i) || pro.coins < d.price) return null;
    pro.coins -= d.price; r.got.push(i);
    const out = {deal: d, i};
    if (d.cards) out.got = {coins: 0, cards: d.cards, mats: {}, bp: []};
    else if (d.coins) out.got = {coins: d.coins, mats: {}, bp: []};
    else if (d.bundle) out.got = {coins: 0, mats: I.rollElements(LF_CONFIG.bundles[d.bundle], inv, labN, I.rng(`${pro.id}:deal${r.day}:${i}`)), bp: []};
    else if (d.case) out.case = LFRewards.addCase(pro, d.case, 'deal');
    if (out.got) I.grant(pro, inv, out.got);
    return out;
  }
  const free = pro => { const r = pro.deals; return !!r && r.list.some((d, i) => !d.price && !r.got.includes(i)); };
  return {fresh, clean, roll, today, left, take, free};
})();
