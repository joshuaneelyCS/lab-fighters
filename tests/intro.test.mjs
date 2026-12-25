// Headless checks for the intro (index.html, #intro, LFIntro): the owner's ANYTH clip is the first thing on screen, on black
// to every edge, its last words in the middle, up until 4.5 s (the chime has died away, and a quiet moment); the loading
// screen comes up right after it and starts its title only then. It
// plays once each time the game is opened, not on a reload; leaving ends it; less motion, or a phone that won't play video
// by itself, gets its last picture instead; a clip that can't load never holds the game up; the game's Sound switch counts.
// In the app it waits for an update about to go in, and the game's own sound waits for it. Served over http (its sound is fetched).
// Chrome's headless shell, no windows. Usage: node tests/intro.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import http from 'http';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', mp4: 'video/mp4', mp3: 'audio/mpeg', webp: 'image/webp' };
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  const all = fs.readFileSync(f), m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), h = { 'Content-Type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  if (!m) { r.writeHead(200, { ...h, 'Content-Length': all.length }); return r.end(all); }
  const a = +m[1], b = m[2] ? +m[2] : all.length - 1;
  r.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${all.length}`, 'Content-Length': b - a + 1 }); r.end(all.subarray(a, b + 1));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html`;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });

// a page that notes, frame by frame, what is on screen: the intro, its clip's time, the title's start, the bar
function watch() {
  const W = window.WATCH = { rows: [], audio: [] };
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (w, off) { W.audio.push({ at: performance.now(), off, t: window.LFIntro && LFIntro.t, seen: W.seen, still: !!document.querySelector('#intro.still') }); return start.apply(this, arguments); };
  const stop = AudioBufferSourceNode.prototype.stop;
  W.stops = []; AudioBufferSourceNode.prototype.stop = function () { W.stops.push(performance.now()); return stop.apply(this, arguments); };
  const rv = HTMLVideoElement.prototype.requestVideoFrameCallback;   // when the clip's first picture is on the screen (late, if a test says so: ?late; never: ?never)
  if (rv) HTMLVideoElement.prototype.requestVideoFrameCallback = function (f) {
    if (/[?&]never\b/.test(location.search)) return 0;
    return rv.call(this, (...a) => setTimeout(() => { W.seen = performance.now(); f(...a); }, /[?&]late\b/.test(location.search) ? 700 : 0));
  };
  const loop = () => {
    const i = document.getElementById('intro'), v = i && i.querySelector('video'), b = document.getElementById('boot');
    if (b || i) W.rows.push({ at: Math.round(performance.now()), intro: i ? +getComputedStyle(i).opacity : 0, out: i ? i.classList.contains('out') : true, t: v ? +v.currentTime.toFixed(2) : null,
      how: window.LFIntro ? LFIntro.how : null, boot: !!b, go: !!document.querySelector('#boot .bt-logo.go'), chem: document.getElementById('btChem') ? +getComputedStyle(document.getElementById('btChem')).opacity : 0, bar: window.LOAD ? +LOAD.shown.toFixed(2) : 0 });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
async function open(q, { motion = true, viewport = { width: 440, height: 956 }, init = null, route = null } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: motion ? 'no-preference' : 'reduce' });
  await context.route(/fonts\.g/, r => r.abort());
  if (route) await context.route(...route);
  await context.addInitScript(watch);
  if (init) await context.addInitScript(init);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED/.test(m.text() + m.location().url)) errors.push(m.text()); });
  await page.goto(BASE + q, { waitUntil: 'commit' });
  return { page, errors, close: () => context.close() };
}
const over = (page, ms = 30000) => page.waitForFunction(() => window.LFIntro && !document.getElementById('intro'), null, { timeout: ms, polling: 50 }).then(() => true, () => false);
const loaded = page => page.waitForFunction(() => window.LF && LF.G && !document.getElementById('boot'), null, { timeout: 30000 }).then(() => true, () => false);

