// Headless checks for the lessons: health carries on from lesson to lesson and into the match after them (only a retried
// match starts fresh); each lesson makes only the move it is teaching; game 1's curve lesson (a star bent round their
// wall); game 2's lesson stopping time once the crawler eats the wall, until you throw, then their wall melting in the
// acid; training chests paying the coins their upgrades now cost; and the Lab's upgrades and new cards, in any order,
// always leading on to the next lesson (never past the rest of training). Chrome's headless shell, no windows.
// Usage: node tests/tutorial.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE: path to playwright-core; CHROME_SHELL: path to chrome-headless-shell)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });

async function open(ob) {           // a phone; ob: a save to start from (none: a first visit)
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|navigator\.vibrate/.test(m.text())) errors.push(m.text()); });
  if (ob) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 0, l: 0 }, muted: true, name: '', ob: s, sv: 2 })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.waitForTimeout(250);
  if (!ob) await page.evaluate(() => LF.tutStart());   // (a first visit opens on Home, with Dr. Sky: tests/guide)
  await page.evaluate(() => {         // strokes in arena units, and stepping time by hand
    const seg = (cs, n = 8) => { const o = [cs[0]]; for (let i = 1; i < cs.length; i++) for (let k = 1; k <= n; k++) o.push({ x: cs[i - 1].x + (cs[i].x - cs[i - 1].x) * k / n, y: cs[i - 1].y + (cs[i].y - cs[i - 1].y) * k / n }); return o; };
    window.TT = {
      hat: (x, y, s = 70) => seg([{ x: x - s / 2, y: y + s * 0.3 }, { x, y: y - s * 0.3 }, { x: x + s / 2, y: y + s * 0.3 }]),   // ^
      swipe: (x, y, w = 110) => seg([{ x: x - w / 2, y }, { x: x + w / 2, y }], 12),
      x1: (x, y, s = 50) => seg([{ x: x - s / 2, y: y - s / 2 }, { x: x + s / 2, y: y + s / 2 }], 10), x2: (x, y, s = 50) => seg([{ x: x + s / 2, y: y - s / 2 }, { x: x - s / 2, y: y + s / 2 }], 10),
      flick: (d, dx, dy) => seg([{ x: d.x, y: d.y }, { x: d.x + dx, y: d.y + dy }]),
      bow: (d, L, side) => Array.from({ length: 13 }, (_, i) => ({ x: d.x - Math.sin(Math.PI * i / 12) * 0.32 * L * side, y: d.y - L * i / 12 })),   // the guide's curved flick
      until: (f, sec) => { for (let t = 0; t < sec && !f(); t += 1 / 30) LF.step(1 / 30, 30); return !!f(); },
      hits: s => LF.G.log.filter(e => e.type === 'hit' && e.target === s).length,
      coach: () => document.getElementById('coach').hidden ? '' : document.getElementById('coachT').textContent
    };
    LF.manual(true);
  });
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const FULL = 250;

