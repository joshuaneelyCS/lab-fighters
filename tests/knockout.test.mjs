// Headless checks for the knockout and the line's sound (the owner's ask, 2026-12-14). Anything hitting a side's line breaks
// against it with the owner's heavy hit (LINEHIT), pitched differently each time; one on a robot itself (double damage) plays
// the owner's Opponent Player Hit (ROBOTHIT) instead; the hit that knocks a side out lands as a
// big impact instead (KOHIT), the world stops on it for a beat and goes on in slow motion, and KO.line s later the announcer
// calls one of three lines over the loudspeakers (KOLINE1-3), never the same twice running; the match holds KO.hold s, so the
// line is said before the results. Its words slam onto the screen as it is said, as the countdown's do; and only in a real fight
// (ranked, a duel): the lab's practice and the Sandbox get the impact but no line, no words (2026-12-14). Chrome headless shell, no windows.
// Usage: node tests/knockout.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname)).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = muted => ({ rec: { w: 3, l: 1 }, muted, name: '', ob: DONE, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } });

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const words = E => E(() => { const b = document.getElementById('count'); return [...b.querySelectorAll('canvas[data-ko]')].map(c => ({ k: c.dataset.ko, o: +getComputedStyle(c).opacity, w: c.tw, aw: b.clientWidth, splat: !!(c.splat && c.splat.isConnected) })); });   // the knockout line's words on the screen (w: the words themselves; the splatter round them may run off the arena's edges)
async function open(muted = false, ranked = false) {   // a practice match (or ranked), sound on, the bot still, the striped wall already down
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => localStorage.setItem('badchem-alpha2', JSON.stringify(s)), SAVE(muted));
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(async () => { LF.sounds(); for (let i = 0; i < 100 && !(LF.sounds().tap); i++) await new Promise(r => setTimeout(r, 50)); });
  if (ranked) await page.evaluate(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
  else { await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400); await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); }
  await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => { LF.manual(true); LF.bot(false); LF.step(6.5); });   // past the countdown
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

