// Headless checks for the Sandbox's own music, the owner's "Lab Game Loop" (js/songs/lab-loop.js, SBMUS in index.html): it plays
// only in the Sandbox, quietly (under the menu music), fades in slowly as you come in and quickly out as you go to another tab, never
// at the same time as the menu music (one waits for the other to go quiet: a clean switch, no overlap), carries
// on where it left off when you come back, keeps playing through Clear, loops from bar 19 back into bar 3 on the beat, and isn't
// a record anyone owns. A fresh Sandbox (after another battle) starts it from the top. Off with the sound off.
// Chrome's headless shell, no windows; the audio clock runs for real.
// Usage: node tests/sandbox-music.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(o = {}) {
  const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([own, muted]) => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', sv: 2,
    ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own },
    pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, songs: [] } })), [ALL, !!o.muted]);
  await page.goto(URL_ + '?frame=0');
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 20000 });
  await sleep(300);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
const until = async (page, fn, ms = 10000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (err) { return false; } };
const A = E => E(() => { const a = LF.aux, ac = LF.ac; return { on: !!a.bus, id: a.id, sb: a.sb, gain: a.bus ? +a.bus.gain.value.toFixed(3) : null, srcs: a.srcs.length,
  pass: a.pass && { at: +a.pass.at.toFixed(3), off: +a.pass.off.toFixed(3) }, next: a.next && { at: +a.next.at.toFixed(3), off: +a.next.off.toFixed(3) },
  t: ac ? +ac.currentTime.toFixed(3) : 0, menu: !!LF.music.bus, scr: LF.scr, pos: +LF.sbmus.pos.toFixed(2) }; });

