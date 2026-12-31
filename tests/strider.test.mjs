// Headless checks for the Spore Strider (the owner, 2026-12-29: "This is a specimen card that when it eats a wall it leaves a spore and mycelium starts to spread").
// The wall it eats, the spore and its mycelium, its settings, what it does with no wall, a finger, the bot, saves, how it looks, a duel. Chrome headless shell, no windows.
// Usage: node tests/strider.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const open = async a3 => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); const K = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo', 'strider'], all = v => Object.fromEntries(K.map(k => [k, v]));
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); });
  await page.goto(pathToFileURL(FILE).href + (a3 ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => {
    window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
      for (const [k, v] of Object.entries(more || {})) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
    use({});
    window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
    window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 50000; return G; };
    window.all = () => LF.things().map(e => ({ k: e[0], q: e[1] }));
    window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(all().map(e => e.q)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else if (k === 'spear') LF.shoot && LF.makeOne(LF.G[s], 'spear', x, y); else LF.cast(s, k, x, y); free(); const e = all().find(e => !was.has(e.q)); return e && e.q; };
    window.till = (f, max = 8) => { let n = 0; while (!f() && n++ < max * 60) LF.step(1 / 60); return +(n / 60).toFixed(2); };
    window.logs = t => LF.G.log.filter(e => e.type === t);
    window.wall = (s, x, y, lv = 1) => { const w = put(s, 'wall', x, y, lv); LF.step(1.3); free(); return w; };
    window.send = (s, x, y, lv = 1, aim) => { free(); LF.G[s].lv.strider = lv; const ok = LF.strider(s, x, y, aim); free(); return ok ? LF.G.crawlers[LF.G.crawlers.length - 1] : null; };
    window.area = i => { let n = 0; if (LF.myc) for (let x = 4; x < 400; x += 8) for (let y = 4; y < LF.H; y += 8) if (LFMyc.at(LF.myc, x, y) === i) n++; return n; };   // how much of the floor is one side's mycelium (1: yours, 2: theirs)
    window.far = (x, y, i) => { let m = 0; if (LF.myc) for (let X = 4; X < 400; X += 4) for (let Y = 4; Y < LF.H; Y += 4) if (LFMyc.at(LF.myc, X, Y) === i) m = Math.max(m, Math.hypot(X - x, Y - y)); return m; };
  });
  return { page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
};
const A = await open(false), { E } = A;