{
  const { context, errors, E } = await open(false);
  // ---------- 1. the sounds decode ----------
  const snd = await E(async () => { for (let i = 0; i < 100; i++) { if (Object.values(LF.koSnds).every(o => o.len)) break; await new Promise(r => setTimeout(r, 50)); } return LF.koSnds; });
  check('the line\'s break, the robot hit, the knockout\'s impact and the announcer\'s three lines decode from the page',
    Math.abs(snd.lhit.len - 0.9) < 0.08 && Math.abs(snd.rhit.len - 1.5) < 0.08 && Math.abs(snd.kohit.len - 1.9) < 0.08 && snd.ko1.len > 2.4 && snd.ko2.len > 2.4 && snd.ko3.len > 2.4, snd);
  check('the match is on', await E(() => LF.G.phase === 'play'), await E(() => LF.G.phase));

  // ---------- 2. hits on a side's line: the break, a different pitch each time ----------
  const hits = [];
  for (let i = 0; i < 12; i++) {
    hits.push(await E(s => { const n0 = LF.koSnds.lhit.n; LF.prog.hurt(s, 20); const k = LF.koSnds.lhit; return { n: k.n - n0, rate: k.rate }; }, i % 3 ? 'b' : 'p'));
    await sleep(70);   // (one hit's two effects sound once: hits are apart)
  }
  const st = hits.map(h => 12 * Math.log2(h.rate)), apart = st.slice(1).map((v, i) => Math.abs(v - st[i]));
  check('each hit on either side\'s line plays the break once', hits.every(h => h.n === 1), hits.map(h => h.n));
  check('pitched within its range, from 4 semitones down to 3 up', st.every(v => v >= -4.01 && v <= 3.01), st.map(v => +v.toFixed(2)));
  check('never close to the last one, so no two hits in a row sound alike', apart.every(v => v >= 1.19), apart.map(v => +v.toFixed(2)));
  check('a run of hits spreads over the range', Math.max(...st) - Math.min(...st) > 3.5, st.map(v => +v.toFixed(2)));

  // ---------- 2b. a star on a robot itself (double damage): the owner's robot hit, not the break; beside it, the break ----------
  await E(() => { for (const f of [LF.G.p, LF.G.b]) f.hp = f.max; });   // (full again: these hits mustn't knock anyone out)
  const shots = [];
  for (const [s, x] of [['p', 200], ['b', 200], ['p', 70]]) {
    shots.push(await E(([s, x]) => {
      const G = LF.G, f = s === 'p' ? G.b : G.p, hp = f.hp, K0 = LF.koSnds;
      G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null);
      LF.shoot(s, x, s === 'p' ? LF.H - 150 : 150);
      for (let i = 0; i < 240 && f.hp >= hp; i++) LF.step(1 / 30);
      const K1 = LF.koSnds, e = G.log.filter(q => q.type === 'hit').pop();
      return { s, x, lost: hp - f.hp, direct: e && e.direct, rhit: K1.rhit.n - K0.rhit.n, lhit: K1.lhit.n - K0.lhit.n };
    }, [s, x]));
    await sleep(70);
  }
  check('your star on their robot (double damage): the robot hit, not the break', shots[0].direct && shots[0].rhit === 1 && shots[0].lhit === 0, shots[0]);
  check('theirs on your robot: the same', shots[1].direct && shots[1].rhit === 1 && shots[1].lhit === 0, shots[1]);
  check('a star on the line beside the robot: the break, not the robot hit', shots[2].lost > 0 && !shots[2].direct && shots[2].rhit === 0 && shots[2].lhit === 1, shots[2]);

  // ---------- 3. the knockout: the big impact, a beat's stop, slow motion, the announcer KO.line s in ----------
  const ko = await E(() => {
    const G = LF.G, K0 = LF.koSnds;
    LF.prog.hurt('b', 99999);
    const K1 = LF.koSnds, d = k => K1[k].n - K0[k].n, line = ['ko1', 'ko2', 'ko3'].filter(k => d(k) === 1);
    return { phase: G.phase, winner: G.winner, hold: G.ko, stop: G.stop, impact: d('kohit'), lhit: d('lhit'), line, at: line.length ? K1[line[0]].at : null, KO: { hold: LF.KO.hold, slow: LF.KO.slow, line: LF.KO.line }, said: LF.koSaid() };
  });
  check('the last hit knocks them out: the match holds KO.hold s (2.5) before the results', ko.phase === 'ko' && ko.winner === 'p' && ko.hold === 2.5, ko);
  check('it lands as the big impact, without the line\'s break', ko.impact === 1 && ko.lhit === 0, ko);
  check('in practice (the lab): no announcer line', ko.line.length === 0 && ko.said === null, ko);
  await sleep(900);
  check('...and no words on the screen', (await words(E)).length === 0, await words(E));
  check('the world stops on the impact for a beat', ko.stop >= 0.14, ko.stop);
  const slow = await E(() => { const G = LF.G; LF.step(0.2); const t0 = G.t; LF.step(0.5); return { dt: +(G.t - t0).toFixed(3), phase: G.phase }; });
  check('then goes on in slow motion (0.3×)', Math.abs(slow.dt - 0.15) < 0.02 && slow.phase === 'ko', slow);
  const mid = await E(() => { LF.step(1.2); return { phase: LF.G.phase, over: !document.getElementById('over').hidden }; });
  check('still the knockout 1.9 s in, while the line is said: no results yet', mid.phase === 'ko' && !mid.over, mid);
  const end = await E(() => { LF.step(0.8); return { phase: LF.G.phase, over: !document.getElementById('over').hidden }; });
  check('the results come once it has held', end.phase === 'over' && end.over, end);
  check('no page errors (practice)', errors.length === 0, errors.join(' | '));
  await context.close();
}

