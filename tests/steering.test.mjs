// Headless checks that walking things step round what stands in their way instead of walking through it: a Water Bearer walks
// round batteries and laser cannons as it walks round mirrors, then on its way (a rubber hand catches and throws it); an Acid Crawler walks
// round its own side's cannons and hands (and batteries once it is charged) but still walks into what it eats; and the bot's
// guess at a bear's walk (bearRoute) goes round them the same way.
// Chrome headless shell, no windows. Usage: node tests/steering.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(own => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '',
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own } })), ALL);
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LF && window.LF.G);
await page.waitForTimeout(300);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => {
  LF.showScr('arena'); LF.manual(true); LF.bot(false);
  // set something down, walk a bear or a crawler at it, and follow it: the nearest it came (edge to edge, by the thing's footprint), where it ended up
  window.__walk = (setup, unit) => {
    LF.reset(7); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
    free(); const thing = setup(G, H, free); free();
    const [s, x, y, ux, uy] = unit(H);
    if (s.kind === 'bear') { LF.bear(s.side, x, y); LF.send(s.side, ux, uy); } else LF.crawl(s.side, x, y, [ux, uy]);
    const o = s.kind === 'bear' ? G.bears[G.bears.length - 1] : G.crawlers[G.crawlers.length - 1];
    if (s.volt) o.volt = { r: 60, dmg: 0 };
    const r = s.kind === 'bear' ? LF.CARDS.bear.size * 0.8 : LF.CARDS.crawler.size * 0.8;
    let near = Infinity, path = [], states = new Set();
    const route = s.kind === 'bear' ? LF.bearRoute(o.x, o.y, ux, uy) : null;
    for (let i = 0; i < 60 * 9 && o.st !== 'gone'; i++) {
      LF.step(1 / 60); states.add(o.st);
      if (o.st === 'walk' || o.st === 'crawl') { const g = LF.gapTo(thing, o.x, o.y) - r; near = Math.min(near, g); path.push([o.x, o.y]); }
      if (s.kind === 'crawler' && o.st !== 'crawl') break;
    }
    const last = path[path.length - 1] || [o.x, o.y];
    return { near: +near.toFixed(1), end: last.map(v => Math.round(v)), from: [x, y].map(Math.round), st: [...states], H, routeNear: route ? +Math.min(...route.map(p => LF.gapTo(thing, p.x, p.y) - r)).toFixed(1) : null };
  };
});
const W = (setup, unit) => E(([s, u]) => window.__walk(eval(s), eval(u)), [setup.toString(), unit.toString()]);

// ---------- 1. a Water Bearer walks round batteries and laser cannons, then on its way (a rubber hand catches it) ----------
const bat = await W((G, H) => { LF.battery('p', 200, H * 0.62); return G.cells[0]; }, H => [{ kind: 'bear', side: 'p' }, 200, H * 0.8, 0, -1]);
check('a bear sent straight at a battery walks round it, never into it', bat.near >= -0.5, bat);
check('...and on its way past it, up the board', bat.end[1] < bat.H * 0.5, bat);
const cann = await W((G, H) => { LF.battery('p', 150, H * 0.66); LF.laser('p', 200, H * 0.62); return G.lasers[0]; }, H => [{ kind: 'bear', side: 'p' }, 205, H * 0.8, 0, -1]);
check('a bear walks round a laser cannon (its plinth and barrel)', cann.near >= -0.5 && cann.end[1] < cann.H * 0.5, cann);
const hand = await W((G, H) => { LF.hand('b', 200, H * 0.3); return G.hands[0]; }, H => [{ kind: 'bear', side: 'p' }, 196, H * 0.6, 0, -1]);
check('a bear that walks into the other side\'s rubber hand is caught and thrown back over instead (theirs now, walking back down)', hand.st.includes('held') && hand.st.includes('fly') && hand.end[1] > hand.H * 0.5, hand);
check('the bot\'s guess at a bear\'s walk goes round them the same way', [bat, cann, hand].every(r => r.routeNear >= -1), [bat.routeNear, cann.routeNear, hand.routeNear]);
const side = await W((G, H) => { LF.battery('p', 30, H * 0.62); return G.cells[0]; }, H => [{ kind: 'bear', side: 'p' }, 28, H * 0.8, 0, -1]);
check('against the arena\'s side it goes round the open side instead', side.near >= -0.5 && side.end[1] < side.H * 0.5, side);

// ---------- 2. an Acid Crawler steps round its own side's things, and still walks into what it eats ----------
const ownCan = await W((G, H) => { LF.battery('p', 150, H * 0.66); LF.laser('p', 200, H * 0.62); return G.lasers[0]; }, H => [{ kind: 'crawler', side: 'p' }, 200, H * 0.8, 0, -1]);
check('a crawler walks round its own side\'s laser cannon instead of through it', ownCan.near >= -0.5 && !ownCan.st.includes('gnaw'), ownCan);
const ownHand = await W((G, H) => { LF.hand('p', 200, H * 0.62); return G.hands[0]; }, H => [{ kind: 'crawler', side: 'p' }, 200, H * 0.82, 0, -1]);
check('...and round its own side\'s rubber hand', ownHand.near >= -0.5 && !ownHand.st.includes('chew'), ownHand);
const charged = await W((G, H) => { LF.battery('p', 200, H * 0.62); return G.cells[0]; }, H => [{ kind: 'crawler', side: 'p', volt: true }, 200, H * 0.8, 0, -1]);
check('...and round a battery once it is charged (it eats only one)', charged.near >= -0.5 && !charged.st.includes('cell'), charged);
const food = await W((G, H) => { LF.battery('p', 200, H * 0.62); return G.cells[0]; }, H => [{ kind: 'crawler', side: 'p' }, 200, H * 0.8, 0, -1]);
check('a crawler not yet charged still walks into a battery and eats it', food.st.includes('cell'), food);
const foeCan = await W((G, H) => { LF.battery('b', 250, H * 0.34); LF.laser('b', 200, H * 0.38); return G.lasers[0]; }, H => [{ kind: 'crawler', side: 'p' }, 200, H * 0.6, 0, -1]);
check('...and into the other side\'s laser cannon, to eat it', foeCan.st.includes('gnaw'), foeCan);
check('no page errors', errors.length === 0, errors.join(' | '));

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
