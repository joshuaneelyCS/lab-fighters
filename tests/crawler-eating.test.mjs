// Headless checks for how the Acid Crawler moves in the 3D arena (tools/arena3d/crawler.mjs) and how it eats a Silica Wall there
// (mealStep in index.html, the rock bitten away in tools/arena3d/stone.mjs). Look only: the rules it goes by are checked in the other crawler tests.
//   1. its walk is smooth: long strides, no buzzing, its body turning on a curve when it comes off a side, no foot sliding
//   2. a whole meal, from both ends of the board and at other headings: it is up on the rock, goes all round it, no part of it passes
//      through the rock, its jaws close on the crunches of its eating sound and the rock goes where they close; it takes as long as it always has
//   3. it ends cleanly: killed mid-meal, its wall smashed under it, its wall running out first, taken away with its wall left standing
//   4. two on one wall keep apart; a wall gnawed twice carries no more bites than the rock can show
// Chrome headless shell, no windows. Usage: node tests/crawler-eating.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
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
const context = await browser.newContext({ viewport: { width: 300, height: 600 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => {
  const own = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
  localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
  const free = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
  window.T = {
    free, fresh(s) { LF.reset(s); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; free(); },
    // a wall of side s's foe standing at y, and one of s's crawlers sent at it from 120 away, to reach it off from its middle, heading deg off straight
    meal(s, off = 6, deg = 0, seed = 5) {
      T.fresh(seed); const f = s === 'p' ? 1 : -1, y = LF.H * (s === 'p' ? 0.42 : 0.58), a = deg * Math.PI / 180;
      LF.castWall(s === 'p' ? 'b' : 'p', 'wall', 200, y); LF.step(2);
      const w = LF.G[s === 'p' ? 'b' : 'p'].walls[0]; w.hp = w.max;
      LF.crawl(s, (w.x1 + w.x2) / 2 + off - Math.tan(a) * 100, y + f * 120, [Math.sin(a), -f * Math.cos(a)]);
      return { w, c: LF.G.crawlers[LF.G.crawlers.length - 1], f, mid: (w.x1 + w.x2) / 2 };
    },
    until(fn, most = 12) { for (let t = 0; t < most; t += 1 / 30) { LF.step(1 / 30); if (fn()) return true; } return false; },
    // how far into the rock the crawler's model is: its worst point, and the share of its points inside (a point 1.2 from the rock's edge isn't)
    inside() {
      const S = LFArena3D.room.dbg.scene; let sk = null;
      S.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton.bones.some(b => b.name === 'sac')) { let q = o, v = true; while (q) { v = v && q.visible; q = q.parent; } if (v) sk = o; } });
      if (!sk) return null;
      sk.updateWorldMatrix(true, true); sk.skeleton.bones.forEach(b => b.updateWorldMatrix(true, false)); sk.skeleton.update();
      const A = sk.geometry.attributes, v = new sk.position.constructor(); let worst = 0, n = 0, inn = 0, at = '';
      for (let i = 0; i < A.position.count; i += 11) {
        v.fromBufferAttribute(A.position, i); sk.applyBoneTransform(i, v); v.applyMatrix4(sk.matrixWorld); n++;
        let d = LFArena3D.ground(v.x, v.z) - v.y; if (d <= 0.3) continue;
        for (const [a, b] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2], [0.9, 0.9], [-0.9, 0.9], [0.9, -0.9], [-0.9, -0.9]]) d = Math.min(d, LFArena3D.ground(v.x + a, v.z + b) - v.y);
        if (d <= 0.3) continue; inn++;
        if (d > worst) { worst = d; let bi = 0, bw = 0; for (let k = 0; k < 4; k++) { const w = A.skinWeight.getComponent(i, k); if (w > bw) { bw = w; bi = A.skinIndex.getComponent(i, k); } } at = sk.skeleton.bones[bi].name; }
      }
      return { worst, at, share: inn / n };
    },
    rock(w) { let v = 0; for (let x = w.x1 - 4; x <= w.x2 + 4; x += 3) for (let y = w.y - 24; y <= w.y + 26; y += 3) v += LFArena3D.ground(x, y); return v; },   // how much of the wall's rock is left
  };
});
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
await page.waitForFunction(() => LF.arena3d().err || (LFArena3D.has('crawler') && LFArena3D.has('ridge')), null, { timeout: 60000 });
const E = (f, a) => page.evaluate(f, a);

