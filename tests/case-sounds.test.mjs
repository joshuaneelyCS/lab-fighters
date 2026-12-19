// Headless checks that the owner's case recordings (Batch 12:17, 17 December 2026) play for the right case, and land on what they are the
// sound of. Every sound the page really starts is caught at the audio engine (as in sound-beats.test.mjs), with its speed, so where its
// moment falls on the clock is known, and is held against the film's own clock in the frames on screen: the light, the landing, the latches,
// the burst, each reward landing, the count, the build-up before something rare, and the end. Then with taps, and with a film held back.
// Chrome's headless shell, no windows. Usage: node tests/case-sounds.test.mjs
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const r2 = v => typeof v === 'number' ? +v.toFixed(3) : null, TOL = 0.07;
// where each recording's moment is, s into it (measured as Chrome decodes it, not read from the page)
const BEAT = { kchime: 0, kbrief: 0.01, ktool: 0.03, kcrate: 0.025, klatch: 0.02, kopen: 1.16, kcopen: 0.22, kland: 0.22, katoms: 0.08 };
const LOW = 2 ** (-4 / 12);

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  window.__snd = [];
  const st = AudioBufferSourceNode.prototype.start, stop = AudioBufferSourceNode.prototype.stop;
  AudioBufferSourceNode.prototype.start = function (when = 0, off = 0, ...a) { const c = this.context; if (c.state === 'running') __snd.push({ b: this.buffer, now: performance.now() + Math.max(0, when - c.currentTime) * 1000, off, rate: this.playbackRate.value, me: this }); return st.call(this, when, off, ...a); };
  AudioBufferSourceNode.prototype.stop = function (...a) { const s = __snd.find(s => s.me === this); if (s && s.cut == null) s.cut = performance.now(); return stop.apply(this, a); };
});
await page.goto(URL_ + '?a3');
await page.waitForFunction(() => window.LF && LF.G && LF.kit && window.LFUI && LFUI.credits);
await page.evaluate(() => {
  LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
  LFUI.credits.off = true; LF.sounds();
  window.__beeps = 0; const o = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { if (LF.kit.K.on) __beeps++; return o.apply(this, a); };   // a sound made up in code
  window.__fr = []; (function tick() { const K = LF.kit.K, c = K.seq && K.seq.cur; if (K.on) __fr.push({ now: performance.now(), t: K.ready ? K.t : 0, i: c ? c.i : null, kind: c ? c.kind : null, landed: !!(c && c.landed), big: !!(c && c.big), build: !!(K.seq.build && K.t < K.seq.build.t1), shown: K.shown }); requestAnimationFrame(tick); })();
});
await page.waitForFunction(() => Object.values(LF.sounds()).every(Boolean), null, { timeout: 30000 });

const open = (ch, tier) => page.evaluate(([ch, tier]) => { __snd.length = __fr.length = 0; __beeps = 0; LFUI.H.reveal(ch, { title: 'Test case', sub: '', tier }, () => {}); }, [ch, tier]);
const ended = () => page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 60000 }).then(() => page.waitForTimeout(150));
const heard = () => page.evaluate(() => { const B = LF.sounds(), name = b => (Object.entries(B).find(([, v]) => v === b) || ['?'])[0]; return { snd: __snd.map(s => ({ k: name(s.b), now: s.now, off: s.off, rate: s.rate, cut: s.cut || null })), fr: __fr.slice(), beeps: __beeps, KT: LF.kit.KT }; });
const shut = () => page.evaluate(() => LF.kit.close()).then(() => page.waitForFunction(() => !LF.kit.K.on));
const struck = s => s.now + (BEAT[s.k] - s.off) / s.rate * 1000;       // when its moment is heard
const ours = R => R.snd.filter(s => s.k[0] === 'k' && !/^ko/.test(s.k) || s.k === 'kopen');
const said = L => [...new Set(L.map(s => s.k))];
const LOOT = { coins: 45, mats: { O: 6, C: 4, H: 5 }, cards: { spear: 4, wall: 2, ball: 3 }, fresh: ['ball'], bucks: 12 };

