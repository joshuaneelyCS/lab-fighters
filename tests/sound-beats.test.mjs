// Headless checks that the owner's recordings land on what they are the sound of. Every sound the page really starts is caught
// at the audio engine (its start time and how far in it starts), so where its loudest moment falls on the clock is known, and
// is held against what was on screen in that frame: the FIGHT tube landing, its two locks and the robot's shot; the waiting
// chime coming round and stopping; "Opponent found", and the versus: both cards racing in as one under one swoosh, the two
// sides slamming together, and VS landing with the thud and its own sound at once.
// Chrome's headless shell, no windows. Usage: node tests/sound-beats.test.mjs [screenshotDir]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), r2 = v => v == null ? null : +v.toFixed(3);
// where each recording's moment is, s into it (measured in the files: tools/sound_embed.py's header)
const BEAT = { slam: 0.02, lock1: 0.44, lock2: 0.60, blast: 1.83, swoosh: 0.67, collide: 0.06 };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  window.__snd = [];
  const st = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (when = 0, off = 0, ...a) {
    const c = this.context, now = performance.now();
    if (c.state === 'running') __snd.push({ b: this.buffer, at: now + Math.max(0, when - c.currentTime) * 1000 - off * 1000, off, now, me: this });   // at: when its first moment is (or would have been) heard
    this.addEventListener('ended', () => { const s = __snd.find(s => s.me === this); if (s) s.end = performance.now(); });
    return st.call(this, when, off, ...a);
  };
  const stop = AudioBufferSourceNode.prototype.stop;
  AudioBufferSourceNode.prototype.stop = function (...a) { const s = __snd.find(s => s.me === this); if (s && s.cut == null) s.cut = performance.now(); return stop.apply(this, a); };
});
await page.goto(URL_ + '?av');
await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.launch);
await page.evaluate(() => {
  LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
  const mm = window.__mm = {};
  LFMatchmaking.use({ kind: 'test', find() { let no; const promise = new Promise((res, rej) => { mm.answer = () => res(LFMatchmaking.makeOpponent(LFProgress.findRequest())); no = rej; });
    return { promise, cancel() { no(Object.assign(new Error('cancelled'), { cancelled: true })); return true; } }; } });
  LF.sounds();
  window.__fr = [];
  const x = e => { const m = e && new DOMMatrix(getComputedStyle(e).transform); return m ? m.m41 : null; }, y = e => e ? new DOMMatrix(getComputedStyle(e).transform).m42 : null;
  (function tick() { const P = LFUI.launch.playing, v = document.getElementById('vs');
    __fr.push({ now: performance.now(), t: P ? P.t : null, top: v ? x(v.querySelector('.half.top')) : null, bot: v ? x(v.querySelector('.half.bot')) : null, dy: v ? y(v.querySelector('.half.bot')) : null, hit: !!v && v.classList.contains('px-hit-on'), land: !!v && v.classList.contains('px-vs-land'), found: !!document.querySelector('#mm.found') });
    requestAnimationFrame(tick); })();
});
await page.waitForFunction(() => { const s = LF.sounds(); return Object.values(s).every(Boolean); }, null, { timeout: 20000 });
await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
await page.evaluate(() => LFUI.tube.prepare()); await sleep(400);

const b = await page.evaluate(() => { const r = document.querySelector('.hbattle').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
await page.touchscreen.tap(...b);
await page.waitForFunction(() => LFUI.launch.playing && LFUI.launch.playing.t > 3.5, null, { timeout: 15000 });
await sleep(5600);                                             // the chime again, CHIME s on
await page.evaluate(() => { window.__ans = performance.now(); __mm.answer(); });
await page.waitForFunction(() => !!document.getElementById('vs'), null, { timeout: 4000 });
if (SHOTS) { await page.screenshot({ path: path.join(SHOTS, 'cards-in.png') }); }
await page.waitForFunction(() => document.getElementById('vs') && document.getElementById('vs').classList.contains('px-vs-land'), null, { timeout: 6000 });
await sleep(600);
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'vs.png') });

const R = await page.evaluate(() => {
  const B = LF.sounds(), name = b => (Object.entries(B).find(([, v]) => v === b) || ['?'])[0];
  return { snd: __snd.map(s => ({ k: name(s.b), at: s.at, now: s.now, off: s.off, cut: s.cut || null, end: s.end || null })), fr: __fr, ans: __ans, T: LFUI.launch.T || null };
});
const S = k => R.snd.filter(s => s.k === k), F = R.fr, at = f => (F.find(f) || {}).now;
const T = R.T || { slam: 0.66, seal: 1.08, lock: 1.24, shot: 2.79 };
const clock = v => at(f => f.t != null && f.t >= v);   // when the tube's clock reached v
const near = (name, snd, pic, tol, extra = {}) => check(name, snd != null && pic != null && Math.abs(snd - pic) <= tol * 1000, { off: r2((snd - pic) / 1000) + ' s', ...extra });
const tf = S('tfall')[0], ts = S('tshoot')[0];
check('the tube falls and shoots once each', S('tfall').length === 1 && S('tshoot').length === 1, R.snd.map(s => s.k));
near('its boom as the tube lands', tf.at + BEAT.slam * 1000, clock(T.slam), 0.06);
near('its first clank on the first lock', tf.at + BEAT.lock1 * 1000, clock(T.seal), 0.07);
near('its second clank on the second', tf.at + BEAT.lock2 * 1000, clock(T.lock), 0.07);
near('its blast as the robot is shot away', ts.at + BEAT.blast * 1000, clock(T.shot), 0.06);
const w = S('wait'), vs0 = at(f => f.top != null);
check('the waiting chime starts once the robot is away, and comes round every 5 s', w.length === 2 && w[0].at > clock(T.shot) && Math.abs(w[1].at - w[0].at - 5000) < 150, w.map(s => r2((s.at - w[0].at) / 1000)));
const fd = S('found')[0];
check('an opponent found: its chime at once, the waiting one faded, the cards a moment later', S('found').length === 1 && fd.at - R.ans < 120 && w[w.length - 1].cut != null && vs0 - fd.at > 600 && vs0 - fd.at < 1000, { found: r2((fd.at - R.ans) / 1000), cards: r2((vs0 - fd.at) / 1000) });
// the cards
const V = F.slice(F.findIndex(f => Math.abs(f.top) > 40)).filter(f => f.top != null), mv = V.slice(1).map((f, i) => ({ now: f.now, v: (Math.abs(f.top - V[i].top) + Math.abs(f.bot - V[i].bot)) / (f.now - V[i].now) })), quick = mv.reduce((a, b) => b.v > a.v ? b : a);
const apart = Math.max(...V.filter(f => !f.hit).map(f => Math.abs(f.top + f.bot)));
check('both cards race in at once, mirror images of each other in every frame', apart < 1 && Math.abs(V[0].top) > 40, { apart: r2(apart), from: [r2(V[0].top), r2(V[0].bot)] });
check('one swoosh for the two of them', S('swoosh').length === 1, S('swoosh').length);
near('its loudest as they rush in', S('swoosh')[0].at + BEAT.swoosh * 1000, quick.now, 0.13);
near('the two sides slam together on its sound', S('collide')[0].at + BEAT.collide * 1000, at(f => f.hit), 0.09);
const th = S('kohit')[0], v = S('vs')[0], land = at(f => f.land);
check('VS lands with the thud and its own sound at once', th && v && Math.abs(th.at - v.at) < 15, { apart: r2(Math.abs(th.at - v.at) / 1000) });
near('...as it hits the screen', v.at, land, 0.05);
check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
