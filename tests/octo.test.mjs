// Headless checks for the Mimic Octopus (the owner, 2026-12-22: a radius; a swipe sends an arm to something in it, which it puts in its mouth; that comes out at half health and half
// damage, and the octopus makes a copy of it; its cooldown waits until it has copied, and is half of the copied card's).
// What it can take, the halves and the copy, its cooldown, being broken, its settings, a finger, the bot, a duel, how it looks. Chrome headless shell, no windows.
// Usage: node tests/octo.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
  await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); const K = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo'], all = v => Object.fromEntries(K.map(k => [k, v]));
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
    window.octo = (s = 'p', x = 200, y = LF.H * 0.7) => { free(); LF.cast(s, 'octo', x, y); return LF.G.octos[LF.G.octos.length - 1]; };
    window.at = (o, q) => LF.octoAim(o.own, (q.x != null ? q.x : (q.x1 + q.x2) / 2) - o.x, q.y - o.y, o);
    window.till = (f, max = 8) => { let n = 0; while (!f() && n++ < max * 60) LF.step(1 / 60); return +(n / 60).toFixed(2); };
    window.logs = t => LF.G.log.filter(e => e.type === t);
    window.slot = (s = 'p') => { const o = LF.G[s].slots.find(e => e && e.card === 'octo'); return o && { t: +o.t.toFixed(2), dur: +o.dur.toFixed(2), wait: !!o.wait }; };
  });
  return { page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
};
const A = await open(false), { E } = A;

