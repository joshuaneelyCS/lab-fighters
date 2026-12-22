// Looks: what a player wears, does and plays. The robot's colour, its dance, your records, your Title Card, your entrance, your victories.
// Everyone starts with one of each (LF_CONFIG.looks: base) and wins the rest (its pool) out of cases: for certain the first few times, so a
// new player sees that cases hold them, and after that now and then. This file says which you have and what a case gives; it draws nothing.
//
// Where they are kept: a colour in pro.skins and a song in pro.songs, as when they are won any other way (the Bad Pass, a gift); the rest in
// pro.looks.own as 'kind:id'. pro.looks: {v, own, fresh: won and not yet seen in Customize, first: how many of LF_CONFIG.looks.first you have had,
// picked: what they have chosen in training, and 'lab' once they have been shown how to change their lab (js/ui/guide.js)}.
// A save from before this (2026-12-18) had everything, and keeps it.
//
//   LFLooks.KINDS                  the kinds, in order            .inPool(kind, id)   does it come out of cases?
//   LFLooks.has(kind, id)          is it yours? (what isn't in a pool isn't held back here: true)
//   LFLooks.left(pro)              what you haven't won, [{kind, id}]
//   LFLooks.chance(pro, tier)      how likely a case has one for you: 1 for your first ones, 0 once you have them all
//   LFLooks.roll(pro, tier, seed)  what that case holds, {kind, id} or null. The same seed, the same answer
//   LFLooks.offer(kind, pro)       the ones Dr. Sky lets a new player choose from (LF_CONFIG.looks.picks), a new draw each time
//   LFLooks.pick(pro, look)        ...and the one they chose: theirs (LFProgress.pickLook puts it on)          .picked(kind)   have they chosen one?
//   LFLooks.win(pro, look)         it is yours (the caller saves)          .take(pro, look)   ...bought: nothing new to point out, and the first ones to be won still to come
//   LFLooks.price(kind, id)        what it costs in Platinum Credits (LFProgress.lookOffer says whether it is for sale to you)
//   LFLooks.item(look)             what there is to show of it: {kind, id, name, type, col}
//   LFLooks.isFresh(kind, id), fresh(kind), seen(kind)   the New! marks in Customize
window.LFLooks = (() => {
  const C = () => LF_CONFIG.looks, KINDS = Object.keys(C().kinds);
  const pro = () => LFSave.pro;
  const base = k => C().kinds[k].base, pool = k => C().kinds[k].pool, name = k => C().kinds[k].name;
  const inPool = (k, id) => !!C().kinds[k] && pool(k).includes(id);
  const bag = (p, k) => k === 'skin' ? p.skins : k === 'song' ? p.songs : p.looks.own;
  const key = (k, id) => k === 'skin' || k === 'song' ? id : k + ':' + id;
  const has = (k, id, p = pro()) => !inPool(k, id) || bag(p, k).includes(key(k, id));
  const left = (p = pro()) => KINDS.flatMap(k => pool(k).filter(id => !has(k, id, p)).map(id => ({kind: k, id})));
  const sure = p => p.looks.first < C().first.length;
  const chance = (p, tier) => !left(p).length ? 0 : sure(p) ? 1 : C().chance[tier] || 0;
  function roll(p, tier, seed) {
    const L = left(p), r = LFInventory.rng(seed + ':look'), c = chance(p, tier);
    if (!L.length || r() >= c) return null;
    const pick = a => a[Math.floor(r() * a.length)], kinds = KINDS.filter(k => L.some(l => l.kind === k)), none = kinds.filter(k => !pool(k).some(id => has(k, id, p)));
    const want = sure(p) ? C().first[p.looks.first] : null, k = kinds.includes(want) ? want : pick(none.length ? none : kinds);
    return pick(L.filter(l => l.kind === k));
  }
  function offer(k, p = pro()) {       // (no seed: every playthrough its own. Played again: ones you haven't got first)
    const c = C().picks[k], mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
    return c.ids ? c.ids.slice() : [...mix(pool(k).filter(id => !has(k, id, p))), ...mix(pool(k).filter(id => has(k, id, p)))].slice(0, c.n);
  }
  function pick(p, l) {
    if (!C().picks[l.kind] || !(inPool(l.kind, l.id) || l.id === base(l.kind))) return false;
    if (inPool(l.kind, l.id)) { take(p, l); p.looks.fresh = p.looks.fresh.filter(f => f !== l.kind + ':' + l.id); }   // (worn at once: nothing New! about it)
    if (l.kind === 'skin' && !p.looks.first) p.looks.first = 1;   // (the first of the certain ones, had)
    if (!picked(l.kind, p)) p.looks.picked.push(l.kind);
    return true;
  }
  const picked = (k, p = pro()) => p.looks.picked.includes(k);
  const price = (k, id) => { const T = (C().prices || {})[k] || {}; return T[id] || T.any || 0; };
  function take(p, l) { const b = bag(p, l.kind), q = key(l.kind, l.id); if (!b.includes(q)) b.push(q); }
  function win(p, l) {
    if (!l || !inPool(l.kind, l.id) || has(l.kind, l.id, p)) return false;
    take(p, l);
    p.looks.fresh.push(l.kind + ':' + l.id);
    if (sure(p)) p.looks.first++;
    return true;
  }
  // ---------- in the save ----------
  const blank = () => ({v: 1, own: [], fresh: [], first: 0, picked: []});
  function all(p) {                    // every one of them
    for (const l of left(p)) take(p, l);
    p.looks.first = C().first.length; p.looks.fresh = [];
  }
  function clean(o, n) {               // o: the record as it was saved; n: the one being made of it (js/core/save.js), its colours and songs in
    const L = o.looks, ids = (v, ok) => Array.isArray(v) ? v.filter((x, i, a) => typeof x === 'string' && ok(...x.split(':')) && a.indexOf(x) === i) : [];
    n.looks = blank();
    if (!L || typeof L !== 'object') { if (o.tutorial) all(n); return; }   // (from before: everything was everyone's)
    n.looks.own = ids(L.own, (k, id) => k !== 'skin' && k !== 'song' && inPool(k, id));
    n.looks.fresh = ids(L.fresh, (k, id) => inPool(k, id) && has(k, id, n));
    n.looks.picked = [...Object.keys(C().picks), 'lab'].filter(k => Array.isArray(L.picked) && L.picked.includes(k));
    n.looks.first = Math.max(0, Math.min(C().first.length, Math.floor(+L.first || 0)));
  }
  function reset(p) {                  // as a new player has them (the DEV sheet)
    p.looks = blank(); p.skins = p.skins.filter(id => !inPool('skin', id)); p.songs = p.songs.filter(id => !inPool('song', id));
    if (!has('skin', p.skin, p)) p.skin = base('skin');
    if (!has('dance', p.cele, p)) p.cele = base('dance');
    if (!has('song', p.song, p)) p.song = '';
    p.look = Object.assign({}, p.look, {card: has('card', p.look.card, p) ? p.look.card : '', entrance: has('entrance', p.look.entrance, p) ? p.look.entrance : '', wins: (p.look.wins || []).filter(id => has('victory', id, p))});
  }
  // ---------- to show ----------
  const TINT = {dance: '#ff5ae0', entrance: '#b6f23c', victory: '#ffab2e'};
  function item(l) {
    const skin = () => LF_CONFIG.skins.find(s => s.id === l.id), song = () => LF_CONFIG.songs.find(s => s.id === l.id), card = () => window.LFCards && LFCards.get(l.id);
    const o = {skin, song, card, dance: () => LF_CONFIG.celebrations.find(c => c.id === l.id), entrance: () => window.LFPresent && LFPresent.ENTRANCES[l.id], victory: () => window.LFCine && LFCine.get(l.id)}[l.kind]() || {};
    return {kind: l.kind, id: l.id, name: o.name || l.id, type: name(l.kind), col: o.col || l.kind === 'card' && o.pal && o.pal.glow || TINT[l.kind] || '#8fdcff'};
  }
  const isFresh = (k, id) => pro().looks.fresh.includes(k + ':' + id);
  const fresh = k => pro().looks.fresh.filter(x => !k || x.startsWith(k + ':')).length;
  function seen(k) { const p = pro(), n = p.looks.fresh.length; p.looks.fresh = p.looks.fresh.filter(x => !x.startsWith(k + ':')); return p.looks.fresh.length !== n; }   // (true: the caller saves)
  return {KINDS, base, pool, name, inPool, has, left, chance, roll, offer, pick, picked, win, take, price, all, reset, blank, clean, item, isFresh, fresh, seen};
})();
