// Headless checks for the Springtail (the owner, 2026-12-21: thrown, pretty fast, a low cooldown; it whips itself away with its tail and curls into a ball. 2027-01-01: a projectile, placed anywhere, its 9 s cooldown halved on mycelium).
// Where it may stand and what that costs, its numbers, its settings, thrown things, a finger, the bot and its card, a duel's guest, how it looks. Chrome headless shell, no windows.
// Usage: node tests/springtail.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail'];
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
  window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(LF.targets().map(q => q.o)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); return LF.targets().map(q => q.o).find(o => !was.has(o) && o.own === s); };
  window.run = (d, G) => { let n = 0; while (G.shots.includes(d) && n++ < 400) LF.step(1 / 60); };
  // a bomb of theirs, of a level, on its last hit, or a star of theirs: straight down onto what stands at x
  window.bomb = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.ball = lv; LF.ball(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; d.bnc = 0; d.hp = d.max * 0.03; free(); run(d, G); return d.dmg; };
  window.star = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.spear = lv; LF.shoot(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; free(); run(d, G); return d.dmg; };
  window.wall = (lv = 1) => { const w = put('p', 'wall', 110, LF.H * 0.7, lv); LF.step(1.2); return w; };
  window.up = w => LF.G[w.own].walls.includes(w);
});

await E(() => {
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.myc = (s = 'p', x = 200, k = 0.72, t = 12) => { const f = put(s, 'fungus', x, LF.H * k, 3); LF.step(t); return f; };   // a mushroom, and the mycelium it has spread by then
  window.tail = (s, x, y, lv = 3) => { const G = LF.G; free(); G[s].lv.springtail = lv; const ok = LF.cast(s, 'springtail', x, y), d = ok ? G.shots[G.shots.length - 1] : null; return d; };
  window.edge = (own, y) => { let x = 398; while (x > 0 && LFMyc.at(LF.myc, x, y) !== own) x--; return x; };   // how far to the right it reaches along that line
});

