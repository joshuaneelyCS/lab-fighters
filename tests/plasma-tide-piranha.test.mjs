// Headless checks for the Plasma Wall (the owner, 2026-12-30: "A wall that when placed near another wall combines and adds to each other's health... So two walls combine, if they're close enough, then they'll just like
// morph into one wall"), for the Tide Wall, back the same day, and for the Cyber Piranhas, in the Wave's place since 2027-01-01 ("let's replace the wave projectile with something else, maybe like a multi group
// projectile for now"). What each does, their settings, a finger, the bot, how they look, a live duel on two phones. Chrome headless shell, no windows.
// Usage: node tests/plasma-tide-piranha.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections: they don't need each other, so they can run side by side)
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'springtail', 'crayon', 'octo', 'duplicator', 'bulb', 'tide', 'piranha', 'plasma'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(6) ? '?a3' : ''));   // (in 3D for how it looks)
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

// ---------- 1. the Plasma Wall: two close together become one ----------
if (want(1)) {
  const r = await E(() => {
    const o = { K: { near: LF.CARDS.plasma.near, hp: LF.CARDS.plasma.hp[0], w: LF.CARDS.plasma.w * 400 } };
    again(); stand('plasma', 120, 0.7); LF.step(1); o.alone = W(); stand('plasma', 240, 0.7); o.atOnce = W().length; LF.step(1); o.two = W(); o.log = logs('join').length; stand('plasma', 330, 0.7); LF.step(1); o.three = W(); stand('plasma', 60, 0.7); LF.step(1); o.four = W();
    again(); stand('plasma', 80, 0.7); stand('plasma', 340, 0.7); LF.step(2); o.far = W();
    again(); stand('plasma', 150, 0.68); stand('plasma', 230, 0.73); LF.step(1); o.bent = W();
    again(); { const a = stand('plasma', 120, 0.7)[0]; LF.step(1); a.hp = 20; stand('plasma', 240, 0.7); LF.step(1); o.hurt = W(); }
    again(); { stand('plasma', 120, 0.7, 1); stand('plasma', 240, 0.7, 5); LF.step(1); o.lv = [LF.G.p.walls[0].lv, W()[0].hp, LF.CARDS.plasma.hp[0] + LF.CARDS.plasma.hp[4]]; }
    again(); stand('plasma', 120, 0.7); stand('wall', 240, 0.7); stand('tide', 240, 0.8); LF.step(1.5); o.others = W().map(q => q.el).sort().join();
    again(); stand('plasma', 200, 0.56); stand('plasma', 200, 0.44, 1, 'b'); LF.step(1); o.foe = [W().length, W('b').length];
    again(); { stand('plasma', 120, 0.7); LF.step(1); stand('plasma', 240, 0.7); LF.step(1); star(1, 180); const w = W(); o.shot = w; }   // straight at where nothing stood before they joined
    return o;
  });
  const hp = r.K.hp;
  check('one by itself is one wall, with its own health', r.alone.length === 1 && r.alone[0].hp === hp && r.alone[0].x[1] - r.alone[0].x[0] === r.K.w, r.alone);
  check('a second one near it: a moment later the two are one wall, end to end, with the health of both', r.atOnce === 2 && r.two.length === 1 && r.two[0].hp === 2 * hp && r.two[0].max === 2 * hp && r.two[0].x[0] === 80 && r.two[0].x[1] === 280 && r.two[0].n === 2 && r.log === 1, r.two);
  check('a third joins too; a fourth stands by itself', r.three.length === 1 && r.three[0].hp === 3 * hp && r.three[0].n === 3 && r.four.length === 2, [r.three, r.four]);
  check('two far apart stay two', r.far.length === 2 && r.far.every(q => q.hp === hp), r.far);
  check('two that aren\'t in line become one between them', r.bent.length === 1 && r.bent[0].y > 0.68 && r.bent[0].y < 0.73, r.bent);
  check('what one had lost stays lost', r.hurt.length === 1 && r.hurt[0].hp === hp + 20 && r.hurt[0].max === 2 * hp, r.hurt);
  check('of two levels: the health of each, the higher level', r.lv[0] === 5 && Math.abs(r.lv[1] - r.lv[2]) <= 1, r.lv);
  check('only with another Plasma Wall, and never with one of the other side\'s', r.others.split(',').filter(k => k === 'plasma').length === 1 && r.others.split(',').includes('wall') && r.foe.join() === '1,1', [r.others, r.foe]);
  check('what is between them is wall now: a star at the gap stops there', r.shot.length === 1 && r.shot[0].hp < 2 * hp && r.shot[0].hp > 0, r.shot);
}

