// Alpha 2.0: the eight slots' shapes (line across, tick, L, U, 2, H, X, lightning bolt), however badly they are drawn, and the card in a shape's slot made from each. Headless.
//   1. a crowd never drawn for the reader's training (tests/scribbles.mjs), from tidy to a scrawl: read as what they meant, hardly ever as another; what is no shape makes nothing
//   2. in a fight: each shape makes whatever card its slot holds, and another once the cards have been swapped; an empty slot makes nothing
// Usage: node tests/eight-shapes.test.mjs   (TABLE=1 prints what everything was read as)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
import { crowd, draw, EIGHT } from './scribbles.mjs';
const ROOT = new URL('..', import.meta.url).pathname; for (const f of ['strokes-net', 'strokes']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core', f + '.js'), 'utf8'));
const R = globalThis.LFStrokes, SHAPES = Object.keys(EIGHT); let fail = 0; const check = (n, ok, d) => { if (!ok) fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + JSON.stringify(d) : ''}`); };
// as the game does it (readMark): a first stroke that is half of something waits for the next
const read = L => { const g = R.read([L[0]]); if (L.length === 1 || g.card) return g.card || 'nothing'; if (R.aitch(L) === 'done') return 'aitch'; const t = L.length === 2 && R.two(L[0], L[1]); return t ? t.card : 'nothing'; };
for (const [mess, name, avg, low, wrong] of [[0.5, 'tidy', 0.96, 0.9, 0.02], [1, 'in a hurry', 0.94, 0.86, 0.03], [1.5, 'a scrawl', 0.88, 0.72, 0.06]]) {
  const got = {}, P = crowd(200, 500 + mess * 10, mess); for (const s of SHAPES) { got[s] = {}; for (const p of P) for (let i = 0; i < 2; i++) { const c = read(draw(p, EIGHT[s]).strokes); got[s][c] = (got[s][c] || 0) + 1; } }
  if (process.env.TABLE) console.log(got);
  const ok = s => (got[s][s] || 0) / 400, bad = SHAPES.reduce((t, s) => t + (400 - (got[s][s] || 0) - (got[s].nothing || 0)) / 400, 0) / 8, least = SHAPES.reduce((a, b) => ok(b) < ok(a) ? b : a);
  check(`${name}: read as what was meant`, SHAPES.reduce((t, s) => t + ok(s), 0) / 8 >= avg && ok(least) >= low, { all: +(SHAPES.reduce((t, s) => t + ok(s), 0) / 8).toFixed(3), hardest: least, read: +ok(least).toFixed(3), as: got[least] });
  check(`${name}: hardly ever another shape`, bad <= wrong, +bad.toFixed(3));
}
{ let n = 0; const P = crowd(200, 9); for (const p of P) if (read(draw(p, 'tail').strokes) !== 'nothing') n++; check('a lone upright line makes nothing', n <= 8, n); }

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await ctx.addInitScript(() => localStorage.setItem('badchem-alpha2', JSON.stringify({ sv: 2, rec: { w: 1, l: 0 }, muted: true, name: 'T', pro: { tutorial: true, tutorialPaid: true } })));
const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?eight'); await page.waitForFunction(() => window.LF && LF.G && LF.ob);
const P = crowd(8, 3, 0.4), drawn = Object.fromEntries(SHAPES.map(s => [s, P.map(p => draw(p, EIGHT[s]).strokes)]));
const play = deck => page.evaluate(([drawn, deck, SHAPES]) => {
  LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; if (deck) LF.G.p.deck = deck; const out = {};
  for (const [i, s] of SHAPES.entries()) { const want = LF.G.p.deck[i]; let n = 0; for (const strokes of drawn[s]) { LF.reset(3); LF.G.wait = 0; LF.G.phase = 'play'; if (deck) LF.G.p.deck = deck; for (const q of strokes) { LF.release(q.map(o => ({ x: o.x, y: o.y - 600 + LF.H * 0.74 }))); LF.step(0.2); } if (((LF.G.p.slots.find(Boolean) || {}).card || null) === want) n++; } out[s] = [want, n]; }
  return out;
}, [drawn, deck, SHAPES]);
const all = r => Object.values(r).every(([, n]) => n >= 7);
{ const a = await play(null); check('in a fight, each shape makes the card in its slot', all(a) && new Set(Object.values(a).map(x => x[0])).size === 8, a); }
{ const a = await play(['crawler', 'cryogenic_shot', 'laser', 'biotic_wall', 'fluid_mirror', 'hand', 'thermal_beast', 'bear']); check('...and whatever other card is put there', all(a), a); }
{ const a = await play([null, 'cryogenic_shot', 'laser', 'biotic_wall', 'fluid_mirror', 'hand', 'thermal_beast', 'bear']); check('an empty slot makes nothing', a.dash[0] === null && a.dash[1] === 8, a.dash); }
check('no page errors', !errors.length, errors.slice(0, 3)); await browser.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
