// Headless checks for the Lab's filters (FILT and #labFlt in index.html) and for the Special screen's one list: a rarity, the level, the special ones alone; they change only what you look at, never your
// own order or your slots; a construct can still be carried onto a slot with them on; off again the next time you come in, and none of them during training. Real touches, in the headless shell: no windows.
// Usage: node tests/lab-filter.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; SHOTS=<folder>: also save pictures)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const own = { ...all(1), octo: 0, rift: 0, plasma: 0 }, OB = { v: 9, step: 'done', got: true, won: 9, opened: 9, chest: 0, old: false, clr: 7, mats: {}, lvl: Object.fromEntries(KS.map((k, i) => [k, 10 + i * 7 % 13])), cards: all(0), own, bp: own, les: { hand: 1, laser: 1 } };

async function open({ viewport = { width: 390, height: 844 }, ob = OB } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await context.route(/^https?:/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob, sv: 4, pro: { tutorial: true, tutorialPaid: true, labMax: 7, rp: 1900, best: 1900, coins: 500, xp: 60 } })); }, ob);
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro);
  const E = (f, a) => page.evaluate(f, a), rest = () => page.waitForFunction(() => Math.abs(document.getElementById('build').getBoundingClientRect().left - document.getElementById('pages').getBoundingClientRect().left) < 0.5 && !document.getElementById('cardsL').getAnimations().length && !document.querySelector('.slid'), null, { timeout: 20000 });
  const go = async n => { await E(n => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.showScr(n); }, n); await sleep(450); if (n === 'build') await rest(); };
  await go('build');
  const cdp = await context.newCDPSession(page), touch = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1], id: 1 }] : [] });
  const mid = q => E(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q);
  return { page, context, errors, E, go, mid, rest,
    tap: async q => { const p = await mid(q); await touch('touchStart', p); await sleep(40); await touch('touchEnd'); await sleep(350); await rest(); },
    carry: async (a, b) => { const p = await mid(a), z = await mid(b); await touch('touchStart', p); await page.waitForFunction(() => document.getElementById('carry'), null, { timeout: 5000 }); for (let i = 1; i <= 10; i++) { await touch('touchMove', [p[0] + (z[0] - p[0]) * i / 10, p[1] + (z[1] - p[1]) * i / 10]); await sleep(16); } await sleep(300); await touch('touchEnd'); await sleep(450); await rest(); },
    list: () => E(() => [...document.querySelectorAll('#cardsL .hcell.here[data-k]')].map(c => c.dataset.k)), comb: () => E(() => (LF.ob.comb || []).join()), deck: () => E(() => LF.ob.deck.join()),
    on: () => E(() => [...document.querySelectorAll('#labFlt [aria-pressed="true"]')].map(b => b.dataset.r || b.id).join()),
    shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); } };
}
const rar = (t, k) => t.E(k => LFBalance.of(k).rarity.toLowerCase(), k), cell = k => `#cardsL .hcell.here[data-k="${k}"] .hex`, slot = i => `#deckL .hcell[data-slot="${i}"] .hex`;