// ---- 1. into the Sandbox: its own music, slowly in, quiet; away and back; Clear; a fresh Sandbox from the top ----
{
  const { context, page, E, errors } = await open();
  await page.touchscreen.tap(60, 300);                     // a tap lets the page make sound (the menu music starts)
  await until(page, () => LF.music.bus, 8000);
  const cfg = await E(() => ({ songs: LF_CONFIG.songs.map(s => s.id), mine: LFProgress.songs(), sb: { id: LF.sbmus.id, vol: LF.sbmus.vol, fadeIn: LF.sbmus.fadeIn, fadeOut: LF.sbmus.fadeOut }, menuVol: LF.music.vol, auxVol: LF.aux.vol }));
  check('the loop is not a record anyone owns', !cfg.songs.includes('lab-loop') && !cfg.mine.includes('lab-loop'), cfg);
  check('it plays quieter than the menu music and the match music', cfg.sb.vol < cfg.menuVol && cfg.sb.vol < cfg.auxVol, cfg);
  check('it fades in slowly (4 s) and out quickly (half a second)', cfg.sb.fadeIn >= 3 && cfg.sb.fadeOut <= 0.6, cfg.sb);

  await sleep(1500);                                       // (the menu music well under way)
  const sw = await E(() => { window.__mBus = LF.music.bus; const t = LF.ac.currentTime; showScr('sandbox'); return { t, swap: LF.music.swap }; });
  const on = await until(page, () => LF.aux.bus && LF.aux.id === 'lab-loop', 8000);
  // how loud it is at 1, 2 and 4.5 s into the loop, by the audio clock from the loop's own start (it starts up to half a second after its bus turns up)
  const fadeIn = E(ss => { const { bus, pass: { at } } = LF.aux; return Promise.all(ss.map(s => new Promise(done => { const look = () => { const t = LF.ac.currentTime - at; t >= s ? done({ t: +t.toFixed(2), g: +bus.gain.value.toFixed(3) }) : setTimeout(look, 10); }; look(); }))); }, [1, 2, 4.5]);
  const a0 = await A(E);
  check('into the Sandbox the menu music fades out quickly first', sw.swap <= 0.6 && await E(() => window.__mBus.gain.value) < 0.2, sw);
  check('…and the loop starts only once it has gone quiet (no overlap)', a0.pass && a0.pass.at >= sw.t + sw.swap, { t: sw.t, at: a0.pass && a0.pass.at });
  await sleep(700);
  check('…by then the menu music is silent', await E(() => window.__mBus.gain.value) < 0.001);
  check('in the Sandbox the Lab Game Loop plays (no banner), the menu music fades out', on && a0.sb && !a0.menu && a0.scr === 'arena', a0);
  const S = await E(() => { const s = LF_SONGS['lab-loop']; return { bpm: s.bpm, t0: s.t0, drop: s.drop, loop: s.loop, dur: s.dur, buf: +LF.aux.bufs['lab-loop'].duration.toFixed(2) }; });
  check('its file: 102.52 bpm, the beat in at bar 3, looping bar 19 back into bar 3, 44 s, decoded', S.bpm === 102.52 && S.drop === 3 && S.loop[0] === 3 && S.loop[1] === 19 && S.buf > 43.9 && S.buf < 44.2, S);
  check('it starts from the top, its own soft opening', a0.pass && a0.pass.off === 0, a0.pass);
  const ban = await E(() => !document.getElementById('auxB').hidden);
  check('no "on Aux" banner in the Sandbox', !ban);
  const [g1, g2, g3] = await fadeIn, vol = cfg.sb.vol;
  check('the fade-in starts slow (under a third of its level ~1 s in)', g1.g > 0 && g1.g < vol * 0.3, { g1, vol });
  check('…is about half-way at ~2 s', g2.g > vol * 0.3 && g2.g < vol * 0.8, { g2, vol });
  check('…and settles at its quiet level by ~4.5 s', Math.abs(g3.g - vol) < 0.005, { g3, vol });

  // away to another tab: a gentle fade out, the menu music back; the place kept
  const left = await E(() => { window.__sbBus = LF.aux.bus; const t = LF.ac.currentTime; showScr('home'); return { gone: LF.aux.bus === null, t }; });
  await sleep(250);
  const fo1 = await E(() => window.__sbBus.gain.value);
  await sleep(500);
  const fo2 = await E(() => window.__sbBus.gain.value);
  const h = await A(E);
  check('on another tab it fades out quickly (gone in half a second)', left.gone && fo1 > 0.01 && fo1 < vol && fo2 < 0.001, { fo1: +fo1.toFixed(3), fo2: +fo2.toFixed(4) });
  const mb = await until(page, () => LF.music.bus, 3000), mAt = await E(() => LF.music.at);
  check('…and the menu music comes back only after it (no overlap)', mb && !h.on && mAt >= left.t + cfg.sb.fadeOut, { t: left.t, menuAt: mAt });
  check('…its place is kept (where it went quiet)', h.pos > 4 && h.pos < 9, h);

  // back: it carries on from there, fading in again
  await E(() => showScr('sandbox'));
  await until(page, () => LF.aux.bus && LF.aux.id === 'lab-loop', 8000);
  const b = await A(E);
  check('back in the Sandbox it carries on where it left off', b.pass && Math.abs(b.pass.off - h.pos) < 0.05, { pos: h.pos, pass: b.pass });
  check('…fading in again from silence', b.gain < 0.05, b);

  // Clear: a clean board, the same music on
  const bus0 = await E(() => { window.__b0 = LF.aux.bus; document.getElementById('sbClear').click(); return true; });
  await sleep(500);
  check('Clear keeps the music playing (no restart)', bus0 && await E(() => LF.aux.bus === window.__b0 && LF.aux.id === 'lab-loop'));

  // the loop: near the end it lines the next pass up across bar 19, into bar 3
  await E(() => { showScr('home'); }); await sleep(300);
  await E(() => { LF.sbmus.pos = 40; showScr('sandbox'); });
  await until(page, () => LF.aux.bus && LF.aux.next, 8000);
  const L = await A(E), bar = 240 / S.bpm, B = S.t0 + 18 * bar, Ab = S.t0 + 2 * bar;
  check('from bar 19 it crossfades back into bar 3, on the beat', L.next && Math.abs(L.next.off - Ab) < 0.01 && Math.abs((L.next.at - L.pass.at) - (B - L.pass.off)) < 0.01, { L, A: +Ab.toFixed(3), B: +B.toFixed(3) });

  // another battle: the Sandbox's board goes, so the next one starts the music from the top
  await E(() => LF.prog.practice()); await sleep(600);
  const m = await A(E);
  check('a practice match plays a record, not the loop', m.id !== 'lab-loop' && !m.sb && m.pos === 0, m);
  await E(() => LFUI.H.goHome()); await sleep(400);
  await E(() => showScr('sandbox'));
  await until(page, () => LF.aux.bus && LF.aux.id === 'lab-loop', 8000);
  const f = await A(E);
  check('a fresh Sandbox starts the loop from the top', f.pass && f.pass.off === 0, f);
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 2. the sound off: no music in the Sandbox ----
{
  const { context, page, E, errors } = await open({ muted: true });
  await page.touchscreen.tap(60, 300);
  await E(() => showScr('sandbox')); await sleep(1500);
  const a = await A(E);
  check('with the sound off: no Sandbox music', !a.on && a.scr === 'arena', a);
  check('no errors (muted)', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- the page standing still past the moment the loop comes round (a long freeze): the music carries on, with no error ----
{
  const { context, page, E, errors } = await open();
  await page.touchscreen.tap(60, 300); await until(page, () => LF.music.bus, 8000);
  await E(() => showScr('sandbox')); await until(page, () => window.LF_SONGS && LF_SONGS['lab-loop'], 8000);
  await E(() => { LF_SONGS['lab-loop'].loop = [3, 5]; });   // (a loop of 4.7 s, not 37: a short freeze is enough)
  await until(page, () => LF.aux.bus && LF.aux.pass, 8000);
  const fr = await E(() => { const ac = LF.ac, t0 = ac.currentTime, e = performance.now() + 16000; while (performance.now() < e); return { t0, t: ac.currentTime }; });
  await sleep(1500); const a = await A(E), late = await E(() => { const { pass } = LF.aux, S = LF_SONGS['lab-loop'], b = LF.barT('lab-loop', 5); return pass.off + LF.ac.currentTime - pass.at < b + 0.6; });
  check('after a freeze longer than the loop it is still playing, at a place inside it', a.on && a.srcs >= 1 && late, { fr, a });
  await sleep(6000); const b = await A(E);
  check('…and it goes on coming round', b.on && b.srcs >= 1 && b.next && b.next.at > b.t - 1 && b.next.at > a.t, { a, b });   // (the pass lined up last: no frames are drawn here to call it the present one)
  check('…with no errors', !errors.length, errors);
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