// ---------- 2. the Tide Wall: sections ----------
if (want(2)) {
  const r = await E(() => {
    const o = { hp: LF.CARDS.tide.hp[0], parts: LF.CARDS.tide.parts };
    again(); const T = stand('tide', 200, 0.7); LF.step(1); o.up = W(); o.count = LF.wallsUp('p'); star(1, T[1].x1 + 15); LF.step(0.2); o.one = W();
    const foe = LF.G.p.hp; star(1, T[1].x1 + 15); LF.step(2.5); o.through = foe - LF.G.p.hp;
    use({ 'tide.lifeOn': true }); again(); stand('tide', 200, 0.7); o.life = LF.CARDS.tide.life; LF.step(o.life - 1); o.before = W().length; LF.step(2); o.after = W().length; use({});
    return o;
  });
  check('it comes up as one wall in sections, each with its own health', r.up.length === r.parts && r.up.every(q => q.hp === r.hp) && r.count === 1, r.up);
  check('a hit hurts only the ones it touches: the others stand, whole', r.one.length >= r.parts - 2 && r.one.length < r.parts && r.one.filter(q => q.hp === r.hp).length >= r.parts - 2, r.one);
  check('...and through the gap the next one comes', r.through > 0, r.through);
  check('it goes when its time is up', r.before === r.parts && r.after === 0, [r.life, r.before, r.after]);
}