// ---------- 1. anywhere, and back twice as soon from mycelium ----------
if (want(1)) {
  const r = await E(() => {
    const o = {}, H = LF.H, used = () => LF.G.p.slots.filter(Boolean).length;
    const dur = (s = 'p') => { const q = LF.G[s].slots.find(Boolean); return q && q.dur; }, K = LF.C.cdAll * LF.C.cdEarly;
    for (const s of ['p', 'b']) { again(); const y = H * (s === 'p' ? 0.72 : 0.28), d = tail(s, 200, y), c0 = dur(s); again(); myc(s, 200, s === 'p' ? 0.72 : 0.28); const e = tail(s, 200, s === 'p' ? y - 20 : y + 20); o['cost_' + s] = [!!d && Math.hypot(d.x - 200, d.y - y) < 1, c0 / K, !!e && dur(s) / K]; }
    { const t = (x, y) => { const d = tail('p', x, y); return d && [LFMyc.at(LF.myc, d.x, d.y), dur() / K]; }; again(); myc(); const e = edge(1, H * 0.72); o.just = t(e + 12, H * 0.72); o.away = t(Math.min(390, e + 90), H * 0.72);
      again(); myc(); const q = edge(1, H * 0.72) + 30; o.crowd = [0, 1, 2, 3].map(() => t(q, H * 0.72)); }
    { const f = again(); tail('p', 200, H * 0.72); const q = f.p.slots.find(Boolean); { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'springtail.cd', 3); LF.BALS.live = { cfg, src: 'a test' }; LF.tuneNow(); } o.tuned = [LF.G.p.slots.find(Boolean).dur / K, q.card]; use({ 'springtail.cdOff': 1 }); again(); tail('p', 200, H * 0.72); o.same = dur() / K; use({}); }
    { const G = again(); G.gdown = 0; G.clock0 = 120; G.clock = LF.C.late + 0.2; tail('p', 200, H * 0.72); const a = dur(); LF.step(0.5); o.late = [a / K, dur() / a, LF.C.cdLate / LF.C.cdEarly]; }
    use({ 'springtail.myc': true });
    { again(); const d = tail('p', 200, H * 0.72); o.bare = { d: !!d, used: used(), rej: logs('reject').map(e => e.msg) }; }
    { again(); myc(); const d = tail('p', 200, H * 0.68); o.on = d && { el: d.el, st: d.staged, used: used(), under: LFMyc.at(LF.myc, d.x, d.y), hpn: d.hp }; }
    { again(); myc(); const e = edge(1, H * 0.72), d = tail('p', e + 12, H * 0.72); o.near = d && { by: Math.round(Math.hypot(e + 12 - d.x, H * 0.72 - d.y)), under: LFMyc.at(LF.myc, d.x, d.y) }; const far = tail('p', Math.min(390, e + 90), H * 0.72); o.far = !!far; }
    { again(); myc(); const ds = [0, 1, 2, 3].map(() => tail('p', 200, H * 0.68)); o.many = ds.map(d => d && LFMyc.at(LF.myc, d.x, d.y)); o.apart = new Set(ds.map(d => d && Math.round(d.x) + ',' + Math.round(d.y))).size; }
    const theirs = more => { use({ 'springtail.myc': true, ...more }); again(); myc('b', 200, 0.44, 30); let at = null; for (let i = 0; i < LFMyc.N && !at; i++) if (LF.myc.own[i] === 2 && LFMyc.Y(LF.myc, i) > H * 0.54) at = [LFMyc.X(LF.myc, i), LFMyc.Y(LF.myc, i)]; return at ? tail('p', ...at) ? dur() / K : false : 'none crept over'; };
    o.theirs = theirs(); o.own = theirs({ 'springtail.own': true }); o.ownCost = theirs({ 'springtail.own': true, 'springtail.myc': false }); use({ 'springtail.myc': true, 'springtail.snap': 0 }); again(); myc(); { const e = edge(1, H * 0.72); o.nosnap = !!tail('p', e + 12, H * 0.72); } use({});
    return o;
  });
  check('it comes up where it is drawn, mycelium or not: 9 s on bare floor, 4.5 on mycelium, for either side', ['cost_p', 'cost_b'].every(k => r[k][0] && r[k][1] === 9 && r[k][2] === 4.5), [r.cost_p, r.cost_b]);
  check('drawn just off mycelium it goes onto it, and costs the less; further off it stays there, and costs the more', r.just && r.just[0] === 1 && r.just[1] === 4.5 && r.away && r.away[0] === 0 && r.away[1] === 9, [r.just, r.away]);
  check('several on one spot beside it: each costs by where it ended up', r.crowd.every(q => q && q[1] === (q[0] ? 4.5 : 9)), r.crowd);
  check('the number changed while one cools: twice the new one; and with the setting at 1 it is the same everywhere', r.tuned[0] === 6 && r.same === 4.5, [r.tuned, r.same]);
  check('the last minute quickens the long one as it does any other', r.late[0] === 9 && Math.abs(r.late[1] - r.late[2]) < 1e-6, r.late);
  check('with "only on mycelium" on: on bare floor there is no springtail, and no slot is spent', !r.bare.d && r.bare.used === 0 && r.bare.rej.includes('no mycelium'), r.bare);
  check('on mycelium one comes up, waiting', r.on && r.on.el === 'springtail' && r.on.st && r.on.under === 1, r.on);
  check('drawn just off it, it goes to the nearest of it', r.near && r.near.by > 0 && r.near.under === 1, r.near);
  check('...drawn far off it, it doesn\'t come', !r.far);
  check('several of them make room for each other and stay on it', r.many.every(v => v === 1) && r.apart === 4, r);
  check('the other side\'s mycelium does as well, once it has crept onto your half', r.theirs === 4.5, r.theirs);
  check('settings: only your own counts (not at all, or for the long cooldown); how near counts', r.own === false && r.ownCost === 9 && r.nosnap === false, r);
}

