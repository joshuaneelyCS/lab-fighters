// Headless checks for the menu music (js/music.js): quiet, under the menus only, from a new place each time it starts,
// fading in and out, and looping on the beat with no gap. Chrome's headless shell, no windows; the audio clock runs for real.
// Usage: node tests/music.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DONE = { v: 8, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 4, Cl: 4, Si: 2, O: 4, H: 4, F: 2, C: 4, Ag: 2 }, copies: { spear: 1, wall: 1, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 }, own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } };

async function open(browser, o = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([ob, muted, app]) => {
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } }));
    if (app) window.LF_APP = { web: 'test' };
  }, [DONE, !!o.muted, !!o.app]);
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 15000 });
  await sleep(300);
  return { context, page, errors };
}
const M = page => page.evaluate(() => { const m = LF.music, ac = LF.ac; return { ac: ac ? ac.state : null, t: ac ? ac.currentTime : 0, buf: m.buf ? { dur: m.buf.duration, ch: m.buf.numberOfChannels } : null,
  on: !!m.bus, bad: m.bad, loading: m.loading, has: !!window.LF_MUSIC, g: m.bus ? m.bus.gain.value : 0, at: m.at, off: m.off, next: m.next, srcs: m.srcs.length, vol: m.vol, fadeIn: m.fadeIn, fadeOut: m.fadeOut, scr: LF.scr }; });
const until = async (page, fn, ms = 8000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (err) { return false; } };
const tapHome = page => page.touchscreen.tap(60, 300);       // an empty part of the home screen, beside the robot (tapping the robot opens Rewards)

const browser = await chromium.launch({ executablePath: EXE, headless: true });

