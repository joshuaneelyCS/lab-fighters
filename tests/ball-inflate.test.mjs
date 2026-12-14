// Headless checks for the Bouncy Bomb's sounds and looks, start to end. Drawn, it blows up where its O was drawn, sitting on the floor, in
// time with the owner's summon sound: a flat blob of rubber spreads out, swells a little unevenly as the sound builds, strains 15-20% too big,
// snaps back on the sound's pop (BALLPOP s) and wobbles still by BALLUP s. Its bottom stays on the floor all the while and its shadow grows
// and shrinks with it. Only how it looks and sounds: it can be thrown from the moment it is drawn, as fast as ever, and thrown before its pop
// its sound stops short. Flicked, it rolls off sizzling (the owner's roll), and a split second after its fuse catches it says one of its four
// voice lines, at random, never the same twice running (none if it has gone off by then), heard from where the bomb is (its side, and quieter
// and duller up the board); it sounds the owner's bounce off what it comes off. Waiting in the 3D arena it has its cues on the floor, as a
// salt star has. Going off in the 3D arena it bursts into pieces for a split moment, then blows up in light: a flash, a real light on the models round it,
// fire, smoke, sparks and a scorch on the floor, the owner's explosion on the blast. The 2D stand-in board draws its own. No windows.
// Usage: node tests/ball-inflate.test.mjs [path/to/index.html] [screenshotDir]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html'), URL_ = pathToFileURL(path.resolve(FILE)).href;
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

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
  await page.waitForFunction(() => { const s = LF.sounds(); return ['bsum', 'roll', 'bounce', 'bboom', 'bl1', 'bl2', 'bl3', 'bl4'].every(k => s[k]); }, null, { timeout: 15000 });   // (unlocks the audio, as a touch would, and waits for the bomb's sounds)
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1);
    window.CLEAR = () => { const G = LF.G; G.hands = []; G.shots = []; G.crawlers = []; G.p.walls = []; G.b.walls = []; G.fx = []; for (const s of ['p', 'b']) { G[s].slots = G[s].slots.map(() => null); G[s].cool = {}; } };
    window.BALL = (x = 200, y = LF.H * 0.72) => { CLEAR(); LF.cast('p', 'ball', x, y); return LF.G.shots[LF.G.shots.length - 1]; };
    window.TO = (d, t) => { const a = LF.G.t - d.born; if (t > a) LF.step(t - a); };   // the clock on to t s after it was drawn
    window.DRAWN = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. its shape, against the clock ----------
{
  const { context, errors, E } = await open();
  const c = await E(() => {
    const {BALLUP, BALLPOP, BALLSNAP, BALLFULL} = LF, S = [];
    for (let i = 0; i <= 1700; i++) { const t = i / 1000, k = LF.ballUp(t, 3.7); S.push(k && {t, x: k.x, y: k.y, z: k.z, w: k.w}); }
    const at = t => S[Math.round(t * 1000)], live = S.filter(Boolean), big = k => Math.max(k.x, k.y, k.z);
    const span = (a, b) => live.filter(k => k.t >= a && k.t < b);
    const blob = span(0.02, 0.08), grow = span(0.08, BALLFULL), over = span(BALLFULL, BALLPOP), wob = span(BALLSNAP, BALLUP);
    let jump = 0; for (let i = 17; i < S.length; i += 17) if (S[i] && S[i - 17]) jump = Math.max(jump, ...['x', 'y', 'z'].map(a => Math.abs(S[i][a] - S[i - 17][a])));   // a frame at 60 a second
    let steep = {t: 0, v: 0}; for (let i = 1; i < S.length; i++) if (S[i] && S[i - 1] && S[i - 1].y - S[i].y > steep.v) steep = {t: i / 1000, v: S[i - 1].y - S[i].y};   // where its top falls fastest
    let flips = 0, last = 0; for (const k of wob) { const s = Math.sign(+(k.y - 1).toFixed(3)); if (s && s !== last) { flips++; last = s; } }
    let shrinks = 0; for (let i = 1; i < grow.length; i++) if (grow[i].w < grow[i - 1].w - 1e-9) shrinks++;
    return {BALLUP, BALLPOP, BALLSNAP, BALLFULL, first: at(0.001), blob: blob.map(k => +(k.y / k.w).toFixed(2)), blobW: Math.max(...blob.map(k => k.w)), shrinks,
      growW: [at(0.08).w, at(0.4).w, at(BALLFULL).w].map(v => +v.toFixed(2)), growH: [at(0.08).y, at(0.4).y, at(BALLFULL).y].map(v => +v.toFixed(2)),
      uneven: +Math.max(...grow.map(k => Math.abs(k.x - k.z) / k.w)).toFixed(3), early: +Math.max(...live.filter(k => k.t < BALLFULL).map(big)).toFixed(3),
      peak: +Math.max(...over.map(big)).toFixed(3), peakAll: +Math.max(...live.map(big)).toFixed(3), atPop: +at(BALLPOP).y.toFixed(3), afterPop: +at(BALLPOP + 0.012).y.toFixed(3),
      atSnap: {w: +at(BALLSNAP).w.toFixed(3), y: +at(BALLSNAP).y.toFixed(3)}, steep: {t: steep.t, v: +steep.v.toFixed(3)}, flips, wobMax: +Math.max(...wob.map(k => Math.abs(k.y - 1))).toFixed(3),
      wobLate: +Math.max(...span(BALLUP - 0.03, BALLUP).map(k => Math.abs(k.y - 1))).toFixed(3), end: at(BALLUP - 0.001), settled: LF.ballUp(BALLUP, 3.7), jump: +jump.toFixed(3),
      same: JSON.stringify(LF.ballUp(0.2, 1)) === JSON.stringify(LF.ballUp(0.2, 1)), other: JSON.stringify(LF.ballUp(0.2, 1)) !== JSON.stringify(LF.ballUp(0.2, 2))};
  });
  check('timed to the owner\'s summon sound: its pop at 1.175 s, the snap over by 1.225 s, settled by 1.55 s', c.BALLPOP === 1.175 && Math.abs(c.BALLSNAP - 1.225) < 1e-9 && Math.abs(c.BALLUP - 1.545) < 1e-9 && Math.abs(c.BALLFULL - 0.975) < 1e-9, c);
  check('it starts as a small flat blob of rubber on the floor (under half its width, a third as tall as wide)', c.first.w > 0 && c.blobW <= 0.45 && c.blob.every(r => r < 0.4), {blob: c.blob, w: c.blobW});
  check('...then blows up, out first and then up, and keeps swelling as its sound builds', c.growW[0] < 0.45 && c.growW[1] > 0.8 && c.growW[2] > 1.1 && c.growH[0] < 0.15 && c.growH[1] > 0.4 && c.growH[2] > 1.1 && c.growH[1] / c.growW[1] < 0.8 && c.shrinks === 0, {w: c.growW, h: c.growH, shrinks: c.shrinks});
  check('...a little unevenly as it swells (one side gives before the other)', c.uneven > 0.04 && c.uneven < 0.15, c.uneven);
  check('it strains 15-20% too big before the pop (and never more)', c.peak >= 1.15 && c.peak <= 1.2 && c.peakAll <= 1.2 && c.early <= 1.2, {peak: c.peak, all: c.peakAll});
  check('it snaps back on the pop: its top falls fastest right then', c.steep.t >= c.BALLPOP && c.steep.t <= c.BALLPOP + 0.012 && c.afterPop < c.atPop - 0.08, {steep: c.steep, atPop: c.atPop, afterPop: c.afterPop});
  check('...and by the end of the snap it is near its own size, squashed a little', c.atSnap.y > 0.8 && c.atSnap.y < 0.95 && Math.abs(c.atSnap.w - 1) < 0.06, c.atSnap);
  check('then a squash and a stretch or two, dying away to round', c.flips >= 2 && c.wobMax > 0.05 && c.wobMax < 0.16 && c.wobLate < 0.01, {flips: c.flips, max: c.wobMax, late: c.wobLate});
  check('by BALLUP it is its own round self', !c.settled && ['x', 'y', 'z'].every(a => Math.abs(c.end[a] - 1) < 0.01), c.end);
  check('smoothly: no frame jumps more than a quarter of its size', c.jump < 0.25, c.jump);
  check('each one gives its own way (from where it is), the same on every phone', c.same && c.other);

  // ---------- 2. the owner's sounds, as the game decodes them ----------
  const db = v => 20 * Math.log10(v + 1e-9);
  const sharpest = (s, a, b) => { let on = 0, best = 0; for (let i = Math.max(1, Math.round(a / s.dt)); i < Math.min(s.rms.length, Math.round(b / s.dt)); i++) { const g = db(s.rms[i]) - db(s.rms[i - 1]); if (s.rms[i] > 0.02 && g > best) { best = g; on = i * s.dt; } } return {on: +on.toFixed(3), rise: +best.toFixed(1)}; };
  const onset = (s, a, b) => { const r = s.rms.slice(Math.round(a / s.dt), Math.round(b / s.dt)), top = Math.max(...r); return +(a + r.findIndex(v => v >= top / 4) * s.dt).toFixed(3); };   // the first moment it is a quarter as loud as its loudest
  const mean = (s, a, b) => { const r = s.rms.slice(Math.round(a / s.dt), Math.round(b / s.dt)); return r.reduce((x, y) => x + y, 0) / r.length; };
  const S = await E(async () => { const o = {}; for (const k of ['bsum', 'roll', 'bounce', 'bboom', 'bl1', 'bl2', 'bl3', 'bl4']) o[k] = await LF.smpEnv(k); o.roll20 = await LF.smpEnv('roll', 0.02); return o; });
  const sum = S.bsum, pop = onset(sum, 1.1, 1.3), loud = sum.rms.indexOf(Math.max(...sum.rms)) * sum.dt;
  check('the summon sound builds up as it blows up', mean(sum, 0.9, 1.1) > mean(sum, 0.1, 0.3) * 1.5 && mean(sum, 0.1, 0.3) > 0.003, {early: mean(sum, 0.1, 0.3).toFixed(4), late: mean(sum, 0.9, 1.1).toFixed(4)});
  check('...and pops on the snap: its crack starts right at BALLPOP, its loudest moment just after', pop >= c.BALLPOP - 0.004 && pop <= c.BALLPOP + 0.008 && loud >= c.BALLPOP && loud <= c.BALLPOP + 0.03, {pop, loudest: +loud.toFixed(3), BALLPOP: c.BALLPOP});
  check('...and has all but died away soon after it has settled', mean(sum, 1.75, 1.95) < Math.max(...sum.rms) * 0.05 && sum.dur < 2.1, {tail: mean(sum, 1.75, 1.95).toFixed(5), dur: sum.dur});
  const r20 = S.roll20, spark = sharpest(S.roll, 0.4, 0.9); let sizzle = 0;
  for (let i = 0; i < r20.zc.length - 5; i++) if (i * r20.dt > spark.on && r20.zc.slice(i, i + 5).every(z => z > 3500)) { sizzle = +(i * r20.dt).toFixed(2); break; }   // its fuse hissing, high and on
  const RV = await E(() => LF.ROLLVOICE);
  check('the roll: flicked, its fuse sparks, then sizzles; the line is due a split second after the sizzle starts', spark.on > 0.4 && sizzle > spark.on && sizzle < RV - 0.1 && RV < sizzle + 0.4 && mean(S.roll, 2, 8) > 0.01 && S.roll.dur > 10,
    {spark, sizzle, ROLLVOICE: RV, bed: mean(S.roll, 2, 8).toFixed(4), dur: S.roll.dur});
  const lines = ['bl1', 'bl2', 'bl3', 'bl4'].map(k => ({k, dur: +S[k].dur.toFixed(2), on: (S[k].rms.findIndex(v => v > 0.02) * S[k].dt).toFixed(3), peak: Math.max(...S[k].rms).toFixed(3)}));
  check('its four voice lines, each one cut out on its own: a voice from its first moment, one to two seconds long', lines.every(l => l.dur > 0.9 && l.dur < 2.3 && +l.on < 0.06 && +l.peak > 0.05), lines);
  check('the bounce: its thud from its first moment', onset(S.bounce, 0, 0.3) <= 0.02, onset(S.bounce, 0, 0.3));
  const BA = await E(() => [LF.BOOMAT, LF.BOOMATK]), bl = onset(S.bboom, 0, 0.3);
  check('the explosion: its blast is BOOMATK s in (so it can be started to land on the flash)', Math.abs(bl - BA[1]) <= 0.008, {blast: bl, BOOMATK: BA[1]});

  // ---------- 3. a match on the 2D stand-in: its summon sound plays; thrown mid-swell, it flies as ever and its sound stops short ----------
  const m = await E(async () => {
    const K = LF.CARDS.ball, d = BALL(), r = {staged: d.staged, bnc: d.bnc, hp: d.hp, born: d.born}, snd0 = LF.ballSnds;
    const L0 = LF.shotLook(d); TO(d, 0.05); const L1 = LF.shotLook(d); await DRAWN(); TO(d, 0.2); await DRAWN(); const L2 = LF.shotLook(d);
    LF.launch('p', 0, -1);
    const sp = Math.hypot(d.vx, d.vy), snd1 = LF.ballSnds;
    const e = BALL(); TO(e, LF.BALLUP + 0.25); await DRAWN(); const L3 = LF.shotLook(e); LF.launch('p', 0, -1);
    return Object.assign(r, {snd0, snd1, L0, L1, L2, L3, thrown: !d.staged, sp, sp2: Math.hypot(e.vx, e.vy), want: LF.C.shotSpeed * LF.H * K.speed, rest: K.r * 1.15, ac: LF.ac && LF.ac.state});
  }).catch(e => ({ err: String(e) }));
  if (m.err) console.log(m.err);
  check('drawn, it waits where it was drawn, its bounces and health as ever', m.staged && m.bnc === 2 && m.hp > 0, m);
  check('its summon sound starts as it is drawn', m.snd0 && m.snd0.playing >= 1, m.snd0);
  check('it sits on the floor, blowing up from a blob (its middle as high as it is tall)', m.L0.sc && m.L1.sc && m.L1.sc[1] < m.L1.sc[0] * 0.4 && Math.abs(m.L1.z - m.L1.sc[1]) < 1e-9 && Math.abs(m.L2.z - m.L2.sc[1]) < 1e-9, { L1: m.L1, L2: m.L2 });
  check('settled, it is its own size, sitting on the floor, its chip where it always is', !m.L3.sc && m.L3.s === m.rest && m.L3.z === m.L3.s && m.L3.tz === 13 + m.rest && m.L1.tz === m.L3.tz, m.L3);
  check('thrown while it is still blowing up, it flies at once, as fast as one thrown once it has settled', m.thrown && Math.abs(m.sp - m.want) < 0.5 && Math.abs(m.sp2 - m.want) < 0.5, { sp: m.sp, sp2: m.sp2, want: m.want });
  check('...and its summon sound stops short of its pop', m.snd1 && m.snd1.cut === m.snd0.cut + 1, { before: m.snd0, after: m.snd1 });

  // flicked: its roll, its line, its bounce, its end
  const R = await E(async () => {
    const out = {}, G = LF.G, rolls = () => LF.ballRolls;
    let d = BALL(); TO(d, 1.6); const r0 = rolls(); LF.launch('p', 0, -1); LF.step(0.02); const r1 = rolls();
    out.one = {before: r0.n, after: r1.n, playing: r1.playing, due: r1.due, bound: r1.bound, said: r1.said.slice(-1), off: r1.off};
    await new Promise(r => setTimeout(r, (LF.ROLLVOICE + 0.25) * 1000));   // (its sound keeps the audio's own time: the clock here only moves the game)
    TO(d, LF.ROLLVOICE + 0.3); out.mid = rolls();   // past its line, still rolling (its born: when it was flicked)
    for (let i = 0; i < 400 && !d.dead && G.shots.includes(d); i++) LF.step(1 / 60);
    LF.step(0.05); out.end = rolls(); out.dead = d.dead || !G.shots.includes(d);
    CLEAR(); LF.step(0.05);
    d = BALL(60, LF.H * 0.55); TO(d, 1.6); if (d.max) d.hp = d.max / 3;   // one that goes off on its next hit, flicked into the side: gone before its line
    const b0 = rolls(), n0 = G.log.length; LF.launch('p', -1, -0.1);
    for (let i = 0; i < 300 && !G.log.slice(n0).some(e => e.type === 'boom'); i++) LF.step(1 / 60);
    LF.step(0.05); out.early = {before: b0, after: rolls(), boomed: G.log.some(e => e.type === 'boom' && e.id === d.id), t: +(G.t - d.born).toFixed(2), fx: G.fx.filter(q => q.kind === 'boom').length, flash: G.fx.filter(q => q.kind === 'flash').length};
    d = BALL(60, LF.H * 0.55); TO(d, 1.6); const k0 = rolls().bounces, m0 = G.log.length; LF.launch('p', -1, -0.1);   // and one that comes off the side
    for (let i = 0; i < 300 && !G.log.slice(m0).some(e => e.type === 'rebound'); i++) LF.step(1 / 60);
    out.bounce = {before: k0, after: rolls().bounces};
    for (let i = 0; i < 40; i++) { CLEAR(); LF.step(0.02); const q = BALL(100 + (i % 5) * 40, LF.H * 0.7); LF.step(0.05); LF.launch('p', 0, -1); LF.step(0.02); }   // forty flicks
    CLEAR(); LF.step(0.05); out.said = rolls().said; out.after = rolls();
    return out;
  }).catch(e => ({ err: String(e) }));
  if (R.err) console.log(R.err);
  check('flicked, it rolls off with the owner\'s roll, and one of its four lines is due ROLLVOICE s in', R.one && R.one.after === R.one.before + 1 && R.one.playing === 1 && R.one.due[0] === await E(() => LF.ROLLVOICE) && R.one.bound[0] && R.one.said.length === 1 && R.one.said[0] >= 0 && R.one.said[0] <= 3, R.one);
  check('...its roll goes on while it rolls, past its line', R.mid && R.mid.playing === 1 && R.mid.off === R.one.off, {mid: R.mid, off: R.one.off});
  check('...and stops once the bomb is gone (a line already said isn\'t called off)', R.dead && R.end.playing === 0 && R.end.cut === R.mid.cut + 1 && R.end.off === R.mid.off, {end: R.end, mid: R.mid});
  check('one gone off before its line: its roll stops, and its line is called off', R.early && R.early.boomed && R.early.t < 1 && R.early.after.off === R.early.before.off + 1 && R.early.after.playing === 0, R.early);
  check('the 2D board blows it up its own way (no 3D light explosion there)', R.early && R.early.fx === 0 && R.early.flash >= 1, R.early);
  check('...and the explosion sound plays, started so its blast lands on the flash', R.early && R.early.after.booms === R.early.before.booms + 1 && Math.abs(R.early.after.boomIn - (await E(() => LF.BOOMAT - LF.BOOMATK))) < 1e-9, R.early && R.early.after);
  check('coming off the side, it sounds the owner\'s bounce', R.bounce && R.bounce.after === R.bounce.before + 1, R.bounce);
  const said = R.said || [], seen = new Set(said.slice(-40)), twice = said.slice(-40).some((k, i, a) => i && a[i - 1] === k);
  check('forty flicks: all four lines heard, at random, never the same one twice running', said.length >= 40 && seen.size === 4 && !twice, {said: said.slice(-40).join(''), counts: [0, 1, 2, 3].map(k => said.slice(-40).filter(v => v === k).length)});
  check('...and their rolls all stopped once they were cleared away', R.after && R.after.playing === 0, R.after);

  // its voice comes from the bomb: where it is across the board, and quieter and duller the further up the board it is
  const V = await E(async () => {
    const out = {}, voice = () => LF.ballRolls.voice[0], wait = ms => new Promise(r => setTimeout(r, ms));   // (the sound glides there in the audio's own time)
    CLEAR(); LF.step(0.05);
    let d = BALL(70, LF.H * 0.8); TO(d, 1.6); LF.launch('p', 0, -1); LF.step(0.02); out.y0 = +d.y.toFixed(1); out.near = voice();
    await wait((LF.ROLLVOICE + 0.3) * 1000); out.nearLive = voice();   // (while it says its line)
    for (let i = 0; i < 240 && d.y > LF.H * 0.4 && !d.dead; i++) LF.step(1 / 60);
    out.y1 = +d.y.toFixed(1); out.x1 = +d.x.toFixed(1); await wait(300); out.far = voice();
    CLEAR(); LF.step(0.05);
    d = BALL(330, LF.H * 0.8); TO(d, 1.6); LF.launch('p', 0, -1); LF.step(0.02); out.right = voice();
    CLEAR(); LF.step(0.05); out.left = LF.ballRolls.playing;
    return out;
  }).catch(e => ({ err: String(e) }));
  if (V.err) console.log(V.err);
  const near = V.near && V.near.at, far = V.far && V.far.at, live = V.nearLive;
  check('its voice comes from the bomb: flicked on the left it is heard on the left, a little quieter than recorded, with no deep low end', near && near[0] < -0.4 && near[1] > 0.5 && near[1] < 0.8 && V.near.low >= 150, V.near);
  check('...the sound itself is put there as it speaks (its side, loudness and top end)', live && live.pan != null && Math.abs(live.pan - live.at[0]) < 0.03 && Math.abs(live.gain - live.at[1]) < 0.03 && Math.abs(live.top - live.at[2]) < live.at[2] * 0.05, live);
  check('...rolling up the board it stays on the left, and gets quieter and duller', far && V.y1 < V.y0 - 150 && far[0] < -0.4 && far[1] < near[1] - 0.05 && far[2] < near[2] * 0.75, {y0: V.y0, y1: V.y1, x1: V.x1, near, far});
  check('one flicked on the right is heard on the right', V.right && V.right.at[0] > 0.4 && Math.abs(V.right.at[1] - near[1]) < 0.02, V.right);
  check('no errors (2D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 4. the 3D arena: its bottom on the floor all the while, its size, its shadow, its cues on the floor ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.ready, null, { timeout: 90000 });
  await E(() => {
    window.BOMB = () => {        // the bomb's model in the scene: its extent each way (board units: x across, y up, z down the board), its meshes
      const sc = LFArena3D.room.dbg.scene, d = LF.G.shots[0]; sc.updateMatrixWorld(true); let best = null;
      sc.traverse(o => {
        if (!o.isMesh || !o.visible || o.name !== 'bomb') return;
        const P = o.geometry.attributes.position, e = o.matrixWorld.elements, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
        for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), w = [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], w[k]); hi[k] = Math.max(hi[k], w[k]); } }
        if (Math.abs((lo[0] + hi[0]) / 2 - d.x) < 25 && Math.abs((lo[2] + hi[2]) / 2 - d.y) < 25) best = {lo, hi, o};
      });
      return best;
    };
  });
  const T = [0.02, 0.05, 0.08, 0.2, 0.4, 0.6, 0.8, 0.95, 1.05, 1.12, 1.15, 1.19, 1.23, 1.3, 1.4, 1.9];
  const f = await E(async T => {
    const d = BALL(), out = [];
    for (const t of T) { TO(d, t); await DRAWN(); const b = BOMB(), L = LF.shotLook(d); out.push(b && {t: +(LF.G.t - d.born).toFixed(3), bottom: +b.lo[1].toFixed(2), top: +b.hi[1].toFixed(2), wide: +(b.hi[0] - b.lo[0]).toFixed(2), deep: +(b.hi[2] - b.lo[2]).toFixed(2), kx: L.sc ? +(L.sc[0] / L.s).toFixed(3) : null, cast: b.o.castShadow}); }
    return {out, s: LFArena3D.size('bomb'), r: LF.CARDS.ball.r * 1.15, shadows: LFArena3D.shadows};
  }, T);
  const rest = f.out[f.out.length - 1], rw = rest && rest.wide;
  check('the 3D bomb is drawn all through it', f.out.every(Boolean), f.out.map(o => o && o.t));
  check('its bottom stays on the floor all the while, from blob to settled', f.out.every(o => o && o.bottom > -0.3 && o.bottom < 0.8), f.out.map(o => o && o.bottom));
  check('it is as wide as its shape says, frame by frame', f.out.slice(0, -1).every(o => Math.abs(o.wide / rw - o.kx) < 0.04), f.out.map(o => o && [o.t, +(o.wide / rw).toFixed(3), o.kx]));
  const pk = f.out.reduce((a, o) => Math.abs(o.t - 1.15) < Math.abs(a.t - 1.15) ? o : a);
  check('straining before the pop it stands 15-20% taller and wider than at rest', pk && pk.top / rest.top > 1.13 && pk.top / rest.top < 1.22 && pk.wide / rw > 1.13 && pk.wide / rw < 1.21, { peak: pk, rest });
  check('settled, it is the bomb it always was: its own size, sitting on the floor', Math.abs(rw - f.s[0] * f.r) < 0.5 && rest.bottom < 0.5, { rest, want: f.s[0] * f.r });
  check('it casts a shadow in the scene (the sun\'s, as it changes shape)', f.shadows && f.out.every(o => o.cast));

  // its shadow alone (the bomb not drawn, still casting): how much of the floor round it it darkens, as a blob, straining, settled
  const area = async t => {
    const at = await E(async t => {
      const d = LF.G.shots[0] || BALL(); if (LF.G.t - d.born > t) { CLEAR(); BALL(); }
      const q = LF.G.shots[0]; TO(q, t); await DRAWN(); const b = BOMB(); for (const m of [].concat(b.o.material)) m.colorWrite = false;
      LFArena3D.shadows = true; await DRAWN();
      const cv = LFArena3D.room.dbg.R.domElement, rc = cv.getBoundingClientRect(), k = rc.width / cv.width, p = LFArena3D.project(q.x, q.y, 0);
      return {x: rc.left + p.x * k, y: rc.top + p.y * k, k};
    }, t);
    const clip = { x: at.x - 45, y: at.y - 45, width: 90, height: 90 };
    const on = await page.screenshot({ clip }); await E(async () => { LFArena3D.shadows = false; await DRAWN(); await DRAWN(); });
    const off = await page.screenshot({ clip }); await E(async () => { LFArena3D.shadows = true; for (const m of [].concat(BOMB().o.material)) m.colorWrite = true; await DRAWN(); });
    return E(async ([a, b]) => {
      const px = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
      const A = await px(a), B = await px(b); let n = 0;
      for (let i = 0; i < A.length; i += 4) if ((B[i] + B[i + 1] + B[i + 2]) - (A[i] + A[i + 1] + A[i + 2]) > 30) n++;
      return n;
    }, [on.toString('base64'), off.toString('base64')]);
  };
  await E(() => CLEAR());
  const sh = { blob: await area(0.05), strain: await area(1.13), rest: await area(1.9) };
  check('its shadow grows and shrinks with it: small under the blob, biggest as it strains, then its own', sh.blob < sh.rest * 0.6 && sh.strain > sh.rest * 1.1 && sh.rest > 50, sh);

  // waiting, its cues on the floor, as a salt star has them: yours, its spot, the rings where a touch picks it up and the chevron forward,
  // in the gap between it and its chip (not under the chip); theirs, its spot and its ripples. Counted on screen: the side's colour where
  // they go, with the things there and with them cleared away.
  {
    const at = await E(async () => {
      CLEAR(); LF.cast('p', 'ball', 120, LF.H * 0.76); LF.cast('p', 'spear', 290, LF.H * 0.76); LF.cast('b', 'ball', 200, LF.H * 0.24);
      const S = LF.G.shots.slice(); LF.step(2.2); await DRAWN(); await DRAWN();
      const cv = LFArena3D.room.dbg.R.domElement, rc = cv.getBoundingClientRect(), k = rc.width / cv.width;
      const P = (x, y) => { const p = LFArena3D.project(x, y, 0); return {x: rc.left + p.x * k, y: rc.top + p.y * k}; };
      const box = (a, b) => ({x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y)});
      return S.map(d => ({el: d.el, own: d.own, t: LF.shotLook(d).t, gap: box(P(d.x - 7, d.y - 25), P(d.x + 7, d.y - 19)), under: box(P(d.x - 10, d.y + 12), P(d.x + 10, d.y + 22))}));
    });
    const shots = async () => { const o = []; for (const a of at) o.push([(await page.screenshot({ clip: a.gap })).toString('base64'), (await page.screenshot({ clip: a.under })).toString('base64')]); return o; };
    const on = await shots(); await E(async () => { CLEAR(); await DRAWN(); await DRAWN(); }); const off = await shots();
    const n = await E(async ([on, off]) => {
      const px = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
      const tint = async s => { const A = await px(s); let p = 0, b = 0; for (let i = 0; i < A.length; i += 4) { const [r, g, u] = [A[i], A[i + 1], A[i + 2]]; if (r > 200 && g > 60 && g < 175 && u < 130 && r - u > 100) p++; if (u > 170 && u - g > 70 && u - r > 40) b++; } return {p, b}; };
      const o = []; for (let i = 0; i < on.length; i++) o.push({gap: await tint(on[i][0]), under: await tint(on[i][1]), gap0: await tint(off[i][0]), under0: await tint(off[i][1])});
      return o;
    }, [on, off]);
    const [mine, star, theirs] = n;
    check('waiting, its look keeps its time (its cues on the floor go by it)', at.every(a => Number.isFinite(a.t) && a.t > 1), at.map(a => [a.el, a.own, a.t]));
    check('yours: its chevron points forward in the gap between it and its chip', mine.gap.p > 12 && mine.gap0.p === 0, mine);
    check('...its spot and the rings where a touch picks it up, round it on the floor', mine.under.p > 12 && mine.under0.p === 0, mine);
    check('...as a waiting salt star\'s (its chevron no longer hidden under its chip)', star.gap.p > 12 && star.gap0.p === 0 && star.under.p > 6, star);
    check('theirs: its spot and its ripples in their colour, and no chevron', theirs.under.b > 12 && theirs.under0.b === 0 && theirs.gap.p === 0, theirs);
  }

  if (SHOTS) {                     // a strip of it blowing up, close up
    await E(() => CLEAR());
    const ts = [0.0, 0.04, 0.08, 0.2, 0.4, 0.6, 0.8, 0.95, 1.1, 1.17, 1.19, 1.22, 1.26, 1.32, 1.45, 1.9];
    for (const [i, t] of ts.entries()) {
      const at = await E(async t => { const d = LF.G.shots[0] || BALL(); TO(d, t); await DRAWN(); const cv = LFArena3D.room.dbg.R.domElement, rc = cv.getBoundingClientRect(), k = rc.width / cv.width, p = LFArena3D.project(d.x, d.y, 10); return {x: rc.left + p.x * k, y: rc.top + p.y * k}; }, t);
      await page.screenshot({ path: path.join(SHOTS, `inflate-${String(i).padStart(2, '0')}.png`), clip: { x: at.x - 40, y: at.y - 46, width: 80, height: 80 } });
    }
  }

  // ---------- 5. going off in the 3D arena: it bursts, then blows up in light ----------
  const B = await E(async () => {
    CLEAR(); const G = LF.G, sc = LFArena3D.room.dbg.scene;
    const d = BALL(70, LF.H * 0.55); TO(d, 1.6); if (d.max) d.hp = d.max / 3 + 0.01;
    LF.launch('p', -1, -0.1);
    for (let i = 0; i < 300 && !G.fx.some(q => q.kind === 'boom'); i++) LF.step(1 / 120);
    const q = G.fx.find(q => q.kind === 'boom'); if (!q) return null;
    const lamp = () => { let L = null; sc.traverse(o => { if (o.isPointLight) L = o; }); return L ? +L.intensity.toFixed(2) : -1; };
    const look = () => {          // the bomb's model: whole or in pieces, where its pieces are
      sc.updateMatrixWorld(true); const bits = [], whole = []; let n = 0;
      sc.traverse(o => { if (o.name === 'bomb:piece') { let v = true; for (let p = o; p; p = p.parent) v = v && p.visible; if (v) { n++; const w = o.parent.getWorldPosition(new o.position.constructor()); bits.push([w.x, w.y, w.z]); } } else if (o.isMesh && o.name === 'bomb') { let v = true; for (let p = o; p; p = p.parent) v = v && p.visible; if (v) whole.push(o); } });
      const m = bits.reduce((a, b) => [a[0] + b[0] / bits.length, a[1] + b[1] / bits.length, a[2] + b[2] / bits.length], [0, 0, 0]);
      return {pieces: n, whole: whole.length, spread: bits.length ? +Math.max(...bits.map(b => Math.hypot(b[0] - m[0], b[1] - m[1], b[2] - m[2]))).toFixed(2) : 0};
    };
    const at = async t => { if (t > q.t) LF.step(t - q.t); await DRAWN(); const I = LFArena3D.info(); return Object.assign(look(), {t: +q.t.toFixed(3), light: lamp(), quads: I.fx.quads, flats: I.fx.flats, alive: G.fx.includes(q)}); };
    const cv = LFArena3D.room.dbg.R.domElement, rc = cv.getBoundingClientRect(), k = rc.width / cv.width, p = LFArena3D.project(q.x, q.y, 8);
    const out = {x: rc.left + p.x * k, y: rc.top + p.y * k, steps: []};
    for (const t of [0.017, 0.05, 0.067, 0.1, 0.13, 0.3, 0.6, 1.0, 2.0, 3.1]) out.steps.push(await at(t));
    return out;
  }).catch(e => ({err: String(e)}));
  if (!B || B.err) console.log(B);
  const st = t => B && B.steps && B.steps.reduce((a, o) => Math.abs(o.t - t) < Math.abs(a.t - t) ? o : a);
  check('as it hits, it starts to burst: in pieces at once, the whole bomb gone', B && st(0.017).pieces >= 6 && st(0.017).whole === 0, B && B.steps);
  check('...its pieces coming apart for a split moment before it blows (BOOMAT)', B && st(0.05).spread > st(0.017).spread * 1.1 && st(0.067).spread > st(0.05).spread, B && B.steps.slice(0, 3).map(o => [o.t, o.spread]));
  check('...then it blows: fire, smoke and sparks of light, and a real light on the models round it, brightest right then', B && st(0.1).quads >= 20 && st(0.1).light > 2 && st(0.1).light > st(0.05).light && st(0.6).light < st(0.1).light * 0.2, B && B.steps.map(o => [o.t, o.quads, o.light]));
  check('...its pieces burn up as they fly, and soon there is no bomb at all', B && st(0.3).pieces === 0 && st(0.3).whole === 0, B && st(0.3));
  check('...smoke and a scorch on the floor linger, then it is all gone and its light out', B && st(1.0).flats >= 1 && st(2.0).flats >= 1 && !st(3.1).alive && st(3.1).light === 0 && st(3.1).quads === 0, B && B.steps.slice(-3));
  if (B && B.steps) {             // how it looks: brighter than the floor at the blast, darker (smoke, scorch) after
    const shot = async () => page.screenshot({ clip: { x: B.x - 30, y: B.y - 30, width: 60, height: 60 } });
    const lum = async buf => E(async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const a = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < a.length; i += 4) n += 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2]; return n / (a.length / 4); }, buf.toString('base64'));
    const run = async ts => E(async ts => {
      CLEAR(); const G = LF.G, d = BALL(70, LF.H * 0.55); TO(d, 1.6); if (d.max) d.hp = d.max / 3 + 0.01;
      LF.launch('p', -1, -0.1); for (let i = 0; i < 300 && !G.fx.some(q => q.kind === 'boom'); i++) LF.step(1 / 120);
      window.BQ = G.fx.find(q => q.kind === 'boom');
    }, ts);
    await E(() => CLEAR()); await E(async () => { LF.step(0.1); await DRAWN(); });
    const base = await lum(await shot());
    await run(); const L = {};
    for (const t of [0.1, 0.25, 1.2]) { await E(async t => { const q = window.BQ; if (t > q.t) LF.step(t - q.t); await DRAWN(); }, t); L[t] = +(await lum(await shot())).toFixed(1); }
    check('on screen: blazing at the blast, darkened by smoke and scorch after', L[0.1] > base + 25 && L[0.25] > base + 10 && L[1.2] < base - 8, {floor: +base.toFixed(1), L});
    if (SHOTS) {
      await E(() => CLEAR()); await run();
      for (const [i, t] of [0, 0.02, 0.04, 0.06, 0.075, 0.09, 0.11, 0.14, 0.18, 0.24, 0.32, 0.45, 0.6, 0.8, 1.1, 1.6, 2.2, 2.8].entries()) {
        await E(async t => { const q = window.BQ; if (t > q.t) LF.step(t - q.t); await DRAWN(); }, t);
        await page.screenshot({ path: path.join(SHOTS, `boom-${String(i).padStart(2, '0')}.png`), clip: { x: B.x - 95, y: B.y - 110, width: 190, height: 190 } });
      }
    }
  }
  check('no errors (3D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
