// A save from the eight classes (Alpha 2.0, on the phones on 2026-12-28 and 29), turned back: the owner went back to the original constructs. Whoever played before then gets their
// laboratory back exactly as it was, and keeps what they won since; whoever began in those days gets the original constructs, as far on as they had come.
//
//   LFCarry.is(o)              a save's ob from then (v 10)
//   LFCarry.back(o, pro)       the ob to go on with, for loadOb (index.html). Changes pro, its progression record, once: from then on the save has v 9 again
//     o.was         the ob from before the classes, kept whole by the game that turned it over. It comes back: levels, cards, atoms, and how the Lab was arranged
//     your level    the one your constructs came to, or the one you had since then on the original's scale (LEVELS), whichever is higher
//     credits       a win paid the same 300 at every level then, and pays 30 at level 1 here and more with every level: worth what they were
//     class points  those won since: atoms. Catalysts: the credits they cost
//     no was        the nine constructs of the training, upgraded evenly as far as that level goes, and whatever your clearance opens (LFProgress)
//     ob.alpha      what you had of the classes, in short: nothing is thrown away
// Only this one-time rule: nothing here saves or touches the screen, but for the match that was being played (it can't be gone on with).
window.LFCarry = (() => {
  const LEVELS = [[1, 1], [5, 20], [8, 35], [10, 47], [12, 58], [13, 70], [14, 80], [15, 88], [16, 95], [17, 98], [18, 99]];   // a level here, and the same one with the classes
  const NEED = 80, TOP = 99, WIN = 300;     // theirs: 80 RP more for each level, and what a win paid
  const WORTH = {Standard: 1, Variant: 3, Prime: 7, Hyper: 20}, MOST = 1500;   // the class points a spare card had become (an atom: 1), and the most of them there were
  const CATS = {small: 300, large: 1400, advanced: 5200};
  const ATOMS = {H: 0.26, C: 0.24, O: 0.16, Si: 0.07, Na: 0.07, Cl: 0.07, F: 0.05, Ag: 0.04, Li: 0.04};
  const NINE = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'battery', 'bear'], EXTRA = {4: 'ell', 5: 'two', 6: 'aitch', 7: 'bolt'};   // (theirs: four slots of the classes', then these four shapes for the original constructs. The h has no slot now)
  const n0 = v => Math.max(0, Math.floor(+v || 0)), obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, copy = v => JSON.parse(JSON.stringify(v));
  const is = o => !!o && typeof o === 'object' && +o.v === 10;
  function theirs(xp) { let n = 1, left = n0(xp); while (n < TOP && left >= NEED * n) left -= NEED * n++; return n >= TOP ? n : n + left / (NEED * n); }   // their level, and how far into it: 7.4
  function ours(lv) {                // the same one here
    const L = LEVELS; if (lv >= L[L.length - 1][1]) return L[L.length - 1][0];
    const i = Math.max(1, L.findIndex(p => p[1] > lv)), [a, x] = L[i - 1], [b, y] = L[i];
    return a + (b - a) * (lv - x) / (y - x);
  }
  function rp(lv) { let t = 0, n = 1; for (; n < Math.floor(lv); n++) t += LFLevel.need(n); return Math.floor(t + (lv - Math.floor(lv)) * LFLevel.need(n)); }
  const known = k => typeof k === 'string' && LFBalance.CONSTRUCTS.some(c => c.id === k);
  const points = w => { let p = 0; for (const k in obj(w.mats)) p += n0(w.mats[k]); for (const k in obj(w.cards)) if (known(k)) p += n0(w.cards[k]) * (WORTH[LFBalance.of(k).rarity] || 1); return Math.min(MOST, p); };
  function even(ids, xp) {           // their levels when all this RP went into them, the lowest first
    const lv = LFRarity.starts(ids); let left = n0(xp);
    for (;;) { const k = ids.reduce((a, b) => LFRarity.next(b, lv[b]) < LFRarity.next(a, lv[a]) ? b : a), c = LFRarity.rp(k, lv[k]); if (!(c > 0) || c > left) return lv; left -= c; lv[k] = LFRarity.next(k, lv[k]); }
  }
  function back(o, pro) {
    const was = o.was && typeof o.was === 'object' && !Array.isArray(o.was) ? copy(o.was) : null, mid = !!was && !!was.fresh && !pro.tutorial;   // mid: in the middle of the original training when the classes came, and never past theirs
    const w = was && (mid || !was.fresh) ? was : null, at = ours(theirs(pro.xp)), fits = obj(w && w.lvl), lvl = {};
    if (was) delete was.fresh;
    for (const k in fits) if (known(k)) lvl[k] = LFRarity.fit(k, fits[k]);
    const xp = Math.max(w ? LFLevel.fromCards(lvl) : 0, mid ? 0 : rp(at)), per = Math.max(1, WIN / (30 * (1 + 1.8 * (LFLevel.of(xp).level - 1))));
    // what was won since
    let coins = n0(pro.coins), pts = o.head ? n0(o.head.pts) : 0;
    for (const k in obj(o.cats)) coins += n0(o.cats[k]) * (CATS[k] || 0);
    for (const g of (pro.goals && pro.goals.list) || []) if (g.at >= g.n && !g.paid) coins += n0(g.coins);   // (today's goals are drawn again: one that was finished is paid)
    for (const k in obj(o.mats)) pts += n0(o.mats[k]);
    pts = Math.max(0, pts - (w ? points(w) : 0));
    pro.coins = Math.min(9999999, Math.round(coins / per)); pro.xp = xp;
    // the laboratory
    const done = w && (w.step === 'done' || !pro.tutorial), n = w || {v: 9, mats: {}, cards: {}};
    if (!done && pro.tutorial) {     // trained, but not here (or only in part): the training's constructs are theirs, and it is behind them
      const lv = w ? {} : even(NINE, xp);
      Object.assign(n, {v: 9, step: 'done', got: true, won: 3, opened: 3, chest: 0, cp: 3, clr: 1, nine: 1, kits: 1, mats: obj(n.mats), lvl: Object.assign({}, obj(n.lvl), lv), les: {hand: 1, laser: 1, ball: 1, bear: 1}});
      n.own = Object.assign({}, obj(n.own), Object.fromEntries(NINE.map(k => [k, 1]))); n.bp = Object.assign({}, obj(n.bp), Object.fromEntries(NINE.map(k => [k, 1])));
    } else if (!w) Object.assign(n, {step: 'spear', kits: 1, clr: 1, nine: 1});   // never got through any training: from the beginning
    if (pts) { n.mats = obj(n.mats); for (const a in ATOMS) n.mats[a] = n0(n.mats[a]) + Math.ceil(pts * ATOMS[a]); }
    if (w) { n.cards = obj(n.cards); for (const k in obj(o.cards)) if (known(k)) n.cards[k] = n0(n.cards[k]) + n0(o.cards[k]); }
    if (Array.isArray(o.deck)) { const D = n.deck = Array(LFSlots.SLOTS.length).fill(null), late = []; for (const i in EXTRA) { const k = String(o.deck[i]), m = /_mirror$/.test(k) ? 'mirror' : k, at = LFSlots.at(EXTRA[i]); if (!known(m)) continue; if (at >= 0) D[at] = m; else late.push(m); } for (const m of late) { const i = D.findIndex((q, j) => !q && !LFSlots.isCore(j)); if (i >= 0) D[i] = m; } }   // (what was under their h: into a special slot they had left empty, if there is one)
    const some = v => Object.fromEntries(Object.entries(obj(v)).filter(([, x]) => +x > 0)), up = Object.fromEntries(Object.entries(obj(o.lvl)).filter(([k, x]) => k.includes('_') && x > 1));
    n.alpha = {spec: typeof o.spec === 'string' ? o.spec : null, lvl: up, xp: some(o.xp), mats: some(o.mats), cats: some(o.cats), deck: Array.isArray(o.deck) ? o.deck.slice(0, 8) : []};
    // the record: nothing in it is of the classes any more
    const clean = b => Object.fromEntries(Object.entries(obj(b)).filter(([k]) => known(k) || k in ATOMS));
    pro.opened = pro.opened.map(x => { const c = Object.assign({}, x, {cards: clean(x.cards), mats: clean(x.mats), bp: (Array.isArray(x.bp) ? x.bp : []).filter(known)}); delete c.cats; return c; });
    pro.won = pro.won.filter(known); pro.goals = LFGoals.fresh(); pro.deals = LFDeals.fresh(); pro.racks = LFRacks.fresh(); pro.live = null; pro.last = null;
    try { localStorage.removeItem('lf.resume'); } catch (err) {}   // (a match of theirs can't be gone on with here)
    return n;
  }
  return {is, back, theirs, ours, rp, points};
})();
