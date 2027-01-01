// Headless checks for the habits that keep the game smooth (2026-12-15). Each of these once made the iPhone's web view paint the
// whole screen, or every big letter on it, again and again, where this Chrome didn't mind at all; so they are checked by what the
// page does, not by its frame rate:
//   1. a transform switched on and off repaints everything under it (60 ms, at the start and end of every hit, and as the victory
//      film snapped its photo): the battle's screen, the film's stage and the results' keep one that does nothing;
//   2. an <animate> in an icon repaints every page that shows the icon, every frame (the Shop: 8 frames a second);
//   3. textContent throws the text node away: numbers that change during play or count up change the node they have;
//   4. the film's big word is shapes, painted once, and its name plain letters, with their text there for the screen's reader;
//   5. (2026-12-17) a tab's page keeps a transform that does nothing, and goes inert only once it has slid out of sight: both repainted all of
//      a page as it left (0.8 s for Rewards). It takes no taps on the way out;
//   6. (2026-12-17) a filter is worked out again whenever anything in its layer changes: a card cooling keeps its shadow and its
//      darkening each on a layer where nothing does (six cards cooling were 60% of the web view's drawing in a match), the Shop's first
//      case, always moving, is a layer of its own (the Shop: 32 frames a second), and a locked reward's filter is kept to its own box.
//   7. (2026-12-22) opening the Lab or the Shop stood still for 0.12-0.2 s: the Lab made all of its cards again, and was painted twice. Now only a card that
//      changed is made again, the Lab stays painted behind the other menus (never beside a match or the Sandbox), and the Shop's moving shelves are painted last.
// Chrome headless shell, no windows.
// Usage: node tests/smooth.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path'; import os from 'os'; import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname), URL_ = pathToFileURL(FILE).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const SAVE = { rec: { w: 3, l: 1 }, muted: true, name: 'Josh', sv: 2, ob: { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } };

// ---------- 2. nothing in the page's own drawings animates itself ----------
const html = fs.readFileSync(FILE, 'utf8').replace(/base64,[A-Za-z0-9+/=]+/g, '');
check('no icon in the page animates itself (<animate> repaints every page it is on, every frame)', !/<animate|<set\s/i.test(html));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [], E = (f, a) => page.evaluate(f, a);
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => {
  localStorage.setItem('labfighters', JSON.stringify(s));
  // every transform an element is given or loses, from the first
  window.__tr = sel => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel, seen = new Set(); const ob = new MutationObserver(() => seen.add(e.style.transform)); ob.observe(e, { attributes: true, attributeFilter: ['style'] }); return { seen, stop: () => { for (const m of ob.takeRecords()) seen.add(e.style.transform); ob.disconnect(); return [...seen]; } }; };
}, SAVE);
await page.goto(URL_ + '?av');
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 20000 });

// ---------- the credit's glint: on the resource bar, moved by the compositor alone ----------
const gl = await E(() => { const c = document.querySelector('#resbar .tube.cr'), g = c && c.querySelector('.crg'); if (!g) return null; const an = document.getAnimations().filter(a => a.effect && g.contains(a.effect.target)); return { n: an.length, props: [...new Set(an.flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k).filter(p => !/offset|easing|composite/i.test(p)))))] }; });
check('the credit in the resource bar still glints, by transforms only', gl && gl.n === 2 && gl.props.join() === 'transform', gl);

