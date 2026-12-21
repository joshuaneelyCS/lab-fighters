// The Shop's three keepers and what each has on the shelf today (LF_CONFIG.keepers): Beau dresses you, Dizzy sells records and moves, Brick
// builds your lab. New things at midnight where you are, all for Platinum Credits. What you don't have yet comes first; once a keeper has
// nothing more for you, the shelf fills up with what you own, and says so.
// The record is pro.racks {day: the day it is for (LFDaily.day), list: {keeper: ['kind:id', ...]}}. The list is kept, not worked out again:
// buying something leaves the rest where it stood.
// A thing is {kind, id}: a look (js/core/looks.js: skin, card, song, dance, entrance, victory), a suit only the Shop sells (LF_CONFIG.skins:
// shop), or a lab item (js/core/cosmetics.js: floor, markings, railing, lights, dj, speakers, setting).
//
//   LFRacks.today(pro)          makes today's, the first time it is asked for; true when they are new (the caller saves)
//   LFRacks.list(pro)           [{id, name, sells: [{kind, id, key, name, price, own}]}], as they stand in the Shop
//   LFRacks.goods(kind)         everything of a kind that can come up      .price(kind, id)  .has(kind, id, pro)
//   LFRacks.take(pro, key)      buys it: {thing} or null (not on the shelf today, yours already, or not enough). The caller saves
// Nothing here touches the screen. Every `now` is for tests.
window.LFRacks = (() => {
  const C = () => LF_CONFIG.keepers, LOOKS = ['skin', 'card', 'song', 'dance', 'entrance', 'victory'], LAB = ['floor', 'markings', 'railing', 'lights', 'dj', 'speakers', 'setting'];
  const CO = () => window.LFCosmetics, key = (k, id) => k + ':' + id, split = x => { const i = x.indexOf(':'); return {kind: x.slice(0, i), id: x.slice(i + 1)}; };
  const suit = id => (LF_CONFIG.skins || []).find(s => s.id === id && s.shop);
  const fresh = () => ({day: 0, list: {}});
  function goods(kind) {               // (never what comes with a suit, or what everyone starts with)
    if (LOOKS.includes(kind)) return LFLooks.pool(kind).concat(kind === 'skin' ? (LF_CONFIG.skins || []).filter(s => s.shop).map(s => s.id) : []);
    return LAB.includes(kind) && CO() ? CO().items().filter(i => i.part === kind && !i.unlock.starter && !i.unlock.skin).map(i => i.ref) : [];
  }
  const sold = (kind, id) => goods(kind).includes(id);
  const has = (kind, id, p) => LAB.includes(kind) ? CO().owned(key(kind, id)) : kind === 'skin' && suit(id) ? p.skins.includes(id) : LFLooks.has(kind, id, p);
  function price(kind, id) {           // its own (keepers.price[kind:id]), or its kind's, or by how rare a lab item is
    const P = C().price; if (P[key(kind, id)]) return P[key(kind, id)]; if (P[kind]) return P[kind];
    const it = CO() && CO().byPart(kind, id); return P[it ? it.rarity : 'rare'] || P.rare;
  }
  const name = (kind, id) => LAB.includes(kind) ? CO().byPart(kind, id).name : kind === 'skin' ? (LF_CONFIG.skins.find(s => s.id === id) || {name: id}).name : LFLooks.item({kind, id}).name;
  function clean(o) {
    const n = fresh(); if (!o || typeof o !== 'object' || !o.list || typeof o.list !== 'object') return n;
    for (const k of C().shops) { const L = o.list[k.id]; if (Array.isArray(L)) n.list[k.id] = L.filter((x, i, a) => typeof x === 'string' && /^[a-z]{2,10}:[a-z0-9-]{1,48}$/.test(x) && a.indexOf(x) === i).slice(0, 12); }
    n.day = Math.max(0, Math.floor(+o.day || 0)); return n;
  }
  function roll(k, p, r) {             // one place on the shelf after another: something of its kind you don't have; then anything here you don't have; then what you do
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const slots = k.shelf.flat(), kinds = [...new Set(slots.flatMap(s => s.split('|')))], all = shuffle(kinds.flatMap(kind => goods(kind).map(id => key(kind, id)))), out = slots.map(() => null);
    const put = (own, any) => slots.forEach((s, i) => { if (out[i]) return; const ok = s.split('|'), x = all.find(x => !out.includes(x) && (any || ok.includes(split(x).kind)) && has(split(x).kind, split(x).id, p) === own); if (x) out[i] = x; });
    put(false); put(false, true); put(true); put(true, true);
    return out.filter(Boolean);
  }
  const stands = p => C().shops.every(k => (p.racks.list[k.id] || []).length && p.racks.list[k.id].every(x => { const t = split(x); return sold(t.kind, t.id); }));   // (an update may have taken something off sale)
  function today(p, now) {
    const d = LFDaily.day(now), r = p.racks || (p.racks = fresh());
    if (r.day >= d && r.day <= d + 1 && stands(p)) return false;
    const list = {}; for (const k of C().shops) list[k.id] = roll(k, p, LFInventory.rng(`${p.id}:rack${d}:${k.id}`));
    p.racks = {day: d, list}; return true;
  }
  const list = p => C().shops.map(k => ({id: k.id, name: k.name, sells: (p.racks.list[k.id] || []).map(x => { const {kind, id} = split(x); return {kind, id, key: x, name: name(kind, id), price: price(kind, id), own: has(kind, id, p)}; })}));
  function take(p, x, now) {
    if (today(p, now)) return null;
    const {kind, id} = split(x), cost = price(kind, id);
    if (!Object.values(p.racks.list).some(L => L.includes(x)) || !sold(kind, id) || has(kind, id, p) || p.bucks < cost) return null;
    if (LAB.includes(kind)) { if (!CO().grant(x, 'shop')) return null; }
    else if (kind === 'skin' && suit(id)) p.skins.push(id);
    else if (!LFLooks.win(p, {kind, id}, true)) return null;
    p.bucks -= cost; return {thing: {kind, id, key: x, name: name(kind, id), price: cost}};
  }
  return {LOOKS, LAB, fresh, clean, today, list, goods, price, has, name, take, split};
})();