// ---------- 2. its numbers, and at home in mycelium ----------
if (want(2)) {
  const r = await E(() => { const K = LF.CARDS; return { type: K.springtail.type, cd: K.springtail.cd, others: LFBalance.ids().filter(k => k !== 'springtail').map(k => K[k].cd), speed: K.springtail.speed, dmg: K.springtail.lv.slice(0, 4), sd: K.spear.lv.slice(0, 4), rarity: LFBalance.of('springtail').rarity }; });
  check('from mycelium it is back sooner than anything else, and it is a projectile', r.others.every(c => r.cd < c) && r.type === 'Projectile', r);
  check('it is faster than a star, and does less', r.speed > 1.5 && r.dmg.every((v, i) => v < r.sd[i]), r);
  const f = await E(() => {
    const H = LF.H, o = {}, fly = el => { again(); free(); LF.cast('p', el, 200, H * 0.7); const d = LF.G.shots[0], y0 = d.y; LF.step(0.8); LF.launch('p', 0, -1); LF.step(0.3); const v = (y0 - d.y) / 0.3; run(d, LF.G); return { v, hit: 5000 - LF.G.b.hp, dmg: d.dmg }; };
    o.tail = fly('springtail'); o.star = fly('spear'); use({});
    const rot = home => { use({ 'springtail.home': home }); again(); myc('b', 200, 0.44, 30); let at = null; for (let i = 0; i < LFMyc.N && !at; i++) if (LF.myc.own[i] === 2 && LFMyc.Y(LF.myc, i) > H * 0.54) at = [LFMyc.X(LF.myc, i), LFMyc.Y(LF.myc, i)]; const d = tail('p', ...at), h = d.hp; LF.step(1.5); return h - d.hp; };
    o.home = rot(true); o.not = rot(false); use({}); return o;
  });
  check('thrown, it really is about twice as fast as a star', f.tail.v > f.star.v * 1.7, f);
  check('...and hits the other end for its damage (double by their robot)', f.tail.hit === f.tail.dmg || f.tail.hit === f.tail.dmg * 2, f.tail);
  check('the other side\'s mycelium doesn\'t wear it down, unless you turn that off', f.home === 0 && f.not > 0, f);
}

// ---------- 3. what it meets ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, H = LF.H, go = (y = 0.75) => { const d = tail('p', 200, H * y); LF.step(0.3); LF.launch('p', 0, -1); return d; };
    { const G = again(), w = put('b', 'wall', 200, H * 0.4); LF.step(2.4); const h = w.hp, d = go(); run(d, G); o.wall = { lost: Math.round(h - w.hp), dmg: d.dmg, up: up(w), foe: 5000 - G.b.hp }; }
    { const G = again(), w = put('b', 'wall', 200, H * 0.4); LF.step(2.4); w.hp = 1; const d = go(); run(d, G); o.weak = { up: up(w), foe: 5000 - G.b.hp }; }
    { const G = again(), h = put('b', 'hand', 200, H * 0.4); LF.step(1.8); const d = go(); let n = 0; while (d.own === 'p' && G.shots.includes(d) && n++ < 600) LF.step(1 / 60); LF.step(0.1); o.hand = { own: d.own, m: LF.shotLook(d).m, curl: LF.shotLook(d).pose.curl }; }
    { const G = again(), b = put('p', 'bear', 200, H * 0.5); LF.step(1); const d = go(); run(d, G); o.salt = G.log.filter(e => /ion/i.test(e.type)).length; }
    // a Croaker of theirs leaves it be, as it does a star; with its setting on it eats one, waiting or on its way, and its health comes off the stomach
    const lick = (fly, more) => { use({ 'frog.eatTail': true, ...more }); const G = again(), fr = put('b', 'frog', 200, H * 0.44); LF.step(0.6); const d = tail('p', fly ? 232 : 200, H * (fly ? 0.7 : 0.62)); LF.step(0.4); const g0 = fr.gut, hp = d.hp;
      if (fly) { LF.launch('p', 0, -1); let n = 0; while (d.y > H * 0.52 && n++ < 200) LF.step(1 / 60); LF.lick('b', d.x - fr.x, d.y - 12 - fr.y, fr); } else LF.lick('b', 0, 1, fr);
      LF.step(0.15); let prey = null; for (let i = 0; i < 30 && !prey; i++) { prey = fr.prey && fr.prey.kind; LF.step(1 / 60); } LF.step(1.4); return { eat: logs('eat').map(e => e.what).join(), prey, there: G.shots.includes(d), ate: Math.round(g0 - fr.gut), hp: Math.round(hp), st: fr.st, foe: 5000 - G.b.hp }; };
    o.eaten = lick(false); o.caught = lick(true); o.past = lick(false, { 'frog.eatTail': LFBalance.get(LFBalance.defaults(), 'frog.eatTail') }); o.star = (() => { const G = again(), fr = put('b', 'frog', 200, H * 0.44); LF.step(0.6); const d = put('p', 'spear', 200, H * 0.62); LF.step(0.4); LF.lick('b', 0, 1, fr); LF.step(1.4); return G.shots.includes(d); })();
    use({});
    { again(); const d = tail('p', 200, H * 0.75); LF.step(0.3); LF.G.shots.length; o.wait = LF.G.shots.includes(d); }
    return o;
  });
  check('a wall takes its damage and stops it', r.wall.up && r.wall.lost === r.wall.dmg && r.wall.foe === 0, r.wall);
  check('...one that was nearly gone it goes through, as a star does', !r.weak.up && r.weak.foe > 0, r.weak);
  check('a rubber hand throws it back, still a ball', r.hand.own === 'b' && r.hand.m === 'springtail' && r.hand.curl === 1, r.hand);
  check('there is no salt in it', r.salt === 0);
  check('with "Eats Springtails" on, a Croaker\'s tongue takes one that waits, swallows it, and its health comes off the stomach', r.eaten.eat === 'springtail' && r.eaten.prey === 'springtail' && !r.eaten.there && r.eaten.ate === r.eaten.hp && r.eaten.st === 'idle', r.eaten);
  check('...and one on its way', r.caught.eat === 'springtail' && !r.caught.there && r.caught.foe === 0 && r.caught.ate === r.caught.hp, r.caught);
  check('...as it comes it is off: one goes by like a star', r.past.eat === '' && r.past.there && r.star, [r.past, r.star]);
}

