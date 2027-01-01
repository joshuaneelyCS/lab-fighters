// Gifts: something the owner gives a player from nothing (their brother, a tester): Credits, Platinum Credits, robot colours, songs,
// constructs, specimen cases and the Bad Pass's Bad lane. The owner's phone sends one from a friend's card on the Social tab
// (js/ui/send.js); the matchmaking server keeps it until the player's phone has it in its save (server/src/index.js, "Gifts"), so a
// phone that was put away gets it the next time the game is opened. pro.gifts remembers the ids already in, so none comes twice.
// g, as it travels: {coins, bucks, skins: [id], songs: [id], cards: {construct: n}, cases: {tier: n}, pass: true}
// and tester: n, the Founding Tester badge with that number (js/core/tester.js), which travels among the skins as 'tester-n' (wire), as the
// server passes on only what it knows; an older copy of the game leaves such a gift on the server until it has updated (newer)
window.LFGifts = (() => {
  const C = () => LF_CONFIG;
  const KEEP = 200;                    // ids of gifts already in, kept
  const int = (v, hi) => Math.max(0, Math.min(hi, Math.floor(+v) || 0));
  const isId = id => typeof id === 'string' && /^g[a-z0-9]{6,30}$/.test(id);
  // what can be given: what isn't everyone's already (never the developer's own suit: nobody but the game's maker has that)
  const skins = () => (C().skins || []).filter(s => (s.lab || s.pass || s.shop || s.tester || LFLooks.inPool('skin', s.id)) && !s.dev);
  const songs = () => (C().songs || []).filter(s => !s.starter);
  const cards = () => LFProgress.inv().craft.slice(), known = () => LFProgress.inv().all;   // (known: with the ones that are switched off, which a gift sent before may still hold)
  const cases = () => Object.keys(C().cases || {});
  const badge = x => { const m = /^tester-([1-9]\d{0,2})$/.exec(x); return m ? +m[1] : 0; };
  const wire = g => { const o = Object.assign({}, g); if (o.tester) { o.skins = (o.skins || []).concat('tester-' + o.tester); delete o.tester; } return o; };
  // only what this game knows (an older copy of the game takes what it can of a newer one's gift)
  function clean(g) {
    g = g && typeof g === 'object' ? g : {};
    const o = {}, ids = (v, ok) => (Array.isArray(v) ? v : []).filter((x, i, a) => ok(x) && a.indexOf(x) === i);
    const counts = (v, ok, hi) => { const r = {}; if (v && typeof v === 'object') for (const k of Object.keys(v)) { const n = int(v[k], hi); if (n && ok(k)) r[k] = n; } return r; };
    const c = int(g.coins, 1e6), b = int(g.bucks, 1e5);
    if (c) o.coins = c;
    if (b) o.bucks = b;
    const sk = ids(g.skins, x => skins().some(s => s.id === x)); if (sk.length) o.skins = sk;
    const sg = ids(g.songs, x => songs().some(s => s.id === x)); if (sg.length) o.songs = sg;
    const cd = counts(g.cards, k => known().includes(k), 999); if (Object.keys(cd).length) o.cards = cd;
    const cs = counts(g.cases, k => cases().includes(k), 20); if (Object.keys(cs).length) o.cases = cs;
    if (g.pass === true) o.pass = true;
    const ts = LFTester.ok(g.tester) ? g.tester : (Array.isArray(g.skins) ? g.skins : []).map(badge).find(Boolean); if (ts) o.tester = ts;
    return o;
  }
  const empty = g => !Object.keys(clean(g)).length;
  // does it hold something this copy of the game hasn't heard of? (a construct made since: taken now, it would be thrown away)
  const newer = g => { const c = clean(g), n = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0; return ['skins', 'songs', 'cards', 'cases'].some(k => n((g || {})[k]) > n(c[k]) + (k === 'skins' && c.tester && !g.tester ? 1 : 0)); };
  const had = id => LFProgress.pro.gifts.includes(id);
  // into your save, once, and saved: what it gave you that you didn't have ({new constructs, cases to open, ...}). null: it was in already
  function apply(id, g) {
    const P = LFProgress, p = P.pro;
    if (!isId(id) || p.gifts.includes(id)) return null;
    g = clean(g);
    const out = {coins: 0, bucks: 0, skins: [], songs: [], cards: {}, fresh: [], cases: [], pass: false};
    if (g.coins) { p.coins = Math.min(9999999, p.coins + g.coins); out.coins = g.coins; }
    if (g.bucks) { p.bucks = Math.min(9999999, p.bucks + g.bucks); out.bucks = g.bucks; }
    for (const s of g.skins || []) if (!P.hasSkin(s)) { p.skins.push(s); out.skins.push(s); }
    if (g.tester) { p.tester = g.tester; out.tester = g.tester; }
    for (const s of g.songs || []) if (!p.songs.includes(s)) { p.songs.push(s); out.songs.push(s); }
    if (g.cards) {                     // the first card of a construct you don't have is the construct itself
      const inv = P.inv();
      out.fresh = Object.keys(g.cards).filter(k => !inv.own[k]);
      LFInventory.grant(p, inv, {coins: 0, cards: g.cards});
      out.cards = g.cards;
    }
    for (const [tier, n] of Object.entries(g.cases || {})) for (let i = 0; i < n; i++) out.cases.push(LFRewards.addCase(p, tier, 'gift'));
    if (g.pass) {                      // the Bad Pass's Bad lane, as if bought
      if (!p.pass || p.pass.id !== C().pass.id) p.pass = LFPass.fresh();
      if (!p.pass.own) { p.pass.own = true; out.pass = true; }
    }
    p.gifts.push(id); if (p.gifts.length > KEEP) p.gifts.splice(0, p.gifts.length - KEEP);
    P.save();
    return out;
  }
  return {clean, wire, empty, newer, apply, had, isId, skins, songs, cards, cases};
})();
