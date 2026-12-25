// Headless checks that the game makes the construct you meant, however badly you draw it (js/core/strokes.js). The owner, 2026-12-20: "the Flaming Hot Cheeto... it keeps
// trying to draw the bomb, and it took like 6 tries"; people's drawings are "usually not perfect at all, they're just scribbles".
//   1. a crowd of 300 people who were never drawn for its training (tests/scribbles.mjs), each scribbling every construct, from tidy to hardly looking: read as what they
//      meant, almost never as another construct; a P never a bomb; nothing drawn makes nothing  2. which constructs you have, and which are cooling, settle only what is in doubt
//   3. in the game: a real finger draws a P slowly, stem, a pause, then a closed ring, and gets the puffs; an X with a pause; an O is still a bomb; and each goes where it was drawn
// Usage: node tests/read-strokes.test.mjs [path/to/index.html]   (ONLY=1,2,3 runs just those; TABLE=1 prints what everything was read as)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
import { crowd, draw, CARDS, JUNK } from './scribbles.mjs';
import { levelOne } from './level-one.mjs';
const ROOT = new URL('..', import.meta.url).pathname, FILE = path.resolve(process.argv[2] || path.join(ROOT, 'index.html'));
for (const f of ['strokes-net', 'strokes']) vm.runInThisContext(fs.readFileSync(path.join(path.dirname(FILE), 'js/core', f + '.js'), 'utf8'));
const R = globalThis.LFStrokes, ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
let pass = 0, fail = 0; const check = (name, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${d !== '' ? '  — ' + (typeof d === 'string' ? d : JSON.stringify(d)) : ''}`); };
const WAIT = +/xWait: ([\d.]+)/.exec(fs.readFileSync(FILE, 'utf8'))[1], pc = v => +(100 * v).toFixed(1);
// as the game does it (readMark): a first stroke that is half of something waits for the second
const read = d => { const [a, b] = d.strokes, g = R.read([a]); if (g.card || !b) return g.card || (g.as === 'line' ? 'half' : 'nothing'); const j = g.as === 'line' && d.gap <= WAIT && R.two(a, b); return j ? j.card : R.read([b]).card || 'nothing'; };

// ---------- 1. the crowd ----------
if (want(1)) {
  const tidy = { 0.5: 'tidy', 1: 'in a hurry', 1.5: 'a scrawl', 2: 'hardly looking' }, need = { 0.5: [0.985, 0.95, 0.006], 1: [0.98, 0.93, 0.01], 1.5: [0.955, 0.88, 0.025], 2: [0.89, 0.7, 0.06] };   // all of them; the hardest construct; made another construct
  for (const mess of [0.5, 1, 1.5, 2]) {
    const P = crowd(300, 100 + mess * 10, mess), got = {}; for (const k of [...CARDS, ...JUNK]) { got[k] = {}; for (const p of P) for (let i = 0; i < 3; i++) { const d = draw(p, k); if (d.gap > WAIT) continue; const g = read(d); got[k][g] = (got[k][g] || 0) + 1; } }
    const n = k => Object.values(got[k]).reduce((a, b) => a + b, 0), right = k => (got[k][k] || 0) / n(k), wrong = k => Object.entries(got[k]).reduce((t, [c, v]) => t + (c !== k && CARDS.includes(c) ? v : 0), 0) / n(k), avg = f => CARDS.reduce((t, k) => t + f(k), 0) / CARDS.length;
    if (process.env.TABLE) for (const k of [...CARDS, ...JUNK]) console.log('   ', k.padEnd(9), Object.entries(got[k]).sort((a, b) => b[1] - a[1]).map(([c, v]) => `${c} ${pc(v / n(k))}`).join('  '));
    const low = CARDS.reduce((m, k) => right(k) < right(m) ? k : m), [A, B, W] = need[mess];
    check(`${tidy[mess]}: every construct read as what was meant`, avg(right) >= A && right(low) >= B, { right: pc(avg(right)), hardest: low + ' ' + pc(right(low)) });
    check(`${tidy[mess]}: hardly ever made another construct`, avg(wrong) <= W, pc(avg(wrong)) + ' in 100');
    check(`${tidy[mess]}: a P is the puffs, and not a bomb`, right('puffs') >= [0.98, 0.98, 0.96, 0.92][[0.5, 1, 1.5, 2].indexOf(mess)] && (got.puffs.ball || 0) / n('puffs') <= 0.01, got.puffs);
    check(`${tidy[mess]}: a lone upright line makes nothing`, ['tail'].every(k => CARDS.reduce((t, c) => t + (got[k][c] || 0), 0) / n(k) <= (mess < 2 ? 0.02 : 0.06)), { tail: got.tail });
    if (mess <= 1) check(`${tidy[mess]}: most aimless squiggles make nothing`, ((got.squiggle.nothing || 0) + (got.squiggle.half || 0)) / n('squiggle') >= 0.8, got.squiggle);
  }
  // the owner's: a P in two strokes by someone taking their time over it. (Until 2026-12-20 a second stroke more than 0.8 s after the first was read on its own: a ring was a bomb, a bowl a Croaker)
  const slow = []; for (const p of crowd(400, 77)) if (p.pee === 'two') for (let i = 0; i < 4; i++) { const d = draw(p, 'puffs'); d.gap = 0.8 + 1.1 * p.r(); slow.push(read(d)); }
  check('a P drawn as a stem, a pause of 0.8 to 1.9 s, then its bowl or ring: the puffs', slow.filter(c => c === 'puffs').length / slow.length >= 0.97 && slow.filter(c => c === 'ball').length / slow.length <= 0.01, { n: slow.length, puffs: pc(slow.filter(c => c === 'puffs').length / slow.length), bomb: slow.filter(c => c === 'ball').length });
  // a stray line and then something else close by: the something else, not a mixture of the two
  const stray = {}, one = crowd(60, 5); let n = 0, ok = 0; for (const p of one) for (const k of ['ball', 'wall', 'frog', 'hand', 'spear', 'bear']) { const a = draw(p, 'tail').strokes[0], b = draw(p, k).strokes[0], x = p.r() < 0.5 ? -110 : 110, j = R.two(a, b.map(q => ({ x: q.x + x, y: q.y + 90 * (p.r() < 2 ? 1 : 0) }))); n++; if (!j) ok++; else stray[k + '>' + j.card] = (stray[k + '>' + j.card] || 0) + 1; }
  check('a stray upright line, then something else beside and below it: they are not mixed into one', ok / n >= 0.95, { apart: pc(ok / n), mixed: stray });
}

// ---------- 2. what you have, and what is cooling ----------
if (want(2)) {
  const P = crowd(300, 31, 2), all = []; for (const p of P) for (const k of CARDS) { const d = draw(p, k); if (d.strokes.length === 1) all.push([k, d.strokes]); }
  const few = new Set(['spear', 'wall', 'ball', 'bear', 'mirror']), mine = all.filter(([k]) => few.has(k)), right = (L, how) => L.filter(([k, s]) => R.read(s, how).card === k).length / L.length, can = k => few.has(k);
  check('someone with five constructs, hardly looking: read better for knowing which five', right(mine, { can }) > right(mine), [pc(right(mine)), pc(right(mine, { can }))]);
  const plain = []; for (const p of crowd(200, 8, 0.6)) { const d = draw(p, 'well'); plain.push(R.read(d.strokes, { can }).card); }
  check('...and a plain 8 from someone without the 8 Ball is still an 8 (the game says they don\'t have it), not a bomb', plain.filter(c => c === 'well').length >= 190 && !plain.includes('ball'), plain.reduce((o, c) => (o[c] = (o[c] || 0) + 1, o), {}));
  const os_ = []; for (const p of crowd(200, 9, 0.6)) os_.push(R.read(draw(p, 'ball').strokes, { soon: k => k === 'ball' }).card);
  check('a plain O while the bomb is cooling is still an O ("Bomb ready in 3 s"), never something else instead', os_.filter(c => c === 'ball').length >= 180, os_.reduce((o, c) => (o[c] = (o[c] || 0) + 1, o), {}));
  const many = [...all]; for (const seed of [32, 33, 34]) for (const p of crowd(300, seed, 2)) for (const k of CARDS) { const d = draw(p, k); if (d.strokes.length === 1) many.push([k, d.strokes]); }   // (a bigger crowd: few drawings are in doubt, and a share of 90 swings by five in a hundred)
  const unsure = many.filter(([k, s]) => { const g = R.read(s); return g.card && g.card !== k && g.p < 0.75; })   // (read wrong, and only just)
   .map(([k, s]) => [k, s, R.read(s).card]);
  const won = unsure.filter(([k, s, c]) => R.read(s, { soon: q => q === c }).card === k).length;
  check('one that could be either goes to the one that is ready', won / unsure.length >= 0.25, { inDoubt: unsure.length, settled: won });
}

// ---------- 3. in the game, with a finger ----------
if (want(3)) {
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
  const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
  const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] }), sleep = ms => new Promise(r => setTimeout(r, ms));
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await ctx.addInitScript(levelOne); await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(90000); page.on('pageerror', e => errors.push(e.message));
  const all = v => Object.fromEntries(CARDS.map(k => [k, v]));
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
  await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(500); await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(600);
  const cdp = await ctx.newCDPSession(page), fresh = () => page.evaluate(() => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
  const send = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p.x, y: p.y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] : [] });
  const finger = async (strokes, gap) => { const S = await page.evaluate(S => S.map(s => s.map(q => LF.toScreen(q.x, q.y - 600 + LF.H * 0.74))), strokes); for (const [i, s] of S.entries()) { if (i) await page.evaluate(g => LF.step(g), gap); await send('touchStart', s[0]); for (const q of s.slice(1)) { await sleep(8); await send('touchMove', q); } await send('touchEnd'); await sleep(40); } };
  // strokes given to the game as it is given them when a finger lifts, its clock moved on between two
  const put = (strokes, gap, dx, dy) => page.evaluate(([S, gap, dx, dy]) => {
    LF.CARDS.springtail.myc = false; const H = LF.H, n = { ball: () => LF.G.shots.filter(d => d.el === 'ball'), puffs: () => LF.G.bags, crawler: () => LF.G.crawlers, frog: () => LF.G.frogs, well: () => LF.G.wells, hand: () => LF.G.hands, bear: () => LF.G.bears, mirror: () => LF.G.mirrors, laser: () => LF.G.lasers, battery: () => LF.G.cells, fungus: () => LF.G.fungi, slime: () => LF.G.shots.filter(d => d.el === 'slime'), crayon: () => LF.G.shots.filter(d => d.el === 'crayon'), springtail: () => LF.G.shots.filter(d => d.el === 'springtail'), bunny: () => LF.G.shots.filter(d => d.el === 'bunny'), duplicator: () => LF.G.dups, elytra: () => LF.G.elys, octo: () => LF.G.octos, rift: () => LF.G.rifts, disco: () => LF.G.discos, spear: () => LF.G.shots.filter(d => d.el === 'spear'), wall: () => LF.G.p.walls.filter(w => w.el === 'wall'), tree: () => LF.G.p.walls.filter(w => w.el === 'tree') };
    const at = S.map(s => s.map(q => ({ x: q.x + dx, y: q.y - 600 + H * 0.74 + dy }))); LF.release(at[0]); if (at[1]) { LF.step(gap); LF.release(at[1]); }
    const a = at.flat(), bb = { x0: Math.min(...a.map(q => q.x)), x1: Math.max(...a.map(q => q.x)), y0: Math.min(...a.map(q => q.y)), y1: Math.max(...a.map(q => q.y)) };
    for (const [k, f] of Object.entries(n)) { const o = f()[0]; if (o) { const x = o.x ?? (o.x1 + o.x2) / 2; return { made: k, on: x > bb.x0 - 12 && x < bb.x1 + 12 && o.y > bb.y0 - 16 && o.y < bb.y1 + 16, slots: LF.G.p.slots.filter(Boolean).length }; } } return { made: null, slots: LF.G.p.slots.filter(Boolean).length };
  }, [strokes, gap, dx, dy]);
  const ring = (cx, cy, r, a0 = -170, turn = 350) => Array.from({ length: 26 }, (_, i) => { const a = (a0 + turn * i / 25) * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; }), seg = (a, b) => Array.from({ length: 12 }, (_, i) => ({ x: a[0] + (b[0] - a[0]) * i / 11, y: a[1] + (b[1] - a[1]) * i / 11 }));
  await fresh(); const p = await put([seg([180, 540], [183, 650]), ring(212, 572, 31)], 1.5, 0, 0);
  check('a stem, a pause of 1.5 s, then a closed ring hung on it: Hazard Puffs, where it was drawn', p.made === 'puffs' && p.on && p.slots === 1, p);
  await fresh(); await finger([seg([180, 540], [183, 650]), ring(212, 572, 31)], 1.5);
  const f = await page.evaluate(() => ({ bags: LF.G.bags.length, bombs: LF.G.shots.length, slots: LF.G.p.slots.filter(Boolean).map(q => q.card) })); check('...and the same with a real finger on the glass', f.bags === 1 && !f.bombs && f.slots.join() === 'puffs', f);
  await fresh(); const x = await put([seg([160, 560], [235, 640]), seg([238, 556], [158, 644])], 1.5, 0, 0);
  check('an X with the same pause: an Acid Crawler', x.made === 'crawler' && x.on && x.slots === 1, x);
  await fresh(); const o = await put([ring(212, 572, 31)], 0, 0, 0); check('that ring on its own is still a bomb', o.made === 'ball' && o.on, o);
  await fresh(); const late = await put([seg([180, 540], [183, 650]), ring(212, 572, 31)], 2.6, 0, 0); check('...and so it is long after the line before it', late.made === 'ball', late);
  await fresh(); const z = await put([seg([160, 560], [235, 560]).concat(seg([235, 560], [165, 640]), seg([165, 640], [240, 640]))], 0, 0, 0); check('a Z is a 2 in a hurry: a Duplicator', z.made === 'duplicator' && z.on && z.slots === 1, z);
  const off = [], bad = []; let n = 0; for (const q of crowd(8, 12)) for (const k of CARDS) { const d = draw(q, k), r = (await fresh(), await put(d.strokes, Math.min(1.5, d.gap), 0, 0)); n++; if (r.made !== k) bad.push(k + '>' + r.made); else if (!r.on) off.push(k); }
  check('8 people draw every one in a match: each comes up, where it was drawn', bad.length <= 3 && off.length === 0, { drawn: n, bad, off });
  check('no page errors', errors.length === 0, errors.join(' | ')); await browser.close();
}
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