// ---------- 1. everything it can copy: half of what it was, twice; both sides' ----------
if (want(1)) {
  const r = await E(() => {
    const out = {}, H = LF.H, Ks = LF.octoCards ? LF.octoCards() : ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'disco'];
    use({ 'springtail.myc': false });
    for (const k of Ks) for (const own of ['p', 'b']) {
      const G = again(), y = own === 'p' ? H * 0.6 : H * 0.42, q = put(own, k, 200, y, 2);
      if (!q) { out[k + own] = { none: true }; continue; }
      LF.step(k === 'wall' || k === 'tree' ? 1.2 : 0.8);
      const o = octo('p', 200, own === 'p' ? H * 0.8 : H * 0.62), hp0 = q.hp, dmg0 = q.dmg, was = new Set(all().map(e => e.q)), ok = at(o, q), st = [];
      let inMouth = null; const t = till(() => { if (st[st.length - 1] !== o.st) st.push(o.st); if (o.st === 'chew' && inMouth == null) inMouth = !all().some(e => e.q === q) || k === 'fungus'; return o.st === 'gone'; });
      const c = all().filter(e => !was.has(e.q)), back = all().some(e => e.q === q);
      out[k + own] = { ok, t, st: st.join(), inMouth, back, own: q.own, hp0, hp: q.hp, dmg0, dmg: q.dmg, n: c.length, c: c[0] && { k: c[0].k, own: c[0].q.own, hp: c[0].q.hp, dmg: c[0].q.dmg, lv: c[0].q.lv, y: Math.round(c[0].q.y), x: Math.round(c[0].q.x1 != null ? (c[0].q.x1 + c[0].q.x2) / 2 : c[0].q.x || 0) }, ox: Math.round(o.x), oy: Math.round(o.y), left: G.octos.length };
    }
    use({}); return out;
  });
  const e = await E(() => { const o = {}, H = LF.H, C = LF.CARDS.elytra;
    { const G = again(), m = put('b', 'mirror', 200, H * 0.44); put('b', 'elytra', 200, H * 0.44); LF.step(1); const s = G.elys[0], c = octo('p', 200, H * 0.62); s.x = m.x; s.y = m.y; o.near = Math.hypot(m.x - c.x, m.y - c.y) < c.r; o.under = LF.octoPick(c, m.x - c.x, (m.y - c.y) / Math.abs(m.y - c.y)); o.under = o.under && o.under.k; s.own = 'p'; const q = LF.octoPick(c, 0, -1); o.bare = q && q.q === m; s.own = 'b'; }
    { const G = again(), c = octo('p', 200, H * 0.75); put('p', 'elytra', 200, H * 0.75); LF.step(1); const s = G.elys[0]; s.x = c.x; s.y = c.y; const d = put('b', 'spear', 200, H * 0.4); const hp0 = c.hp, sh0 = s.hp; LF.octoHurt(c, d); o.hit = { hp0, hp: c.hp, sh0, sh: s.hp }; }
    { const G = again(), d = put('p', 'spear', 200, H * 0.62), s = (put('p', 'elytra', 200, H * 0.62), G.elys[0]); LF.step(0.8); s.on = d; const c = octo('p', 200, H * 0.8); let took = 0; for (let i = 0; i < 24; i++) { const p = LF.octoPick(c, Math.cos(i / 24 * 6.283), Math.sin(i / 24 * 6.283)); if (p && p.k === 'elytra') took++; } o.worn = took; s.on = null; for (let i = 0; i < 24; i++) { const p = LF.octoPick(c, Math.cos(i / 24 * 6.283), Math.sin(i / 24 * 6.283)); if (p && p.k === 'elytra') took++; } o.loose = took; }
    return o; });
  check('the other side\'s shield keeps its arm out; without one it could reach in', e.near && e.under !== 'mirror' && e.bare, e);
  check('its own side\'s shield takes a hit for it', e.hit.hp === e.hit.hp0 && e.hit.sh < e.hit.sh0, e.hit);
  check('a shield something wears stays on it; one that lies there can be copied', e.worn === 0 && e.loose > 0, e);
  const grows = { fungus: 1, tree: 1 };   // (these heal, or grow, as time goes by)
  const near = (a, b, e = 0.06) => a == null || b == null || Math.abs(a - b) <= Math.max(1, b * e);
  const off = Object.entries(r).filter(([k, v]) => v.n === 1 && Math.hypot(v.c.x - v.ox, v.c.y - v.oy) > 2).map(([k, v]) => [k, v.c.x - v.ox, v.c.y - v.oy]);
  check('the copy stands where the octopus stood, whatever it is (the owner, 2026-12-22)', !off.length, off);
  for (const [k, v] of Object.entries(r)) { const card = k.slice(0, -1), thrown = ['spear', 'ball', 'puffs', 'slime', 'crayon', 'springtail', 'bunny'].includes(card) && v.dmg0 != null, e = grows[card] ? 0.25 : 0.06;
    if (card === 'tree' && k.endsWith('p')) { check('your own tree: a side has one Tree Wall, so it leaves yours be', v.ok === false && v.n === 0, v); continue; }
    check(`${card} (${k.endsWith('p') ? 'yours' : 'theirs'}): in its mouth, back at half, and one like it on your side`, v.ok && v.inMouth && v.back && v.n === 1 && v.c.k === card && v.c.own === 'p' && v.own === k.slice(-1) && near(v.hp, v.hp0 / 2, e) && near(v.c.hp, v.hp, e) && (!thrown || near(v.dmg, v.dmg0 / 2) && near(v.c.dmg, v.dmg)) && v.left === 0, v); }
}