// where the light is on the screen, from a picture of it: the edges of the intro's words
async function words(page, file) {
  const png = (await page.screenshot(file ? { path: file } : {})).toString('base64');
  return page.evaluate(async src => {
    const i = new Image(); i.src = src; await i.decode();
    const c = document.createElement('canvas'), w = c.width = i.width, h = c.height = i.height, x = c.getContext('2d'); x.drawImage(i, 0, 0);
    const d = x.getImageData(0, 0, w, h).data, r = [w, h, 0, 0];
    for (let k = 0; k < d.length; k += 4) if (d[k] > 90) { const a = k / 4 % w, b = Math.floor(k / 4 / w); r[0] = Math.min(r[0], a); r[1] = Math.min(r[1], b); r[2] = Math.max(r[2], a + 1); r[3] = Math.max(r[3], b + 1); }
    return r;
  }, 'data:image/png;base64,' + png);
}
const middle = (r, w, h) => [r[2] - r[0] > w * 0.4 && Math.abs(r[0] + r[2] - w) <= 3 && Math.abs(r[1] + r[3] - h) <= 3, { words: r, off: [(r[0] + r[2] - w) / 2, (r[1] + r[3] - h) / 2] }];

// 1. the clip first, then the loading screen
{
  const { page, errors, close } = await open('?boot&intro');
  await page.waitForFunction(() => window.LFIntro && LFIntro.t > 0.2, null, { timeout: 15000 });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'intro-1.png') });
  const g = await page.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), v = r('#intro video'), i = r('#intro'); return { v: [v.left, v.top, v.width, v.height], i: [i.left, i.top, i.width, i.height], bg: getComputedStyle(document.getElementById('intro')).backgroundColor,
    top: document.elementFromPoint(5, 5).closest('#intro') !== null, muted: document.querySelector('#intro video').muted }; });
  check('black to every edge, over everything', g.i.join() === '0,0,440,956' && g.bg === 'rgb(0, 0, 0)' && g.top, g);
  check('the clip is in the middle, as wide as in the video (75% of the screen)', Math.abs(g.v[2] / 440 - 0.753) < 0.005 && Math.abs(g.v[0] + g.v[2] / 2 - 220) < 1 && Math.abs(g.v[1] + g.v[3] / 2 - 478) < 1, g.v);
  await page.waitForFunction(() => LFIntro.t > 3.2 || !document.querySelector('#intro video'), null, { timeout: 8000 });
  check('its last words are in the middle of the screen', ...middle(await words(page, SHOTS && path.join(SHOTS, 'intro-2.png')), 440, 956));
  page.heard = await page.evaluate(async () => { const c = new OfflineAudioContext(1, 1, 44100); return (await c.decodeAudioData(await (await fetch(performance.getEntriesByType('resource').find(r => /anyth\.mp3/.test(r.name)).name)).arrayBuffer())).duration; });
  check('the intro goes by itself', await over(page));
  if (SHOTS) { await page.waitForTimeout(500); await page.screenshot({ path: path.join(SHOTS, 'intro-3.png') }); }
  check('then the loading screen goes, and the game is there', await loaded(page));
  const w = await page.evaluate(() => WATCH), on = w.rows.filter(r => !r.out), play = on.filter(r => r.t > 0), first = w.rows[0];
  check('it is on screen from the first frame', first.intro === 1, first);
  check('played as video, with room to breathe: up until about 4.5 s', play.length > 5 && play.at(-1).t >= 4.3 && play.at(-1).t <= 4.75, play.at(-1));
  check('its sound is over well before it goes', page.heard > 3 && page.heard < 3.7, page.heard);
  check('the title waits for it', on.every(r => !r.go && !(r.chem > 0)), on.filter(r => r.go || r.chem > 0).slice(0, 2));
  check('the bar has been filling behind it already', on.at(-1).bar > 0.05, on.at(-1));
  const fade = w.rows.find(r => r.out), go = w.rows.find(r => r.go);
  check('the loading screen\'s title starts as it fades', fade && go && go.at - fade.at >= 100 && go.at - fade.at < 900, { fade: fade && fade.at, go: go && go.at });
  check('its sound plays once, in step with the picture', w.audio.length >= 1 && w.audio[0].off >= 0 && Math.abs(w.audio[0].off - w.audio[0].t) < 0.1, w.audio);
  check('...and never before its first picture is on the screen', w.audio[0].seen > 0 && w.audio[0].at >= w.audio[0].seen, w.audio);
  check('no errors', errors.length === 0, errors);

  // a reload (an update going in while you're away, a crash): straight to the loading screen
  await page.reload({ waitUntil: 'commit' });
  await page.waitForFunction(() => window.LFIntro && window.LOAD);
  check('a reload doesn\'t play it again', await page.evaluate(() => !document.getElementById('intro') && LFIntro.how === 'off'));
  check('...and the game loads', await loaded(page));
  await close();
}