// ---------- 4. a finger, the bot, its card ----------
if (want(4)) {
  await E(() => { again(); LF.showScr('arena'); myc('p', 200, 0.68, 12); LF.manual(false); free(); });
  const at = await E(() => ({ w: innerWidth, H: innerHeight, fx: LF.G.fungi[0].x }));
  const cdp = await context.newCDPSession(page), touch = async (pts, ms = 10) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  await E(() => { LF.G.p.deck = LFSlots.put(LFSlots.fill([], null, LFSlots.START), 'springtail', LFSlots.at('ell')); });   // (in the L's slot: any construct can have a special one)
  const X = at.w / 2 + 42, Y = at.H * 0.66, ell = [...Array.from({ length: 13 }, (_, i) => [-20, -36 + 72 * i / 12]), ...Array.from({ length: 10 }, (_, i) => [-20 + 44 * (i + 1) / 10, 36])].map(q => [X + q[0], Y + q[1]]);
  await touch(ell); await page.waitForTimeout(500);
  const d = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, x: q.x, y: q.y })));
  check('an L by a real finger, on mycelium, brings one up', d.length === 1 && d[0].el === 'springtail' && d[0].st, d);
  const s = await E(() => { const c = document.querySelector('#scr-arena canvas, canvas').getBoundingClientRect(), q = LF.G.shots[0]; return LF.toScreen ? LF.toScreen(q.x, q.y - 8) : null; });
  await touch(Array.from({ length: 8 }, (_, i) => [(s ? s.x : X), (s ? s.y : Y) - i * 14])); await page.waitForTimeout(120);
  const g = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, vy: q.vy }))); check('...and a hold, slide and let go flings it', g.length === 0 || !g[0].st && g[0].vy < 0, g);
  const b = await E(() => { LF.manual(true); const o = { with: 0, on: 0, without: 0, hit: 0 }; for (let i = 0; i < 6; i++) for (const has of [1, 0]) { const G = again(); if (has) myc('b', 200, 0.3, 14); LF.bot(true); if (G.bot.deck) { for (const k in G.bot.deck) G.bot.deck[k] = false; G.bot.deck.springtail = true; } LF.step(9); const c = logs('stage').filter(e => e.own === 'b' && e.el === 'springtail').length; if (has) { o.with += c; o.on += logs('stage').filter(e => e.own === 'b' && e.el === 'springtail' && LFMyc.at(LF.myc, e.x, e.y) > 0).length; } else o.without += c; } LF.bot(false); return o; });
  check('a bot throws them from its mycelium when it has some, and from anywhere when it has none', b.with >= 4 && b.on === b.with && b.without >= 4, b);
  const m = await E(() => { let bad = 0, n = 0; for (let i = 0; i < 400; i++) { const o = LFMatch && LFMatch.makeOpponent ? LFMatch.makeOpponent({ rp: 5200, matches: 50 }) : null; if (!o) return null; if (o.deck.springtail) { n++; if (!o.deck.fungus) bad++; } } return { n, bad }; }).catch(() => null);
  // the Lab: in the projectiles' line on the Core screen; its panel says so, with both its cooldowns
  const lab = await E(async () => { const o = {}, on = () => !!document.querySelector('#cardsL .hcell.here[data-k="springtail"]'), wait = ms => new Promise(r => setTimeout(r, ms)); LF.showScr('build'); await wait(400); LF.labTab('core'); await wait(300); o.core = on(); LF.labTab('special'); await wait(300); o.special = on() || LF.ob.deck.indexOf('springtail') > 3; o.deck = LF.ob.deck.slice();
    const c = document.querySelector('.hcell.here[data-k="springtail"] button, #deckL .hcell[data-k="springtail"] button'); if (c) c.click(); await wait(500); const s = document.querySelectorAll('#dpChips .dpc')[1]; o.type = s && s.innerText.replace(/\s+/g, ' '); const r = s && s.getBoundingClientRect(), q = document.querySelector('#dpChips').getBoundingClientRect(); o.rows = LF.statList('springtail', 3).filter(x => x[1] && /^(Cooldown|On mycelium)$/.test(x[0])).map(x => x[0] + ' ' + x[1]); o.k = LF.C.cdAll * LF.C.cdEarly; o.fits = !!r && r.right <= q.right + 1 && [...document.querySelectorAll('#dpChips .dpc span')].every(e => e.scrollWidth <= e.clientWidth + 1); return o; });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'springtail-panel.png') });
  const sec = v => Math.round(v * lab.k * 10) / 10 + ' s';
  check('the Lab has it among the projectiles, on the Core screen', lab.core, lab);
  check('its panel says it is a Projectile, 9 s, and 4.5 on mycelium', /type projectile$/i.test(lab.type || '') && lab.fits && lab.rows.join() === `Cooldown ${sec(9)},On mycelium ${sec(4.5)}`, lab);
  if (m) check('a ranked bot that has one always has the fungus it needs', m.n > 0 && m.bad === 0, m);
}

