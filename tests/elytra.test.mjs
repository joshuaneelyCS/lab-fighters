// Headless checks for the Elytra Shield (the owner, 2026-12-22: "anything that passes in, it just touches it or its radius, equips it, and it provides its shield... it protects a radius from getting hurt").
// Chrome headless shell, no windows.
// Usage: node tests/elytra.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const near = (a, b, e = 0.5) => Math.abs(a - b) <= e, SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 3 : 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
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
  window.ely = (s, x, y, hp = 1000) => { free(); LF.G[s].lv.elytra = 1; LF.ely(s, x, LF.H * y); free(); const o = LF.G.elys[LF.G.elys.length - 1]; o.hp = o.max = hp; LF.step(0.6); return o; };
  window.toss = (s, el, x, y, lv = 1, a = 0) => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); d.x = x; if (d.staged) LF.launch(s, a, s === 'p' ? -1 : 1); return d; };
  window.steps = (n, f) => { for (let i = 0; i < n; i++) { LF.step(1 / 60); if (f && f(i) === false) return i; } return n; };
  LF.CARDS.springtail.myc = false;
});

// ---------- 1. what puts it on, and where it goes then ----------
if (want(1)) {
  const r = await E(() => { const o = []; for (const s of ['p', 'b']) for (const el of ['spear', 'ball', 'slime', 'crayon', 'springtail']) { LF.CARDS.springtail.myc = false; const G = again(), up = s === 'p'; const e = ely(s, 200, up ? 0.62 : 0.38), d = toss(s, el, 200, up ? 0.8 : 0.2); let on = false, off = 0, far = 0, jump = 0, l = null; steps(300, () => { if (e.on === d) { on = true; if (LF.G.t - e.onT > 0.4) off = Math.max(off, Math.hypot(e.x - d.x, e.y - d.y)); far = Math.abs(e.y / LF.H - (up ? 0.62 : 0.38)); } if (l && G.elys.includes(e)) jump = Math.max(jump, Math.hypot(e.x - l[0], e.y - l[1])); l = [e.x, e.y]; }); o.push({ s, el, on, off: +off.toFixed(1), far: +far.toFixed(2), jump: Math.round(jump), n: logs('equip').length }); } return o; });
  check('whatever its own side throws through its bubble puts it on, and it goes along', r.every(q => q.on && q.n === 1 && q.off < 1 && q.far > 0.2), r.filter(q => !(q.on && q.n === 1 && q.off < 1 && q.far > 0.2)));
  check('...going onto it smoothly', r.every(q => q.jump < 26), r.map(q => q.jump));
  const w = await E(() => { const o = {}; let G = again(), e = ely('p', 200, 0.62); LF.crawl('p', 200, LF.H * 0.85); free(); steps(900, () => !e.on); o.crawler = [!!e.on, logs('equip').map(q => q.what).join()]; steps(60); o.follow = e.on ? Math.abs(e.x - e.on.x) < 2 && Math.abs(e.y - e.on.y - 13) < 8 : false;
    G = again(); e = ely('p', 200, 0.6); const b = put('p', 'bear', 200, LF.H * 0.75); LF.step(1.5); LF.send('p', 0, -1); steps(500, () => !e.on); o.bear = logs('equip').map(q => q.what).join();
    G = again(); e = ely('p', 200, 0.6); put('p', 'well', 200, LF.H * 0.78); LF.step(0.8); LF.roll('p', 0, -1, LF.H * 0.45); steps(150, () => !e.on); o.well = logs('equip').map(q => q.what).join(); return o; });
  check('a crawler walking through puts it on (the owner\'s own example), and a water bear and a rolling 8 Ball', w.crawler[0] && w.crawler[1] === 'crawler' && w.follow && w.bear === 'bear' && w.well === 'well', w);
  const n = await E(() => { const o = {}; let G = again(), e = ely('p', 200, 0.62); LF.crawl('b', 200, LF.H * 0.2); free(); steps(700); o.theirs = logs('equip').length; G = again(); e = ely('p', 200, 0.62); const d = toss('p', 'spear', 200, 0.63); LF.step(0.1); const a = e.on; toss('p', 'spear', e.x, 0.8); steps(10); o.one = e.on === a || !G.shots.includes(a); G = again(); e = ely('p', 200, 0.62); LF.cast('p', 'spear', 200, LF.H * 0.62); free(); LF.step(1); o.waiting = !!e.on; return o; });
  check('the other side\'s don\'t, one at a time, and not what is still waiting', n.theirs === 0 && n.one && !n.waiting, n);
}