// ---------- 2. its reach and its cooldown ----------
if (want(2)) {
  const r = await E(() => {
    const o = {}, H = LF.H;
    { again(); const w = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8); const a = slot(); LF.step(5); const b = slot(); at(c, w); LF.step(0.5); const mid = slot(); till(() => c.st === 'made' || c.st === 'gone'); const d = slot(); LF.step(1); o.cd = { a, b, mid, d, later: slot(), mirror: LF.cdOf('mirror') }; }
    { again(); const c = octo('p', 200, H * 0.8); LF.step(2); const a = slot(); c.hp = 0; c.st = 'gone'; LF.step(0.1); o.lost = { a, b: slot(), own: LF.cdOf('octo') }; }
    { again(); const far = put('p', 'mirror', 200, H * 0.54), c = octo('p', 200, H * 0.93); const no = at(c, far); o.far = { d: Math.round(c.y - far.y), r: c.r, no, st: c.st, wait: slot().wait }; }
    { again(); const l = put('p', 'mirror', 100, H * 0.68), m = put('p', 'battery', 300, H * 0.68), c = octo('p', 200, H * 0.8); const e = LF.octoPick(c, 0.75, -0.65), f = LF.octoPick(c, -0.75, -0.65), g = LF.octoPick(c, 0, 1); o.aim = { right: e && e.k, left: f && f.k, none: g }; }
    { again(); const a = octo('p', 200, H * 0.8), b = octo('p', 200, H * 0.68); o.self = at(a, b); }
    { use({ 'octo.wait': false }); again(); const w = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8), a = slot(); at(c, w); till(() => c.st === 'gone'); o.off = { a, b: slot() }; use({}); }
    { use({ 'octo.mine': false }); again(); const w = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8); o.mine = at(c, w); use({ 'octo.theirs': false }); again(); const v = put('b', 'mirror', 200, H * 0.42), d = octo('p', 200, H * 0.6); o.theirs = at(d, v); use({}); }
    { use({ 'octo.spot': false }); again(); const w = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8); at(c, w); till(() => c.st === 'made'); const m = LF.G.mirrors.find(q => q !== w); o.front = m && Math.round(c.y - m.y); use({}); }
    { use({ 'octo.hpK': 1, 'octo.cdK': 1 }); again(); const w = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8), h = w.hp; at(c, w); till(() => c.st === 'made'); o.whole = { h, now: w.hp, s: slot(), m: LF.cdOf('mirror') }; use({}); }
    return o;
  });
  const n = (a, b) => Math.abs(a - b) < 0.1;
  check('its cooldown stands still while it waits, and while it chews', r.cd.a.wait && r.cd.b.wait && r.cd.b.t === r.cd.a.t && r.cd.mid.wait, r.cd);
  check('once it has copied, it is half of the copied card\'s, and runs', !r.cd.d.wait && n(r.cd.d.dur, r.cd.mirror / 2) && r.cd.later.t < r.cd.d.t, r.cd);
  check('one that is broken without copying anything has its own', r.lost.a.wait && !r.lost.b.wait && n(r.lost.b.dur, r.lost.own), r.lost);
  check('out of reach: it stays where it is, and still waits', r.far.d > r.far.r && !r.far.no && r.far.st === 'idle' && r.far.wait, r.far);
  check('a swipe picks what lies that way', r.aim.right === 'battery' && r.aim.left === 'mirror' && !r.aim.none, r.aim);
  check('an octopus does not copy an octopus', !r.self, r.self);
  check('the setting off: the copy stands in front of it, as before', r.front > 35, r.front);
  check('settings: its own cooldown at once; not your own things; not theirs; whole, at the full cooldown', !r.off.a.wait && r.off.b.dur === r.off.a.dur && !r.mine && !r.theirs && n(r.whole.now, r.whole.h) && n(r.whole.s.dur, r.whole.m), r);
}