// ---------- 1. game 1's lessons: a star, a curved star, a wall; health carries on into the match ----------
{
  const { page, context, errors } = await open();
  const a = await E(page, () => ({ step: LF.T.step, mode: LF.T.mode, hp: [LF.G.p.hp, LF.G.b.hp] }));
  check('training starts with the star lesson', a.mode === 'tut' && a.step === 'spear' && a.hp[0] === 250 && a.hp[1] === 250, a);
  check('a swipe reads as a wall and a ^ as a star (sanity)', await E(page, () => LF.gesture(TT.swipe(200, LF.H * 0.75), 'p').card === 'wall' && LF.gesture(TT.hat(200, LF.H * 0.75), 'p').card === 'spear'));

  const w = await E(page, () => { LF.release(TT.swipe(200, LF.H * 0.75)); return { walls: LF.G.p.walls.length, coach: TT.coach() }; });
  check('the star lesson makes only stars: a swipe raises no wall, and the guide says what to draw', w.walls === 0 && /Draw \^/.test(w.coach), w);

  const s1 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const d = LF.stars('p')[0]; if (!d) return { star: false };
    LF.flickStar(TT.flick(d, 0, -90));
    const hit = TT.until(() => TT.hits('b') > 0, 8);
    const hp = LF.G.b.hp; TT.until(() => LF.T.step !== 'spear', 4);
    return { star: true, hit, hp, step: LF.T.step, after: LF.G.b.hp, walls: LF.G.b.walls.length, coach: TT.coach() };
  });
  check('a thrown star hits their robot, for double: 250 → 150', s1.star && s1.hit && s1.hp === 150, s1);
  check('next: the curve lesson, their wall in the way, and the damage stays (150, not refilled)', s1.step === 'curve' && s1.after === 150 && s1.walls === 1 && /wall/i.test(s1.coach), s1);

  const c1 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const d = LF.stars('p')[0], hint = LF.T.hint && LF.T.hint.kind, coach = TT.coach();
    LF.flickStar(TT.flick(d, 0, -90));
    const blocked = TT.until(() => LF.G.log.some(e => e.type === 'block' && e.own === 'b'), 8), w = LF.G.b.walls[0];
    return { hint, coach, blocked, hp: LF.G.b.hp, wall: w && w.hp === w.max, after: TT.coach(), again: LF.T.hint && LF.T.hint.kind };
  });
  check('with a star waiting, the guide shows a bowed flick', c1.hint === 'curve' && /curve/i.test(c1.coach), c1);
  check('a straight throw is blocked by their wall: no damage, the wall stays whole, and the guide says to bow it', c1.blocked && c1.hp === 150 && c1.wall && /Curve/.test(c1.after) && c1.again === 'spear', c1);

  const c2 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const d = LF.stars('p')[0];
    LF.flickStar(TT.bow(d, 0.24 * LF.H, 1));
    const cv = !!d.cv, n = TT.hits('b'), blocks = LF.G.log.filter(e => e.type === 'block').length;
    const hit = TT.until(() => TT.hits('b') > n, 10), hp = LF.G.b.hp, coach = TT.coach();
    const passed = LF.G.log.filter(e => e.type === 'block').length === blocks;
    TT.until(() => LF.T.step !== 'curve', 4);
    return { cv, hit, passed, hp, coach, step: LF.T.step, after: LF.G.b.hp };
  });
  check('the bowed flick (as the guide draws it) curves round the wall onto their robot: 150 → 50', c2.cv && c2.hit && c2.passed && c2.hp === 50 && /Round the wall/.test(c2.coach), c2);
  check('next: the wall lesson, still at 50', c2.step === 'wall' && c2.after === 50, c2);

  const w1 = await E(page, () => { LF.release(TT.hat(200, LF.H * 0.75)); return { stars: LF.stars('p').length, coach: TT.coach() }; });
  check('the wall lesson makes only walls: a ^ makes no star', w1.stars === 0 && /Swipe sideways/.test(w1.coach), w1);
  const w2 = await E(page, () => {
    const came = TT.until(() => LF.T.lane, 8); if (!came) return { came };
    TT.until(() => LF.T.lane.y > LF.H * 0.45, 8);
    LF.release(TT.swipe(LF.T.lane.x, LF.H * 0.7));
    const blocked = TT.until(() => LF.G.log.some(e => e.type === 'block' && e.own === 'p'), 8);
    TT.until(() => LF.T.step !== 'wall', 4);
    return { came, blocked, step: LF.T.step, hp: [LF.G.p.hp, LF.G.b.hp] };
  });
  check('their star blocked: on to the match', w2.came && w2.blocked && w2.step === 'match', w2);
  check('the match starts with the lessons\' damage: the bot on 50, you on 250', w2.hp && w2.hp[0] === 250 && w2.hp[1] === 50, w2);

  const r = await E(page, () => {
    LF.prog.hurt('p', 999); TT.until(() => !document.getElementById('over').hidden, 4);
    const btn = document.getElementById('rematch').textContent; document.getElementById('rematch').click();
    return { btn, step: LF.T.step, hp: [LF.G.p.hp, LF.G.b.hp] };
  });
  check('a lost match, retried, starts over at full health', r.btn === 'Try again' && r.step === 'match' && r.hp[0] === FULL && r.hp[1] === FULL, r);
  check('lessons: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 1b. one of each card in the lessons too, as in a match (the owner, 2026-12-17: three stars at once taught the wrong game) ----------
{
  const { page, context, errors } = await open();
  const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card);
  const a = await E(page, () => {
    const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card);
    LF.release(TT.hat(200, LF.H * 0.75)); const one = LF.stars('p').length, s1 = busy();
    LF.release(TT.hat(120, LF.H * 0.75)); LF.release(TT.hat(280, LF.H * 0.75));
    return { one, s1, stars: LF.stars('p').length, slots: busy(), coach: TT.coach(), hint: LF.T.hint && LF.T.hint.kind };
  });
  check('a second and third ^ while your star waits make nothing: one star, one slot', a.one === 1 && a.stars === 1 && a.s1.join() === 'spear' && a.slots.join() === 'spear', a);
  check('...and the guide says to flick the one you have', /flick it/i.test(a.coach) && a.hint === 'flick', a);
  const b = await E(page, () => {
    const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card), d = LF.stars('p')[0];
    d.x = 40; LF.flickStar(TT.flick(d, -40, -90));
    const out = TT.until(() => !LF.G.shots.some(q => q.own === 'p'), 8), coach = TT.coach(), slots = busy();
    LF.release(TT.hat(200, LF.H * 0.75));
    return { out, coach, slots, stars: LF.stars('p').length, step: LF.T.step };
  });
  check('a star that flies out is taken back: its card is free, and the next ^ makes the only star', b.out && /Flew out/.test(b.coach) && b.slots.length === 0 && b.stars === 1 && b.step === 'spear', b);
  const w = await E(page, () => {
    const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card);
    LF.tutGo('wall'); const came = TT.until(() => LF.T.lane, 8); if (!came) return { came };
    const x = LF.T.lane.x < LF.C.W / 2 ? LF.C.W * 0.85 : LF.C.W * 0.15;
    LF.release(TT.swipe(x, LF.H * 0.7, 70)); const coach = TT.coach(), walls = LF.G.p.walls.length, slots = busy();
    LF.release(TT.swipe(LF.T.lane.x, LF.H * 0.7));
    return { came, coach, walls, slots, after: LF.G.p.walls.length, x1: LF.G.p.walls[0] && LF.G.p.walls[0].x1 < LF.T.lane.x };
  });
  check('a wall off the red lane is taken back, so the next swipe makes the only wall', w.came && /red lane/.test(w.coach) && w.walls === 0 && w.slots.length === 0 && w.after === 1 && w.x1, w);
  check('one of each: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 2. game 2's lesson: the crawler eats the wall, time stops until you throw, their wall melts in the acid ----------
{
  const { page, context, errors } = await open();
  const a = await E(page, () => { LF.tutGo('crawl'); LF.G.b.hp = 230; LF.G.p.hp = 240; LF.release(TT.hat(120, LF.H * 0.72)); return { step: LF.T.step, stars: LF.stars('p').length, walls: LF.G.b.walls.length, coach: TT.coach() }; });
  check('game 2\'s lesson: two walls of theirs; a ^ makes no star yet', a.step === 'crawl' && a.walls === 2 && a.stars === 0 && /Draw an X/.test(a.coach), a);
  const b = await E(page, () => {
    LF.release(TT.x1(120, LF.H * 0.72)); LF.release(TT.x2(120, LF.H * 0.72));
    const c = LF.G.crawlers[0], made = !!c && c.st === 'idle', ask = { coach: TT.coach(), hint: LF.T.hint && LF.T.hint.kind };
    LF.step(1, 30); const waits = !!c && c.st === 'idle';
    LF.flickStar(TT.flick(c, 0, -90));
    const sent = !!c && c.st === 'crawl', went = TT.coach();
    const ate = TT.until(() => LF.T.gap != null, 20);
    return { made, ask, waits, sent, went, ate, freeze: LF.T.freeze, acids: LF.G.acids.length, coach: TT.coach() };
  });
  check('an X makes a crawler that waits, and the guide says to flick it at a wall', b.made && b.waits && /flick it up at a wall/.test(b.ask.coach) && b.ask.hint === 'flick', b);
  check('a flick sends it, and it eats the wall', b.sent && /There it goes/.test(b.went) && b.ate && b.acids === 1, b);
  check('the moment it does, time stops and the guide asks for a star through the gap', b.freeze && /Time stopped/.test(b.coach), b);
  const c = await E(page, () => {
    const A = LF.G.acids[0], t0 = A.t, w0 = LF.G.b.walls.map(w => w.hp).join();
    LF.step(2, 30);
    const still = A.t === t0 && LF.G.b.walls.map(w => w.hp).join() === w0 && LF.T.freeze;
    LF.release(TT.swipe(200, LF.H * 0.75));
    const noWall = LF.G.p.walls.length === 0;
    LF.release(TT.hat(LF.T.gap, LF.H * 0.76)); const d = LF.stars('p')[0];
    const staged = !!d && LF.T.freeze, hint = LF.T.hint && LF.T.hint.kind;
    return { still, noWall, staged, hint, acidLeft: +(A.zone - A.t).toFixed(2) };
  });
  check('while time is stopped the acid doesn\'t fade and nothing moves', c.still, c);
  check('...a swipe still makes no wall, and you can draw the star (the guide shows the flick)', c.noWall && c.staged && c.hint === 'flick', c);
  const d = await E(page, () => {
    const hp = LF.G.b.hp, d = LF.stars('p')[0], theirs = () => LF.G.log.filter(e => e.type === 'wall' && e.own === 'b'), n0 = theirs().length;   // (the lesson's own two walls are logged already)
    LF.flickStar(TT.flick(d, 0, -90));
    const runs = !LF.T.freeze;
    const tried = TT.until(() => theirs().length > n0, 3), wl = theirs()[n0];
    const melt = TT.coach(), standing = LF.G.b.walls.length;
    const hit = TT.until(() => LF.G.b.hp < hp, 8), after = LF.G.b.hp, coach = TT.coach();
    TT.until(() => LF.T.step !== 'crawl', 4);
    return { runs, tried, dissolved: !!(wl && wl.dissolved), melt, standing, hit, hp, after, coach, step: LF.T.step, end: [LF.G.p.hp, LF.G.b.hp] };
  });
  check('the throw starts time again', d.runs, d);
  check('their bot tries to wall off the gap, in the acid, and the wall melts at once', d.tried && d.dissolved && d.standing === 1 && /melted/i.test(d.melt), d);
  check('the star goes through the gap and hits (−50)', d.hit && d.after === d.hp - 50 && /acid/i.test(d.coach), d);
  check('on to game 2\'s match, health as the lesson left it (you 240, the bot 180)', d.step === 'match2' && d.end[0] === 240 && d.end[1] === 180, d);
  check('game 2: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. the later cards' lessons: the hand lesson takes only a U; the laser lesson a lightning bolt, then an L inside its ring ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const y = LF.H * 0.72, U = Array.from({ length: 15 }, (_, i) => { const a = Math.PI * i / 14; return { x: 200 - Math.cos(a) * 30, y: y - 30 + Math.sin(a) * 55 }; });
    const L = [{ x: 180, y: y - 30 }, { x: 180, y: y + 25 }, { x: 230, y: y + 25 }].flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]);
    const sane = LF.gesture(U, 'p').card === 'hand' && LF.gesture(L, 'p').card === 'laser';
    LF.tutGo('hand'); LF.release(TT.hat(200, y)); const h0 = { stars: LF.stars('p').length, coach: TT.coach() };
    LF.release(U); const h1 = LF.G.hands.length;
    const seg = pts => pts.flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]);
    const Z = seg([{ x: 216, y: y + 32 }, { x: 192, y: y + 62 }, { x: 208, y: y + 58 }, { x: 184, y: y + 88 }]), Lfar = seg([{ x: 300, y: y - 140 }, { x: 300, y: y - 85 }, { x: 350, y: y - 85 }]);
    const zOk = LF.gesture(Z, 'p').card === 'battery';
    LF.tutGo('laser'); LF.release(TT.swipe(200, y)); const l0 = { walls: LF.G.p.walls.length, coach: TT.coach() };
    LF.release(U); const l1 = LF.G.hands.length;
    LF.release(L); const lz = { lasers: LF.G.lasers.length, coach: TT.coach() };
    LF.release(Z); const lb = { cells: LF.G.cells.filter(c => c.own === 'p').length, coach: TT.coach() };
    LF.release(Lfar); const lf = { lasers: LF.G.lasers.length, coach: TT.coach(), slots: LF.G.p.slots.filter(Boolean).length };
    LF.release(L); const l2 = LF.G.lasers.filter(c => c.own === 'p').length;
    return { sane, zOk, h0, h1, l0, l1, lz, lb, lf, l2 };
  });
  check('a U reads as a hand and an L as a laser (sanity)', r.sane, r);
  check('the hand lesson: a ^ makes no star, a U makes the hand', r.h0.stars === 0 && /Draw a U/.test(r.h0.coach) && r.h1 === 1, r);
  check('the laser lesson starts with the battery: no wall, no hand, no cannon yet; a lightning bolt makes the battery', r.zOk && r.l0.walls === 0 && /Draw a lightning bolt/.test(r.l0.coach) && r.l1 === 0 && r.lz.lasers === 0 && r.lb.cells === 1 && /an L inside its ring/.test(r.lb.coach), r);
  check('an L far from the battery makes no cannon (and spends no slot); one inside its ring does', r.lf.lasers === 0 && r.lf.slots === 0 && /inside your battery's ring/.test(r.lf.coach) && r.l2 === 1, r);
  check('the later lessons: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3b. the laser lesson goes on to the mirror: zap the bot, then an M across their laser bounces it back ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const y = LF.H * 0.72, seen = [];
    const seg = pts => pts.flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]);
    const M = (x, y, s = 60) => seg([{ x: x - s / 2, y: y + s / 3 }, { x: x - s / 4, y: y - s / 3 }, { x, y: y + s / 6 }, { x: x + s / 4, y: y - s / 3 }, { x: x + s / 2, y: y + s / 3 }]);
    const note = () => { const c = TT.coach(); if (c && seen[seen.length - 1] !== c) seen.push(c); };
    const run = (sec, f) => { for (let t = 0; t < sec; t += 1 / 30) { LF.step(1 / 30, 30); note(); if (f()) return true; } return false; };
    LF.tutGo('laser');
    LF.release(seg([{ x: 216, y: y + 32 }, { x: 192, y: y + 62 }, { x: 208, y: y + 58 }, { x: 184, y: y + 88 }]));   // a lightning bolt
    const cell = LF.G.cells.find(c => c.own === 'p');
    LF.release(seg([{ x: cell.x - 10, y: cell.y - 70 }, { x: cell.x - 10, y: cell.y - 20 }, { x: cell.x + 40, y: cell.y - 20 }]));   // L inside its ring
    const can = LF.G.lasers.find(c => c.own === 'p');
    LF.flickStar(TT.flick({ x: can.x, y: can.y }, 0, -140));   // aimed up at the bot
    const asked = run(14, () => LF.T.part === 'block' && /Draw an M/.test(TT.coach()));
    const hint = LF.T.hint && LF.T.hint.kind, fc = LF.T.foeC;
    if (fc) LF.release(M(fc.x, LF.H * 0.6));
    const mirrors = LF.G.mirrors.filter(m => m.own === 'p').length;
    const bounced = run(12, () => LF.T.part === 'counter');
    return { asked, hint, mirrors, bounced, seen };
  });
  check('the laser lesson: once your laser zaps the bot, theirs charges and the guide says to draw an M (with its hint)', r.asked && r.hint === 'm' && r.seen.some(c => /Zapped/.test(c)), r);
  check('an M across their line makes your Mirror, and it bounces their beam back (on to the counter)', r.mirrors === 1 && r.bounced && r.seen.some(c => /Bounced right back/.test(c)), r);
  check('the laser lesson\'s mirror: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 4. coins: a save from before training chests held coins gets the ones it opened, once ----------
{
  const UP = { v: 8, step: 'upgrade', got: true, won: 1, opened: 1, chest: 0, old: false,
    mats: { Na: 2, Cl: 2, Si: 2, O: 4, H: 1, F: 1, C: 0, Ag: 0, Li: 0 }, lvl: { spear: 1, wall: 1 }, own: { spear: 1, wall: 1 }, bp: { crawler: 1 } };
  const { page, context, errors } = await open(UP);
  const a = await E(page, () => ({ coins: LFProgress.coins(), cp: LF.ob.cp, step: LF.ob.step, cost: LF.prog.upCoins('spear') }));
  check('an old save on its first upgrade is paid its chest\'s 100 coins, and the upgrade costs 50', a.coins === 100 && a.cp === 1 && a.step === 'upgrade' && a.cost === 50, a);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G); await page.waitForTimeout(200);
  check('...only once: a reload pays nothing more', await E(page, () => LFProgress.coins() === 100 && LF.ob.cp === 1));
  check('coins: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 5. the Lab in any order: upgrading and creating cards always leads on to the new card's lesson ----------
// (creating the Acid Crawler before your first upgrade used to send that upgrade past the rest of training: "Fight", a plain game)
{
  const { page, context, errors } = await open();
  const stage = (n, acts) => E(page, ({ n, acts }) => {   // chest n just won (the cards of the chests before it made), then the Lab's moves in this order
    const o = LF.ob;
    for (let i = 1; i < n; i++) for (const k of [].concat(LF.CHESTS[i].bp || [])) { o.bp[k] = 1; o.own[k] = 1; }
    Object.assign(o, { step: 'chest', won: n, opened: n - 1, chest: 1, got: true, cp: n - 1 });
    LF.openChest(); const seen = [o.step], ok = [];
    for (const a of acts) { const [v, k] = a.split(':'); ok.push(v === 'c' ? LF.craft(k) : LF.upgrade(k)); seen.push(o.step); }
    LF.goHome();
    return { seen, ok, go: document.querySelector('#hub .hbattle').textContent };
  }, { n, acts });
  const fresh = async () => { await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G); };
  const ORDERS = [
    [1, ['u:spear', 'c:crawler'], 'crawl'], [1, ['c:crawler', 'u:spear'], 'crawl'], [1, ['c:crawler', 'u:spear', 'u:wall'], 'crawl'],
    [2, [], 'done'], [2, ['u:crawler', 'u:spear'], 'done']   // the second chest is training's last
  ];
  for (const [n, acts, les] of ORDERS) {
    await fresh();
    const r = await stage(n, acts);
    check(`after chest ${n}: ${acts.join(', ')} → ${les}, and FIGHT still says FIGHT`, r.ok.every(Boolean) && (les === 'done' || !r.seen.includes('done')) && r.seen.at(-1) === les && r.go === 'FIGHT', r);
  }
  check('the Lab in any order: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 6. a save the old order sent to "done" after game 1 loads back into training ----------
for (const [what, mats, want] of [['a card still to upgrade', { Si: 2, O: 4 }, 'upgrade'], ['nothing left to upgrade', {}, 'crawl']]) {
  const STUCK = { v: 9, step: 'done', got: true, won: 1, opened: 1, chest: 0, cp: 0, old: false,
    mats: Object.assign({ Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0, Li: 0 }, mats), lvl: { spear: 2, wall: 1 }, own: { spear: 1, wall: 1, crawler: 1 }, bp: { crawler: 1 } };
  const { page, context, errors } = await open(STUCK);
  const a = await E(page, () => ({ step: LF.ob.step, done: LFProgress.tutorialDone() }));
  check(`stuck at "done" after game 1, ${what}: back in training at ${want}`, a.step === want && !a.done, a);
  if (want === 'upgrade') {
    const b = await E(page, () => ({ ok: LF.upgrade('wall'), step: LF.ob.step }));
    check('...and the upgrade leads on to game 2\'s lesson', b.ok && b.step === 'crawl', b);
  }
  check(`stuck save (${what}): no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7. the later cards: no card before its clearance, then its lesson from the Lab, once ----------
{
  const { page, context, errors } = await open();
  const a = await E(page, () => { LFUI.H.dev.skipTutorial(); document.querySelectorAll('.ov').forEach(e => e.remove());
    return { step: LF.ob.step, own: Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).sort().join(), bp: Object.keys(LF.ob.bp).filter(k => LF.ob.bp[k] && !LF.ob.own[k]), learn: LF.toLearn('hand') }; });
  check('training leaves you with its three cards and no others', a.step === 'done' && a.own === 'crawler,spear,wall' && !a.bp.length && !a.learn, a);
  const b = await E(page, () => { LFProgress.dev.addRp(300); const o = LF.ob, got = ['hand', 'ball'].map(k => o.bp[k]), ok = [LF.toLearn('hand'), LF.craft('hand'), LF.toLearn('hand'), LF.craft('ball'), LF.toLearn('ball')]; return { got, ok, laser: o.bp.laser }; });
  check('Clearance 2: the Rubber Hand and the Bouncy Bomb, with the atoms to make them; the hand has a lesson once it is made', b.got.every(Boolean) && b.ok[0] === null && b.ok[1] && b.ok[2] === 'hand' && b.ok[3] && b.ok[4] === null && !b.laser, b);
  await E(page, () => { document.querySelectorAll('.ov').forEach(e => e.remove()); LF.openSheet('hand'); }); await page.waitForTimeout(500);
  const c = await E(page, () => { const l = document.getElementById('dpLearn'); if (!l) return null; l.click(); return { mode: LF.T.mode, step: LF.T.step, coach: TT.coach() }; });
  check('its panel has Learn: the hand lesson starts', c && c.mode === 'tut' && c.step === "hand" && /Draw a U/.test(c.coach), c);
  const d = await E(page, () => { const won = [LF.ob.won, LF.ob.opened]; LF.tutGo('match3'); const les = LF.ob.les.hand; LF.prog.hurt('b', 999); TT.until(() => !document.getElementById('over').hidden, 4);
    const t = document.getElementById('over').textContent; document.getElementById('rematch').click(); return { les, t, scr: LF.scr, step: LF.ob.step, same: LF.ob.won === won[0] && LF.ob.opened === won[1], learn: LF.toLearn('hand') }; });
  check('the lesson, then a match: learnt once, no chest, and Home again', d.les === 1 && /Lesson complete/.test(d.t) && d.scr === 'home' && d.step === 'done' && d.same && d.learn === null, d);
  await E(page, () => { LFProgress.save(); }); await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G);
  const e = await E(page, () => ({ les: LF.ob.les, own: LF.ob.own.hand && LF.ob.own.ball, lab: LFProgress.pro.labMax }));
  check('...and all of it is still so after a reload', e.les.hand === 1 && !e.les.laser && e.own && e.lab === 2, e);
  check('the later cards: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 8. saves from the five-game training: past its second chest you are done, and what you had is yours ----------
for (const [what, o, cards, les] of [
  ['in game 4', { step: 'laser', won: 3, opened: 3, own: { spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1, battery: 1 } }, 'battery,crawler,hand,laser,mirror,spear,wall', 'hand'],
  ['in game 3', { step: 'hand', won: 2, opened: 2, own: { spear: 1, wall: 1, crawler: 1, hand: 1 } }, 'crawler,hand,spear,wall', ''],
  ['finished', { step: 'done', won: 5, opened: 5, own: { spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1, battery: 1, ball: 1, bear: 1 } }, 'ball,battery,bear,crawler,hand,laser,mirror,spear,wall', 'hand,laser']]) {
  const OLD = Object.assign({ v: 9, got: true, chest: 0, cp: o.opened, old: false, mats: { Na: 1, Cl: 1, Si: 1, O: 1, H: 1, F: 1, C: 1, Ag: 1, Li: 1 }, lvl: { spear: 2, wall: 1, hand: 2 }, bp: Object.fromEntries(Object.keys(o.own).map(k => [k, 1])) }, o);
  const { page, context, errors } = await open(OLD);
  // (its Rubber Hand was at level 2, from before the rarities: a Variant is at 3 at the least, so it has gone up, never down)
  const a = await E(page, () => ({ step: LF.ob.step, done: LFProgress.tutorialDone(), own: Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).sort().join(), les: Object.keys(LF.ob.les).sort().join(), lvl: LF.ob.lvl.hand, lab: LFProgress.pro.labMax }));
  check(`an old save, ${what}: training done, every card kept, lessons it had finished aren't asked again`, a.step === 'done' && a.done && a.own === cards && a.les === les && a.lvl === 3 && a.lab === 1, a);
  check(`an old save, ${what}: no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