// ---------- 2. what it keeps from being hurt ----------
if (want(2)) {
  const st = await E(() => { const o = {}; for (const [k, el] of [['star', 'spear'], ['bomb', 'ball'], ['slime', 'slime'], ['crayon', 'crayon'], ['springtail', 'springtail']]) { LF.CARDS.springtail.myc = false; const G = again(); const w = wall(); const e = ely('p', w.x1 != null ? (w.x1 + w.x2) / 2 : 110, w.y / LF.H + 0.02, 5000), h = w.hp; const d = toss('b', el, 110, 0.35); if (el === 'ball') { d.bnc = 0; d.hp = d.max * 0.03; } steps(420, () => G.shots.length > 0); o[k] = { wall: h - w.hp, shield: 5000 - e.hp, up: up(w), dmg: d.dmg, me: 5000 - G.p.hp }; } return o; });
  check('a wall in its bubble isn\'t hurt by a star, a bomb, a slime or a springtail: the shield is', ['star', 'bomb', 'slime', 'springtail'].every(k => st[k].wall === 0 && st[k].shield > 0 && st[k].me === 0), st);
  check('...nor by a crayon, which goes on through it all as it does through walls', st.crayon.wall === 0 && st.crayon.shield > 0, st.crayon);
  const br = await E(() => { const G = again(); const w = wall(); const e = ely('p', 110, 0.71, 20), h = w.hp; toss('b', 'spear', 110, 0.35); steps(200, () => G.shots.length > 0); return { gone: logs('elygone').map(q => q.how).join(), wall: h - w.hp, hp: e.hp }; });
  check('a star with more in it than the shield has left breaks it and flies on', br.gone === 'broke' && br.wall > 0 && br.hp === 0, br);
  const be = await E(() => { const o = {}; for (const sh of [false, true]) { const G = again(); const w = wall(4); const e = sh ? ely('p', 110, 0.71, 5000) : null, h = w.hp; free(); LF.battery('b', 150, LF.H * 0.2); free(); LF.laser('b', 110, LF.H * 0.2); free(); LF.step(1); LF.aim('b', 0, 1); steps(600); o[sh] = { wall: Math.round(h - w.hp), shield: e ? Math.round(5000 - e.hp) : 0 }; } return o; });
  check('a laser stops on its skin: the shield burns, not the wall', be[false].wall > 0 && be[true].wall === 0 && be[true].shield > 0, be);
  const pf = await E(() => { const G = again(); const w = wall(); const e = ely('p', 110, 0.71, 5000), h = w.hp; free(); LF.puffs('b', 110, LF.H * 0.44); free(); const bag = G.bags[0]; LF.step(4); const sent = LF.puffAt('b', 110, LF.H * 0.7, bag); let fire = 0; steps(420, () => { fire = Math.max(fire, G.fires ? G.fires.length : 0); }); return { sent, wall: h - w.hp, shield: 5000 - e.hp, me: 5000 - G.p.hp }; });
  check('a Hazard Puff on its bubble burns nothing inside', pf.wall === 0 && pf.shield > 0 && pf.me === 0, pf);
  const cr = await E(() => { const G = again(); const w = wall(); const e = ely('p', 110, 0.71, 5000), h = w.hp; LF.crawl('b', 110, LF.H * 0.2); free(); steps(900); const held = { wall: h - w.hp, up: up(w), shield: Math.round(5000 - e.hp) }; e.hp = 1; steps(900); return { held, after: up(w) }; });
  check('a crawler can\'t eat a wall inside: its acid eats at the shield till that breaks, then the wall', cr.held.wall === 0 && cr.held.up && cr.held.shield > 0 && !cr.after, cr);
  const me = await E(() => { const t = sh => { const G = again(); if (sh) ely('p', 200, 0.9, 5000); toss('b', 'spear', 200, 0.35); steps(260, () => G.shots.length > 0); return 5000 - G.p.hp; }; return [t(false), t(true)]; });
  check('stood by you, it keeps you from being hurt', me[0] > 0 && me[1] === 0, me);
  const wr = await E(() => { const G = again(); const e = ely('p', 200, 0.66, 1000); LF.crawl('p', 200, LF.H * 0.85); free(); steps(900, () => !e.on); LF.step(0.5); const c = e.on, h = c.hp; const d = toss('b', 'spear', c.x, 0.2); steps(200, () => G.shots.length > 0 && !logs('elyhit').length); return { h, hp: c.hp, shield: e.hp, on: G.crawlers.includes(c) }; });
  check('what wears it isn\'t hurt', wr.on && wr.h === wr.hp && wr.shield < 1000, wr);
  const mine = await E(() => { const G = again(); const e = ely('p', 200, 0.6, 1000); const a = toss('p', 'spear', 200, 0.8); steps(300); const G2 = again(), f = ely('b', 200, 0.3, 1000); LF.cast('b', 'spear', 200, LF.H * 0.3); free(); return { own: e.hp }; });
  check('its own side\'s go out through it freely', mine.own === 1000 || mine.own > 900, mine);
}