// ---------- 5 and 6. the tabs' pages ----------
const pg = await E(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), P = [...document.querySelectorAll('#pages .pg')], nil = /^matrix\(1, 0, 0, 1, 0, 0\)$/;
  const still = async () => { for (let i = 0; i < 300 && document.querySelector('#pages .pg.peek'); i++) await wait(50); await wait(50); };   // until every slide is over (a busy Mac takes its time)
  const out = { n: P.length, rest: P.every(p => nil.test(getComputedStyle(p).transform) && getComputedStyle(p).willChange === 'transform') };
  const on = () => document.querySelector('#pages .pg.on');
  LF.showScr('shop'); await wait(100); await still(); const was = on(); let taps = 0; was.addEventListener('click', () => taps++);
  LF.showScr('build');
  const slide = [...P].flatMap(p => p.getAnimations()); for (const a of slide) { a.pause(); a.currentTime = 100; }   // held part way, so a busy Mac can't be late for it
  await wait(60); const mid = { peek: was.classList.contains('peek'), inert: was.inert, sliding: slide.length }; was.querySelector('button, a, div').click(); for (const a of slide) a.play(); await still();
  out.leaving = { mid, taps, after: was.inert, peek: was.classList.contains('peek'), now: on().inert };
  // quickly on, before the slide is over: the one left behind is out of reach all the same
  LF.showScr('shop'); await wait(100); await still(); const A = on(); LF.showScr('build'); const B = on(); LF.showScr('social'); LF.showScr('home'); await wait(100); await still();
  out.quick = { A: A.inert, B: B.inert, others: [...document.querySelectorAll('#pages .pg')].every(p => p.inert !== p.classList.contains('on')) };
  const plain = q => { const l = [...document.querySelectorAll(`${q}, ${q} *`)]; return l.length > 20 && l.every(e => getComputedStyle(e).filter === 'none'); };
  LF.goHome(); await wait(400); LFUI.daily.open(); await wait(900); out.gifts = plain('.gb'); LFUI.daily.close(true); LFUI.exhibits.open(); for (let i = 0; i < 60 && !document.querySelector('.xb-rw'); i++) await wait(100); out.rewards = plain('.xb-rw'); LFUI.exhibits.close();
  await wait(600); LF.goHome(); await wait(400); return out;
});
check('every page rests on a transform that does nothing, on a layer of its own', pg.n >= 4 && pg.rest, [pg.n, pg.rest]);
check('a page sliding away goes inert only when it is out of sight, and takes no taps on the way', pg.leaving.mid.sliding >= 2 && pg.leaving.mid.peek && !pg.leaving.mid.inert && !pg.leaving.taps && pg.leaving.after && !pg.leaving.peek && !pg.leaving.now, pg.leaving);
check('...also when you are off again before it is gone', pg.quick.A && pg.quick.B && pg.quick.others, pg.quick);
check('no filters on the daily gifts, nor on the rewards beside the pipette: an iPhone works them out over far more than their own boxes', pg.gifts === true && pg.rewards === true, [pg.gifts, pg.rewards]);

// ---------- 1 and 3. a battle ----------
await E(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 });
const b = await E(async () => {
  LF.manual(true); LF.bot(false); LF.step(6.5); await new Promise(r => setTimeout(r, 400));
  const app = document.getElementById('app'), rest = app.style.transform, w = window.__tr(app), wc = [];
  const hud = new MutationObserver(L => { for (const m of L) if (m.type === 'childList' && [...m.addedNodes].some(n => n.nodeType === 3)) wc.push(m.target.id || m.target.className || m.target.parentNode.id); });
  for (const id of ['hpTop', 'hpBot', 'slotsYou', 'slotsBot']) if (document.getElementById(id)) hud.observe(document.getElementById(id), { childList: true, subtree: true });
  const G = LF.G; for (let i = 0; i < 3; i++) { G.shake = 6; G.b.hp -= 7; G.p.hp -= 3; for (let k = 0; k < 40; k++) { LF.step(1 / 60); await null; } }
  // three cards cooling
  const C = { ...G.p.slots[0] }; void C; G.p.slots = G.p.slots.map((o, i) => i < 3 ? { card: 'spear', t: 4 + i, dur: 8 } : o); LF.step(1 / 60); await new Promise(r => setTimeout(r, 30)); wc.length = 0;
  for (let k = 0; k < 90; k++) { LF.step(1 / 60); if (k % 10 === 0) await new Promise(r => setTimeout(r, 0)); }
  await new Promise(r => setTimeout(r, 30)); hud.disconnect();
  const sl = document.querySelector('#slotsYou .slot.on'), cs = e => getComputedStyle(e), up = []; for (let e = sl.querySelector('.sl-dim'); e && e.id !== 'slotsYou'; e = e.parentElement) up.push(cs(e).filter);   // what the sweep changes, and all it is in
  const cool = { sweep: up.every(f => f === 'none'), ring: /conic/.test(getComputedStyle(sl, '::before').backgroundImage) && getComputedStyle(sl, '::before').filter === 'none' && !/conic/.test(cs(sl.querySelector('.sl-dim')).webkitMaskImage || ''), num: cs(sl.querySelector('b')).filter === 'none' && parseFloat(cs(sl.querySelector('b')).paddingRight) >= 4,
    still: ['.sl-art', '.sl-in'].every(q => cs(sl.querySelector(q)).filter !== 'none' && cs(sl.querySelector(q)).willChange === 'transform') };
  return { cool, rest, seen: w.stop(), wc, secs: [...document.querySelectorAll('#slotsYou .slot')].map(e => e.textContent) };
});
check('in a battle the screen rests on a transform that does nothing, and a hit never takes it away', /^translate3d\(0px, ?0px, ?0px\)$/.test(b.rest) && b.seen.length > 4 && !b.seen.includes(''), { rest: b.rest, n: b.seen.length });
check('health and cooldowns change the text they have, never a new text node', b.wc.length === 0, b.wc.slice(0, 5));
check('a card cooling: the line filling round it is under no filter; its shadow and its darkening are on layers where nothing changes', Object.values(b.cool).every(Boolean), b.cool);
await E(() => { LF.manual(false); LF.goHome(); });
await page.waitForFunction(() => LF.scr === 'home' && document.getElementById('app').style.transform === '', null, { timeout: 10000 }).then(() => check('...and back in the menus it has none', true), () => check('...and back in the menus it has none', false));