for (const [tier, land, opens, rate, latch] of [['small', 'kbrief', 'kopen', 1, true], ['large', 'ktool', 'kopen', LOW, true], ['advanced', 'kcrate', 'kcopen', 1, false]]) {
  await open(LOOT, tier); await ended(); const R = await heard(), S = k => ours(R).filter(s => s.k === k), F = R.fr, clock = v => (F.find(f => f.t >= v) || {}).now;
  const last = k => S(k).filter(s => s.cut == null).at(-1) || S(k).at(-1), on = (name, k, v, tol = TOL) => { const s = last(k), d = s ? (struck(s) - clock(v)) / 1000 : null; check(`${tier}: ${name}`, d != null && Math.abs(d) <= tol, { k, off: r2(d) + ' s' }); };
  const others = { kbrief: 1, ktool: 1, kcrate: 1, kopen: 1, kcopen: 1, klatch: 1 }; for (const k of [land, opens, latch && 'klatch']) delete others[k];
  check(`${tier}: its own landing and opening, and no other case's`, !said(ours(R)).some(k => others[k]), said(ours(R)));
  check(`${tier}: nothing made up in code is left in it`, R.beeps === 0, R.beeps);
  on('the chime as the light comes up', 'kchime', 0.08, 0.15);   // (it swells in, and an opening's first frame can be a long one)
  on('it lands on its own landing', land, R.KT.land); if (latch) on('the latches let go as it starts to strain', 'klatch', R.KT.ant); on('it bursts as the lid is thrown open', opens, R.KT.pop);
  check(`${tier}: ${rate < 1 ? 'the latches and the opening in a lower register' : 'at its own pitch'}`, [opens, latch && 'klatch'].filter(Boolean).every(k => Math.abs(last(k).rate - rate) < 0.001), [last(opens).rate, latch && last('klatch').rate].map(r2));
  // what came out of it
  const ins = [...new Set(F.filter(f => f.i != null).map(f => f.i))].map(i => { const f = F.find(f => f.i === i && f.landed), g = F.find(f => f.i === i); return { i, kind: g.kind, big: g.big, up: g.now, in: f && f.now }; }), hits = [...S('kland'), ...S('katoms')].filter(s => s.cut == null).sort((a, b) => a.now - b.now);
  check(`${tier}: each of the ${ins.length} rewards flies out with one whoosh`, S('kfly').length === ins.length && ins.every((b, n) => Math.abs(S('kfly')[n].now - b.up) < 60), S('kfly').length);
  check(`${tier}: each lands as it is heard to, the atoms with their own sound`, hits.length === ins.length && ins.every((b, n) => hits[n].k === (b.kind === 'atoms' ? 'katoms' : 'kland') && Math.abs(struck(hits[n]) - b.in) <= TOL * 1000), ins.map((b, n) => [b.kind, hits[n] && hits[n].k, hits[n] && r2((struck(hits[n]) - b.in) / 1000)]));
  const pitch = ins.map((b, n) => b.big || b.kind === 'atoms' ? null : hits[n].rate).filter(Boolean); check(`${tier}: a step higher each time`, pitch.length === 3 && pitch.every((p, n) => !n || p > pitch[n - 1]), pitch.map(r2));
  const first = S('ktick').filter(s => s.now < ins[1].up).map(s => s.rate); check(`${tier}: an amount ticks up, higher and higher`, first.length >= 4 && first.every((p, n) => !n || p > first[n - 1]), first.map(r2));
  const rare = ins.filter(b => b.big), bu = S('kbuild'); check(`${tier}: the build-up comes before each rare one, and stops as it lands`, rare.length === 2 && bu.length === 2 && rare.every((b, n) => bu[n].now < b.up - 900 && bu[n].cut && Math.abs(bu[n].cut - b.in) < 60), bu.map((s, n) => [r2((s.now - rare[n].up) / 1000), r2((s.cut - rare[n].in) / 1000)]));
  const end = F.find(f => f.shown).now; check(`${tier}: and it is done as everything comes back together`, S('kdone').length === 1 && Math.abs(S('kdone')[0].now - end) < 60, r2((S('kdone')[0].now - end) / 1000));
  await shut();
}

// ---- tapped through: straight to the burst, then each reward in at once ----
await open(LOOT, 'large'); await page.waitForFunction(() => LF.kit.K.ready && LF.kit.K.t > 1.5 && LF.kit.K.t < 2.3, null, { timeout: 30000 });
await page.evaluate(() => LF.kit.skip()); await page.waitForFunction(() => LF.kit.K.seq.started && LF.kit.K.seq.cur); await page.waitForTimeout(90);
const cut = await page.evaluate(() => { const t = performance.now(); LF.kit.skip(); return t; }); await page.waitForTimeout(120);
{
  const R = await heard(), F = R.fr, op = R.snd.filter(s => s.k === 'kopen'), pop = F.find(f => f.t >= R.KT.pop).now, l = R.snd.filter(s => s.k === 'kland').at(-1);
  check('a tap to the burst: the build cut short, and the burst still on time', op.length === 2 && op[0].cut && !op[1].cut && Math.abs(struck(op[1]) - pop) < 80, op.map(s => [r2((struck(s) - pop) / 1000), !!s.cut]));
  check('a tap as a reward flies: it lands at once, and so does its sound', l && Math.abs(struck(l) - cut) < 80, l && r2((struck(l) - cut) / 1000));
}
// the rare one's build-up, tapped away, and closed in the middle of one
await page.evaluate(() => { for (let k = 0; k < 40 && !LF.kit.K.seq.build; k++) LF.kit.skip(); }); await page.waitForTimeout(200);
const out = await page.evaluate(() => { const K = LF.kit.K, was = K.seq.q.length, b = !K.seq.cur && !!K.seq.build; LF.kit.skip(); return { b, was, now: K.seq.q.length, cur: K.seq.cur && K.seq.cur.kind }; });
check('a tap lets a rare one out without the wait', out.b && out.now === out.was - 1 && out.cur === 'bucks', out);
await page.evaluate(() => { const K = LF.kit.K, was = K.seq.build; for (let k = 0; k < 6 && K.seq.build === was; k++) LF.kit.skip(); }); await page.waitForTimeout(150); await shut(); await page.waitForTimeout(100);
{ const R = await heard(), b = R.snd.filter(s => s.k === 'kbuild'); check('closed halfway, the build-up stops with it', b.length === 2 && b.every(s => s.cut), b.map(s => !!s.cut)); }

// ---- a film held back (a slow phone): the sound waits for the picture ----
await open({ mats: { O: 2 } }, 'small'); await page.waitForFunction(() => LF.kit.K.ready && LF.kit.K.t > 1.9, null, { timeout: 30000 });
await page.evaluate(() => { const t = performance.now(); while (performance.now() - t < 400); }); await page.waitForFunction(() => LF.kit.K.t > 3);
{ const R = await heard(), s = R.snd.filter(s => s.k === 'kopen' && !s.cut).at(-1), pop = R.fr.find(f => f.t >= R.KT.pop).now; check('a film held back 0.4 s still bursts on its sound', s && Math.abs(struck(s) - pop) <= 80, r2((struck(s) - pop) / 1000)); }
await shut();
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