// ---------- 3. how it ends, and its switches ----------
if (want(3)) {
  const d = await E(() => { const G = again(); const e = ely('p', 200, 0.62, 5000); LF.crawl('p', 200, LF.H * 0.85); free(); steps(900, () => !e.on); LF.step(0.6); const c = e.on, x = e.x, y = e.y; G.crawlers = G.crawlers.filter(q => q !== c); steps(10); const lies = { st: e.st, on: !!e.on, d: Math.hypot(e.x - x, e.y - y) }; const s = toss('p', 'spear', e.x, 0.85); steps(120, () => !e.on); return { ...lies, again: e.on === s, n: logs('elydrop').length }; });
  check('when what wore it is gone it drops there, and the next one can put it on', d.st === 'on' && !d.on && d.d < 6 && d.again && d.n === 1, d);
  const f = await E(() => { const G = again(); const e = ely('p', 200, 0.62, 5000); toss('p', 'spear', 200, 0.8); steps(260, () => G.elys.length > 0); return { left: G.elys.length, how: logs('elygone').map(q => q.how).join(), foe: 5000 - G.b.hp }; });
  check('at the far end it goes, and what wore it still hits', !f.left && f.how === 'done' && f.foe > 0, f);
  const sw = await E(() => { const t = (set, go) => { use(set); const G = again(); const e = ely('p', 200, 0.62, 5000); go(G, e); return logs('equip').length; }, star = () => { toss('p', 'spear', 200, 0.8); steps(100); }, o = {};
    o.shots = t({ 'elytra.shots': false }, star); o.walk = t({ 'elytra.walkers': false }, () => { LF.crawl('p', 200, LF.H * 0.85); free(); steps(600); }); o.wells = t({ 'elytra.wells': false }, () => { put('p', 'well', 200, LF.H * 0.78); LF.step(0.8); LF.roll('p', 0, -1, LF.H * 0.45); steps(100); });
    o.both = t({ 'elytra.both': true }, (G, e) => { LF.crawl('b', 200, LF.H * 0.2); free(); steps(700, () => !e.on); o.own = e.own; }); o.drop = t({ 'elytra.drop': false }, (G, e) => { LF.crawl('p', 200, LF.H * 0.85); free(); steps(900, () => !e.on); G.crawlers.length = 0; LF.step(0.1); o.left = G.elys.length; }); o.wide = t({ 'elytra.r': 100 }, () => { toss('p', 'spear', 280, 0.8); steps(100); }); o.narrow = t({}, () => { toss('p', 'spear', 280, 0.8); steps(100); }); use({}); return o; });
  check('its switches in the Balance Lab work', !sw.shots && !sw.walk && !sw.wells && sw.both === 1 && sw.own === 'b' && sw.drop === 1 && sw.left === 0 && sw.wide === 1 && sw.narrow === 0, sw);
  const x = await E(() => { LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'a test' }); let G = again(); ely('p', 200, 0.7); const a = G.elys.length; LF.step(15); const o = { a, left: G.elys.length }; use({}); G = again(); ely('p', 200, 0.7); LF.lift(200, LF.H * 0.7); o.st = G.elys.length; return o; });
  check('its time runs out, and it can be taken away', x.a === 1 && x.left === 0 && x.st === 0, x);
}

