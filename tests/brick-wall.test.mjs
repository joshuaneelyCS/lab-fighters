// Headless checks for the Brick Wall (the owner, 2027-01-01: "replace the water wall with this. And how I want it, instead of the whole wall having a whole HP, let's have each individual brick have a certain amount
// of HP. So each brick has its own HP"): bricks that break one at a time, the gap, what every other construct does to a brick, its settings, whoever had the Tide Wall, a finger, the bot, how it looks, and a live
// duel on two phones, with one of them leaving. Chrome headless shell, no windows.
// Usage: node tests/brick-wall.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections: they don't need each other, so they can run side by side)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'springtail', 'crayon', 'octo', 'duplicator', 'bulb', 'brick', 'piranha', 'plasma'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(5) ? '?a3' : ''));   // (in 3D for how it looks)
await page.waitForFunction(() => window.LF && window.LF.G);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => {
  // the numbers the owner has published (bombs do 25 at level 1, so 33 at level 4), and nothing running out of time
  window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
    for (const [k, v] of Object.entries({ 'ball.dmg': 25, ...more })) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
  use({});
  window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.again = (i = 0) => { LF.reset(3 + i); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(LF.targets().map(q => q.o)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); return LF.targets().map(q => q.o).find(o => !was.has(o) && o.own === s); };
  window.run = (d, G) => { let n = 0; while (G.shots.includes(d) && n++ < 400) LF.step(1 / 60); };
  // a bomb of theirs, of a level, on its last hit, or a star of theirs: straight down onto what stands at x
  window.bomb = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.ball = lv; LF.ball(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; d.bnc = 0; d.hp = d.max * 0.03; free(); run(d, G); return d.dmg; };
  window.star = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.spear = lv; LF.shoot(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; free(); run(d, G); return d.dmg; };
  window.wall = (lv = 1) => { const w = put('p', 'wall', 110, LF.H * 0.7, lv); LF.step(1.2); return w; };
  window.up = w => LF.G[w.own].walls.includes(w);
});

await E(() => {
  // a pack of Cyber Piranhas (or anything else that is thrown) of a side, straight at the other end from x, y (0 to 1 down the board)
  window.toss = (s, x, y, lv = 1, el = 'piranha', ux = 0) => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); LF.launch(s, ux, s === 'p' ? -1 : 1); return d; };
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.stand = (k, x, y, lv = 1, s = 'p') => { free(); LF.G[s].lv[k] = lv; const n = LF.G[s].walls.length; LF.cast(s, k, x, LF.H * y); free(); return LF.G[s].walls.slice(n); };
  window.W = (s = 'p') => LF.G[s].walls.map(w => ({ el: w.el, hp: Math.round(w.hp), max: Math.round(w.max), x: [Math.round(w.x1), Math.round(w.x2)], y: +(w.y / LF.H).toFixed(3), n: w.n || 1 }));
});


await E(() => {
  window.HP = () => LF.G.p.walls.map(w => Math.round(w.hp));
  window.cannon = (x, y) => { LF.battery('b', x + 34, y - 20); free(); LF.step(0.5); LF.laser('b', x, y); };   // a cannon of theirs, and a battery by it
  window.mid = w => (w.x1 + w.x2) / 2;
  window.brick4 = (x = 200, y = 0.7, lv = 1, s = 'p') => { const T = stand('brick', x, y, lv, s); LF.step(1.2); return T; };
});

