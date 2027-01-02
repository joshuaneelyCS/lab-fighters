// Headless checks that a construct switched off in the balance (its `on`) isn't in the game at all (the owner, 2027-01-01: "when I turn off a card in the balance thing, I don't want
// it to show up in game"): not in the Lab, your slots, a match, the Sandbox, the clearances, a case, a deal, a goal, the Bad Pass, the news or a bot's deck. What you had of it is in the
// save all the while, and is back where it was the moment it is switched on again. Training keeps its nine whatever the balance says.
// Usage: node tests/switched-off.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; SHOTS=<folder>: also save pictures)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });

const OFF = ['crayon', 'disco', 'elytra', 'octo', 'rift'];   // (what the owner had switched off that day)
const today = Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5;
// a phone whose balance, as it was last told, has these off. own: what its player has; pro: more of the save
async function phone(off, { ob = {}, pro = {}, not = [] } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()); page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 400)));
  await page.addInitScript(([off, ob, pro, not]) => {
    if (localStorage.getItem('labfighters')) return;
    localStorage.setItem('lf.online.url', 'off'); sessionStorage.setItem('lf.intro', '1');
    localStorage.setItem('lf.balance', JSON.stringify({ v: 23, t: 1, name: 'Off', pack: Object.fromEntries(off.map(k => [k + '.on', false])) }));
    const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'];
    const all = f => Object.fromEntries(KS.map(k => [k, f(k)])), own = all(k => not.includes(k) ? 0 : 1);
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'Tess', sv: 2,
      ob: Object.assign({ v: 9, step: 'done', got: true, won: 3, opened: 3, chest: 0, mats: {}, lvl: all(() => 20), cards: all(() => 500), own, bp: own, les: { hand: 1, laser: 1, ball: 1, crawl: 1, bear: 1 }, kits: 1, nine: 1, clr: 1 }, ob),
      pro: Object.assign({ tutorial: true, tutorialPaid: true, labMax: 4, rp: 1300, best: 1300, coins: 900000, bucks: 9000, xp: 900000 }, pro) }));
  }, [off, ob, pro, not]);
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && window.LFUI && LFUI.H);
  const E = (f, a) => page.evaluate(f, a);
  await E(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.goHome(); });
  const t = { page, E, errors, context,
    live: off => E(off => { const cfg = LFBalance.defaults(); for (const k of off) LFBalance.set(cfg, k + '.on', false); LF.balanceSet('live', { cfg, src: 'a test' }); }, off),
    shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); },
    // the Lab as it stands on both its screens: every construct in it, and what it says
    lab: () => E(async () => { const out = { all: [], slots: [], text: '', n: '' }; LF.showScr('build');
      for (const s of ['core', 'special']) { LF.labTab(s, true); const B = document.getElementById('build'); out.all.push(...[...B.querySelectorAll('.hcell.here[data-k]')].map(c => c.dataset.k)); out.text += B.innerText; }
      out.all = [...new Set(out.all)]; out.slots = [...document.querySelectorAll('#deckL .hcell')].map(c => c.dataset.k || null); out.n = document.getElementById('labCount').textContent; out.in = [...document.querySelectorAll('#build [data-k]')].map(c => c.dataset.k); LF.labTab('core', true); return out; }),
    saved: () => E(() => JSON.parse(localStorage.getItem('labfighters')).ob) };
  return t;
}
const none = L => !L.some(k => OFF.includes(k));