// ---------- 1. its walk ----------
const walk = await E(() => {
  const run = (x, aim, n) => { T.fresh(5); LF.crawl('p', x, LF.H * 0.85, aim); const c = LF.G.crawlers[0], out = []; T.until(() => !LF.hatchOf(c));
    for (let i = 0; i < n; i++) { LF.step(1 / 60); const L = LFArena3D.legs(c), S = LFArena3D.seen(c); if (c.st !== 'crawl') break; if (L.walking > 0.98) out.push({ yaw: S.yaw, at: [S.x, S.y], g: [c.x, c.y], feet: L.feet, down: L.down }); } return out; };
  return { straight: run(200, [0, -1], 150), off: run(120, [-0.75, -0.66], 200) };
});
const diff = a => a.slice(1).map((v, i) => Array.isArray(v) ? v.map((x, k) => (x - a[i][k]) * 60) : (v - a[i]) * 60);
function gait(o) {
  let lifts = 0, slip = 0, away = 0; const from = {};
  o.forEach((q, i) => q.feet.forEach((f, k) => { if (q.down[k]) { if (!from[k]) from[k] = f; slip = Math.max(slip, Math.hypot(f[0] - from[k][0], f[1] - from[k][1])); } else { if (i && o[i - 1].down[k]) lifts++; from[k] = null; } }));
  o.forEach(q => { away = Math.max(away, Math.hypot(q.at[0] - q.g[0], q.at[1] - q.g[1])); });
  const rate = diff(o.map(q => q.yaw)).map(r => r * 180 / Math.PI), jump = diff(rate).map(r => Math.abs(r) / 60);
  return { steps: +(lifts / 6 / (o.length / 60)).toFixed(2), slip: +slip.toFixed(2), turn: Math.round(Math.max(...rate.map(Math.abs))), jump: Math.round(Math.max(...jump)), away: +away.toFixed(1) };
}
const gs = gait(walk.straight), go = gait(walk.off);
check('walking straight it strides: each foot steps 3 to 4.5 times a second (it was 5.8), and none slides', gs.steps > 3 && gs.steps < 4.5 && gs.slip < 0.6, gs);
check('going straight it is exactly where the game has it', gs.away < 0.3, gs.away);
check('coming off the arena\'s side it turns on a curve (it was all in one frame: 1215°/s), its feet still not sliding', go.turn > 100 && go.turn < 600 && go.jump < 250 && go.slip < 0.6 && go.away < 8, go);