// ---------- 3. the Cyber Piranhas: thrown as one, and each piranha for itself ----------
if (want(3)) {
  const r = await E(() => {
    const C = LF.CARDS.piranha, o = { K: { parts: C.parts, dmg: C.lv[0], hp: C.hp[0], wide: C.wide, deep: C.deep, fan: C.fan } }, S = () => LF.G.shots.filter(q => q.el === 'piranha'), sp = a => Math.round(Math.max(...a) - Math.min(...a));
    { const G = again(); toss('p', 200, 0.8); const P = S(), mid = P.find(q => q.part === (q.parts - 1) / 2); o.go = { n: P.length, w: sp(P.map(q => q.x)), ahead: Math.round(Math.max(...P.map(q => q.y)) - mid.y), first: P.every(q => q.y >= mid.y), dmg: P.reduce((v, q) => v + q.dmg, 0), hp: Math.round(P.reduce((v, q) => v + q.hp, 0)), ids: new Set(P.map(q => q.id)).size }; LF.step(0.6); o.later = sp(S().map(q => q.x)); let n = 0; while (S().length && n++ < 600) LF.step(1 / 60); o.end = 5000 - G.b.hp; o.says = G.texts.map(t => t.s); }
    { const G = again(); stand('wall', 150, 0.4, 9, 'b'); LF.step(1.5); toss('p', 200, 0.8); LF.step(8); o.half = { foe: 5000 - G.b.hp, wall: W('b')[0] }; }
    { const G = again(); G.gate = 0; LF.cast('p', 'piranha', 200, LF.H * 0.8); free(); LF.step(1); o.staged = G.shots.map(q => [q.el, !!q.staged]); const H = G.shots[0]; o.pack = LF.packOf(H).length; }
    { const G = again(); toss('p', 200, 0.85, 1, 'piranha', -0.5); o.slant = S().map(q => +(Math.atan2(q.uy, q.ux) * 180 / Math.PI).toFixed(1)).sort((a, b) => a - b); }
    { const G = again(); toss('p', 200, 0.85); const P = S(); P[1].hp = 0.1; LF.step(0.2); const was = S().length; free(); LF.cast('b', 'spear', S().find(q => q.part === 2).x, LF.H * 0.3); free(); LF.step(0.8); LF.launch('b', 0, 1); LF.step(1.0); o.star = [was, S().length]; }
    { const G = again(); LF.cast('b', 'hand', 200, LF.H * 0.4); free(); LF.step(1.4); const h = G.hands[0]; h.hp = h.max = 1000; LF.ignite(LF.targets().find(x => x.o === h), { id: 900, own: 'p', lv: 1, dps: 1 }); LF.step(0.3); const lit = !!h.flame; toss('p', 200, 0.62); LF.step(0.6); o.fire = [lit, !!h.flame]; }
    { const G = again(); stand('mirror', 120, 0.62); toss('b', 200, 0.2); LF.step(9); o.mine = 5000 - G.p.hp; }
    { const G = again(); use({ 'duplicator.w': 300 }); LF.cast('p', 'duplicator', 200, LF.H * 0.66); free(); LF.step(1.5); const dup = G.dups ? G.dups[0] : null; toss('p', 200, 0.85); LF.step(1.7); const P = S(); o.twice = [P.length, P.filter(q => q.copy).length, P.filter(q => LF.packLead(q)).length, dup ? Math.round(dup.max - dup.hp) : null, LF.CARDS.duplicator.cost]; use({}); }
    // water: two of them over a puddle, the rest past it; all of them over a wide one, and through a Tide Wall of their own; the switch; and a copy of a wet one
    const pud = (x, r, y = 0.6) => LF.G.puds.push({ x, y: LF.H * y, own: 'b', t: 0, r, seed: 1, bid: null, ion: false }), look = () => S().map(q => [!!q.wet, +Math.hypot(q.vx, q.vy).toFixed(1), q.dmg]).sort((a, b) => a[1] - b[1]), home = () => { let n = 0; while (S().length && n++ < 600) LF.step(1 / 60); return 5000 - LF.G.b.hp; };
    { const G = again(); pud(200 - C.wide / 2, 12); toss('p', 200, 0.8); const dry = look()[0]; LF.step(1.2); o.some = { dry, now: look() }; }
    { const G = again(); pud(200, 90); toss('p', 200, 0.8); const at = S().map(q => q.hp); LF.step(1.4); o.all = { now: look(), hp: [at[0], S()[0].hp] }; pud(200, 90, 0.35); LF.step(0.5); o.again = look(); o.wetEnd = home(); }
    { const G = again(); stand('tide', 200, 0.6); LF.step(1.5); toss('p', 200, 0.8); LF.step(1.2); o.tide = look(); }
    { const G = again(); use({ 'piranha.wetOn': false }); pud(200, 90); toss('p', 200, 0.8); LF.step(1.2); o.off = look(); use({ 'piranha.wetSpeed': 2, 'piranha.wetDmg': 3 }); again(); pud(200, 90); toss('p', 200, 0.8); LF.step(1.0); o.set = look(); use({}); }
    { const G = again(); use({ 'duplicator.w': 300 }); LF.cast('p', 'duplicator', 200, LF.H * 0.5); free(); LF.step(1.5); pud(200, 90, 0.72); toss('p', 200, 0.88); LF.step(1.9); o.copies = S().map(q => [!!q.copy, !!q.wet, q.dmg]); use({}); }
    { const G = again(); pud(200, 90, 0.35); pud(200, 90, 0.5); toss('b', 200, 0.2); LF.step(1.6); o.theirs = look(); }
    { const G = again(); toss('p', 20, 0.85); o.edge = Math.min(...S().map(q => q.x)); o.edgeN = S().length; }
    return o;
  });
  const K = r.K;
  check('it waits as one, all its piranhas drawn, and leaves as so many of them', r.staged.length === 1 && r.staged[0][1] && r.pack === K.parts && r.go.n === K.parts && r.go.ids === K.parts, [r.staged, r.pack, r.go]);
  check('...in an arrowhead as wide and as deep as its settings say, the middle one in front', Math.abs(r.go.w - K.wide) <= 2 && Math.abs(r.go.ahead - K.deep) <= 2 && r.go.first, [r.go, K]);
  check('...which opens out on the way', r.later > r.go.w + 2, [r.go.w, r.later]);
  check('its damage and its health are shared out over them', Math.abs(r.go.dmg - K.dmg) <= K.parts && Math.abs(r.go.hp - K.hp) <= K.parts, [K.dmg, r.go.dmg, K.hp, r.go.hp]);
  check('all that get there do the whole damage, said as one number', r.end >= r.go.dmg && r.says.filter(t => /\d/.test(t)).length === 1 && r.says.some(t => +t.replace(/\D/g, '') === r.end), [r.go.dmg, r.end, r.says]);
  check('a wall across part of the way stops those that hit it, and the rest fly on to the end', r.half.foe > 0 && r.half.foe < r.end && r.half.wall && r.half.wall.hp < r.half.wall.max, r.half);
  check('a star that meets some of them leaves the others flying', r.star[1] > 0 && r.star[1] < r.star[0], r.star);
  check('thrown at a slant they all turn with it', r.slant.length === K.parts && Math.abs((r.slant[0] + r.slant[K.parts - 1]) / 2 + 116.6) < 1.5 && Math.abs(r.slant[K.parts - 1] - r.slant[0] - K.fan) < 0.3, r.slant);
  check('it is no water: what burns in its way burns on', r.fire[0] && r.fire[1], r.fire);
  const [, v0, d0] = r.some.dry, fast = q => q[0] && Math.abs(q[1] / v0 - 1.5) < 0.02 && Math.abs(q[2] / d0 - 1.2) < 0.01;
  check('a piranha that goes through water is 1.5 times as fast and bites 1.2 times as hard; those that miss it are as they were', r.some.now.filter(fast).length === 1 && r.some.now.filter(q => !q[0] && Math.abs(q[1] - v0) < 0.5 && q[2] === d0).length === K.parts - 1, r.some);
  check('...all of them, if the water is wide enough; their health stays as it was', r.all.now.length === K.parts && r.all.now.every(fast) && r.all.hp[0] === r.all.hp[1], r.all); check('...and a second puddle adds nothing', r.again.every(fast), r.again);
  check('...so a whole pack through water does 1.2 times the damage at the end', Math.abs(r.wetEnd / r.end - 1.2) < 0.01, [r.end, r.wetEnd]);
  check('their own Tide Wall is water too, and they swim through it', r.tide.length === K.parts && r.tide.some(fast), r.tide); check('the other side\'s pack gets the same from anyone\'s water', r.theirs.length === K.parts && r.theirs.every(fast), r.theirs);
  check('the Balance Lab: it can be switched off, and how much is a setting', r.off.every(q => !q[0] && Math.abs(q[1] - v0) < 0.5 && q[2] === d0) && r.set.every(q => q[0] && Math.abs(q[1] / v0 - 2) < 0.02 && Math.abs(q[2] / d0 - 3) < 0.01), [r.off, r.set]);
  check('a Duplicator\'s copies of wet ones are as strong, not stronger', r.copies.length === 2 * K.parts && r.copies.every(q => q[1] && Math.abs(q[2] / d0 - 1.2) < 0.01), r.copies);
  check('drawn by the side of the arena, all of it is in the arena', r.edgeN === K.parts && r.edge >= 3, [r.edge, r.edgeN]);
  check('theirs does the same to you', r.mine > 0, r.mine);
  check('through a Duplicator: two packs, each with one level chip', r.twice[0] === 2 * K.parts && r.twice[1] === K.parts && r.twice[2] === 2, r.twice);
  check('...for the price of one projectile', r.twice[3] > 0 && Math.abs(r.twice[3] - r.twice[4]) <= 1, r.twice);
}

