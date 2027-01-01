// The six slots' shapes (a line, an arrowhead, an X, an L, a 2, a lightning bolt: js/core/slots.js), however badly they are drawn, and the construct in a shape's slot made from each. Headless.
//   1. a crowd never drawn for the reader's training (tests/scribbles.mjs), from tidy to a scrawl: read as what they meant, hardly ever as another; what is no shape makes nothing, nor do an h and a U, which had slots until 2027-01-01
//      (and it is read knowing which slots are filled, and which are cooling)
//   2. in a fight: each shape makes whatever construct its slot holds, where it was drawn, and another once they have been swapped; an empty slot makes nothing; pauses between two strokes
// Usage: node tests/shapes.test.mjs   (TABLE=1 prints what everything was read as)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
import { crowd, draw, EIGHT as MEANT } from './scribbles.mjs';
const ROOT = new URL('..', import.meta.url).pathname; for (const f of ['strokes-net', 'strokes']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core', f + '.js'), 'utf8'));
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core/slots.js'), 'utf8'));
const R = globalThis.LFStrokes, SHAPES = LFSlots.SHAPES; let fail = 0; const check = (n, ok, d) => { if (!ok) fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + JSON.stringify(d) : ''}`); };
// as the game does it (readMark): a first stroke that is half of something waits for the next
const read = L => { const g = R.read([L[0]]); if (L.length === 1 || g.card) return g.card || 'nothing'; const t = L.length === 2 && R.two(L[0], L[1]); return t ? t.card : 'nothing'; };
for (const [mess, name, avg, low, wrong] of [[0.5, 'tidy', 0.96, 0.9, 0.02], [1, 'in a hurry', 0.94, 0.86, 0.03], [1.5, 'a scrawl', 0.88, 0.72, 0.06]]) {
  const got = {}, P = crowd(200, 500 + mess * 10, mess); for (const s of SHAPES) { got[s] = {}; for (const p of P) for (let i = 0; i < 2; i++) { const c = read(draw(p, MEANT[s]).strokes); got[s][c] = (got[s][c] || 0) + 1; } }
  if (process.env.TABLE) console.log(got);
  const ok = s => (got[s][s] || 0) / 400, bad = SHAPES.reduce((t, s) => t + (400 - (got[s][s] || 0) - (got[s].nothing || 0)) / 400, 0) / SHAPES.length, least = SHAPES.reduce((a, b) => ok(b) < ok(a) ? b : a);
  check(`${name}: read as what was meant`, SHAPES.reduce((t, s) => t + ok(s), 0) / SHAPES.length >= avg && ok(least) >= low, { all: +(SHAPES.reduce((t, s) => t + ok(s), 0) / SHAPES.length).toFixed(3), hardest: least, read: +ok(least).toFixed(3), as: got[least] });
  check(`${name}: hardly ever another shape`, bad <= wrong, +bad.toFixed(3));
}
{ const P = crowd(200, 77, 0.5), n = P.filter(p => read(draw(p, 'tick').strokes) === 'tick').length; check('a check mark, the projectiles\' shape until 2026-12-30, still makes one', n >= 180, n); }
{ const P = crowd(200, 78, 0.5), made = k => P.map(p => read(draw(p, k).strokes)).filter(c => c !== 'nothing'), h = made('small'), u = made('hand'); check('an h and a U, whose slots went on 2027-01-01, make nothing', h.length <= 6 && u.length <= 20, { h, u }); }
{ let n = 0; const P = crowd(200, 9); for (const p of P) if (read(draw(p, 'tail').strokes) !== 'nothing') n++; check('a lone upright line makes nothing', n <= 8, n); }
{ // what you have, and what is cooling: with some slots empty a drawing is read better for knowing which, and one that could be either goes to the one that is ready
  const few = new Set(['dash', 'tick', 'cross', 'ell']), all = []; for (const p of crowd(300, 31, 2)) for (const s of SHAPES) { const d = draw(p, MEANT[s]); if (d.strokes.length === 1) all.push([s, d.strokes]); }
  const right = (L, how) => L.filter(([s, q]) => R.read(q, how).card === s).length / L.length, mine = all.filter(([s]) => few.has(s)), a = right(mine), b = right(mine, { can: s => few.has(s) }); check('someone with four slots filled, hardly looking: read no worse for knowing which', b >= a, [+a.toFixed(3), +b.toFixed(3)]);
  const unsure = all.map(([s, q]) => [s, q, R.read(q)]).filter(([s, q, g]) => g.card && g.card !== s && g.p < 0.75), won = unsure.filter(([s, q, g]) => R.read(q, { soon: k => k === g.card }).card === s).length; check('one that could be either goes to the one that is ready', !unsure.length || won / unsure.length >= 0.2, { inDoubt: unsure.length, settled: won });
}

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const KS = LFSlots.CORE.flatMap(c => c.cards).concat('hand', 'rift', 'well', 'fungus', 'laser', 'mirror', 'battery', 'puffs', 'duplicator', 'elytra', 'disco', 'springtail'), all1 = Object.fromEntries(KS.map(k => [k, 1]));
await ctx.addInitScript(own => localStorage.setItem('labfighters', JSON.stringify({ sv: 4, rec: { w: 1, l: 0 }, muted: true, name: 'T', ob: { v: 9, step: 'done', got: true, won: 3, opened: 3, chest: 0, clr: 1, mats: {}, lvl: own, own, bp: own }, pro: { tutorial: true, tutorialPaid: true } })), all1);
const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && LF.G && LF.ob);
const P = crowd(30, 3, 0.4), drawn = Object.fromEntries(SHAPES.map(s => [s, P.map(p => draw(p, MEANT[s]).strokes)]));
await page.evaluate(() => { window.put = (strokes, deck, gap = 0.2) => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.CARDS.springtail.myc = false; if (deck) LF.G.p.deck = deck; for (const [i, q] of strokes.entries()) { if (i) LF.step(gap); LF.release(q.map(o => ({ x: o.x, y: o.y - 600 + LF.H * 0.74 }))); } LF.step(0.1); return (LF.G.p.slots.find(Boolean) || {}).card || null; }; });
const play = deck => page.evaluate(([drawn, deck, SHAPES]) => {
  put([], deck); const out = {}, D = LF.G.p.deck; for (const [i, s] of SHAPES.entries()) out[s] = [D[i], drawn[s].filter(S => put(S, deck) === D[i]).length];
  return out;
}, [drawn, deck, SHAPES]);
const all = r => Object.values(r).every(([, n]) => n >= 26);
{ const a = await play(null); check('in a fight, each shape makes the construct in its slot', all(a) && new Set(Object.values(a).map(x => x[0])).size === 6, a); }
for (const D of [['tree', 'ball', 'bear', 'well', 'spear', 'crawler'], ['wall', 'slime', 'bunny', 'duplicator', 'puffs', 'rift'], ['brick', 'bulb', 'frog', 'disco', 'elytra', 'tree'], ['tree', 'crayon', 'octo', 'hand', 'fungus', 'springtail']]) { const a = await play(D); check('...and whatever else stands there: ' + D.join(', '), all(a) && Object.values(a).map(x => x[0]).join() === D.join(), a); }
{ const a = await play(['wall', 'spear', 'crawler', null, 'ball', null]); check('an empty slot makes nothing', ['ell', 'bolt'].every(s => a[s][0] === null && a[s][1] === 30), a); }
const seg = (a, b) => Array.from({ length: 12 }, (_, i) => ({ x: a[0] + (b[0] - a[0]) * i / 11, y: a[1] + (b[1] - a[1]) * i / 11 })), ring = Array.from({ length: 26 }, (_, i) => { const a = (-170 + 350 * i / 25) * Math.PI / 180; return { x: 212 + 31 * Math.cos(a), y: 572 + 31 * Math.sin(a) }; });
const one = (S, gap) => page.evaluate(([S, gap]) => put(S, null, gap), [S, gap]), X = [seg([160, 560], [235, 640]), seg([238, 556], [158, 644])], H = [seg([165, 550], [165, 645]), seg([165, 598], [232, 598]), seg([232, 550], [232, 645])], hump = Array.from({ length: 20 }, (_, i) => { const a = Math.PI * (1 + i / 19); return { x: 195 + 30 * Math.cos(a), y: 612 + 24 * Math.sin(a) }; }).concat(seg([225, 612], [225, 645])), h2 = [seg([165, 550], [165, 645]), hump], h1 = [h2[0].concat(seg([165, 645], [165, 612]), hump)], U = [Array.from({ length: 30 }, (_, i) => { const a = Math.PI * (1 - i / 29); return { x: 200 + 32 * Math.cos(a), y: 600 + 32 * Math.sin(a) }; })]; U[0] = seg([168, 545], [168, 600]).concat(U[0], seg([232, 600], [232, 545]));
{ const a = [await one(X, 0.2), await one(X, 1.5)]; check('an X with a pause of 1.5 s in it: still the crawler', a.join() === 'crawler,crawler', a); }
{ const a = [await one(h1), await one([h2[0]]), await one(U)], b = await one(h2, 0.2); check('an h in one line, its stem alone and a U: nothing (an h\'s hump by itself is an arrowhead drawn round)', a.every(k => k === null) && (b === null || b === 'spear'), [a, b]); }
{ const a = [await one([ring]), await one([X[0]]), await one([H[0]]), await one([X[0], X[1]], 4)]; check('a ring makes nothing, nor does half an X or half an H, nor an X whose second line comes far too late', a.every(k => k === null), a); }
{ const a = [await one([seg([165, 635], [200, 565]).concat(seg([200, 565], [235, 635]))]), await one([seg([165, 605], [185, 635]).concat(seg([185, 635], [235, 565]))])], at = await page.evaluate(S => { put(S, null); const d = LF.G.shots[0]; return d && [Math.round(d.x), Math.round(d.y - LF.H * 0.74 + 600)]; }, [seg([165, 635], [200, 565]).concat(seg([200, 565], [235, 635]))]); check('an arrowhead makes the star, at its point, and so does a check mark', a.join() === 'spear,spear' && at && Math.abs(at[0] - 200) < 8 && Math.abs(at[1] - 565) < 12, [a, at]); }
check('no page errors', !errors.length, errors.slice(0, 3)); await browser.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
