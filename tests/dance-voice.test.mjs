// Headless checks of a dance with a voice: the YUH, which shouts "yuh!" on each knee (two recordings of the owner's: YUHSND1 and 2, from
// its clip's events, LFPresent.hear). Every sound the page really starts is caught at the audio engine, and where its loudest moment
// falls is held against where the dance is then: on the results screen, whoever won with it; picked in Customize and in the profile;
// and coming out of a case. Each shout comes once, the first time round; then it dances on without a word. Sound off, a tap that skips,
// leaving the screen, reduced motion, and every other dance: not a sound.
// Chrome's headless shell, no windows. Usage: node tests/dance-voice.test.mjs
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), r2 = v => v == null ? null : +v.toFixed(2);
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }), errors = [];
async function open(reducedMotion = 'no-preference') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.__snd = []; const st = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (when = 0, off = 0, ...a) { const c = this.context, now = performance.now(); if (c.state === 'running') __snd.push({ b: this.buffer, at: now + Math.max(0, when - c.currentTime) * 1000 - off * 1000 }); return st.call(this, when, off, ...a); };
  });
  await page.goto(URL_ + '?av');
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.station && window.LFPresent);
  await page.evaluate(() => {
    LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFLooks.all(LFProgress.pro); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.sounds();
    window.__cue = []; LFPresent.on((n, i) => __cue.push({ n, at: performance.now(), quiet: !!i.quiet }));
    window.heard = () => { const B = LF.sounds(); return __snd.map(s => ({ k: (Object.entries(B).find(([, v]) => v === s.b) || ['?'])[0], at: s.at })).filter(s => /^yuh/.test(s.k)); };
    window.hush = () => { __snd.length = 0; __cue.length = 0; };
    window.show = (result, mine, theirs) => { document.querySelectorAll('#res').forEach(e => e.remove()); hush(); LFProgress.setCele(mine);
      const q = LFProgress.pro, n = LFLabs.of(q.rp).n, opp = Object.assign(LFMatchmaking.makeOpponent(LFProgress.findRequest()), { cele: theirs }), d = result === 'win' ? 30 : -30;
      LFUI.results.show({ id: 'test' + Math.random(), t: Date.now(), result, abandoned: false, opp, rp: { before: q.rp, after: q.rp + d, delta: d }, coins: { earned: 30, promo: 0, after: q.coins + 30 }, promoted: [], reached: [], lab: { before: n, after: n } }); };
  });
  await page.waitForFunction(() => { const s = LF.sounds(); return s.yuh1 && s.yuh2; }, null, { timeout: 20000 });
  return page;
}
const page = await open(), E = (f, a) => page.evaluate(f, a), ks = l => l.map(s => s.k).join();

// the recordings
const F = await E(() => { const B = LF.sounds(); return ['yuh1', 'yuh2'].map(k => { const d = B[k].getChannelData(0), sr = B[k].sampleRate, w = Math.round(sr * 0.04); let best = 0, at = 0, first = -1;
  for (let i = 0; i + w < d.length; i += 64) { let e = 0; for (let j = i; j < i + w; j += 2) e += d[j] * d[j]; if (e > best) { best = e; at = (i + w / 2) / sr; } } for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > 0.05) { first = i / sr; break; }
  return { k, len: d.length / sr, loud: at, first }; }); });
const LOUD = Object.fromEntries(F.map(f => [f.k, f.loud]));
check('the two shouts: short, at once, loudest about a tenth of a second in', F.every(f => f.len > 0.4 && f.len < 0.75 && f.first < 0.06 && f.loud > 0.04 && f.loud < 0.2), F.map(f => [f.k, r2(f.len), r2(f.first), r2(f.loud)]));
// where in the dance the loudest moment of each falls (t0: when the dance began)
const onKnee = (l, t0, name) => { const at = l.map(s => (s.at - t0) / 1000 + LOUD[s.k]); check(name, ks(l) === 'yuh1,yuh2' && at[0] > 0.98 && at[0] < 1.17 && at[1] > 1.98 && at[1] < 2.18, at.map(r2)); };

