// Headless checks for going back into a match after a crash (index.html, "back into a match"): a match is kept as it goes, and
// a game that is lost in the middle of it (iOS closing the page, the app crashing or being closed) goes straight back into it on
// its next start, past the intro, instead of counting a defeat. A match against a bot carries on exactly as it would have,
// once the loading screen is gone and a moment after; finished, it is settled once, and nothing is kept any more. Too long
// ago, kept by another copy of the game, or taken up twice already: a defeat, as before, and Home. Practice doesn't (the next start
// is Home: the owner, 2026-12-24), unless the game started itself again; the Sandbox and Home keep nothing. (Live matches against a real player: tests/resume-online.test.mjs.)
// A crash is played by copying the phone's storage, as it is at that moment, into a fresh browser: nothing is saved on the way out.
// Usage: node tests/resume.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const errors = [];

// a phone: a fresh browser, given the storage of another at the moment it was lost (null: a new player)
async function phone(store = null, query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(s => {
    if (s && !localStorage.getItem('__copied')) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('__copied', '1'); }
    localStorage.setItem('lf.online.url', 'off');
  }, store);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro, null, { polling: 'raf' });
  return { page, context };
}
const storage = P => P.page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k !== '__copied').map(k => [k, localStorage.getItem(k)])));
const kept = P => P.page.evaluate(() => { const r = JSON.parse(localStorage.getItem('lf.resume') || 'null'); return r && { kind: r.kind, id: r.id, tries: r.tries, rk: r.rk }; });
// the board, for comparing: where everything is and how it's doing
const BOARD = () => { const G = LF.G, r = v => Math.round(v * 1000) / 1000, xy = o => [o.id, o.own, r(o.x), r(o.y)];
  return JSON.stringify({ t: r(G.t), ph: G.phase, hp: [r(G.p.hp), r(G.b.hp)], clock: r(G.clock), gate: r(G.gate), nid: G.nid, bot: r(G.bot.next),
    slots: [G.p, G.b].map(f => f.slots.map(o => o && [o.card, r(o.t)])), shots: G.shots.map(d => xy(d).concat(r(d.vx || 0), r(d.vy || 0), d.staged ? 1 : 0)),
    walls: [G.p, G.b].map(f => f.walls.map(w => [w.id, r(w.x1), r(w.y), r(w.hp)])), cr: G.crawlers.map(c => xy(c).concat(c.st, r(c.hp))),
    things: ['hands', 'lasers', 'mirrors', 'bears', 'cells', 'acids', 'puds', 'wells', 'bags', 'puffs'].map(k => G[k].map(o => xy(o).concat(o.st || '', r(o.hp || 0), r(o.t || 0), o.flame ? r(o.flame.t) : 0))), fire: [G.p, G.b].map(f => f.walls.map(w => w.flame ? r(w.flame.t) : 0)),
    floor: G.blazes.map(b => xy(b).concat(r(b.t))), charge: G.bags.map(o => [o.ammo, r(o.chg || 0), o.next ? 1 : 0]) }); };
const hist = P => P.page.evaluate(() => { const p = LFProgress.pro, h = p.history[0]; return { n: p.history.length, matches: p.stats.matches, live: p.live && p.live.id, last: h && { id: h.id, res: h.res, ab: !!h.ab } }; });
async function ready(P) { await P.page.evaluate(() => LF.prog.HOST.dev.skipTutorial()); await P.page.waitForFunction(() => LF.scr === 'home'); await P.page.evaluate(() => LF.prog.HOST.dev.unlockCards()); }
const ranked = P => P.page.evaluate(() => { LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); return LF.prog.RK.id; });
const play = (P, BOARD) => P.page.evaluate(BOARD => {   // into the thick of it: past the striped wall, a few cards on both sides
  const fp = eval(BOARD), H = LF.H, W = LF.C.W;
  LF.manual(true); LF.step(4.6);
  LF.shoot('p', W * 0.4, H * 0.75, 0.15, -1); LF.crawl('p', W * 0.7, H * 0.8); LF.castWall('p', 'wall', W * 0.3, H * 0.62);
  LF.G.b.slots = LF.G.b.slots.map(() => null);   // (the bot may have drawn something of its own by now)
  LF.castWall('b', 'wall', W * 0.6, H * 0.36); LF.shoot('b', W * 0.5, H * 0.2, -0.1, 1);
  LF.well('b', W * 0.3, H * 0.2); LF.step(0.4); LF.roll('b', 0.2, 1, H * 0.15);   // an 8 Ball rolling, pulling
  LF.G.b.slots = LF.G.b.slots.map(() => null); LF.puffs('b', W * 0.75, H * 0.3); LF.step(0.6); { const K = LF.CARDS.puffs, was = K.charge; K.charge = 0; LF.puffAt('b', W * 0.7, H * 0.7); K.charge = was; LF.puffAt('b', W * 0.9, H * 0.6); } LF.blaze(W * 0.12, H * 0.45, { id: 9902, own: 'b', lv: 1, dps: 6 }); LF.ignite(LF.targets().find(q => q.o === LF.G.p.walls[0]), { id: 9901, own: 'b', lv: 1, dps: 6 });   // Hazard Puffs: a puff in the air, the next one charging, a wall and a patch of floor on fire
  LF.G.bot.pen = null; LF.G.bot.next = LF.G.t + 0.9;   // (the bot's next mark comes after it is lost. One lost halfway through a flick: 1b)
  LF.step(0.7);
  LF.resume.keep();
  return fp();
}, BOARD.toString());

