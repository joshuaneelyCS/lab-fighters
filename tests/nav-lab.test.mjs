// Headless checks for the bottom navigation, the honeycomb Lab and the construct panel. Chrome headless shell, real touch events, no windows.
// Usage: node tests/nav-lab.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=3,4 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const base = () => ({ v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } });
const MID = () => ({ v: 5, step: 'make', got: true, won: 2, opened: 2, chest: 0, old: false,
  mats: { Na: 2, Cl: 2, Si: 2, O: 4, H: 10, F: 2, C: 5, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 0, ball: 0, laser: 0, mirror: 0 }, bp: { crawler: 1, hand: 1, ball: 0, laser: 0, mirror: 0 } });
const CHEST1 = () => ({ v: 5, step: 'chest', got: true, won: 1, opened: 0, chest: 1, old: false,
  mats: { Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 }, bp: { crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 } });

async function open(ob, viewport = { width: 390, height: 844 }, query = '') {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
// an element with a 3D model (ATOMS) is drawn as its picture with its symbol on a chip; one without, as a tile with its atomic number
const MODELS = page => page.evaluate(() => Object.keys(ATOMS));
const tile = (models, num, sym, sep = '') => models.includes(sym) ? sym : num + sep + sym;
const rect = (page, sel) => E(page, s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
async function tap(t, sel) {   // like a player: scroll it into view first if something covers it or it's off screen
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
async function swipe(t, x0, y0, x1, y1, ms = 220, steps = 12) {
  const pt = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(x0, y0) });
  for (let i = 1; i <= steps; i++) { await sleep(ms / steps); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const state = page => E(page, () => ({ scr: LF.scr, page: LF.page, shell: !document.getElementById('shell').hidden,
  navOn: [...document.querySelectorAll('.nv')].filter(b => b.classList.contains('on')).map(b => b.dataset.go),
  cur: document.querySelector('.nv[aria-current="page"]')?.dataset.go || null,
  vis: ['pgColl', 'pgLab', 'pgHome', 'pgRw', 'pgShop', 'pgDuel'].filter(id => getComputedStyle(document.getElementById(id)).visibility === 'visible') }));
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

// ---------- 1. a first run still starts in the arena, with no menu bar ----------
if (want(1)) {
  const t = await open(null);
  const s = await state(t.page);
  check('first run opens the training in the arena, nav hidden', s.scr === 'arena' && !s.shell, s);
  check('no errors on a first run', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. navigation: Collection, Laboratory, Battle (Home), Rewards, Shop; Duel opens from Battle ----------
if (want(2)) {
  const t = await open(base());
  let s = await state(t.page);
  check('a finished save opens on Home with the bar showing', s.scr === 'home' && s.shell && s.cur === 'home' && s.vis.join() === 'pgHome', s);
  const nav = await E(t.page, () => { const n = document.getElementById('nav').getBoundingClientRect(), b = [...document.querySelectorAll('.nv')].map(e => { const r = e.getBoundingClientRect(); return { w: r.width, cx: r.left + r.width / 2, label: e.textContent.trim(), icon: !!e.querySelector('svg use') }; }); return { top: n.top, bottom: n.bottom, left: n.left, right: n.right, b, vh: innerHeight, vw: innerWidth }; });
  check('five destinations, each with an icon and a short label', nav.b.length === 5 && nav.b.every(b => b.icon && b.label.length <= 10), nav.b.map(b => b.label));
  const ws = nav.b.map(b => b.w), gaps = nav.b.slice(1).map((b, i) => b.cx - nav.b[i].cx);
  check('items evenly distributed across the bar', Math.max(...ws) - Math.min(...ws) < 1 && Math.max(...gaps) - Math.min(...gaps) < 1, { ws, gaps });
  check('bar sits at the bottom, inside the screen', nav.bottom <= nav.vh && nav.bottom > nav.vh - 30 && nav.left >= 0 && nav.right <= nav.vw, nav);
  const homeBtns = await E(t.page, () => [...document.querySelectorAll('#pages button')].filter(b => b.offsetParent && /home/i.test(b.textContent)).map(b => b.textContent.trim()));
  check('no Home buttons left at the top of the menu pages', homeBtns.length === 0, homeBtns);
  const hl0 = await E(t.page, () => getComputedStyle(document.getElementById('nvHl')).getPropertyValue('--x').trim());
  const active = await E(t.page, () => { const b = document.querySelector('.nv.on'), o = document.querySelector('.nv:not(.on)'), cs = e => getComputedStyle(e); return { onColor: cs(b).color, offColor: cs(o).color, onT: cs(b.querySelector('svg')).transform, onF: cs(b.querySelector('svg')).filter }; });
  check('current destination: colour change, glow and slight enlargement', hl0 === '2' && active.onColor !== active.offColor && /matrix\(1\.1/.test(active.onT) && /drop-shadow/.test(active.onF), active);
  await shot(t, '01-home');

  const navR0 = await rect(t.page, '#nav');
  await tap(t, '.nv[data-go="build"]');
  await sleep(90);
  const mid = await E(t.page, () => ({ lab: new DOMMatrix(getComputedStyle(document.getElementById('pgLab')).transform).m41, home: new DOMMatrix(getComputedStyle(document.getElementById('pgHome')).transform).m41,
    anim: document.getAnimations().filter(a => a.effect && a.effect.target && /^pg/.test(a.effect.target.id)).map(a => ({ id: a.effect.target.id, d: a.effect.getTiming().duration, e: a.effect.getTiming().easing })) }));
  const navR1 = await rect(t.page, '#nav');
  check('Home → Lab slides right (the Lab is to the left on the bar)', mid.lab < 0 && mid.home > 0, mid);
  check('transition is ~280 ms with easing', mid.anim.length === 2 && mid.anim.every(a => a.d >= 250 && a.d <= 300 && /cubic-bezier/.test(a.e)), mid.anim);
  check('the bar stays put while the pages move', JSON.stringify(navR0) === JSON.stringify(navR1));
  await sleep(320);
  s = await state(t.page);
  check('Lab is current, Home slid away', s.scr === 'build' && s.cur === 'build' && s.vis.join() === 'pgLab', s);
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  await tap(t, '#hub [data-act="duel"]');
  await sleep(90);
  const mid2 = await E(t.page, () => ({ duel: new DOMMatrix(getComputedStyle(document.getElementById('pgDuel')).transform).m41, home: new DOMMatrix(getComputedStyle(document.getElementById('pgHome')).transform).m41 }));
  check('Battle → Duel a friend slides in from the right', mid2.duel > 0 && mid2.home < 0, mid2);
  await sleep(1700);   // initNet waits ~1.5 s for Claude before using invite links
  s = await state(t.page);
  const duel = await E(t.page, () => ({ link: !document.getElementById('link').hidden, lobby: !document.getElementById('lobby').hidden, go: document.getElementById('lnGo').textContent, back: document.getElementById('lnX').hidden, text: document.getElementById('duelS').innerText }));
  check('Duel page shows the invite-link card (the bar keeps Battle lit)', s.scr === 'duel' && s.cur === 'home' && duel.link && !duel.lobby && duel.go === 'Create invite link' && duel.back, { s, duel });
  await shot(t, '05-duel');
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  s = await state(t.page);
  check('Duel → Home', s.scr === 'home' && s.vis.join() === 'pgHome', s);

  // swiping
  await swipe(t, 320, 420, 70, 430);
  await sleep(400); s = await state(t.page);
  check('swipe left on Battle goes to Rewards', s.scr === 'rewards', s);
  await swipe(t, 60, 420, 330, 410); await sleep(400);
  await swipe(t, 60, 420, 330, 410); await sleep(400); s = await state(t.page);
  check('two swipes right go Rewards → Battle → Lab', s.scr === 'build' && s.vis.join() === 'pgLab', s);
  await swipe(t, 60, 420, 330, 410); await sleep(400); s = await state(t.page);
  check('one more reaches the Collection', s.scr === 'coll' && s.vis.join() === 'pgColl', s);
  await swipe(t, 60, 420, 330, 410); await sleep(400); s = await state(t.page);
  check('swiping past the first page just springs back', s.scr === 'coll' && s.vis.join() === 'pgColl' && await E(t.page, () => document.getElementById('pgColl').style.transform === ''), s);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  await swipe(t, 250, 420, 200, 425, 500); await sleep(400); s = await state(t.page);
  check('a short slow swipe springs back', s.scr === 'build' && s.vis.join() === 'pgLab', s);
  const spearCell = await rect(t.page, '.hcell[data-k="spear"]');
  await swipe(t, spearCell.cx + 70, spearCell.cy, spearCell.cx, spearCell.cy, 500); await sleep(400);   // a drag that springs back, released over a card
  s = await state(t.page);
  check('a drag released over a card does not open it', s.scr === 'build' && !(await E(t.page, () => LF.panel.k || !document.getElementById('dpWrap').hidden)), s);
  await swipe(t, 200, 600, 205, 380, 250); await sleep(400); s = await state(t.page);
  check('a vertical drag on the Lab is a scroll, not a page change', s.scr === 'build', s);

  // battles hide the bar
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  await tap(t, '#hub [data-act="practice"]'); await sleep(200);
  s = await state(t.page);
  const arena = await E(t.page, () => ({ phase: LF.G.phase, navShown: !!document.getElementById('nav').offsetParent }));
  check('Battle hides the bar (the battle owns the screen)', s.scr === 'arena' && !s.shell && !arena.navShown, { s, arena });
  const hp0 = await E(t.page, () => { LF.manual(true); LF.bot(false); LF.step(3); LF.shoot('p', 200, LF.H * 0.8); LF.step(6); return LF.G.b.hp; });
  check('battle still plays (a thrown star hurts the bot)', hp0 < 250, hp0);
  await E(t.page, () => { LF.manual(false); LF.bot(true); });
  await tap(t, '#homeB'); await sleep(400);
  s = await state(t.page);
  check('the battle\'s Home button brings the bar back on Home', s.scr === 'home' && s.shell && s.cur === 'home', s);
  check('no errors while navigating', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the Lab: honeycomb, states, the panel, crafting and upgrading ----------
if (want(3)) {
  const t = await open(base());
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lab = await E(t.page, () => {
    const cells = [...document.querySelectorAll('#cardsL .hcell')].map(c => { const r = c.getBoundingClientRect(); return { k: c.dataset.k || 'soon', st: c.className, x: r.left, y: r.top, w: r.width, h: r.height }; });
    const rows = {}; for (const c of cells) (rows[Math.round(c.y)] ||= []).push(c);
    const comb = document.getElementById('cardsL').getBoundingClientRect();
    return { tabs: document.querySelectorAll('.tab,[role=tab]').length, craftList: /Craft &|Upgrade<small/.test(document.body.innerHTML), cells, rows: Object.values(rows).map(r => r.map(c => c.k)), comb: { l: comb.left, r: comb.right },
      inv: [...document.querySelectorAll('#inv .inv-i')].map(e => e.textContent), badges: Object.fromEntries([...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => [c.dataset.k, (c.querySelector('.hb') || {}).className + ':' + (c.querySelector('.hb') || {}).textContent])) };
  });
  check('no Craft & Upgrade tab or duplicate crafting list', lab.tabs === 0 && !lab.craftList);
  check('every construct appears (9, and a "soon" frame closing the last row)', lab.cells.length === 10 && lab.cells.filter(c => c.k !== 'soon').length === 9 && lab.cells[9].k === 'soon', lab.cells.map(c => c.k));
  check('rows of three, two, three, two', JSON.stringify(lab.rows.map(r => r.length)) === '[3,2,3,2]', lab.rows);
  const [r0, r1] = [lab.rows[0].map(k => lab.cells.find(c => c.k === k)), lab.rows[1].map(k => lab.cells.find(c => c.k === k))];
  const nest = r1.map((c, i) => Math.abs(c.x + c.w / 2 - ((r0[i].x + r0[i].w / 2) + (r0[i + 1].x + r0[i + 1].w / 2)) / 2));
  const gapX = r0[1].x - (r0[0].x + r0[0].w), gapY = r1[0].y - r0[0].y - r0[0].h * 0.75;
  check('two-card rows centred between, hexes nested with even spacing', Math.max(...nest) < 0.6 && gapX > 4 && Math.abs(gapY - gapX * 0.866) < 0.6, { nest, gapX, gapY });
  check('comb fits the screen width', lab.cells.every(c => c.x >= lab.comb.l - 0.5 && c.x + c.w <= lab.comb.r + 0.5), lab.comb);
  check('atoms bar: all nine elements with counts (Lithium last)', lab.inv.length === 9 && lab.inv[0] === tile(await MODELS(t.page), 11, 'Na') + '24' && lab.inv[8] === tile(await MODELS(t.page), 3, 'Li') + '2', lab.inv);
  check('owned: level badge with progress; upgrade-ready hand glows', /^hb[^:]*:Lv 3$/.test(lab.badges.spear) && /ready/.test(lab.badges.hand) && !/ready/.test(lab.badges.wall), lab.badges);
  check('blueprint state on the Rubber Ball', /hb bp/.test(lab.badges.ball) && await E(t.page, () => !!document.querySelector('.hcell[data-k="ball"] .hx.st-bp .hx-grid svg') && getComputedStyle(document.querySelector('.hcell[data-k="ball"] .hx-bp')).mixBlendMode === 'color'), lab.badges.ball);
  const p = await E(t.page, () => getComputedStyle(document.querySelector('.hcell[data-k="spear"] .hb i')).getPropertyValue('--p').trim());
  check('spear progress indicator reads 6 of 10', p === '0.600', p);
  check('Lab nav item shows a dot (an upgrade is waiting)', await E(t.page, () => !document.getElementById('nvLab').hidden));
  await shot(t, '02-lab');

  // open the Salt Ninja Star
  await tap(t, '.hcell[data-k="spear"] .hex');
  await sleep(60);
  const fly = await E(t.page, () => ({ clone: document.querySelectorAll('.flyhex').length, lifted: document.querySelector('.hcell[data-k="spear"]').classList.contains('lifted'), wrap: !document.getElementById('dpWrap').hidden, blur: getComputedStyle(document.getElementById('dpDim')).backdropFilter }));
  check('tapping a card lifts it and grows it into the panel over a dimmed, blurred Lab', fly.clone === 1 && fly.lifted && fly.wrap && /blur/.test(fly.blur), fly);
  await sleep(450);
  const pan = await E(t.page, () => {
    const dp = document.getElementById('dp').getBoundingClientRect(), nav = document.getElementById('nav').getBoundingClientRect(), sc = document.getElementById('dpSc');
    return { above: dp.bottom <= nav.top + 0.5, inView: dp.top >= 0, clones: document.querySelectorAll('.flyhex').length, artHidden: document.getElementById('dpArt').classList.contains('hide'),
      name: document.getElementById('dpName').textContent, chips: document.getElementById('dpChips').innerText.replace(/\s+/g, ' '), desc: sc.querySelector('.dp-desc').textContent,
      stats: [...sc.querySelectorAll('.sg div')].map(d => d.innerText.replace(/\s+/g, ' ')), lvs: sc.querySelector('.lvs').innerText.replace(/\s+/g, ' '), meta: sc.querySelector('.up-meta').innerText.replace(/\s+/g, ' '),
      bar: sc.querySelector('#dpBar i').style.width, up: document.getElementById('dpUp').disabled, rows: [...sc.querySelectorAll('.rq tbody tr')].map(r => r.innerText.replace(/\s+/g, ' ')), q: document.getElementById('dpQ').textContent, btn: document.getElementById('dpCraft').textContent,
      order: [...sc.children].map(c => c.className || c.tagName), atile: getComputedStyle(sc.querySelector('.rq .atile')).borderRadius };
  });
  check('panel sits above the bar and on screen; card landed', pan.above && pan.inView && pan.clones === 0 && !pan.artHidden, pan);
  const hero = await E(t.page, () => {
    const r = e => e.getBoundingClientRect(), art = r(document.getElementById('dpArt')), cell = r(document.querySelector('.hcell[data-k="spear"]')), dp = r(document.getElementById('dp')), nm = r(document.getElementById('dpName'));
    return { art: Math.round(art.width), cell: Math.round(cell.width), off: Math.round(Math.abs(art.left + art.width / 2 - (dp.left + dp.width / 2))), nameBelow: nm.top >= art.bottom - 1 };
  });
  check('the card enlarges into focus: a large hexagon centred at the top, the name under it', hero.art >= hero.cell * 1.45 && hero.off <= 2 && hero.nameBelow, hero);
  const fold = await E(t.page, async () => {
    const sc = document.getElementById('dpSc'), w = () => Math.round(document.getElementById('dpArt').getBoundingClientRect().width), w0 = w();
    sc.scrollTop = sc.scrollHeight; await new Promise(r => setTimeout(r, 80));
    const b = document.getElementById('dpCraft').getBoundingClientRect(), s = sc.getBoundingClientRect(), w1 = w();
    sc.scrollTop = 0; await new Promise(r => setTimeout(r, 80));
    return { w0, w1, back: w(), craftSeen: b.top >= s.top && b.bottom <= s.bottom + 1 };
  });
  check('scrolling down to crafting shrinks the card out of the way, and back up grows it again', fold.w1 <= 80 && fold.w1 < fold.w0 && fold.back === fold.w0 && fold.craftSeen, fold);
  check('panel: name, rarity, level, short description', pan.name === 'Salt Ninja Star' && /Standard/i.test(pan.chips) && /Level 3/i.test(pan.chips) && pan.desc.length > 20 && pan.desc.length < 140, pan);
  check('statistics with next level gains in green', /^Damage 60 ?\+6$/.test(pan.stats[0]) && pan.stats.some(s => /Cooldown 6 s/.test(s)), pan.stats);
  check('upgrade progress: Lv 3 → 4, bar, 6 / 10 copies, upgrade locked', /Lv 3 Lv 4/.test(pan.lvs) && /^60(\.0)?%$/.test(pan.bar) && /6 \/ 10 copies/.test(pan.meta) && /4 more/.test(pan.meta) && pan.up, pan);
  check('craft table: square atoms, Na 1 of 24, Cl 1 of 16', pan.rows[0] === tile(await MODELS(t.page), 11, 'Na', ' ') + ' Sodium Na 1 24' && pan.rows[1] === tile(await MODELS(t.page), 17, 'Cl', ' ') + ' Chlorine Cl 1 16' && pan.atile !== '50%', pan.rows);
  check('sections in order: description, stats, upgrade, craft', JSON.stringify(pan.order.slice(2)) === JSON.stringify(['dp-sec', 'dp-sec dp-up', 'dp-sec dp-craft']), pan.order);
  check('quantity 1 and "Craft 1 Copy"', pan.q === '1' && pan.btn === 'Craft 1 Copy');
  await shot(t, '03-panel-owned');

  const qs = async () => E(t.page, () => ({ q: document.getElementById('dpQ').textContent, n: [...document.querySelectorAll('.rq tbody .n')].map(e => e.textContent), short: [...document.querySelectorAll('.rq tbody tr.short')].map(r => r.dataset.m), btn: document.getElementById('dpCraft').textContent, dis: document.getElementById('dpCraft').disabled, per: document.getElementById('dpPer').textContent, red: getComputedStyle(document.querySelector('.rq tbody tr.short .n') || document.querySelector('.rq tbody .n')).color }));
  await tap(t, '[data-q="1"]'); await tap(t, '[data-q="1"]');
  let q = await qs();
  check('+ twice: 3 copies, cost ×3, "Craft 3 Copies"', q.q === '3' && q.n.join() === '3,3' && q.btn === 'Craft 3 Copies' && !q.dis && /3 copies/.test(q.per), q);
  await tap(t, '[data-q="max"]'); q = await qs();
  check('MAX: the most you can afford (16, limited by Chlorine)', q.q === '16' && q.n.join() === '16,16' && !q.dis, q);
  await tap(t, '[data-q="1"]'); await sleep(260); q = await qs();   // the red fades in over .2 s
  check('one past MAX: Chlorine turns red and crafting is disabled', q.q === '17' && q.short.join() === 'Cl' && q.dis && q.red === 'rgb(210, 43, 58)', q);
  await shot(t, '03b-panel-short');
  for (let i = 0; i < 13; i++) await tap(t, '[data-q="-1"]');
  q = await qs();
  check('− back down to 4', q.q === '4' && q.short.length === 0 && !q.dis, q);
  await tap(t, '#dpCraft'); await sleep(80);
  const after = await E(t.page, () => ({ flying: document.querySelectorAll('.atile.fly').length, ob: { c: LF.ob.copies.spear, na: LF.ob.mats.Na, cl: LF.ob.mats.Cl }, saved: JSON.parse(localStorage.labfighters).ob.copies.spear,
    meta: document.querySelector('.up-meta').innerText.replace(/\s+/g, ' '), ready: document.getElementById('dpBar').classList.contains('ready'), up: { dis: document.getElementById('dpUp').disabled, ready: document.getElementById('dpUp').classList.contains('ready') },
    inv: document.querySelector('#inv .inv-i').textContent, cell: document.querySelector('.hcell[data-k="spear"] .hb').className, owned: [...document.querySelectorAll('.rq tbody .o')].map(e => e.textContent) }));
  check('crafting 4: atoms fly into the construct', after.flying >= 4, after.flying);
  check('inventory and progress update at once (and are saved)', after.ob.c === 10 && after.ob.na === 20 && after.ob.cl === 12 && after.saved === 10 && after.inv === tile(await MODELS(t.page), 11, 'Na') + '20' && after.owned.join() === '20,12' && /10 \/ 10/.test(after.meta), after);
  check('enough copies: bar turns green, Upgrade becomes prominent, card glows', after.ready && !after.up.dis && after.up.ready && /ready/.test(after.cell), after);
  await sleep(700);
  await shot(t, '03c-panel-ready');
  // two spare copies, then upgrade: the spare ones carry over
  await tap(t, '[data-q="-1"]'); await tap(t, '[data-q="-1"]'); await tap(t, '#dpCraft'); await sleep(100);
  await tap(t, '#dpUp'); await sleep(120);
  const up = await E(t.page, () => ({ lv: LF.ob.lvl.spear, c: LF.ob.copies.spear, chips: document.getElementById('dpChips').innerText, pop: document.querySelector('#dpArt .pop')?.textContent, glow: document.getElementById('dpArt').classList.contains('lvup'),
    craft: !!document.getElementById('dpCraft'), meta: document.querySelector('.up-meta').innerText.replace(/\s+/g, ' '), stat: document.querySelector('.sg div').innerText.replace(/\s+/g, ' ') }));
  check('upgrade: level 4 (max), glow and level pop', up.lv === 4 && /Level 4/i.test(up.chips) && up.pop === 'Level 4!' && up.glow, up);
  check('excess copies preserved after upgrading', up.c === 2 && /2 spare copies/.test(up.meta), up);
  check('at max level: no crafting, stats without gains', !up.craft && up.stat === 'Damage 66', up);
  await sleep(900);

  // close: back into its place
  await tap(t, '#dpX'); await sleep(60);
  const cl = await E(t.page, () => ({ closing: document.getElementById('dpWrap').className, clone: document.querySelectorAll('.flyhex').length }));
  await sleep(400);
  const cl2 = await E(t.page, () => ({ hidden: document.getElementById('dpWrap').hidden, lifted: document.querySelectorAll('.hcell.lifted').length, badge: document.querySelector('.hcell[data-k="spear"] .hb').textContent }));
  check('closing flies the card back into the honeycomb', cl.closing === 'closing' && cl.clone === 1 && cl2.hidden && cl2.lifted === 0 && cl2.badge === 'Lv 4', { cl, cl2 });

  // blueprint → manufactured
  await tap(t, '.hcell[data-k="ball"] .hex'); await sleep(450);
  const bp = await E(t.page, () => ({ chips: document.getElementById('dpChips').innerText, art: !!document.querySelector('#dpArt .hx.st-bp'), rows: [...document.querySelectorAll('.rq tbody tr')].map(r => r.innerText.replace(/\s+/g, ' ')), btn: document.getElementById('dpMake')?.textContent, dis: document.getElementById('dpMake')?.disabled, up: !!document.getElementById('dpUp'), stats: document.querySelectorAll('.sg div').length }));
  check('blueprint panel: recipe with owned atoms and a Craft Construct button', /Blueprint/i.test(bp.chips) && bp.art && bp.rows.join('|') === `${tile(await MODELS(t.page), 6, 'C', ' ')} Carbon C 4 22|${tile(await MODELS(t.page), 1, 'H', ' ')} Hydrogen H 6 22` && bp.btn === 'Craft Construct' && !bp.dis && !bp.up && bp.stats > 0, bp);
  await shot(t, '04-panel-blueprint');
  await tap(t, '#dpMake'); await sleep(600);
  const mk = await E(t.page, () => ({ dissolve: !!document.querySelector('#dpArt .hx.dissolve'), own: LF.ob.own.ball, mats: [LF.ob.mats.C, LF.ob.mats.H], cell: document.querySelector('.hcell[data-k="ball"]').className }));
  check('Craft Construct: blueprint overlay dissolves, construct is yours at once', mk.dissolve && mk.own === 1 && mk.mats.join() === '18,16' && /s-own/.test(mk.cell), mk);
  await sleep(900);
  const mk2 = await E(t.page, () => ({ chips: document.getElementById('dpChips').innerText, art: !!document.querySelector('#dpArt .hx.st-own'), meta: document.querySelector('.up-meta')?.innerText.replace(/\s+/g, ' '), toast: document.getElementById('toast').textContent, craft: !!document.getElementById('dpCraft') }));
  check('…then the panel turns into the owned view (Level 1, copies 0 / 2, crafting)', /Level 1/i.test(mk2.chips) && mk2.art && /0 \/ 2 copies/.test(mk2.meta) && mk2.craft, mk2);
  await shot(t, '04b-panel-made');
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  check('tapping the Lab button again closes the panel', await E(t.page, () => document.getElementById('dpWrap').hidden && !LF.panel.k));
  check('no errors in the Lab', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. locked constructs, and manufacturing during the training ----------
if (want(4)) {
  const t = await open(MID(), { width: 375, height: 667 });
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lk = await E(t.page, () => ({ st: Object.fromEntries([...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => [c.dataset.k, c.className.replace('hcell ', '')])),
    lock: !!document.querySelector('.hcell[data-k="laser"] .hx-lk svg'), lbl: document.querySelector('.hcell[data-k="laser"] .hb').textContent, dark: getComputedStyle(document.querySelector('.hcell[data-k="laser"] .hx-face')).filter,
    note: document.getElementById('bdN').hidden ? '' : document.getElementById('bdN').textContent }));
  check('three ownership states side by side', lk.st.spear.includes('s-own') && lk.st.hand.includes('s-bp') && lk.st.laser.includes('s-lock') && lk.st.ball.includes('s-lock'), lk.st);
  check('locked: darkened art with its silhouette still showing, centred padlock, Locked label', lk.lock && lk.lbl === 'Locked' && (v => v > 0.25 && v < 0.5)(+(/brightness\(([\d.]+)/.exec(lk.dark) || [])[1]), lk);
  check('the guide points at the blueprint to manufacture', /Rubber Hand/.test(lk.note) && lk.st.hand.includes('guide'), lk.note);
  await shot(t, '06-lab-states');
  await tap(t, '.hcell[data-k="laser"] .hex'); await sleep(450);
  const lp = await E(t.page, () => ({ chips: document.getElementById('dpChips').innerText, steps: [...document.querySelectorAll('.steps li')].map(l => [l.className, l.innerText.replace(/\s+/g, ' ')]), btns: [...document.querySelectorAll('#dpSc button')].length, stats: document.querySelectorAll('.sg').length }));
  check('locked panel explains exactly how to unlock it', /Locked/i.test(lp.chips) && lp.steps.length === 3 && lp.steps[0][0] === 'now' && /training game 3 of 5: the Rubber Hand/.test(lp.steps[0][1]) && /chest at Home/.test(lp.steps[1][1]) && /1 Carbon \+ 2 Oxygen/.test(lp.steps[2][1]), lp.steps);
  check('locked panel has nothing to craft', lp.btns === 0, lp);
  await shot(t, '07-panel-locked');
  await tap(t, '#dpX'); await sleep(450);
  await tap(t, '.hcell[data-k="hand"] .hex'); await sleep(450);
  check('the guided blueprint\'s button pulses', await E(t.page, () => document.getElementById('dpMake').classList.contains('pulse')));
  await tap(t, '#dpMake'); await sleep(1500);
  const hd = await E(t.page, () => ({ own: LF.ob.own.hand, step: LF.ob.step, toast: document.getElementById('toast').textContent, homeDot: !document.getElementById('nvHome').hidden }));
  check('manufacturing the Rubber Hand moves training on to game 3', hd.own === 1 && hd.step === 'hand' && /Training game 3/.test(hd.toast) && hd.homeDot, hd);
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  check('Home now offers game 3', await E(t.page, () => document.getElementById('hmGo').textContent) === 'Start game 3');
  check('no errors (locked / training)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the first chest → craft → upgrade → create, all in the panel ----------
if (want(5)) {
  const t = await open(CHEST1());
  check('a waiting chest opens on Home with its dot', await E(t.page, () => LF.scr === 'home' && !document.getElementById('crate').hidden));
  await tap(t, '#crate');
  await t.page.waitForFunction(() => LF.kit.K.ready, null, { timeout: 5000 });
  for (let i = 0; i < 14 && !(await E(t.page, () => LF.kit.K.shown)); i++) { await t.page.touchscreen.tap(195, 300); await sleep(350); }   // like a player: a tap per reward
  await t.page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 15000 });
  check('the chest reveal hands out every reward, then Collect', await E(t.page, () => !document.getElementById('kitGo').hidden && LF.kit.K.seq.done.length === document.querySelectorAll('#kitLoot .loot').length));
  await tap(t, '#kitGo');
  await t.page.waitForFunction(() => document.getElementById('kit').hidden, null, { timeout: 3000 }); await sleep(300);
  const c = await E(t.page, () => ({ step: LF.ob.step, go: document.getElementById('hmGo').textContent, dot: !document.getElementById('nvLab').hidden }));
  check('chest opened: Craft cards, and the Lab button has a dot', c.step === 'craft' && c.go === 'Craft cards' && c.dot, c);
  await tap(t, '#hmGo'); await sleep(400);
  const g = await E(t.page, () => ({ scr: LF.scr, note: document.getElementById('bdN').textContent, guide: document.querySelector('.hcell.guide')?.dataset.k }));
  check('Craft cards opens the Lab, pointing at the Salt Ninja Star', g.scr === 'build' && g.guide === 'spear' && /Salt Ninja Star/.test(g.note), g);
  await tap(t, '.hcell[data-k="spear"] .hex'); await sleep(450);
  check('its Craft button pulses', await E(t.page, () => document.getElementById('dpCraft').classList.contains('pulse')));
  await tap(t, '[data-q="max"]');
  const mx = await E(t.page, () => document.getElementById('dpQ').textContent);
  check('MAX keeps the Acid Crawler\'s atoms: 2 star copies', mx === '2', mx);
  await tap(t, '#dpCraft'); await sleep(200);
  const s1 = await E(t.page, () => ({ step: LF.ob.step, copies: LF.ob.copies.spear, up: document.getElementById('dpUp').classList.contains('ready') }));
  check('two copies: the guide moves to the upgrade', s1.step === 'upgrade' && s1.copies === 2 && s1.up, s1);
  await tap(t, '#dpUp'); await sleep(300);
  const s2 = await E(t.page, () => ({ step: LF.ob.step, lv: LF.ob.lvl.spear, toast: document.getElementById('toast').textContent }));
  check('upgrade done: on to creating the Acid Crawler', s2.step === 'create' && s2.lv === 2 && /Acid Crawler/.test(s2.toast), s2);
  await tap(t, '#dpX'); await sleep(450);
  const gk = await E(t.page, () => document.querySelector('.hcell.guide')?.dataset.k);
  check('the guide moves to the crawler', gk === 'crawler', gk);
  await tap(t, '.hcell[data-k="crawler"] .hex'); await sleep(450);
  await tap(t, '#dpMake'); await sleep(1500);
  const s3 = await E(t.page, () => ({ step: LF.ob.step, own: LF.ob.own.crawler, mats: LF.ob.mats }));
  check('Acid Crawler made: game 2\'s lesson is next', s3.step === 'crawl' && s3.own === 1 && s3.mats.H === 0 && s3.mats.F === 0, s3);
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  check('Home: Start game 2', await E(t.page, () => document.getElementById('hmGo').textContent) === 'Start game 2');
  check('no errors in the first-run flow', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. scroll positions survive page changes and the panel ----------
if (want(6)) {
  const t = await open(base(), { width: 360, height: 520 });
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const max = await E(t.page, () => { const s = document.getElementById('paneCards'); s.scrollTop = 9999; return s.scrollTop; });
  check('the Lab scrolls on a short screen', max > 20, max);
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const back = await E(t.page, () => document.getElementById('paneCards').scrollTop);
  check('Lab scroll position kept across Home and back', Math.abs(back - max) < 1, { max, back });
  const cell = await E(t.page, () => { const c = [...document.querySelectorAll('.hcell[data-k]')].filter(e => { const r = e.getBoundingClientRect(); return r.top > 100 && r.bottom < innerHeight - 90; }).pop(); return c && c.dataset.k; });
  await tap(t, `.hcell[data-k="${cell}"] .hex`); await sleep(450);
  if (await E(t.page, () => !!document.getElementById('dpCraft') && !document.getElementById('dpCraft').disabled)) { await tap(t, '#dpCraft'); await sleep(200); }
  await tap(t, '#dpX'); await sleep(450);
  const after = await E(t.page, () => document.getElementById('paneCards').scrollTop);
  check('closing a panel returns to the same collection scroll position', Math.abs(after - max) < 1, { cell, max, after });
  await t.context.close();
}

// ---------- 7. an invite link opens the Duel page ----------
if (want(7)) {
  const t = await open(base(), undefined, '?duel=abcdef23');
  await sleep(1700);
  const d = await E(t.page, () => ({ scr: LF.scr, link: !document.getElementById('link').hidden, t: document.getElementById('lnT').textContent, go: document.getElementById('lnGo').textContent }));
  check('an invite link lands on the Duel page, ready to join', d.scr === 'duel' && d.link && /invited/.test(d.t) && d.go === 'Join the duel', d);
  await t.context.close();
}

// ---------- 8. older saves still load ----------
if (want(8)) {
  const v4 = { v: 4, step: 'done', got: true, won: 5, opened: 5, mats: { Na: 3, Cl: 3, Si: 1, O: 2, H: 4, F: 1, C: 2, Ag: 0 }, copies: { spear: 1, wall: 3, crawler: 0, hand: 0, ball: 1, laser: 0, mirror: 0 }, lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 }, own: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } };
  const t = await open(v4);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const s = await E(t.page, () => ({ n: document.querySelectorAll('.hcell.s-own').length, wall: document.querySelector('.hcell[data-k="wall"] .hb').textContent, copies: LF.ob.copies.wall, mats: LF.ob.mats.Na }));
  check('a v4 save loads into the new Lab unchanged', s.n === 7 && s.wall === 'Lv 2' && s.copies === 3 && s.mats === 3, s);
  check('no errors with an old save', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. phone sizes ----------
if (want(9)) for (const vp of [{ width: 320, height: 568 }, { width: 375, height: 667 }, { width: 430, height: 932 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }]) {
  const t = await open(base(), vp);
  const tag = `${vp.width}×${vp.height}`;
  const home = await E(t.page, () => { const b = document.getElementById('hmGo').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(); return { over: b.bottom > n.top, ox: document.documentElement.scrollWidth - innerWidth }; });
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lab = await E(t.page, () => { const n = document.getElementById('nav').getBoundingClientRect(), comb = document.getElementById('cardsL').getBoundingClientRect(), cells = [...document.querySelectorAll('.hcell')].map(c => c.getBoundingClientRect()), ws = [...document.querySelectorAll('.nv')].map(b => Math.round(b.getBoundingClientRect().width));
    return { ox: document.documentElement.scrollWidth - innerWidth, nav: n.bottom <= innerHeight && n.left >= 0 && n.right <= innerWidth, fit: cells.every(r => r.left >= comb.left - 0.5 && r.right <= comb.right + 0.5), w: Math.round(cells[0].width), ws }; });
  await tap(t, '.hcell[data-k="crawler"] .hex'); await sleep(450);
  const pan = await E(t.page, () => { const d = document.getElementById('dp').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(), sc = document.getElementById('dpSc'); return { top: d.top, above: d.bottom <= n.top + 0.5, left: d.left, right: d.right, scrolls: sc.scrollHeight > sc.clientHeight, vw: innerWidth }; });
  check(`${tag}: Home button clear of the bar, no sideways overflow`, !home.over && home.ox === 0, home);
  check(`${tag}: Lab fits, bar inside the screen, items equal`, lab.ox === 0 && lab.nav && lab.fit && new Set(lab.ws).size === 1, lab);
  check(`${tag}: panel on screen, above the bar`, pan.top >= 0 && pan.above && pan.left >= 0 && pan.right <= pan.vw, pan);
  if (vp.width === 320) await shot(t, '08-panel-320');
  check(`${tag}: no errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