// ---------- the results ----------
const FROM = 400;                       // the winner's move begins that long before the stages race in (js/present.js: from)
const begun = () => E(() => (__cue.find(c => c.n === 'entrance') || {}).at);
await E(() => show('win', 'yuh', 'wave')); await sleep(5200);
onKnee(await E(() => heard()), await begun() + FROM, 'won with the YUH: a shout on each knee, its fists just down; then no more as it dances on');
await E(() => show('loss', 'wave', 'yuh')); await sleep(3400);
onKnee(await E(() => heard()), await begun() + FROM, 'lost to one who has it: theirs shouts too');
await E(() => show('loss', 'yuh', 'flex')); await sleep(3200);
check('lost with it on: you slump, and nobody shouts', !(await E(() => heard())).length);
await E(() => show('win', 'gangnam', 'yuh')); await sleep(3200);
check('won with another dance: not a word', !(await E(() => heard())).length);
await E(() => show('win', 'yuh', 'wave')); await sleep(500); await page.touchscreen.tap(195, 120); await sleep(3000);
check('tapped on to the end before it: no shout out of place', !(await E(() => heard())).length, await E(() => __cue.filter(c => /yuh/.test(c.n)).map(c => c.quiet)));
await E(() => show('win', 'yuh', 'wave')); await page.waitForFunction(() => heard().length === 1, null, { timeout: 5000 }); await E(() => document.querySelector('#res [data-act="home"]').click()); await sleep(2200);
check('left between the two: the second never comes', ks(await E(() => heard())) === 'yuh1');
await page.context().close();

// ---------- Customize ----------
{
  const p = await open(), E = (f, a) => p.evaluate(f, a), until = (f, ms) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
  const tap = async sel => { const b = await E(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'nearest', inline: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel); await p.touchscreen.tap(...b); };
  await until(() => HOMEBOT.state().shown, 8000); await E(() => { LFProgress.setCele('flex'); hush(); LFUI.station.ready(true); }); await until(() => LFUI.station.state().out > 0.97, 12000);
  await tap('#stArm'); const there = await until(() => { const s = LFUI.station.state(); return s.open && s.t > 2.6; }, 12000); await tap('[data-tab="dance"]'); await sleep(500);
  check('Customize opened: nothing said', there && !(await E(() => heard())).length);
  // (its clock: the dance's own, LFAnim.mover, which starts as it is picked)
  await E(() => hush()); const t0 = await E(() => { document.querySelector('.st-it[data-id="yuh"]').click(); return performance.now(); }); await sleep(5500);
  onKnee(await E(() => heard()), t0, 'picked in Customize: it shows you, shouts and all, once');
  await E(() => { hush(); document.querySelector('.st-it[data-id="flex"]').click(); }); await sleep(2600);
  check('another picked after it: not a word', !(await E(() => heard())).length && await E(() => LFProgress.pro.cele) === 'flex');
  await E(() => { hush(); document.querySelector('.st-it[data-id="yuh"]').click(); }); await sleep(300); await E(() => document.querySelector('.st-it[data-id="wave"]').click()); await sleep(2600);
  check('changed your mind before the first knee: not a word', !(await E(() => heard())).length);
  await p.context().close();
}

// ---------- the profile, and out of a case ----------
{
  const p = await open(), E = (f, a) => p.evaluate(f, a);
  await E(() => { LFProgress.setCele('yuh'); hush(); LFUI.profile.open(); }); await p.waitForSelector('.pf-cele'); await E(() => document.querySelector('.pf-cele').scrollIntoView({ block: 'center' })); await sleep(2600);
  check('your profile opened with it on: it only dances', !(await E(() => heard())).length);
  const t0 = await E(() => { hush(); document.querySelector('.pf-cele [data-cele="yuh"]').click(); return performance.now(); }); await sleep(4400);
  onKnee(await E(() => heard()), t0, 'picked in the profile: a shout on each knee, once');
  await E(() => { document.querySelectorAll('.ov').forEach(e => e.remove()); hush(); LFUI.H.reveal({ coins: 30, mats: { Na: 2 }, look: { kind: 'dance', id: 'yuh' } }, { title: 'x', tier: 'small' }, () => { window.DONE = 1; }); });
  let won = false; for (let i = 0; i < 80 && !won; i++) { await sleep(250); won = await E(() => heard().length > 0); const on = await E(() => !!document.querySelector('.kp-look')); if (!on && i % 3 === 2) await E(() => LF.kit.skip()); }
  await sleep(1600); const kit = await E(() => heard());
  check('won out of a case: it comes up shouting', won && kit[0].k === 'yuh1' && kit.length <= 2, kit.map(s => s.k));
  await p.context().close();
}

// ---------- sound off, reduced motion ----------
const still = await open(); await still.evaluate(() => { setMuted(true); show('win', 'yuh', 'wave'); }); await sleep(3000);
check('the sound off: it dances without a sound', await still.evaluate(() => !heard().length && __cue.some(c => c.n === 'yuh1')));
const calm = await open('reduce'); await calm.evaluate(() => show('win', 'yuh', 'wave')); await sleep(2600);
check('reduced motion, where it stands still: no shouting', !(await calm.evaluate(() => heard())).length);

check('no errors on the page', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
