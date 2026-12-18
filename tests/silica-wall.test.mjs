// Headless checks for the Silica Wall's recorded sounds and how it moves with them (WALLUP and WALLBREAK, made by
// tools/sound_embed.py). Raised, its sound starts and the floor rumbles over it, heaving on each thump, none of the rock showing;
// on the sound's crack (WALLCRACK s in) it breaks up through the crust and heaves about half its height out; then it grinds up a
// lurch at a time, one on each crunch in the sound, and is all the way up by the last. It blocks from the moment it is made: one
// struck while still under the floor breaks through at once, its sound jumping on to the crack. Smashed, it plays its break
// sound and its pieces come down on the sound's thuds, the heavy ones first. In a duel, the guest's wall (the host's copy of it)
// comes up from the moment the guest drew it, in step with the sound that started then. The rock is the Meshy "Sunlit Stone
// Rampart", repainted as the owner's picture of it: pale pink pebbled sandstone. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1);
    window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
    window.STEPS = (sec, until) => { for (let t = 0; t < sec; t += 1 / 60) { LF.step(1 / 60); if (until && until()) return true; } return false; };
    window.CLEAR = () => { const G = LF.G; G.hands = []; G.shots = []; G.crawlers = []; G.p.walls = []; G.b.walls = []; G.fx = []; FREE(); };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// a stand-in for PeerJS (as in rubber-hand.test.mjs): two headless phones joined through this script, so an invite-link duel runs for real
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
async function phone(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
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
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })); } }, DONE);
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G);
  await sleep(250);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