// ---------- 8. they go for what they pass (the owner, 2027-01-01: "the piranhas don't seem to interact with anything"; the spore a Spore Strider leaves was bitten by one of the five) ----------
if (want(8)) {
  const r = await E(() => { const H = LF.H, o = {}, mine = () => LF.G.shots.filter(q => q.own === 'p' && q.el === 'piranha'), over = () => { let n = 0; while (mine().length && n++ < 300) LF.step(1 / 60); };
    const spore = own => { const G = again(), foe = own === 'p' ? 'b' : 'p', y = own === 'b' ? 0.5 : 0.4; LF.castWall(foe, 'wall', 200, H * y); free(); LF.step(1.3); G[own].lv.strider = 1; LF.strider(own, 200, H * (own === 'p' ? y + 0.16 : y - 0.16)); free(); let n = 0; while (!G.fungi.length && n++ < 1500) LF.step(1 / 60); G.crawlers.length = 0; G[foe].walls.length = 0; return G.fungi[0]; };
    const at = (k, dx = 0, hp) => { const G = again(), q = put('b', k, 200, H * 0.35); LF.step(1.5); if (hp) q.hp = hp; const h = q.hp; toss('p', 200 + dx, 0.85); over(); return [h, Math.max(0, Math.round(q.hp)), Math.round(5000 - G.b.hp)]; };
    { const m = spore('b'), h = m.hp; toss('p', 200, 0.88); const ways = mine().map(q => [q.ux, q.uy]); let n = 0; while (m.st !== 'gone' && n++ < 200) LF.step(1 / 60); o.spore = [h, m.st, mine().length]; LF.step(0.5); o.back = mine().every(q => ways.some(w => Math.hypot(w[0] - q.ux, w[1] - q.uy) < 0.02)); }
    { const m = spore('p'), h = m.hp; toss('p', 200, 0.88); over(); o.own = [h, m.hp]; }
    o.cannon = at('laser'); o.weak = at('laser', 0, 20); { const G = again(), q = put('b', 'laser', 70, H * 0.35); LF.step(1.5); toss('p', 330, 0.85); over(); o.past = [q.max, q.hp, 5000 - G.b.hp]; } o.hand = at('hand'); o.wall = at('wall');
    use({ 'piranha.hunt': false }); o.off = at('laser'); use({ 'piranha.near': 10 }); o.near = at('laser'); use({ 'piranha.turn': 20 }); o.slow = at('laser'); use({});
    { const G = again(), q = put('b', 'laser', 200, H * 0.35); stand('wall', 200, 0.45, 1, 'b'); G.b.walls.forEach(w => { w.x1 = 150; w.x2 = 250; }); LF.step(1.5); toss('p', 200, 0.85); over(); o.behind = [q.max - q.hp, 100 - G.b.walls[0].hp]; }
    o.keys = ['hunt', 'near', 'turn', 'long'].filter(k => !LFBalance.statOf('piranha.' + k)); return o; });
  check('a Spore Strider\'s spore: as many as it takes bite it dead, and the rest swim on', r.spore[0] > 20 && r.spore[1] === 'gone' && r.spore[2] === 2, r.spore);
  check('...the way they were sent', r.back);
  check('your own spore they leave alone', r.own[0] === r.own[1], r.own);
  check('a cannon in their way gets all of them, and a weak one only what it takes', r.cannon[1] === 0 && r.cannon[2] === 0 && r.weak[1] === 0 && r.weak[2] === 30, [r.cannon, r.weak]);
  check('what is well off their way they leave', r.past[0] === r.past[1] && r.past[2] > 0, r.past);
  check('they don\'t turn for a wall or a hand; a wall in front stops those it stops, and those that get round it bite what it hides', r.wall[1] === r.wall[0] - 30 && r.hand[2] === 40 && r.behind.join() === '20,30', [r.wall, r.hand, r.behind]);
  check('hunting off, from how near, how fast they turn: settings', r.off[2] === 40 && r.near[2] === 40 && r.slow[2] > 0 && !r.keys.length, [r.off, r.near, r.slow, r.keys]);
}

