// What a specimen case is worth, at every clearance, by the game's own rules (tools/progress-sim.mjs plays the climb). For each one:
// how much of a card's next upgrade its cards come to (a bad, a usual and a good one), and how far the same Platinum Credits get a player
// spent on cases, against spent on credits and from there on deals, atom kits and upgrades (1 = the same). For tuning LF_CONFIG.cases, the
// prices in LF_CONFIG.shop and LF_CONFIG.exchange: a case should never be the worse buy, and never hold next to nothing.
// Nothing is drawn and no game is opened. Usage: node tools/case-worth.mjs [players 40] [Platinum Credits to spend 500] [win rate 0.55]
import { pathToFileURL } from 'url';
import { rules, play } from './progress-sim.mjs';

const TIERS = ['small', 'large', 'advanced'], copy = o => JSON.parse(JSON.stringify(o)), sum = a => a.reduce((x, y) => x + y, 0);
export function worth(w, {players = 40, spend = 500, win = 0.55} = {}) {
  const {LF_CONFIG: C, LFLevel: L, LFRarity: R, LFRewards: W, LFDeals: D} = w, price = t => (C.shop.find(i => i.case === t) || {}).price;
  // what a card costs in credits from the atom kits, at level 1
  const kits = C.shop.filter(i => i.mats), atom = {}; for (const i of kits) { const n = sum(Object.values(i.mats)); for (const m in i.mats) atom[m] = Math.min(atom[m] || Infinity, i.price / n); }
  const at = {};
  for (let i = 0; i < players; i++) play(w, {win, at: (lab, pro, inv) => (at[lab] = at[lab] || []).push({pro: copy(pro), inv: Object.assign(copy(Object.assign({}, inv, {cards: 0, craft: 0})), {cards: inv.cards, craft: inv.craft})})});
  function climb(pro, inv, deals) {    // spends every credit as well as it can: the upgrades that earn the most RP for what they cost, their missing cards from deals, then from kits
    for (let g = 0; g < 5000; g++) {
      let best = null; const f = L.price(1000, pro.xp) / 1000;
      for (const k of inv.craft) {
        if (!inv.own[k]) continue;
        const lv = inv.lvl[k], need = R.need(k, lv), n = R.atoms(k), rec = inv.cards[k].need, own = Math.min(need, inv.spare[k]), made = Math.min(need - own, ...Object.keys(rec).map(m => Math.floor(inv.mats[m] / (rec[m] * n)))), one = n * f * sum(Object.entries(rec).map(([m, q]) => q * atom[m]));
        let left = need - own - made, cost = R.coins(k, lv); const take = [];
        for (const d of deals.filter(d => d.cards && d.cards[k]).sort((a, b) => a.price / a.cards[k] - b.price / b.cards[k])) if (left > 0 && d.price / d.cards[k] < one) { take.push(d); cost += d.price; left -= d.cards[k]; }
        cost += Math.max(0, left) * one; const v = R.rp(k, lv) / Math.max(1, cost);
        if (cost <= pro.coins && (!best || v > best.v)) best = {k, lv, n, rec, own, made, cost, v, take, over: Math.max(0, -left)};
      }
      if (!best) return;
      const b = best; pro.coins -= b.cost; inv.spare[b.k] += b.over - b.own; for (const m in b.rec) inv.mats[m] -= b.rec[m] * b.n * b.made;
      pro.xp += R.rp(b.k, b.lv); inv.lvl[b.k] = R.next(b.k, b.lv); for (const d of b.take) deals.splice(deals.indexOf(d), 1);
    }
  }
  return Object.keys(at).map(Number).sort((a, b) => a - b).map(lab => {
    const got = {credits: 0, small: 0, large: 0}, share = {small: [], large: [], advanced: []};
    at[lab].forEach((s, j) => {
      const fresh = () => ({pro: copy(s.pro), inv: Object.assign({}, s.inv, {mats: copy(s.inv.mats), spare: copy(s.inv.spare), lvl: copy(s.inv.lvl), own: copy(s.inv.own)})});
      const rp = give => { const {pro, inv} = fresh(); pro.deals = null; D.today(pro, inv, lab, new Date(2030, 0, 1 + j)); const deals = pro.deals.list.slice(1); climb(pro, inv, deals); const x0 = pro.xp; give(pro, inv); climb(pro, inv, deals); return pro.xp - x0; };
      const e = C.exchange[0]; got.credits += rp(pro => { pro.coins += spend / e.bucks * e.coins; });
      for (const t of ['small', 'large']) got[t] += rp((pro, inv) => { const n = spend / price(t); for (let i = 0; i < Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); i++) W.openCase(pro, inv, W.addCase(pro, t, 'x').id, lab); });
      for (const t of TIERS) for (let i = 0; i < 20; i++) share[t].push(sum(Object.entries(W.rollCase(t, s.inv, lab, `w${lab}:${j}:${i}`, s.pro.xp).cards).map(([k, n]) => n / R.need(k, s.inv.lvl[k]))));
    });
    const at3 = t => { const a = share[t].sort((x, y) => x - y); return [0.05, 0.5, 0.95].map(p => a[Math.floor(p * (a.length - 1))]); };
    return {lab, level: sum(at[lab].map(s => L.of(s.pro.xp).level)) / at[lab].length, small: got.small / got.credits, large: got.large / got.credits, share: Object.fromEntries(TIERS.map(t => [t, at3(t)]))};
  });
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const o = {players: +process.argv[2] || 40, spend: +process.argv[3] || 500, win: +process.argv[4] || 0.55}, pc = a => a.map(x => Math.round(x * 100)).join(' / ') + '%';
  console.log(`${o.players} players, ${Math.round(o.win * 100)}% of matches won. A case's cards, as a share of their next upgrade (a bad one / a usual one / a good one), and ${o.spend} Platinum Credits in cases against in credits`);
  console.table(worth(rules(), o).map(r => ({clearance: r.lab, level: +r.level.toFixed(1), small: pc(r.share.small), large: pc(r.share.large), advanced: pc(r.share.advanced), 'small against credits': +r.small.toFixed(2), 'large against credits': +r.large.toFixed(2)})));
}