// ---------- a phone slow to show the clip's first picture: the sound waits for it, then joins in step ----------
{
  const { page, close } = await open('?boot&intro&late');
  await over(page);
  const w = await page.evaluate(() => window.WATCH), a = w.audio[0];
  check('a picture that comes late: the sound waits for it', a && a.seen > 0 && a.at >= a.seen, a);
  check('...and joins it in step', a && a.off > 0.5 && Math.abs(a.off - a.t) < 0.1, a);
  await close();
}

// ---------- a phone that never shows the clip's picture (its very first start, at its busiest): the still, with the sound; never the sound over black ----------
{
  const { page, errors, close } = await open('?boot&intro&never');
  check('a picture that never comes: its last picture instead', await page.waitForFunction(() => { const i = document.querySelector('#intro.still img'); return i && +getComputedStyle(i).opacity > 0.9 && LFIntro.how === 'still'; }, null, { timeout: 15000 }).then(() => true, () => false));
  await over(page);
  const w = await page.evaluate(() => WATCH);
  check('...and the sound only with it, from where the name lands', w.audio.length === 1 && w.audio[0].still && Math.abs(w.audio[0].off - 1.42) < 0.4, w.audio);
  check('...then the game loads', await loaded(page));
  check('...no errors', errors.length === 0, errors);
  await close();
}