// ---------- 5. how it looks: waiting, loaded, whipping away, a ball ----------
if (want(5)) {
  await page.goto(pathToFileURL(FILE).href + '?a3'); await page.waitForFunction(() => window.LF && window.LF.G);
  await E(() => { LF.showScr('arena'); LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('springtail') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n), shot = async n => { await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `springtail-${n}.png`) }); };
  const look = () => E(() => { const d = LF.G.shots[0], L = d && LF.shotLook(d); return L && { m: L.m, curl: L.pose.curl, tail: L.pose.tail, roll: L.pose.roll, z: L.z }; });
  await E(() => { const free = () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }; free(); LF.cast('p', 'fungus', 200, LF.H * 0.74); LF.step(14); free(); LF.cast('p', 'springtail', 240, LF.H * 0.66); LF.step(0.9); }); await shot('waits'); const a = await look();
  await E(() => { LF.launch('p', -0.25, -1); LF.step(0.05); }); await shot('whips'); const b = await look();
  await E(() => LF.step(0.08)); await shot('curls'); const c = await look();
  await E(() => LF.step(0.12)); await shot('ball'); const e = await look();
  check('it waits open, whips its tail out, curls, and is a ball rolling', a && a.m === 'springtail' && a.curl === 0 && a.tail < 1 && b.tail > 1.9 && c.curl > 0.05 && c.curl < 1 && e.curl > 0.95 && e.roll > 0.5, { a, b, c, e });
}

