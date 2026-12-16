// Headless checks for the tap sounds (TAPSND, FIGHTSND, LABSND, SHOPSND, SANDSND and GOSND, made by tools/sound_embed.py): a tap on the menus plays the tap
// sound as the finger lifts, at a different pitch each time, and so does a swipe; the Fight, Laboratory, Shop and Sandbox tabs play their own sounds instead (a locked Shop or Sandbox only its refusal), the
// FIGHT button on Home its own too (with a short buzz, and the scanner's first beep waiting a beat), and a
// button with a sound of its own plays only that. A slow drag, a long press, the battle's drawing area and sound turned off
// stay silent. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 4, Cl: 4, Si: 2, O: 4, H: 4, F: 2, C: 4, Ag: 2, Li: 1 }, lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(ob => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })); } }, DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 15000 });
await sleep(300);
const taps = () => page.evaluate(() => LF.taps);
const box = async sel => { const b = await page.locator(sel).first().boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
const touch = async (pts, holdMs = 0) => {   // a real finger: down at the first point, through the rest, up at the last
  const cdp = await context.newCDPSession(page), at = p => ({ touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', ...at(pts[0]) });
  for (const p of pts.slice(1)) { await sleep(16); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', ...at(p) }); }
  if (holdMs) await sleep(holdMs);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach(); await sleep(120);
};
// A quick flick: every point sent at once. touch() waits for the page to take each point before sending the next, so on a busy
// computer its five-point swipe reached the page over a second and a half, and the game rightly heard a slow drag (silent).
const flick = async pts => {
  const cdp = await context.newCDPSession(page), at = p => ({ touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
  await Promise.all([{ type: 'touchStart', ...at(pts[0]) }, ...pts.slice(1).map(p => ({ type: 'touchMove', ...at(p) })), { type: 'touchEnd', touchPoints: [] }]
    .map(e => cdp.send('Input.dispatchTouchEvent', e)));
  await cdp.detach(); await sleep(120);
};
// The tap count once it reaches n: the sound starts on a 40 ms timer, which a busy computer can hold up past a fixed wait.
// Read a moment later, so a second (wrong) one shows too.
const tapsBy = async n => { await page.waitForFunction(n => LF.taps >= n, n, { timeout: 2000 }).catch(() => {}); await sleep(150); return taps(); };

// ---------- 1. the sounds themselves ----------
// The page decodes them at the rate the computer's speakers run at, and that changes: a Bluetooth headset in a call runs at
// 16 kHz, which drops the Fight sound's highs and with them its peak (0.80 instead of 0.9). So the page's own buffers are
// checked for decoding at all, and the sounds as made (start, level, fade) are checked in the same MP3s decoded at 48 kHz.
const MP3 = Object.fromEntries([['tap', 'TAPSND'], ['fight', 'FIGHTSND'], ['lab', 'LABSND'], ['shop', 'SHOPSND'], ['sand', 'SANDSND'], ['go', 'GOSND']].map(([k, v]) => [k, fs.readFileSync(fileURLToPath(URL_), 'utf8').match(new RegExp(`const ${v} = \\{vol: [\\d.]+, src: '(data:audio/mpeg;base64,[^']+)'`))[1]]));
const snd = await page.evaluate(async mp3 => {
  for (let i = 0; i < 200; i++) { const s = LF.sounds(); if (s.tap && s.fight && s.lab && s.shop && s.sand && s.go) break; await new Promise(r => setTimeout(r, 50)); }
  const one = b => {
    if (!b) return null;
    const d = [0, 1].map(c => b.getChannelData(c)), peak = Math.max(...d.map(x => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
    const first = d[0].findIndex(v => Math.abs(v) > peak * 0.05), tail = Math.max(...d.map(x => x.slice(-Math.round(b.sampleRate * 0.005)).reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
    return { ch: b.numberOfChannels, dur: +b.duration.toFixed(3), peak: +peak.toFixed(3), startMs: +(first / b.sampleRate * 1000).toFixed(1), tail: +tail.toFixed(4) };
  };
  const at48 = async src => { const b = atob(src.slice(src.indexOf(',') + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return one(await new OfflineAudioContext(2, 1, 48000).decodeAudioData(u.buffer)); };
  const s = LF.sounds(); return { live: { tap: one(s.tap), fight: one(s.fight), lab: one(s.lab), shop: one(s.shop), sand: one(s.sand), go: one(s.go) }, tap: await at48(mp3.tap), fight: await at48(mp3.fight), lab: await at48(mp3.lab), shop: await at48(mp3.shop), sand: await at48(mp3.sand), go: await at48(mp3.go) };
}, MP3);
check('the tap sound decodes from the page: stereo, about a second', snd.live.tap && snd.live.tap.ch === 2 && snd.live.tap.dur > 0.95 && snd.live.tap.dur < 1.1, snd.live.tap);
check('the Fight tab\'s sound decodes too: stereo, about 1.25 s', snd.live.fight && snd.live.fight.ch === 2 && snd.live.fight.dur > 1.2 && snd.live.fight.dur < 1.35, snd.live.fight);
check('the Laboratory tab\'s sound decodes too: stereo, about 1.7 s', snd.live.lab && snd.live.lab.ch === 2 && snd.live.lab.dur > 1.6 && snd.live.lab.dur < 1.8, snd.live.lab);
check('the Shop tab\'s sound decodes too: stereo, about 1.5 s', snd.live.shop && snd.live.shop.ch === 2 && snd.live.shop.dur > 1.4 && snd.live.shop.dur < 1.6, snd.live.shop);
check('the Sandbox tab\'s sound decodes too: stereo, about 1.45 s', snd.live.sand && snd.live.sand.ch === 2 && snd.live.sand.dur > 1.35 && snd.live.sand.dur < 1.55, snd.live.sand);
check('the FIGHT button\'s sound decodes too (its punch with the announcer\'s "Fight!" over it): stereo, about 2.4 s', snd.live.go && snd.live.go.ch === 2 && snd.live.go.dur > 2.35 && snd.live.go.dur < 2.5, snd.live.go);
const PEAK = { tap: 0.85, fight: 0.85, lab: 0.8, shop: 0.8, sand: 0.8, go: 0.85 };   // the Laboratory tab's click peaks in its highs, which the MP3 trims: 0.84 of full scale as made
for (const k of ['tap', 'fight', 'lab', 'shop', 'sand', 'go']) check(`${k}: starts at once, raised to full level, fades to nothing (no click when it stops)`, snd[k] && snd[k].startMs < 30 && snd[k].peak > PEAK[k] && snd[k].tail < 0.01, snd[k]);

// the synthesized sounds (sfx): one branch per name, so none hides behind an earlier one of the same name and never plays
{
  const src = fs.readFileSync(fileURLToPath(URL_), 'utf8'), body = src.slice(src.indexOf('function sfx(n, v = 0) {'), src.indexOf('function buzz(ms)'));
  const names = [...body.matchAll(/n === '(\w+)'/g)].map(m => m[1]), dup = names.filter((n, i) => names.indexOf(n) !== i);
  check('every synthesized sound has a name of its own', names.length > 40 && !dup.length, { n: names.length, dup });
  const fn = f => (src.match(new RegExp(`function ${f}\\([\\s\\S]*?\\n}`)) || [''])[0];
  check("a battery's Discharge and a charged crawler's short circuit crack like lightning ('shock'), not like the laser ('zap')", names.includes('shock') && /sfx\('shock'\)/.test(fn('fxDischarge')) && /sfx\('shock'\)/.test(fn('fxShort')), { discharge: /sfx\('(\w+)'\)/.exec(fn('fxDischarge'))?.[1], short: /sfx\('(\w+)'\)/.exec(fn('fxShort'))?.[1] });
}

// ---------- 2. taps that play it ----------
const fights = () => page.evaluate(() => LF.fights);
let n0 = await taps();
await touch([await box('#nav [data-go="social"]')]);   // Social
let n1 = await tapsBy(n0 + 1);
check('a finger tapping a menu tab plays it once', n1 === n0 + 1, { before: n0, after: n1, scr: await page.evaluate(() => LF.scr) });
n0 = await taps(); let f0 = await fights();
await touch([await box('#nav [data-go="home"]')]);
check('the Fight tab plays its own sound instead', await fights() === f0 + 1 && await taps() === n0 && await page.evaluate(() => LF.scr) === 'home', { taps: [n0, await taps()], fights: [f0, await fights()] });
f0 = await fights();
await touch([await box('#nav [data-go="home"]')]); await touch([await box('#nav [data-go="home"]')]);
check('every tap on it plays it (a quick second tap fades the first out)', await fights() === f0 + 2, { before: f0, after: await fights() });
const labs = () => page.evaluate(() => LF.labs);
n0 = await taps(); let l0 = await labs();
await touch([await box('#nav [data-go="build"]')]);
await sleep(150);
check('the Laboratory tab plays its own sound instead, and opens the Lab', await labs() === l0 + 1 && await taps() === n0 && await fights() === f0 + 2 && await page.evaluate(() => LF.scr) === 'build', { taps: [n0, await taps()], labs: [l0, await labs()], scr: await page.evaluate(() => LF.scr) });
l0 = await labs();
await touch([await box('#nav [data-go="build"]')]);
check('...every time, already in the Lab too', await labs() === l0 + 1 && await taps() === n0, { labs: [l0, await labs()], taps: [n0, await taps()] });
const shops = () => page.evaluate(() => LF.shops);
n0 = await taps(); let s0 = await shops();
await touch([await box('#nav [data-go="shop"]')]);
await sleep(150);
check('the Shop tab plays its own sound instead, and opens the Shop', await shops() === s0 + 1 && await taps() === n0 && await labs() === l0 + 1 && await page.evaluate(() => LF.scr) === 'shop', { taps: [n0, await taps()], shops: [s0, await shops()], scr: await page.evaluate(() => LF.scr) });
s0 = await shops();
await touch([await box('#nav [data-go="shop"]')]);
check('...every time, already in the Shop too', await shops() === s0 + 1 && await taps() === n0, { shops: [s0, await shops()], taps: [n0, await taps()] });
await touch([await box('#nav [data-go="build"]')]);
await page.evaluate(() => { LFProgress.pro.tutorial = false; });   // still in training: the Shop is locked
n0 = await taps(); s0 = await shops();
await touch([await box('#nav [data-go="shop"]')]);
await sleep(700);
const lockT = await page.evaluate(() => document.getElementById('toast').textContent);
check('locked, the Shop tab plays only its refusal (as before), not its sound, and stays shut', await shops() === s0 && await taps() === n0 && await page.evaluate(() => LF.scr) === 'build' && /Finish training/.test(lockT), { shops: [s0, await shops()], taps: [n0, await taps()], scr: await page.evaluate(() => LF.scr), toast: lockT });
const sands = () => page.evaluate(() => LF.sands);
let d0 = await sands();
await touch([await box('#nav [data-go="sandbox"]')]); await sleep(300);
check('...and so does the Sandbox tab', await sands() === d0 && await taps() === n0 && await page.evaluate(() => LF.scr) === 'build', { sands: [d0, await sands()], taps: [n0, await taps()], scr: await page.evaluate(() => LF.scr) });
await page.evaluate(() => { LFProgress.pro.tutorial = true; });
n0 = await taps(); d0 = await sands();
await touch([await box('#nav [data-go="sandbox"]')]);
await sleep(150);
check('the Sandbox tab plays its own sound instead, and goes into its arena', await sands() === d0 + 1 && await taps() === n0 && await page.evaluate(() => LF.scr) === 'arena', { taps: [n0, await taps()], sands: [d0, await sands()], scr: await page.evaluate(() => LF.scr) });
await sleep(850);
check('...and the arena starting doesn\'t cut it short: still playing a second in', await page.evaluate(() => LF.sandOn), { playing: await page.evaluate(() => LF.sandOn) });
await touch([await box('#nav [data-go="build"]')]); await sleep(400);   // the bottom bar stays over the Sandbox: its Lab tab goes back
check('...and the Lab tab on the bottom bar, still there, goes back to the Lab', await page.evaluate(() => LF.scr) === 'build', { scr: await page.evaluate(() => LF.scr) });
await touch([await box('#nav [data-go="home"]')]); await sleep(400); f0 = await fights();   // let Home settle before pressing FIGHT
await page.evaluate(() => { window.RUMBLES = []; window.LF_RUMBLE = ms => RUMBLES.push(ms); window.SFXS = []; const H = LF.H, s0 = H.sfx; H.sfx = (n, v) => { SFXS.push(n); return s0(n, v); }; });
n0 = await taps(); let g0 = await page.evaluate(() => LF.gos);
await touch([await box('#hub .hbattle')]);
const press = await page.evaluate(() => ({ gos: LF.gos, rumbles: RUMBLES, sfx: SFXS.slice(), search: !!document.querySelector('#mm') }));
check('the FIGHT button on Home plays its own sound instead, and starts the search', press.gos === g0 + 1 && await taps() === n0 && press.search, { ...press, before: g0, taps: [n0, await taps()] });
check('...with a little buzz (a 120 ms hum of the Taptic Engine in the app)', press.rumbles[0] === 120 && press.rumbles.filter(ms => ms === 120).length === 1, press.rumbles);   // (the doors' 380 ms rumble may follow if the read comes late)
check('...and the search makes no sounds of its own (no scanner beeps)', !press.sfx.some(n => /scan|found/.test(n)), press.sfx);
await sleep(450); await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click());   // (it sits out the first 0.4 s: a double tap on FIGHT is not a Cancel)
await page.waitForFunction(() => !document.querySelector('#mm'), null, { timeout: 3000 }); await sleep(200);
n0 = await taps(); s0 = await shops();
const social = await box('#nav [data-go="social"]');
await page.mouse.click(social.x, social.y);
n1 = await tapsBy(n0 + 1);
check('a mouse click on a button plays it once', n1 === n0 + 1, { before: n0, after: n1 });
const shop = await box('#nav [data-go="shop"]');
await page.mouse.click(shop.x, shop.y); await sleep(150);
check('...and on the Shop tab, its own sound once', await shops() === s0 + 1 && await taps() === n1 && await page.evaluate(() => LF.scr) === 'shop', { shops: [s0, await shops()], taps: [n1, await taps()] });
n0 = await taps();
await touch([{ x: 60, y: 78 }]);   // the Shop's subtitle
n1 = await tapsBy(n0 + 1);
check('a tap on the screen away from any button plays it too', n1 === n0 + 1, { before: n0, after: n1 });
await page.evaluate(() => LF.showScr('shop')); await sleep(400);
const notes = []; n0 = await taps();
for (let i = 0; i < 8; i++) { await touch([{ x: 60 + i * 8, y: 45 }]); await tapsBy(n0 + i + 1); notes.push(await page.evaluate(() => LF.tapNote)); }   // the Shop's title: nothing to press
check('each tap is a different pitch from the one before', await taps() === n0 + 8 && notes.every((v, i) => i === 0 || v !== notes[i - 1]) && new Set(notes).size >= 3, { notes, taps: (await taps()) - n0 });
await page.evaluate(() => LF.showScr('home')); await sleep(400);
n0 = await taps();
await flick([{ x: 300, y: 420 }, { x: 270, y: 420 }, { x: 230, y: 420 }, { x: 180, y: 422 }, { x: 120, y: 424 }]);
n1 = await tapsBy(n0 + 1);
check('a swipe across the pages plays it once', n1 === n0 + 1, { before: n0, after: n1, scr: await page.evaluate(() => LF.scr) });
await page.evaluate(() => { LF.showScr('shop'); LFProgress.pro.coins = 0; LFUI.shop.render(); document.querySelector('#shopS [data-item="kit-salt"]').scrollIntoView({ block: 'center' }); });
await sleep(400);
n0 = await taps();
await touch([await box('#shopS [data-item="kit-salt"]')]);
check('a button with a sound of its own plays only that (a kit you can\'t afford: its "no")', await taps() === n0 && /more credits/.test(await page.evaluate(() => document.getElementById('toast').textContent)), { before: n0, after: await taps() });

// ---------- 3. touches that don't ----------
await page.evaluate(() => { if (LF.scr !== 'home') document.querySelector('#nav [data-go="home"]').click(); });
await sleep(400);
n0 = await taps();
await touch([{ x: 195, y: 420 }], 1000);
check('a long press (held a second) is silent', await taps() === n0, { before: n0, after: await taps() });
n0 = await taps();
await touch([{ x: 195, y: 420 }, { x: 195, y: 445 }, { x: 196, y: 470 }], 700);
check('a slow drag is silent', await taps() === n0, { before: n0, after: await taps() });

// ---------- 4. in a battle ----------
await page.evaluate(() => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
await page.evaluate(() => { if (LF.scr !== 'arena') LF.prog.practice(); });   // a practice battle (its button is on the Social tab)
await sleep(500);
const scr = await page.evaluate(() => LF.scr);
const cvb = await page.locator('#cv').boundingBox();
n0 = await taps();
await touch([{ x: cvb.x + cvb.width / 2, y: cvb.y + cvb.height * 0.75 }]);
await touch([{ x: cvb.x + 150, y: cvb.y + cvb.height * 0.8 }, { x: cvb.x + 180, y: cvb.y + cvb.height * 0.72 }, { x: cvb.x + 210, y: cvb.y + cvb.height * 0.8 }]);
await touch([{ x: cvb.x + 60, y: cvb.y + cvb.height * 0.5 }, { x: cvb.x + 140, y: cvb.y + cvb.height * 0.45 }, { x: cvb.x + 240, y: cvb.y + cvb.height * 0.5 }]);   // a quick flick
await sleep(120);
check('in a battle, taps, strokes and quick flicks on the drawing area are silent (its casts have their own sounds)', scr === 'arena' && await taps() === n0, { scr, before: n0, after: await taps() });
const gone = await page.evaluate(() => ['homeB', 'mute'].filter(id => { const b = document.getElementById(id); return b && b.offsetParent; }));
check('a battle has no Home or Sound button (the arena has the screen)', gone.length === 0, gone);

// ---------- 5. sound off: the switch on your profile ----------
await page.evaluate(() => { LFUI.H.goHome(); });
await sleep(500);
await page.evaluate(() => { LFUI.profile.open(); });
await sleep(600);
await page.evaluate(() => document.querySelector('.pf-snd').scrollIntoView({ block: 'center' }));
await sleep(300);
n0 = await taps();
await touch([await box('.pf-snd')]);
n1 = await tapsBy(n0 + 1);
const off = await page.evaluate(() => ({ saved: JSON.parse(localStorage.getItem('labfighters')).muted, pressed: document.querySelector('.pf-snd').getAttribute('aria-pressed') }));
check('the profile\'s Sound switch turns sound off (its own tap still heard)', n1 === n0 + 1 && off.saved === true && off.pressed === 'false', { before: n0, after: n1, off });
n0 = await taps();
await touch([{ x: 60, y: 300 }]);
await flick([{ x: 300, y: 420 }, { x: 240, y: 420 }, { x: 160, y: 422 }]);   // quick, so it's silent for being off, not for being slow
await sleep(300);
check('with sound turned off, taps and swipes are silent', await taps() === n0, { before: n0, after: await taps() });
await touch([await box('.pf-snd')]);
await sleep(100);
const on = await page.evaluate(() => ({ saved: JSON.parse(localStorage.getItem('labfighters')).muted, pressed: document.querySelector('.pf-snd').getAttribute('aria-pressed') }));
check('...and back on', on.saved === false && on.pressed === 'true', on);

check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
