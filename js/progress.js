// The progression controller: the one place the game and the progression modules meet. The game hands it a host (its
// inventory, its save, its sounds and screens); everything that changes the progression record goes through here and
// is saved before anything is shown, so a refresh can never hand a reward out twice.
window.LFProgress = (() => {
  let H = null;                        // the game's host object
  const subs = new Set();
  const CF = () => LF_CONFIG;
  const pro = () => LFSave.pro;
  const inv = () => ({mats: H.ob.mats, spare: H.ob.cards, lvl: H.ob.lvl, bp: H.ob.bp, own: H.ob.own, cards: H.CARDS, craft: H.CRAFT.filter(LFLabs.here), all: H.CRAFT});   // (craft: without the constructs that are switched off, so nothing hands them out: js/core/labs.js)
  function save() { pro().deck = H.CRAFT.filter(k => H.ob.own[k]); H.save(); emit(); }
  const emit = () => { for (const f of subs) try { f(); } catch (err) { console.error(err); } };

  function init(host) {
    H = host;
    const p = pro();
    if (H.ob.step === 'done' && !p.tutorial) {          // finished training before progression existed, or by the longer training there used to be
      p.tutorial = true; p.welcome = true; LFLooks.all(p);
      if (!p.tutorialPaid) { p.tutorialPaid = true; p.coins += CF().coins.tutorial; }
    }
    if (p.tutorial) LFRanked.catchUp(p);   // clearances that take less than they did
    if (p.live && H.resumes && H.resumes(p.live.id)) {}   // the game was lost in the middle of it: it goes straight back in (index.html, "back into a match"), which settles it if it can't
    else if (p.live && CF().rating.abandonIsLoss) {    // a ranked match was left unfinished: it counts as a defeat (quietly: Home says nothing about it)
      LFRanked.settle(p, p.live.id, 'loss', {abandoned: true});
    } else if (p.live) p.live = null;
    LFDaily.mend(p);
    if (!(p.xp > 0)) p.xp = LFLevel.fromCards(H.ob.lvl);   // upgrades made before levels existed still count (never added to RP you have: levels a card came up by itself, liftCards, earned none)
    openCards();                       // (a clearance you already have may have been given a new card)
    liftCards();
    save();
  }
  // ---------- training ----------
  const tutorialDone = () => pro().tutorial;
  function finishTutorial() {           // once: the first clearance, no Chemical X yet, 100 coins (your looks you chose on the way: pickLook)
    const p = pro();
    if (p.tutorial) return false;
    p.tutorial = true; p.welcome = true; p.rp = 0; p.best = Math.max(p.best, 0); p.labMax = Math.max(1, p.labMax);
    if (!p.tutorialPaid) { p.tutorialPaid = true; p.coins += CF().coins.tutorial; }
    openCards(); save();
    return true;
  }
  function pickLook(l) {               // chosen from the three Dr. Sky holds out (js/ui/guide.js): yours, and on
    if (!LFLooks.pick(pro(), l)) return false;
    if (l.kind === 'skin') setSkin(l.id); else if (l.kind === 'song') setSong(l.id); else if (l.kind === 'victory') setLook('wins', [l.id]);
    save(); return true;
  }
  // ---------- lab clearances ----------
  // the cards your clearances and your Chemical X have opened: any you don't have yet get their blueprint and their first atoms (the caller saves)
  const openCards = () => pro().tutorial ? LFInventory.open(inv(), pro().labMax, pro().best) : [];
  const kitOpen = it => !it.for || it.for.some(k => LFLabs.here(k) && (H.ob.own[k] || H.ob.bp[k]));   // a shop kit goes on sale with the first of its cards
  // ---------- ranked ----------
  function findRequest(o = {}) {
    const p = pro(), d = H.devPick ? H.devPick() : {};
    return {rp: p.rp, recent: p.recent, levels: Object.assign({}, H.ob.lvl), maxLv: H.MAXLV, matches: p.stats.matches, level: level().level, play: playLevel(),
      personality: o.personality || d.personality || null, skillRp: o.skillRp != null ? o.skillRp : d.skillRp != null ? d.skillRp : null};
  }
  function startMatch(opp) { const id = LFRanked.begin(pro(), opp); LFGoals.start(); save(); return id; }
  function endMatch(id, result, o = {}) { if (!pro().settled.includes(id)) LFGoals.end(pro(), mine(), result, o); const rec = LFRanked.settle(pro(), id, result, o), opened = openCards(); if (rec && opened.length) { rec.cards = opened; const at = new Set(LF_CONFIG.labs.flatMap(l => l.cards)); pro().won.push(...opened.filter(k => !at.has(k))); } save(); if (rec && !rec.abandoned && window.LFNotes) LFNotes.saw('match', {r: result, bot: !!(rec.opp && rec.opp.ai), matches: pro().stats.matches}); return rec; }   // cards: what a clearance it reached opened
  // ---------- coins ----------
  const upgradeCoins = (k, lv) => !pro().tutorial && !CF().upgradeCoinsInTraining ? 0 : LFRarity.coins(k, lv);   // credits for card k's next upgrade from level lv (free while training only if upgradeCoinsInTraining is off)
  const pays = n => LFLevel.credits(n, pro().xp);   // what a reward of n credits comes to for you: they grow with your level
  const price = it => it.pay === 'bucks' ? it.price : LFLevel.price(it.price * LFLevel.sets(pro().xp), pro().xp);   // and what an item of the shop costs you: a kit's credits grow with your level too, or atoms would be next to free; Platinum prices stay
  const kitMats = it => Object.fromEntries(Object.entries(it.mats).map(([m, n]) => [m, n * LFLevel.sets(pro().xp)]));   // the atoms in a kit, for you: more of them at once as you go
  const coins = () => pro().coins;
  const bucks = () => pro().bucks;      // Platinum Credits, the premium currency
  function spend(n) { if (n < 0 || pro().coins < n) return false; pro().coins -= n; return true; }   // the caller saves
  // ---------- your level (js/core/level.js): card upgrades earn RP (pro.xp), and each level adds health ----------
  const level = () => LFLevel.of(pro().xp);
  const maxHp = () => LFLevel.hp(level().level);
  const upgradeXp = (k, lv) => LFRarity.rp(k, lv);   // RP for card k's next upgrade from level lv
  function gainXp(n) {                  // the caller saves. {xp: gained, from, to: levels before and after, hp: health now}
    const p = pro(), was = level().level;
    n = Math.max(0, Math.floor(+n || 0));
    p.xp = Math.min(9999999, p.xp + n);
    const now = level().level; liftCards();
    return {xp: n, from: was, to: now, up: now > was, hp: LFLevel.hp(now), hpWas: LFLevel.hp(was)};
  }
  // no card of yours stays far behind your level (the owner, 2027-01-01: LF_CONFIG.player.cardGap): those that are come up, for nothing. As the game starts, with every level, and as you make a
  // construct. Not in training, whose lessons count on the levels they give. The caller saves. Returns how many came up
  function liftCards() {
    let n = 0; if (!pro().tutorial) return n;
    const you = level().level, L = H.ob.lvl; for (const k of H.CRAFT) if (H.ob.own[k]) { const to = LFRarity.lift(k, L[k], you); if (to > L[k]) { L[k] = to; n++; } }
    return n;
  }
  // the average level of the cards in your slots: what the bots go by (LFLevel.botMost)
  const playLevel = () => { const D = (H.ob.deck || []).filter(k => k && LFLabs.here(k)), L = D.length ? D : H.CRAFT.filter(k => H.ob.own[k]); return L.length ? L.reduce((t, k) => t + (H.ob.lvl[k] || 1), 0) / L.length : 0; };
  // ---------- rewards ----------
  const labN = () => LFLabs.of(pro().rp).n;
  const labMaxN = () => pro().labMax;
  function claim(id) { const out = LFRewards.claim(pro(), inv(), id, labMaxN()); if (out) save(); return out; }
  function openCase(caseId) { const got = LFRewards.openCase(pro(), inv(), caseId, labMaxN()); if (got) { save(); if (window.LFNotes) LFNotes.saw('case', {tier: got.case.tier, coins: got.coins, cards: got.cards, matches: pro().stats.matches}); } return got; }
  function grantCase(tier, src) { const c = LFRewards.addCase(pro(), tier, src); save(); return c; }
  function buy(itemId) {                // the shop's kits for credits and its cases for Platinum Credits (bundles for real money: grantPack)
    const it = CF().shop.find(s => s.id === itemId);
    const purse = it && it.pay === 'bucks' ? 'bucks' : 'coins';
    if (!it || !pro().tutorial || pro()[purse] < price(it) || !kitOpen(it)) return null;
    pro()[purse] -= price(it); pro().bought++;
    let out = {item: it};
    if (it.mats) { out.mats = kitMats(it); LFRewards.grant(pro(), inv(), {coins: 0, mats: out.mats, bp: []}); }
    if (it.case) out.case = LFRewards.addCase(pro(), it.case, 'shop');
    save();
    return out;
  }
  // the Market's daily deals (js/core/deals.js): today's list, {deal, gone} each; and taking one
  function deals() { if (LFDeals.today(pro(), inv(), labMaxN())) save(); const r = pro().deals; return r.list.map((deal, i) => ({deal, gone: r.got.includes(i)})); }
  // the Shop's keepers (js/core/racks.js): what each has on the shelf today; and buying one of them, by its key
  function racks() { if (LFRacks.today(pro())) save(); return LFRacks.list(pro()); }
  function takeRack(key) { const out = LFRacks.take(pro(), key); if (out) save(); return out; }
  const dealFree = () => pro().tutorial && deals().some(d => !d.deal.price && !d.gone);
  function takeDeal(i) { const out = pro().tutorial ? LFDeals.take(pro(), inv(), i, labMaxN()) : null; if (out) save(); return out; }
  // a bundle bought with real money (js/core/store.js): handed out and saved once per App Store transaction, before
  // the App Store is told it's done. A transaction already handed out gives nothing again ({dup: true}).
  function grantPack(packId, tx) {
    const it = (CF().packs || []).find(s => s.id === packId), p = pro();
    tx = String(tx || '');
    if (!it || !/^[\w.:-]{1,40}$/.test(tx)) return null;
    if (p.iap.includes(tx)) return {item: it, dup: true, cases: []};
    p.iap.push(tx); if (p.iap.length > 200) p.iap.splice(0, p.iap.length - 200);
    p.buys.push([tx, it.id]); if (p.buys.length > 200) p.buys.splice(0, p.buys.length - 200);
    const out = {item: it, cases: []};
    for (const [tier, n] of Object.entries(it.cases || {})) if (CF().cases[tier]) for (let i = 0; i < n; i++) out.cases.push(LFRewards.addCase(p, tier, 'store'));
    if (it.mats) { LFRewards.grant(p, inv(), {coins: 0, mats: it.mats, bp: []}); out.mats = it.mats; }
    if (it.coins > 0) { p.coins += it.coins; out.coins = it.coins; }
    if (it.bucks > 0) { p.bucks = Math.min(9999999, p.bucks + it.bucks); out.bucks = it.bucks; }
    save();
    return out;
  }
  // credits bought with Platinum Credits (LF_CONFIG.exchange). There's no way back: credits never buy those.
  function exchange(id) {
    const it = (CF().exchange || []).find(s => s.id === id), p = pro();
    if (!it || !p.tutorial || p.bucks < it.bucks) return null;
    const coins = it.coins; p.bucks -= it.bucks; p.coins += coins;
    save();
    return {item: it, coins, bucks: it.bucks};
  }
  // the Bad Pass (js/core/pass.js): a tier's reward, lane 'f' (free) or 'b' (Bad), and for Platinum Credits its Bad lane or the rest of the tier you are on
  const passReward = (lane, n) => LFPass.reward(lane, n, pro(), inv());   // what a tier of the pass gives you now: how much, and of which construct
  function claimPass(lane, n) { const out = LFPass.claim(pro(), inv(), lane, n, labMaxN()); if (out) save(); return out; }
  // the daily goals (js/core/goals.js), in the same box: today's three, how many wait to be claimed, and claiming one
  const mine = () => Object.keys(H.ob.own).filter(k => H.ob.own[k] && H.CRAFT.includes(k) && LFLabs.here(k));
  function goals() { if (!pro().tutorial) return []; if (LFGoals.today(pro(), mine())) save(); return pro().goals.list; }
  const goalsReady = () => { goals(); return pro().tutorial ? LFGoals.ready(pro()) : 0; };
  function claimGoal(i) { const out = pro().tutorial ? LFGoals.claim(pro(), i) : null; if (out) save(); return out; }
  // the daily gift (js/core/daily.js): the present on Home, once training is done
  const dailyReady = () => pro().tutorial && LFDaily.ready(pro());
  function claimDaily() { const out = pro().tutorial ? LFDaily.claim(pro(), inv(), labMaxN()) : null; if (out) save(); return out; }
  function fillPass() { const out = pro().tutorial ? LFPass.fill(pro()) : null; if (out) save(); return out; }
  function buyPass() { const ok = pro().tutorial && LFPass.buy(pro()); if (ok) save(); return ok; }
  function popPromo() { const n = pro().promo.shift(); if (n) save(); return n || null; }
  function popWon() { const w = pro().won.splice(0); if (w.length) save(); return w.filter(k => !H.ob.own[k] && LFLabs.here(k)); }   // the constructs won on the way through a clearance and not shown yet (js/ui/results.js: won)
  function takeWelcome() { const w = pro().welcome; if (w) { pro().welcome = false; save(); } return w; }
  // ---------- developer tools (the dev menu only) ----------
  const dev = {
    addRp(n) {                          // straight onto your Chemical X (down to 0, ignoring floors); crossing into a clearance promotes you as a win would
      const p = pro(); p.rp = Math.max(0, p.rp + n); p.best = Math.max(p.best, p.rp);
      if (n < 0) p.labMax = Math.min(p.labMax, Math.max(1, LFLabs.of(p.rp).n));
      const r = LFRanked.promote(p); openCards(); save(); return r;
    },
    setLab(n) { const p = pro(), L = LFLabs.byN(n); p.rp = L.min; p.best = Math.max(p.best, p.rp); p.labMax = Math.min(p.labMax, n); const r = LFRanked.promote(p); p.labMax = n; openCards(); save(); return r; },
    addCoins(n) { pro().coins = Math.max(0, pro().coins + n); save(); },
    addBucks(n) { pro().bucks = Math.max(0, pro().bucks + n); save(); },
    addXp(n) { const r = gainXp(Math.max(0, n)); if (n < 0) pro().xp = Math.max(0, pro().xp + n); save(); return r; },
    addPass(n) { const r = pro().pass; r.xp = Math.max(0, r.xp + n); pro().pass = LFPass.clean(r); save(); },
    nextDay() { const r = pro().daily; r.last = Math.min(r.last, LFDaily.day() - 1); pro().deals.day = 0; pro().racks.day = 0; pro().goals.day = 0; save(); },   // as if it were tomorrow: the next daily gift waits, new goals and new deals
    resetLooks() { LFLooks.reset(pro()); pro().skins = pro().skins.filter(id => !skin(id).shop); if (skin(pro().skin).shop) pro().skin = LFLooks.base('skin'); LFCosmetics.reset(); pro().racks.day = 0; save(); },           // as a new player has them: one of each, the next cases sure to have more
    allLooks() { LFLooks.all(pro()); save(); },
    resetPass() { pro().pass = LFPass.fresh(); save(); },
    resetTutorialFlag() { pro().tutorial = false; pro().looks.picked = []; save(); }
  };
  // ---------- profile ----------
  function setIcon(id) { if (CF().icons.some(i => i.id === id)) { pro().icon = id; save(); } }
  function setCele(id) { if ((CF().celebrations || []).some(c => c.id === id) && LFLooks.has('dance', id)) { pro().cele = id; save(); } }
  // your robot's colours (LF_CONFIG.skins): everyone's, those whose clearance you've reached, and any won (pro.skins: a case, the Bad Pass)
  const skin = id => (CF().skins || []).find(s => s.id === id) || null;
  const free = s => !s.lab && !s.pass && !s.shop && !s.dev && !s.tester && !LFLooks.inPool('skin', s.id);
  function hasSkin(id) { const s = skin(id), p = pro(); return !!s && (free(s) || s.lab && p.labMax >= s.lab || p.skins.includes(id)); }
  function setLook(k, v) {             // (js/present.js and js/cine.js check the ids)
    if (k === 'wins' && Array.isArray(v)) { pro().look = Object.assign({}, pro().look, {wins: v.filter(x => typeof x === 'string' && LFLooks.has('victory', x)).slice(0, 12)}); save(); return; }
    if (['card', 'entrance', 'title'].includes(k) && typeof v === 'string' && LFLooks.has(k, v)) { pro().look = Object.assign({}, pro().look, {[k]: v.slice(0, 24)}); save(); }
  }
  // something in Customize you haven't got, for Platinum Credits (LF_CONFIG.looks.prices). null: yours, or not for sale. {n: what it costs}; a colour
  // on a tier of the Bad Pass you have reached: {n, pass: true}, the pass itself, which hands it over at once, or {claim: true}, yours to claim there
  function lookOffer(kind, id) {
    const s = kind === 'skin' && skin(id), n = LFLooks.price(kind, id); if (kind === 'skin' ? !s || s.dev || s.tester || hasSkin(id) : LFLooks.has(kind, id)) return null;
    if (s && s.pass) {
      const i = CF().pass.tiers.findIndex(t => t.some(r => r.skin === id)), lane = i < 0 ? '' : CF().pass.tiers[i][0].skin === id ? 'f' : 'b', at = lane && LFPass.stateOf(pro(), lane, i + 1);
      if (at === 'ready') return {n: 0, pass: true, claim: true};
      if (at === 'shut') return {n: CF().pass.price, pass: true};
    }
    return n > 0 ? {n} : null;
  }
  function buyLook(kind, id) {         // {kind, id, bucks: what it cost}, or null
    const it = lookOffer(kind, id), p = pro(); if (!it || it.pass || !p.tutorial || p.bucks < it.n) return null;
    p.bucks -= it.n; LFLooks.take(p, {kind, id}); save(); return {kind, id, bucks: it.n};
  }
  function setSkin(id) { if (hasSkin(id)) { pro().skin = id; save(); return true; } return false; }
  function unlockSkin(id) { const s = skin(id); if (!s || s.dev || hasSkin(id)) return false; pro().skins.push(id); save(); return true; }   // a skin won another way (a case, the shop)
  // the game's maker's own suits (dev in LF_CONFIG.skins): only ever for the phone the matchmaking server knows as theirs (js/net/online.js,
  // when it says this phone may send gifts: the GIFTERS check). The first time, it goes on at once. What it gave, [ids]
  function maker() {
    const p = pro(), got = (CF().skins || []).filter(s => (s.dev || s.tester) && !p.skins.includes(s.id));      // (the testers' suit too, to look at and to show: not put on)
    if (!got.length) return [];
    const own = got.find(s => s.dev); p.skins.push(...got.map(s => s.id)); if (own) p.skin = own.id; save(); return got.map(s => s.id);
  }
  const skinsAt = n => (CF().skins || []).filter(s => s.lab === n);   // what reaching clearance n unlocks
  // your records (LF_CONFIG.songs): everyone's, and any won (pro.songs). When you're on Aux in a match, one of these plays
  const song = id => (CF().songs || []).find(g => g.id === id) || null;
  const songs = () => (CF().songs || []).filter(g => g.starter || pro().songs.includes(g.id)).map(g => g.id);
  function unlockSong(id) { const g = song(id); if (!g || g.starter || pro().songs.includes(id)) return false; pro().songs.push(id); save(); return true; }   // a song won (a case, a reward)
  function setSong(id) { if (id && !songs().includes(id)) return false; pro().song = id || ''; save(); return true; }   // the one of yours that plays ('': any of them)
  return {
    init, save, on: f => { subs.add(f); return () => subs.delete(f); }, emit,
    get pro() { return pro(); }, get host() { return H; },
    tutorialDone, finishTutorial, pickLook, openCards, kitOpen, kitMats, findRequest, startMatch, endMatch, upgradeCoins, pays, price, coins, bucks, spend, level, maxHp, upgradeXp, gainXp, liftCards, playLevel,
    labN, labMaxN, claim, openCase, grantCase, buy, racks, takeRack, deals, dealFree, takeDeal, grantPack, exchange, passReward, claimPass, buyPass, fillPass, dailyReady, claimDaily, mine, goals, goalsReady, claimGoal, popPromo, popWon, takeWelcome, setIcon, setCele, setLook, lookOffer, buyLook, hasSkin, setSkin, unlockSkin, maker, skinsAt, songs, setSong, unlockSong, inv, dev
  };
})();