// ---------- in the app, covered: TestFlight's own two pages over a new install's first start, Control Center, the start of a swipe away ----------
// (iOS says whether the app is active: the App plugin's getState, here window.COVER; the game's own word, lf-active, from js/app/native.js)
const covering = `window.COVER = /[?&]covered\\b/.test(location.search); window.Capacitor = { PluginHeaders: [{ name: 'App' }], nativePromise: (p, m) => p === 'App' && m === 'getState' ? Promise.resolve({ isActive: !window.COVER }) : Promise.reject(new Error('no')) };`;
{
  const { page, errors, close } = await open('?boot&intro&covered', { init: covering });
  await page.waitForFunction(() => window.LFIntro);
  await page.waitForTimeout(2500);
  const s = await page.evaluate(() => ({ intro: !!document.getElementById('intro'), video: !!document.querySelector('#intro video'), audio: WATCH.audio.length, on: LFIntro.on, played: !!sessionStorage.getItem('lf.intro') }));
  check('covered as it starts: it waits on black, silent', s.intro && s.on && !s.video && !s.audio, s);
  await page.evaluate(() => { window.COVER = false; });
  check('...and plays once the app is in front', await page.waitForFunction(() => LFIntro.t > 0.5 && WATCH.audio.length === 1, null, { timeout: 8000 }).then(() => true, () => false));
  const a = await page.evaluate(() => WATCH.audio[0]);
  check('...from the start, its sound with its picture', a && a.at >= a.seen && a.off < 0.5 && Math.abs(a.off - a.t) < 0.1, a);
  check('...then the game loads', await over(page) && await loaded(page));
  check('...no errors', errors.length === 0, errors);
  await close();
}
{
  const { page, errors, close } = await open('?boot&intro', { init: covering });
  await page.waitForFunction(() => window.LFIntro && LFIntro.t > 1.2 && WATCH.audio.length === 1, null, { timeout: 15000 });
  await page.evaluate(() => { window.COVER = true; dispatchEvent(new CustomEvent('lf-active', { detail: false })); });
  await page.waitForTimeout(100);
  const t1 = await page.evaluate(() => ({ t: LFIntro.t, paused: document.querySelector('#intro video').paused, stops: WATCH.stops.length }));
  await page.waitForTimeout(1600);
  const t2 = await page.evaluate(() => ({ t: LFIntro.t, intro: !!document.getElementById('intro'), audio: WATCH.audio.length }));
  check('covered partway: it stops, sound and all, and waits', t1.paused && t1.stops >= 1 && t2.intro && t2.audio === 1 && Math.abs(t2.t - t1.t) < 0.05, { t1, t2 });
  await page.evaluate(() => { window.COVER = false; });   // (back: only iOS's word this time)
  check('...back after a while: it starts over', await page.waitForFunction(() => WATCH.audio.length === 2, null, { timeout: 8000 }).then(() => true, () => false));
  const a = await page.evaluate(() => WATCH.audio[1]);
  check('...its sound with its picture again, in step', a && a.at >= a.seen && a.off < 0.6 && Math.abs(a.off - a.t) < 0.1, a);
  check('...then the game loads', await over(page) && await loaded(page));
  check('...no errors', errors.length === 0, errors);
  await close();
}
{
  const { page, close } = await open('?boot&intro', { init: covering });
  await page.waitForFunction(() => window.LFIntro && LFIntro.t > 1.2 && WATCH.audio.length === 1, null, { timeout: 15000 });
  const t1 = await page.evaluate(() => { dispatchEvent(new CustomEvent('lf-active', { detail: false })); return LFIntro.t; });
  await page.waitForTimeout(200);
  await page.evaluate(() => dispatchEvent(new CustomEvent('lf-active', { detail: true })));
  check('covered for a moment: it goes on from where it was', await page.waitForFunction(() => WATCH.audio.length === 2, null, { timeout: 8000 }).then(() => true, () => false));
  const a = await page.evaluate(() => WATCH.audio[1]);
  check('...in step', a && a.off >= t1 - 0.05 && Math.abs(a.off - a.t) < 0.1, { t1, a });
  await close();
}

{   // TestFlight's pages read for a while (they skipped it after 30 s, 2026-12-18): it still waits, and plays once the app is in front
  const { page, errors, close } = await open('?boot&intro&covered', { init: covering });
  await page.waitForFunction(() => window.LFIntro);
  await page.waitForTimeout(35000);
  const s = await page.evaluate(() => ({ intro: !!document.getElementById('intro'), on: LFIntro.on, audio: WATCH.audio.length }));
  check('covered for 35 s: still waiting on black, silent', s.intro && s.on && !s.audio, s);
  await page.evaluate(() => { window.COVER = false; });
  check('...and plays, with its sound, once the app is in front', await page.waitForFunction(() => LFIntro.t > 0.5 && WATCH.audio.length === 1, null, { timeout: 8000 }).then(() => true, () => false));
  check('...then the game loads', await over(page) && await loaded(page));
  const log = await page.evaluate(() => JSON.parse(localStorage.getItem('lf.intro.log') || '[]')[0]);
  const ks = log ? log.ev.map(e => e[1]) : [];
  check('...and the opening is noted for later (covered, back, picture, sound, played)', ['start', 'cover', 'uncover', 'play', 'picture', 'sound', 'end'].every(k => ks.includes(k)) && log.ev.find(e => e[1] === 'uncover')[2] > 30000 && log.ev.find(e => e[1] === 'end')[2] === 'played', log);
  check('...no errors', errors.length === 0, errors);
  await close();
}
{   // a sound that can't start (WebKit can leave a context made while the app was covered unable to): a fresh one plays it
  const stuck = () => { const A = window.AudioContext; let n = 0; window.AudioContext = function () { const c = new A(); if (!n++) { c.suspend(); c.resume = () => new Promise(() => {}); window.STUCK = c; } return c; }; window.AudioContext.prototype = A.prototype; };
  const { page, errors, close } = await open('?boot&intro', { init: stuck });
  const ok = await page.waitForFunction(() => window.LFIntro && LFIntro.t > 0.3 && WATCH.audio.length === 1, null, { timeout: 15000 }).then(() => true, () => false);
  const s = await page.evaluate(() => ({ sound: LFIntro.sound, stuck: window.STUCK && window.STUCK.state, a: WATCH.audio[0] }));
  check('its sound stuck: a fresh one takes over, in step with the picture', ok && s.sound === 'running' && s.stuck !== 'running' && s.a.at >= s.a.seen && Math.abs(s.a.off - s.a.t) < 0.6, s);
  check('...then the game loads', await over(page) && await loaded(page));
  check('...no errors', errors.length === 0, errors);
  await close();
}

