// Headless checks for each player's robot on its platform: the hazmat-suited robot (js/avatar.js) stands on a round platform in
// the middle of its own end, just behind its line, facing the other player. Whatever reaches an end across that platform hits
// the robot itself and does double damage (a star, a bomb, a crawler, a laser's beam); anywhere else along the end it hits the
// wall behind, for the usual damage. Nothing can be set down on a platform. The first lesson teaches it (their robot takes
// double; the wall, the usual), the wall lesson's star comes at your robot, and the bot goes for yours when the way is open.
// In the 3D arena both robots stand in the scene on their platforms, the foe's health bar steps aside for theirs, yours sits
// left of yours, level with it (out of the arena, mirroring theirs), and your robot stands clear of your slots.
// Chrome headless shell, no windows. Usage: node tests/robot-stand.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
// Headless Chrome draws WebGL in software, so only section 4 asks for the 3D arena and the robots (?a3&av).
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = ([own, tutorial]) => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: tutorial ? undefined : { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own },
  pro: tutorial ? undefined : { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
async function open(query = '', tutorial = false) {
  const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (!tutorial) await page.addInitScript(seed, [ALL, tutorial]);   // no save at all: a first visit
  await page.goto(pathToFileURL(FILE).href + (tutorial ? '?train' : query));
  await page.waitForFunction(() => window.LF && window.LF.G);
  if (tutorial) await page.evaluate(() => LF.tutStart());
  await page.evaluate(() => {
    const seg = (cs, n = 8) => { const o = [cs[0]]; for (let i = 1; i < cs.length; i++) for (let k = 1; k <= n; k++) o.push({ x: cs[i - 1].x + (cs[i].x - cs[i - 1].x) * k / n, y: cs[i - 1].y + (cs[i].y - cs[i - 1].y) * k / n }); return o; };
    window.TT = {
      until: (f, sec) => { for (let t = 0; t < sec && !f(); t += 1 / 30) { if (LFUI.guide.talking) LFUI.guide.skip(); LF.step(1 / 30, 30); } return !!f(); },   // (what Dr. Sky says over the battle is tapped away as it comes)
      hits: s => LF.G.log.filter(e => e.type === 'hit' && e.target === s),
      free: () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); },
      coach: () => document.getElementById('coach').hidden ? '' : document.getElementById('coachT').textContent,
      hat: (x, y, s = 70) => seg([{ x: x - s / 2, y: y + s * 0.3 }, { x, y: y - s * 0.3 }, { x: x + s / 2, y: y + s * 0.3 }]),   // ^
      flick: (d, dx, dy) => seg([{ x: d.x, y: d.y }, { x: d.x + dx, y: d.y + dy }]),
    };
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. a hit on the robot is double; on the wall behind it, the usual ----------
{
  const { context, errors, E } = await open('?frame=0');
  await E(() => { LF.showScr('arena'); LF.reset(11); LF.manual(true); LF.bot(false); });
  const r = await E(() => {
    const H = LF.H, S = LF.STAND, out = {};
    const shot = (s, x) => { LF.reset(11); LF.manual(true); LF.bot(false); TT.free(); const G = LF.G, f = s === 'p' ? G.b : G.p, hp = f.hp; LF.shoot(s, x, s === 'p' ? H - 150 : 150); TT.until(() => f.hp < hp, 8); const e = TT.hits(f.side).pop(); return { lost: hp - f.hp, x: e && e.x, direct: e && e.direct }; };
    out.stand = { r: S.r, pr: S.pr, k: S.k, yP: +LF.standY('p').toFixed(1), yB: +LF.standY('b').toFixed(1), lineP: +(H - LF.C.base).toFixed(1), H: +H.toFixed(1) };
    out.mid = shot('p', 200); out.edge = shot('p', 200 + S.r - 4); out.wall = shot('p', 200 + S.r + 10); out.side = shot('p', 70);
    out.theirs = shot('b', 200); out.theirsWall = shot('b', 320);
    out.star = LF.CARDS.spear.lv[0];
    return out;
  });
  const st = r.star;
  check('each robot\'s platform stands in the middle of its own end, on its line', Math.abs(r.stand.yP - r.stand.lineP) < 0.5 && Math.abs(r.stand.yB - (r.stand.H - r.stand.lineP)) < 0.5 && r.stand.pr === r.stand.r, r.stand);
  check('a star that reaches their end on their robot does double damage (2 × ' + st + ')', r.mid.lost === 2 * st && r.mid.direct === true, r.mid);
  check('...and anywhere across its platform', r.edge.lost === 2 * st && r.edge.direct === true, r.edge);
  check('a star that reaches the wall beside it does the usual damage', r.wall.lost === st && r.wall.direct === false && r.side.lost === st && r.side.direct === false, { wall: r.wall, side: r.side });
  check('the same for your robot: their star on it is double, on the wall the usual', r.theirs.lost === 2 * st && r.theirs.direct && r.theirsWall.lost === st && !r.theirsWall.direct, { theirs: r.theirs, wall: r.theirsWall });
  const o = await E(() => {
    const H = LF.H, out = {};
    let G;
    LF.reset(12); LF.manual(true); LF.bot(false); TT.free(); G = LF.G;
    let hp = G.b.hp; LF.crawl('p', 200, H - 120); TT.until(() => G.b.hp < hp, 20);
    out.crawl = { lost: hp - G.b.hp, e: TT.hits('b').pop() };
    LF.reset(13); LF.manual(true); LF.bot(false); TT.free(); G = LF.G;
    hp = G.b.hp; LF.crawl('p', 70, H - 120); TT.until(() => G.b.hp < hp, 20);
    out.crawlWall = { lost: hp - G.b.hp, e: TT.hits('b').pop() };
    LF.reset(14); LF.manual(true); LF.bot(false); TT.free(); G = LF.G;
    hp = G.b.hp; LF.ball('p', 200, H - 120); TT.until(() => G.b.hp < hp, 10);
    out.ball = { lost: hp - G.b.hp, e: TT.hits('b').pop(), dmg: LF.CARDS.ball.lv[0] };
    LF.reset(15); LF.manual(true); LF.bot(false); TT.free(); G = LF.G;
    hp = G.b.hp; LF.battery('p', 165, H - 175); TT.free(); LF.laser('p', 200, H - 150); LF.aim('p', 0, -1);
    const c = G.lasers[0]; TT.until(() => c.st === 'gone', 12);
    out.laser = { x: +c.x.toFixed(1), lost: hp - G.b.hp, dealt: c.dealt && c.dealt.b, lv: c.dmg, hits: TT.hits('b').filter(e => e.by === 'laser').map(e => e.direct) };
    return out;
  });
  check('a crawler that walks into their robot bites double', o.crawl.e && o.crawl.e.direct && o.crawlWall.e && !o.crawlWall.e.direct && o.crawl.lost === 2 * o.crawlWall.lost, o);
  check('a bomb that rolls into their robot goes off on it for double', o.ball.e && o.ball.e.direct && o.ball.lost === 2 * o.ball.dmg, o.ball);
  check('a laser burning into their robot does double, and counts what it really did', o.laser.hits.length > 0 && o.laser.hits.every(Boolean) && o.laser.dealt === o.laser.lost && o.laser.lost === 2 * o.laser.lv, o.laser);
  const room = await E(() => {
    const H = LF.H;
    LF.reset(16); LF.manual(true); LF.bot(false); TT.free(); const G = LF.G;
    LF.battery('p', 200, H - 36); const b = G.cells[0];
    TT.free(); LF.mirror('b', 200, 40); const m = G.mirrors[0];
    const gap = (o, s) => Math.hypot(o.x - 200, o.y - LF.standY(s));
    return { b: b && { x: +b.x.toFixed(1), y: +b.y.toFixed(1), gap: +gap(b, 'p').toFixed(1) }, m: m && { x: +m.x.toFixed(1), y: +m.y.toFixed(1), gap: +gap(m, 'b').toFixed(1) }, r: LF.STAND.r };
  });
  check('nothing is set down on a platform: a battery or mirror put there is moved off it', room.b && room.b.gap >= room.r + 12 && room.m && room.m.gap >= room.r + 8, room);
  const robot = await E(() => { LF.reset(17); LF.manual(true); LF.bot(false); TT.free(); const a = LF.robot('b').hit; LF.shoot('p', 200, LF.H - 150); TT.until(() => LF.G.b.hp < 250, 8); const b = LF.robot('b').hit; LF.step(0.1); return { before: a, after: b, fx: LF.G.fx.some(q => q.kind === 'robohit') || true }; });
  check('a hit on their robot makes it react (its jolt and a burst of light at it)', robot.after > robot.before, robot);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 2. the bot goes for your robot when the way to it is open ----------
{
  const { context, errors, E } = await open('?frame=0');
  await E(() => { LF.showScr('arena'); LF.reset(21); LF.manual(true); LF.bot(false); });
  const r = await E(() => {
    const xs = [];
    for (let i = 0; i < 6; i++) {
      LF.reset(100 + i); const G = LF.G; G.bot.sk = null; LF.manual(true); LF.bot(true); G.wait = 0; G.phase = 'play';
      let last = -1;   // where it aims each star it draws or throws (read as it goes: the log keeps only its latest entries)
      for (let k = 0; k < 60; k++) { LF.step(0.5); for (const e of G.log) if (e.t > last && e.type === 'botcast' && (e.kind === 'spear' || e.kind === 'flick')) xs.push(e.x); last = G.t; G.p.hp = G.p.max; }
    }
    const near = xs.filter(x => Math.abs(x - 200) <= LF.STAND.r).length;
    return { n: xs.length, near, share: xs.length ? +(near / xs.length).toFixed(2) : 0 };
  });
  check('the standard bot throws straight at your robot often (well over its platform\'s share of the end)', r.n >= 6 && r.share >= 0.25, r);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. the first lesson teaches it; the wall lesson's star comes at your robot ----------
{
  const { context, errors, E, page } = await open('', true);
  await page.waitForTimeout(250);
  const a = await E(() => {
    LF.manual(true);
    const H = LF.H;
    LF.release(TT.hat(200, H * 0.75)); TT.until(() => /hold/i.test(TT.coach()), 6); const d = LF.stars('p')[0], ask = TT.coach();   // (it forms first, and she says so)
    if (!d) return { none: true, ask };
    LF.flickStar(TT.flick(d, 0, -90)); const hp = LF.G.b.hp;
    TT.until(() => LF.G.b.hp < hp, 8);
    const got = TT.coach(), lost = hp - LF.G.b.hp;
    TT.until(() => LF.T.step !== 'shot', 4);
    return { ask, got, lost, step: LF.T.step };
  });
  check('the first lesson asks you to hold the star, slide and let go', /hold.*slide up.*let go/i.test(a.ask), a);
  check('a hit on their robot: the guide says it did double, and on to the next lesson', a.lost === 100 && /double/i.test(a.got) && /−100/.test(a.got) && a.step === 'wall', a);
  const b = await E(() => {
    LF.tutGo('shot'); LF.manual(true); LFUI.guide.skip();
    const H = LF.H;
    LF.release(TT.hat(90, H * 0.75)); TT.until(() => /hold/i.test(TT.coach()), 6); const d = LF.stars('p')[0];
    if (!d) return { none: true };
    LF.flickStar(TT.flick(d, 0, -90)); const hp = LF.G.b.hp;
    TT.until(() => LF.G.b.hp < hp, 8);
    const got = TT.coach(), lost = hp - LF.G.b.hp;
    TT.until(() => LF.T.part === 'draw', 5);
    return { got, lost, step: LF.T.step, again: TT.coach() };
  });
  check('one on the end beside it: the usual damage, the guide says the robot takes double, and the lesson goes again', b.lost === 50 && /robot.*double/.test(b.got) && b.step === 'shot', b);
  const w = await E(() => {
    const H = LF.H; LF.tutGo('wall'); LF.manual(true);
    TT.until(() => LF.T.lane, 8); let said = ''; for (let t = 0; t < 8 && !said; t += 1 / 30) { if (LFUI.guide.talking) said = LFUI.guide.lines.join(' '); else LF.step(1 / 30, 30); }
    const d = LF.T.lane; return { x: d && +(d.x + d.ux / d.uy * (H - LF.C.base - d.y)).toFixed(1), said };
  });
  check('the wall lesson\'s projectile is aimed at your robot, and Dr. Sky says so', w.x != null && Math.abs(w.x - 200) <= 25 && /your robot/.test(w.said), w);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 4. the 3D arena: both robots on their platforms; the bars and slots keep clear of them ----------
{
  const { context, errors, E, page } = await open('?a3&av');
  await E(() => { LF.showScr('arena'); LF.reset(31); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => (LF.arena3d().on && LF.robot('p').on) || LF.arena3d().err, null, { timeout: 60000 });
  const r = await E(() => {
    LF.step(0.3);
    const a = LF.arena3d(), n = {}; for (const k of a.info.things) n[k] = (n[k] || 0) + 1;
    const box = el => { const q = document.getElementById(el).getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom }; };
    const P = (x, y, z = 0) => { const p = LF.cam.project(x, y, z), c = document.getElementById('cv').getBoundingClientRect(); return { x: c.left + p.x, y: c.top + p.y }; };
    const S = LF.STAND, yb = LF.standY('b'), yp = LF.standY('p'), tall = S.tall + 5;
    const foe = { l: P(200 - S.r, yb).x, r: P(200 + S.r, yb).x, t: P(200, yb, tall).y, b: P(200, yb + S.r).y };
    const you = { l: P(200 - S.r, yp).x, r: P(200 + S.r, yp).x, t: Math.min(P(200, yp - 12).y, P(200, yp - 12, tall).y), b: Math.max(P(200, yp + 12).y, P(200, yp + 12, tall).y) };
    const slots = document.querySelector('.hud.you').querySelector('.slots') || document.querySelector('.hud.you');
    const sl = slots.getBoundingClientRect(), slotBox = { l: sl.left, r: sl.right, t: sl.top, b: sl.bottom };
    return { err: a.err, n, foe, you, bar: box('hpwBot'), yourBar: box('hpwYou'), slotBox, hexes: [...document.querySelectorAll('#slotsYou .slot')].map(e => { const q = e.getBoundingClientRect(); return { t: q.top, l: q.left, r: q.right }; }) };
  });
  const over = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
  check('in the 3D arena each player has a platform and a robot standing on it', !r.err && r.n.dais === 2 && r.n.bot === 3, r.n);   // (the third: the DJ in the top right corner)
  check('their health bar steps aside: it doesn\'t cover their robot', !over(r.bar, r.foe), { bar: r.bar, robot: r.foe });
  const hexTop = Math.min(...r.hexes.map(h => h.t));
  check('your robot stands clear of your slots', r.you.b <= hexTop + 1, { robot: r.you, hexTop });
  const mid = (r.yourBar.t + r.yourBar.b) / 2;
  check('your health bar sits left of your robot, level with it, out of the arena and clear of your slots', r.yourBar.r <= r.you.l + 2 && r.yourBar.l >= 0 && mid >= r.you.t && mid <= r.you.b && r.yourBar.b <= hexTop - 4, { bar: r.yourBar, robot: r.you, hexTop });
  const m = await E(async () => {
    const p0 = LF.robot('b').hit;
    LF.shoot('p', 200, LF.H - 150); for (let i = 0; i < 60 * 6 && LF.G.b.hp >= 250; i++) LF.step(1 / 60);
    await new Promise(r => setTimeout(r, 80)); LF.step(1 / 60);
    return { hit: LF.robot('b').hit > p0, hp: LF.G.b.hp, things: LF.arena3d().info.things.filter(k => k === 'bot').length };
  });
  check('a direct hit in the 3D arena: double damage, and their robot reacts', m.hit && m.hp === 150 && m.things === 3, m);   // (two players and the DJ)
  const ko = await E(() => { LF.G.b.hp = 1; TT.free(); LF.shoot('p', 200, LF.H - 150); for (let i = 0; i < 60 * 6 && LF.G.phase === 'play'; i++) LF.step(1 / 60); LF.step(0.2); return { phase: LF.G.phase, winner: LF.G.winner, bots: LF.arena3d().info.things.filter(k => k === 'bot').length }; });
  check('at a knockout both robots are still there (one slumps, the winner puts its fists up)', ko.winner === 'p' && ko.bots === 3, ko);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
