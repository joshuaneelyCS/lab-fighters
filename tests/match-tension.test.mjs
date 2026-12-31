// Headless checks for what makes the end of a match tense (the owner, 2026-12-30): the late cooldowns announced ("2× cooldown speed" slams
// down on the arena with the horn, then flies up into the clock, which says 2× from then on), and the health bars: yellow from half, red and
// beating like a heart near the end, the edges of the screen with it when it is yours. The announcer's "Double speed!" on the first and a heartbeat
// you hear with the second (the owner's picks). And their settings in the Balance Lab.
// Chrome's headless shell, no windows.
// Usage: node tests/match-tension.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = { v: 6, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

async function open(still = false) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: still ? 'reduce' : 'no-preference' });
  await context.route(/^https?:/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => { window.HEARD = []; const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (when = 0, off = 0, ...a) { HEARD.push({ buf: this.buffer, at: performance.now() + (when - this.context.currentTime) * 1000, rate: this.playbackRate.value, off }); return st.call(this, when, off, ...a); }; });   // every sound that plays, and when
  await page.addInitScript(s => { localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); }, OWNED);
  await page.goto(pathToFileURL(FILE).href + '?frame=0');
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });
  await page.touchscreen.tap(195, 20); await sleep(400);   // (sound may start)
  const E = (fn, arg) => page.evaluate(fn, arg);
  await E(() => { window.fight = (set = {}) => { const cfg = LFBalance.defaults(); for (const k in set) if (!LFBalance.set(cfg, 'match.' + k, set[k])) throw new Error('no setting ' + k); LF.prog.practice(); LF.useBalance(cfg); LF.manual(true); LF.bot(false); LF.step(5.2); };
    window.bar = s => { const e = document.getElementById(s === 'p' ? 'hpwYou' : 'hpwBot'), c = q => getComputedStyle(e.querySelector(q)); return { half: e.classList.contains('half'), low: e.classList.contains('low'), col: c('.hp').getPropertyValue('--c').trim(), beat: e.classList.contains('low') ? c('.hpn').animationDuration : '' }; };
    window.edge = () => { const d = document.getElementById('danger'), z = getComputedStyle(d); return { on: z.display !== 'none', beat: z.animationDuration, touch: z.pointerEvents }; }; });
  return { context, page, errors, E };
}

// ---------- 1. the late cooldowns, announced ----------
const t = await open(), { E } = t;
const call = (set, from = 5, nudge = false) => E(([set, from, nudge]) => {
  fight(set); const G = LF.G, late = LF.C.late, clock = document.getElementById('clock'), out = { painted: null, early: 0, set: [], fast: null, said: [] };
  G.p.slots[0] = { card: 'spear', t: 9, dur: 9 }; LF.step(1 / 60); G.clock = late + from; const n0 = LF.countSnds.chorn.n, v0 = LF.smpN['double-speed']; let seen = G.log.length;
  for (let i = 0; i < 60 * (from + 1); i++) {
    LF.step(1 / 60);
    if (out.painted == null && LF.CALL.art) out.painted = +(G.clock - late).toFixed(2);
    const el = document.querySelector('#count canvas[data-call]'); if (el && G.clock - late > 0.2) out.early++;
    for (const e of G.log.slice(seen)) {
      if (e.type === 'call') { const a = el.getAnimations()[0]; a.pause(); a.currentTime = 600; const q = el.getBoundingClientRect(), r = document.getElementById('arena').getBoundingClientRect(); out.set.push({ x: e.x, at: +(G.clock - late).toFixed(2), off: Math.round(q.left + q.width / 2 - r.left - r.width / 2), offY: Math.round(q.top + q.height / 2 - r.top - r.height / 2), wide: +(q.width / r.width).toFixed(2), see: +getComputedStyle(el).opacity });
        a.currentTime = a.effect.getTiming().duration - 1; const f = el.getBoundingClientRect(), c = clock.getBoundingClientRect(); out.lands = [Math.round(f.left + f.width / 2 - c.left - c.width / 2), Math.round(f.top + f.height / 2 - c.top - c.height / 2)]; }
      if (e.type === 'fast') out.fast = { k: e.k, at: +(G.clock - late).toFixed(2), horn: LF.countSnds.chorn.n - n0, voice: LF.smpN['double-speed'] - v0 };
    }
    if (nudge && !out.back && G.clock < late - 0.3) { G.clock = late + 0.4; out.back = true; }   // a duel's clock put back by the host
    seen = G.log.length; out.said.push(...G.texts.map(q => q.s).filter(s => s === 'Fast cooldowns!'));
  }
  out.said = out.said.length; return out;
}, [set, from, nudge]);
const mark = () => E(() => { const c = document.getElementById('clock'); return { x: c.dataset.x || '', text: c.textContent, seen: getComputedStyle(c, '::before').content }; });
{
  await E(() => fight()); await t.page.waitForFunction(() => { const S = LF.moments().SMP; return S['double-speed'].buf && S['hp-low'].buf; }, null, { timeout: 20000 });
  const a = await call({}); await sleep(120);
  check('with a minute left, "2×" is announced, once', a.set.length === 1 && a.set[0].x === '2×', a.set);
  check('it sets off a moment early, so it lands as the cooldowns drop', a.set[0].at > 0.05 && a.set[0].at <= 0.14 && a.fast && a.fast.k === 0.5 && Math.abs(a.fast.at) < 0.03, a);
  check('big, in the middle of the arena', Math.abs(a.set[0].off) <= 3 && Math.abs(a.set[0].offY) < 40 && a.set[0].wide > 0.6 && a.set[0].wide < 1, a.set);
  check('and it flies into the clock', Math.abs(a.lands[0]) < 40 && Math.abs(a.lands[1]) < 30, a.lands);
  check('painted beforehand, not shown before', a.painted > 3 && a.painted <= 4 && a.early === 0, a);
  check('with the horn', a.fast.horn === 1, a.fast);
  check('and the announcer over it, "Double speed!", once', a.fast.voice === 1, a.fast);
  check('not the old small line as well', a.said === 0, a.said);
  const m = await mark();
  check('the clock says 2× from then on, beside the time', m.x === '2×' && /2×/.test(m.seen) && /^\d:\d\d$/.test(m.text), m);
  await sleep(1900); check('its pixels go afterwards', await E(() => !LF.CALL.art && !document.querySelector('#count canvas[data-call]')));
  await E(() => { LF.G.clock = 8; LF.step(1 / 60); }); await sleep(120);
  check('...in the last ten seconds too', (await mark()).x === '2×');
  await E(() => { fight(); LF.step(1); }); await sleep(120); check('a new match: gone', (await mark()).x === '', await mark());
  const third = await call({ cdLate: 0.4 }); check('the number is what the cooldowns really do', third.set[0] && third.set[0].x === '2.5×', third.set);
  check('...and "Double speed!" is not said of another number', third.fast.voice === 0 && third.fast.horn === 1, third.fast);
  const mute = await call({ callVoice: false }); check('the announcer can be switched off alone', mute.set.length === 1 && mute.fast.horn === 1 && mute.fast.voice === 0, mute.fast);
  const back = await call({}, 5, true); check('a duel\'s clock put back a little by the host: still once', back.set.length === 1 && back.fast.horn === 1, back);
  const off = await call({ callLate: false }); check('switched off: the small line, no slam, no horn', !off.set.length && off.said > 0 && off.fast.horn === 0 && off.fast.voice === 0 && off.fast.k === 0.5, off);
  const none = await call({ lateOn: false }); check('no late cooldowns: nothing to announce', !none.set.length && !none.fast && (await mark()).x === '', none);
  const slow = await call({ cdLate: 1 }); check('late cooldowns no quicker: nothing to announce', !slow.set.length, slow);
}