// 2. other screens: the clip never bigger than the whole picture would be
for (const [name, width, height] of [['iPhone SE', 375, 667], ['iPad', 834, 1194], ['wide', 1200, 800]]) {
  const { page, close } = await open('?boot&intro', { viewport: { width, height } });
  await page.waitForSelector('#intro video', { timeout: 15000 });
  const v = await page.evaluate(() => { const r = document.querySelector('#intro video').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }), want = Math.min(width, height * 2284 / 4060) * 1720 / 2284;
  check(`${name}: the clip fits and is centred`, Math.abs(v[2] - want) < 2 && Math.abs(v[0] + v[2] / 2 - width / 2) < 1 && Math.abs(v[1] + v[3] / 2 - height / 2) < 1, { v, want });
  await close();
}

// 3. less motion, or a phone that won't play it: the last picture, then the loading screen
for (const [name, o] of [['less motion', { motion: false }], ['Low Power Mode', { init: () => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('no', 'NotAllowedError')); } }], ['no clip', { route: [/anyth\.mp[34]/, r => r.abort()] }]]) {
  const { page, errors, close } = await open('?boot&intro', o);
  const seen = await page.waitForFunction(() => { const i = document.querySelector('#intro.still img'); return i && i.naturalWidth === 1032 && +getComputedStyle(i).opacity > 0.9; }, null, { timeout: 15000 }).then(() => true, () => false);
  check(`${name}: its last picture is shown`, seen);
  check(`${name}: ...in the middle of the screen`, ...middle(await words(page, SHOTS && name === 'less motion' && path.join(SHOTS, 'intro-still.png')), 440, 956));
  check(`${name}: then the game loads`, await over(page) && await loaded(page));
  const au = await page.evaluate(() => WATCH.audio);
  if (name !== 'no clip') check(`${name}: the sound starts where the name lands`, au.length && Math.abs(au[0].off - 1.42) < 0.4, au);
  check(`${name}: no errors`, errors.length === 0, errors);
  await close();
}

// 4. the game's Sound switch, saved off by the game itself
{
  const { page, close } = await open('');
  await loaded(page);
  await page.evaluate(() => LF.setMuted ? LF.setMuted(true) : LFUI.H.setMuted(true));
  await page.evaluate(() => sessionStorage.clear());
  await page.goto(BASE + '?boot&intro', { waitUntil: 'commit' });
  await page.waitForFunction(() => window.LFIntro && LFIntro.t > 0.5, null, { timeout: 15000 });
  check('Sound off: no sound', await page.evaluate(() => WATCH.audio.length === 0 && LFIntro.sound === 'none'));
  await close();
}

// 5. leaving ends it
{
  const { page, close } = await open('?boot&intro');
  await page.waitForFunction(() => window.LFIntro && LFIntro.t > 0.3, null, { timeout: 15000 });
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(150);
  check('leaving ends it', await page.evaluate(() => !document.getElementById('intro')));
  await close();
}