{
  const { context, page, errors, E } = await open();
  // ---------- 1. the sounds ----------
  const snd = await E(async () => {
    for (let i = 0; i < 200; i++) { const s = LF.sounds(); if (s.wallup && s.smash) break; await new Promise(r => setTimeout(r, 50)); }
    const one = b => b && { ch: b.numberOfChannels, dur: +b.duration.toFixed(2) }, s = LF.sounds();
    const hi = b => {                // when its crack comes: the first sharp jump in the high end
      const d = b.getChannelData(0), n = Math.round(b.sampleRate * 0.005), e = [];
      let prev = 0; for (let i = 0; i + n < d.length; i += n) { let a = 0; for (let j = i; j < i + n; j++) { const v = d[j] - prev; prev = d[j]; a += v * v; } e.push(Math.sqrt(a / n)); }
      for (let i = 8; i < e.length; i++) if (e[i] > 12 * Math.max(...e.slice(i - 8, i)) + 1e-4) return i * 0.005;
      return null;
    };
    return { up: one(s.wallup), smash: one(s.smash), crack: hi(s.wallup) };
  });
  const W = await E(() => LF.WALL);
  check('its coming-up sound decodes from the page: stereo, about 2.8 s', snd.up && snd.up.ch === 2 && Math.abs(snd.up.dur - 2.8) < 0.08, snd.up);
  check('its break sound decodes too: stereo, about 2.2 s', snd.smash && snd.smash.ch === 2 && Math.abs(snd.smash.dur - 2.2) < 0.08, snd.smash);
  check(`the crack in the coming-up sound is where the wall breaks through (WALLCRACK ${W.CRACK} s)`, snd.crack != null && Math.abs(snd.crack - W.CRACK) < 0.04, { crack: snd.crack, WALLCRACK: W.CRACK });
  const snds = () => E(() => LF.wallSnds);

  // ---------- 2. coming up ----------
  let a = await snds();
  const up = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G, W = LF.WALL; LF.castWall('p', 'wall', 200, H * 0.7); const w = G.p.walls[0], U = () => LF.wallLook(w).up, out = {made: !!w};
    let shook = 1e9, dustAt = []; const t0 = G.t;
    const ups = [];
    while (w.age < W.CRACK - 0.02) { LF.step(1 / 60); ups.push(U()); shook = Math.min(shook, G.shake); }
    out.pre = { max: Math.max(...ups), shook };
    STEPS(0.1); out.cracked = { up: U(), age: w.age };
    STEPS(1.0 - w.age); out.t1 = U();
    const lurch = [];               // how far each crunch lifts it, in the 0.07 s after it
    for (const t of W.LURCH) { STEPS(t - w.age); const u0 = U(); STEPS(0.07); lurch.push(+(U() - u0).toFixed(3)); }
    STEPS(2.45 - w.age); out.end = U(); STEPS(0.5); out.later = U();
    out.lurch = lurch;
    return out;
  });
  await sleep(150);
  let b = await snds();
  check('raising one plays its coming-up sound, once, from its start', b.up === a.up + 1 && b.upAt === 0 && b.smash === a.smash, { before: a, after: b });
  check('the floor trembles all through the rumble, and none of the rock shows yet', up.made && up.pre.max === 0 && up.pre.shook > 0.5, up.pre);
  check('on the crack it breaks through the crust and heaves a third of the way out within 0.1 s', up.cracked.up > 0.3, up.cracked);
  check('about 1 s in it is a little over half way up', up.t1 > 0.5 && up.t1 < 0.66, { t1: up.t1 });
  check('each crunch in the sound lifts it another step (grinding up a lurch at a time)', up.lurch.every(d => d > 0.02), up.lurch);
  check('it is all the way up as the sound dies away (2.45 s), and stays there', Math.abs(up.end - 1) < 0.01 && up.later === 1, { end: up.end, later: up.later });

  // ---------- 3. struck before it breaks through ----------
  a = await snds();
  const early = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G, W = LF.WALL; LF.castWall('p', 'wall', 200, H * 0.53); const w = G.p.walls[0], t0 = G.t; w.hp = w.max = 999; FREE();
    LF.shoot('b', 200, H * 0.46, 0, 1);
    const n0 = G.log.length, got = STEPS(1, () => G.log.slice(n0).some(e => e.type === 'block')), at = +(G.t - t0).toFixed(3);
    LF.step(1 / 60);
    return { got, at, age: w.age, up: LF.wallLook(w).up, crack: W.CRACK };
  });
  await sleep(150);
  b = await snds();
  check('a star into a wall still under the floor is blocked (it blocks from the moment it is made)', early.got && early.at < early.crack, early);
  check('...and the wall breaks through right then, not at its time', early.age >= early.crack && early.up > 0, early);
  check('...its sound jumping on to the crack', b.up === a.up + 2 && Math.abs(b.upAt + (early.crack - 0.02)) < 0.01, { before: a, after: b });

  // ---------- 4. smashed ----------
  await page.waitForFunction(() => LF.RG && LF.RG.ok, null, { timeout: 10000 });
  a = await snds();
  const sm = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G, W = LF.WALL; LF.castWall('p', 'wall', 200, H * 0.62); const w = G.p.walls[0]; FREE();
    STEPS(1.2); const playing = LF.wallSnds.playing; w.hp = 1;
    LF.shoot('b', 200, H * 0.4, 0, 1);
    const n0 = G.log.length; STEPS(2, () => G.log.slice(n0).some(e => e.type === 'block' && e.broke));
    const t0 = G.t, shards = G.fx.filter(q => q.kind === 'shard'), first = new Map();
    let shake = 0;
    for (let i = 0; i < 150; i++) {
      const z0 = new Map(shards.map(q => [q, q.z])); LF.step(1 / 60);
      for (const q of shards) if (!first.has(q) && z0.get(q) > 0 && q.z === 0) { first.set(q, +(G.t - t0).toFixed(3)); if (q.heavy) shake = Math.max(shake, G.shake); }
    }
    const heavy = shards.filter(q => q.heavy).map(q => first.get(q)), light = shards.filter(q => !q.heavy).map(q => first.get(q));
    return { broke: !G.p.walls.includes(w), n: shards.length, heavy, light, life: shards.map(q => +q.life.toFixed(2)), playing, after: LF.wallSnds.playing, shake, land: W.LAND };
  });
  await sleep(150);
  b = await snds();
  check('a star that smashes it plays its break sound, once', sm.broke && b.smash === a.smash + 1, { before: a, after: b });
  check('...and its coming-up sound stops with it', sm.playing >= 1 && sm.after === sm.playing - 1, { playing: sm.playing, after: sm.after });
  const near = (v, t) => v != null && Math.abs(v - t) < 0.05;
  check(`its heavy pieces come down together on the break sound's first big thud (${sm.land[0]} s), shaking the floor`, sm.heavy.length >= 3 && sm.heavy.every(v => near(v, sm.land[0])) && sm.shake > 2, { heavy: sm.heavy, shake: sm.shake });
  check(`the rest come down on the next thuds (${sm.land[1]} and ${sm.land[2]} s)`, sm.light.length >= 3 && sm.light.every(v => near(v, sm.land[1]) || near(v, sm.land[2])), sm.light);
  check('the pieces lie there until its rubble settles (1.6 to 1.8 s)', sm.n > 6 && sm.life.every(v => v >= 1.6 && v <= 1.8), sm.life);

  // ---------- 5. theirs ----------
  a = await snds();
  await E(() => { CLEAR(); LF.castWall('b', 'wall', 200, LF.H * 0.3); STEPS(0.2); });
  await sleep(120);
  b = await snds();
  check('the opponent\'s wall comes up with the same sound', b.up === a.up + 1, { before: a, after: b });
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 5b. a star that can do more than the wall has left bursts through it, however full the wall, and flies on with the rest ----------
{
  const { context, errors, E } = await open();
  const r = await E(() => {
    const out = [];
    for (const [who, foe] of [['p', 'b'], ['b', 'p']]) for (const [star, wall, age] of [[10, 1, 0.05], [10, 1, 4], [20, 2, 4], [20, 4, 0.05], [20, 4, 4], [60, 10, 4], [1, 1, 4], [12, 4, 4]]) {
      CLEAR(); const G = LF.G; G.p.hp = G.p.max = G.b.hp = G.b.max = 5000; G[who].lv.spear = star; G[foe].lv.wall = wall;
      LF.castWall(foe, 'wall', 120, foe === 'b' ? LF.H * 0.25 : LF.H * 0.75); STEPS(age);
      const w = G[foe].walls[0], had = w.hp, x = (w.x1 + w.x2) / 2, hp0 = G[foe].hp;
      LF.shoot(who, x, who === 'p' ? LF.H * 0.8 : LF.H * 0.2); const d = G.shots.find(q => q.own === who), dmg = d.dmg;
      let past = null; STEPS(6, () => { if (!G[foe].walls.length && past === null) past = G.shots.includes(d) ? +d.hp.toFixed(1) : 0; return G[foe].hp < hp0; });
      out.push({ who, star, wall, age, dmg, full: had, gone: !G[foe].walls.length, past, hit: hp0 - G[foe].hp });
    }
    return out;
  });
  const strong = r.filter(o => o.dmg > o.full), weak = r.filter(o => o.dmg <= o.full);
  check('a star stronger than a full wall: the wall is gone, the star flies on and hits the robot with what it has left (both sides, a new wall or an old one)', strong.length === 12 && strong.every(o => o.gone && o.past > 0 && Math.abs(o.hit - o.past) < 0.1), strong.filter(o => !(o.gone && o.past > 0 && Math.abs(o.hit - o.past) < 0.1)).concat(strong.slice(0, 2)));
  check('...one that is not is stopped by it', weak.length === 4 && weak.every(o => !o.gone && !o.hit), weak);
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 6. in the 3D arena ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.info().warmed, null, { timeout: 60000 });
  const r = await E(() => {
    CLEAR(); const H = LF.H, G = LF.G, p0 = LFArena3D.info().programs; LF.castWall('p', 'wall', 200, H * 0.7); const w = G.p.walls[0];
    const rock = () => { const t = LF.things3d().find(q => q.m === 'ridge' && q.key === w), L = LF.wallLook(w); return { z: +t.z.toFixed(2), hh: L.hh, even: Math.abs(Math.abs(t.sc[0]) - t.sc[2]) < 1e-6 && Math.abs(t.sc[1] * LFArena3D.size('ridge')[1] - L.hh * Math.max(1, L.up)) < 1e-6 }; };
    LF.step(0.3); const a = rock();
    LF.step(0.7); const b = rock();
    LF.step(1.6); const c = rock();
    return { a, b, c, more: LFArena3D.info().programs - p0 };
  });
  check('3D: rumbling, the rock is all the way down under the floor', Math.abs(r.a.z + r.a.hh) < 0.01, r.a);
  check('3D: 1 s in it has broken through, a little over half its height out', -r.b.z / r.b.hh > 0.34 && -r.b.z / r.b.hh < 0.5, r.b);
  check('3D: all the way up by 2.6 s', Math.abs(r.c.z) < 0.01, r.c);
  check('3D: the rampart is scaled evenly (its flagstones stay square), as tall as the game thinks it is', r.a.even && r.b.even && r.c.even, { a: r.a.even, b: r.b.even, c: r.c.even });
  check('3D: no shader was built for any of it mid-match', r.more <= 1, { more: r.more });
  // its colour as the arena draws it (the 2D layers hidden, a green screen behind): the owner's picture's pale pink sandstone, pebbled
  const pt = await E(() => { const c3 = document.querySelector('#cv3'), b = c3.getBoundingClientRect(), k = b.width / c3.width, q = LFArena3D.project(200, LF.H * 0.7, 14); return [b.left + q.x * k, b.top + q.y * k]; });
  await page.addStyleTag({ content: '#cv,#cv0{visibility:hidden!important} #cv3{background:#00ff00!important}' }); await sleep(300);
  const png = (await page.screenshot({ clip: { x: pt[0] - 60, y: pt[1] - 40, width: 120, height: 75 } })).toString('base64');
  const col = await E(async png => {
    const lin = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4, f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
    const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, L = [], C = [], h = [];
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2]; if (g > r + 25 && g > b + 25) continue;   // the green screen, and the rock's shadow on it
      const R = lin(r / 255), G = lin(g / 255), B = lin(b / 255), X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
      const l = 116 * Y - 16, a = 500 * (X - Y), bb = 200 * (Y - Z); L.push(l); C.push(Math.hypot(a, bb)); h.push(Math.atan2(bb, a) * 180 / Math.PI);
    }
    const med = v => v.slice().sort((p, q) => p - q)[v.length >> 1], m = L.reduce((s, v) => s + v, 0) / L.length;
    return { n: L.length, L: +med(L).toFixed(1), C: +med(C).toFixed(1), hue: +med(h).toFixed(1), sd: +Math.sqrt(L.reduce((s, v) => s + (v - m) ** 2, 0) / L.length).toFixed(1) };
  }, png);
  check('3D: the rock is the picture\'s pale pink sandstone, not orange clay: light (L 78 to 90), soft colour (chroma 14 to 25), pink-orange (hue 38 to 54)', col.n > 3000 && col.L >= 78 && col.L <= 90 && col.C >= 14 && col.C <= 25 && col.hue >= 38 && col.hue <= 54, col);
  check('3D: ...its pebbles and the grooves between its flagstones show (it isn\'t flat)', col.sd >= 7, col);
  check('no page errors (3D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7. in a duel: the guest's wall ----------
{
  const host = await phone();
  await host.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await host.E(() => document.querySelector('#socS [data-act="duel"]').click());
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await host.E(() => document.getElementById('lnGo').click());
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await phone('?duel=' + code);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await guest.E(() => document.getElementById('lnGo').click());
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('duel: two headless phones join through an invite link', ok);
  if (ok) {
    const g = await guest.E(() => new Promise(done => {   // draw a wall on the guest's phone; when the host's copy of it shows up there, how old is it?
      const G = LF.G, t0 = G.t, W = LF.WALL; LF.castWall('p', 'wall', 200, LF.H * 0.7);
      const out = {}; const tick = () => {
        const w = G.p.walls[0];
        if (w && !out.seen) out.seen = { since: +(G.t - t0).toFixed(3), age: +w.age.toFixed(3) };
        if (w && out.up == null && LF.wallLook(w).up > 0) out.up = +(G.t - t0).toFixed(3);
        if (G.t - t0 > 1.5) return done(out);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    check('duel: on the guest\'s phone its wall comes up from when the guest drew it, not from when the host\'s copy arrived', g.seen && g.seen.since > 0 && Math.abs(g.seen.age - g.seen.since) < 0.05, g.seen);
    check('duel: ...so it breaks through on its sound\'s crack', g.up != null && Math.abs(g.up - 0.55) < 0.06, { up: g.up });
  }
  // a star that can do more than a full wall can take, in a live duel: through it and on into the robot, on both phones, whoever threw it
  if (ok) for (const [A, B, n] of [[host, guest, 'the host\'s star, the guest\'s wall'], [guest, host, 'the guest\'s star, the host\'s wall']]) {
    await host.E(() => { const G = LF.G; G.p.walls = []; G.b.walls = []; G.shots = []; for (const f of [G.p, G.b]) { f.slots = f.slots.map(() => null); f.cool = {}; f.lv.spear = 20; f.lv.wall = 2; } });
    await guest.E(() => { const G = LF.G; LF.ob.lvl.spear = 20; LF.ob.lvl.wall = 2; G.p.slots = G.p.slots.map(() => null); G.p.cool = {}; });
    await sleep(600); await B.E(() => LF.castWall('p', 'wall', 110, LF.H * 0.7)); await sleep(1500);   // (each phone tells the other its levels)
    const seen = P => P.E(() => new Promise(done => { const t0 = performance.now(), G = LF.G, hp = [G.p.hp, G.b.hp], out = { walls: G.p.walls.length + G.b.walls.length, left: 0 }; const tick = () => { for (const d of G.shots) if (!d.staged && G.p.walls.length + G.b.walls.length === 0) out.left++; if (performance.now() - t0 > 4000) { out.lost = [hp[0] - G.p.hp, hp[1] - G.b.hp]; out.still = G.p.walls.length + G.b.walls.length; return done(out); } requestAnimationFrame(tick); }; tick(); }));
    const b = seen(B), a = seen(A); await A.E(() => LF.shoot('p', 110, LF.H * 0.62)); const [x, y] = [await a, await b];
    check(`duel: ${n}: the wall is gone, the star flies on and hits with what it has left, on both phones`, x.walls === 1 && !x.still && !y.still && x.left > 0 && y.left > 0 && x.lost[1] > 0 && x.lost[1] < 160 && y.lost[0] === x.lost[1], { thrower: x, other: y });
  }
  check('duel: no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('duel: no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