// ---------- 1. each brick has its own health; the gap ----------
if (want(1)) {
  const r = await E(() => {
    const o = { hp: LF.CARDS.brick.hp[0], dmg: LF.CARDS.spear.dmg }, near = () => Math.round(5000 - LF.G.p.hp);
    { again(); brick4(); o.up = W(); o.count = LF.wallsUp('p'); o.parts = LF.G.p.walls.map(w => w.part).join(); o.grp = new Set(LF.G.p.walls.map(w => w.grp)).size; o.tags = LF.tags().filter(t => t.kind === 'brick' && t.own === 'p').length; }
    { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 120); star(1, mid(T[1])); o.one = HP(); star(1, mid(T[1])); o.two = HP(); star(1, mid(T[2])); o.other = HP(); const n0 = LF.G.log.length; star(1, mid(T[1])); o.broke = [HP(), near()]; LF.step(0.3); star(1, mid(T[1])); LF.step(3); o.gap = [HP(), near()]; o.tagsGap = LF.tags().filter(t => t.kind === 'brick' && t.own === 'p').length; }
    // all four, one after another, the last one too
    { again(); const T = brick4(), seen = []; T.forEach(w => w.hp = 10); for (const i of [2, 0, 3, 1]) { star(1, mid(T[i])); seen.push(LF.G.p.walls.map(w => w.part).join('')); LF.G.shots.length = 0; } o.order = seen; o.left = LF.wallsUp('p'); }
    // on a joint: just one of the two, whichever its middle is in front of; right on it, one of them
    o.joint = [3, -3, 0].map(d => { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 120); star(1, T[2].x1 + d); return HP().map(v => 120 - v); });
    // a star with more health than the brick it breaks flies on through the gap, and hurts neither of the bricks beside it
    { again(); const T = brick4(); T[1].hp = 5; star(1, mid(T[1])); LF.step(3); o.on = [HP(), near()]; }
    { again(); const T = brick4(); T[1].hp = 5; star(1, T[1].x1 + 2); LF.step(3); o.onEdge = [HP(), near()]; }
    { again(); const T = brick4(); star(1, mid(T[1])); LF.step(3); o.spent = [HP(), near()]; }   // (one of its own level: that brick and the star, nothing else)
    { again(); const T = brick4(), says = new Set(), G = LF.G; free(); LF.shoot('b', mid(T[1]), LF.H * 0.45); for (let i = 0; i < 90; i++) { LF.step(1 / 60); G.texts.forEach(t => says.add(t.s)); } o.says = [...says]; }
    return o;
  });
  check('it comes up as one wall of four bricks, each with its own health', r.up.length === 4 && r.up.every(q => q.hp === r.hp && q.x[1] - q.x[0] === 30) && r.count === 1 && r.parts === '0,1,2,3' && r.grp === 1, [r.up, r.count]);
  check('each shows its own bar', r.tags === 4 && r.tagsGap === 3, [r.tags, r.tagsGap]);
  check('a hit hurts only the brick it lands on, and that one stays hurt', r.one.join() === '120,70,120,120' && r.two.join() === '120,20,120,120', [r.one, r.two]);
  check('...another brick loses its own', r.other.join() === '120,20,70,120', r.other);
  check('with no health left it breaks, and the others stand on with what they had', r.broke[0].join() === '120,70,120', r.broke);
  check('...and through the gap the next star gets to the robot, the bricks beside it untouched', r.gap[0].join() === '120,70,120' && r.gap[1] > r.broke[1], [r.broke, r.gap]);
  check('it says which: a brick, not the wall', r.says.includes('Brick broken') && !r.says.includes('Wall broken'), r.says);
  check('they break in any order, one at a time, till none is left', r.order.join() === '013,13,1,' && r.left === 0, r.order);
  check('on a joint it hurts the one its middle is in front of, never both', r.joint[0].join() === '0,0,50,0' && r.joint[1].join() === '0,50,0,0' && r.joint[2].filter(v => v === 50).length === 1 && r.joint[2].filter(v => v === 0).length === 3, r.joint);
  check('a star that has more health than the brick it breaks flies on, and catches on nothing beside the gap', r.on[0].length === 3 && r.on[0].every(v => v === r.hp) && r.on[1] > 0 && r.onEdge[0].length === 3 && r.onEdge[0].every(v => v === r.hp) && r.onEdge[1] > 0, [r.on, r.onEdge]);
  check('one star of its own level is good for one brick, and is spent on it', r.spent[0].length === 3 && r.spent[1] === 0, r.spent);
}