// ---------- 4. drawn, the bot, and the Lab ----------
if (want(4)) {
  const d = await E(() => { again(); free(); const pts = LF.GEST.elytra[0].map(([u, v]) => ({ x: 180 + 70 * u, y: LF.H * 0.72 + 80 * v })); LF.release(pts); return { n: LF.G.elys.length, x: LF.G.elys[0] && LF.G.elys[0].x, slots: LF.G.p.slots.filter(Boolean).map(q => q.card) }; });
  check('a 3 sets one down where it was drawn', d.n === 1 && Math.abs(d.x - 180) < 14 && d.slots.join() === 'elytra', d);
  const b = await E(() => { let casts = 0, on = 0; for (let k = 0; k < 10; k++) { LF.reset(3); LF.manual(true); LF.bot(true); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 50000; G.bot.deck = { elytra: 1, ball: 1 }; G.b.lv.elytra = 7; steps(60 * 25); casts += logs('elytra').filter(e => e.own === 'b').length; on += logs('equip').filter(e => e.own === 'b').length; } LF.bot(false); return { casts, on }; });
  check('the bot draws one, and what it throws puts it on', b.casts >= 4 && b.on >= 2, b);
  const s = await E(() => ({ rarity: LFRarity.of('elytra'), lab: LF_CONFIG.labs.findIndex(l => l.cards.includes('elytra')) + 1 }));
  check('it is a Variant, opened at Clearance 2', JSON.stringify(s.rarity).includes('Variant') && s.lab === 2, s);
}

// ---------- 5. everything at once: nothing breaks ----------
if (want(5)) {
  const r = await E(() => { const o = { n: 0, bad: 0, eq: 0 }; for (let k = 0; k < 8; k++) { LF.reset(3); LF.manual(true); LF.bot(true); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 50000; const D = LF.KINDS || ['spear', 'ball', 'crawler', 'bear', 'laser', 'mirror', 'battery', 'frog', 'hand', 'fungus', 'well', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'tree']; G.bot.deck = Object.fromEntries(D.map(q => [q, 1])); let i = 0;
    steps(60 * 25, n => { if (n % 90 === 0) { G.p.slots = G.p.slots.map(() => null); const q = D[(i++ + k) % D.length]; LF.cast('p', q, 60 + 40 * (i % 8), LF.H * (0.6 + 0.05 * (i % 6))); } if (n % 90 === 60) { LF.launch('p', 0.1, -1); LF.sendCrawl('p', 0, -1); LF.send('p', 0, -1); } if (n % 240 === 0) { G.p.slots = G.p.slots.map(() => null); LF.ely('p', 200, LF.H * 0.7); } for (const e of G.elys) if (!isFinite(e.x + e.y + e.hp)) o.bad++; }); o.n += logs('elyhit').length; o.eq += logs('equip').length; } LF.bot(false); return o; });
  check('eight busy matches with every card: shields put on and hit, nothing out of place', !r.bad && r.n > 5 && r.eq > 5, r);
}