// ---------- 1. it eats a wall, a spore stays where that stood, and mycelium spreads from it: for both sides ----------
if (want(1)) {
  for (const s of ['p', 'b']) {
    const r = await E(s => { const G = again(), H = LF.H, foe = s === 'p' ? 'b' : 'p', y = H * (s === 'p' ? 0.3 : 0.7), w = wall(foe, 200, y), i = s === 'p' ? 1 : 2, c = send(s, 200, H * (s === 'p' ? 0.72 : 0.28), 3), o = { w: [(w.x1 + w.x2) / 2, w.y], st: [] };
      o.t = till(() => { if (o.st[o.st.length - 1] !== c.st) o.st.push(c.st); return !G[foe].walls.includes(w); }, 20); const m = G.fungi[0]; o.n = G.fungi.length; o.m = m && { x: m.x, y: m.y, own: m.own, spore: m.spore, hp: m.hp, lv: m.lv }; o.acid = G.acids.length; o.on = G.crawlers.includes(c) && c.st;
      o.area = [area(i)]; for (const t of [2, 4, 6, 8]) { LF.step(t); o.area.push(area(i)); } o.other = area(3 - i); o.far = m && far(m.x, m.y, i) / H; o.reach = LF.CARDS.strider.seedReach; o.foe = 50000 - G[foe].hp; o.left = G.crawlers.length; return o; }, s);
    const who = s === 'p' ? 'yours' : 'theirs';
    check(`${who}: it walks up to a wall and eats it whole`, r.st.join() .startsWith('crawl,climb,feed') && r.t < 15, [r.st, r.t]);
    check(`${who}: one spore stands where the wall stood, its owner's, at its level`, r.n === 1 && r.m.spore === 1 && r.m.own === s && r.m.lv === 3 && Math.hypot(r.m.x - r.w[0], r.m.y - r.w[1]) < 3, [r.m, r.w]);
    check(`${who}: its mycelium spreads from there, more and more`, r.area[0] < 6 && r.area[1] > r.area[0] && r.area[2] > r.area[1] && r.area[4] > r.area[2] && r.other === 0, r.area);
    check(`${who}: ...no farther than its setting`, r.far > 0.05 && r.far <= r.reach + 0.02, [r.far, r.reach]);
    check(`${who}: it leaves no acid, and goes on to their end`, r.acid === 0 && r.on === 'crawl' && r.foe > 0 && r.left === 0, [r.acid, r.on, r.foe]);
  }
  const d = await E(() => { const o = {}, H = LF.H; use({ 'strider.lifeOn': true }); { const G = again(); wall('b', 200, H * 0.3); send('p', 200, H * 0.7); till(() => G.fungi.length, 20); LF.step(20); o.mid = [G.fungi.length, area(1)]; LF.step(LF.CARDS.strider.seedLife); o.end = [G.fungi.length, area(1)]; }
    use({}); { const G = again(); wall('b', 200, H * 0.3); send('p', 200, H * 0.7); till(() => G.fungi.length, 20); LF.step(12); const m = G.fungi[0]; o.was = area(1); let n = 0; while (G.fungi.includes(m) && m.st !== 'gone' && n++ < 30) { free(); LF.shoot('b', m.x, m.y - 90); LF.step(1.2); } o.shots = n; LF.step(25); o.dead = [G.fungi.filter(q => q === m && q.st !== 'gone').length, area(1)]; } return o; });
  check('its time up, the spore withers and its mycelium with it', d.mid[0] === 1 && d.mid[1] > 20 && d.end[0] === 0 && d.end[1] < d.mid[1] * 0.2, d);
  check('the other side can shoot the spore, and the mycelium dies back', d.shots < 30 && d.dead[0] === 0 && d.dead[1] < d.was * 0.3, d);
}
// ---------- 2. its settings ----------
if (want(2)) {
  const r = await E(() => { const H = LF.H, o = {}, go = (set, f) => { use(set); const G = again(); wall('b', 200, H * 0.3); const c = send('p', 200, H * 0.72); till(() => !G.b.walls.length, 30); const v = f(G, c); use({}); return v; };
    o.noSpore = go({ 'strider.spore': false }, G => { LF.step(5); return [G.fungi.length, area(1)]; });
    o.spent = go({ 'strider.goesOn': false }, (G, c) => { LF.step(0.3); return [G.crawlers.length, G.fungi.length]; });
    o.goes = go({}, (G, c) => { LF.step(0.3); return [G.crawlers.length, G.fungi.length]; });
    o.reach = [8, 30].map(v => go({ 'strider.seedReach': v, 'strider.seedGrow': 0.05 }, G => { LF.step(16); const m = G.fungi[0]; return +(far(m.x, m.y, 1) / H).toFixed(3); }));
    o.feed = [1, 6].map(v => { use({ 'strider.feed': v }); const G = again(); wall('b', 200, H * 0.3); const c = send('p', 200, H * 0.6); till(() => c.st === 'feed', 20); const t = till(() => !G.b.walls.length, 30); use({}); return t; });
    o.two = (() => { const G = again(); wall('b', 200, H * 0.42); wall('b', 200, H * 0.2); send('p', 200, H * 0.75); till(() => !G.b.walls.length, 40); return [G.b.walls.length, G.fungi.filter(m => m.spore).length]; })();
    o.lv = [1, 3].map(lv => LF.CARDS.strider.hp[lv - 1]); o.lab = LFBalance.ids().includes('strider'); o.keys = ['hp', 'hit', 'cd', 'speed', 'feed', 'goesOn', 'spore', 'seedHp', 'seedLife', 'seedGrow', 'seedReach', 'home'].filter(k => !LFBalance.statOf('strider.' + k)); return o; });
  check('spore off: it only eats', r.noSpore[0] === 0 && r.noSpore[1] === 0, r.noSpore);
  check('walking on off: the first wall is its last', r.spent[0] === 0 && r.spent[1] === 1 && r.goes[0] === 1, [r.spent, r.goes]);
  check('how far it spreads is a setting', r.reach[0] <= 0.10 && r.reach[1] > r.reach[0] + 0.05, r.reach);
  check('how long it eats is a setting', Math.abs(r.feed[0] - 1) < 0.3 && Math.abs(r.feed[1] - 6) < 0.6, r.feed);
  check('two walls in its way: two spores', r.two[0] === 0 && r.two[1] === 2, r.two);
  check('all of it is in the Balance Lab', r.lab && !r.keys.length, r.keys);
}
// ---------- 3. with no wall, and against other things ----------
if (want(3)) {
  const r = await E(() => { const H = LF.H, o = {};
    { const G = again(); send('p', 200, H * 0.72); LF.step(20); o.none = [50000 - G.b.hp, G.fungi.length, G.crawlers.length]; }
    { const G = again(), c = send('p', 200, H * 0.62), hp = c.hp; let n = 0; while (G.crawlers.includes(c) && n++ < 12) { free(); LF.shoot('b', c.x, H * 0.3); LF.step(1); } o.shot = [n, hp, G.crawlers.length, 50000 - G.b.hp, G.fungi.length]; }
    { const G = again(), m = put('b', 'mirror', 200, H * 0.4), hp = m.hp; send('p', 200, H * 0.7); LF.step(18); o.mirror = [G.mirrors.length, hp, m.hp, 50000 - G.b.hp]; }
    { const G = again(), cell = put('b', 'battery', 200, H * 0.35); send('p', 200, H * 0.7); LF.step(18); o.cell = [G.cells.length, 50000 - G.b.hp]; }
    { const G = again(); wall('b', 200, H * 0.3); free(); LF.crawl('p', 200, H * 0.72); LF.step(25); o.crawler = [G.b.walls.length, G.fungi.length]; }
    { const G = again(); wall('p', 200, H * 0.5); const c = send('p', 200, H * 0.72); LF.step(12); o.own = [G.p.walls.length, G.fungi.length]; }
    return o; });
  check('no wall: it runs to their end, hurts them once, leaves nothing', r.none[0] > 0 && r.none[1] === 0 && r.none[2] === 0, r.none);
  check('stars break it on the way', r.shot[2] === 0 && r.shot[3] === 0 && r.shot[4] === 0, r.shot);
  check('it eats walls only: a mirror and a battery are left standing, and it gets past', r.mirror[0] === 1 && r.mirror[1] === r.mirror[2] && r.mirror[3] > 0 && r.cell[0] === 1 && r.cell[1] > 0, [r.mirror, r.cell]);
  check('your own wall is not food', r.own[0] === 1 && r.own[1] === 0, r.own);
  check('the Acid Crawler still eats as it did, and leaves no spore', r.crawler[0] === 0 && r.crawler[1] === 0, r.crawler);
}
// ---------- 4. a finger, the bot, a save ----------
if (want(4)) {
  const page = A.page, cdp = await page.context().newCDPSession(page), touch = async pts => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  await E(() => { LF.showScr('arena'); const G = again(); wall('b', 200, LF.H * 0.3); LF.G.p.lv.strider = 1; LF.strider('p', 200, LF.H * 0.7, null); free(); LF.step(0.6); LF.manual(false); });
  const p = await E(() => { const c = LF.G.crawlers[0]; return { st: c.st, at: (q => [q.x, q.y])(LF.toScreen(c.x, c.y)), u: (q => [q.x, q.y])(LF.toScreen(c.x + 10, c.y - 90)) }; });
  { const q = k => [p.at[0] + (p.u[0] - p.at[0]) * k, p.at[1] + (p.u[1] - p.at[1]) * k]; await touch([q(0), q(0.2), q(0.45), q(0.7), q(1)]); await page.waitForTimeout(250); const st = await E(() => LF.G.crawlers[0] && [LF.G.crawlers[0].st, LF.G.crawlers[0].uy]); check('it waits, and a swipe from it sends it', p.st === 'idle' && st && st[0] === 'crawl' && st[1] < 0, [p, st]); }
  const b = await E(() => { let cast = 0, ate = 0; for (let i = 0; i < 4; i++) { LF.reset(30 + i); LF.manual(true); const G = LF.G; G.wait = 0; G.gate = 0; G.phase = 'play'; for (const f of [G.p, G.b]) f.hp = f.max = 90000; LF.bot(true); G.bot.deck = Object.assign({}, ...Object.keys(G.bot.deck || {}).map(k => ({ [k]: false })), { strider: true }); for (let t = 0; t < 45; t++) { if (!G.p.walls.length) { G.p.slots = G.p.slots.map(() => null); LF.castWall('p', 'wall', 200, LF.H * 0.68); } LF.step(1); } cast += G.log.filter(e => e.type === 'botcast' && e.kind === 'strider').length; ate += G.log.filter(e => e.type === 'ate' && e.own === 'b').length; } LF.bot(false); return { cast, ate }; });
  check('the bot sends it at your walls, and it eats them', b.cast > 0 && b.ate > 0, b);
  await page.evaluate(() => { LF.ob.own.strider = 1; LF.ob.bp.strider = 1; LF.ob.lvl.strider = 4; if (window.LFSave && LFSave.persist) LFSave.persist(); }); await page.waitForTimeout(300); await page.reload(); await page.waitForFunction(() => window.LF && LF.G); check('it is still yours after the game is opened again', await E(() => LF.ob.own.strider === 1 && LF.ob.lvl.strider === 4), await E(() => [LF.ob.own.strider, LF.ob.lvl.strider]));
}
check('no page errors', !A.errors.length, A.errors);
// ---------- 5. how it looks: its own model in the 3D arena, and its spore's ----------
if (want(5)) {
  const B = await open(true); await B.E(() => { LF.showScr('arena'); again(); }); await B.page.waitForFunction(() => LF.arena3d().on && LFArena3D.has('strider') && LFArena3D.has('spore'), null, { timeout: 60000 });
  const r = await B.E(() => { const G = again(), H = LF.H, o = {}, ms = () => LF.things3d().map(e => e.m); wall('b', 200, H * 0.3); const c = send('p', 200, H * 0.7); LF.step(0.6); o.run = ms(); till(() => c.st === 'feed', 20); LF.step(1.5); const w = G.b.walls[0]; o.dry = [w.bites.length, w.bites.every(b => b.dry)]; till(() => G.fungi.length, 20); LF.step(1); o.after = ms(); o.tags = LF.tags().map(t => [t.kind, t.lv]); return o; });
  await B.page.waitForTimeout(300); if (SHOTS) await B.page.screenshot({ path: path.join(SHOTS, 'strider.png') });
  check('the strider is drawn with its own model, not the crawler\'s', r.run.filter(m => m === 'strider').length === 1 && !r.run.includes('crawler') && !r.run.includes('egg'), r.run);
  check('its bites are broken rock, with no acid in them', r.dry[0] > 3 && r.dry[1], r.dry);
  check('its spore is drawn as a spore, not a Foxfire Fungus', r.after.includes('spore') && !r.after.includes('fungus'), r.after);
  // how it runs (the owner, 2026-12-30: "He looks really janky", "I was imagining he'd be a smaller guy"): a foot that is down stays where it was put, and it is a small thing
  const run = await B.E(async () => { const G = again(), H = LF.H, c = send('p', 90, H * 0.75, 1, [0.6, -0.8]), at = [null, null], slides = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); let steps = 0, up = 0, tall = 0;
    for (let i = 0; i < 100 && G.crawlers.includes(c); i++) { LF.step(1 / 60); await frame(); const f = LFArena3D.feet(c); if (!f) continue; const e = LF.things3d().find(e => e.m === 'strider'); tall = Math.max(tall, e ? e.s : 0);
      f.forEach((q, k) => { if (!q[3]) { if (at[k]) slides.push(+at[k][2].toFixed(2)); at[k] = null; up = Math.max(up, q[2]); return; } if (!at[k]) { at[k] = [q[0], q[1], 0]; steps++; } at[k][2] = Math.max(at[k][2], Math.hypot(q[0] - at[k][0], q[1] - at[k][1])); }); }
    return { steps, slides, up: +up.toFixed(1), tall, want: LF.CARDS.strider.tall }; });
  check('it steps, and a foot that is down stays on its spot', run.steps >= 6 && run.up > 1 && Math.max(...run.slides) < 1, run);
  // on the field (the owner, 2026-12-30: "On the top view, you shouldn't really see his face. Animate him as if he is actually on the playing field"): it stands up straight, and faces the way it goes
  const st = await B.E(async () => { const o = {}, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); for (const [n, own, x, y, u] of [['up', 'p', 200, 0.75, [0, -1]], ['down', 'b', 200, 0.25, [0, 1]], ['side', 'p', 90, 0.7, [0.8, -0.6]]]) { const G = again(), c = send(own, x, LF.H * y, 1, u); let lean = 0, off = 0; for (let i = 0; i < 50; i++) { LF.step(1 / 60); await frame(); const q = LFArena3D.stance(c); if (!q || i < 25) continue; lean = Math.max(lean, q.lean); off = Math.max(off, Math.acos(Math.min(1, q.face[0] * u[0] + q.face[1] * u[1]))); } o[n] = [+lean.toFixed(2), +off.toFixed(2)]; } return o; });
  check('it stands up on the field and faces the way it goes', Object.values(st).every(q => q[0] > 0 && q[0] < 0.45 && q[1] < 0.4), st);
  check('it stands as tall as its setting says: a small one', run.tall === run.want && run.want <= 34, [run.tall, run.want]);
  check('no page errors in 3D', !B.errors.length, B.errors);
}
// ---------- 6. a duel: both phones see the same ----------
if (want(6)) {
  const K6 = v => Object.fromEntries(['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo', 'strider'].map(k => [k, v])), OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: K6(0), lvl: K6(1), own: K6(1), bp: K6(1) };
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

  const host = await phone(OB, { peer: true, query: '?a3' });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.page.evaluate( () => LF.link.code), guest = await phone(OB, { peer: true, query: '?a3&duel=' + code });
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn, arg) => t.page.waitForFunction(fn, arg, { timeout: 8000, polling: 40 }).then(() => true, () => false);
    const free = () => at(host, () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); }).then(() => at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }));
    const pages = [host, guest];
    await at(host, () => LF.bot(false));
    for (const [who, me, own] of [[host, 'host', 'p'], [guest, 'guest', 'b']]) {
      const other = who === host ? guest : host;
      await at(host, () => { const G = LF.G; for (const a of ['crawlers', 'fungi', 'shots']) G[a].length = 0; G.p.walls.length = G.b.walls.length = 0; for (const f of [G.p, G.b]) f.hp = f.max; }); await sleep(400); await free();
      await at(host, s => LF.castWall(s === 'p' ? 'b' : 'p', 'wall', 200, LF.H * (s === 'p' ? 0.36 : 0.64)), own); await sleep(1500); await free();
      await at(who, () => LF.cast('p', 'strider', 200, LF.H * 0.62)); check(`the ${me}'s strider stands on both phones, as a strider`, (await Promise.all([until(who, () => LF.G.crawlers.some(c => c.own === 'p' && c.el === 'strider' && c.st === 'idle')), until(other, () => LF.G.crawlers.some(c => c.own === 'b' && c.el === 'strider'))])).every(Boolean)); await sleep(500);
      const land = t => at(t, () => [1, 2].map(i => { let n = 0; if (LF.myc) for (let x = 4; x < 400; x += 8) for (let y = 4; y < LF.H; y += 8) if (LFMyc.at(LF.myc, x, y) === i) n++; return n; })), was = await Promise.all([who, other].map(land));   // (what the last one's left is still dying back)
      await at(who, () => LF.sendCrawl('p', 0, -1)); check(`...sent, it eats the wall on both`, (await Promise.all(pages.map(t => t.page.waitForFunction(() => !LF.G.p.walls.length && !LF.G.b.walls.length, null, { timeout: 20000 }).then(() => true, () => false)))).every(Boolean));
      const sp = await Promise.all([until(who, () => LF.G.fungi.some(m => m.own === 'p' && m.spore)), until(other, () => LF.G.fungi.some(m => m.own === 'b' && m.spore))]); await sleep(5000);
      const got = await Promise.all([who, other].map(t => at(t, () => ({ m: LF.G.fungi.map(m => [m.own, m.spore, Math.round(m.hp / m.max * 100)]), a: [1, 2].map(i => { let n = 0; if (LF.myc) for (let x = 4; x < 400; x += 8) for (let y = 4; y < LF.H; y += 8) if (LFMyc.at(LF.myc, x, y) === i) n++; return n; }) }))));
      check(`...its spore is on both, with the same health`, sp.every(Boolean) && got.every(g => g.m.length === 1) && Math.abs(got[0].m[0][2] - got[1].m[0][2]) < 3, got.map(g => g.m));   // (a guest holds everything's health as a share of 100)
      check(`...and its mycelium spreads on both`, got[0].a[0] > was[0][0] + 8 && got[0].a[1] <= was[0][1] && got[1].a[1] > was[1][1] + 8 && got[1].a[0] <= was[1][0], [was, got.map(g => g.a)]);
      if (SHOTS) for (const t of pages) await t.page.screenshot({ path: path.join(SHOTS, `strider-duel-${me}s-on-${t === host ? 'host' : 'guest'}.png`) });
    }
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