// ---------- 4. their settings ----------
if (want(4)) {
  const r = await E(() => {
    const o = {}, two = (x = 240) => { again(); stand('plasma', 120, 0.7); stand('plasma', x, 0.7); LF.step(1.5); return W(); };
    use({ 'plasma.join': false }); o.off = two().length;
    use({ 'plasma.near': 10 }); o.near = two().length; use({ 'plasma.near': 200 }); o.wideNear = two(330).length;
    use({ 'plasma.wideMost': 0.3 }); { const w = two(); o.most = w[0].x[1] - w[0].x[0]; }
    use({ 'plasma.most': 2 }); two(); stand('plasma', 330, 0.7); LF.step(1.5); o.two = W().length;
    use({ 'plasma.wait': 3 }); o.wait = two().length;
    use({ 'plasma.hp': 90 }); o.hp = two()[0].hp;
    use({ 'plasma.lifeOn': true, 'plasma.life': 6 }); again(); stand('plasma', 120, 0.7); LF.step(4); stand('plasma', 240, 0.7); LF.step(4); o.renew = W().length;
    use({ 'plasma.lifeOn': true, 'plasma.life': 6, 'plasma.renew': false }); again(); stand('plasma', 120, 0.7); LF.step(4); stand('plasma', 240, 0.7); LF.step(4); o.old = W().length;
    use({ 'tide.parts': 6, 'tide.w': 0.45 }); again(); stand('tide', 200, 0.7); LF.step(1); o.tide = [W().length, Math.max(...W().map(q => q.x[1])) - Math.min(...W().map(q => q.x[0]))];
    use({ 'piranha.parts': 3, 'piranha.wide': 150, 'piranha.deep': 0, 'piranha.fan': 0 }); again(); toss('p', 200, 0.8); { const P = LF.G.shots.filter(q => q.el === 'piranha'), w = f => Math.round(Math.max(...P.map(f)) - Math.min(...P.map(f))); o.piranha = [P.length, w(q => q.x), w(q => q.y)]; LF.step(0.6); o.piranha.push(w(q => q.x)); }
    use({ 'piranha.parts': 1 }); again(); toss('p', 200, 0.8); { const P = LF.G.shots.filter(q => q.el === 'piranha'); o.single = [P.length, Math.round(P[0].x), P[0].dmg, LF.CARDS.piranha.lv[0]]; }
    use({}); return o;
  });
  check('Joins off: they stand side by side', r.off === 2, r.off);
  check('how close, how wide at most, how many, how long before', r.near === 2 && r.wideNear === 1 && r.most === 120 && r.two === 2 && r.wait === 2, r);
  check('its health; its lifetime starts again when it joins, or doesn\'t', r.hp === 180 && r.renew === 1 && r.old === 0, r);
  check('the Tide Wall\'s sections and width', r.tide[0] === 6 && Math.abs(r.tide[1] - 180) <= 1, r.tide);
  check('how many piranhas, how wide, side by side, and as close as they left', r.piranha.join() === '3,150,0,150', r.piranha); check('a pack of one is one piranha with all of it', r.single[0] === 1 && r.single[1] === 200 && r.single[2] === r.single[3], r.single);
}