try {
  // ---- 0. what is kept: plain data in, the same back (shared objects stay shared, Sets, numbers JSON has no word for) ----
  const A = await phone();
  const rt = await A.page.evaluate(() => {
    const s = { x: 1 }, o = { a: s, b: [s, s], c: new Set([1, 'two']), m: new Map([['k', { z: 2 }]]), inf: Infinity, ninf: -Infinity, und: [1, undefined, 3], $odd: 5, f: () => 1, el: document.body };
    o.self = o;
    const back = LF.resume.unpack(JSON.parse(JSON.stringify(LF.resume.pack(o))));
    return { shared: back.a === back.b[0] && back.b[0] === back.b[1], cyc: back.self === back, set: back.c instanceof Set && back.c.has('two'), map: back.m.get('k').z === 2,
      inf: back.inf === Infinity && back.ninf === -Infinity, und: back.und.length === 3 && back.und[1] === undefined, odd: back.$odd === 5, gone: !('f' in back) && back.el === undefined };
  });
  check('what is kept comes back as it was: shared objects, Sets, Maps, Infinity, holes; nothing of the page itself', Object.values(rt).every(Boolean), rt);

  // ---- 1. a ranked match against a bot, lost in the middle: straight back into it, exactly where it was ----
  await ready(A);
  check('on Home, nothing is kept', (await A.page.evaluate(() => { LF.resume.keep(); return localStorage.getItem('lf.resume'); })) === null);
  const h0 = await hist(A), id = await ranked(A);
  const atCrash = await play(A, BOARD), lost = await storage(A), k1 = await kept(A);
  { const w = JSON.parse(atCrash).things[7]; check('(an 8 Ball is on the board, pulling, as the game is lost)', w.length === 1 && w[0][4] !== 'idle', w); }
  { const b = JSON.parse(atCrash), fire = b.fire.flat().filter(Boolean).length; check('(and a bag of Hazard Puffs, a puff in the air, the next one charging, a wall and the floor on fire)', b.things[8].length === 1 && b.things[9].length === 1 && fire >= 1 && b.floor.length === 1 && b.charge[0][1] > 0.5 && b.charge[0][2] === 1, [b.things[8], b.things[9], b.fire, b.floor, b.charge]); }
  check('a ranked match against a bot is kept as it goes', k1 && k1.kind === 'bot' && k1.rk === id && k1.tries === 0, k1);
  const later = await A.page.evaluate(BOARD => { LF.step(3); return eval(BOARD)(); }, BOARD.toString());   // how it would have gone on

  const B = await phone(lost);
  const b0 = await B.page.evaluate(BOARD => { const held = LF.resume.hold; LF.manual(true); return { held, scr: LF.scr, rk: LF.prog.RK && LF.prog.RK.id, board: eval(BOARD)() }; }, BOARD.toString());
  const hb = await hist(B);
  check('the next start goes straight back into the match: the arena, the same ranked match', b0.scr === 'arena' && b0.rk === id, [b0.scr, b0.rk, id]);
  check('...not counted as a defeat: still open in the save, nothing in the history', hb.live === id && hb.n === h0.n && hb.matches === h0.matches, [hb, h0]);
  check('...the board just as it was when the game was lost', b0.board === atCrash, b0.board === atCrash ? '' : [atCrash.slice(0, 300), b0.board.slice(0, 300)]);
  check('...and it waits while the loading screen is up', b0.held);
  const b1 = await B.page.evaluate(BOARD => { LF.step(3); return eval(BOARD)(); }, BOARD.toString());
  check('it plays on exactly as it would have (the bot\'s own choices too)', b1 === later, b1 === later ? '' : [later.slice(0, 400), b1.slice(0, 400)]);
  const kb = await kept(B);
  check('...kept again at once, as taken up once', kb && kb.id === k1.id && kb.tries === 1, kb);
  await B.page.evaluate(() => { LF.prog.hurt('b', 99999); LF.step(4); });
  await B.page.waitForFunction(() => document.getElementById('res') || document.querySelector('.cine, #cine'), null, { timeout: 15000 }).catch(() => {});
  await B.page.waitForFunction(() => !localStorage.getItem('lf.resume'), null, { timeout: 5000 }).catch(() => {});
  const hb2 = await hist(B);
  check('won after all: settled once, a win, and nothing kept any more', hb2.n === h0.n + 1 && hb2.last.id === id && hb2.last.res === 'win' && !hb2.last.ab && !hb2.live && !(await kept(B)), hb2);
  await B.context.close();

  // ---- 1b. lost as the bot was about to flick (the function that aims it can't be kept), or halfway through it: it puts its pen down and plays on ----
  for (const [what, pts] of [['about to flick', 0], ['halfway through a flick', 1]]) {
    const pen = await A.page.evaluate(pts => { const st = LF.shoot('b', LF.C.W / 2, LF.H * 0.3) || LF.G.shots[0], s = { flick: q => ({ x: q.x, y: LF.H }), dur: 0.2, wait: 0.1 }; if (pts) s.pts = [{ x: 200, y: 100 }, { x: 200, y: 150 }]; LF.G.bot.pen = { strokes: [s], i: 0, k: pts ? 0.5 : 0, pause: 0 }; if (pts) LF.G.bot.pen.star = { id: 1 }; LF.resume.keep(); return !!LF.G.bot.pen; }, pts);
    const F = await phone(await storage(A)), f = await F.page.evaluate(() => { const was = { scr: LF.scr, pen: LF.G.bot.pen }, t = LF.G.t; LF.manual(true); LF.step(2); return { ...was, on: LF.G.t - t }; });
    check(`lost as the bot was ${what}: back in, and it plays on`, pen && f.scr === 'arena' && !f.pen && f.on > 1.9, f);
    await F.context.close();
  }

  // ---- 2. it waits, then plays on by itself; the intro is skipped ----
  const C = await phone(lost, '?intro');
  const c0 = await C.page.evaluate(() => ({ intro: !!document.getElementById('intro'), how: LFIntro.how, scr: LF.scr, held: LF.resume.hold, t: LF.G.t }));
  check('the intro is skipped: back in the arena at once', !c0.intro && c0.scr === 'arena', c0);
  await C.page.waitForTimeout(250);
  const c1 = await C.page.evaluate(() => ({ held: LF.resume.hold, t: LF.G.t, boot: !!document.getElementById('boot') }));
  if (c0.held && c1.held) check('...nothing moves while it waits', c1.t === c0.t, [c0.t, c1.t]);
  await C.page.waitForFunction(() => !LF.resume.hold, null, { timeout: 10000 }).catch(() => {});
  const c2 = await C.page.evaluate(() => ({ boot: !!document.getElementById('boot'), t: LF.G.t }));
  await C.page.waitForTimeout(400);
  const c3 = await C.page.evaluate(() => LF.G.t);
  check('...once the loading screen is gone, the match goes on by itself', !c2.boot && c3 > c2.t, [c2, c3]);
  await C.context.close();

  // ---- 3. lost twice in a row: taken up twice; the third time it is over, a defeat ----
  let D = await phone(lost), crash2 = null;
  check('lost again: back in again', (await D.page.evaluate(() => LF.scr)) === 'arena');
  await D.page.waitForTimeout(300); crash2 = await storage(D); await D.context.close();
  D = await phone(crash2);
  const d2 = await D.page.evaluate(() => ({ scr: LF.scr, tries: LF.resume.tries }));
  check('...and a second time', d2.scr === 'arena' && d2.tries === 2, d2);
  await D.page.waitForTimeout(300); const crash3 = await storage(D); await D.context.close();
  D = await phone(crash3);
  await D.page.waitForFunction(() => LF.scr === 'home', null, { timeout: 8000 }).catch(() => {});
  const d3 = { scr: await D.page.evaluate(() => LF.scr), h: await hist(D), k: await kept(D) };
  check('a match that keeps losing the game is over the third time: Home, a defeat, nothing kept', d3.scr === 'home' && d3.h.last.id === id && d3.h.last.res === 'loss' && d3.h.last.ab && !d3.h.live && !d3.k, d3);
  await D.context.close();

  // ---- 4. too long ago, or kept by another copy of the game: a defeat, as before ----
  for (const [what, change] of [['too long ago', r => { r.t -= 11 * 60000; }], ['kept by another copy of the game (an update came in)', r => { r.web = 'an-older-copy'; }]]) {
    const s = Object.assign({}, lost), r = JSON.parse(s['lf.resume']); change(r); s['lf.resume'] = JSON.stringify(r);
    const E = await phone(s);
    await E.page.waitForFunction(() => LF.scr === 'home', null, { timeout: 8000 }).catch(() => {});
    const e = { scr: await E.page.evaluate(() => LF.scr), h: await hist(E), k: await kept(E) };
    check(what + ': Home, the match a defeat, nothing kept', e.scr === 'home' && e.h.last && e.h.last.id === id && e.h.last.res === 'loss' && e.h.last.ab && !e.k, e);
    await E.context.close();
  }

  await A.page.evaluate(() => { const b = document.querySelector('[data-act="go"]'); if (b) b.click(); });   // ("Training complete", if it is still up)
  await A.page.waitForTimeout(800);
  // ---- 5. practice: a way out, and Home on the next start (only a game that starts itself again goes on with it); the Sandbox keeps nothing ----
  const exit = P => P.page.evaluate(() => { const b = document.getElementById('exitB'), q = b.getBoundingClientRect(), e = q.width && document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!e && b.contains(e); });
  await ranked(A); await A.page.waitForTimeout(300);
  check('a ranked match has no exit key', !(await exit(A)));
  await A.page.evaluate(() => { LF.goHome(); });
  await A.page.waitForFunction(() => LF.scr === 'home', null, { timeout: 15000 }).catch(() => {});
  const goPractice = () => A.page.evaluate(BOARD => { LF.prog.practice(); LF.manual(true); LF.step(5); LF.shoot('p', LF.C.W / 2, LF.H * 0.75); LF.step(0.5); LF.resume.keep(); return eval(BOARD)(); }, BOARD.toString());
  let pBoard = await goPractice();
  const hp0 = await hist(A);
  check('practice has an exit key that can be tapped', await exit(A));
  check('a practice match is not kept', !(await kept(A)));
  const F0 = await phone(await storage(A));
  await F0.page.waitForFunction(() => LF.scr === 'home', null, { timeout: 8000 }).catch(() => {});
  check('...the app closed in the middle of it: the next start is Home', (await F0.page.evaluate(() => LF.scr)) === 'home');
  await F0.context.close();
  await A.page.locator('#exitB').tap();
  await A.page.waitForFunction(() => LF.scr === 'home', null, { timeout: 5000 }).catch(() => {});
  await A.page.waitForTimeout(400);
  const out = await A.page.evaluate(() => ({ scr: LF.scr, over: !document.getElementById('over').hidden }));
  check('the exit key goes Home, at once, with nothing won or lost', out.scr === 'home' && !out.over && (await hist(A)).n === hp0.n, out);
  pBoard = await goPractice();
  await A.page.evaluate(() => LF.resume.again());
  const kp = await kept(A);
  check('the game starting itself again keeps practice', kp && kp.kind === 'practice' && !kp.rk, kp);
  const F = await phone(await storage(A));
  const f = await F.page.evaluate(BOARD => { LF.manual(true); return { scr: LF.scr, rk: !!LF.prog.RK, foe: document.getElementById('foeN').textContent, board: eval(BOARD)() }; }, BOARD.toString());
  const hf = await hist(F);
  check('...and goes on with it, the Practice Bot and the board as they were, nothing ranked', f.scr === 'arena' && !f.rk && /Practice/.test(f.foe) && f.board === pBoard && hf.n === hp0.n, [f.scr, f.rk, f.foe, f.board === pBoard, hf.n, hp0.n]);
  check('...with its exit key, and not kept for another start', await exit(F) && !(await kept(F)));
  await F.context.close();
  await A.page.evaluate(() => { LF.manual(false); LF.goHome(); });
  const sb = await A.page.evaluate(async () => { LF.showScr('sandbox'); await new Promise(r => setTimeout(r, 300)); LF.resume.keep(); return { scr: LF.scr, sb: !!LF.prog.SB, kept: localStorage.getItem('lf.resume') }; });
  check('the Sandbox keeps nothing (its board waits for you anyway)', sb.scr === 'arena' && sb.sb && sb.kept === null, sb);
  await A.context.close();
} catch (err) { fail++; console.log('FAIL', err.stack || err.message); }

check('no page errors', !errors.length, errors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