// ---------- 2. the health bars ----------
{
  await E(() => fight());
  const at = (s, u) => E(([s, u]) => { const n = LF.G.log.length; LF.health(s, u); return { bar: bar(s), other: bar(s === 'p' ? 'b' : 'p'), edge: edge(), warn: LF.G.log.slice(n).filter(e => e.type === 'warn').map(e => e.side + e.to), shake: LF.G.shake }; }, [s, u]);
  const full = await at('p', 1); check('full health: its own colour, nothing beats', !full.bar.half && !full.bar.low && !full.edge.on, full);
  const above = await at('p', 0.51); check('just over half: still its own', !above.bar.half && above.bar.col === full.bar.col, above.bar);
  const half = await at('p', 0.5); check('half: yellow', half.bar.half && !half.bar.low && half.bar.col !== full.bar.col && half.warn.join() === 'phalf' && !half.edge.on, half);
  const low = await at('p', 0.25); check('a quarter: red and beating, the screen\'s edges too, with a jolt', low.bar.low && !low.bar.half && low.bar.beat === '1s' && low.edge.on && low.warn.join() === 'plow' && low.shake >= 8, low);
  check('the edges take no touches', low.edge.touch === 'none', low.edge);
  const less = await at('p', 0.12), last = await at('p', 0.03);
  check('the less there is, the faster it beats', parseFloat(low.bar.beat) > parseFloat(less.bar.beat) && parseFloat(less.bar.beat) > parseFloat(last.bar.beat) && last.edge.beat === last.bar.beat, [low.bar.beat, less.bar.beat, last.bar.beat]);
  check('it is announced once, not at every hit', !less.warn.length && !last.warn.length, [less.warn, last.warn]);
  check('theirs is untouched', !last.other.half && !last.other.low, last.other);
  await at('p', 1);
  const foe = await at('b', 0.2); check('theirs in the red: their bar beats, your screen doesn\'t', foe.bar.low && !foe.edge.on && !foe.other.low, foe);
  const heal = await at('b', 1); check('health back: its own colour again', !heal.bar.low && !heal.bar.half, heal.bar);
  await E(() => { LF.health('p', 0.1); LF.G.phase = 'ko'; }); await sleep(120); check('knocked out: the edges stop', !(await E(() => edge())).on);
  await E(() => { fight(); LF.health('p', 0.1); LF.goHome(); }); await sleep(300); check('Home: nothing beats there', !(await E(() => edge())).on);
  await E(() => fight()); await sleep(100); check('a new match starts clean', await E(() => !bar('p').low && !bar('b').low && !edge().on));
  await E(() => fight({ warnHalf: 80, warnLow: 60 })); const moved = [await at('p', 0.7), await at('p', 0.55)]; check('where they change is set in the Balance Lab', moved[0].bar.half && moved[1].bar.low, moved.map(q => q.bar));
  await E(() => fight({ warnEdge: false })); const noEdge = await at('p', 0.1); check('the edges can be switched off alone', noEdge.bar.low && !noEdge.edge.on, noEdge);
  await E(() => fight({ warnOn: false })); const off = await at('p', 0.1); check('switched off: the bars keep their colours', !off.bar.low && !off.bar.half && !off.edge.on, off);
}

