// Headless checks for the Sandbox's test dummy: in the Sandbox the other side's robot is a test dummy, the owner's Meshy
// "Josh the Lab Bot" (a yellow crash-test robot, js/arena-dummy.js). It stands still on their platform, with no idle and no
// gestures, and every hit rocks it on its feet: it tips back from the hit (toward the side it was struck on), swings back past
// upright and settles. Hits add up; a hit on the end beside it rocks it a little. Only the Sandbox has it (and only it fetches its
// model); every other match keeps their robot. Without the 3D arena a yellow dummy's head rocks on their platform instead.
// Chrome headless shell with the GPU (no windows). Usage: node tests/sandbox-dummy.test.mjs [path/to/index.html]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = own => { localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own },
  pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })); localStorage.setItem('lf.sandbox', JSON.stringify({ bot: 'off', cd: 'none' })); };
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [], asked = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  page.on('request', r => asked.push(r.url()));
  await page.addInitScript(seed, ALL);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => {
    window.TT = {
      until: (f, sec) => { for (let t = 0; t < sec && !f(); t += 1 / 30) LF.step(1 / 30, 30); return !!f(); },
      free: () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); },
      hit: x => { const n = LF.dummy().hits; TT.free(); LF.shoot('p', x, LF.H - 150); TT.until(() => LF.dummy().hits > n, 8); return LF.dummy().last; },
      yellow: c => c[0] > 170 && c[1] > 95 && c[1] < 215 && c[2] < 110 && c[0] > c[2] + 100,   // the dummy's paint: warm yellow-orange, not the white robot
    };
  });
  return { context, page, errors, asked, E: (fn, arg) => page.evaluate(fn, arg) };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- 1. the rock: still until hit, tipped back by a hit, swinging past upright, settled again ----------
{
  const { context, errors, E } = await open('?frame=0');
  await E(() => { LF.showScr('sandbox'); });
  await sleep(300);
  await E(() => { LF.manual(true); LF.bot(false); });
  const r = await E(() => {
    const D = LF.dummy(), still = D.tilt, out = { sb: !!LF.SB || document.getElementById('app').classList.contains('sb'), still };
    const h = TT.hit(200), at = dt => LF.dummyTilt(h.at + dt);
    out.hit = h; out.early = at(0.12); out.mid = at(0.45); out.late = at(3); out.gone = at(4);
    out.peak = Math.max(...Array.from({ length: 40 }, (_, i) => at(i * 0.01).back));
    const r1 = TT.hit(200 + LF.STAND.r - 4); out.right = { u: r1.u, early: LF.dummyTilt(r1.at + 0.1) };
    const l1 = TT.hit(200 - LF.STAND.r + 4); out.left = { u: l1.u, early: LF.dummyTilt(l1.at + 0.1) };
    const n0 = LF.dummy().hits, w = TT.hit(200 + LF.STAND.r + 15);
    out.wall = { added: LF.dummy().hits > n0, k: w && w.k, u: w && w.u };
    return out;
  });
  check('in the Sandbox, before anything hits it, the dummy stands dead still', Object.values(r.still).every(v => v === 0), r.still);
  check('a hit straight on it tips it back, hard (about 20°)', r.hit && r.hit.k === 1 && r.early.back > 0.2 && r.peak > 0.25 && r.peak < 0.5, { hit: r.hit, early: r.early, peak: r.peak });
  check('...squashing it and lighting it up for a moment', r.early.squash > 0 && r.early.flash >= 0, r.early);
  check('...then it swings forward past upright (a wobble, not a lean)', r.mid.back < -0.05, r.mid);
  check('...and settles: nearly still after 3 s, the hit forgotten after its 3.5 s', Math.abs(r.late.back) < 0.02 && Math.abs(r.late.side) < 0.02 && Object.values(r.gone).every(v => v === 0), { late: r.late, gone: r.gone });
  check('a hit on its right side rocks it toward your right and turns its face that way', r.right.u > 0.5 && r.right.early.side > 0.05 && r.right.early.twist > 0, r.right);
  check('...on its left side, toward your left', r.left.u < -0.5 && r.left.early.side < -0.05 && r.left.early.twist < 0, r.left);
  check('a hit on the end beside it rocks it a little', r.wall.added && r.wall.k > 0.1 && r.wall.k < 0.45, r.wall);
  const many = await E(() => { const n = LF.dummy().hits; TT.hit(200); TT.hit(200); return { added: LF.dummy().hits - n, now: LF.dummy().tilt }; });
  check('hits add up: a flurry keeps it rocking', many.added === 2, many);
  check('no page errors', errors.length === 0, errors);
  await context.close();
}