// ---------- 2. what the others do to a brick ----------
if (want(2)) {
  const r = await E(() => {
    const H = LF.H, o = { hp: LF.CARDS.brick.hp[0] }, parts = () => LF.G.p.walls.map(w => w.part).join(''), till = (f, s = 12) => { let n = 0; while (!f() && n++ < s * 60) LF.step(1 / 60); return f(); };
    // a cannon's beam, straight down onto the third brick: that one, for what a beam does to a wall
    { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 2000); free(); cannon(mid(T[2]), H * 0.3); free(); LF.step(1.5); LF.aim('b', 0, 1); till(() => T[2].hp < 2000, 8); LF.step(2); o.beam = HP().map(v => 2000 - v); }
    // and with that one gone, it goes on to the robot
    { again(); const T = brick4(); T[2].hp = 1; free(); cannon(mid(T[2]), H * 0.3); free(); LF.step(1.5); LF.aim('b', 0, 1); LF.step(6); o.beamGap = [parts(), LF.G.p.walls.every(w => w.hp === o.hp), LF.G.p.hp < 5000]; }
    // an Acid Crawler eats the one in its way and goes on through
    { again(); const T = brick4(); free(); LF.crawl('b', mid(T[1]), H * 0.5); free(); const c = LF.G.crawlers[0]; till(() => c.st === 'feed', 10); o.feed = c.st; LF.step(0.3); const L = LF.crawlLook(c); o.onTop = L.z; till(() => LF.G.p.walls.length === 3, 12); o.ate = [parts(), HP()]; till(() => LF.G.p.hp < 5000 || !LF.G.crawlers.includes(c), 14); o.past = 5000 - LF.G.p.hp; }
    // a Spore Strider the same, and its spore in the gap
    { again(); const T = brick4(); free(); LF.strider('b', mid(T[2]), H * 0.5); free(); till(() => LF.G.p.walls.length === 3, 14); LF.step(0.5); o.strider = [parts(), HP()]; }
    // a pool of acid melts the bricks it touches
    { again(); const T = brick4(); const G = LF.G; T.forEach(w => w.hp = w.max = 60); G.acids.push({ id: G.nid++, own: 'b', x: T[0].x1 - 12, y: T[0].y, sx: 0, sy: 0, t: 0, fly: 0, zone: 7, r: 26, landed: true, crawl: true }); LF.step(3); o.acid = [parts(), HP()]; }
    // a Hazard Puff: a blast over more than one brick hurts each that it reaches
    { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 2000); free(); LF.puffs('b', mid(T[0]), H * 0.45); free(); const bag = LF.G.bags[0]; LF.step(4); o.sentPuff = LF.puffAt('b', T[0].x1 - 12, T[0].y, bag); LF.step(5); o.puff = HP().map(v => 2000 - v); }
    // fire on one brick goes out by itself, and the next one never catches it
    { again(); const T = brick4(); LF.ignite(LF.targets().find(x => x.o === T[1]), { id: 900, own: 'b', lv: 1, dps: 1 }); LF.step(0.3); o.lit = T.map(w => !!w.flame); LF.step(8); o.out = T.map(w => !!w.flame); o.after = parts(); }
    // a bomb on its last hit goes off on one
    { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 2000); bomb(1, mid(T[3])); o.bomb = HP().map(v => 2000 - v); }
    // the Lightning Arc jumps from brick to brick, each for less
    { again(); const T = brick4(); T.forEach(w => w.hp = w.max = 2000); toss('b', mid(T[1]), 0.3, 1, 'arc'); LF.step(4); o.arc = HP().map(v => 2000 - v); }
    // a Croaker of theirs springs into it: the brick in front of it
    { again(); const T = brick4(200, 0.62); T.forEach(w => w.hp = w.max = 2000); free(); LF.frog('b', mid(T[1]), H * 0.48); free(); LF.step(1); LF.lick('b', 0, 1); LF.step(3); o.frog = HP().map(v => 2000 - v); }
    return o;
  });
  const only = (a, i) => a[i] > 0 && a.every((v, j) => j === i || v === 0);
  check('a laser beam burns the brick it is on, and no other', only(r.beam, 2), r.beam);
  check('...and through the gap it gets to the robot', r.beamGap[0] === '013' && r.beamGap[1] && r.beamGap[2], r.beamGap);
  check('an Acid Crawler climbs the brick in its way, eats that one and goes on through the gap', r.feed === 'feed' && r.onTop > 5 && r.ate[0] === '023' && r.ate[1].every(v => v === r.hp) && r.past > 0, [r.feed, r.onTop, r.ate, r.past]);
  check('a Spore Strider eats one brick', r.strider[0] === '013' && r.strider[1].every(v => v === r.hp), r.strider);
  check('acid melts the bricks it touches', r.acid[0] === '123' && r.acid[1].every(v => v === 60), r.acid);
  check('a blast hurts every brick it reaches; those further off only feel the fire that jumps along', r.puff[0] > 30 && r.puff[1] > 30 && r.puff[2] < 8 && r.puff[3] < 8, [r.sentPuff, r.puff]);
  check('a fire on a brick stays on that brick and goes out by itself', r.lit.join() === 'false,true,false,false' && r.out.every(v => !v), [r.lit, r.out, r.after]);
  check('a bomb goes off on one', only(r.bomb, 3), r.bomb);
  check('the Lightning Arc jumps from one to the next, for less each time', r.arc[1] > 0 && r.arc.filter(v => v > 0).length >= 2 && r.arc.every((v, i) => i === 1 || v < r.arc[1]), r.arc);
  check('a Croaker springs into the brick in front of it', only(r.frog, 1), r.frog);
  const q = await E(() => {
    const H = LF.H, o = { hp: LF.CARDS.brick.hp[0] }, parts = (s = 'p') => LF.G[s].walls.map(w => w.part).join(''), at = () => LF.G.p.walls.map(w => [w.part, +((w.x1 + w.x2) / 2).toFixed(1), +w.y.toFixed(1)]);
    const pull = cfg => { use(cfg || {}); again(); return brick4(200, 0.66); }, ball8 = (x, y) => { free(); LF.well('b', x, H * 0.42); free(); LF.step(0.8); const w = LF.G.wells[LF.G.wells.length - 1]; LF.roll('b', (x - w.x) || 0, 1, H * y); return w; };
    // an 8 Ball: bricks locked together come as one, still locked; with one gone, two pieces
    { const T = pull(); const a = at(); ball8(200, 0.14); LF.step(5); const b = at(); o.drag = [a, b, LF.brickRuns(LF.G.p.walls).map(R => R.map(w => w.part).join(''))]; }
    { pull(); LF.G.p.walls.splice(1, 1); o.runs = LF.brickRuns(LF.G.p.walls).map(R => R.map(w => w.part).join('')); o.heavy = LF.heavies().filter(e => e.k === 'brick').length; }
    { pull({ 'brick.run': false }); o.each = LF.heavies().filter(e => e.k === 'brick').length; use({}); }
    // a Dimension Rift: only the bricks in its hole go, and they come back as they were
    { use({ 'rift.hold': 3, 'rift.radius': 30 }); again(); const T = brick4(200, 0.6); T[0].hp = 33; free(); LF.rift('b', 200, H * 0.3); free(); LF.step(0.4); LF.riftAt('b', T[0].x1, T[0].y); LF.step(2.4); o.away = [parts(), HP()]; LF.step(8); o.back = [LF.G.p.walls.map(w => [w.part, Math.round(w.hp)]).sort((a, b) => a[0] - b[0]), LF.G.p.walls.map(w => Math.round(w.x1)).sort((a, b) => a - b)]; use({}); }
    // a Mimic Octopus eats one brick, spits it, and its copy is that one brick, in its colour
    { again(); const T = brick4(200, 0.58); free(); LF.octo('b', mid(T[2]), H * 0.44); free(); LF.step(1); const q = LF.G.octos[0]; o.sent = LF.octoAim('b', 0, 1, q); LF.step(6); o.octo = [at().sort((a, b) => a[0] - b[0]), LF.G.p.walls.slice().sort((a, b) => a.part - b.part).map(w => Math.round(w.hp)), LF.G.b.walls.map(w => [w.el, w.part, w.parts, Math.round(w.x2 - w.x1)])]; }
    // an Elytra Shield: a star doesn't touch what is inside it
    { again(); const T = brick4(200, 0.6); free(); LF.ely('p', 200, H * 0.66); free(); LF.step(1); o.ely = LF.G.elys.length; }
    // mycelium of theirs fills up in front of it, gets under none of its bricks, and wears away the ones it reaches
    { again(); const T = brick4(200, 0.56); T.forEach(w => w.hp = w.max = 1000); free(); LF.fungus('b', mid(T[0]), H * 0.46); free(); LF.step(22); const at = (w, dy) => LFMyc.at(LF.myc, mid(w), w.y + dy); o.myc = { under: T.map(w => at(w, 0)).join(), front: at(T[0], -24), lost: T.map(w => Math.round(1000 - w.hp)), up: LF.G.p.walls.length }; }
    // two Brick Walls side by side stay two; a Plasma Wall beside one too
    { again(); brick4(100, 0.7); brick4(230, 0.7); stand('plasma', 330, 0.7); LF.step(2); o.two = [LF.wallsUp('p'), LF.G.p.walls.length, LF.brickRuns(LF.G.p.walls).length]; }
    // it is no water any more: nothing gets wet in it, and a crayon burns past it
    { again(); brick4(); o.wet = LF.wetAt(200, H * 0.7, 4); const G = LF.G; toss('b', 200, 0.3); LF.step(1); o.dry = G.shots.filter(d => d.el === 'piranha').every(d => !d.wet); }
    return o;
  });
  const gapOk = R => R.slice(1).every((v, i) => Math.abs(v[1] - R[i][1] - 30) < 0.2 && Math.abs(v[2] - R[i][2]) < 0.2);
  check('an 8 Ball drags it as one piece, every joint still closed', Math.hypot(q.drag[1][0][1] - q.drag[0][0][1], q.drag[1][0][2] - q.drag[0][0][2]) > 4 && gapOk(q.drag[1]) && q.drag[2].join() === '0123', q.drag);
  check('...with a brick gone it is two pieces; switched off (brick.run), each brick by itself', q.runs.join() === '0,23' && q.heavy === 2 && q.each === 4, [q.runs, q.heavy, q.each]);
  check('a Dimension Rift takes only the bricks in its hole, and puts them back with the health they had', q.away[0].length < 4 && q.away[0].endsWith('3') && q.back[0].length === 4 && q.back[0][0][1] === 33 && q.back[1].every((v, i) => !i || v - q.back[1][i - 1] === 30), [q.away, q.back]);
  check('a Mimic Octopus eats one brick and spits it out at half its health; its copy is that one brick, in its colour', q.sent && q.octo[0].length === 4 && q.octo[1].join() === [q.hp, q.hp, q.hp / 2, q.hp].join() && q.octo[2].length === 1 && q.octo[2][0].join() === 'brick,2,4,30', [q.sent, q.octo]);
  check('mycelium fills up in front of it, gets under none of its bricks, and wears down those it reaches', q.myc.under === '0,0,0,0' && q.myc.front === 2 && q.myc.lost[0] > 0 && q.myc.up === 4, q.myc);
  check('two side by side stay two, and a Plasma Wall joins neither', q.two[0] === 3 && q.two[1] === 9 && q.two[2] === 2, q.two);
  check('it is no water: nothing gets wet in it', !q.wet && q.dry, [q.wet, q.dry]);
}