// 6. in the app: an update downloaded last time is about to go in, so this copy waits on black, and plays only if it stays
{
  const app = () => { window.Capacitor = { PluginHeaders: [{ name: 'WebUpdate' }], nativePromise: () => Promise.resolve({ running: 'a', next: window.name === 'same' ? '' : 'b' }) }; };
  const { page, close } = await open('?boot&intro', { init: app });
  await page.waitForFunction(() => window.LFIntro);
  await page.waitForTimeout(1200);
  check('an update going in: it waits on black', await page.evaluate(() => !!document.getElementById('intro') && !document.querySelector('#intro video') && !sessionStorage.getItem('lf.intro')));
  await page.evaluate(() => LFIntro.go());
  check('...and plays once this copy is staying', await page.waitForFunction(() => LFIntro.t > 0.1, null, { timeout: 8000 }).then(() => true, () => false));
  await close();
}

// 7. in the app (sound plays without a tap): the game makes no sound until the intro is over, then its music comes up with the
// loading screen. Listened to: how loud the game's own sound is, frame by frame. A new player's first lesson is there behind the
// intro, so it must be quiet too
const DONE = { v: 8, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 4, Cl: 4, Si: 2, O: 4, H: 4, F: 2, C: 4, Ag: 2 }, copies: {}, lvl: { spear: 1, wall: 1 }, own: { spear: 1, wall: 1 }, bp: {} };
function listen() {
  window.LF_APP = { web: 'test' };
  const heard = window.HEARD = [], ears = new Map(), connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (to, ...a) {
    if (to === this.context.destination && !(this instanceof AnalyserNode)) { const e = this.context.createAnalyser(); e.fftSize = 2048; connect.call(this, e); ears.set(this.context, e); }
    return connect.call(this, to, ...a);
  };
  const d = new Float32Array(2048), loud = e => { e.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((s, v) => s + v * v, 0) / d.length); };
  const loop = () => {
    const g = window.LF && LF.ac, i = document.getElementById('intro');
    const boot = document.getElementById('boot');
    if (window.LFIntro) heard.push({ at: Math.round(performance.now()), fade: !i || i.classList.contains('out'), boot: !!boot && !boot.classList.contains('out'), game: g && ears.has(g) ? loud(ears.get(g)) : 0, run: !!g && g.state === 'running', buf: !!(g && LF.music.buf), bus: !!(g && LF.music.bus), aux: !!(window.LF && LF.aux && LF.aux.bus), scr: window.LF && LF.scr });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
for (const [name, init] of [['a player', `localStorage.setItem('badchem-alpha2', ${JSON.stringify(JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob: DONE, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } }))});`], ['a new player', '']]) {
  const { page, errors, close } = await open('?boot&intro', { init: `${init}(${listen})();` });
  await over(page);
  const up = await page.waitForFunction(() => HEARD.some(h => h.fade && h.game > 0.001), null, { timeout: 15000 }).then(() => true, () => false);
  await page.waitForTimeout(1600);
  const h = await page.evaluate(() => HEARD), during = h.filter(r => !r.fade), fade = h.find(r => r.fade), first = h.find(r => r.game > 0.001), max = Math.max(0, ...during.map(r => r.game));
  check(`in the app, ${name}: the game is silent all through the intro`, during.length > 5 && max === 0 && !during.some(r => r.bus || r.aux), { frames: during.length, running: during.filter(r => r.run).length, loudest: max, scr: during.at(-1).scr });
  check(`...and its music comes up once the loading screen does`, up && first.at >= fade.at, first && { after: first.at - fade.at, boot: first.boot, ready: during.some(r => r.buf), scr: first.scr, loudest: +Math.max(...h.map(r => r.game)).toFixed(3) });
  check(`...no errors`, errors.length === 0, errors);
  await close();
}

// 8. under automation without ?intro there is none (the other tests)
{
  const { page, close } = await open('');
  await page.waitForFunction(() => window.LF && LF.G, null, { timeout: 20000 });
  check('tests: no intro', await page.evaluate(() => !document.getElementById('intro') && !document.getElementById('boot')));
  await close();
}

await browser.close(); server.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