// ---------- 6. how it looks in 3D ----------
if (want(6)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('elytra') && LFArena3D.has('elydome') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n), shot = async k => { await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `elytra-${k}.png`) }); };
  await E(() => { LF.showScr('arena'); again(); ely('p', 130, 0.66); ely('b', 280, 0.3); LF.step(0.6); }); await shot('down');
  await E(() => { toss('p', 'spear', 262, 0.7); steps(200, () => !logs('elyhit').length); LF.step(0.16); }); await shot('hit');
  const v = await E(() => ({ rip: LF.G.elys[1].rip.length, on: LF.arena3d().on }));
  check('in 3D: the machine and its bubble, its skin lit where the star hit', v.on && v.rip === 1, v);
  await E(() => { again(); const e = ely('p', 130, 0.62); LF.crawl('p', 130, LF.H * 0.8); free(); steps(900, () => !e.on); LF.step(0.9); const f = ely('p', 290, 0.62); const w = put('p', 'bear', 290, LF.H * 0.75); LF.step(1.5); LF.send('p', 0, -1); steps(400, () => !f.on); LF.step(0.5); }); await shot('worn');
  await E(() => { for (const e of LF.G.elys) e.hp = 5; const e = LF.G.elys[0]; toss('b', 'spear', e.x, 0.15); steps(200, () => !logs('elygone').length); LF.step(0.14); }); await shot('broke');
}

// ---------- 7. a live duel ----------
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
  if (ob !== undefined) await page.addInitScript(([s, muted]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('badchem-alpha2'); } }, [ob, muted]);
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn) => t.page.waitForFunction(fn, null, { timeout: 8000, polling: 40 }).then(() => true, () => false);
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) { LF.G[s].slots = LF.G[s].slots.map(() => null); LF.G[s].lv.elytra = 1; } LF.ely('p', 200, LF.H * 0.62); LF.G.elys[0].hp = LF.G.elys[0].max = 5000; });
    check('the host\'s shield stands on the guest\'s phone, the other way up', await until(guest, () => LF.G.elys.length === 1 && LF.G.elys[0].own === 'b' && Math.abs(LF.G.elys[0].y / LF.H - 0.38) < 0.03));
    await sleep(700); await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.crawl('p', 200, LF.H * 0.85); });
    check('...a crawler puts it on there too, and it goes with it', await until(guest, () => { const e = LF.G.elys[0]; return e && e.on && LF.G.crawlers.includes(e.on) && LF.G.t - e.onT > 0.6 && Math.abs(e.x - e.on.x) < 6 && Math.abs(e.y - e.on.y + 13) < 14; }));
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); const pts = LF.GEST.elytra[0].map(([u, v]) => ({ x: 300 + 70 * u, y: LF.H * 0.72 + 80 * v })); LF.release(pts); });
    check('the guest draws a 3: it stands on both phones', await until(host, () => LF.G.elys.some(o => o.own === 'b')) && await until(guest, () => LF.G.elys.some(o => o.own === 'p')));
    await sleep(700); await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); const e = LF.G.elys.find(o => o.own === 'b'); LF.shoot('p', e.x, LF.H * 0.7); });
    check('...it takes a hit on both', await until(host, () => LF.G.elys.some(o => o.own === 'b' && o.hp < o.max)) && await until(guest, () => LF.G.elys.some(o => o.own === 'p' && o.hp < o.max && o.rip.length)));
    await at(host, () => { LF.G.elys.find(o => o.own === 'b').tl = 0.01; }); check('...and one that is gone goes there too', await until(guest, () => !LF.G.elys.some(o => o.own === 'p')));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