// ---------- 3. its settings; who had the Tide Wall ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, show = () => [LF.G.p.walls.length, Math.round(Math.max(...LF.G.p.walls.map(w => w.x2)) - Math.min(...LF.G.p.walls.map(w => w.x1)))];
    use({ 'brick.parts': 6, 'brick.w': 0.45 }); again(); brick4(); o.six = show(); use({ 'brick.parts': 1 }); again(); brick4(); o.one = show();
    use({ 'brick.hp': 130 }); again(); brick4(); o.hp = HP();
    use({ 'brick.both': true }); again(); { const T = brick4(); T.forEach(w => w.hp = w.max = 120); star(1, T[2].x1); o.both = HP(); }
    use({ 'brick.lifeOn': true, 'brick.life': 6 }); again(); brick4(); LF.step(3.8); o.before = LF.G.p.walls.length; LF.step(2); o.after = LF.G.p.walls.length;
    use({}); again(); brick4(); LF.step(40); o.stays = LF.G.p.walls.length;
    const beam = k => { use({ 'brick.laserK': k }); again(); const T = brick4(); T.forEach(w => w.hp = w.max = 5000); free(); cannon(mid(T[1]), LF.H * 0.3); free(); LF.step(1.5); LF.aim('b', 0, 1); LF.step(8); return 5000 - T[1].hp; }; o.beam = [beam(0.5), beam(1)]; use({});
    o.name = LF.BAL ? LFBalance.of('brick').name : LFBalance.of('brick').name; o.keys = LFBalance.of('brick').stats.map(s => s.k); return o;
  });
  check('how many bricks, and how wide they are together', r.six.join() === '6,180' && r.one.join() === '1,120', [r.six, r.one]);
  check('how much health each has', r.hp.join() === '130,130,130,130', r.hp);
  check('switched on, a hit on a joint hurts both bricks', r.both.join() === '120,70,70,120', r.both);
  check('with its lifetime on, all of it goes at once; off, it stays', r.before === 4 && r.after === 0 && r.stays === 4, [r.before, r.after, r.stays]);
  check('how much of a laser it takes', r.beam[0] > 0 && Math.abs(r.beam[1] / r.beam[0] - 2) < 0.1, r.beam);
  // a save with the Tide Wall in it: its card, its copies, its level, its place in the deck
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 } }); await c2.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const p2 = await c2.newPage(), err2 = []; p2.on('pageerror', e => err2.push(e.message)); const was = JSON.parse(JSON.stringify(OB)); for (const a of ['copies', 'lvl', 'own', 'bp']) delete was[a].brick; was.cards = { tide: 7 }; was.lvl.tide = 9; was.own.tide = 1; was.bp.tide = 1; was.deck = ['tide', 'spear', 'crawler', 'laser', 'mirror', 'battery'];
  await p2.addInitScript(s => localStorage.setItem('labfighters', JSON.stringify({ muted: true, ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true } })), was); await p2.goto(pathToFileURL(FILE).href); await p2.waitForFunction(() => window.LF && LF.G);
  const s = await p2.evaluate(() => { const o = LF.save(); return { lvl: o.lvl.brick, cards: o.cards.brick, deck: o.deck, own: o.own.brick, left: 'tide' in o.own || 'tide' in o.lvl, }; });
  check('whoever had the Tide Wall has the Brick Wall: its level, its copies, its place in the deck', s.lvl === 9 && s.cards === 7 && s.own === 1 && !s.left && s.deck[0] === 'brick' && !err2.length, [s, err2]); await c2.close();
}