// ---------- 2. the 3D arena: the dummy in their robot's place, facing you, rocking about its feet ----------
{
  const { context, errors, asked, E, page } = await open('?a3&av');
  await E(() => LF.showScr('sandbox'));
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.waitForFunction(() => LF.dummy().has || LF.dummy().state === 'failed', null, { timeout: 30000 });
  await sleep(600);
  const s = await E(() => {
    const T = LF.things3d(), yb = LF.standY('b'), yp = LF.standY('p'), d = T.filter(t => t.m === 'dummy');
    return { state: LF.dummy().state, dummies: d.length, d: d[0] && { x: d[0].x, y: +d[0].y.toFixed(1), yaw: d[0].yaw, pitch: d[0].pitch, roll: d[0].roll, sc: d[0].sc, z: d[0].z },
      theirBot: T.filter(t => t.m === 'bot' && Math.abs(t.y - yb) < 1).length, yourBot: T.filter(t => t.m === 'bot' && Math.abs(t.y - yp) < 1).length,
      yb: +yb.toFixed(1), W: LF.C.W, tall: LF.STAND.tall, drawn: LF.arena3d().info.things.includes('dummy') };
  });
  check('entering the Sandbox fetches the dummy into the 3D arena', s.state === 'in' && asked.some(u => /arena-dummy\.js/.test(u)), { state: s.state });
  check('it stands on their platform in place of their robot (yours is still your robot)', s.dummies === 1 && s.theirBot === 0 && s.yourBot === 1 && s.drawn && s.d.x === s.W / 2 && s.d.y === s.yb, s);
  check('...facing you, as tall as the robots, on the platform\'s top', s.d && Math.abs(s.d.yaw - Math.PI) < 1e-9 && Math.abs(s.d.sc[1] - s.tall / 50) < 1e-9 && s.d.z > 0, s.d);
  // still: a second of nothing, even while their side casts (their robot would act it out; the dummy doesn't)
  const q = await E(async () => {
    const a = LF.dummyThing(LF.standY('b'), performance.now() / 1000);
    LF.manual(true); LF.bot(false); TT.free(); LF.shoot('b', 140, 200);
    await new Promise(r => setTimeout(r, 1000));
    const b = LF.dummyThing(LF.standY('b'), performance.now() / 1000);
    return { a: [a.pitch, a.roll, a.yaw], b: [b.pitch, b.roll, b.yaw], act: LF.robot('b').act };
  });
  check('it never moves on its own: no idle, no gestures for their casts', q.a.join() === q.b.join() && q.a[0] === 0 && q.a[1] === 0 && !!q.act, q);
  // what you see: yellow where it stands; a hit tips it in the scene
  const look = await E(() => {
    const P = LFArena3D.project(LF.C.W / 2, LF.standY('b'), 5 * LF.STAND.pr / 20 + LF.STAND.tall * 0.62), n = 6;
    const px = LF.pixels(Math.round(P.x - n / 2), Math.round(P.y - n / 2), n, n), c = [0, 1, 2].map(i => { let v = 0; for (let k = 0; k < n * n; k++) v += px[k * 4 + i]; return Math.round(v / n / n); });
    return { c, yellow: TT.yellow(c) };
  });
  check('you see it: its yellow paint where it stands', look.yellow, look);
  const hit = await E(async () => {
    TT.free(); const h = TT.hit(200);
    await new Promise(r => setTimeout(r, 60));
    const t = LF.dummyThing(LF.standY('b'), performance.now() / 1000);
    return { h, pitch: t.pitch, glow: t.glow, sc: t.sc };
  });
  check('a hit tips the model back about its feet in the scene', hit.h && hit.pitch > 0.15, hit);
  check('no page errors (3D)', errors.length === 0, errors);
  await context.close();
}

// ---------- 3. elsewhere their robot stays, and the dummy's model is never fetched ----------
{
  const { context, errors, asked, E, page } = await open('?a3&av');
  await E(() => { LF.showScr('arena'); LF.reset(11); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await sleep(1500);
  const s = await E(() => { const T = LF.things3d(), yb = LF.standY('b'); return { dummy: T.filter(t => t.m === 'dummy').length, theirBot: T.filter(t => t.m === 'bot' && Math.abs(t.y - yb) < 1).length, state: LF.dummy().state }; });
  check('in a normal match their robot stands on their platform, no dummy', s.dummy === 0 && s.theirBot === 1, s);
  check('...and the dummy\'s model is never fetched outside the Sandbox', !asked.some(u => /arena-dummy\.js/.test(u)) && s.state === null, s);
  const r = await E(() => { const n = LF.dummy().hits; TT.free(); LF.shoot('p', 200, LF.H - 150); TT.until(() => LF.G.b.hp < 250, 8); return { hp: LF.G.b.hp, added: LF.dummy().hits - n }; });
  check('...and a hit on their robot doesn\'t rock a dummy', r.hp < 250 && r.added === 0, r);
  check('no page errors (a normal match)', errors.length === 0, errors);
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
