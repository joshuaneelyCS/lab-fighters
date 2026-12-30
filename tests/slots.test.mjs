// The eight slots (js/core/slots.js), and the Lab's two screens you fill them on (the owner, 2026-12-29: "you must have 4 core cards... on the other side, you can kind of put whatever cards you want"). Headless.
//   1. the rules  2. the Core screen: Use, holding and carrying onto a slot, never empty, never another kind  3. the Special screen: any construct, picking a slot
//   4. a match and the bots: eight at most, one of each core kind, and it draws its slots' shapes  5. the Sandbox has its own eight  6. training's slots, and what a new construct does
// Usage: node tests/slots.test.mjs   (SHOTS=<folder>: also save pictures)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
const ROOT = new URL('..', import.meta.url).pathname; vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core/slots.js'), 'utf8'));
let pass = 0, fail = 0; const check = (n, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${!ok && d !== '' ? '  — ' + JSON.stringify(d) : ''}`); }, sleep = ms => new Promise(r => setTimeout(r, ms));
const S = globalThis.LFSlots, KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb'], all = v => Object.fromEntries(KS.map(k => [k, v]));

// ---------- 1. the rules ----------
check('four core slots, a line, a check mark, an X and an H; then an L, a U, a 2 and a lightning bolt', S.SHAPES.join() === 'dash,tick,cross,aitch,ell,cup,two,bolt' && S.CORE.map(c => c.id).join() === 'wall,projectile,specimen,trap');
check('every construct is of one kind: walls, projectiles, specimens, traps, and the rest special', S.CORE.flatMap(c => c.cards).every((k, i, a) => KS.includes(k) && a.indexOf(k) === i) && KS.every(k => S.kind(k) === (S.CORE.find(c => c.cards.includes(k)) || { id: 'special' }).id) && KS.filter(k => S.kind(k) === 'special').length === 8);
check('the Springtail is a special one, not a projectile: out of the check mark\'s slot, where an older save may have it, and a star back in there', S.kind('springtail') === 'special' && !S.fits('springtail', 1) && S.fill(['wall', 'springtail', 'crawler', 'hand', 'laser', null, 'mirror', 'battery'], null, S.START.concat(KS)).join() === 'wall,spear,crawler,hand,laser,ball,mirror,battery' && S.fill(['wall', 'springtail', 'fungus', 'hand', 'laser', null, null, null], k => ['wall', 'spear', 'fungus', 'hand', 'laser', 'springtail'].includes(k), S.START.concat(KS)).join() === 'wall,spear,fungus,hand,laser,springtail,,');
check('a core slot takes its own kind only, the others take anything', KS.every(k => [0, 1, 2, 3].every(i => S.fits(k, i) === (S.core(k) === i)) && [4, 5, 6, 7].every(i => S.fits(k, i))));
const D0 = S.fill([], null, S.START.concat(KS)); check('filled up: the first eight you learn', D0.join() === S.START.join(), D0);
check('a wall changes places with a wall, and with nothing else', S.put(D0, 'tree', 0)[0] === 'tree' && !S.may(D0, 'ball', 0) && !S.may(D0, 'laser', 1) && S.put(D0, 'laser', 1).join() === D0.join());
check('a core construct never leaves its slot empty', !S.may(D0, 'wall', 4) && !S.may(D0, 'spear', 6) && S.may(D0, 'spear', 5) && S.put(D0, 'spear', 5).join() === 'wall,ball,crawler,hand,laser,spear,mirror,battery', S.put(D0, 'spear', 5));
check('two special ones change places', S.put(D0, 'laser', 7).join() === 'wall,spear,crawler,hand,battery,ball,mirror,laser');
check('a save is put right: nothing twice, nothing where it doesn\'t fit, nothing you don\'t have', S.clean(['laser', 'spear', 'spear', 7, 'wall', 'wall', 'zzz', 'octo'], k => KS.includes(k) && k !== 'octo').join('|') === '|spear|||wall|||', S.clean(['laser', 'spear', 'spear', 7, 'wall', 'wall', 'zzz', 'octo'], k => KS.includes(k) && k !== 'octo'));
check('...and its core slots are filled again, out of a special slot if need be', S.fill([null, null, null, null, 'wall', 'ball', 'bear', null], k => ['wall', 'ball', 'bear'].includes(k), KS).join('|') === 'wall|ball|bear|||||', S.fill([null, null, null, null, 'wall', 'ball', 'bear', null], k => ['wall', 'ball', 'bear'].includes(k), KS));
{ let ok = true; for (let n = 0; n < 4000 && ok; n++) { const own = KS.filter(() => Math.random() < 0.6), has = k => own.includes(k); let D = S.fill([], has, KS); for (let j = 0; j < 12; j++) D = S.put(D, own[Math.random() * own.length | 0] || 'x', Math.random() * 8 | 0); ok = S.clean(D, has).join() === D.join() && S.CORE.every((c, i) => !!D[i] === own.some(k => S.core(k) === i)); } check('whatever you do with them, no core slot is ever empty while you have one of its kind', ok); }

// ---------- the page ----------
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const OB = { v: 9, step: 'done', got: true, won: 3, opened: 3, kits: 1, nine: 1, chest: 0, old: false, clr: 1, mats: {}, lvl: all(1), cards: all(0), own: { ...all(1), octo: 0, rift: 0, disco: 0 }, bp: all(1), les: { hand: 1, laser: 1, crawl: 1, ball: 1, bear: 1 } };
async function open(ob = OB, viewport = { width: 390, height: 844 }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await context.route(/^https?:/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob, sv: 4, pro: { tutorial: true, tutorialPaid: true, labMax: 3, rp: 700, best: 700, coins: 500, xp: 60 } })); }, ob);
  const lab = async () => { await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro); await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.showScr('build'); }); await sleep(500); };
  await lab();
  const cdp = await context.newCDPSession(page), touch = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1], id: 1 }] : [] });
  const E = (f, a) => page.evaluate(f, a), mid = q => E(q => { const e = [...document.querySelectorAll(q)].find(e => e.getClientRects().length); if (!e) return null; const s = document.getElementById('paneCards'); if (s.contains(e)) s.scrollTop += Math.max(0, e.getBoundingClientRect().bottom - document.getElementById('nav').getBoundingClientRect().top + 30) - Math.max(0, s.getBoundingClientRect().top + 6 - e.getBoundingClientRect().top); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q);
  const cell = k => `#build .hcell.here[data-k="${k}"]`, slot = i => `#deckL .hcell.here[data-slot="${i}"]`;
  return { page, context, errors, lab, E, mid, cell, slot, deck: () => E(() => LF.ob.deck.map(k => k || '')), saved: () => E(() => JSON.parse(localStorage.labfighters).ob.deck.map(k => k || '')), use: () => E(() => { const b = document.getElementById('dpUse'); return b && b.getClientRects().length ? b.textContent.trim().replace(/^Slot/, '') : ''; }),
    tap: async q => { const p = await mid(q); if (!p) throw new Error('no ' + q); await touch('touchStart', p); await sleep(40); await touch('touchEnd'); await sleep(550); },
    carry: async (a, b) => { const p = await mid(a), z = await mid(b); await sleep(450); await touch('touchStart', p); const up = await page.waitForFunction(() => document.getElementById('carry'), null, { timeout: 1500 }).catch(() => null); if (!up && process.env.TALK) console.log('never came up:', a, p); await sleep(120); for (let i = 1; i <= 10; i++) { await touch('touchMove', [p[0] + (z[0] - p[0]) * i / 10, p[1] + (z[1] - p[1]) * i / 10]); await sleep(16); } await sleep(150); const lit = await E(() => [...document.querySelectorAll('#deckL .to')].map(e => +e.dataset.slot)); await touch('touchEnd'); await sleep(500); return lit; },
    shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); } };
}