// ---------- 2. a whole meal ----------
for (const [name, s, off, deg] of [['from your end', 'p', 6, 0], ['from theirs', 'b', -6, 0], ['at an angle, by the wall\'s end', 'p', -30, -38], ['from theirs, at an angle', 'b', 28, 25]]) {
  const m = await E(([s, off, deg]) => {
    const { w, c, f, mid } = T.meal(s, off, deg), o = { reached: T.until(() => c.st === 'climb'), full: 0, pts: [], bites: [], times: {}, rock: [] };
    o.full = T.rock(w); let t = 0, n = 0, turned = 0, yaw = null, st = c.st; o.times.climb = 0;
    while (c.st !== 'gone' && t < 6) {
      const tau = LF.EATEND - LF.eatLeft(c);
      LF.step(1 / 60); t += 1 / 60;
      if (c.st === 'gone') break;
      if (c.st !== st) { o.times[c.st] = t; st = c.st; }
      const S = LFArena3D.seen(c), B = w.bites || [];
      if (yaw != null) turned += Math.abs(S.yaw - yaw); yaw = S.yaw;
      if (B.length > n) { n = B.length; const b = B[n - 1]; o.bites.push({ tau: tau + 1 / 60, off: Math.hypot(b.x + mid - S.jaw[0], b.y + w.y - S.jaw[1]) }); }
      if (Math.round(t * 60) % 3 === 0) { const I = T.inside(); o.pts.push({ st: c.st, x: S.x - mid, y: (S.y - w.y) * f, z: S.z, g: LFArena3D.ground(S.x, S.y), jx: S.jaw[0] - mid, jy: (S.jaw[1] - w.y) * f, in: I.worst, at: I.at, share: I.share }); }
      if (Math.round(t * 60) % 12 === 0) o.rock.push(T.rock(w) / o.full);
    }
    o.times.end = t; o.turned = turned; o.gone = c.st; o.left = LF.G[s === 'p' ? 'b' : 'p'].walls.length; const a = LF.G.acids[LF.G.acids.length - 1]; o.burst = a && [a.x - mid, a.y - w.y];
    LF.step(1); o.things = LF.things3d().filter(q => q.m === 'ridge' || q.m === 'crawler').length;
    return o;
  }, [s, off, deg]);
  const fed = m.pts.filter(p => p.st === 'feed'), worst = m.pts.reduce((a, p) => p.in > a.in ? p : a, m.pts[0]), jx = fed.map(p => p.jx), jy = fed.map(p => p.jy), r = v => +v.toFixed(2);
  check(`${name}: up on the rock, its middle over it the whole meal and above what is under it`, m.reached && fed.length > 30 && fed.every(p => Math.abs(p.x) < 44 && p.y > -26 && p.y < 20 && p.z > p.g - 1.5), { over: r(Math.min(...fed.map(p => p.z - p.g))), x: [r(Math.min(...fed.map(p => p.x))), r(Math.max(...fed.map(p => p.x)))], y: [r(Math.min(...fed.map(p => p.y))), r(Math.max(...fed.map(p => p.y)))] });
  check(`${name}: it starts high up on it`, Math.max(...fed.slice(0, 6).map(p => p.z)) > 18, r(Math.max(...fed.slice(0, 6).map(p => p.z))));
  check(`${name}: it goes all round it (turning right round, its jaws over both halves and both sides)`, m.turned > 5 && Math.max(...jx) - Math.min(...jx) > 38 && Math.max(...jy) - Math.min(...jy) > 20, { turned: Math.round(m.turned * 57.3), along: [r(Math.min(...jx)), r(Math.max(...jx))], across: [r(Math.min(...jy)), r(Math.max(...jy))] });
  check(`${name}: no part of it passes through the rock (a jaw may be a little way into its bite)`, worst.in < 4.5 && Math.max(...m.pts.map(p => p.share)) < 0.025 && m.pts.filter(p => p.in > 2.5).length <= m.pts.length * 0.06, { worst: r(worst.in), at: worst.at, share: +Math.max(...m.pts.map(p => p.share)).toFixed(4), over: m.pts.filter(p => p.in > 2.5).length, of: m.pts.length });
  const munch = await E(() => LF.MUNCH), late = m.bites.map(b => Math.min(...munch.map(t => Math.abs(t - b.tau))));
  check(`${name}: its jaws close on the crunches of its eating sound, and the rock goes where they close`, m.bites.length >= 14 && Math.max(...late) < 0.04 && Math.max(...m.bites.map(b => b.off)) < 7, { bites: m.bites.length, late: +Math.max(...late).toFixed(3), off: r(Math.max(...m.bites.map(b => b.off))) });
  check(`${name}: the rock goes bit by bit, to little by the end`, m.rock.every((v, i) => !i || v <= m.rock[i - 1] + 0.01) && m.rock[2] > 0.8 && m.rock[5] < m.rock[2] && m.rock[m.rock.length - 1] < 0.45, m.rock.map(r));
  check(`${name}: the meal takes as long as ever (0.45 s up, 2.4 s eating), and it bursts in the middle of the wall`, Math.abs(m.times.feed - 0.45) < 0.05 && Math.abs(m.times.end - 2.85) < 0.06 && m.left === 0 && m.burst && Math.hypot(...m.burst) < 0.5, { times: m.times, burst: m.burst });
  check(`${name}: a second later nothing is left of either`, m.gone === 'gone' && m.things === 0, m.things);
}

// ---------- 3. cut short ----------
// each frame after it: how far it moved, how high it is, and where the game has it
const AFTER = `(c, secs) => { const o = { leap: 0, z: [], apart: 0, st: [] }; let was = LFArena3D.seen(c);
  for (let i = 0; i < secs * 60; i++) { LF.step(1 / 60); if (c.st === 'gone') break; const S = LFArena3D.seen(c); o.leap = Math.max(o.leap, Math.hypot(S.x - was.x, S.y - was.y)); o.z.push(S.z); o.apart = Math.hypot(S.x - c.x, S.y - c.y); o.yaw = S.yaw; was = S; }
  o.end = c.st; return o; }`;
const smash = await E(AFTER => { const after = eval(AFTER), { w, c } = T.meal('p', 8); T.until(() => c.st === 'feed' && c.t > 0.7);
  T.free(); w.hp = w.max * 0.35; c.charge = 0.1; LF.shoot('p', 206, w.y + 70); const hit = T.until(() => c.st !== 'feed', 2), high = LFArena3D.seen(c).z, walls = LF.G.b.walls.length;
  return Object.assign(after(c, 0.9), { hit, high, walls, charge: c.charge }); }, AFTER);