// ---------- 3. the heartbeat you hear ----------
// what was heard over ms, and how far each thump was from the bar's own (its first jump, 10% into each beat)
const listen = (page, ms) => page.evaluate(async ms => {
  const S = LF.moments().SMP['hp-low'], el = document.querySelector('#hpwYou .hpn'), n = HEARD.length; await new Promise(r => setTimeout(r, ms));
  const a = el.getAnimations().find(q => q.animationName === 'hpbeat'), T = a && a.effect.getTiming().duration, own = HEARD.slice(n).filter(h => h.buf === S.buf);
  return { n: own.length, gaps: own.slice(1).map((h, i) => Math.round(h.at - own[i].at)), off: a ? own.map(h => { const x = h.at + LF.HEART.lead - a.startTime - T * 0.1; return Math.round(x - Math.round(x / T) * T); }) : null, same: own.every(h => h.rate === 1 && !h.off) };
}, ms);
{
  const low = async (u, set) => { await E(([u, set]) => { fight(set); LF.health('p', u); }, [u, set]); };
  await low(0.5); check('a yellow bar: no heartbeat', (await listen(t.page, 1200)).n === 0);
  await low(0.25); const slow = await listen(t.page, 4400);
  check('in the red you hear it, once a beat', slow.n >= 4 && slow.n <= 5 && slow.gaps.every(g => Math.abs(g - 1000) < 45) && slow.same, slow);
  check('each thump with the bar\'s own', slow.off.every(d => Math.abs(d) < 30), slow.off);
  await E(() => LF.health('p', 0.03)); await sleep(700); const quick = await listen(t.page, 3000);
  check('nearly gone: faster, still with the bar', quick.n >= 4 && quick.gaps.every(g => Math.abs(g - 580) < 45) && quick.off.every(d => Math.abs(d) < 30), quick);
  const change = await E(async () => { const S = LF.moments().SMP['hp-low'], n = HEARD.length; for (let i = 0; i < 24; i++) { LF.health('p', [0.2, 0.12, 0.05][i % 3]); await new Promise(r => setTimeout(r, 130)); } const h = HEARD.slice(n).filter(q => q.buf === S.buf); return h.slice(1).map((q, i) => Math.round(q.at - h[i].at)); });
  check('its pace changing at every hit: never two on top of each other', change.length > 1 && change.every(g => g > 260), change);
  await E(() => LF.health('p', 0.9)); await sleep(150); check('health back: it stops', (await listen(t.page, 1200)).n === 0);
  await E(() => { LF.health('p', 0.1); LF.G.phase = 'ko'; }); await sleep(150); check('knocked out: it stops', (await listen(t.page, 1200)).n === 0);
  await low(1); await E(() => LF.health('b', 0.1)); check('theirs in the red: you hear nothing', (await listen(t.page, 1200)).n === 0);
  await low(0.1, { warnBeat: false }); const still = await listen(t.page, 1200); check('it can be switched off alone', still.n === 0 && (await E(() => bar('p').low && edge().on)), still);
  await low(0.1, { warnOn: false }); check('no red bar: no heartbeat', (await listen(t.page, 1200)).n === 0);
  await low(0.1); await E(() => { window.was = LF.moments().mute(true); }); await sleep(150); check('sound turned off: silent', (await listen(t.page, 1200)).n === 0); await E(() => LF.moments().mute(was));
  await low(0.1); await E(() => LF.goHome()); await sleep(300); check('Home: silent', (await listen(t.page, 1200)).n === 0);
}
check('no page errors', t.errors.length === 0, t.errors.slice(0, 3));
await t.context.close();

// ---------- 4. less motion asked for: red, but still ----------
{
  const q = await open(true);
  const r = await q.E(() => { fight(); LF.health('p', 0.1); return { low: bar('p').low, bar: getComputedStyle(document.querySelector('#hpwYou .hpn')).animationName, edge: getComputedStyle(document.getElementById('danger')).animationName, op: +getComputedStyle(document.getElementById('danger')).opacity }; });
  check('with less motion asked for, red without the beat', r.low && r.bar === 'none' && r.edge === 'none' && r.op > 0.2, r);
  const h = await listen(q.page, 2600); check('...and the heartbeat all the same', h.n >= 3 && h.gaps.every(g => Math.abs(g - h.gaps[0]) < 45), h);
  await q.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