// ---------- 3. in flight, broken with its mouth full, eaten, zapped ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, H = LF.H;
    { const G = again(), c = octo('p', 200, H * 0.75); LF.step(0.5); free(); LF.ball('b', 200, H * 0.3); const d = G.shots[0], dmg = d.dmg; till(() => H * 0.75 - d.y < 150, 3); const ok = at(c, d); till(() => c.st === 'gone' || c.st === 'idle'); const k = G.shots.find(s => s.own === 'p'); o.fly = { ok, took: logs('octotake').length, dmg, now: d.dmg, copy: k && { dmg: k.dmg, st: k.staged } }; if (k) { const hp = k.hp; o.fly.at = [k.x - c.x, k.y - c.y].map(Math.round); const past = till(() => d.y > k.y + 25 || !G.shots.includes(d), 3); o.fly.past = { flew: G.shots.includes(d) && d.y > k.y + 25, copy: G.shots.includes(k) && k.hp === hp, past }; } }
    { const G = again(), m = put('b', 'mirror', 200, H * 0.42), c = octo('p', 200, H * 0.6), hp = m.hp; at(c, m); till(() => c.st === 'chew'); const gone = !G.mirrors.includes(m); const keep = G.p.slots.slice(); c.hp = 1; LF.shoot('b', c.x, H * 0.4); G.p.slots = keep; till(() => !G.octos.length, 3); LF.step(0.05); o.dies = { gone, back: G.mirrors.includes(m), hp, now: m.hp, n: G.mirrors.length, s: slot() }; }
    { const G = again(), c = octo('p', 200, H * 0.7), hp = c.hp; LF.step(0.5); free(); LF.shoot('b', 200, H * 0.4); const d = G.shots[0].dmg; till(() => c.hp < hp, 4); o.hit = { hp, now: c.hp, d }; }
    { const G = again(), c = octo('b', 200, H * 0.4); LF.step(0.5); const f = put('p', 'frog', 200, H * 0.56); LF.step(0.6); LF.lick('p', 0, -1); LF.step(1.5); o.eaten = { left: G.octos.length, st: f.st }; }
    { const G = again(), m = put('p', 'mirror', 200, H * 0.6), c = octo('p', 200, H * 0.8); at(c, m); LF.step(0.02); G.mirrors.length = 0; till(() => c.st === 'idle', 2); o.missed = { st: c.st, wait: slot().wait, staged: c.staged }; }
    return o;
  });
  check('a bomb of theirs, snatched out of the air: half, and one like it for you, waiting to be thrown', r.fly.ok && r.fly.took === 1 && Math.abs(r.fly.now - r.fly.dmg / 2) < 1 && r.fly.copy && Math.abs(r.fly.copy.dmg - r.fly.now) < 1 && r.fly.copy.st, r.fly);
  check('...in the octopus\'s place, and theirs flies on past it, not into it', r.fly.at && Math.hypot(...r.fly.at) < 2 && r.fly.past.flew && r.fly.past.copy, r.fly);
  check('broken with its mouth full: the thing is back, unhurt, not copied, and its own cooldown runs', r.dies.gone && r.dies.back && r.dies.hp === r.dies.now && r.dies.n === 1 && !r.dies.s.wait, r.dies);
  check('a star costs it health', Math.abs(r.hit.hp - r.hit.d - r.hit.now) < 1.5, r.hit);
  check('a croaker can eat one', r.eaten.left === 0, r.eaten);
  check('the thing gone before its arm gets there: it draws back and waits on', r.missed.st === 'idle' && r.missed.wait && r.missed.staged, r.missed);
}

// ---------- 4. by hand, and the bot ----------
if (want(4)) {
  const r = await E(async () => {
    const o = {}, H = LF.H;
    { again(); LF.step(0.3); const cv = document.getElementById('game') || document.querySelector('canvas'); o.read = LFStrokes.read([Array.from({ length: 60 }, (_, i) => { const a = i / 59 * 6.2832; return { x: 200 + 45 * Math.sin(a) ** 3, y: 600 - 40 * (0.81 * Math.cos(a) - 0.31 * Math.cos(2 * a) - 0.125 * Math.cos(3 * a) - 0.0625 * Math.cos(4 * a)) }; })]).card; }
    const runs = []; for (let s = 0; s < 6; s++) {
      LF.reset(20 + s); LF.manual(true); const G = LF.G; G.wait = 0; G.gate = 0; G.phase = 'play'; for (const f of [G.p, G.b]) f.hp = f.max = 90000; LF.bot(true); G.bot.deck = Object.assign({}, ...Object.keys(G.bot.deck || {}).map(k => ({ [k]: false })), { octo: true, crawler: true, mirror: true }); G.b.lv.octo = 1;
      for (let i = 0; i < 60; i++) { LF.step(1); G.p.hp = 90000; }
      runs.push({ made: logs('octo').filter(e => e.own === 'b').length, got: logs('octocopy').filter(e => e.own === 'b').map(e => e.what) });
    }
    o.runs = runs; return o;
  });
  check('a heart reads as the octopus', r.read === 'octo', r.read);
  check('the bot sets them down and has them copy things', r.runs.reduce((n, e) => n + e.made, 0) >= 4 && r.runs.reduce((n, e) => n + e.got.length, 0) >= 3, r.runs);
}
check('no errors on the page', !A.errors.length, A.errors.slice(0, 4));

