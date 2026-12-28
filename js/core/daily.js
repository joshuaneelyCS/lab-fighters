// The daily gift: one a day, from the present on Home. The gifts come in LF_CONFIG.daily's order, over and over; a day you miss costs
// nothing, the next one simply waits for you. A new day starts at midnight where you are.
// The record is pro.daily {n: gifts opened so far, last: the day of the last one}. A day is a whole number (days since 1970, by the
// date on your phone), so nothing here depends on the hour, on summer time or on how long a day was.
// Nothing here touches the screen or saves: LFProgress does that, and js/ui/daily.js shows it. Every `now` is for tests.
window.LFDaily = (() => {
  const C = () => LF_CONFIG.daily, int = v => Math.max(0, Math.min(1e7, Math.floor(+v || 0)));
  const day = (now = new Date()) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
  const fresh = () => ({n: 0, last: 0});
  const clean = o => o && typeof o === 'object' ? {n: int(o.n), last: int(o.last)} : fresh();
  const rec = pro => pro.daily || (pro.daily = fresh());
  // a gift opened while the phone's date was set ahead would shut the next ones out until that date came: today counts as its day
  // instead, so the next is tomorrow's. (One day ahead is no mistake: you flew west over the date line.) True when it changed something.
  function mend(pro, now) { const r = rec(pro), t = day(now); if (r.last <= t + 1) return false; r.last = t; return true; }
  const ready = (pro, now) => day(now) > rec(pro).last;
  const at = pro => rec(pro).n % C().gifts.length;           // the gift that is next, or waiting now: its place in the row
  function next(pro, now = new Date()) {                     // when it can be opened: now, or the midnight it is waiting for
    const r = rec(pro); return ready(pro, now) ? now : new Date(now.getFullYear(), now.getMonth(), now.getDate() + Math.max(1, r.last - day(now) + 1));
  }
  function claim(pro, inv, labN, now) {                      // {reward, i, got, case}, or null when today's is already open
    if (!ready(pro, now)) return null;
    const r = rec(pro), i = at(pro), rw = C().gifts[i], I = LFInventory, out = {reward: rw, i};
    if (rw.coins || rw.bucks) out.got = {coins: LFLevel.credits(rw.coins, pro.xp), bucks: rw.bucks || 0, mats: {}, bp: []};
    else if (rw.bundle) out.got = {coins: 0, mats: I.rollElements(LFRewards.atomsIn(rw.bundle, pro.xp), inv, labN, I.rng(pro.id + ':day' + r.n)), bp: []};
    else if (rw.cats) out.got = {coins: 0, mats: {}, cats: Object.assign({}, rw.cats), bp: []};
    else if (rw.case) out.case = LFRewards.addCase(pro, rw.case, 'daily');
    if (out.got) I.grant(pro, inv, out.got);
    r.n++; r.last = day(now);
    return out;
  }
  return {day, fresh, clean, mend, ready, at, next, claim};
})();
