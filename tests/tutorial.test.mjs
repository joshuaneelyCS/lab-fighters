// Headless checks for the training (the owner, 2026-12-20 and 21: all nine starter constructs, what Dr. Sky says waits for a tap, a briefcase after each of the
// three matches): each lesson starts with both sides healed and every match at
// full health; each lesson makes only the move it is teaching; a throw is taught as hold, slide, let go; the curve lesson (a star bent round their
// wall); the crawler's lesson stopping time once it eats the wall, until you throw, then their wall melting in the acid; the bomb banked round
// their walls; the laser, the mirror that sends theirs back and the one you turn; the water bear's experiment; cooldowns; the three matches and their cases; training cases paying the coins their upgrades now cost; and the Lab's upgrades and new cards, in any order,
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
      said: [], talk: () => { if (!LFUI.guide.talking) return ''; const l = LFUI.guide.lines; TT.said.push(...l); LFUI.guide.skip(); return l.join(' '); },   // everything Dr. Sky is saying, heard and tapped through
      until: (f, sec) => { for (let t = 0; t < sec && !f(); t += 1 / 30) { TT.talk(); LF.step(1 / 30, 30); } return !!f(); },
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

  const say = await E(page, () => TT.talk());
  check('she says what drawing does, and hands you the Salt Ninja Star', /comes to life/.test(say) && /Salt Ninja Star/.test(say), say);
  const w = await E(page, () => { LF.release(TT.swipe(200, LF.H * 0.75)); return { walls: LF.G.p.walls.length, coach: TT.coach() }; });
  check('the star lesson makes only stars: a swipe raises no wall, and the guide says what to draw', w.walls === 0 && /Draw an arrowhead/.test(w.coach), w);

  const s0 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const at = s => { while (LF.T.clock < t0 + s) LF.step(1 / 30, 30); return [TT.coach(), LF.T.hint && LF.T.hint.kind, LFUI.guide.talking]; }, t0 = LF.T.clock;
    const o = { early: at(0.1), mid: at(1.9), late: at(2.5), say: TT.talk(), then: [TT.coach(), LF.T.hint && LF.T.hint.kind], stars: LF.stars('p').length }; return o;
  });
  check('your first star drawn: two seconds to watch it form, with nothing said and nothing shown', s0.early.join() === ',,false' && s0.mid.join() === ',,false', s0);
  check('...then "It\'s real!", and how to throw it', s0.late[2] === true && /It’s real!/.test(s0.say) && /don’t flick it/.test(s0.say) && /Hold/.test(s0.then[0]) && s0.then[1] === 'flick' && s0.stars === 1, s0);
  const s1 = await E(page, () => {
    const d = LF.stars('p')[0]; if (!d) return { star: false };
    LF.flickStar(TT.flick(d, 0, -90));
    const hit = TT.until(() => TT.hits('b') > 0, 8);
    const hp = LF.G.b.hp; let held = 0; for (let t = 0; t < 6; t += 0.1) { LF.step(0.1, 30); if (LFUI.guide.talking) held++; } const stay = LF.T.step;   // (what she says about it stays till it is tapped, and so does the lesson)
    TT.until(() => LF.T.step !== 'spear', 4); return Object.assign({ held, stay }, {
    star: true, hit, hp, step: LF.T.step, after: LF.G.b.hp, walls: LF.G.b.walls.length, coach: TT.coach() });
  });
  check('the next lesson waits for your tap on what she says about this one', s1.held > 30 && s1.stay === 'spear', s1);
  check('a thrown star hits their robot, for double: 250 → 150', s1.star && s1.hit && s1.hp === 150, s1);
  check('next: the curve lesson, their wall in the way, and their health back', s1.step === 'curve' && s1.after === 250 && s1.walls === 1 && /wall/i.test(s1.coach), s1);

  const c1 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const d = LF.stars('p')[0], hint = LF.T.hint && LF.T.hint.kind, coach = TT.coach();
    LF.flickStar(TT.flick(d, 0, -90));
    const blocked = TT.until(() => LF.G.log.some(e => e.type === 'block' && e.own === 'b'), 8), w = LF.G.b.walls[0];
    return { hint, coach, blocked, hp: LF.G.b.hp, wall: w && w.hp === w.max, after: TT.coach(), again: LF.T.hint && LF.T.hint.kind };
  });
  check('with a star waiting, the guide shows a bowed flick', c1.hint === 'curve' && /curve/i.test(c1.coach), c1);
  check('a straight throw is blocked by their wall: no damage, the wall stays whole, and the guide says to bow it', c1.blocked && c1.hp === 250 && c1.wall && /in a curve/.test(c1.after) && c1.again === 'spear', c1);

  const c2 = await E(page, () => {
    LF.release(TT.hat(200, LF.H * 0.75)); const d = LF.stars('p')[0];
    LF.flickStar(TT.bow(d, 0.24 * LF.H, 1));
    const cv = !!d.cv, n = TT.hits('b'), blocks = LF.G.log.filter(e => e.type === 'block').length;
    const hit = TT.until(() => TT.hits('b') > n, 10), hp = LF.G.b.hp, coach = TT.coach();
    const passed = LF.G.log.filter(e => e.type === 'block').length === blocks;
    TT.until(() => LF.T.step !== 'curve', 4);
    return { cv, hit, passed, hp, coach, step: LF.T.step, after: LF.G.b.hp };
  });
  check('the bowed flick (as the guide draws it) curves round the wall onto their robot: 250 → 150', c2.cv && c2.hit && c2.passed && c2.hp === 150 && /Round the wall/.test(c2.coach), c2);
  check('next: the wall lesson', c2.step === 'wall' && c2.after === 250, c2);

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
  check('their star blocked: on to the Rubber Hand', w2.came && w2.blocked && w2.step === 'hand', w2);
  const m1 = await E(page, () => { LF.prog.hurt('b', 120); LF.tutGo('match'); return { hp: [LF.G.p.hp, LF.G.b.hp], gap: LF.G.bot.sk.gap0 }; });
  check('the match starts with both sides at full health', m1.hp[0] === FULL && m1.hp[1] === FULL, m1);

  const r = await E(page, () => {
    LF.prog.hurt('p', 999); TT.until(() => !document.getElementById('over').hidden, 4);
    const btn = document.getElementById('rematch').textContent; document.getElementById('rematch').click();
    return { btn, step: LF.T.step, hp: [LF.G.p.hp, LF.G.b.hp], gap: LF.G.bot.sk.gap0 };
  });
  check('a lost match, retried, starts over at full health, against a slightly slower bot', r.gap > m1.gap && r.btn === 'Try again' && r.step === 'match' && r.hp[0] === FULL && r.hp[1] === FULL, r);
  check('lessons: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 1b. one of each card in the lessons too, as in a match (the owner, 2026-12-17: three stars at once taught the wrong game) ----------
{
  const { page, context, errors } = await open();
  const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card);
  const a = await E(page, () => {
    const busy = () => LF.G.p.slots.filter(Boolean).map(o => o.card);
    LF.release(TT.hat(200, LF.H * 0.75)); const one = LF.stars('p').length, s1 = busy(); LF.step(2.4, 30); TT.talk();
    LF.release(TT.hat(120, LF.H * 0.75)); LF.release(TT.hat(280, LF.H * 0.75));
    return { one, s1, stars: LF.stars('p').length, slots: busy(), coach: TT.coach(), hint: LF.T.hint && LF.T.hint.kind };
  });
  check('a second and third ^ while your star waits make nothing: one star, one slot', a.one === 1 && a.stars === 1 && a.s1.join() === 'spear' && a.slots.join() === 'spear', a);
  check('...and the guide says to hold, slide and let go of the one you have', /Hold.*slide.*let go/i.test(a.coach) && a.hint === 'flick', a);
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
  const cd = await E(page, () => {
    LF.tutGo('hand'); TT.until(() => LF.T.hint && LF.T.hint.kind === 'hand', 6); TT.talk(); const K = LFUI.H.cdOf, o = { cd: [Math.round(K('hand')), Math.round(K('wall'))] }; TT.said.length = 0;
    const f = () => { const kind = LF.T.hint.kind; for (const S of LF.hintPaths(LF.T.hint)) { const P = S.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q]); if (kind === 'flick') LF.flickStar(P); else LF.release(P); } };
    for (let t = 0; t < 40 && LF.T.step === 'hand'; t += 0.1) { if (LFUI.guide.talking && /cooldown/.test(LFUI.guide.lines.join())) { o.slots = LF.G.p.slots.filter(Boolean).map(s => [s.card, Math.round(s.dur)].join(':')); o.lit = LFUI.guide.now; o.lines = LFUI.guide.lines; } TT.talk(); if (LF.T.hint && !LF.T.after && !LF.drawing) f(); LF.step(0.1, 30); }
    o.step = LF.T.step; o.left = LF.G.p.slots.filter(Boolean).length; return o;
  });
  check('after the hand: why not use it every time? Cooldowns, with the real seconds, and a hand and a wall cooling in your slots', cd.slots && cd.slots.slice().sort().join() === [`hand:${cd.cd[0]}`, `wall:${cd.cd[1]}`].join() && cd.lines.length === 4 && /only 3 can cool down at once/.test(cd.lines[1]) && cd.lines[2].includes(cd.cd[0] + ' seconds') && cd.lines[2].includes('only ' + cd.cd[1]) && /can’t make another/.test(cd.lines[2]) && cd.cd[0] > cd.cd[1], cd);
  check('...then your slots are free again, and the first match begins', cd.step === 'match' && cd.left === 0, cd);
  check('one of each: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 2. game 2's lesson: the crawler eats the wall, time stops until you throw, their wall melts in the acid ----------
{
  const { page, context, errors } = await open();
  const a = await E(page, () => { LF.tutGo('crawl'); LF.G.b.hp = 230; LF.G.p.hp = 240; LF.release(TT.hat(120, LF.H * 0.72)); return { step: LF.T.step, stars: LF.stars('p').length, walls: LF.G.b.walls.length, coach: TT.coach() }; });
  check('the crawler\'s lesson: two walls of theirs; a ^ makes no star yet', a.step === 'crawl' && a.walls === 2 && a.stars === 0 && /Draw an X/.test(a.coach), a);
  const b = await E(page, () => {
    LF.release(TT.x1(120, LF.H * 0.72)); LF.release(TT.x2(120, LF.H * 0.72));
    const c = LF.G.crawlers[0], made = !!c && c.st === 'idle', ask = { coach: TT.coach(), hint: LF.T.hint && LF.T.hint.kind };
    LF.step(1, 30); const waits = !!c && c.st === 'idle';
    LF.flickStar(TT.flick(c, 0, -90));
    const sent = !!c && c.st === 'crawl', went = TT.coach();
    const ate = TT.until(() => LF.T.gap != null, 20);
    return { made, ask, waits, sent, went, ate, freeze: LF.T.freeze, acids: LF.G.acids.length, coach: TT.coach() };
  });
  check('an X makes a crawler that waits, and the guide says to slide it at a wall', b.made && b.waits && /slide up at a wall/.test(b.ask.coach) && b.ask.hint === 'flick', b);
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
    const melt = TT.coach(); let why = null; for (let i = 0; i < 40 && !why; i++) { if (LFUI.guide.talking) why = LFUI.guide.lines.join(' '); else LF.step(0.05, 30); } LFUI.guide.skip();
    const standing = LF.G.b.walls.length;
    const hit = TT.until(() => LF.G.b.hp < hp, 8), after = LF.G.b.hp, coach = TT.coach();
    TT.until(() => LF.T.step !== 'crawl', 4);
    return { runs, tried, dissolved: !!(wl && wl.dissolved), why, melt, standing, hit, hp, after, coach, step: LF.T.step, end: [LF.G.p.hp, LF.G.b.hp] };
  });
  check('the throw starts time again', d.runs, d);
  check('their bot tries to wall off the gap, in the acid, and the wall melts at once', d.tried && d.dissolved && d.standing === 1 && /melted/i.test(d.melt), d);
  check('Dr. Sky says why: they tried to build a wall, and the acid melted it', /tried to build a wall, but the acid melted it away/.test(d.why) && /Acid pools stop walls/.test(d.why), d);
  check('the star goes through the gap and hits (−50)', d.hit && d.after === d.hp - 50 && /Hit! −50/.test(d.coach), d);
  check('on to the bomb\'s lesson, both sides healed', d.step === 'ball' && d.end[0] === 250 && d.end[1] === 250, d);
  const y = await E(page, () => {     // your own wall, in training: the same, and only the once
    LF.tutGo('match2'); LFUI.guide.skip(); const go = () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.acids = [{ x: LF.C ? LF.C.W / 2 : 195, y: LF.H * 0.7, r: 60, t: 1, fly: 0, zone: 7, landed: true, own: 'b', id: 999 }]; const n = LF.G.p.walls.length; LF.release(Array.from({ length: 12 }, (_, i) => ({ x: 130 + i * 11, y: LF.H * 0.7 }))); const no = LF.G.p.walls.length === n, coach = TT.coach(); let say = ''; for (let i = 0; i < 40 && !say; i++) { if (LFUI.guide.talking) say = LFUI.guide.lines.join(' '); else LF.step(0.05, 30); } LFUI.guide.skip(); return { no, coach, say }; };
    return [go(), go()]; });
  check('your own wall drawn in acid: Dr. Sky says the acid melted it away, the first time', y[0].no && /Your wall melted/.test(y[0].coach) && /You just tried to build a wall, but the acid melted it away/.test(y[0].say) && !y[1].say, y);
  check('the crawler: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. the later cards' lessons: the hand lesson takes only an L; the laser lesson a lightning bolt, then an L inside its ring ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const y = LF.H * 0.72, H = () => { for (const q of LF.pen('ell', 200, y, 70)) LF.release(q); }, two = () => { for (const q of LF.pen('two', 200, y, 70)) LF.release(q); }, L = (x, y) => { for (const q of LF.pen('ell', x + 15, y - 25, 60)) LF.release(q); };   // (an L: its corner at x, y)
    LF.tutGo('hand'); const D = LF.G.p.deck, sane = ['dash', 'tick', 'ell'].map(s => D[LFSlots.at(s)]).join() === 'wall,spear,hand';
    LF.release(TT.hat(200, y)); const h0 = { stars: LF.stars('p').length, coach: TT.coach() };
    H(); const h1 = LF.G.hands.length;
    LF.tutGo('laser'); const zOk = ['bolt', 'ell', 'two'].map(s => LF.G.p.deck[LFSlots.at(s)]).join() === 'battery,laser,mirror';
    LF.release(TT.swipe(200, y)); const l0 = { walls: LF.G.p.walls.length, coach: TT.coach() };
    two(); const l1 = LF.G.hands.length + LF.G.mirrors.length;
    L(180, y + 25); const lz = { lasers: LF.G.lasers.length, coach: TT.coach() };
    for (const q of LF.pen('bolt', 200, y + 60, 64)) LF.release(q); const lb = { cells: LF.G.cells.filter(c => c.own === 'p').length, coach: TT.coach() };
    L(300, y - 85); const lf = { lasers: LF.G.lasers.length, coach: TT.coach(), slots: LF.G.p.slots.filter(Boolean).length };
    L(180, y + 25); const l2 = LF.G.lasers.filter(c => c.own === 'p').length;
    return { sane, zOk, h0, h1, l0, l1, lz, lb, lf, l2 };
  });
  check('the lessons have slots of their own: a line, an arrowhead and an L; then the lightning bolt, the L and the 2', r.sane, r);
  check('the hand lesson: an arrowhead makes no star, an L makes the hand', r.h0.stars === 0 && /Draw an L/.test(r.h0.coach) && r.h1 === 1, r);
  check('the laser lesson starts with the battery: no wall, no mirror, no cannon yet; a lightning bolt makes the battery', r.zOk && r.l0.walls === 0 && /Draw a lightning bolt/.test(r.l0.coach) && r.l1 === 0 && r.lz.lasers === 0 && r.lb.cells === 1 && /an L inside its ring/.test(r.lb.coach), r);
  check('an L far from the battery makes no cannon (and spends no slot); one inside its ring does', r.lf.lasers === 0 && r.lf.slots === 0 && /inside your battery.s ring/.test(r.lf.coach) && r.l2 === 1, r);
  check('the later lessons: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3b. the laser lesson: zap the bot; a 2 across their laser sends it back into their own cannon; then your own beam banked round their wall by a mirror you turn ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const y = LF.H * 0.72, seen = [], o = {}, G = () => LF.G;
    const seg = pts => pts.flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]);
    const M = (x, y, s = 60) => LF.pen('two', x, y, s)[0];
    const note = () => { const c = TT.coach(); if (c && seen[seen.length - 1] !== c) seen.push(c); };
    const run = (sec, f) => { for (let t = 0; t < sec; t += 1 / 30) { TT.talk(); LF.step(1 / 30, 30); note(); if (f()) return true; } return false; };
    LF.tutGo('laser'); o.first = TT.talk(); o.sheet = LF.G.p.deck.filter((k, i) => k && document.querySelectorAll('#slotsYou .slot')[i].classList.contains('has'));
    LF.release(seg([{ x: 216, y: y + 32 }, { x: 192, y: y + 62 }, { x: 208, y: y + 58 }, { x: 184, y: y + 88 }]));   // a lightning bolt
    const cell = LF.G.cells.find(c => c.own === 'p');
    LF.release(seg([{ x: cell.x - 10, y: cell.y - 70 }, { x: cell.x - 10, y: cell.y - 20 }, { x: cell.x + 40, y: cell.y - 20 }]));   // L inside its ring
    const can = LF.G.lasers.find(c => c.own === 'p');
    LF.flickStar(TT.flick({ x: can.x, y: can.y }, 0, -140));   // aimed up at the bot
    o.asked = run(14, () => LF.T.part === 'block' && /Draw a 2/.test(TT.coach()));
    o.hint = LF.T.hint && LF.T.hint.kind; const fc = LF.T.foeC;
    if (fc) LF.release(M(fc.x, LF.H * 0.6));
    o.mirrors = LF.G.mirrors.filter(m => m.own === 'p').length;
    o.back = run(12, () => LF.T.part === 'done'); o.own = fc && fc.st; o.hp = [LF.G.p.hp, LF.G.b.hp];
    o.bank = run(6, () => LF.T.part === 'bank'); o.saidBank = TT.said.slice(-3).join(' '); note();
    // the bank shot
    const c = LF.T.bankC, W = LF.G.b.walls[0], st = LF.stagedOf('p'); o.wall = !!W; o.ch = c.st; o.hint2 = LF.T.hint && LF.T.hint.kind; LF.step(3, 30); o.held = c.st === 'charge';
    LF.release(M(c.x + c.ux * 40, LF.H * 0.9)); o.off = { m: LF.G.mirrors.length, coach: TT.coach(), slots: LF.G.p.slots.filter(Boolean).length };
    LF.release(M(LF.T.hint.x, LF.T.hint.fy * LF.H)); const m = LF.G.mirrors[0]; o.made = !!m; o.onLine = m && Math.abs((m.x - c.x) * c.uy - (m.y - c.y) * c.ux) < 1; o.hint3 = LF.T.hint && LF.T.hint.kind; o.want = LF.T.turnA; o.coach3 = TT.coach();
    const arc = to => Array.from({ length: 17 }, (_, i) => ({ x: m.x + Math.cos(to * i / 16) * m.w / 2, y: m.y + Math.sin(to * i / 16) * m.w / 2 }));
    LF.dragMirror(m, arc(LF.T.turnA * 0.45)); o.short = { set: !!m.set, coach: TT.coach(), st: c.st }; LF.step(1, 30); o.stillHeld = c.st === 'charge' && c.hold;
    LF.turnMirror(m, 0); LF.dragMirror(m, arc(LF.T.turnA + 0.1)); o.set = !!m.set; o.snap = Math.abs(m.a - LF.T.turnA) < 1e-6; o.coach4 = TT.coach(); const hp = LF.G.b.hp;
    o.hit = run(12, () => LF.T.part === 'done'); o.took = hp - LF.G.b.hp; o.whole = LF.G.b.walls.length === 1; o.lock = LF.G.log.some(e => e.type === 'lock') || m.set;
    run(8, () => LF.T.step !== 'laser'); o.next = LF.T.step; o.seen = seen; o.dmg = LF.CARDS.laser.dmg; return o;
  });
  check('she says a laser needs a battery to work; your slots have the battery and the cannon now, and nothing you haven\'t learned', /need others to work/.test(r.first) && ['battery', 'laser'].every(k => r.sheet.includes(k)) && !r.sheet.includes('bear'), [r.first, r.sheet]);
  check('the laser lesson: once your laser zaps the bot, theirs charges and the guide says to draw a 2 (with its hint)', r.asked && r.hint === 'mirror' && r.seen.some(c => /Zapped/.test(c)), r);
  check('a 2 across their line makes your Mirror, and their beam goes straight back and burns their own cannon', r.mirrors === 1 && r.back && r.own === 'gone' && r.seen.some(c => /their own cannon/.test(c)) && r.hp[0] === 250, r);
  check('she tells you mirrors turn, and lock once a beam hits them', r.bank && /turn a Mirror/.test(r.saidBank) && /locked in place/.test(r.saidBank), r.saidBank);
  check('the bank: your cannon stands ready and waits, its line off to the side past their wall; a 2 off the line is taken back', r.wall && r.held && r.hint2 === 'mirror' && r.off.m === 0 && r.off.slots === 0 && /Not on the line/.test(r.off.coach), r);
  check('...a 2 on it is set right on the line, and the hand shows how to turn it', r.made && r.onLine && r.hint3 === 'turn' && Math.abs(r.want) > 0.2 && /drag it round/.test(r.coach3), r);
  check('...not turned far enough: another go, and the cannon still waits', !r.short.set && /Not quite/.test(r.short.coach) && r.stillHeld, r);
  check('...turned near enough it snaps to the line that works, and the beam goes round their wall onto their robot, for double', r.set && r.snap && /Locked on/.test(r.coach4) && r.hit && r.took === 200 && r.whole && r.seen.some(c => /Bank shot/.test(c)) && r.next === 'bear', r);
  check('the laser lesson\'s mirrors: no page errors', errors.length === 0, errors.join(' | '));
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
    for (const k of n > 2 ? ['hand', 'battery', 'laser', 'mirror', 'bear'] : ['hand']) { o.bp[k] = 1; o.own[k] = 1; }   // (handed over before it)
    Object.assign(o, { step: 'chest', won: n, opened: n - 1, chest: 1, got: true, cp: n - 1 });
    LF.openChest(); const seen = [o.step], ok = [];
    for (const a of acts) { const [v, k] = a.split(':'); ok.push(v === 'c' ? LF.craft(k) : (LF.create(k, LFRarity.need(k, o.lvl[k]) - o.cards[k]), LF.upgrade(k))); seen.push(o.step); }
    LF.goHome();
    return { seen, ok, go: document.querySelector('#hub .hbattle').textContent };
  }, { n, acts });
  const fresh = async () => { await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G); };
  const ORDERS = [
    [1, ['u:spear', 'c:crawler', 'c:ball'], 'crawl'], [1, ['c:ball', 'c:crawler', 'u:spear'], 'crawl'], [1, ['c:crawler', 'u:spear', 'u:wall', 'c:ball'], 'crawl'], [1, ['c:ball', 'u:spear'], 'create'],
    [2, ['c:battery', 'c:laser', 'c:mirror', 'c:bear'], 'laser'], [2, ['c:bear', 'c:mirror', 'c:laser', 'c:battery'], 'laser'], [2, ['c:laser', 'c:bear'], 'create2'], [3, [], 'bye'], [3, ['u:crawler', 'u:spear'], 'bye']   // the second has four blueprints and their atoms; the third is training's last
  ];
  for (const [n, acts, les] of ORDERS) {
    await fresh();
    const r = await stage(n, acts);
    check(`after chest ${n}: ${acts.join(', ')} → ${les}, and FIGHT still says FIGHT`, r.ok.every(Boolean) && !r.seen.includes('done') && r.seen.at(-1) === les && r.go === 'FIGHT', r);
  }
  check('the Lab in any order: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 6. a save the old order sent to "done" after game 1 loads back into training ----------
for (const [what, mats, want] of [['a card still to upgrade', { Si: 2, O: 4 }, 'upgrade'], ['nothing left to upgrade', {}, 'create']]) {
  const STUCK = { v: 9, step: 'done', got: true, won: 1, opened: 1, chest: 0, cp: 0, old: false,
    mats: Object.assign({ Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0, Li: 0 }, mats), lvl: { spear: 2, wall: 1 }, own: { spear: 1, wall: 1, crawler: 1 }, bp: { crawler: 1 } };
  const { page, context, errors } = await open(STUCK);
  const a = await E(page, () => ({ step: LF.ob.step, done: LFProgress.tutorialDone() }));
  check(`stuck at "done" after game 1, ${what}: back in training at ${want}`, a.step === want && !a.done, a);
  if (want === 'upgrade') {
    const b = await E(page, () => ({ ok: LF.create('wall', 2) && LF.upgrade('wall'), step: LF.ob.step }));
    check('...and the upgrade leads on to the bomb, whose blueprint and atoms the first case holds now', b.ok && b.step === 'create' && await E(page, () => LF.ob.bp.ball === 1 && !LF.ob.own.ball && LF.craft('ball') && LF.ob.step === 'crawl'), b);
  }
  check(`stuck save (${what}): no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7. the training leaves you with all nine starter cards; someone who trained before it had them has their lessons in the Lab ----------
{
  const { page, context, errors } = await open();
  const a = await E(page, () => { LFUI.H.dev.skipTutorial(); document.querySelectorAll('.ov').forEach(e => e.remove());
    return { step: LF.ob.step, own: Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).sort().join(), bp: Object.keys(LF.ob.bp).filter(k => LF.ob.bp[k] && !LF.ob.own[k]), learn: ['hand', 'ball', 'laser', 'bear'].map(k => LF.toLearn(k)) }; });
  check('training leaves you with its nine cards and no others, nothing left to learn', a.step === 'done' && a.own === 'ball,battery,bear,crawler,hand,laser,mirror,spear,wall' && !a.bp.length && a.learn.every(x => x === null), a);
  const a2 = await E(page, () => { LFProgress.dev.addRp(300); return { lab: LFProgress.pro.labMax, own: Object.keys(LF.ob.bp).filter(k => LF.ob.bp[k] && !LF.ob.own[k]).sort().join(), want: LFLabs.constructs(300).slice(9).sort().join() }; });
  check('by Clearance 2 there are eight more to make: three won on the way, five it opens', a2.lab === 2 && a2.own === a2.want && a2.own.split(',').length === 8, a2);
  check('nine cards: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  // trained before 2026-12-20: the star, the wall and the crawler, and at Clearance 1
  const { page, context, errors } = await open({ v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, cp: 2, old: false, les: {}, clr: 1, mats: {}, lvl: { spear: 2, wall: 1 }, own: { spear: 1, wall: 1, crawler: 1 }, bp: { spear: 1, wall: 1, crawler: 1 } });
  await E(page, () => document.querySelectorAll('.ov').forEach(e => e.remove()));
  const b = await E(page, () => { const o = LF.ob, ks = ['hand', 'ball', 'battery', 'laser', 'mirror', 'bear'], got = ks.map(k => o.bp[k]), no = LF.toLearn('hand'), ok = ks.map(k => LF.craft(k)); return { got, no, ok, learn: ks.map(k => LF.toLearn(k)) }; });
  check('someone who trained before gets the other six blueprints and the atoms to make them, then a lesson each', b.got.every(Boolean) && b.no === null && b.ok.every(Boolean) && b.learn.join() === 'hand,ball,laser,laser,laser,bear', b);
  await E(page, () => { document.querySelectorAll('.ov').forEach(e => e.remove()); LF.openSheet('hand'); }); await page.waitForTimeout(500);
  const c = await E(page, () => { const l = document.getElementById('dpLearn'); if (!l) return null; l.click(); return { mode: LF.T.mode, step: LF.T.step, coach: TT.coach() }; });
  check('its panel has Learn: the hand lesson starts', c && c.mode === 'tut' && c.step === 'hand' && /Draw an L/.test(c.coach), c);
  const d = await E(page, () => { const won = [LF.ob.won, LF.ob.opened]; LF.tutGo('match4'); const les = LF.ob.les.hand; LF.prog.hurt('b', 999); TT.until(() => !document.getElementById('over').hidden, 4);
    const t = document.getElementById('over').textContent; document.getElementById('rematch').click(); return { les, t, scr: LF.scr, step: LF.ob.step, same: LF.ob.won === won[0] && LF.ob.opened === won[1], learn: LF.toLearn('hand') }; });
  check('the lesson, then a match: learnt once, no case, and Home again', d.les === 1 && /Lesson complete/.test(d.t) && d.scr === 'home' && d.step === 'done' && d.same && d.learn === null, d);
  await E(page, () => { LFProgress.save(); }); await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G);
  const e = await E(page, () => ({ les: LF.ob.les, own: LF.ob.own.hand && LF.ob.own.bear }));
  check('...and all of it is still so after a reload', e.les.hand === 1 && !e.les.laser && e.own, e);
  check('the lessons from the Lab: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7b. the whole training, played by doing what the moving hand shows and nothing else: every card handed over, every lesson saved ----------
// On the numbers the game is built with, and on the ones published from the Balance Lab on 2026-12-20: training is played with whatever is out (js/net/balance.js), so no lesson may hang on a number
const OUT = { 'ball.cd': 4, 'ball.dmg': 25, 'battery.cd': 6, 'battery.life': 25, 'bear.cd': 11, 'bear.dmg': 0, 'bear.pud': 16, 'bear.wet': 13, 'crawler.cd': 10, 'crawler.pLife': 7, 'crawler.speed': 0.15, 'frog.cd': 8, 'frog.life': 8, 'frog.smash': 20, 'fungus.cd': 15, 'fungus.hp': 50, 'hand.cd': 12, 'hand.life': 20, 'hand.reachUp2': 1, 'hand.reachUp3': 1, 'hand.reachUp4': 1, 'laser.cd': 14, 'laser.lifeOn': false, 'laser.pLife': 20, 'laser.pOn': true, 'match.cdAll': 1, 'mirror.laserK': 0.4, 'mirror.life': 10, 'mirror.widthUp2': 1, 'mirror.widthUp3': 1, 'mirror.widthUp4': 1, 'puffs.cd': 20, 'puffs.dmg': 10, 'puffs.hp': 25, 'spear.cd': 6, 'spear.pLife': 15, 'tree.cd': 20, 'tree.hp': 50, 'tree.lifeOn': false, 'wall.cd': 7, 'wall.life': 30, 'wall.lifeOn': false, 'well.cd': 14, 'well.field': 100, 'well.slow': 0.35 };
for (const bal of [null, OUT]) {
  const { page, context, errors } = await open(), on = bal ? 'on the published balance: ' : '';
  if (bal) check('the published balance is taken up in training', await E(page, q => { LF.balanceSet('live', { cfg: LFBalance.unpack(q, 'out'), src: 'version 11' }); LF.tutStart(); return LF.BAL.src === 'version 11' && LF.CARDS.ball.dmg === 25; }, bal));
  const r = await E(page, () => {
    const out = { path: [], has: {}, words: new Set(), hold: {}, saved: {} }, G = () => LF.G;
    const own = () => Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).length;
    const follow = () => { const h = LF.T.hint, P = LF.hintPaths(h); if (h.kind === 'turn') return LF.dragMirror(LF.G.mirrors.find(m => m.own === 'p'), P[0]); if (/^(flick|curve|bank)$/.test(h.kind)) { const s = LF.G; const st = [...s.shots.filter(d => d.staged && d.own === 'p'), ...s.crawlers.filter(c => c.own === 'p' && c.st === 'idle'), ...s.bears.filter(b => b.own === 'p' && b.st === 'idle'), ...s.lasers.filter(c => c.own === 'p' && c.st === 'idle')].pop(); LF.flickStar(P[0].flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]), st); } else for (const p of P) LF.release(p.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q])); };
    const says = () => { let g = 0; while (LFUI.guide.talking && g++ < 12) { out.words.add('x'); LFUI.guide.lines.forEach(l => out.words.add(l)); LFUI.guide.skip(); } out.words.delete('x'); };
    const win = () => { LF.prog.hurt('b', 999); LF.step(3, 30); };
    const play = (from, end) => { LF.tutStart(); let tries = 0, t = 0; while (LF.T.step !== end && LF.ob.step !== end && t < 200 && tries < 60) { says(); if (LF.T.step === end || LF.ob.step === end) break; if (out.path.at(-1) !== LF.T.step) { out.path.push(LF.T.step); out.has[LF.T.step] = own(); out.saved[LF.T.step] = LF.ob.step; } if (LF.T.hint && !LF.T.after) { tries++; follow(); } LF.step(0.1, 30); t += 0.1; } says(); out.path.push(LF.scr === 'arena' ? LF.T.step : LF.ob.step); out.hold[LF.T.step] = { tries, t: Math.round(t) }; };
    play('spear', 'match'); win(); out.c1 = [LF.ob.step, LF.ob.won, LF.ob.chest]; LF.goHome(); LF.openChest(); LF.create('spear', 2); LF.upgrade('spear'); LF.craft('crawler'); LF.craft('ball'); out.lab = LF.ob.step; LF.goHome();
    play('crawl', 'match2'); win(); out.c2 = [LF.ob.step, LF.ob.won, LF.ob.chest]; LF.goHome(); LF.openChest(); out.lab2 = [LF.ob.step, own()]; for (const k of ['battery', 'laser', 'mirror', 'bear']) LF.craft(k); out.lab3 = [LF.ob.step, own(), ['C', 'Li', 'Ag'].map(m => LF.ob.mats[m]).join('')]; LF.goHome(); play('laser', 'swap');
    out.swap = [LF.scr, LF.ob.step, LF.ob.les.bear, LF.ob.deck.join()]; LF.putIn('hand', 3); LF.putIn('crawler', 2); out.six = [LF.ob.step, LF.ob.deck.join()]; play('match3', 'match3'); out.fought = [LF.G.p.deck.join(), LF.ob.deck.join()];
    LF.step(0.2, 30); win(); out.c3 = [LF.ob.step, LF.ob.won, LF.ob.chest]; out.decks = [LF.ob.deck.join()]; LF.goHome(); LF.openChest(); out.bye = [LF.ob.step, LFProgress.tutorialDone()]; out.decks.push(LF.ob.deck.join()); LFUI.guide.skip(); LFUI.H.farewell(); out.decks.push(LF.ob.deck.join()); out.after = [LF.kit.K.on, LFProgress.tutorialDone()]; out.end = [LF.ob.step, own()]; out.les = Object.keys(LF.ob.les).sort().join();
    out.words = [...out.words]; out.long = out.words.filter(w => w && w.length > 150); out.wrong = out.words.filter(w => /\bcards?\b|\bchests?\b|counter/i.test(w)); return out;
  });
  check(on + 'every lesson is passed by copying the moving hand, in order', r.path.join() === 'spear,curve,wall,hand,match,crawl,ball,match2,laser,bear,swap,match3', r.path);
  check(on + 'after the bear\'s lesson, Home: the six are still the training\'s; from the first one you swap they are yours, in the last battle and after it', r.swap.join(' ') === 'home swap 1 wall,spear,bear,laser,mirror,battery' && r.six.join(' ') === 'match3 wall,spear,crawler,hand,mirror,battery' && r.fought.every(d => d === 'wall,spear,crawler,hand,mirror,battery') && r.decks.every(d => d === 'wall,spear,crawler,hand,mirror,battery'), [r.swap, r.six, r.fought, r.decks]);
  check(on + '...each card yours from the moment its lesson begins: 2, then the hand, the crawler and the bomb (built in the Lab), and the second case\'s four (built there too)', [r.has.spear, r.has.hand, r.has.crawl, r.has.ball, r.has.laser, r.has.bear].join() === '2,3,5,5,9,9', r.has);
  check(on + '...and each step saved as it begins', Object.keys(r.saved).every(k => r.saved[k] === k), r.saved);
  check(on + 'each match gives a case: the first the Lab\'s, the second the next four\'s blueprints and just the atoms they take, the last leads to Dr. Sky\'s goodbye, whose last word ends the training, with all nine', r.c1.join() === 'chest,1,1' && r.lab === 'crawl' && r.c2.join() === 'chest,2,1' && r.lab2.join() === 'create2,5' && r.lab3.join() === 'laser,9,000' && r.c3.join() === 'chest,3,1' && r.bye.join() === 'bye,false' && r.after.join() === 'false,true' && r.end.join() === 'done,9' && r.les === 'ball,bear,hand,laser', r);
  check(on + 'Dr. Sky\'s lines all fit (150 letters at most), and say constructs, never cards, chests or counters', r.words.length >= 40 && !r.long.length && !r.wrong.length, [r.words.length, r.long, r.wrong]);
  check(on + 'the whole training: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7b2. the words at the middle and the top are only words: her face is never beside them, only at the bottom as she talks (the owner, 2026-12-20) ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const faces = () => [...document.querySelectorAll('body *')].flatMap(e => [null, '::before', '::after'].map(q => [e, getComputedStyle(e, q)])).filter(([e, c]) => /media\/guide\//.test(c.backgroundImage) && c.visibility === 'visible' && c.content !== 'none' && e.getBoundingClientRect().width > 0 && !e.closest('#over')).length + [...document.images].filter(i => /media\/guide\//.test(i.src) && i.checkVisibility({ visibilityProperty: true }) && i.getBoundingClientRect().width > 0).length;
    const out = { tips: [] }; LF.tutStart(); out.talk = faces(); let g = 0; while (LFUI.guide.talking && g++ < 12) LFUI.guide.clear();
    for (const [t, tone] of [['Draw an M', ''], ['Robot hit!', 'ok'], ['Their laser! Draw an M across its line', 'warn']]) { LF.coach(t, tone); for (const a of document.getAnimations()) if (a.effect.target && a.effect.target.closest('#app')) a.currentTime = 600; out.tips.push([document.getElementById('coachT').textContent === t, faces()]); }
    return out;
  });
  check('a tip at the middle or the top has no face beside it, whatever its tone', r.tips.every(([said, n]) => said && n === 0), r);
  check('...though she is there at the bottom when she talks', r.talk > 0, r);
  check('no page errors (tips)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7c. throwing is hold, slide, let go: the words follow your finger, and a flick that starts off the star says why nothing came ----------
{
  const { page, context, errors } = await open();
  const cdp = await context.newCDPSession(page), ev = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p.x, y: p.y, id: 1 }] : [] });
  const at = (x, y) => E(page, ([x, y]) => LF.toScreen(x, y), [x, y]);
  await E(page, () => { TT.talk(); LF.release(TT.hat(200, LF.H * 0.75)); LF.step(2.4, 30); TT.talk(); LF.step(0.1, 30); });
  const st = await E(page, () => { const d = LF.stars('p')[0]; return { x: d.x, y: d.y, coach: TT.coach(), hint: LF.T.hint.kind }; });
  const words = await E(page, () => { const w = []; LF.T.hintT = 0; for (let i = 0; i < 60; i++) { LF.step(0.05, 20); const b = document.querySelector('#gdHand b').textContent; if (w.at(-1) !== b) w.push(b); } return w.slice(0, 3); });
  check('a star waiting: the hand shows HOLD, then SLIDE, then LET GO', /Hold.*slide.*let go/i.test(st.coach) && words.join() === 'HOLD,SLIDE,LET GO', { st, words });
  await ev('touchStart', await at(st.x + 60, st.y - 60)); for (let i = 1; i < 6; i++) await ev('touchMove', await at(st.x + 60, st.y - 60 - i * 20)); await ev('touchEnd');
  const off = await E(page, () => ({ coach: TT.coach(), stars: LF.stars('p').length }));
  check('a flick that starts beside it: the words say to start with your finger on it', /finger ON it/.test(off.coach) && off.stars === 1, off);
  const say = [];
  await ev('touchStart', await at(st.x, st.y)); say.push(await E(page, () => TT.coach()));
  await ev('touchMove', await at(st.x + 70, st.y - 60)); say.push(await E(page, () => TT.coach()));
  await ev('touchMove', await at(st.x, st.y - 100)); say.push(await E(page, () => TT.coach() + '|' + document.getElementById('coach').classList.contains('ok')));
  await ev('touchEnd'); const thrown = await E(page, () => ({ stars: LF.stars('p').length, hit: TT.until(() => TT.hits('b') > 0, 8), hp: LF.G.b.hp }));
  check('finger down on it: keep holding; sliding off target: where to aim; lined up: let go', /Keep holding/.test(say[0]) && /at their robot/.test(say[1]) && /Let go!\|true/.test(say[2]), say);
  check('...and letting go hits their robot', thrown.stars === 0 && thrown.hit && thrown.hp === 150, thrown);
  check('hold, slide, let go: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7d. what goes wrong in the bomb's and the bear's lessons is taken back, and says why ----------
{
  const { page, context, errors } = await open();
  const r = await E(page, () => {
    const G = LF.G, talk = () => { LF.step(1, 30); TT.talk(); }, o = {};
    LF.tutGo('ball'); talk(); const walls = G.b.walls.map(w => w.x2 - w.x1).length;
    LF.ball('p', 200, LF.H * 0.68, 0, -1); o.walls = walls; o.off = TT.until(() => /Off the walls/.test(TT.coach()), 12); o.left = LF.G.shots.length; o.free = !LF.G.p.slots.some(Boolean); o.hp = LF.G.b.hp; o.hint = LF.T.hint && LF.T.hint.kind;
    LF.tutGo('bear'); talk();
    const X = LF.hintPaths(LF.T.hint).map(p => p.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q])), bear = () => { for (const q of X) LF.release(q); };   // (an X: he is a specimen)
    bear(); let b = LF.G.bears[0]; LF.flickStar(TT.flick({ x: b.x, y: b.y }, -120, 10), b); o.side = { coach: TT.coach(), bears: LF.G.bears.length, part: LF.T.part };
    bear(); b = LF.G.bears[0]; LF.flickStar(TT.flick({ x: b.x, y: b.y }, 0, -140), b); o.sent = LF.T.part; bear(); o.wait = LF.G.bears.length;
    o.trail = TT.until(() => LF.T.part === 'cell', 14); o.gone = !LF.G.bears.length; o.top = Math.min(...LF.G.puds.filter(q => q.own === 'p').map(q => q.y)) / LF.H; o.say1 = TT.said.slice(-2).join(' ');
    LF.battery('p', 60, LF.H * 0.7); LF.step(0.1, 30); o.far = { cells: LF.G.cells.length, coach: TT.coach(), part: LF.T.part }; { const a = document.getElementById('coach').getBoundingClientRect(), b = document.getElementById('slotsYou').getBoundingClientRect(); o.clear = { coach: [a.left, a.right, a.bottom].map(Math.round), slots: Math.round(b.top), w: innerWidth, n: document.querySelectorAll('#slotsYou .slot.has').length }; }
    LF.battery('p', LF.T.bear.x0 - 20, LF.H * 0.68); LF.step(0.1, 30); o.near = { cells: LF.G.cells.length, part: LF.T.part, hp: LF.G.b.hp };
    o.came = TT.until(() => LF.T.part === 'star', 12); o.hpStar = LF.G.b.hp; o.say2 = TT.said.slice(-3).join(' '); LF.step(0.2, 30);
    LF.cast('p', 'spear', 320, LF.H * 0.8); LF.launch('p', 0, -1); o.miss = TT.until(() => /Missed the water/.test(TT.coach()), 8);
    LF.cast('p', 'spear', LF.T.bear.x0, LF.H * 0.86); LF.launch('p', 0, -1);
    for (let t = 0; t < 8 && !LFUI.guide.talking; t += 1 / 30) LF.step(1 / 30, 30); o.brink = { hp: LF.G.b.hp, ion: LF.G.puds.some(q => q.ion), cells: LF.G.cells.length }; LF.step(2, 30); o.brink.still = LF.G.b.hp === o.brink.hp && LF.G.cells.length === 1; o.say3 = TT.talk(); o.shock = TT.until(() => LF.T.part === 'done', 8); o.words = TT.coach(); o.hp2 = LF.G.b.hp; o.me = LF.G.p.hp;
    o.next = TT.until(() => LF.ob.step === 'swap' && LF.scr === 'home', 6); return o;
  });
  check('the bomb\'s lesson: three walls side by side; a bomb straight at them is taken back, with why', r.walls === 3 && r.off && r.left === 0 && r.free && r.hp === 250 && r.hint === 'ball', r);
  check('the bear\'s lesson: sent off to the side, it is taken back; up at them, it goes', /up at them/.test(r.side.coach) && r.side.bears === 0 && r.side.part === 'bear' && r.sent === 'walk' && r.wait === 1, r);
  check('...it walks all the way first, and then she shows you the water it left', r.trail && r.gone && r.top < 0.25 && /trail/.test(r.say1), r);
  check('...a battery too far from the water is taken back; one beside it stays', r.far.cells === 0 && /Right in the water/.test(r.far.coach) && r.far.part === 'cell' && r.near.cells === 1 && r.near.part === 'still' && r.near.hp === r.hpStar, r);
  check('...and the words over the floor stand clear of your slots', r.clear.n === 6 && r.clear.coach[0] >= 0 && r.clear.coach[1] <= r.clear.w && r.clear.coach[2] <= r.clear.slots, r.clear);
  check('...and nothing happens: pure water doesn\'t conduct, it needs something dissolved in it', r.came && /Nothing/.test(r.say2) && /solute/.test(r.say2) && /ninja star made of/i.test(r.say2), r.say2);
  check('...salt in it, and everything stops on the brink of the shock while she says why', r.brink.ion && r.brink.cells === 1 && r.brink.still && /ionized/.test(r.say3) && /MASSIVE damage/.test(r.say3), [r.brink, r.say3]);
  check('...a star that misses the water is asked for again; one along it sets off the shock: 300 off their robot, none off yours', r.came && r.miss && r.shock && /MASSIVE SHOCK! −300/.test(r.words) && r.hp2 === 10 && r.me === 250 && r.next, r);
  const m = await E(page, () => {
    const own = LF.ob.own; for (const k of ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery']) own[k] = LF.ob.bp[k] = 1; LF.ob.step = 'match3'; LF.ob.deck = ['wall', 'spear', 'bear', 'laser', 'mirror', 'battery']; LF.tutStart();
    TT.talk(); const o = { none: LF.G.lasers.length };
    TT.until(() => LF.G.lasers.some(c => c.own === 'b' && c.st === 'charge'), 9); const c = LF.G.lasers.find(c => c.own === 'b'); o.laser = !!c && { uy: c.uy, gate: LF.G.gate }; o.early = TT.coach(); LF.step(1.4, 30); o.coach = TT.coach(); o.hint = LF.T.hint && LF.T.hint.kind;
    const at = LF.G.b.hp; LF.step(2.6, 30); LF.mirror('p', c.x, LF.H * 0.7); o.back = TT.until(() => LF.G.b.hp < at || LF.G.lasers.every(q => q !== c), 14); o.self = LF.G.log.some(e => e.type === 'beamend' && e.self); o.hp = LF.G.b.hp; return o;
  });
  check('the last match opens with their laser; the words say Mirror, and a Mirror sends it back, into their own cannon', m.none === 0 && m.laser && m.laser.uy === 1 && /Draw a 2/.test(m.coach) && m.hint === 'mirror' && m.back && m.self, m);
  // the last match, with a six of your own that has no Mirror, no battery and no bear in it: nothing it says asks for what you haven't got
  const n = await E(page, () => {
    const o = {}; LF.ob.deck = ['wall', 'ball', 'crawler', 'hand', 'laser', 'spear']; LF.tutGo('match3'); TT.talk(); o.deck = LF.G.p.deck.join(); const said = new Set(), hints = new Set();
    for (let t = 0; t < 40; t += 0.1) { LF.G.p.hp = LF.G.b.hp = 250; LF.step(0.1, 30); said.add(TT.coach()); if (LF.T.hint) hints.add(LF.T.hint.kind); } o.said = [...said]; o.hints = [...hints];
    LF.release(LF.hintPaths({ kind: 'laser', x: 200, y: LF.H * 0.76, s: 60 }).flat()); o.dry = TT.coach();
    LF.prog.hurt('p', 999); TT.until(() => !document.getElementById('over').hidden, 8); o.tip = document.getElementById('over').textContent; LF.ob.deck = ['wall', 'spear', 'bear', 'laser', 'mirror', 'battery']; return o;
  });
  check('the last match is fought with your own six, and no tip in it asks for a construct that is not among them', n.deck === 'wall,ball,crawler,hand,laser,spear' && !n.said.some(t => /Their laser!|Power up|Water for/.test(t)) && !n.hints.some(k => /mirror|battery|bear/.test(k)) && /Watch out for their laser/.test(n.tip), n);
  check('what goes wrong: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7d2. the second match: no Rubber Hand of theirs until your first crawler has had its go (the owner, 2026-12-22) ----------
{
  const { page, context, errors } = await open({ v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, cp: 2, old: false, les: { hand: 1 }, mats: {}, lvl: { spear: 1, wall: 1 }, own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 }, bp: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 } });
  const r = await E(page, () => {
    document.querySelectorAll('.ov').forEach(e => e.remove()); LFUI.H.tour(); LF.tutGo('match2'); TT.talk(); LF.bot(true);
    const G = LF.G, K = G.bot.sk, o = { deck: !!G.bot.deck.hand }; Object.assign(K, { hand: 1, hunt: 0, gap0: 0.2, gap1: 0.3, fumble: 0, think: 0 });
    const run = (sec, f = () => false) => { let n = 0; for (let t = 0; t < sec && !f(); t += 1 / 30) { G.p.hp = G.b.hp = 250; G.b.slots = G.b.slots.map(() => null); LF.step(1 / 30, 30); n = Math.max(n, G.hands.filter(h => h.own === 'b').length); } return n; };
    o.before = run(14); LF.crawl('p', 200, LF.H * 0.6); const c = G.crawlers.find(q => q.own === 'p'); o.sent = G.sent1 != null && !!c; if (c && c.st === 'idle') o.sent = LF.sendCrawl('p', 0, -1);
    o.during = run(20, () => !G.crawlers.includes(c)); o.done = !G.crawlers.includes(c); o.after = run(20, () => G.hands.some(h => h.own === 'b')); return o;
  });
  check('match two: no hand of theirs before your first crawler, nor while it is out; after it, they use one', r.deck && r.sent && r.before === 0 && r.during === 0 && r.done && r.after === 1, r);
  check('no page errors (its hand held back)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 7e. the training over again from the developer menu: every lesson and match, and the save untouched ----------
{
  const { page, context, errors } = await open({ v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, cp: 2, old: false, les: { hand: 1 }, mats: { Na: 3 }, lvl: { spear: 5, wall: 3 }, own: { spear: 1, wall: 1, crawler: 1, hand: 1 }, bp: { spear: 1, wall: 1, crawler: 1, hand: 1 } });
  const r = await E(page, () => {
    document.querySelectorAll('.ov').forEach(e => e.remove()); const was = JSON.stringify(LF.ob), o = { path: [] }; LFUI.H.tour();
    for (const s of ['match', 'match2', 'match3']) { LF.tutGo(s); TT.talk(); o.path.push(s); o.lv = [LF.G.p.lv.spear, LF.G.b.lv.spear]; o.hp = [LF.G.p.max, LF.G.b.max]; LF.prog.hurt('b', 999); TT.until(() => !document.getElementById('over').hidden, 5); document.getElementById('rematch').click(); o.path.push(LF.scr === 'arena' ? LF.T.step : LF.scr); }
    o.same = JSON.stringify(LF.ob) === was; return o;
  });
  check('the training played again: match, crawler; match, laser; match, Home; a beginner\'s cards and health, and nothing in the save changed', r.path.join() === 'match,crawl,match2,laser,match3,home' && r.same && r.lv.join() === '1,1' && r.hp.join() === '250,250', r);
  check('played again: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 8. saves from the five-game training: past its second chest you are done, and what you had is yours ----------
for (const [what, o, cards, les] of [
  ['in game 4', { step: 'laser', won: 3, opened: 3, own: { spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1, battery: 1 } }, 'battery,crawler,hand,laser,mirror,spear,wall', 'hand'],
  ['in game 3', { step: 'hand', won: 2, opened: 2, own: { spear: 1, wall: 1, crawler: 1, hand: 1 } }, 'crawler,hand,spear,wall', ''],
  ['finished', { step: 'done', won: 5, opened: 5, own: { spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1, battery: 1, ball: 1, bear: 1 } }, 'ball,battery,bear,crawler,hand,laser,mirror,spear,wall', 'ball,bear,hand,laser']]) {   // (the bomb and the bear had no lesson then: whoever plays with them isn't asked to learn them)
  const OLD = Object.assign({ v: 9, got: true, chest: 0, cp: o.opened, old: false, mats: { Na: 1, Cl: 1, Si: 1, O: 1, H: 1, F: 1, C: 1, Ag: 1, Li: 1 }, lvl: { spear: 2, wall: 1, hand: 2 }, bp: Object.fromEntries(Object.keys(o.own).map(k => [k, 1])) }, o);
  const { page, context, errors } = await open(OLD);
  // (its Rubber Hand was at level 2, from before the rarities: a Variant is at 3 at the least, so it has gone up, never down)
  const a = await E(page, () => ({ step: LF.ob.step, done: LFProgress.tutorialDone(), own: Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).sort().join(), les: Object.keys(LF.ob.les).sort().join(), lvl: LF.ob.lvl.hand, lab: LFProgress.pro.labMax }));
  check(`an old save, ${what}: training done, every card kept, lessons it had finished aren't asked again`, a.step === 'done' && a.done && a.own === cards && a.les === les && a.lvl === 3 && a.lab === 1, a);
  check(`an old save, ${what}: no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 9. saves from the training that had two chests (till 2026-12-21) go on where they were, with what the new cases hold ----------
{
  const nine = 'ball,battery,bear,crawler,hand,laser,mirror,spear,wall', S = (step, won, opened, own, x = {}) => Object.assign({ v: 9, step, got: true, won, opened, chest: 0, cp: Math.min(opened, 1), old: false, clr: 1, nine: 1, les: {}, mats: { C: 0, H: 0 }, lvl: { spear: 2, wall: 1 }, own: Object.fromEntries(own.map(k => [k, 1])), bp: Object.fromEntries(own.map(k => [k, 1])) }, x), A = ['spear', 'wall', 'hand', 'crawler'];
  const rows = await Promise.all([
    ['before its first match', S('hand', 0, 0, ['spear', 'wall', 'hand']), 'hand,0,0', 'hand,spear,wall', 0],
    ['in the crawler\'s lesson', S('crawl', 1, 1, A), 'create,1,1', 'crawler,hand,spear,wall', 4],
    ['at the bomb\'s lesson, its bomb in hand', S('ball', 1, 1, [...A, 'ball']), 'ball,1,1', 'ball,crawler,hand,spear,wall', 0],
    ['past the second match, at the laser', S('laser', 1, 1, [...A, 'ball']), 'laser,2,2', nine, 0],
    ['the last match won, its chest not opened', S('chest', 2, 1, [...A, 'ball', 'battery', 'laser', 'mirror', 'bear']), 'chest,3,2', nine, 0],
    ['finished', S('done', 2, 2, [...A, 'ball', 'battery', 'laser', 'mirror', 'bear'], { cp: 2 }), 'done,3,3', nine, 0],
    ['(a new one) at Dr. Sky\'s goodbye', S('bye', 3, 3, [...A, 'ball', 'battery', 'laser', 'mirror', 'bear'], { cp: 3, kits: 1 }), 'bye,3,3', nine, 0]
  ].map(async ([what, o, at, own, c]) => { const { page, context, errors } = await open(o); const a = await E(page, () => ({ at: [LF.ob.step, LF.ob.won, LF.ob.opened].join(), own: Object.keys(LF.ob.own).filter(k => LF.ob.own[k]).sort().join(), c: LF.ob.mats.C, coins: LFProgress.coins(), kits: LF.ob.kits, bp: LF.ob.bp.ball })); await context.close(); return [what, a, at, own, c, errors]; }));
  for (const [what, a, at, own, c, errors] of rows) check(`an old save ${what}: on from there`, a.at === at && a.own === own && a.c === c && a.kits === 1 && !errors.length, [a, at, errors]);
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