// ---------- 4. drawn with a finger; the bot ----------
if (want(4)) {
  await E(() => { again(); LF.showScr('arena'); LF.manual(false); free(); });
  const at = await E(() => ({ w: innerWidth, H: innerHeight })), cdp = await context.newCDPSession(page);
  const touch = async (pts, ms = 12) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const draw = async (k, x, y, s = 90) => { const P = await E(k => { free(); LF.G.p.deck[LFSlots.home(k)] = k; return LFSlots.SLOTS[LFSlots.home(k)].pts[0]; }, k); await touch(P.flatMap((q, i) => i ? Array.from({ length: 8 }, (_, j) => [0, 1].map(c => P[i - 1][c] + (q[c] - P[i - 1][c]) * (j + 1) / 8)) : [q]).map(q => [at.w * x + (q[0] - 0.5) * s, at.H * y + (q[1] - 0.5) * s])); };
  await draw('brick', 0.5, 0.62); await page.waitForTimeout(600); const t = await E(() => W()); check('a line with a finger: a Brick Wall', t.length === 4 && t.every(q => q.el === 'brick'), t);
  // three taps on any one of its bricks takes all of it away
  const spot = await E(() => { const w = LF.G.p.walls[2], p = LF.toScreen((w.x1 + w.x2) / 2, w.y); return p; }); const xy = Array.isArray(spot) ? spot : [spot.x, spot.y]; for (let i = 0; i < 3; i++) { await touch([xy], 30); await page.waitForTimeout(90); } await page.waitForTimeout(300);
  check('three taps on one of its bricks take the whole wall away', await E(() => LF.G.p.walls.length) === 0, [xy, await E(() => LF.G.p.walls.length)]);
  const o = await E(() => { LF.manual(true); let n = 0; for (let i = 0; i < 4; i++) { again(i); const g = LF.G; LF.bot(true); for (const q in g.bot.deck) g.bot.deck[q] = false; g.bot.deck.brick = true; for (let j = 0; j < 16; j++) { if (j % 2 === 0) { free(); g.p.lv.spear = 1; LF.shoot('p', 200, LF.H * 0.7); g.p.slots = g.p.slots.map(() => null); } LF.step(1.5); } n += g.log.filter(e => e.own === 'b' && e.el === 'brick' && e.type === 'wall').length; } return n; });
  check('a bot that has it puts it up', o >= 4, o);
}