// ---------- 5. drawn with a finger; the bot ----------
if (want(5)) {
  await E(() => { again(); LF.showScr('arena'); LF.manual(false); free(); });
  const at = await E(() => ({ w: innerWidth, H: innerHeight })), cdp = await context.newCDPSession(page);
  const touch = async (pts, ms = 12) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const draw = async (k, x, y, s = 90) => { const P = await E(k => { free(); LF.G.p.deck[LFSlots.home(k)] = k; return LFSlots.SLOTS[LFSlots.home(k)].pts[0]; }, k); await touch(P.flatMap((q, i) => i ? Array.from({ length: 8 }, (_, j) => [0, 1].map(c => P[i - 1][c] + (q[c] - P[i - 1][c]) * (j + 1) / 8)) : [q]).map(q => [at.w * x + (q[0] - 0.5) * s, at.H * y + (q[1] - 0.5) * s])); };
  await draw('plasma', 0.36, 0.62); await page.waitForTimeout(700); const a = await E(() => W()); await draw('plasma', 0.62, 0.62); await page.waitForTimeout(1300); const b = await E(() => W());
  check('drawn with a finger, twice, side by side: one wall with twice the health', a.length === 1 && a[0].el === 'plasma' && b.length === 1 && b[0].hp === 2 * a[0].hp, [a, b]);
  await E(() => { again(); LF.manual(false); }); await draw('tide', 0.5, 0.62); await page.waitForTimeout(600); const t = await E(() => W()); check('a Tide Wall by a finger', t.length >= 2 && t.every(q => q.el === 'tide'), t);
  await E(() => { again(); LF.manual(false); }); await draw('piranha', 0.5, 0.68); await page.waitForTimeout(700); const st = await E(() => LF.G.shots.map(q => [q.el, !!q.staged])); await touch(Array.from({ length: 8 }, (_, i) => [at.w / 2, at.H * 0.68 - 27 - i * 14])); await page.waitForTimeout(250);   // (from the arrowhead's point, where it stands)
  const g = await E(() => LF.G.shots.map(q => [q.el, !!q.staged, q.vy < 0])); check('a pack of Cyber Piranhas by a finger waits, and a hold, slide and let go sends all of it', st.length === 1 && st[0][0] === 'piranha' && st[0][1] && g.length === 5 && g.every(q => q[0] === 'piranha' && !q[1] && q[2]), [st, g]);
  const o = await E(() => { LF.manual(true); const o = { join: 0, plasma: 0, tide: 0, piranha: 0 }; for (let i = 0; i < 9; i++) { const k = ['plasma', 'tide', 'piranha'][i % 3]; again(i); const g = LF.G; LF.bot(true); for (const q in g.bot.deck) g.bot.deck[q] = false; g.bot.deck[k] = true; for (let j = 0; j < 16; j++) { if (k !== 'piranha' && j % 2 === 0) { free(); g.p.lv.spear = 1; LF.shoot('p', 200, LF.H * 0.7); g.p.slots = g.p.slots.map(() => null); } LF.step(1.5); } o[k] += g.log.filter(e => e.own === 'b' && (e.el === k || e.kind === k) && /^(wall|stage|botcast)$/.test(e.type)).length; o.join += logs('join').filter(e => e.own === 'b').length; } return o; });
  check('a bot that has them uses them', o.plasma >= 3 && o.tide >= 3 && o.piranha >= 3, o); check('...and sets a second Plasma Wall where it joins the first', o.join >= 1, o);
}

// ---------- 6. how they look ----------
if (want(6)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => ['tide', 'piranha', 'plasma'].every(k => LFArena3D.has(k)) && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); stand('plasma', 110, 0.62); LF.step(1); stand('plasma', 230, 0.66); LF.step(0.45); }); await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'plasma-joining.png') });
  await E(() => { LF.step(1.2); stand('tide', 250, 0.8); LF.step(1); toss('b', 200, 0.2); LF.step(0.6); }); await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'tide-piranha.png') });
  const c = await E(() => ({ art: LF.ART ? ['tide', 'piranha', 'plasma'].map(k => (LF.ART[k] || '').length) : null, look: !!LF.plasmaLook(LF.G.p.walls[0]) })); check('each has its card, and the Plasma Wall its lightning', (!c.art || c.art.every(n => n > 5000)) && c.look, c);
}