// ---------- 6. a live duel: the guest's phone sees the host's springtail, and its own ----------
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn) => t.page.waitForFunction(fn, null, { timeout: 8000, polling: 50 }).then(() => true, () => false);
    const grow = s => at(host, s => { const m = LF.G[s]; m.slots = m.slots.map(() => null); LF.cast(s, 'fungus', 200, LF.H * (s === 'p' ? 0.72 : 0.28)); m.slots = m.slots.map(() => null); }, s);
    await at(host, () => LF.bot(false)); await grow('p'); await grow('b'); await sleep(7000);
    await at(host, () => { LF.cast('p', 'springtail', 200, LF.H * 0.68); });
    check('the host\'s springtail waits on the guest\'s phone, as a springtail', await until(guest, () => LF.G.shots.some(d => d.el === 'springtail' && d.own === 'b' && d.staged)));
    await at(host, () => LF.launch('p', 0, -1)); check('...and flies there', await until(guest, () => LF.G.shots.some(d => d.el === 'springtail' && d.own === 'b' && !d.staged && d.vy > 0)));
    await sleep(1500); await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    check('the guest can place one on its mycelium, and it comes up on both phones', await at(guest, () => LF.cast('p', 'springtail', 200, LF.H * 0.68)) && await until(host, () => LF.G.shots.some(d => d.el === 'springtail' && d.own === 'b' && d.staged && LFMyc.at(LF.myc, d.x, d.y) === 2)));
    for (const t of [host, guest]) await at(t, () => { LF.CARDS.frog.eatTail = true; });
    const ate = await at(host, () => { const G = LF.G, d = G.shots.find(q => q.el === 'springtail' && q.own === 'b' && q.staged); if (!d) return null; G.p.slots = G.p.slots.map(() => null); LF.frog('p', 200, LF.H * 0.6); const o = G.frogs.find(q => q.own === 'p'); LF.lick('p', d.x - o.x, d.y - 13 - o.y, o); return true; });
    check('a Croaker of the host\'s eats it, and the guest sees a springtail on its tongue', ate && await until(guest, () => LF.G.frogs.some(o => o.own === 'b' && o.prey && o.prey.kind === 'springtail')) && await until(guest, () => !LF.G.shots.some(d => d.el === 'springtail')) && await until(host, () => LF.G.log.some(e => e.type === 'eat' && e.what === 'springtail')), ate);
    await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    // (the barest spot there is, and its cooldown against the usual one of that moment: a slow machine may be in the quick last minute by now)
    const bare = await at(guest, () => { const G = LF.G, H = LF.H, far = (x, y) => { let d = 1e9; for (let i = 0; i < LFMyc.N; i++) if (LF.myc.own[i]) d = Math.min(d, Math.hypot(LFMyc.X(LF.myc, i) - x, LFMyc.Y(LF.myc, i) - y)); return d; };
      const at = [[30, 0.9], [370, 0.9], [30, 0.56], [370, 0.56]].map(([x, k]) => [x, H * k, far(x, H * k)]).sort((a, b) => b[2] - a[2])[0]; G.p.slots = G.p.slots.map(() => null); const ok = LF.cast('p', 'springtail', at[0], at[1]), q = G.p.slots.find(Boolean); return [ok, q && q.dur / LF.cdOf('springtail'), at]; });
    check('...and on bare floor, for twice the cooldown, on both phones', bare[0] && bare[1] === 2 && await until(host, () => LF.G.shots.some(d => d.el === 'springtail' && d.own === 'b' && d.staged && !LFMyc.at(LF.myc, d.x, d.y)) && LF.G.b.slots.some(q => q && q.card === 'springtail' && Math.abs(q.dur / LF.cdOf('springtail') - 2) < 0.01)), bare);
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