// ---------- 5. how it looks ----------
if (want(5)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('brick') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n), shot = async n => { await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, n + '.png') }); };
  const m = await E(() => { LF.showScr('arena'); again(); LF.step(3); const T = brick4(200, 0.62), q = LF.things3d().filter(t => t.m === 'brick'); T[1].hp *= 0.5; T[2].hp *= 0.1; LF.step(0.05); const h = LF.things3d().filter(t => t.m === 'brick'); return { n: q.length, x: q.map(t => Math.round(t.x)), y: q.map(t => Math.round(t.z)), i: q.map(t => t.pose.i), whole: q.every(t => t.pose.k === 1 && t.pose.n === 4), k: h.map(t => +t.pose.k.toFixed(2)), art: (LF.ART || {}).brick ? LF.ART.brick.length : -1 }; });
  check('four bricks stand in the arena, side by side, each in its own colour', m.n === 4 && m.i.join() === '0,1,2,3' && m.x.every((v, i) => !i || v - m.x[i - 1] === 30) && m.y.every(v => v === 0) && m.whole, m);
  check('...and each shows how much of its own health is left', m.k.join() === '1,0.5,0.1,1', m.k); await shot('brick-hurt');
  const g = await E(() => { const T = LF.G.p.walls; free(); LF.G.b.lv.spear = 1; LF.shoot('b', mid(T[2]), LF.H * 0.45); for (let i = 0; i < 200 && LF.G.p.walls.length === 4; i++) LF.step(1 / 60); LF.step(0.1); const q = LF.things3d().filter(t => t.m === 'brick'); return { n: q.length, gone: q.filter(t => t.pose.gone != null).map(t => t.pose.i), up: LF.G.p.walls.length }; });
  check('a broken one flies to pieces of its own colour where it stood', g.n === 4 && g.gone.join() === '2' && g.up === 3, g); await shot('brick-breaking');
  const l = await E(() => { LF.step(1.4); return LF.things3d().filter(t => t.m === 'brick').length; }); check('...and a moment later there is only the gap', l === 3, l); await shot('brick-gap');
  // a wall of any number of bricks (the Balance Lab's parts, 1 to 8) is joined up from end to end: seen from above, no floor shows through between its first brick and its last, and it is 30 long for each
  const J = await E(() => [1, 2, 3, 4, 5, 8].map(n => {
    const c = LFArena3D.portrait({ m: 'brickwall', pose: { x: 0, y: 0, z: 0, s: 1, pose: { K: Array(n).fill(1), seed: 2 } }, el: 90, az: 0, px: [600, 600], span: 300 }).cv, d = document.createElement('canvas'); d.width = d.height = 600; const g = d.getContext('2d'); g.drawImage(c, 0, 0); const a = g.getImageData(0, 0, 600, 600).data;
    const on = Array.from({ length: 600 }, (_, x) => { let k = 0; for (let y = 0; y < 600; y++) if (a[(y * 600 + x) * 4 + 3] > 200) k++; return k; }), l = on.findIndex(v => v > 8), r = 599 - [...on].reverse().findIndex(v => v > 8), deep = Math.max(...on); return { n, wide: Math.round((r - l + 1) / 2), least: Math.min(...on.slice(l + 4, r - 3)), deep };
  }));
  check('a wall of 1 to 8 bricks is joined up from end to end, 30 long for each', J.every(q => Math.abs(q.wide - 30 * q.n) <= 3 && q.least > q.deep * 0.7), J);
}