// ---------- 5. how it looks ----------
if (want(5)) {
  const B = await open(true), P = B.page;
  await B.E(() => { LF.showScr('arena'); again(); });
  await P.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await P.waitForFunction(() => LFArena3D.has('octo') && LFArena3D.info().warmed, null, { timeout: 60000 });
  await B.E(() => { window.L = again(); window.las = put('b', 'laser', 230, LF.H * 0.42); window.o1 = octo('p', 190, LF.H * 0.62); LF.step(0.8); });
  const st = {};
  for (const [n, f] of Object.entries({ wait: () => {}, reach: () => { at(o1, las); LF.step(0.12); }, pull: () => { till(() => o1.st === 'pull'); LF.step(0.2); }, chew: () => { till(() => o1.st === 'chew'); LF.step(0.3); }, out: () => { till(() => o1.st === 'spit'); LF.step(0.2); }, copy: () => { till(() => o1.st === 'made'); LF.step(0.1); } })) {
    st[n] = await B.E(new Function(`return (${f})(), LF.G.octos.map(o => o.st).join()`)); await P.waitForTimeout(250); if (SHOTS) await P.screenshot({ path: path.join(SHOTS, `octo-${n}.png`) });
  }
  check('drawn in 3D at every step', st.wait === 'idle' && st.reach === 'reach' && st.pull === 'pull' && st.chew === 'chew' && st.out === 'spit', st);
  check('no errors on the page in 3D', !B.errors.length, B.errors.slice(0, 4));
}
// ---------- 7. a crawler it copies comes out hatched: seen at once, with no egg and no egg's sound (2026-12-22: it was left in an egg that was never there, so it walked and bit unseen) ----------
if (want(7)) {
  const B = await open(true), P = B.page;
  await B.E(() => { LF.showScr('arena'); again(); });
  await P.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await P.waitForFunction(() => LFArena3D.has('octo') && LFArena3D.has('crawler') && LFArena3D.info().warmed, null, { timeout: 60000 });
  await B.E(() => { LF.moments().mute(false); }); await P.waitForFunction(() => LF.sounds().hatch, null, { timeout: 15000 });
  const drawn = () => B.E(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  for (const own of ['b', 'p']) {
    const r = await B.E(async own => {
      const G = again(), H = LF.H, q = put(own, 'crawler', 200, H * (own === 'p' ? 0.6 : 0.42)), egg = LF.G.eggs[0], shown = c => LF.things3d().filter(t => t.m === 'crawler' && t.key === c).length;
      const o = { inEgg: [G.eggs.length, shown(q)] }; LF.step(3.2); o.hatched = [G.eggs.length, shown(q)];
      const c = octo('p', 200, H * (own === 'p' ? 0.8 : 0.62)); LF.step(0.6); o.ate = at(c, q); till(() => c.st === 'spit');
      const S = LF.moments().SMP.hatch, n0 = S.n, mine = LF.makeOne(G.p, 'crawler', 80, H * 0.9) && G.crawlers.find(e => e.x < 100), laid = G.eggs[0];   // another, still in its own egg as the copy is made
      till(() => c.st === 'made', 3); const copy = window.copy = G.crawlers.find(e => e.copy);
      o.copy = copy && { own: copy.own, hatch: LF.hatchOf(copy), seen: shown(copy), at: [Math.round(copy.x - c.x), Math.round(copy.y - c.y)] }; o.eggs = G.eggs.length;
      o.snd = { mine: S.n > n0 }; const its = S.last; await new Promise(f => setTimeout(f, 900)); o.snd.over = S.last !== its;   // (a hatching sound lasts 2.5 s: one cut off is over long before)
      o.other = { kept: G.eggs[0] === laid, its: laid && laid.c === mine, hid: shown(mine) === 0, t: laid && +laid.t.toFixed(2) };
      LF.step(LF.HATCH + 0.1); o.later = { other: shown(mine), copy: shown(copy), eggs: G.eggs.length };
      return o;
    }, own);
    const who = own === 'p' ? 'yours' : 'theirs'; await drawn(); if (SHOTS) await P.screenshot({ path: path.join(SHOTS, `octo-crawler-${who}.png`) });
    r.walks = await B.E(() => { const G = LF.G, y0 = copy.y; for (const c of G.crawlers) if (c !== copy) c.st = 'gone'; LF.step(0.1); LF.sendCrawl('p', 0, -1); LF.step(0.8); return { by: Math.round(y0 - copy.y), seen: LF.things3d().filter(t => t.m === 'crawler' && t.key === copy).length }; });   // (the others off the board: a swipe sends the newest)
    check(`a crawler of ${who}, copied: the copy is seen as soon as it is made, out of no egg`, r.ate && r.copy && r.copy.own === 'p' && r.copy.hatch === null && r.copy.seen === 1, r);
    check('...and still is, waiting and walking', r.later.copy === 1 && r.walks.seen === 1 && r.walks.by > 15, [r.later, r.walks]);
    check('...without the sound of an egg hatching', r.snd.mine && r.snd.over, r.snd);
    check('...one drawn by hand hatches out of its egg as ever, whatever the octopus does', r.inEgg.join() === '1,0' && r.hatched.join() === '0,1' && r.eggs === 1 && r.other.kept && r.other.its && r.other.hid && r.later.other === 1, r);
  }
  check('no errors on the page with a copied crawler', !B.errors.length, B.errors.slice(0, 4));
}
// ---------- 6. a live duel: the guest's phone sees the host's springtail, and its own ----------
if (want(6)) {
  const K6 = v => Object.fromEntries(['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo'].map(k => [k, v])), OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: K6(0), lvl: K6(1), own: K6(1), bp: K6(1) };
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
    const slot = t => at(t, () => { const o = LF.G.p.slots.find(e => e && e.card === 'octo'); return o && { t: o.t, dur: o.dur, wait: !!o.wait }; });
    const pages = [host, guest];
    await at(host, () => LF.bot(false)); await Promise.all(pages.map(t => at(t, () => { window.seen = []; const f = () => { const o = LF.G.octos[0]; if (o && seen[seen.length - 1] !== o.st) seen.push(o.st); requestAnimationFrame(f); }; f(); })));
    // the host's, copying the guest's mirror
    await at(host, () => { LF.cast('b', 'mirror', 200, LF.H * 0.42); }); await free(); await at(host, () => { LF.cast('p', 'octo', 200, LF.H * 0.62); }); await sleep(700);
    check('the host\'s octopus waits on the guest\'s phone', await until(guest, () => LF.G.octos.length === 1 && LF.G.octos[0].own === 'b' && LF.G.octos[0].st === 'idle'));
    await at(host, () => LF.octoAim('p', 0, -1)); check('...its arm goes out there, takes your mirror off the board', await until(guest, () => LF.G.octos[0] && LF.G.octos[0].prey && !LF.G.mirrors.length));
    check('...and then there are two, at half: yours, and its copy', await until(guest, () => LF.G.mirrors.length === 2 && LF.G.mirrors.some(m => m.own === 'p') && LF.G.mirrors.some(m => m.own === 'b') && LF.G.mirrors.every(m => m.hp / m.max < 0.55)) && await until(guest, () => !LF.G.octos.length), await at(guest, () => LF.G.mirrors.map(m => [m.own, m.hp / m.max])));
    check('the guest saw every step of it', await at(guest, () => ['idle', 'reach', 'pull', 'chew', 'spit'].every(k => seen.includes(k))), await at(guest, () => seen));
    // the guest's own
    await at(host, () => { LF.G.mirrors.length = 0; seen.length = 0; }); await free(); await sleep(300); await at(guest, () => { seen.length = 0; }); await at(host, () => { LF.cast('p', 'battery', 200, LF.H * 0.6); }); await sleep(500); await free();
    check('the guest sets one down, on both phones', await at(guest, () => LF.cast('p', 'octo', 200, LF.H * 0.62)) !== false && await until(host, () => LF.G.octos.some(o => o.own === 'b')) && await until(guest, () => LF.G.octos.length === 1 && LF.G.octos[0].id > 0));
    const w0 = await slot(guest); await sleep(1200); const w1 = await slot(guest);
    check('...its cooldown standing still there', w0 && w1 && w0.wait && w1.wait && Math.abs(w0.t - w1.t) < 0.01, [w0, w1]);
    await at(guest, () => LF.octoAim('p', 0, -1)); check('...its swipe sends the arm out on the host\'s phone', await until(host, () => LF.G.octos.some(o => o.own === 'b' && o.st !== 'idle')));
    check('...the copy is the guest\'s, on both', await until(host, () => LF.G.cells.filter(c => c.own === 'b').length === 1 && LF.G.cells.length === 2) && await until(guest, () => LF.G.cells.some(c => c.own === 'p') && LF.G.cells.length === 2));
    await sleep(400); const w2 = await slot(guest), half = await at(guest, () => LF.cdOf('battery') / 2);
    check('...and its cooldown is half a battery\'s now, running', w2 && !w2.wait && Math.abs(w2.dur - half) < 0.2 && w2.t < w2.dur, [w2, half]);
    const st = await at(guest, () => seen.slice()); check('...with no step seen twice', new Set(st).size === st.length, st);
    // broken while it waits
    await sleep(600); await free(); await at(guest, () => LF.cast('p', 'octo', 200, LF.H * 0.7)); await until(host, () => LF.G.octos.some(o => o.own === 'b')); await sleep(400); await at(host, () => { const o = LF.G.octos.find(o => o.own === 'b'); LF.octoGone(o, 0); });
    check('broken without a copy: gone on the guest\'s phone, its own cooldown running', await until(guest, () => !LF.G.octos.length) && await until(guest, () => { const o = LF.G.p.slots.find(e => e && e.card === 'octo'); return o && !o.wait && Math.abs(o.dur - LF.cdOf('octo')) < 0.2; }), await slot(guest));
    // a crawler, copied by either: both phones draw it, out of no egg (2026-12-22: the host's own phone never did)
    const in3d = await Promise.all(pages.map(t => until(t, () => LF.arena3d().on && LFArena3D.has('octo') && LFArena3D.has('crawler')))); check('both phones are in the 3D arena', in3d.every(Boolean), in3d);
    for (const [who, own] of [[host, 'p'], [guest, 'b']]) {
      await at(host, () => { const G = LF.G; for (const a of ['crawlers', 'cells', 'octos', 'mirrors', 'eggs']) G[a].length = 0; }); await sleep(400); await free();
      await at(host, s => { LF.cast(s === 'p' ? 'b' : 'p', 'crawler', 200, LF.H * (s === 'p' ? 0.42 : 0.6)); }, own); await sleep(1600); await free();
      await at(who, () => LF.cast('p', 'octo', 200, LF.H * 0.62)); await until(host, s => LF.G.octos.some(o => o.own === s && o.st === 'idle'), own); await sleep(600); await at(who, () => LF.octoAim('p', 0, -1));
      const two = await Promise.all(pages.map(t => until(t, () => LF.G.crawlers.length === 2 && !LF.G.octos.length))); await sleep(200);
      const got = await Promise.all(pages.map(t => at(t, () => ({ on: LF.G.crawlers.map(c => c.own).sort().join(), drawn: LF.things3d().filter(e => e.m === 'crawler').length, hatch: LF.G.crawlers.map(c => LF.hatchOf(c)), eggs: LF.G.eggs.length }))));
      check(`a crawler copied by the ${who === host ? 'host' : 'guest'}'s octopus is drawn on both phones`, two.every(Boolean) && got.every(g => g.on === 'b,p' && g.drawn === 2 && !g.eggs), got);
      if (SHOTS) for (const t of pages) await t.page.screenshot({ path: path.join(SHOTS, `octo-duel-${who === host ? 'host' : 'guest'}-on-${t === host ? 'host' : 'guest'}.png`) });
    }
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