await Promise.all([(async () => {   // ---------- 2. Core ----------
  const t = await open(); let d = await t.deck(); check('a save from before there were slots: they are filled by themselves', d.join() === S.START.join(), d);
  await t.tap(t.cell('tree')); check('Core: a wall that isn\'t in its slot offers Use', await t.use() === 'Use', await t.use());
  await t.tap('#dpUse'); d = await t.deck(); check('...and goes straight into the line\'s slot, saved', d[0] === 'tree' && !d.includes('wall') && (await t.saved()).join() === d.join(), d);
  check('...the other wall back in the line under it', await t.E(() => { const s = document.querySelector('#deckL .here[data-slot="0"]').getBoundingClientRect(), w = document.querySelector('#cardsL .here[data-k="wall"]').getBoundingClientRect(); return Math.abs(s.left + s.width / 2 - w.left - w.width / 2) < 2 && w.top > s.bottom - 5; }));
  await t.tap(t.slot(0)); check('the one in the slot has nothing to choose', await t.use() === '', await t.use()); await t.tap('#dpX');
  let lit = await t.carry(t.cell('bunny'), t.slot(1)); d = await t.deck(); check('held and carried onto its slot: it lights up, and the two change places', lit.join() === '1' && d[1] === 'bunny' && !d.includes('spear'), [lit, d]);
  lit = await t.carry(t.cell('slime'), t.slot(2)); check('a projectile carried onto the X does nothing', !lit.length && (await t.deck()).join() === d.join(), [lit, await t.deck()]);
  lit = await t.carry(t.slot(1), t.slot(3)); check('nor does one carried from its slot onto another', !lit.length && (await t.deck()).join() === d.join(), lit);
  await t.carry(t.cell('ball'), t.slot(1)); d = await t.deck(); check('one that stood in a special slot: they change places, none of them lost', d[1] === 'ball' && d[5] === 'bunny', d);
  await t.tap(t.cell('octo')); check('one you have yet to make can\'t be used', await t.use() === ''); await t.tap('#dpX'); await t.carry(t.cell('octo'), t.slot(2)); check('...nor carried onto its slot', (await t.deck()).join() === d.join());
  await t.shot('slots-core'); await t.lab(); check('the next time the game opens, they are as you left them', (await t.deck()).join() === d.join(), await t.deck());
  check('Core: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 3. Special ----------
  const t = await open(); await t.tap('#labSpec'); let d = await t.deck();
  await t.tap(t.cell('elytra')); check('Special: Use asks for a slot', await t.use() === 'Use'); await t.tap('#dpUse');
  check('...which the title says', await t.E(() => document.getElementById('bdT').textContent === 'Pick a slot' && document.getElementById('build').classList.contains('pick'))); await t.shot('slots-pick');
  await t.tap(t.slot(6)); d = await t.deck(); check('...and a tap on the 2 puts it there', d[6] === 'elytra' && !d.includes('mirror') && !await t.E(() => document.getElementById('build').classList.contains('pick')), d);
  await t.tap(t.slot(6)); check('one in a slot can be moved', await t.use() === 'Move', await t.use()); await t.tap('#dpUse'); await t.tap(t.slot(4)); d = await t.deck(); check('...and changes places with the one there', d[4] === 'elytra' && d[6] === 'laser', d);
  await t.carry(t.cell('slime'), t.slot(7)); d = await t.deck(); check('a projectile, a wall, anything: the special slots take it', d[7] === 'slime', d);
  await t.carry(t.slot(7), t.slot(5)); d = await t.deck(); check('carried from slot to slot, they change places', d[5] === 'slime' && d[7] === 'ball', d);
  await t.tap(t.cell('puffs')); await t.tap('#dpUse'); await t.tap('#labCore'); check('choosing a slot and thinking better of it: nothing changes', (await t.deck()).join() === d.join() && !await t.E(() => document.getElementById('build').classList.contains('pick')));
  check('what is in a core slot isn\'t offered among the spare ones', await t.E(() => { LF.labTab('special'); return LF.ob.deck.slice(0, 4).every(k => !document.querySelector(`#cardsL .here[data-k="${k}"]`)); }));
  check('Special: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 4. a match, and the bots ----------
  const t = await open({ ...OB, deck: ['tree', 'bunny', 'bear', 'well', 'wall', 'puffs', null, 'spear'], own: { ...OB.own, mirror: 0, duplicator: 0, battery: 0, laser: 0, elytra: 0, crawler: 0, ball: 0, frog: 0, fungus: 0, slime: 0, crayon: 0, springtail: 0, hand: 0, strider: 0, arc: 0, bulb: 0 } });
  const m = await t.E(() => { LFUI.H.practice(); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; const out = {}; for (const s of LFSlots.SHAPES) { LF.G.p.slots = LF.G.p.slots.map(() => null); const n = LF.G.log.length; for (const q of LF.pen(s, 200, LF.H * 0.74)) LF.release(q); out[s] = (LF.G.p.slots.find(Boolean) || {}).card || (LF.G.log.slice(n).find(e => e.type === 'reject') || {}).msg; } return { out, rack: [...document.querySelectorAll('#slotsYou .slot')].map(e => e.classList.contains('has')) }; });
  check('a match is played with your eight: each shape makes what is in its slot, and an empty one says so', Object.values(m.out).join() === 'tree,bunny,bear,well,wall,puffs,Empty slot,spear', m.out);
  check('...they stand along the bottom, each in its place', m.rack.join() === 'true,true,true,true,true,true,false,true', m.rack);
  const b = await t.E(() => { const bad = []; let n = 0; for (let i = 0; i < 300; i++) { const o = LFMatchmaking.makeOpponent({ rp: i * 24, recent: [], matches: 30 }), D = { ...o.deck }, L = ['spear', 'wall'].concat(Object.keys(D).filter(k => D[k] && k !== 'spear' && k !== 'wall')); n = Math.max(n, L.length); if (L.length > 8 || !LFSlots.CORE.every(c => L.some(k => c.cards.includes(k)))) bad.push(L); LF.G.bot.deck = D; const B = LF.botSlots(); if (L.some(k => !B.includes(k)) || LFSlots.clean(B).join() !== B.join()) bad.push(['slots', L, B]); } return { bad: bad.slice(0, 3), n }; });
  check('a bot has eight slots as well: never more constructs, always one of each core kind, each in a slot that takes it', !b.bad.length && b.n === 8, b);
  const w = await t.E(() => { LF.G.bot.deck = Object.fromEntries(['crawler', 'hand', 'laser', 'battery', 'mirror', 'ball'].map(k => [k, true])); const D = LF.botSlots(), out = {}; for (const k of D) { let ok = 0; for (let i = 0; i < 30; i++) { const L = LF.botDraw(k, 60).filter(s => s.pts).map(s => s.pts.map(q => ({ x: 200 + q.x, y: 200 - q.y }))); const g = L.length > 1 ? LFStrokes.aitch(L) === 'done' ? 'aitch' : (LFStrokes.two(L[0], L[1]) || {}).card : LFStrokes.read(L).card; if (g === LFSlots.SHAPES[D.indexOf(k)]) ok++; } out[k] = ok; } return out; });
  check('...and what it draws is its slots\' shapes', Object.entries(w).every(([k, n]) => n >= 26), w);
  check('match: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 5. the Sandbox ----------
  const t = await open(); await t.E(() => LF.showScr('sandbox')); await sleep(1200); const mine = await t.deck(), sb = () => t.E(() => LF.deckOf('p').map(k => k || ''));
  const opts = async i => { await t.E(i => LF.sbPick(i), i); await sleep(400); return t.E(() => [...document.querySelectorAll('#sbPick [data-sbk]')].filter(e => e.getClientRects().length).map(e => e.dataset.sbk)); };
  const o0 = await opts(0); check('the Sandbox: a tap on the line\'s slot offers the walls, all of them', o0.length && o0.every(k => S.core(k) === 0) && o0.includes('tree'), o0); await t.shot('slots-sandbox');
  await t.tap('#sbPick [data-sbk="tree"]'); let s = await sb(); check('...and a tap on one puts it there, in the Sandbox only', s[0] === 'tree' && (await t.deck()).join() === mine.join(), [s, await t.deck()]);
  const o6 = await opts(6); check('the 2 offers every construct that may go there, yours or not', o6.includes('octo') && o6.includes('laser') && o6.includes('bunny') && o6.length >= 15, o6); await t.tap('#sbPick [data-sbk="octo"]'); s = await sb(); check('...and takes it', s[6] === 'octo', s);
  check('the Sandbox: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 6. training, and something new ----------
  const t = await open(); const tr = await t.E(() => { LF.tutStart(true); const o = {}; for (const s of ['spear', 'hand', 'crawl', 'laser', 'bear']) { LF.tutGo(s); o[s] = LF.G.p.deck.map(k => k || '').join(); } LF.goHome(); return { o, deck: LF.ob.deck.join() }; });
  check('the lessons have slots of their own, and leave yours alone', tr.deck === S.START.join() && tr.o.spear === S.START.join() && tr.o.bear.split(',').includes('bear') && Object.values(tr.o).every(D => S.clean(D.split(',')).join() === D), tr);
  await t.context.close();
  const few = { ...all(0), spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1 }, u = await open({ ...OB, own: few, bp: { ...few, puffs: 1, bunny: 1 }, mats: { C: 99, H: 99, O: 99, Na: 99, Si: 99, Cl: 99, F: 99, Ag: 99, Li: 99 } });
  const n = await u.E(() => { const a = LF.ob.deck.map(k => k || '').join(); LF.craft('puffs'); const b = LF.ob.deck.map(k => k || '').join(); LF.craft('bunny'); return [a, b, LF.ob.deck.map(k => k || '').join()]; });
  check('something new goes into a free special slot by itself, and never pushes anything out', n[0] === 'wall,spear,crawler,hand,laser,,,' && n[1].split(',').includes('puffs') && n[2].split(',').slice(0, 5).join() === 'wall,spear,crawler,hand,laser' && n[2].split(',').includes('bunny'), n);
  check('training and new ones: no page errors', !t.errors.length && !u.errors.length, [t.errors, u.errors]); await u.context.close();
})()]);
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