// ---------- 6. a live duel on two phones ----------
if (want(6)) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
// a stand-in for PeerJS: two headless phones joined through this script, so an invite-link duel runs for real
const FAKE_PEER = () => {
  const ev = o => { o.h = {}; o.on = (e, f) => { (o.h[e] ||= []).push(f); return o; }; o.emit = (e, ...a) => { for (const f of o.h[e] || []) { try { f(...a); } catch (err) { console.error(String(err && err.stack || err)); } } }; };
  class Conn { constructor(peer) { ev(this); this.peer = peer; this.open = false; } send(d) { window.__bridge('send', JSON.stringify(d)); } close() { if (this.shut) return; this.shut = true; this.emit('close'); } }
  window.Peer = class { constructor(id) { ev(this); this.id = id || 'zz-guest-' + Math.random().toString(36).slice(2, 8); window.__peer = this; window.__bridge('reg', this.id).then(() => this.emit('open', this.id)); }
    connect(to) { const c = new Conn(to); window.__conn = c; window.__bridge('connect', this.id, to); return c; } destroy() {} reconnect() {} };
  window.__in = from => { const c = new Conn(from); window.__conn = c; window.__peer.emit('connection', c); };
  window.__open = () => { const c = window.__conn; c.open = true; c.emit('open'); };
  window.__data = s => { if (window.__conn) window.__conn.emit('data', JSON.parse(s)); };
};
const PEERS = {}, LINKED = new Map();