// ---------- 1. somebody who has them all, two of them in their slots ----------
{
  const DECK = ['wall', 'spear', 'octo', 'rift', 'battery', 'disco'];
  const t = await phone(OFF, { ob: { deck: DECK, comb: ['octo', 'bear', 'frog'] }, pro: { deals: { day: today, list: [{ price: 0, coins: 30 }, { price: 9, cards: { octo: 5 } }, { price: 9, cards: { spear: 5 } }, { price: 9, cards: { rift: 5 } }, { price: 9, cards: { frog: 1 } }, { price: 9, cards: { wall: 5 } }], got: [2] },
    goals: { day: today, list: [{ k: 'draw', c: 'octo', n: 5, at: 3, coins: 30, paid: false }, { k: 'fight', n: 3, at: 1, coins: 40, paid: false }, { k: 'mix', n: 5, at: 0, coins: 40, paid: false }] } } }), E = t.E;
  let r = await t.lab(), put; await t.shot('lab-core');
  check('the Lab: not one of them on either screen, and nothing says Off', none(r.all) && none(r.in) && r.all.length === 24 && !/\boff\b/i.test(r.text), [r.all.length, r.in.filter(k => OFF.includes(k)), r.text.match(/.{0,20}\boff\b.{0,20}/i)]);
  check('...it counts what there is', r.n === '24 / 24 built', r.n);
  check('your slots: another of yours stands where one of them was, the rest as you left them', none(r.slots) && r.slots.every(Boolean) && r.slots[0] === 'wall' && r.slots[1] === 'spear' && r.slots[4] === 'battery' && ['crawler', 'bear', 'frog', 'bunny', 'strider'].includes(r.slots[2]), r.slots);
  await E(() => LF.labTab('special', true)); await t.shot('lab-special');
  const shown = r.slots; r = await t.saved(); check('...and the save keeps them where they were, with their level and cards', r.deck.join() === DECK.join() && r.lvl.octo === await E(() => LFRarity.lift('octo', 20, LFProgress.level().level)) && r.cards.octo === 500 && r.own.octo === 1 && r.comb[0] === 'octo', [r.deck, r.lvl.octo, r.cards.octo, r.own.octo, r.comb]);

  r = await E(() => { LF.prog.practice(); LF.manual(true); const bot = Object.keys(LF.G.bot.deck).filter(k => LF.G.bot.deck[k]), a = { mine: LF.G.p.deck.slice(), bot, slots: LF.botSlots(), cast: LF.cast('b', 'octo', 195, LF.H * 0.3) }; LF.manual(false); return a; });
  check('a match: the same six in your slots, none of them with the bot', r.mine.join() === shown.join() && none(r.bot) && none(r.slots) && !r.cast, r);
  r = await E(() => { LF.prog.sandbox({ bot: 'off' }); const deck = LF.G.p.deck.slice(), pick = []; for (let i = 0; i < 6; i++) { LF.sbPick(i); pick.push(...[...document.querySelectorAll('#sbPick [data-sbk]')].map(b => b.dataset.sbk)); } LF.sbPick(-1); return { deck, pick }; });
  check('the Sandbox: not in its slots, nor to choose from', none(r.deck) && r.deck.every(Boolean) && none(r.pick) && r.pick.length > 20, r);
  await E(() => LF.goHome());

  r = await E(() => { const d = LFProgress.deals(), g = LFProgress.goals(); return { d: d.map(x => x.deal.cards ? Object.keys(x.deal.cards)[0] : null), gone: d.map(x => x.gone), p: d.map(x => x.deal.price), g: g.map(x => [x.k, x.c, x.at]), again: LFProgress.deals().map(x => x.deal.cards ? Object.keys(x.deal.cards)[0] : null) }; });
  check('today\'s deals: the two in one of them are in others of yours, the rest stand, and so they stay', none(r.d) && r.d[2] === 'spear' && r.gone.join() === 'false,false,true,false,false,false' && r.d[4] === 'frog' && r.p[1] > 0 && r.p[3] > 0 && new Set(r.d).size === 6 && r.again.join() === r.d.join(), r);
  check('a goal to draw one is for another of yours, as far on as it was', r.g[0][0] === 'draw' && r.g[0][1] && !OFF.includes(r.g[0][1]) && r.g[0][2] === 3, r.g);
  r = await E(() => { const got = new Set(), odds = []; for (const tier in LF_CONFIG.cases) for (let i = 0; i < 150; i++) Object.keys(LFRewards.rollCase(tier, LFProgress.inv(), 4, 'x' + i, 900000).cards).forEach(k => got.add(k)); for (let i = 0; i < 60; i++) LFDeals.roll('d' + i, LFProgress.inv(), 4, 9e5).forEach(d => Object.keys(d.cards || {}).forEach(k => got.add(k)));
    const pass = []; for (const l of ['f', 'b']) LF_CONFIG.pass.tiers.forEach((_, i) => { const w = LFProgress.passReward(l, i + 1); if (w && w.cards) pass.push(w.card); }); return { got: [...got], pass }; });
  check('cases, deals and the Bad Pass never hold one', none(r.got) && r.got.length > 20 && none(r.pass) && r.pass.every(Boolean) && r.pass.length > 5, r);
  r = await E(() => ({ road: LFMilestones.all().map(m => m.reward.construct).filter(Boolean), open: LFLabs.constructs(), labs: LFLabs.list().flatMap(l => LFLabs.cards(l)), gifts: LFGifts.cards(), sent: LFGifts.clean({ cards: { octo: 2 } }), kits: LF_CONFIG.shop.filter(i => i.mats).map(i => LFProgress.kitOpen(i)) }));
  check('nor do the clearances, their road, or what can be given', none(r.road) && none(r.open) && none(r.labs) && none(r.gifts) && r.open.length === 24, r);
  check('...though a gift sent before still counts', r.sent.cards && r.sent.cards.octo === 2, r.sent);
  r = await E(() => { const seen = {}; for (let i = 0; i < 400; i++) { const o = LFMatchmaking.makeOpponent({ rp: 200 + i * 12, recent: [], matches: 50, level: 10 }); for (const k in o.deck) if (o.deck[k]) seen[k] = 1; if (o.deck.battery && !o.deck.laser) seen.lone = 1; const core = LFSlots.CORE[2].cards.some(k => o.deck[k]); if (!core) seen.empty = 1; } return Object.keys(seen); });
  check('400 ranked bots: none plays one, and every one has a specimen', none(r) && !r.includes('empty') && r.length > 15, r);
  r = await E(() => { const say = f => { const was = new Set(document.body.children); f(); const L = [...document.body.children].filter(e => !was.has(e)), t = L.map(e => e.textContent + ' ' + [...e.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label')).join(' ')).join(' '); L.forEach(x => x.remove()); return t; }, names = ['octo', 'rift', 'disco', 'elytra', 'crayon'].map(k => LF.CARDS[k].name);
    const out = {}; out.news = say(() => document.querySelector('#homeKeys [data-act="news"]').click()); out.profile = say(() => LFUI.profile.open()); return { bad: names.filter(n => Object.values(out).some(t => t.includes(n))), len: Object.values(out).map(t => t.length), cards: (out.profile.match(/\d+\/\d+/) || [])[0] }; });
  check('the news and your profile don\'t speak of them', !r.bad.length && r.len.every(n => n > 20) && r.cards === '24/24', r);
  r = await E(() => { LF.showScr('shop'); const p = document.getElementById('shop') || document.body, t = p.innerText + [...p.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label')).join(' '); LF.goHome(); return ['octo', 'rift', 'disco', 'elytra', 'crayon'].map(k => LF.CARDS[k].name).filter(n => t.includes(n)); });
  check('nor does the Shop', !r.length, r);
  await E(() => LFUI.exhibits.open()); await t.page.waitForSelector('.xb-clr');
  r = await E(() => { const names = ['octo', 'rift', 'disco', 'elytra', 'crayon'].map(k => LF.CARDS[k].name), t = [...document.querySelectorAll('.xb [aria-label]')].map(x => x.getAttribute('aria-label')).join(' '); return { bad: names.filter(n => t.includes(n)), slime: t.includes('Sentient Slime'), n: document.querySelector('.xb-clr[data-lab="2"] .gv').dataset.n, pics: document.querySelectorAll('.xb-clr[data-lab="2"] .gv .hx').length }; });
  check('the clearances screen shows what is left of each', !r.bad.length && r.slime && r.pics === 3, r); await E(() => { document.querySelector('.xb [data-a="back"]').click(); });

  // on again
  await E(() => document.querySelectorAll('.ov').forEach(e => e.remove())); await t.live([]); r = await t.lab();
  check('switched on again: all there, and back in the slots they had', r.all.length === 29 && r.n === '29 / 29 built' && r.slots.join() === DECK.join(), [r.all.length, r.n, r.slots]);
  // while it is off you put something else there yourself: that stays
  await t.live(OFF); r = await E(() => { LF.showScr('build'); LF.labTab('core', true); const at = () => [...document.querySelectorAll('#deckL .hcell')].map(c => c.dataset.k || null), was = at(), k = ['bear', 'frog', 'bunny'].find(k => !was.includes(k)); return { k, ok: LF.putIn(k, 2), now: at() }; }); put = r.k;
  check('with one off, you can still change what is in its slot', r.ok && r.now[2] === r.k && none(r.now), r);
  await t.live([]); r = await t.lab(); check('...and what you put there stays', r.slots[2] === put && r.slots.filter(Boolean).length === 6, r.slots);
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}

// ---------- 2. somebody whose clearance opens them while they are off ----------
{
  const t = await phone(OFF, { not: ['octo', 'rift', 'bulb'] }), E = t.E; let r = await t.saved();
  check('a clearance you have gives you nothing that is off, and what is on as ever', !r.own.octo && !r.bp.octo && !r.bp.rift && !!r.bp.bulb, [r.bp.octo, r.bp.rift, r.bp.bulb]);
  await t.live(['rift']); r = await t.saved(); check('switched on: its blueprint is there at once, and the atoms for it', r.bp.octo === 1 && !r.bp.rift && r.own.octo === 0 && await E(() => Object.keys(LF.CARDS.octo.need).every(m => LF.ob.mats[m] >= LF.CARDS.octo.need[m])), [r.bp.octo, r.bp.rift]);
  await t.live(OFF); r = await t.lab(); check('a blueprint of one that is off isn\'t shown either, and no dot points to it', none(r.all), r.all.filter(k => OFF.includes(k)));
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}

const LATER = ['frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'];   // (what nobody in training has yet)
// ---------- 3. a whole kind, a whole rarity, and training ----------
{
  const t = await phone([]), E = t.E, hyper = await E(() => LFBalance.ids().filter(k => LFBalance.of(k).rarity === 'Hyper'));
  await t.live(hyper); let r = await E(() => { const out = []; for (const l of ['f', 'b']) LF_CONFIG.pass.tiers.forEach((_, i) => { const w = LFProgress.passReward(l, i + 1); if (w && w.cards) out.push([w.card, w.n, LFBalance.of(w.card).rarity === w.cards]); }); LF.showScr('pass'); LFUI.badpass.render(true); const n = document.querySelectorAll('.bpc').length; LF.goHome(); return { out, n }; });
  check('every Hyper off: the Bad Pass gives as much in something else, and still opens', r.out.every(x => x[0] && !hyper.includes(x[0]) && x[1] > 0 && x[2]) && r.n > 20, [hyper, r.out.filter(x => hyper.includes(x[0])), r.n]);
  await t.live(['wall', 'tree', 'brick', 'plasma']); r = await t.lab(); check('every wall off: that slot is empty, and nothing breaks', r.slots[0] === null && r.slots.slice(1).every(Boolean) && !r.all.includes('wall'), r.slots);
  await t.live(['wall']); r = await E(() => { const o = LFMatchmaking.makeOpponent({ rp: 1500, recent: [], matches: 50, level: 10 }); return ['tree', 'brick', 'plasma'].some(k => o.deck[k]); }); check('the Silica Wall off: a bot has another wall', r, r);
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}
{
  const t = await phone([]), E = t.E; await t.live([]);   // a number being tried in the Balance Lab, on the phone linked to it
  let r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'hand.on', false); LF.prog.sandbox({ bot: 'easy' }); LF.G.p.deck = LFSlots.put(LF.G.p.deck, 'hand', 3); const a = LF.G.p.deck.includes('hand'); LF.balanceSet('test', { cfg, src: 'test' }); return { a, b: LF.G.p.deck.slice(), bot: !!LF.G.bot.deck.hand }; });
  check('switched off while the Sandbox is open: out of the slots at once', r.a && !r.b.includes('hand') && r.b.every(Boolean) && !r.bot, r);
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}
{
  const t = await phone(['mirror', 'hand', 'rift'], { not: ['hand', 'ball', 'crawler', 'battery', 'laser', 'mirror', 'bear', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'], ob: { step: 'create2', won: 2, opened: 2, deck: null }, pro: { tutorial: false, tutorialPaid: false, labMax: 1, rp: 0, best: 0 } });
  const r = await t.E(() => ({ step: LF.ob.step, mirror: LF.cardOn('mirror'), hand: LF.cardOn('hand'), rift: LF.cardOn('rift'), lab: (LF.showScr('build'), ['mirror', 'rift'].map(k => !!document.querySelector(`#build [data-k="${k}"]`))) }));
  check('in training its nine are there whatever the balance says, and nothing else that is off', r.step !== 'done' && r.mirror && r.hand && !r.rift && r.lab[0] && !r.lab[1], r);
  const m = await t.E(() => { LF.prog.practice(); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.gdown = 0; LF.G.gate = 0; const o = { on: LF.cardOn('mirror') || LF.cardOn('hand'), deck: LF.G.p.deck.slice(), cast: LF.cast('p', 'hand', 200, LF.H * 0.7) }; LF.showScr('home'); return { ...o, home: LF.cardOn('mirror') }; });
  check('...but not in any other match a new player gets into: off is off there, and back on the menus the lessons have theirs', !m.on && !m.cast && !m.deck.includes('mirror') && !m.deck.includes('hand') && m.home, m);
  await t.E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); }); check('...until it is over', await t.E(() => !LF.cardOn('mirror') && !LF.cardOn('hand')));
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}
{ // the lesson where a new player chooses their own six (the swap), with two of the nine off: both are there to choose, and go into the last match of training
  const t = await phone(['laser', 'hand'], { not: LATER, ob: { step: 'swap', won: 2, opened: 2, deck: null }, pro: { tutorial: false, tutorialPaid: false, labMax: 1, rp: 0, best: 0 } });
  const r = await t.E(() => { LF.showScr('build'); const i = LFSlots.home('hand'), was = LF.ob.deck[i], put = LF.putIn('hand', i); return { put, was, step: LF.ob.step, at: LF.ob.deck[i] }; });
  check('choosing your own six in training: one that is switched off can still be chosen', r.was === 'laser' && r.put && r.step === 'match3' && r.at === 'hand', r);
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