// ---------- 1 and 4. the victory film ----------
const f = await E(async () => {
  const p = LFCine.play({ id: 'showoff', who: { name: 'Josh', card: 'concrete', skin: 'white' }, stay: true, manual: true });
  if (!p) return { none: true };
  for (let i = 0; i < 400 && !(p.ready && p.phase !== 'prep'); i++) await new Promise(r => setTimeout(r, 50));
  const st = p.el.querySelector('.cn-stage'); p.step(1 / 60, 2); await null; const w = window.__tr(st);
  for (let i = 0; i < 280; i++) { p.step(1 / 60); await null; }
  const seen = w.stop(), n = p.el.querySelector('.cn-nm'), w2 = p.el.querySelector('.cn-word svg.px-let');
  const out = { seen: seen.length, bare: seen.includes('') || seen.includes('none'), pic: !!w2 && w2.querySelectorAll('g path').length >= 4, still: !p.el.querySelector('.cn-who animate,.cn-who filter'), text: n.textContent, wash: getComputedStyle(p.el.querySelector('.cn-wash')).display }; p.stop(); return out;
});
check('the film\'s stage keeps its transform through the shakes, the photo included', f.none || f.seen > 3 && !f.bare, f);
check('...its word is shapes with nothing moving or filtered in them, its name plain letters', f.none || f.pic && f.still && f.text === 'Josh', f);