async function phone(ob, { viewport = { width: 390, height: 844 }, query = '', peer = false, muted = true } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  if (peer) {
    await context.exposeBinding('__bridge', async ({ page }, type, a, b) => {
      if (type === 'reg') { PEERS[a] = page; return; }
      if (type === 'connect') {
        const other = PEERS[b]; if (!other) return;
        LINKED.set(page, other); LINKED.set(other, page);
        await other.evaluate(f => window.__in(f), a);
        await Promise.all([page.evaluate(() => window.__open()), other.evaluate(() => window.__open())]);
        return;
      }
      if (type === 'send') { const other = LINKED.get(page); if (other) other.evaluate(s => window.__data(s), a).catch(() => {}); }
    });
    await context.addInitScript(FAKE_PEER);
  }
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(([s, muted]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, [ob, muted]);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
async function tap(t, sel) {
  const r = await t.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}

  const host = await phone(OB, { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.page.evaluate( () => LF.link.code), guest = await phone(OB, { peer: true, query: '?duel=' + code });
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('two headless phones join a duel', ok);
  if (ok) {
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn, arg) => t.page.waitForFunction(fn, arg, { timeout: 30000, polling: 50 }).then(() => true, () => false);
    const clear = () => at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); }).then(() => at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }));
    // a side's bricks as a phone has them: which, where, how much health, of which wall
    const bricks = (t, s) => at(t, s => LF.G[s].walls.filter(w => w.el === 'brick').sort((a, b) => a.x1 - b.x1).map(w => [w.part, Math.round(w.x1), Math.round(w.x2), Math.ceil(w.hp), w.max, w.parts].join(' ')).join(' | '), s), other = { p: 'b', b: 'p' };
    const same = async (s, n) => { let a, b; for (let i = 0; i < 300; i++) { [a, b] = [await bricks(host, s), await bricks(guest, other[s])]; if (a === b && a.split(' | ').length === n) return [true, a, b]; await sleep(50); } return [false, a, b]; };
    for (const [who, me, him, s] of [['the host\'s', host, guest, 'p'], ['the guest\'s', guest, host, 'b']]) {
      await clear(); await at(me, () => LF.cast('p', 'brick', 200, LF.H * 0.7)); await until(host, s => LF.G[s].walls.length === 4, s); let q = await same(s, 4);
      check(`${who} Brick Wall: the same four bricks on both phones, red on the left`, q[0] && q[1].startsWith('0 '), q);
      await sleep(600); await at(host, s => { LF.G[s].walls.forEach(w => { w.hp = w.max = 130; }); }, s); await clear(); await at(him, () => LF.shoot('p', 215, LF.H * 0.6)); await until(host, s => LF.G[s].walls.some(w => w.hp < 130), s); q = await same(s, 4);
      const hurt = q[1].split(' | ').map(t => +t.split(' ')[3]); check('...a star of the other\'s hurts one of them, by as much on both', q[0] && hurt.filter(v => v < 130).length === 1 && hurt[2] < 130, q);
      await until(host, () => !LF.G.shots.length); await at(host, s => { LF.G[s].walls[2].hp = 5; }, s); await clear(); await at(him, () => LF.shoot('p', 215, LF.H * 0.6)); await until(host, s => LF.G[s].walls.length === 3, s); q = await same(s, 3);
      check('...it breaks on both, and the other three stand with what they had', q[0] && q[1].split(' | ').map(t => t[0]).join('') === '013' && q[1].split(' | ').every(t => +t.split(' ')[3] === 130), q);
      await until(host, () => !LF.G.shots.length); const hp0 = await at(host, s => LF.G[s].hp, s); await clear(); await at(him, () => LF.shoot('p', 215, LF.H * 0.6)); await until(host, ([s, h]) => LF.G[s].hp < h, [s, hp0]); q = await same(s, 3);
      check('...and the next star goes through the gap on both', await at(host, ([s, h]) => LF.G[s].hp < h, [s, hp0]) && q[0], [hp0, await at(host, s => LF.G[s].hp, s), q]);
      await until(host, () => !LF.G.shots.length);
    }
    // the host goes: the guest's phone takes the duel over with the same bricks
    await at(host, () => { LF.G.p.walls[1].hp = 41; LF.G.b.walls[0].hp = 77; }); const a = await same('p', 3), b = await same('b', 3); check('hurt bricks of both sides are the same on both phones', a[0] && b[0] && a[1].includes(' 41 ') && b[1].includes(' 77 '), [a, b]);
    await at(guest, () => LF.duel.promote('test')); const a2 = await bricks(guest, 'b'), b2 = await bricks(guest, 'p'); check('with the host gone the guest\'s phone goes on with the very same bricks', a2 === a[1] && b2 === b[1] && await at(guest, () => LF.net.role) === 'host', [a2, b2]);
    const still = await at(guest, () => { LF.bot(false); LF.G.b.slots = LF.G.b.slots.map(() => null); const w = LF.G.p.walls[0]; w.hp = 5; const n = LF.G.p.walls.length; LF.shoot('b', (w.x1 + w.x2) / 2, LF.H * 0.45); return n; }); check('...and they still break one at a time there', await until(guest, n => LF.G.p.walls.length === n - 1, still) && await at(guest, () => LF.G.p.walls.map(w => w.part).join('')) === '13', await bricks(guest, 'p'));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