// ---------- 7. a live duel on two phones ----------
if (want(7)) {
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn, arg) => t.page.waitForFunction(fn, arg, { timeout: 8000, polling: 50 }).then(() => true, () => false);
    const clear = () => at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); }).then(() => at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); })), P = k => t => at(t, k => LF.G.p.walls.filter(w => w.el === k).map(w => [Math.round(w.x1), Math.round(w.x2), Math.round(w.hp), w.n || 1]), k);
    await clear(); await at(host, () => LF.cast('p', 'plasma', 120, LF.H * 0.7)); await clear();
    check('the host\'s Plasma Wall stands on the guest\'s phone', await until(guest, () => LF.G.b.walls.some(w => w.el === 'plasma')));
    await sleep(500); await at(host, () => LF.cast('p', 'plasma', 240, LF.H * 0.7)); await clear();
    check('...and the two join there too: one wall, twice the health', await until(guest, () => { const W = LF.G.b.walls.filter(w => w.el === 'plasma'); return W.length === 1 && W[0].n === 2 && W[0].hp === 2 * LF.CARDS.plasma.hp[0]; }), await at(guest, () => LF.G.b.walls.map(w => [w.el, w.x1, w.x2, w.hp, w.n])));
    const h = await P('plasma')(host), g = await at(guest, () => LF.G.b.walls.filter(w => w.el === 'plasma').map(w => [Math.round(w.x1), Math.round(w.x2), Math.round(w.hp), w.n || 1])); check('...in the same place', h.length === 1 && g.length === 1 && h[0].join() === g[0].join(), [h, g]);
    await clear(); await at(guest, () => LF.cast('p', 'plasma', 130, LF.H * 0.72)); await until(host, () => LF.G.b.walls.length === 1); await clear(); await at(guest, () => LF.cast('p', 'plasma', 250, LF.H * 0.72));
    check('the guest\'s own two join on both phones', await until(host, () => { const W = LF.G.b.walls; return W.length === 1 && W[0].n === 2; }) && await until(guest, () => { const W = LF.G.p.walls; return W.length === 1 && W[0].n === 2 && W[0].hp === 2 * LF.CARDS.plasma.hp[0]; }), await at(guest, () => LF.G.p.walls.map(w => [w.el, w.x1, w.x2, w.hp, w.n])));
    await at(host, () => { LF.G.p.walls = []; LF.G.b.walls = []; }); await until(guest, () => !LF.G.p.walls.length && !LF.G.b.walls.length); await clear();
    await at(guest, () => LF.cast('p', 'tide', 200, LF.H * 0.7)); const nT = await at(host, () => LF.CARDS.tide.parts);
    check('the guest\'s Tide Wall is in sections on both', await until(host, n => LF.G.b.walls.filter(w => w.el === 'tide').length === n, nT) && await until(guest, n => LF.G.p.walls.filter(w => w.el === 'tide').length === n, nT), await at(guest, () => LF.G.p.walls.map(w => [w.el, w.x1, w.x2, w.hp, w.part])));
    await sleep(700); await clear(); await at(host, () => LF.shoot('p', LF.G.b.walls[1].x1 + 15, LF.H * 0.55)); await until(host, () => LF.G.b.walls.length < LF.CARDS.tide.parts); await sleep(500);
    const [th, tg] = [await at(host, () => LF.G.b.walls.map(w => w.part).sort().join()), await at(guest, () => LF.G.p.walls.map(w => w.part).sort().join())]; check('...and what a star knocks out of it is gone on both, the rest stands', th === tg && th.length > 0 && th.split(',').length < nT, [th, tg]);
    await at(host, () => { LF.G.p.walls = []; LF.G.b.walls = []; LF.G.shots.length = 0; }); await clear();
    const sw = own => `LF.G.shots.filter(d => d.el === 'piranha' && !d.staged && d.own === '${own}')`, flying = (P, own) => at(P, new Function(`return ${sw(own)}.length`)), all = await at(host, () => LF.CARDS.piranha.parts);
    // where each piranha is, from the middle of them all, as the one who threw it sees it: the first is furthest to the left
    const where = (P, own) => at(P, new Function(`const S = ${sw(own)}, x = S.reduce((v, q) => v + q.x, 0) / S.length, y = S.reduce((v, q) => v + q.y, 0) / S.length; return S.map(q => [Math.round(${own === 'p' ? 'q.x - x' : 'x - q.x'}), Math.round(${own === 'p' ? 'q.y - y' : 'y - q.y'}), q.part]).sort((a, b) => a[0] - b[0])`));
    await at(host, () => LF.cast('p', 'piranha', 200, LF.H * 0.8)); check('the host\'s Cyber Piranhas wait on the guest\'s phone', await until(guest, () => LF.G.shots.some(d => d.el === 'piranha' && d.staged && d.own === 'b'))); await sleep(500);
    await at(host, () => LF.launch('p', 0, -1)); let ok = false; for (let i = 0; i < 60 && !ok; i++) { ok = await flying(guest, 'b') === all; if (!ok) await sleep(25); } check('...and flies at them there, every piranha of it', ok, await flying(guest, 'b')); await sleep(250);
    { const a = await where(host, 'p'), b = await where(guest, 'b'); check('...in the same arrowhead on both phones', a.length === all && b.length === all && a.every((q, i) => Math.abs(q[0] - b[i][0]) <= 4 && Math.abs(q[1] - b[i][1]) <= 4), [a, b]); }
    await until(host, () => !LF.G.shots.length); await clear(); await at(guest, () => LF.cast('p', 'piranha', 200, LF.H * 0.8)); await until(host, () => LF.G.shots.some(d => d.el === 'piranha' && d.own === 'b' && d.staged)); await until(guest, () => LF.G.shots.some(d => d.el === 'piranha' && d.own === 'p' && d.staged && d.ghost == null)); await sleep(400);
    await at(guest, () => { window.most = 0; window.jump = 0; const was = new Map(), f = () => { const S = LF.G.shots.filter(d => d.el === 'piranha' && !d.staged && d.own === 'p'); most = Math.max(most, S.length); for (const q of S) { const w = was.get(q.part); if (w) jump = Math.max(jump, Math.abs(q.x - w)); was.set(q.part, q.x); } requestAnimationFrame(f); }; f(); LF.netThrow(0, -1); });
    ok = false; for (let i = 0; i < 60 && !ok; i++) { ok = await flying(host, 'b') === all; if (!ok) await sleep(25); } check('the guest\'s own Cyber Piranhas: all of them on the host\'s', ok, await flying(host, 'b')); await sleep(500);
    { const a = await where(guest, 'p'), b = await where(host, 'b'); check('...in the same arrowhead there', a.length === all && b.length === all && a.every((q, i) => Math.abs(q[0] - b[i][0]) <= 4 && Math.abs(q[1] - b[i][1]) <= 4), [a, b]); }
    const m = await at(guest, () => [most, jump]); check('...and on its own phone never a piranha too many, and none changes places', m[0] === all && m[1] < 12, m);
    { await until(host, () => !LF.G.shots.length); await clear(); await at(host, () => { for (const x of [150, 200, 250]) LF.G.puds.push({ x, y: LF.H * 0.5, own: 'p', t: 0, r: 34, seed: x, bid: null, ion: false }); }); await sleep(400); await at(host, () => LF.cast('p', 'piranha', 200, LF.H * 0.8)); await until(guest, () => LF.G.shots.some(d => d.el === 'piranha' && d.staged)); await sleep(400); await at(host, () => LF.launch('p', 0, -1));
      const wet = P => until(P, n => { const S = LF.G.shots.filter(d => d.el === 'piranha' && !d.staged); return S.length === n && S.every(d => d.wet); }, all), a = await wet(host), b = await wet(guest), v = await at(guest, () => LF.G.shots.filter(d => d.el === 'piranha').map(d => +(Math.hypot(d.vx, d.vy) / (LF.C.shotSpeed * LF.H * LF.CARDS.piranha.speed)).toFixed(2)));
      check('through water on one phone, they are through it on the other, and as fast there', a && b && v.length === all && v.every(q => Math.abs(q - 1.5) < 0.05), [a, b, v]);
      await until(host, () => !LF.G.shots.length); await clear(); await at(guest, () => LF.cast('p', 'piranha', 200, LF.H * 0.8)); await until(host, () => LF.G.shots.some(d => d.el === 'piranha' && d.own === 'b' && d.staged)); await sleep(400); await at(guest, () => LF.netThrow(0, -1)); const c = await wet(host), e = await wet(guest); check('...the guest\'s own too', c && e, [c, e]); }
    await at(host, () => LF.cast('p', 'piranha', 200, LF.H * 0.8)); await until(host, () => LF.G.shots.length); await sleep(500); await at(host, () => LF.launch('p', 0, -1)); await sleep(300);
    const hp0 = await at(host, () => LF.G.log.filter(e => e.type === 'hit').length); await until(host, () => !LF.G.shots.length); check('...and it hits the host\'s end', await at(host, n => LF.G.log.filter(e => e.type === 'hit').length > n, hp0));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