check('its wall smashed under it: it drops to the floor and walks on, without a jump', smash.hit && smash.walls === 0 && smash.charge < 0.5 && smash.end === 'crawl' && smash.leap < 8 && smash.z.slice(-10).every(z => Math.abs(z) < 2) && smash.apart < 1.5 && Math.cos(smash.yaw) > 0.99, { high: +smash.high.toFixed(1), leap: +smash.leap.toFixed(1), z: +smash.z[smash.z.length - 1].toFixed(2), apart: +smash.apart.toFixed(2), charge: +smash.charge.toFixed(2) });
const ran = await E(AFTER => { const after = eval(AFTER), { w, c } = T.meal('b', -12, -20); T.until(() => c.st === 'climb'); w.hp = w.max * 0.45; T.until(() => c.st === 'crawl', 3); const ch = c.charge; return Object.assign(after(c, 0.9), { ch, walls: LF.G.p.walls.length, melts: LF.G.melts.length }); }, AFTER);
check('its wall runs out first: it comes down off what is left and walks on its way', Math.abs(ran.ch - 0.45) < 0.03 && ran.walls === 0 && ran.end === 'crawl' && ran.leap < 8 && ran.apart < 1.5 && ran.z.slice(-10).every(z => Math.abs(z) < 2), { ch: +ran.ch.toFixed(2), leap: +ran.leap.toFixed(1), apart: +ran.apart.toFixed(2) });
for (const el of ['shoot', 'ball']) {
  const k = await E(el => { const { w, c } = T.meal('p', 8); T.until(() => c.st === 'feed' && c.t > 0.6); const bites = w.bites.length; T.free(); c.hp = 1; LF[el]('b', c.x, w.y - 85);
    const dead = T.until(() => c.st === 'gone', 1.9); LF.step(1 / 60); const melt = LF.things3d().find(q => q.m === 'ridge'), o = { dead, bites, crawlers: LF.G.crawlers.length, walls: LF.G.b.walls.length, melt: melt ? (melt.bites || []).length : -1 };
    LF.step(1.2); o.left = LF.things3d().filter(q => q.m === 'ridge' || q.m === 'crawler').length; return o; }, el);
  check(`killed mid-meal by a ${el === 'ball' ? 'bomb' : 'star'}: it is gone, what it had bitten stays bitten as the rest melts, and nothing is left behind`, k.dead && k.bites > 1 && k.crawlers === 0 && (k.walls === 1 || k.melt >= k.bites) && k.left === k.walls, k);
}
const taken = await E(() => { const { w, c } = T.meal('p', 8); T.until(() => c.st === 'feed' && c.t > 1); c.st = 'gone'; LF.step(0.1); const q = LF.things3d().find(q => q.m === 'ridge'), a = { bites: w.bites.length, hp: w.hp / w.max, drawn: q && q.bites.length, alpha: q && q.alpha, rock: T.rock(w) };
  LF.step(2); const L = T.rock(w); T.free(); LF.crawl('p', 196, w.y + 100); const d = LF.G.crawlers[0]; let most = 0, bad = false; T.until(() => { most = Math.max(most, w.bites.length); const p = LFArena3D.seen(d); if (p && !isFinite(p.x + p.y + p.z)) bad = true; return d.st !== 'crawl' && d.st !== 'climb' && d.st !== 'feed' || w.hp <= 0.01; }, 8);
  return Object.assign(a, { still: L, most, bad, end: d.st }); });
check('taken away mid-meal, its wall stands on as it left it: bitten, solid, and it still has that much health', taken.bites > 3 && taken.drawn === taken.bites && taken.alpha === 1 && taken.hp > 0.4 && taken.hp < 0.7 && taken.still > taken.rock * 0.6, taken);
check('another can finish it off (its bites never more than the rock can show)', !taken.bad && taken.most <= 24, { most: taken.most, end: taken.end });

// ---------- 4. two at once ----------
const two = await E(() => { const { w, c } = T.meal('p', -20); T.free(); LF.crawl('p', 222, w.y + 130); const d = LF.G.crawlers[1]; let near = 1e9, both = 0;
  T.until(() => { if (c.st === 'feed' && d.st === 'feed') { both++; const a = LFArena3D.seen(c), b = LFArena3D.seen(d); near = Math.min(near, Math.hypot(a.x - b.x, a.y - b.y)); } return both && (c.st !== 'feed' || d.st !== 'feed'); }, 8);
  LF.step(1); return { both, near, st: [c.st, d.st] }; });
check('two on one wall each keep to their own end', two.both > 10 && two.near > 20, { both: two.both, near: +two.near.toFixed(1), st: two.st });

check('no page errors', errors.length === 0, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
