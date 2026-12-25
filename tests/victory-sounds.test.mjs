// Headless checks for the sound of a win (the owner, 2026-12-21): the match's music fades away once somebody has won; each victory film
// (js/cine.js, js/cine-wins.js) has a short piece of music of its own, whose last hit lands with the photo, the loudest thing in it; what the
// robot does is heard; and the held pose at the end is silent but for the robot. All recordings (js/cine-sounds.js, tools/sfx/victory.mjs), nothing made in code.
// Chrome's headless shell, no windows; the audio clock runs for real.
// Usage: node tests/victory-sounds.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { M } from '../tools/sfx/victory.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = []; page.setDefaultTimeout(60000);
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
const E = (fn, arg) => page.evaluate(fn, arg), until = async (fn, ms = 20000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (err) { return false; } };
await page.goto(URL_ + '?av');
await page.waitForFunction(() => window.LF && LF.G && window.LFCine && window.LFProgress);
await E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFLooks.all(LFProgress.pro); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });

// ---- 1. what each film is made of ----
{
  const code = fs.readFileSync(path.join(ROOT, 'js/cine.js'), 'utf8');
  check('no sound of the films is made in code', !/createOscillator|createConstantSource/.test(code) && !/oscillator|createBuffer\(/i.test(code));
  check('the sounds aren\'t fetched with the page, only once a film is near', await E(() => !window.LFCineSounds && !document.querySelector('script[src*="cine-sounds"]')));
  const F = await E(async () => { const B = await LFCine.warm(), ac = new OfflineAudioContext(1, 100, 44100), len = {}, loud = {};
    for (const [n, d] of Object.entries(B)) { const b = atob(d.src.split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const q = await ac.decodeAudioData(u.buffer), x = q.getChannelData(0); len[n] = q.duration; let m = 0; for (let i = 0, s = 0; i < x.length; i++) { s += x[i] * x[i] - (i >= 2205 ? x[i - 2205] ** 2 : 0); m = Math.max(m, s); } loud[n] = Math.sqrt(m / 2205) * d.vol; }
    return { len, loud, at: Object.fromEntries(Object.entries(B).map(([n, d]) => [n, d.at])), own: Object.keys(LFCine.SOUNDS), films: LFCine.list().map(d => ({ id: d.id, len: d.len, wait: d.wait, sfx: LFCine.build(d).T.sfx, time: LFCine.build(d).T.time })) }; });
  const bad = F.films.flatMap(f => f.sfx.filter(s => !(s[1] in F.len) && !F.own.includes(s[1])).map(s => f.id + ': ' + s[1]));
  check('every sound a film asks for is there', bad.length === 0, bad);
  const used = new Set(['card', ...F.films.flatMap(f => f.sfx.map(s => s[1]))]), spare = Object.keys(F.len).filter(n => !used.has(n));
  check('and none is carried that no film plays', spare.length === 0, spare);
  const rows = F.films.map(f => { const m = f.sfx.filter(s => s[1].startsWith('st-')), p = f.sfx.filter(s => s[1] === 'photo'), fr = f.time.find(k => k[1] === 0), k = m[0] && M[m[0][1]];
    return { id: f.id, music: m.length, own: m[0] && m[0][1] === 'st-' + f.id, photo: p.length, onFreeze: p[0] && Math.abs(p[0][0] - fr[0]) < 0.001, lined: !!k && Math.abs(k.in - m[0][0]) < 0.02 && Math.abs(k.photo - fr[0]) < 0.011 && k.at <= fr[0] + 0.001 && k.hold <= f.len + 0.03,
      over: m[0] ? +(m[0][0] + F.len[m[0][1]] - f.len).toFixed(2) : null, moves: f.sfx.filter(s => !s[1].startsWith('st-') && !['photo', 'card-off'].includes(s[1])).length, late: f.sfx.filter(s => s[0] >= f.len - 0.12).map(s => s[1]) }; });
  check('each film has one piece of music, its own, and one photo, on the freeze', rows.every(r => r.music === 1 && r.own && r.photo === 1 && r.onFreeze), rows.map(r => [r.id, r.music, r.photo, r.onFreeze]));
  check('the music was cut for where the film\'s freeze and hold are now (tools/sfx/victory.mjs, M)', rows.every(r => r.lined), rows.filter(r => !r.lined));
  check('the music is over as the pose is held (within 0.15 s)', rows.every(r => r.over <= 0.15), rows.map(r => [r.id, r.over]));
  check('in the held pose there is only the robot: no music, no second picture, nothing blowing up', rows.every(r => r.late.every(n => !/^st-|photo|blast|boom|erupt/.test(n))), rows.map(r => [r.id, r.late.join(' ')]));
  check('every film has sounds for what the robot does', rows.every(r => r.moves >= 3), rows.map(r => [r.id, r.moves]));
  const top = Object.entries(F.loud).sort((a, b) => b[1] - a[1]).slice(0, 4);
  check('the photo is the loudest thing in them all', top[0][0] === 'photo' && top[0][1] > top[1][1] * 1.05, top.map(([n, v]) => [n, +v.toFixed(3)]));
}

// ---- 2. a match: its music plays, and fades away once somebody has won ----
{
  await page.mouse.click(5, 5);
  await E(() => { LFCine.wear(['superhero']); LFCine.roll(); LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); });
  await page.waitForFunction(() => LF.scr === 'arena');
  const on = await until(() => LF.aux.bus && LF.aux.pass && LF.G.phase === 'play' && LF.aux.bus.gain.value > LF.aux.vol * 0.98, 40000);
  check('a ranked match has its music', on);
  await E(() => { LF.bot(false); window.__vol = []; window.__t0 = 0; const bus = LF.aux.bus; window.__cues = []; LFCine.on((n, o) => __cues.push([n, o.t == null ? null : +o.t.toFixed(3), LF.ac.currentTime]));
    window.__iv = setInterval(() => __vol.push([+(LF.ac.currentTime - __t0).toFixed(2), +bus.gain.value.toFixed(4), LF.G.phase, !!document.getElementById('cine')]), 60); });
  const v0 = await E(() => LF.aux.bus.gain.value);
  await E(() => { LF.G.gate = 0; __t0 = LF.ac.currentTime; LF.prog.hurt('b', 9999); });
  await until(() => !LF.aux.bus, 6000); await sleep(200);
  check('the winning hit: the song lets go', await E(() => !LF.aux.bus && LF.G.phase === 'ko'), await E(() => LF.G.phase));
  await page.waitForSelector('#cine');
  const vol = await E(() => { clearInterval(__iv); return __vol; }), at = t => (vol.find(v => v[0] >= t) || vol[vol.length - 1])[1];
  check('it fades (not cut), and is gone before the winner\'s film', at(0.15) > v0 * 0.7 && at(1) < v0 * 0.75 && at(1) > v0 * 0.2 && at(2.15) < v0 * 0.03 && vol.filter(v => v[3]).every(v => v[1] < v0 * 0.03), { v0, half: at(1), end: at(2.15) });
  // ---- 3. the film, heard for real ----
  await page.waitForFunction(() => LFUI.results.film && LFUI.results.film.ready);
  await page.waitForFunction(() => LFCine.audio && LFCine.audio.song && LFUI.results.film.t > 1);
  const f = await E(() => { const a = LFCine.audio, p = LFUI.results.film; return { id: p.def.id, have: a.have, playing: a.playing, lag: +(LF.ac.currentTime - a.song.at + a.song.t - p.t).toFixed(3), aux: !!LF.aux.bus, menu: !!LF.music.bus }; });
  check('the film has its own sounds ready, its music playing, and no other music under it', f.id === 'superhero' && f.have.includes('st-superhero') && f.have.includes('photo') && f.playing >= 1 && !f.aux && !f.menu, f);
  check('...and only its own few (the other films\' stay packed)', f.have.filter(n => n.startsWith('st-')).length === 1 && f.have.length < 16, f.have.length);
  check('the picture keeps up with its music', Math.abs(f.lag) < 0.15, f.lag);
  await page.waitForFunction(() => __cues.some(c => c[0] === 'photo'));
  const s = await E(() => { const song = __cues.find(c => c[0].startsWith('st-')), ph = __cues.find(c => c[0] === 'photo'); return { hit: +(ph[2] - song[2]).toFixed(3), order: __cues.map(c => c[0]) }; });
  check('the photo comes on the music\'s last hit', Math.abs(s.hit - (M['st-superhero'].photo - M['st-superhero'].in)) < 0.12, { heard: s.hit, meant: +(M['st-superhero'].photo - M['st-superhero'].in).toFixed(3) });
  await page.waitForSelector('#res');
  await page.waitForFunction(() => !document.getElementById('cine'));
  check('the results: the film\'s sound is let go, and the match\'s music stays away', await E(() => !LFCine.audio && !LF.aux.bus));
  check('its songs, tens of megabytes, are let go too', await until(() => !LF.aux.have, 6000));
}

// ---- 4. a preview from the menus: the menu's music makes way, and comes back ----
{
  await E(() => { document.querySelectorAll('.ov,.sh').forEach(e => e.remove()); LF.goHome(); });
  check('home: the menu\'s music', await until(() => LF.scr === 'home' && !!LF.music.bus, 40000));
  await E(() => { window.__p = LFCine.play({ id: 'chill', preview: true, over: true, who: { name: 'Josh' } }); });
  check('a preview plays: it stops', await until(() => !LF.music.bus, 3000));
  await page.waitForFunction(() => __p.ready && __p.t > 0.6);
  await E(() => { __cues.length = 0; __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
  await sleep(150);
  const h = await E(() => ({ phase: __p.phase, playing: LFCine.audio && LFCine.audio.playing, cues: __cues.map(c => c[0]) }));
  check('tapped on to the pose: silence', h.phase === 'hold' && !h.playing, h);
  await E(() => __p.stop());
  check('and with the film gone the menu\'s music is back', await until(() => !!LF.music.bus && !LFCine.busy, 10000));
}
check('no page errors', errors.length === 0, errors.slice(0, 5));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