{ // ---------- 4. a ranked match: the line, and its words slam on ----------
  const { context, page, errors, E } = await open(false, true);
  await E(async () => { for (let i = 0; i < 100; i++) { if (Object.values(LF.koSnds).every(o => o.len)) break; await new Promise(r => setTimeout(r, 50)); } });
  const ko = await E(() => {
    const K0 = LF.koSnds; LF.prog.hurt('b', 99999);
    const K1 = LF.koSnds, d = k => K1[k].n - K0[k].n, line = ['ko1', 'ko2', 'ko3'].filter(k => d(k) === 1);
    return { rk: !!LF.prog.RK, phase: LF.G.phase, impact: d('kohit'), line, at: line.length ? K1[line[0]].at : null, said: LF.koSaid(), words: LF.KO.words };
  });
  const t0 = Date.now(), w0 = await words(E);
  check('ranked: the impact and one of the announcer\'s three lines, KO.line s (0.75) after it', ko.rk && ko.phase === 'ko' && ko.impact === 1 && ko.line.length === 1 && ko.at === 0.75, ko);
  check('no words before the line is said', w0.length === 0, w0);
  await sleep(Math.max(0, 860 - (Date.now() - t0)));
  const w1 = await words(E), k1 = w1.length ? +w1[0].k : -1;
  check('as it is said, its own words slam onto the screen, across the arena', w1.length === 1 && ko.words[k1] === ko.said && ko.line[0] === 'ko' + (k1 + 1) && w1[0].o > 0.9 && w1[0].w > 0.6 * w1[0].aw && w1[0].w <= w1[0].aw, { w1, said: ko.said, line: ko.line });
  check('in the spray paint, splattered, like the countdown', !!(w1[0] && w1[0].splat), w1);
  await sleep(Math.max(0, 2420 - (Date.now() - t0)));
  const w2 = await words(E);
  check('and gone before the results come (KO.hold, 2.5 s)', w2.every(q => q.o < 0.05), w2);

  // ---------- 5. the lines: never the same twice running, all three heard; once for a double knockout ----------
  const picks = await E(() => {
    const out = [];
    for (let i = 0; i < 40; i++) { const K0 = LF.koSnds; LF.KO.at = -1e9; LF.koSnd(); const K1 = LF.koSnds; out.push(['ko1', 'ko2', 'ko3'].findIndex(k => K1[k].n > K0[k].n)); }
    return out;
  });
  check('a line every knockout, never the same one twice running', picks.every(k => k >= 0) && picks.slice(1).every((k, i) => k !== picks[i]), picks.join(''));
  check('all three lines come up', new Set(picks).size === 3, picks.join(''));
  const twice = await E(() => { const K0 = LF.koSnds; LF.KO.at = -1e9; LF.koSnd(); LF.koSnd(); const K1 = LF.koSnds; return { impact: K1.kohit.n - K0.kohit.n, lines: ['ko1', 'ko2', 'ko3'].reduce((a, k) => a + K1[k].n - K0[k].n, 0) }; });
  check('both sides going down together: one impact, one line', twice.impact === 1 && twice.lines === 1, twice);
  check('no page errors (ranked)', errors.length === 0, errors.join(' | '));

  // ---------- 6. the Sandbox: the impact, no line, no words ----------
  await E(() => { LF.step(3); LF.goHome(); }); await sleep(400);
  await E(() => document.querySelector('.nv[data-go="sandbox"]').click());
  await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.SB, null, { timeout: 15000 });
  const sb = await E(() => { LF.manual(true); LF.bot(false); LF.G.gate = 0; LF.KO.at = -1e9; const K0 = LF.koSnds; LF.prog.hurt('b', 99999); const K1 = LF.koSnds, d = k => K1[k].n - K0[k].n;
    return { impact: d('kohit'), lines: d('ko1') + d('ko2') + d('ko3'), said: LF.koSaid(), hp: LF.G.b.hp, max: LF.G.b.max }; });
  await sleep(900);
  const sw = await words(E);
  check('the Sandbox: the impact, no line, no words; its health refills', sb.impact === 1 && sb.lines === 0 && sb.said === null && sw.length === 0 && sb.hp === sb.max, { sb, sw });
  check('no page errors (Sandbox)', errors.length === 0, errors.join(' | '));
  await context.close();
}

{ // ---------- 7. sound off: none of it plays, the knockout still holds, the words still come ----------
  const { context, errors, E } = await open(true, true);
  const m = await E(() => { const K0 = LF.koSnds; LF.prog.hurt('b', 20); LF.prog.hurt('b', 99999); const K1 = LF.koSnds; return { plays: Object.keys(K1).reduce((a, k) => a + K1[k].n - K0[k].n, 0), phase: LF.G.phase, hold: LF.G.ko }; });
  check('sound off: no break, impact or line, and the knockout still holds', m.plays === 0 && m.phase === 'ko' && m.hold === 2.5, m);
  await sleep(900);
  const mw = await words(E);
  check('...but the words still slam on', mw.length === 1 && mw[0].o > 0.9, mw);
  check('no page errors (sound off)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