await Promise.all([(async () => {   // ---------- 1. Core ----------
  const t = await open(), was = await t.list(), deck = await t.deck();
  check('a button for each of the four rarities, in the colour of its frame, and Level; Special only where there are both', await t.E(() => [...document.querySelectorAll('#labFlt button')].filter(b => b.getClientRects().length).map(b => b.getAttribute('aria-label') || b.textContent).join()) === 'Standard,Variant,Prime,Hyper,Level' && await t.E(() => [...document.querySelectorAll('#labFlt [data-r]')].every(b => b.style.getPropertyValue('--rc') === Object.values(LFBalance.RARITIES).find(R => R.name.toLowerCase() === b.dataset.r).col)));
  for (const r of ['standard', 'variant', 'prime', 'hyper']) { await t.tap(`[data-r="${r}"]`); const l = await t.list(), want = []; for (const k of was) if (await rar(t, k) === r) want.push(k); check(`Core: ${r} leaves just those, in your order`, l.join() === want.join() && await t.on() === r, { l, want }); }
  await t.tap('[data-r="hyper"]'); check('the same one again: everything is back', (await t.list()).join() === was.join() && await t.on() === '');
  const lanes = () => t.E(() => { const o = [[], [], []]; for (const c of [...document.querySelectorAll('#cardsL .hcell.here[data-k]')].sort((a, b) => a.offsetTop - b.offsetTop)) o[LFSlots.core(c.dataset.k)].push(LF.ob.own[c.dataset.k] ? LF.ob.lvl[c.dataset.k] : null); return o; });
  const right = (o, d) => o.every(L => { const n = L.filter(v => v != null); return n.every((v, i) => !i || d * (n[i - 1] - v) >= 0) && L.slice(n.length).every(v => v == null); });
  await t.tap('#lfLv'); const hi = await lanes(); await t.shot('filter-core-level'); await t.tap('#lfLv'); const lo = await lanes(); await t.tap('#lfLv');
  check('Level: the highest first in each line, then the lowest first, what you have yet to build last', right(hi, 1) && right(lo, -1) && hi.flat().length === was.length, { hi, lo }); check('...and a third time: your own order', (await t.list()).join() === was.join() && await t.on() === '');
  check('none of it touched your order or your slots', await t.comb() === '' && await t.deck() === deck);
  check('Core: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 2. Special: one list, and its filters ----------
  const t = await open(); await t.tap('#labSpec'); const was = await t.list(), deck = await t.deck(); await t.shot('filter-special');
  const gaps = await t.E(() => { const y = [...new Set([...document.querySelectorAll('#cardsL .hcell.here')].map(c => Math.round(c.offsetTop)))].sort((a, b) => a - b); return y.slice(1).map((v, i) => v - y[i]); }), kind = await t.E(l => l.map(k => LFSlots.core(k) < 0 ? 's' : 'c').join(''), was);
  check('Special: one honeycomb, every row as far from the last, special and core ones together in your order', Math.max(...gaps) - Math.min(...gaps) <= 1 && /c.*s/.test(kind) && /s.*c/.test(kind), { gaps, kind });
  await t.tap('#lfSp'); const sp = await t.list(); check('the Special button: the special constructs alone', sp.length > 3 && sp.join() === (await t.E(l => l.filter(k => LFSlots.core(k) < 0), was)).join(), sp);
  await t.tap('[data-r="variant"]'); const both = await t.list(); check('...and a rarity with it: both hold', both.length > 0 && (await t.E(l => l.every(k => LFSlots.core(k) < 0 && LFBalance.of(k).rarity === 'Variant'), both)), both);
  await t.tap('#labCore'); check('on to Core: the rarity stays, and the Special button hides nothing there', await t.E(() => { const l = [...document.querySelectorAll('#cardsL .hcell.here[data-k]')].map(c => c.dataset.k); return l.length > 3 && l.every(k => LFBalance.of(k).rarity === 'Variant' && LFSlots.core(k) >= 0); }));
  await t.go('home'); await t.go('build'); check('left and come back to: all of them are off', await t.on() === '' && (await t.list()).length > 10);
  await t.tap('#labSpec'); await t.tap('#lfLv'); const L = await t.list(), lv = await t.E(l => l.map(k => LF.ob.own[k] ? LF.ob.lvl[k] : -1), L); check('Level: the whole list, the highest first', lv.every((v, i) => !i || lv[i - 1] >= v) && L.length === was.length, lv);
  await t.carry(cell(L[0]), cell(L[2])); check('by level, one let go over another goes home: the level says where it stands', (await t.list()).join() === L.join() && await t.comb() === '' && await t.deck() === deck);
  await t.carry(cell(L[0]), slot(4)); const d2 = await t.deck(); check('...but it still goes onto a slot', d2.split(',')[4] === L[0] && !(await t.list()).includes(L[0]), d2);
  await t.tap('#lfLv'); await t.tap('#lfLv'); await t.tap('[data-r="standard"]'); const st = await t.list(); await t.carry(cell(st[0]), cell(st[1])); const s2 = await t.list(); check('among one rarity two still change places', s2[0] === st[1] && s2[1] === st[0] && s2.length === st.length, { st, s2 });
  await t.tap('[data-r="standard"]'); const now = await t.list(); check('...and that is how they stand in the whole list', now.indexOf(st[1]) < now.indexOf(st[0]) && now.length === was.length, now);
  await t.tap('[data-r="hyper"]'); await t.E(() => LF.openSheet('hand')); await sleep(500); check('a construct the filter hides, opened from elsewhere: the filter makes way', await t.on() === '' && await t.E(() => !document.getElementById('dpWrap').hidden && document.getElementById('dpName').textContent === LF.CARDS.hand.name)); await t.E(() => LF.closeSheet());
  check('Special: no page errors', !t.errors.length, t.errors); await t.context.close();
})(), (async () => {   // ---------- 3. nothing of it there, and in training ----------
  const t = await open({ ob: { ...OB, deck: ['tree', 'spear', 'crawler', 'puffs', 'well', 'battery'] } }); await t.tap('[data-r="hyper"]');
  check('none left to show: it says so', (await t.list()).length === 0 && await t.E(() => { const L = document.getElementById('cardsL'); return L.classList.contains('bare') && getComputedStyle(L, '::after').content === '"None here"'; })); await t.shot('filter-none'); await t.context.close();
  const q = await open(); await q.tap('[data-r="hyper"]'); const tr = on => q.E(on => { LFProgress.pro.tutorial = !on; LF.ob.step = on ? 'swap' : 'done'; LF.openBuild(); return [document.getElementById('labFlt').hidden, document.querySelectorAll('#cardsL .hcell.here[data-k]').length]; }, on);
  const inT = await tr(true), after = await tr(false); check('no filters during training, and nothing hidden by one; there again after it', inT[0] && inT[1] > 10 && !after[0] && await q.on() === '' && !q.errors.length, { inT, after, e: q.errors }); await q.context.close();
})(), ...[[320, 568], [375, 667], [430, 932], [820, 1180]].map(async ([width, height]) => {   // ---------- 4. every size ----------
  const t = await open({ viewport: { width, height } }), bad = []; for (const tab of ['#labCore', '#labSpec']) { await t.tap(tab); bad.push(...await t.E(() => { const B = [...document.querySelectorAll('#labFlt button')].filter(b => b.getClientRects().length), R = B.map(b => b.getBoundingClientRect()), h = document.getElementById('deckL').getBoundingClientRect(); return R.flatMap((r, i) => r.left < 0 || r.right > innerWidth || r.width < 30 || r.height < 36 || i && r.left < R[i - 1].right - 1 || B[i].scrollWidth > B[i].clientWidth + 1 || r.bottom > h.top + 1 ? [[B[i].getAttribute('aria-label') || B[i].textContent, Math.round(r.left), Math.round(r.right), Math.round(r.bottom), Math.round(h.top)]] : []); })); }
  check(`${width}×${height}: the buttons fit in one row, clear of each other and of the slots`, !bad.length && !t.errors.length, bad); await t.shot('filter-' + width); await t.context.close();
})]);
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