// ---- 1. silent until a tap, then it fades in, quietly ----
{
  const t = await open(browser);
  let m = await M(t.page);
  check('before any tap: no sound at all (a browser allows none)', m.ac === null && !m.on, JSON.stringify(m));
  await tapHome(t.page);
  const started = await until(t.page, () => LF.music.bus);
  m = await M(t.page);
  check('a tap anywhere on the home screen starts the music', started && m.ac === 'running' && m.scr === 'home', JSON.stringify(m));
  check('the track: 80 s, stereo', m.buf && Math.abs(m.buf.dur - 80) < 0.3 && m.buf.ch === 2, JSON.stringify(m.buf));
  check('it plays quietly (under half volume, under the sound effects\' master)', m.vol > 0.2 && m.vol <= 0.5, 'vol ' + m.vol);
  const lin = s => Math.max(0, Math.min(1, (s.t - s.at) / s.fadeIn)) * s.vol;   // where the fade-in should be by now
  const g0 = await M(t.page);
  await sleep(1500); const g1 = await M(t.page);
  await sleep(2600); const g2 = await M(t.page);
  check('it fades in from silence: low at first, rising, then steady', g0.g < 0.15 && g1.g > g0.g + 0.05 && g2.g > g1.g && Math.abs(g2.g - g2.vol) < 0.01,
    [g0, g1, g2].map(s => s.g.toFixed(3) + '@' + (s.t - s.at).toFixed(1) + 's').join(' → '));
  check('…along a smooth ramp, not a jump', Math.abs(g1.g - lin(g1)) < 0.06, `${g1.g.toFixed(3)} vs ${lin(g1).toFixed(3)}`);
  const lastBar = 240 / 132 * 42;
  check('it starts somewhere inside the track, not at its quiet opening every time', m.off >= 0 && m.off <= lastBar - 8, 'from ' + m.off.toFixed(2) + ' s');
  check('the next pass is lined up two bars before this one ends (on the beat)', Math.abs((m.next - m.at) - (lastBar - m.off)) < 1e-6, `next in ${(m.next - m.at).toFixed(3)} s`);

  // ---- 2. a new place each time it starts again ----
  const offs = [m.off];
  for (let i = 0; i < 3; i++) {
    await t.page.evaluate(() => LF.prog.practice());
    await until(t.page, () => LF.scr === 'arena' && !LF.music.bus, 3000);
    await t.page.evaluate(() => LF.goHome());
    await until(t.page, () => LF.scr === 'home' && LF.music.bus, 3000);
    offs.push((await M(t.page)).off);
  }
  check('each start picks a new place in the track', new Set(offs.map(v => v.toFixed(2))).size === offs.length, offs.map(v => v.toFixed(1) + ' s').join(', '));

  // ---- 3. into a battle: it fades out, and stays off whatever you tap ----
  await sleep(3800);
  await t.page.evaluate(() => { window.__old = LF.music.bus; window.__oldSrc = LF.music.srcs.slice(); LF.prog.practice(); });
  const f0 = await t.page.evaluate(() => window.__old.gain.value);
  await sleep(600); const f1 = await t.page.evaluate(() => window.__old.gain.value);
  await sleep(900); const f2 = await t.page.evaluate(() => window.__old.gain.value);
  m = await M(t.page);
  check('into a battle it fades out over about a second', m.scr === 'arena' && !m.on && f0 > 0.3 && f1 < f0 && f1 > 0.05 && f2 < 0.005, [f0, f1, f2].map(v => v.toFixed(3)).join(' → '));
  await t.page.touchscreen.tap(195, 600); await sleep(300);
  check('no music during the battle, even after taps', !(await M(t.page)).on);
  await t.page.evaluate(() => LFUI.H.goHome());   // (a battle has no Home button: its end, or the Sandbox's Leave, brings you back)
  check('back home it comes back, fading in', await until(t.page, () => LF.scr === 'home' && LF.music.bus && LF.music.bus.gain.value < 0.2, 3000));

  // ---- 4. sound off / on ----
  await t.page.evaluate(() => LFUI.H.setMuted(true));   // the profile's Sound switch
  m = await M(t.page);
  check('turning the sound off fades it out', !m.on);
  await t.page.evaluate(() => LFUI.H.setMuted(false));
  check('turning it back on brings it back, from a new place', await until(t.page, () => LF.music.bus, 3000));

  // ---- 5. the app put away and brought back ----
  const before = (await M(t.page)).off;
  await t.page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  check('put away: it stops', !(await M(t.page)).on);
  await t.page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
  check('brought back: it fades in again from a new place', await until(t.page, () => LF.music.bus, 3000) && (await M(t.page)).off !== before);

  // ---- 6. the loop: a real seam, then the seam's level worked out from the track itself ----
  await t.page.evaluate(() => { LFUI.H.setMuted(true); });
  await t.page.evaluate(() => { const r = Math.random; Math.random = () => 0.9999; LFUI.H.setMuted(false); Math.random = r; });   // start 8 s before the seam
  m = await M(t.page);
  const wait = (m.next - m.t) * 1000;
  await sleep(wait + 600);
  const s1 = await M(t.page);
  check('at the seam the next pass is already playing under the old one', s1.srcs === 2 && s1.on, `${s1.srcs} passes, ${(s1.t - m.next).toFixed(2)} s after the seam`);
  await sleep(240 / 132 * 2 * 1000 + 400);
  const s2 = await M(t.page);
  check('…and once the old one ends, one pass plays on, with the one after it lined up', s2.srcs === 1 && s2.on && Math.abs((s2.next - m.next) - 240 / 132 * 42) < 1e-6,
    `${s2.srcs} pass; next seam ${(s2.next - m.next).toFixed(2)} s after this one`);
  const seam = await t.page.evaluate(async () => {   // levels per 0.25 s, from the next pass's start until the beat is back
    const L = window.LF_MUSIC, buf = LF.music.buf, sr = buf.sampleRate, bar = 240 / L.bpm, end = (L.bars - L.intro) * bar, tail = buf.duration - 10;
    const lv = (d0, d1, a, b) => { const q = sr / 4 | 0, out = []; for (let i = a * sr | 0; i + q <= b * sr; i += q) { let s = 0; for (let j = i; j < i + q; j++) s += (d0[j] * d0[j] + d1[j] * d1[j]) / 2; out.push(10 * Math.log10(s / q + 1e-12)); } return out; };
    async function render(next) {        // the last 10 s of one pass, and the next pass starting at `next`
      const ctx = new OfflineAudioContext(2, sr * 18 | 0, sr);
      for (const [at, off] of [[0, tail], [next, 0]]) { const s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.start(at, off); }
      const o = await ctx.startRendering(); return lv(o.getChannelData(0), o.getChannelData(1), end - tail, next + L.intro * bar);
    }
    const body = lv(buf.getChannelData(0), buf.getChannelData(1), 20, 70);   // the track's own quiet moments, mid-track
    return { own: Math.min(...body), loop: Math.min(...await render(end - tail)), bare: Math.min(...await render(10)) };
  });
  check('the seam is never quieter than the track gets on its own (no gap)', seam.loop >= seam.own - 1,
    `quietest ${seam.loop.toFixed(1)} dB; mid-track it gets to ${seam.own.toFixed(1)} dB; a plain restart from the top would dip to ${seam.bare.toFixed(1)} dB`);
  check('no page errors', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
  await t.context.close();
}

// ---- 7. a player who turned the sound off hears nothing ----
{
  const t = await open(browser, { muted: true });
  await tapHome(t.page); await sleep(1200);
  const m = await M(t.page);
  check('sound off (saved): a tap starts nothing', !m.on && (m.ac === null || !m.on), JSON.stringify({ ac: m.ac, on: m.on }));
  await t.context.close();
}
await browser.close();

// ---- 8. the iPhone app plays sound without a tap: the music starts as it opens ----
{
  const b2 = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const t = await open(b2, { app: true });
  const ok = await until(t.page, () => LF.music.bus, 6000);
  check('in the app it starts on its own as the home screen opens', ok, ok ? '' : JSON.stringify(await M(t.page)));
  check('no page errors (app)', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
  await b2.close();
}

// ---- 9. back in the app after it was put away, with iOS's sound stuck: WebKit can leave the audio context unable to resume (its
// resume() never settles) or saying 'running' with its clock stopped and no sound. Either way a fresh one takes over, and the
// menu music, the match's music and the sound effects all come back ----
{
  const away = page => page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  const back = page => page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
  const stick = (page, how) => page.evaluate(how => {   // what WebKit does to it while the app is away
    const ac = LF.ac; window.OLDAC = ac;
    if (how === 'never') { ac.resume = () => new Promise(() => {}); return ac.suspend(); }   // resume() never settles
    const t = ac.currentTime; Object.defineProperty(ac, 'currentTime', { configurable: true, get: () => t });   // 'running', its clock stopped
  }, how);
  const b3 = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const how of ['never', 'frozen']) {
    const t = await open(b3, { app: true });
    await until(t.page, () => LF.music.bus, 6000);
    await away(t.page); await stick(t.page, how); await back(t.page);
    const ok = await until(t.page, () => LF.ac !== window.OLDAC && LF.ac.state === 'running' && LF.music.bus && LF.ac.currentTime > 0.1, 4000);   // (its clock under way)
    const m = await M(t.page), t1 = m.t; await sleep(500); const t2 = (await M(t.page)).t;
    check(`in the app, its sound stuck (${how === 'never' ? 'resume() never settles' : "'running' with its clock stopped"}): a fresh one takes over and the music comes back on its own`, ok && t2 > t1 + 0.3, JSON.stringify({ ...m, moved: +(t2 - t1).toFixed(2), fresh: await t.page.evaluate(() => LF.ac !== window.OLDAC), old: await t.page.evaluate(() => window.OLDAC.state) }));
    if (how === 'never') {
      const fx = await t.page.evaluate(async () => { const s = LF.sounds(); const n0 = LF.taps; return { tap: !!s.tap, fight: !!s.fight }; });
      check('…its recorded sounds carry over (no reloading)', fx.tap && fx.fight, JSON.stringify(fx));
      const n0 = await t.page.evaluate(() => LF.taps); await tapHome(t.page); await sleep(200);
      check('…and a tap plays its sound again', await t.page.evaluate(() => LF.taps) === n0 + 1, JSON.stringify({ before: n0, after: await t.page.evaluate(() => LF.taps) }));
      await t.page.evaluate(() => showScr('sandbox'));   // the Sandbox's board plays its own music (through Aux) at once
      const aux = await until(t.page, () => LF.aux.bus && LF.aux.bus.context === LF.ac, 8000);
      await away(t.page); await stick(t.page, 'never'); await back(t.page);
      const aux2 = await until(t.page, () => LF.ac !== window.OLDAC && LF.ac.state === 'running' && LF.aux.bus && LF.aux.bus.context === LF.ac, 6000);
      check('…and in a match its music (Aux) comes back too', aux && aux2, JSON.stringify(await t.page.evaluate(() => ({ scr: LF.scr, ac: LF.ac.state, fresh: LF.ac !== window.OLDAC, aux: !!LF.aux.bus }))));
    }
    check(`no page errors (stuck: ${how})`, t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
    await t.context.close();
  }
  // all well when it comes back: the same one carries on (nothing rebuilt for nothing)
  {
    const t = await open(b3, { app: true });
    await until(t.page, () => LF.music.bus, 6000);
    await t.page.evaluate(() => { window.OLDAC = LF.ac; });
    await away(t.page); await sleep(300); await back(t.page); await sleep(1500);
    const same = await t.page.evaluate(() => LF.ac === window.OLDAC), on = await t.page.evaluate(() => !!LF.music.bus);
    check('when its sound comes back fine, the same one carries on', same && on, JSON.stringify({ same, on }));
    await t.context.close();
  }
  await b3.close();
  // in a browser (no sound without a tap) a stuck one is replaced too, and the next tap starts the music
  {
    const b4 = await chromium.launch({ executablePath: EXE, headless: true }), t = await open(b4);
    await tapHome(t.page); await until(t.page, () => LF.music.bus);
    await away(t.page); await stick(t.page, 'never'); await back(t.page); await sleep(1500);
    await tapHome(t.page);
    const ok = await until(t.page, () => LF.ac !== window.OLDAC && LF.ac.state === 'running' && LF.music.bus, 4000);
    check('in a browser, a stuck one is replaced and the next tap brings the music back', ok, JSON.stringify(await M(t.page)));
    check('no page errors (browser, stuck)', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
    await b4.close();
  }
}

// ---- 10. leaving the app: every sound is gone before the page is put to sleep. iOS stops the page at any moment once it is off the
// screen and goes on playing its last fraction of a second, over and over: a high buzz. So it is silent as you start to leave (the
// app's 'lf-active'), still on the screen, and once hidden the sound is off altogether. What is heard is measured at the way out ----
{
  const b5 = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const t = await open(b5, { app: true }), p = t.page;
  const active = on => p.evaluate(on => dispatchEvent(new CustomEvent('lf-active', { detail: on })), on);
  const hidden = off => p.evaluate(off => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => off }); document.dispatchEvent(new Event('visibilitychange')); }, off);
  // the loudest sample over the next ms, of everything that plays (tapped off the master volume: whatever feeds the speakers)
  const tap = () => p.evaluate(() => { const ac = LF.ac; if (window.TAPAC === ac) return; window.TAPAC = ac; window.TAP = ac.createAnalyser(); TAP.fftSize = 2048; LF.master.connect(TAP); });
  const loud = ms => p.evaluate(async ms => { const d = new Float32Array(TAP.fftSize), t0 = performance.now(); let k = 0; while (performance.now() - t0 < ms) { TAP.getFloatTimeDomainData(d); for (const v of d) k = Math.max(k, Math.abs(v)); await new Promise(r => setTimeout(r, 15)); } return k; }, ms);
  await until(p, () => LF.music.bus, 6000); await tap(); await sleep(4200);
  const full = await loud(400);
  check('the music is playing (measured)', full > 0.002, full.toFixed(4));
  await p.evaluate(() => { window.BUS = LF.music.bus; LFUI.H.play('fight'); });   // (and a sound effect over it)
  await active(false); await sleep(230);
  const q = await loud(400), q1 = await p.evaluate(() => ({ hidden: document.hidden, ac: LF.ac.state, same: LF.music.bus === window.BUS }));
  check('starting to leave, the game still on the screen: all silent within a quarter of a second', q === 0 && !q1.hidden, JSON.stringify({ peak: q, ...q1 }));
  await active(true); await sleep(400);
  const r = await loud(400), r1 = await p.evaluate(() => ({ same: LF.music.bus === window.BUS, g: LF.master.gain.value }));
  check('not left after all (Control Center, a payment sheet): the same music is back', r > 0.002 && r1.same && Math.abs(r1.g - 0.5) < 1e-3, JSON.stringify({ peak: r, ...r1 }));

  await p.evaluate(() => { window.OLDAC = LF.ac; });
  await active(false); await sleep(400); await hidden(true);
  const off = await until(p, () => LF.ac.state === 'suspended', 1000);
  check('left: the sound is turned off altogether', off, await p.evaluate(() => LF.ac.state));
  await p.evaluate(() => { LFUI.H.unlock(); }); await sleep(200);
  check('…and nothing turns it on again while the app is away', await p.evaluate(() => LF.ac.state === 'suspended'));
  await hidden(false); await active(true);
  const bk = await until(p, () => LF.ac.state === 'running' && LF.music.bus && LF.music.bus !== window.BUS, 3000); await sleep(1500);
  const b = await loud(400), b1 = await p.evaluate(() => ({ same: LF.ac === window.OLDAC, g: LF.master.gain.value }));
  check('back: the sound is on again, at its own level, and the music fades in', bk && b > 0.002 && b1.same && Math.abs(b1.g - 0.5) < 1e-3, JSON.stringify({ peak: b, ...b1 }));

  await hidden(true);              // (a browser: no word of it before the page is hidden)
  const off2 = await until(p, () => LF.ac.state === 'suspended', 1000), g2 = await p.evaluate(() => LF.master.gain.value);
  check('a browser, hidden without warning: faded out first, then off', off2 && g2 < 1e-3, JSON.stringify({ off2, g2 }));
  await hidden(false); await until(p, () => LF.ac.state === 'running' && LF.music.bus, 3000);
  await hidden(true); await sleep(40); await hidden(false); await sleep(700);
  const z = await p.evaluate(() => ({ ac: LF.ac.state, g: LF.master.gain.value, on: !!LF.music.bus }));
  check('gone and back in a blink: the sound stays on', z.ac === 'running' && Math.abs(z.g - 0.5) < 1e-3 && z.on, JSON.stringify(z));
  await active(false); await sleep(200); await tapHome(p); await sleep(500);
  check('a tap always brings it back, should the app never say so', await p.evaluate(() => Math.abs(LF.master.gain.value - 0.5) < 1e-3));

  // in a match: its music, and its effects
  await p.evaluate(() => showScr('sandbox')); await until(p, () => LF.aux.bus, 8000); await sleep(4500);
  const a0 = await loud(400); await active(false); await sleep(230); const a1 = await loud(300); await hidden(true);
  const a2 = await until(p, () => LF.ac.state === 'suspended', 1000);
  check('in the arena too: silent as you start to leave, then off', a0 > 0.001 && a1 === 0 && a2, JSON.stringify({ playing: a0, leaving: a1, off: a2 }));
  await hidden(false); await active(true);
  check('…and its music is back with you', await until(p, () => LF.ac.state === 'running' && LF.aux.bus, 4000) && await sleep(1500).then(() => loud(400)) > 0.0005);
  check('no page errors (leaving)', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
  await b5.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
