// Unit checks of the progression core (no browser): ratings, floors, promotion, milestones, cases, matchmaking, bot skill.
// node tests/core.test.mjs
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import path from 'path';
const require = createRequire(import.meta.url), root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mem = {}; globalThis.window = globalThis;
globalThis.localStorage = {getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; }};
for (const f of ['config', 'balance', 'core/slots', 'core/labs', 'core/level', 'core/rarity', 'core/rating', 'core/daily', 'core/goals', 'core/looks', 'core/save', 'core/inventory', 'core/milestones', 'core/rewards', 'core/deals', 'core/botskill', 'core/matchmaking', 'core/ranked']) require(path.join(root, 'js', f + '.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);

// labs
eq([0, 299, 300, 599, 600, 899, 900, 1199, 1200, 2699, 2700, 9000].map(r => LFLabs.of(r).n), [1, 1, 2, 2, 3, 3, 4, 4, 5, 9, 10, 10], 'lab of RP');
ok(LF_CONFIG.labs.every((l, i) => l.min === i * 300), 'every clearance takes 300 Chemical X, no more for the later ones (the owner, 2027-01-01)');
ok(LF_CONFIG.labs.every(l => (LF_CONFIG.milestones[l.n] || []).every(([at], i, a) => at > l.min && at < l.min + 300 && (!i || at > a[i - 1][0]))), 'every reward stands inside its own clearance, in order');
eq(LFLabs.progress(150).k, 0.5, 'progress in lab 1');
// rating
const ch = (res, rp, labMax) => LFRating.change(res, {rp, labMax});
eq(ch('win', 0, 1).after, 30, 'win +30');
eq(ch('loss', 100, 1).delta, -ch('win', 100, 1).delta, 'a loss takes what a win gives');
eq(ch('loss', 100, 1).delta, -30, 'loss -30');
eq(ch('loss', 10, 1).after, 0, 'never below 0');
eq(ch('draw', 120, 1).delta, 0, 'draw 0');
eq(ch('loss', 305, 2).after, 300, 'lab 2 floor');
ok(ch('loss', 305, 2).floored, 'floored flag');
eq(['win', 'loss', 'draw'].map(LFRating.coins), [30, 10, 15], 'coins per result');

// save round trip
LFSave.load(); const P = LFSave.pro;
ok(P.rp === 0 && P.coins === 0 && P.labMax === 1 && !P.tutorial, 'fresh record');
const inv = {mats: {Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0}, bp: {crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0, spear: 1, wall: 1}, own: {spear: 1, wall: 1}, cards: {
  spear: {need: {Na: 1, Cl: 1}}, wall: {need: {Si: 1, O: 2}}, ball: {need: {C: 4, H: 6}}, crawler: {need: {H: 1, F: 1}}, hand: {need: {C: 5, H: 8}}, laser: {need: {C: 1, O: 2}}, mirror: {need: {Ag: 1}}}, craft: ['spear', 'wall', 'ball', 'crawler', 'hand', 'laser', 'mirror']};

// ranked: ten wins from 0 to 300 promotes to lab 2 once, pays 150 once, and unlocks lab 1's milestones
P.tutorial = true;
let last;
for (let i = 0; i < 10; i++) { const id = LFRanked.begin(P, LFMatchmaking.makeOpponent({rp: P.rp, recent: P.recent, levels: {}, maxLv: 4, matches: P.stats.matches})); last = LFRanked.settle(P, id, 'win'); }
eq([P.rp, P.best, P.labMax, P.stats.wins, P.stats.streak], [300, 300, 2, 10, 10], 'ten wins');
eq(P.coins, 10 * 30 + 150, 'coins: ten wins and a promotion');
eq(last.promoted, [2], 'promoted to lab 2');
eq(P.promo, [2], 'promotion queued for its celebration');
const again = LFRanked.settle(P, last.id, 'win');
eq([P.rp, P.coins, P.stats.matches], [300, 450, 10], 'settling twice pays nothing');
ok(again === P.last, 'settling twice returns the first settlement');
eq(LFRanked.settle(P, last.id, 'loss') === P.last && P.rp, 300, 'a different result for a settled match changes nothing');
// a loss at the floor stays at 300; the streak resets
let id = LFRanked.begin(P, {name: 'X', rp: 300});
LFRanked.settle(P, id, 'loss');
eq([P.rp, P.stats.streak, P.stats.losses], [300, 0, 1], 'loss at the lab 2 floor');
// abandoned: live match settled as a loss
id = LFRanked.begin(P, {name: 'Y', rp: 320}); P.rp = 345; P.best = 345;
const ab = LFRanked.settle(P, P.live.id, 'loss', {abandoned: true});
eq([ab.abandoned, P.live, P.rp], [true, null, 315], 'abandoned counts as a loss');
// no promotion repeat after dropping and climbing back (floor prevents the drop anyway)
P.rp = 310; id = LFRanked.begin(P, {name: 'Z', rp: 300}); const coins0 = P.coins; LFRanked.settle(P, id, 'win');
eq(P.coins - coins0, 30, 'no second promotion reward');

// milestones
const st = id => LFMilestones.stateOf(LFMilestones.byId(id), P);
eq(['l1:50', 'l1:100', 'l1:150', 'l1:200', 'l1:250', 'lab2', 'l2:400'].map(st), ['ready', 'ready', 'ready', 'ready', 'ready', 'claimed', 'locked'], 'milestone states');
const c50 = P.coins, r1 = LFRewards.claim(P, inv, 'l1:50', 2);
eq([r1.got.coins, P.coins - c50, st('l1:50')], [50, 50, 'claimed'], 'claim 50 coins');
eq(LFRewards.claim(P, inv, 'l1:50', 2), null, 'claim twice gives nothing');
eq(LFRewards.claim(P, inv, 'l2:400', 2), null, 'cannot claim a locked milestone');
const r2 = LFRewards.claim(P, inv, 'l1:150', 2);
eq(LFRewards.count(r2.got), 20, 'element bundle holds 20');
const r3 = LFRewards.claim(P, inv, 'l1:100', 2);
ok(r3.case && r3.case.tier === 'small' && P.cases.length === 1, 'small case onto the shelf');
// a reached milestone stays claimable after RP drops
const P2 = LFSave.fresh(); P2.best = 260; P2.rp = 120;
eq(LFMilestones.stateOf(LFMilestones.byId('l1:200'), P2), 'ready', 'reached milestone stays claimable after a drop');
// the mystery crates: one a clearance, unlocked by reaching the next; what it holds was the clearance's last reward until 2026-12-21, under the same name
{ const M = LFMilestones, all = M.all().filter(m => m.kind === 'crate'), C = LF_CONFIG.crates, p = LFSave.fresh(); p.tutorial = true; const go = n => { p.rp = n; p.best = Math.max(p.best, n); p.labMax = Math.max(p.labMax, LFLabs.of(n).n); };
  eq(all.map(m => [m.id, m.lab, m.rp]), LF_CONFIG.labs.slice(0, -1).map((l, i) => [`l${l.n}:${C[l.n].was}`, l.n, LF_CONFIG.labs[i + 1].min]), 'a crate for every clearance but the last, which the next clearance opens');
  eq([all[0].id, all[2].id, all[8].id], ['l1:250', 'l3:1150', 'l9:5850'], 'named as the rewards they were');
  ok(new Set(M.all().map(m => m.id)).size === M.all().length && !Object.keys(C).some(n => LF_CONFIG.milestones[n].some(m => (m[2] ?? m[0]) === C[n].was)), 'and no longer on the road as well');
  eq(M.crate(p), {n: 1, id: 'l1:250', ready: false, last: false}, 'you start with a locked one'); go(299); eq([M.crate(p).ready, LFRewards.claim(p, inv, 'l1:250', 1)], [false, null], 'locked right up to the next clearance');
  go(300); eq([M.crate(p), M.crates(p).length, M.ready(p).some(m => m.kind === 'crate')], [{n: 1, id: 'l1:250', ready: true, last: false}, 1, false], 'there: it is unlocked, and not one of the road\'s rewards');
  go(950); p.rp = 900; eq([M.crate(p).n, M.crates(p).length], [1, 3], 'three waiting: the first of them first');
  const got = LFRewards.claim(p, inv, 'l1:250', 1); eq([got.case.tier, p.claimed['l1:250'] != null, M.crate(p).n, LFRewards.claim(p, inv, 'l1:250', 1)], ['large', true, 2, null], 'opened: a large case, once; the next one takes its place');
  LFRewards.claim(p, inv, 'l2:650', 1); LFRewards.claim(p, inv, 'l3:1150', 1); eq([M.crate(p), p.cases.map(c => c.tier)], [{n: 4, id: 'l4:1750', ready: false, last: false}, ['large', 'large', 'advanced']], 'all opened: your clearance\'s, locked');
  const old = LFSave.fresh(); old.rp = old.best = 320; old.labMax = 2; old.claimed = {'l1:250': 1}; eq([M.crate(old).n, M.crate(old).ready], [2, false], 'whoever claimed it on the road before has had it');
  go(6200); for (const m of M.crates(p)) LFRewards.claim(p, inv, m.id, 1); eq(M.crate(p), {n: 10, id: null, ready: false, last: true}, 'the last clearance: nothing opens its yet'); }

// since 2027-01-01 every clearance takes 300: whoever is past one already is given it as the game starts, with its reward and its celebration, once; nothing claimed comes back
{ const load = o => LFSave.clean(Object.assign(LFSave.fresh(), {tutorial: true}, o)), M = LFMilestones;
  const a = load({rp: 1300, best: 1340, labMax: 4, coins: 1000, promoted: {2: 1, 3: 1, 4: 1}, claimed: {'l1:250': {t: 1}, 'l2:650': {t: 1}, 'l3:1150': {t: 1}, 'l4:1275': {t: 1}}});
  eq(a.labMax, 4, 'the save is read as it was'); const pay = LFLevel.credits(LF_CONFIG.coins.promotion, a.xp);
  LFRanked.catchUp(a); eq([a.rp, a.labMax, a.promo, a.coins], [1300, 5, [5], 1000 + pay], '1300 Chemical X was Clearance 4, and is 5: its reward is paid, its celebration waits, the Chemical X stays');
  eq(LFRanked.catchUp(a), null, 'only once'); eq([a.promo.length, a.coins], [1, 1000 + pay], '...and nothing more comes of it');
  eq(['l4:1275', 'l4:1350', 'l5:1900', 'l5:2200'].map(id => M.stateOf(M.byId(id), a)), ['claimed', 'ready', 'ready', 'locked'], 'what was claimed stays claimed where it stands now');
  eq([M.crate(a).id, M.crate(a).ready], ['l4:1750', true], 'the crate of the clearance that is full now is unlocked');
  const b = load({rp: 620, best: 690, labMax: 2, promoted: {2: 1}}); b.rp = 590; LFRanked.catchUp(b); eq([b.rp, b.labMax, b.promo], [600, 3, [3]], 'the most you ever had counts, and you are not below a clearance you have');
  const c = load({rp: 290, best: 295, labMax: 1}); eq([LFRanked.catchUp(c), c.rp, c.labMax], [null, 290, 1], 'nobody else is moved');
  const d = load({rp: 2450, best: 2480, labMax: 5, promoted: {2: 1, 3: 1, 4: 1, 5: 1}}); LFRanked.catchUp(d); eq([d.labMax, d.promo], [9, [6, 7, 8, 9]], 'several at once: each in its turn');
  const ids = M.all().map(m => m.id); ok(['l2:350', 'l2:600', 'l3:775', 'l4:1650', 'l5:2300', 'l6:2600', 'l7:3750', 'l8:4700', 'l9:5150', 'l9:5700'].every(id => ids.includes(id)), 'every reward is saved under the name it always had'); }

// cases: construct cards first, atoms to go with them, credits; ranges, opened once
const coinsB = P.coins, opened = LFRewards.openCase(P, inv, r3.case.id, 2);
const within = (n, [a, b]) => n >= a && n <= b, ofRar = (g, rar) => Object.entries(g.cards).filter(([k]) => LFBalance.of(k).rarity === rar), sumOf = l => l.reduce((s, c) => s + c[1], 0);
ok(within(opened.coins, LF_CONFIG.cases.small.coins), 'small case credits in range at level 1');
ok(within(LFRewards.count(opened), LF_CONFIG.cases.small.elements), 'small case atoms in range');
ok(within(sumOf(ofRar(opened, 'Standard')), LFRewards.range(LF_CONFIG.cases.small.cards.Standard.n, 'Standard', inv, 0)) && ofRar(opened, 'Standard').length <= 2, 'small case: its Standard cards, of at most two constructs');
eq([P.coins - coinsB, P.cases.length], [opened.coins, 0], 'case paid out and removed');
eq(LFRewards.openCase(P, inv, r3.case.id, 2), null, 'a case opens only once');
{
  const K = LF_CONFIG.cases, inR = within, bad = [], I0 = inv.craft.filter(k => inv.own[k]);
  for (const tier of ['small', 'large', 'advanced']) for (let i = 0; i < 300; i++) {
    const g = LFRewards.rollCase(tier, inv, 1, 'seed' + i), c = K[tier];
    const byRar = Object.entries(c.cards).every(([rar, d]) => { const L = ofRar(g, rar), n = sumOf(L); return L.length <= (d.kinds || 1) && (inR(n, LFRewards.range(d.n, rar, inv, 0)) || n === 0 && (d.p < 1 || !I0.some(k => LFBalance.of(k).rarity === rar))); });
    if (!(inR(g.coins, c.coins) && byRar && inR(LFRewards.count(g), c.elements) && !g.bp.length)) bad.push(tier + JSON.stringify(g));
  }
  ok(!bad.length, 'every case holds cards, atoms and credits within what it says ' + (bad[0] || ''));
  // clearances open new constructs, so no case holds one, whatever its tier and however far you are
  const none = Object.assign({}, inv, {own: {spear: 1, wall: 1}});
  ok(['small', 'large', 'advanced'].every(t => Array.from({length: 200}, (_, i) => LFRewards.rollCase(t, none, 5, 'f' + i)).every(g => Object.keys(g.cards).every(k => none.own[k]))), 'a case only holds cards of constructs you have');
  // granting: cards are counted per construct; a new one is yours from then on
  const J = LFSave.fresh(), mine = JSON.parse(JSON.stringify(Object.assign({}, none, {spare: {}})));
  LFRewards.grant(J, mine, {coins: 0, cards: {spear: 3, hand: 2}, mats: {}, bp: []});
  eq([mine.spare.spear, mine.spare.hand, !!mine.own.hand], [3, 1, true], 'cards go to their own construct; the first of a new one makes it yours');
}
eq(JSON.stringify(LFRewards.rollCase('large', inv, 1, 'same')), JSON.stringify(LFRewards.rollCase('large', inv, 1, 'same')), 'same case, same contents');
// Platinum Credits in cases: rare, in range, and rolled last, so the rest of every case is what it would have been without them
for (const [tier, lo, hi] of ['small', 'large', 'advanced'].map(t => [t, LF_CONFIG.cases[t].bucks.p - 0.02, LF_CONFIG.cases[t].bucks.p + 0.02])) {
  const K = LF_CONFIG.cases[tier], gs = Array.from({length: 4000}, (_, i) => LFRewards.rollCase(tier, inv, 1, tier + i)), hit = gs.filter(g => g.bucks);
  ok(hit.length / gs.length >= lo && hit.length / gs.length <= hi, `${tier} case: bucks in ${(hit.length / 40).toFixed(1)}% of cases, about ${K.bucks.p * 100}%`);
  ok(hit.every(g => g.bucks >= K.bucks.n[0] && g.bucks <= K.bucks.n[1]), `${tier} case: ${K.bucks.n[0]}–${K.bucks.n[1]} bucks when there are some`);
}
{
  const K = LF_CONFIG.cases.large, keep = K.bucks, strip = g => JSON.stringify(Object.assign({}, g, {bucks: undefined}));
  const withB = Array.from({length: 300}, (_, i) => LFRewards.rollCase('large', inv, 1, 'b' + i)); K.bucks = null;
  const without = Array.from({length: 300}, (_, i) => LFRewards.rollCase('large', inv, 1, 'b' + i)); K.bucks = keep;
  ok(withB.every((g, i) => strip(g) === strip(without[i])) && withB.some(g => g.bucks), 'bucks are rolled last: the credits, cards and atoms of a case are unchanged');
  const Pb = LFSave.fresh(); K.bucks = {p: 1, n: [9, 9]};
  const cb = LFRewards.addCase(Pb, 'large', 't'), gb = LFRewards.openCase(Pb, inv, cb.id, 1); K.bucks = keep;
  eq([gb.bucks, Pb.bucks, Pb.opened[0].bucks], [9, 9, 9], 'bucks out of a case go into your balance and its history');
  ok(LFMilestones.describe({case: 'small'}).lines.includes(`A ${Math.round(LF_CONFIG.cases.small.bucks.p * 100)}% chance of ${LF_CONFIG.cases.small.bucks.n.join('–')} Platinum Credits`), 'a case says its chance of bucks (the odds shown before buying)');
}

// daily deals: one free and the rest for credits, each once; the same all day, new ones at midnight
{
  const at = (d, h) => new Date(2027, 2, d, h), D = LFSave.fresh(), I = JSON.parse(JSON.stringify(Object.assign({}, inv, {spare: {}, own: {spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1}}))), C = LF_CONFIG.deals;
  D.tutorial = true; D.coins = 1000;
  ok(LFDeals.today(D, I, 1, at(3, 9)) && !LFDeals.today(D, I, 1, at(3, 23)), 'today\'s deals are made once, and stay all day');
  const list = JSON.parse(JSON.stringify(D.deals.list)), cards = list.filter(d => d.cards);
  eq([list.filter(d => !d.price).length, list[0].price, cards.length, list.length, list.some(d => d.case)], [1, 0, C.cards.length, C.cards.length + 1, false], 'one free, then cards; never a case');
  eq(cards.map(d => Object.entries(d.cards)[0]).map(([k, n]) => n), cards.map((d, i) => Math.max(1, Math.round(C.cards[i] / LFRarity.of(Object.keys(d.cards)[0]).worth))), 'as many Standard cards as the settings say, or as many of a rarer one as they are worth');
  ok(cards.every(d => { const [k, n] = Object.entries(d.cards)[0]; return (d.was || d.price) === LFLevel.price(n * LFRarity.of(k).worth * C.card, D.xp); }), 'a card costs what it is worth, at your level');
  ok(new Set(cards.map(d => Object.keys(d.cards)[0])).size === cards.length && cards.every(d => I.own[Object.keys(d.cards)[0]]), 'a different construct in each, all of them yours');
  ok(list.filter(d => d.was).every(d => d.price < d.was), 'a discount is a discount');
  ok(LFDeals.free(D), 'the free one waits');
  const f = LFDeals.take(D, I, 0, 1, at(3, 10)); ok(f && D.coins >= 1000 && !LFDeals.free(D), 'the free one costs nothing');
  eq(LFDeals.take(D, I, 0, 1, at(3, 11)), null, 'and can be had once');
  const c0 = D.coins, k = Object.keys(list[1].cards)[0], b = LFDeals.take(D, I, 1, 1, at(3, 12));
  eq([c0 - D.coins, I.spare[k], !!b], [list[1].price, list[1].cards[k], true], 'a card costs its price and goes to its construct');
  D.coins = 3; eq([LFDeals.take(D, I, 2, 1, at(3, 12)), D.coins], [null, 3], 'without the credits, nothing happens');
  ok(LF_CONFIG.shop.filter(i => i.case).length === 3 && LF_CONFIG.shop.every(i => !i.case || i.pay === 'bucks'), 'cases are sold for Platinum Credits only');
  eq(LFDeals.clean({day: 1, list: [{price: 0, coins: 15}, {price: 90, case: 'small', was: 120}], got: [0]}).list.length, 0, 'a day\'s deals from when one was a case for credits are made again');
  ok(LFDeals.left(at(3, 23)) === 3600e3, 'the time left runs to midnight');
  eq(LFDeals.take(D, I, 2, 1, at(4, 0)), null, 'yesterday\'s deal can\'t be bought after midnight');
  ok(LFDeals.free(D) && D.deals.got.length === 0 && JSON.stringify(D.deals.list) !== JSON.stringify(list), 'a new day: new deals, a new free one');
  eq([LFDeals.clean({day: 1, list: [{price: 0, case: 'mega'}]}).list.length, LFDeals.clean('x').list.length, LFDeals.clean({day: 2, list: [{coins: 1e9, price: -5}], got: [0, 7, 0]})].map(x => JSON.stringify(x)), ['0', '0', '{"day":2,"list":[{"price":0,"coins":999}],"got":[0]}'], 'a damaged record of deals hands out nothing extra');
}

// persistence: one write, read back the same
LFSave.bind(() => ({ob: {v: 5}, rec: {w: 1, l: 0}}));
LFSave.persist(); const saved = JSON.parse(mem.labfighters);
ok(saved.sv === LF_CONFIG.save.version && saved.pro.rp === P.rp && saved.ob.v === 5, 'one document holds the record and the game');
LFSave.load(); eq([LFSave.pro.rp, LFSave.pro.coins, LFSave.pro.settled.length], [P.rp, P.coins, P.settled.length], 'record survives a reload');
// a damaged save can't hand out extras
mem.labfighters = JSON.stringify({pro: {rp: -50, coins: 'lots', labMax: 9, cases: [{id: 'x', tier: 'mega'}], claimed: {'<script>': 1}}});
LFSave.load(); eq([LFSave.pro.rp, LFSave.pro.coins, LFSave.pro.labMax, LFSave.pro.cases.length, Object.keys(LFSave.pro.claimed).length], [0, 0, 9, 0, 0], 'damaged save cleaned');
// Platinum Credits, the premium currency: none in a new save or an old one, kept across a reload, never anything but a whole number from 0
eq(LFSave.fresh().bucks, 0, 'a new save has no bucks');
const bucksOf = v => { mem.labfighters = JSON.stringify({pro: v === undefined ? {rp: 10} : {bucks: v}}); LFSave.load(); return LFSave.pro.bucks; };
eq([undefined, 260, -5, 'lots', null, 1.9, 1e12].map(bucksOf), [0, 260, 0, 0, 0, 1, 9999999], 'bucks: an old save, a reload, damaged values');

// matchmaking: RP spread, no repeated names, decks
const recent = [];
for (let i = 0; i < 300; i++) {
  const o = LFMatchmaking.makeOpponent({rp: 500, recent, levels: {spear: 2}, maxLv: 4, matches: 20});
  if (Math.abs(o.rp - 500) > 75) { ok(false, 'opponent RP out of range ' + o.rp); break; }
  if (recent.slice(-12).includes(o.name)) { ok(false, 'repeated name ' + o.name); break; }
  recent.push(o.name);
  if (!o.ai || !o.skill || !o.personality || !o.tier) { ok(false, 'opponent missing fields'); break; }
}
ok(true, 'matchmaking loop');
// a bot's level and its cards' come from its clearance: they climb with Chemical X and stay in the clearance's range. But they come down to the cards you play with, and never go up with them
{
  const R = LF_CONFIG.matchmaking.botLevels, start = k => LFRarity.of(k).start, avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  ok(LF_CONFIG.labs.every(l => R[l.n] && R[l.n][0] <= R[l.n][1] && (l.n === 1 || R[l.n][0] >= R[l.n - 1][1])), 'every clearance has a range, each starting where the last one ended');
  const bots = (rp, you = {}) => Array.from({length: 400}, () => LFMatchmaking.makeOpponent(Object.assign({rp, recent: [], own: [], matches: 30}, you)));
  let last = 0;
  for (const rp of [0, 150, 340, 420, 680, 780, 1000, 1150, 1290, 1540, 9000]) {
    const a = bots(rp), m = avg(a.map(o => o.level));
    ok(a.every(o => o.level >= R[o.lab][0] && o.level <= R[o.lab][1]), `levels in their clearance's range at ${rp}`);
    ok(new Set(a.map(o => o.level)).size > 1, `levels vary at ${rp}`);
    ok(m >= last - 0.1, `levels climb: ${m} at ${rp} after ${last}`); last = m;
    ok(a.every(o => Object.entries(o.levels).every(([k, l]) => l >= Math.max(1, start(k)) && l >= o.level - 1 && l <= Math.max(start(k), o.level + 1))), `every card is at its level, give or take one (a rare one never under the level it starts at) at ${rp}`);
  }
  const strong = {level: 20, levels: {spear: 20, wall: 20, crawler: 20}, play: 20, maxLv: 999}, a = bots(400), b = bots(400, strong);
  ok(b.every(o => o.level <= R[2][1] && o.levels.spear < 12) && Math.abs(avg(a.map(o => o.level)) - avg(b.map(o => o.level))) < 0.4, 'high cards of yours never make a bot stronger than its clearance (the owner, 2026-12-17)');
  // the owner, 2027-01-01: "opponents that have cards that are like 5 levels, 10 levels higher than mine"
  const M = LF_CONFIG.matchmaking, cards = o => ['spear', 'wall'].concat(Object.keys(o.deck).filter(k => o.deck[k])).map(k => o.levels[k]);
  for (const [rp, play] of [[2850, 10], [2850, 12.4], [1700, 8], [1000, 5], [400, 2], [0, 1]]) { const c = bots(rp, {play}), top = Math.max(2, Math.round(play) + M.botAbove), m = avg(c.flatMap(cards));
    ok(c.every(o => Math.max(...cards(o)) <= top && o.level < top && o.level >= 1), `no card of a bot more than ${M.botAbove} levels over yours (${play} at ${rp} Chemical X), nor its own level`);
    ok(play < 5 || Math.abs(m - play) <= 1, `...and together they are about yours: ${m.toFixed(1)} for ${play}`); }
  M.botNear = false; ok(avg(bots(2850, {play: 8}).map(o => o.level)) > 14, 'switched off in the Balance Lab, its clearance alone decides'); M.botNear = true;
  M.botAbove = 5; ok(bots(2850, {play: 8}).some(o => Math.max(...cards(o)) > 10), '...and how far over yours is a setting too'); M.botAbove = 2;
  if (process.argv.includes('--levels')) for (const l of LF_CONFIG.labs) for (const rp of [l.min, l.min + 150]) { const s = bots(rp), c = s.flatMap(o => Object.values(o.levels)); console.log(`clearance ${l.n}, ${rp} X: bot levels ${Math.min(...s.map(o => o.level))}-${Math.max(...s.map(o => o.level))} (avg ${avg(s.map(o => o.level)).toFixed(1)}), health avg ${avg(s.map(o => LFLevel.hp(o.level))).toFixed(0)}, cards ${Math.min(...c)}-${Math.max(...c)} (avg ${avg(c).toFixed(1)})`); }
}
// a bot's cards: the ones a player who climbed to its clearance would have, a few at first and more with each clearance, the rare ones not for everyone (the owner, 2026-12-20)
{
  const Q = LF_CONFIG.matchmaking.cards, R = k => LFBalance.of(k).rarity, opened = n => LFLabs.constructs((LFLabs.next(LFLabs.byN(n)) || {min: Infinity}).min - 1), avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const has = o => ['spear', 'wall'].concat(Object.keys(o.deck).filter(k => o.deck[k])), all = LFBalance.ids(), mid = l => l.min + ((LFLabs.next(l) || {min: LF_CONFIG.matchmaking.botTop}).min - l.min) / 2;
  const bots = (rp, you = {}) => Array.from({length: 600}, () => LFMatchmaking.makeOpponent(Object.assign({rp, recent: [], matches: 30}, you))), hypers = o => has(o).filter(k => R(k) === 'Hyper').length;
  ok(LF_CONFIG.labs.every(l => Q.count[l.n] && Q.count[l.n][0] <= Q.count[l.n][1] && (l.n === 1 || Q.count[l.n][0] >= Q.count[l.n - 1][0] && Q.count[l.n][1] >= Q.count[l.n - 1][1])) && Q.count[1][1] <= 5 && Q.count[10][1] === LFSlots.SLOTS.length, 'every clearance says how many cards a bot plays with, never fewer than the one before, a few at first');
  ok(all.every(k => Q.has[R(k)] && Q.play[R(k)]), 'every card\'s rarity says how likely a bot has it');
  let last = 0, rare = -1;
  for (const l of LF_CONFIG.labs) {
    const a = bots(mid(l)), open = opened(l.n), m = avg(a.map(o => has(o).length));
    ok(a.every(o => has(o).every(k => opened(o.lab).includes(k) && open.includes(k))), `Clearance ${l.n}: no card its clearance hasn't opened, nor yours`);
    ok(a.every(o => has(o).concat(Object.keys(o.levels)).every(k => LFLabs.opensAt(k) <= Math.min(o.rp, mid(l)))), `Clearance ${l.n}: nor any that takes more Chemical X than it has, or you`);
    ok(a.every(o => has(o).length <= Math.max(Q.count[o.lab][1], 6) && has(o).length >= Math.min(Q.count[o.lab][0] - 4, opened(o.lab).length)), `Clearance ${l.n}: as many cards as it says`);
    ok(a.every(o => has(o).every(k => o.levels[k] >= LFRarity.of(k).start) && Object.keys(o.levels).every(k => opened(o.lab).includes(k))), `Clearance ${l.n}: every card it plays has a level, and none it could not have`);
    ok(LFSlots.CORE.every((c, i) => !LFSlots.isCore(i) || a.every(o => has(o).some(k => LFSlots.fits(k, i)))), `Clearance ${l.n}: its core slots are always full`);
    ok(m >= last - 0.12, `more cards at Clearance ${l.n}: ${m.toFixed(1)} after ${last.toFixed(1)}`); last = m;
    const h = avg(a.map(hypers)); ok(h >= rare - 0.08, `Hypers get commoner: ${h.toFixed(2)} at Clearance ${l.n} after ${rare.toFixed(2)}`); rare = h;
    if (open.some(k => R(k) === 'Hyper')) ok(a.some(o => !hypers(o)) && a.some(o => hypers(o)), `Clearance ${l.n}: some have a Hyper, some don't`);
  }
  const first = LFLabs.list().find(l => l.cards.some(k => R(k) === 'Hyper')); ok(bots(mid(first)).filter(o => !hypers(o)).length > 400, 'where the first Hyper opens, most bots have none');
  ok(bots(LF_CONFIG.matchmaking.botTop).every(o => has(o).length < all.length), 'not even the last bots have every card');
  const rich = {own: all, levels: Object.fromEntries(all.map(k => [k, 99])), level: 30}, a = bots(150), b = bots(150, rich);
  ok(b.every(o => has(o).every(k => opened(1).includes(k))) && Math.abs(avg(a.map(o => has(o).length)) - avg(b.map(o => has(o).length))) < 0.15, 'having every card yourself changes nothing');
}
// cancelling finds nothing
const job = LFMatchmaking.find({rp: 0, recent: [], levels: {}, maxLv: 4, matches: 0});
ok(job.cancel(), 'cancel works'); job.promise.catch(e => ok(e.cancelled, 'cancel rejects with cancelled'));

// lab clearances open the cards: each card belongs to one, its blueprint and the atoms to make it come once, and an older player keeps what they had
{
  const all = LFLabs.constructs(), need = {brick: {Na: 2, Si: 2, O: 5}, piranha: {H: 2, O: 2}, plasma: {H: 2}, arc: {O: 3}, bulb: {C: 2, H: 4}, octo: {C: 3, H: 4, O: 3}, spear: {Na: 1}, wall: {Si: 1}, crawler: {H: 3, F: 3}, hand: {C: 5, H: 8}, ball: {C: 4, H: 6}, battery: {Li: 1, C: 6}, laser: {C: 1, O: 2}, mirror: {Ag: 1}, bear: {H: 2, O: 1}, frog: {C: 2, H: 4, O: 1}, well: {C: 8, H: 8}, fungus: {C: 2, H: 2, O: 4}, tree: {C: 6, H: 10, O: 5}, puffs: {C: 6, H: 10, O: 5}, crayon: {C: 1, H: 2}, springtail: {C: 3, H: 8, O: 3}, duplicator: {Ag: 1, Cl: 1}, elytra: {Si: 1, C: 1}, bunny: {Na: 2, Si: 1, O: 3}, disco: {Li: 1, F: 1}, rift: {Li: 2, Si: 1, O: 3}, slime: {C: 3, H: 3, Na: 1, O: 2}, strider: {C: 4, H: 4, O: 4}};
  eq(all.slice().sort().join(), Object.keys(need).sort().join(), 'every card is opened by exactly one clearance');
  ok(all.every(k => LFLabs.opens(LFLabs.withCard(k)).some(o => o.k === k)) && LFLabs.withCard('nothing') === null && LFLabs.opensAt('nothing') === null, 'withCard finds it');
  ok(LFLabs.opensAt('fungus') < LFLabs.opensAt('springtail'), 'the fungus comes before the springtail, which is back sooner on its mycelium');
  const fresh = n => LFLabs.opens(LFLabs.byN(n)).filter(o => !LFLabs.byN(1).cards.includes(o.k)); ok(fresh(1).length >= 3 && fresh(1)[0].at === LF_CONFIG.rating.win && fresh(2).length >= 4, 'new constructs from the first win on, and a bunch at Clearance 2 (the owner, 2026-12-23)');
  const bag = (own = {}) => ({mats: {Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0, Li: 0}, bp: {}, own: Object.assign({spear: 1, wall: 1, crawler: 1}, own), craft: all, cards: Object.fromEntries(all.map(k => [k, {need: need[k]}]))});
  const nine = {hand: 1, ball: 1, battery: 1, laser: 1, mirror: 1, bear: 1}, sort = a => [...a].sort();
  const a = bag(nine), road = fresh(1).map(o => o.k); eq(LFInventory.open(a, 1, 29), [], 'before the first win: nothing beyond training\'s nine cards');
  { const w = bag(nine); eq([LFInventory.open(w, 1, 30), LFInventory.open(w, 1, 30), LFInventory.open(w, 1, 200)], [road.slice(0, 1), [], road.slice(1)], 'the first win brings one, once, and the rest come on the way through Clearance 1'); eq(sort(LFInventory.open(bag(nine), 2)), sort(road.concat(LFLabs.byN(2).cards)), 'whoever is past Clearance 1 has all of it'); }
  const c = bag(); eq(sort(LFInventory.open(c, 1)), ['ball', 'battery', 'bear', 'hand', 'laser', 'mirror'], 'someone who trained when it gave three is given the other six'); eq([c.bp.hand, c.bp.bear, c.mats.C, c.mats.H, c.mats.Li, c.mats.Ag, !!c.own.hand], [1, 1, 16, 16, 1, 1, false], '...their blueprints and atoms, for them to make');
  eq([LFInventory.open(c, 1), c.mats.C], [[], 16], '...once');
  LFInventory.open(a, 4); eq(sort(LFInventory.open(a, 6)), sort(LFLabs.byN(5).cards.concat(LFLabs.byN(6).cards)), 'two clearances at a time open all of theirs');
  const b = bag({hand: 1, laser: 1}); eq([sort(LFInventory.open(b, 1)), b.mats.C], [['ball', 'battery', 'bear', 'mirror'], 10], 'a card you already had is not given again');
  const roll = LFInventory.rollElements(600, bag({laser: 1, mirror: 1}), 1, LFInventory.rng('x')); ok(roll.Ag > 0 && roll.C > 0 && roll.Li > 0, 'elements: the atoms of training\'s nine cards, from the start');
  const foe = rp => { const s = new Set(); for (let i = 0; i < 600; i++) { const d = LFMatchmaking.makeOpponent({rp, recent: [], matches: 30}).deck; for (const k in d) if (d[k]) s.add(k); } return [...s].sort().join(); };
  eq(foe(0), 'ball,battery,bear,crawler,hand,laser,mirror', 'before your first win opponents bring training\'s cards and no others, a few each'); ok(foe(60).includes('bunny') && !foe(60).includes('frog') && foe(299).includes('duplicator') && !foe(299).includes('slime'), '...then those your Chemical X has opened too, and never one it hasn\'t');
  ok(Array.from({length: 400}, () => LFMatchmaking.makeOpponent({rp: 800, own: [], recent: [], matches: 30}).deck).every(d => d.battery === d.laser), 'a laser never comes without a battery, nor a battery without a laser');
}

// bot skill: rises with RP, personalities, training gets harder, no damage or health knobs
const lo = LFBotSkill.forPlayer(0, 'balanced', 99), hi = LFBotSkill.forPlayer(6000, 'balanced', 99);
ok(lo.react0 > hi.react0 && lo.block < hi.block && lo.gap0 > hi.gap0 && lo.fumble > hi.fumble, 'difficulty rises with RP');
{ const A = LF_CONFIG.difficulty.anchors; eq(A.flatMap((q, i) => [q.rp, (A[i + 1] || {rp: 9999}).rp - 1].map(LFBotSkill.tierOf)), A.flatMap(q => [q.tier, q.tier]), 'tiers');
  const at = LF_CONFIG.labs.map(l => LFBotSkill.forPlayer(l.min, 'balanced', 99)); ok(at.every((q, i) => !i || q.react0 < at[i - 1].react0 && q.block > at[i - 1].block && q.gap0 < at[i - 1].gap0 && q.aimErr < at[i - 1].aimErr), 'bots play better at every clearance, up to the last (until 2026-12-20 they stopped at the fifth)'); }
const mid = (a, b) => LFBotSkill.forPlayer(a, 'balanced', 99)[b];
ok(mid(50, 'block') > mid(0, 'block') && mid(50, 'block') < mid(100, 'block'), 'smooth between tiers');
ok(LFBotSkill.forPlayer(0, 'balanced', 0).block < lo.block, 'first ranked matches are gentler');
// the ways they play (the owner, 2026-12-22): each built round cards of its own, which it always brings and only if it could have them; bot after bot plays another way
{
  const P = LF_CONFIG.difficulty.personalities, ids = LFBalance.ids(), foes = (rp, n = 500) => Array.from({length: n}, () => LFMatchmaking.makeOpponent({rp, recent: [], matches: 30})), styles = a => new Set(a.map(o => o.personality));
  ok(Object.values(P).every(p => p.label && p.odds > 0 && p.focus > 0 && p.focus <= 1 && [].concat(p.key || [], p.any || [], Object.keys(p.play), Object.keys(p.deck)).every(k => ids.includes(k))), 'every way to play names cards there are');
  const s = LFBotSkill.forPlayer(400, 'cannon', 99); ok(s.style === 'cannon' && s.play.laser > s.play.spear && !LFBotSkill.training(3).play, 'its way to play goes with its skill; training\'s bots have none');
  const low = foes(100), top = foes(7000); ok(styles(low).size >= 7 && !['slimes', 'fungi', 'fire', 'theorist'].some(k => styles(low).has(k)) && !styles(foes(0)).has('frogs'), 'Clearance 1: many ways to play, none with cards from later on'); ok(styles(top).size === Object.keys(P).length, 'at the top, all of them');
  ok(low.concat(top).every(o => { const p = P[o.personality]; return (p.key || []).every(k => o.deck[k]) && (!p.any || p.any.some(k => o.deck[k])); }), 'it always brings the cards it is built round');
  ok(low.filter(o => o.personality === 'cannon').length < low.length * 0.15, 'cannoneers are rarer at first: a cannon is a Prime');
  ok(top.every((o, i) => !i || o.personality !== top[i - 1].personality), 'never the same twice in a row');
}
ok(LFBotSkill.forPlayer(400, 'chaotic', 99).odd > 0, 'chaotic plays odd moves');
const tr = [1, 2, 3].map(n => LFBotSkill.training(n)), ez = [0, 1, 2, 3, 9].map(k => LFBotSkill.training(3, k));
ok(ez.slice(1, 4).every((t, i) => t.gap0 > ez[i].gap0 && t.react0 > ez[i].react0 && t.aimErr > ez[i].aimErr && t.laser < ez[i].laser) && ez[4].gap0 === ez[3].gap0, 'a training match goes a little easier after each loss in a row, up to three');
ok(tr.every((t, i) => !i || t.react0 < tr[i - 1].react0 && t.gap0 <= tr[i - 1].gap0 && t.block > tr[i - 1].block && t.aimErr < tr[i - 1].aimErr), 'training gets a little harder each match');
ok(!Object.keys(hi).some(k => /dmg|damage|hp|health|cool(?!$)|cd/i.test(k) && k !== 'ballCool'), 'no damage, health or cooldown knobs');

setTimeout(() => { // ---------- the daily gift (js/core/daily.js) ----------
{
  const D = LFDaily, G = LF_CONFIG.daily.gifts, zone = process.env.TZ, at = (...a) => new Date(...a), you = () => Object.assign(LFSave.fresh(), {tutorial: true});
  ok(G.length === 9 && G.every(g => g.coins > 0 || g.bucks > 0 || LF_CONFIG.bundles[g.bundle] || LF_CONFIG.cases[g.case]), 'nine gifts, each something that can be given');
  for (const tz of ['America/Phoenix', 'America/New_York', 'Pacific/Auckland', 'Asia/Kolkata', 'UTC']) {
    process.env.TZ = tz;
    const p = you(), t0 = at(2026, 11, 15, 0, 5), c0 = p.coins;
    ok(D.ready(p, t0), tz + ': the first is there at once');
    const a = D.claim(p, inv, 1, t0); eq([a.reward, a.i, p.coins - c0], [G[0], 0, G[0].coins], tz + ': it pays the first gift');
    ok(D.claim(p, inv, 1, at(2026, 11, 15, 23, 59, 59)) === null && p.daily.n === 1, tz + ': one a day, up to the last second');
    eq(D.next(p, at(2026, 11, 15, 13, 20)).getTime(), at(2026, 11, 16).getTime(), tz + ': the next is there at midnight');
    ok(D.ready(p, at(2026, 11, 16, 0, 0, 0)), tz + ': and it is');
    // the days the clocks change: one gift each, and midnight is still midnight
    for (const [m, d] of [[2, 8], [10, 1], [3, 5], [8, 27]]) {
      const q = you(); let n = 0; for (let h = 0; h < 72; h++) if (D.claim(q, inv, 1, new Date(at(2026, m, d - 1).getTime() + h * 36e5 + 6e4))) n++;
      ok(n === 3 || n === 4 && D.day(new Date(at(2026, m, d - 1).getTime() + 71 * 36e5 + 6e4)) - D.day(at(2026, m, d - 1)) === 3, `${tz} ${m + 1}/${d}: one gift for each date (${n})`);
      const e = you(); D.claim(e, inv, 1, at(2026, m, d, 0, 30)); eq(D.next(e, at(2026, m, d, 12)).getTime(), at(2026, m, d + 1).getTime(), `${tz} ${m + 1}/${d}: the next at midnight`);
    }
  }
  process.env.TZ = 'America/New_York';
  // the nine: in order, round and round; missed days cost nothing
  const p = you(), seen = []; let d = 1;
  for (let i = 0; i < 18; i++) { seen.push(D.claim(p, inv, 1, at(2027, 0, d, 9)).reward); d += i % 3 === 0 ? 5 : 1; }
  eq(seen, Array.from({length: 18}, (_, i) => G[i % 9]), 'the gifts come in order, and a missed day skips none');
  eq(p.cases.filter(c => c.src === 'daily').map(c => c.tier), ['small', 'advanced', 'small', 'advanced'], 'twice round: both cases twice, the big one last');
  const a = you(), b = LFSave.clean(JSON.parse(JSON.stringify(a))); a.daily.n = b.daily.n = 1;
  eq(D.claim(a, inv, 1, at(2027, 0, 1)).got, D.claim(b, inv, 1, at(2027, 0, 1)).got, 'the same gift holds the same atoms, however often it is asked for');
  // a phone whose date was wrong
  const f = you(); D.claim(f, inv, 1, at(2031, 5, 1)); const now = at(2026, 11, 15, 12);
  ok(!D.ready(f, now) && D.mend(f, now) && !D.ready(f, now) && D.ready(f, at(2026, 11, 16)), 'a date set years ahead and back: no second gift today, and the next is tomorrow\'s');
  ok(!D.mend(f, now) && !D.mend(you(), now), 'nothing to mend otherwise');
  // flying west over the date line: yesterday again, and no second gift for a date already opened
  const w = you(); process.env.TZ = 'Pacific/Auckland'; const t = Date.UTC(2026, 11, 15, 20); D.claim(w, inv, 1, new Date(t)); process.env.TZ = 'Pacific/Honolulu'; const u = new Date(t + 36e5);
  ok(!D.ready(w, u) && !D.mend(w, u), 'west over the date line: that date\'s gift is already open');
  const nx = D.next(w, u); ok(D.ready(w, nx) && !D.ready(w, new Date(nx - 1)), 'and the next is there exactly when it says');
  if (zone === undefined) delete process.env.TZ; else process.env.TZ = zone;
  // the save
  eq([LFSave.clean({daily: {n: 9, last: 20437}}).daily, LFSave.clean({}).daily, LFSave.clean({daily: 'x'}).daily, LFSave.clean({daily: {n: -4, last: 'y', extra: 1}}).daily], [{n: 9, last: 20437}, {n: 0, last: 0}, {n: 0, last: 0}, {n: 0, last: 0}], 'saved, and damaged records cleaned');
}

console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0); }, 30);
