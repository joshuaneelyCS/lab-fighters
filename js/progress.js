// The progression controller: the one place the game and the progression modules meet. The game hands it a host (its
// inventory, its save, its sounds and screens); everything that changes the progression record goes through here and
// is saved before anything is shown, so a refresh can never hand a reward out twice.
window.LFProgress = (() => {
  let H = null;                        // the game's host object
  const subs = new Set();
  const CF = () => LF_CONFIG;
  const pro = () => LFSave.pro;
  const inv = () => ({mats: H.ob.mats, bp: H.ob.bp, own: H.ob.own, cards: H.CARDS, craft: H.CRAFT});
  function save() { pro().deck = H.CRAFT.filter(k => H.ob.own[k]); H.save(); emit(); }
  const emit = () => { for (const f of subs) try { f(); } catch (err) { console.error(err); } };

  function init(host) {
    H = host;
    const p = pro();
    if (H.ob.step === 'done' && !p.tutorial) {          // finished training before progression existed: straight into Lab 1
      p.tutorial = true; p.welcome = true;
      if (!p.tutorialPaid) { p.tutorialPaid = true; p.coins += CF().coins.tutorial; }
    }
    if (p.live && CF().rating.abandonIsLoss) {         // a ranked match was left unfinished: it counts as a defeat
      LFRanked.settle(p, p.live.id, 'loss', {abandoned: true});
      p.notice = `Your last ranked match against ${p.last && p.last.opp ? p.last.opp.name : 'your opponent'} was left unfinished, so it counted as a defeat.`;
    } else if (p.live) p.live = null;
    p.xp = Math.max(p.xp, LFLevel.fromCards(H.ob.lvl));   // upgrades made before levels existed still count
    save();
  }
  // ---------- training ----------
  const tutorialDone = () => pro().tutorial;
  function finishTutorial() {           // once: Lab 1, 0 RP and 100 coins
    const p = pro();
    if (p.tutorial) return false;
    p.tutorial = true; p.welcome = true; p.rp = 0; p.best = Math.max(p.best, 0); p.labMax = Math.max(1, p.labMax);
    if (!p.tutorialPaid) { p.tutorialPaid = true; p.coins += CF().coins.tutorial; }
    save();
    return true;
  }
  // ---------- ranked ----------
  function findRequest(o = {}) {
    const p = pro(), d = H.devPick ? H.devPick() : {};
    return {rp: p.rp, recent: p.recent, levels: Object.assign({}, H.ob.lvl), maxLv: H.MAXLV, matches: p.stats.matches, level: level().level,
      personality: o.personality || d.personality || null, skillRp: o.skillRp != null ? o.skillRp : d.skillRp != null ? d.skillRp : null};
  }
  function startMatch(opp) { const id = LFRanked.begin(pro(), opp); save(); return id; }
  function endMatch(id, result, o = {}) { const rec = LFRanked.settle(pro(), id, result, o); save(); return rec; }
  // ---------- coins ----------
  function upgradeCoins(lv) {           // coins to take a card from level lv to lv + 1 (free while training only if upgradeCoinsInTraining is off)
    if (!pro().tutorial && !CF().upgradeCoinsInTraining) return 0;
    return CF().upgradeCoins[lv - 1] || 0;
  }
  const coins = () => pro().coins;
  function spend(n) { if (n < 0 || pro().coins < n) return false; pro().coins -= n; return true; }   // the caller saves
  // ---------- your level (js/core/level.js): card upgrades earn XP, and each level adds health ----------
  const level = () => LFLevel.of(pro().xp);
  const maxHp = () => LFLevel.hp(level().level);
  function upgradeXp(lv) { return LFLevel.forUpgrade(lv); }   // XP for taking a card to level lv
  function gainXp(n) {                  // the caller saves. {xp: gained, from, to: levels before and after, hp: health now}
    const p = pro(), was = level().level;
    n = Math.max(0, Math.floor(+n || 0));
    p.xp = Math.min(9999999, p.xp + n);
    const now = level().level;
    return {xp: n, from: was, to: now, up: now > was, hp: LFLevel.hp(now), hpWas: LFLevel.hp(was)};
  }
  // ---------- rewards ----------
  const labN = () => LFLabs.of(pro().rp).n;
  const labMaxN = () => pro().labMax;
  function claim(id) { const out = LFRewards.claim(pro(), inv(), id, labMaxN()); if (out) save(); return out; }
  function openCase(caseId) { const got = LFRewards.openCase(pro(), inv(), caseId, labMaxN()); if (got) save(); return got; }
  function grantCase(tier, src) { const c = LFRewards.addCase(pro(), tier, src); save(); return c; }
  function buy(itemId) {                // coins only
    const it = CF().shop.find(s => s.id === itemId);
    if (!it || !pro().tutorial || pro().coins < it.price) return null;
    pro().coins -= it.price; pro().bought++;
    let out = {item: it};
    if (it.mats) { LFRewards.grant(pro(), inv(), {coins: 0, mats: it.mats, bp: []}); out.mats = it.mats; }
    if (it.case) out.case = LFRewards.addCase(pro(), it.case, 'shop');
    save();
    return out;
  }
  function popPromo() { const n = pro().promo.shift(); if (n) save(); return n || null; }
  function takeNotice() { const n = pro().notice; if (n) { pro().notice = null; save(); } return n; }
  function takeWelcome() { const w = pro().welcome; if (w) { pro().welcome = false; save(); } return w; }
  // ---------- developer tools (the dev menu only) ----------
  const dev = {
    addRp(n) {                          // straight onto your rating (down to 0, ignoring floors); crossing into a lab promotes you as a win would
      const p = pro(); p.rp = Math.max(0, p.rp + n); p.best = Math.max(p.best, p.rp);
      if (n < 0) p.labMax = Math.min(p.labMax, Math.max(1, LFLabs.of(p.rp).n));
      const r = LFRanked.promote(p); save(); return r;
    },
    setLab(n) { const p = pro(), L = LFLabs.byN(n); p.rp = L.min; p.best = Math.max(p.best, p.rp); p.labMax = Math.min(p.labMax, n); const r = LFRanked.promote(p); p.labMax = n; save(); return r; },
    addCoins(n) { pro().coins = Math.max(0, pro().coins + n); save(); },
    addXp(n) { const r = gainXp(Math.max(0, n)); if (n < 0) pro().xp = Math.max(0, pro().xp + n); save(); return r; },
    resetTutorialFlag() { pro().tutorial = false; save(); }
  };
  // ---------- profile ----------
  function setIcon(id) { if (CF().icons.some(i => i.id === id)) { pro().icon = id; save(); } }
  return {
    init, save, on: f => { subs.add(f); return () => subs.delete(f); }, emit,
    get pro() { return pro(); }, get host() { return H; },
    tutorialDone, finishTutorial, findRequest, startMatch, endMatch, upgradeCoins, coins, spend, level, maxHp, upgradeXp, gainXp,
    labN, labMaxN, claim, openCase, grantCase, buy, popPromo, takeNotice, takeWelcome, setIcon, inv, dev
  };
})();