// ---------- 1, 3 and 4. the results ----------
const r = await E(async () => {
  const m = LFUI.results, t0 = performance.now();
  const el = m.show({ result: 'win', opp: { name: 'Nova', icon: 'a1', rp: 100 }, rp: { before: 100, after: 130, delta: 30 }, coins: { earned: 60, promo: 0, after: 5060 }, promoted: [], reached: [], lab: 1 });
  const st = el.querySelector('.px-stage'), w = window.__tr(st), rp = el.querySelector('[data-n="rp"]'), co = el.querySelector('[data-n="co"]'), nodes = [rp.firstChild, co.firstChild], vals = new Set();
  while (performance.now() - t0 < 6500 || (co.textContent !== '60' || !co.closest('.g.on') || LFUI.credits.cur) && performance.now() - t0 < 30000) { vals.add(rp.textContent); await new Promise(q => requestAnimationFrame(q)); }
  await new Promise(q => setTimeout(q, 600));   // (the credits fall last of all: then their number is there)
  const box = e => { const a = e.getBoundingClientRect(); return [a.width, a.height].map(Math.round); };
  const seen = w.stop(), big = [...el.querySelectorAll('.px-word')].map(e => ({ text: e.textContent.trim(), pic: !!e.querySelector('svg path'), w: e.getBoundingClientRect().width }));
  const out = { bare: seen.includes('') || seen.includes('none'), seen: seen.length, same: rp.firstChild === nodes[0] && co.firstChild === nodes[1], steps: vals.size, rp: rp.textContent, co: co.textContent, boxes: [box(rp), box(co)], fits: [rp, co].every(e => e.scrollWidth <= e.clientWidth + 1 && e.clientWidth > 20), big };
  m.close(true); return out;
});
check('the results\' stage keeps its transform through the knocks', r.seen > 0 && !r.bare, [r.seen, r.bare]);
check('...the rewards count up in the text they have, in boxes their last value fits', r.same && r.rp === '+30' && r.co === '60' && r.fits, r);
check('...VICTORY and DEFEAT are shapes, never text to paint again, and still say what they are', r.big.map(q => q.text).sort().join() === 'DEFEAT,VICTORY' && r.big.every(q => q.pic && q.w > 80), r.big);
// ---------- 7. the Lab kept ready ----------
const p2 = await context.newPage(); p2.on('pageerror', e => errors.push(e.message));
await p2.goto(URL_ + '?boot');
await p2.waitForFunction(() => window.LF && LF.scr === 'home' && document.querySelector('#pgLab').classList.contains('warm'), null, { timeout: 60000 }).catch(() => {});
const k7 = await p2.evaluate(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), until = async f => { for (let i = 0; i < 200 && !f(); i++) await wait(50); return !!f(); };
  const lab = document.getElementById('pgLab'), still = () => until(() => !document.querySelector('#pages .pg.peek')), go = async n => { LF.showScr(n); await wait(100); await still(); await wait(100); };
  const st = () => ({ warm: lab.classList.contains('warm'), inert: lab.inert, on: lab.classList.contains('on') }), out = { home: st() }, cs = getComputedStyle(lab), b = lab.getBoundingClientRect();
  out.hid = { aria: lab.getAttribute('aria-hidden'), touch: cs.pointerEvents, w: b.width, low: b.top > innerHeight * 0.9 };
  await go('build'); out.open = st(); const cells = () => [...document.querySelectorAll('#cardsL > .hcell')], A = cells(); out.n = A.length; out.full = Math.round(lab.getBoundingClientRect().width) === document.getElementById('pages').clientWidth;
  await go('shop'); out.shop = st();
  await go('build'); const B = cells(); out.kept = A.length === B.length && A.every((e, i) => e === B[i]);
  LF.ob.lvl.wall++; await go('home'); await go('build'); const C = cells(), k = C.findIndex(e => e.dataset.k === 'wall'); out.changed = C.filter((e, i) => e !== B[i]).length; out.lv = C[k] !== B[k] && /Lv 2/.test(C[k].textContent); LF.ob.lvl.wall--;
  await go('sandbox'); await wait(900); out.sandbox = st();
  await go('home'); out.back = await until(() => lab.classList.contains('warm'));
  document.getElementById('shell').hidden = true; out.match = await until(() => !lab.classList.contains('warm') && lab.inert); document.getElementById('shell').hidden = false;
  LF.showScr('shop'); await wait(200); await still(); const z = q => +getComputedStyle(document.querySelector('#pgShop ' + q)).zIndex, rest = [...document.querySelectorAll('#pgShop section:not(.s-pass):not(.s-packs):not(.s-deals)')].map(e => +getComputedStyle(e).zIndex);
  out.shelves = { n: rest.length, last: Math.min(z('.s-pass'), z('.s-packs'), z('.s-deals')) > Math.max(...rest) };
  return out;
});
check('the Lab waits painted behind the other menus, out of sight and out of reach', k7.home.warm && !k7.home.on && k7.shop.warm && k7.hid.aria === 'true' && k7.hid.touch === 'none' && k7.hid.w < 4 && k7.hid.low, [k7.home, k7.shop, k7.hid]);
check('...opens whole and in reach', k7.open.on && !k7.open.warm && !k7.open.inert && k7.full, [k7.open, k7.full]);
check('...not beside the Sandbox or a match (memory), and is ready again after them', !k7.sandbox.warm && k7.sandbox.inert && k7.back && k7.match, [k7.sandbox, k7.back, k7.match]);
check('opening the Lab keeps every card that is as it was, and makes again only the one that changed', k7.n > 8 && k7.kept && k7.changed === 1 && k7.lv, [k7.n, k7.kept, k7.changed, k7.lv]);
check('the Shop\'s shelves with something moving on them are painted after all the others', k7.shelves.n >= 5 && k7.shelves.last, k7.shelves);
await p2.close();
check('no errors', errors.length === 0, errors);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
