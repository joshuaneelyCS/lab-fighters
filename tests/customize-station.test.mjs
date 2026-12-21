// Headless checks for Customize on Home (js/ui/station.js, station-gl.js, station-rig.js): the spray-can arm reaches in from the right
// and is a real button; tapped, it pulls back, the two robot arms come up behind the platform and the panel slides up; every pick is
// kept at once and the hands act it out (a colour is sprayed on, and the old paint is gone when the cloud clears); Done runs it all
// backwards. Chrome's headless shell (on the GPU, no windows), real touch taps.
// Usage: node tests/customize-station.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { load, touch } from '../tools/station_grip.mjs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const E = (page, fn, arg) => page.evaluate(fn, arg);

async function open(opts = {}) {
  const context = await browser.newContext({ viewport: { width: opts.w || 390, height: opts.h || 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  if (opts.noGL) await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return k === 'webgl2' ? null : g.call(this, k, ...a); }; });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + '?av=1' + (opts.auto ? '&station=1' : ''));
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.station);
  await E(page, () => {
    LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFLooks.all(LFProgress.pro); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
    window.SFX = []; const H = LFUI.H, s0 = H.sfx; H.sfx = (n, v) => { SFX.push(n); return s0(n, v); };
    const p0 = H.play, a0 = H.armSnd; H.play = (k, o) => { SFX.push(k); return p0(k, o); }; H.armSnd = (z, v) => { SFX.push('arm:' + z); return a0(z, v); };   // the recorded ones
  });
  await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
  if (opts.ready !== false && !opts.noGL) { await E(page, () => LFUI.station.ready(true)); await page.waitForFunction(() => LFUI.station.state().out > 0.97, null, { timeout: 6000 }).catch(() => {}); }
  return { context, page, errors };
}
const st = page => E(page, () => LFUI.station.state());
const box = (page, sel) => E(page, s => { const e = document.querySelector(s); if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, sel);
async function tap(page, sel) { const b = await box(page, sel); if (!b) throw new Error('nothing to tap: ' + sel); await page.touchscreen.tap(b.l + b.w / 2, b.t + b.h / 2); }
// a finger down on something for ms, moved dx along the way; up when it's called back
async function finger(page, sel, ms, dx = 0) {
  const b = await box(page, sel), x = b.l + b.w / 2, y = b.t + b.h / 2, c = await page.context().newCDPSession(page), send = (type, at) => c.send('Input.dispatchTouchEvent', { type, touchPoints: at ? [{ x: at, y }] : [] });
  await send('touchStart', x); for (let i = 1; dx && i <= 6; i++) { await sleep(16); await send('touchMove', x + dx * i / 6); } await sleep(ms); return async () => { await send('touchEnd'); await c.detach(); };
}
const until = (page, fn, arg, ms = 6000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
const opened = page => until(page, () => { const s = LFUI.station.state(); return s.open && s.t > 2.6; });
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
// the average colour on screen in a small box (css px, its middle)
async function look(page, x, y, w = 10, h = 10) {
  const png = await page.screenshot({ clip: { x: x - w / 2, y: y - h / 2, width: w, height: h } });
  return E(page, async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, n = d.length / 4, o = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) o[k] += d[i + k] / n; return o.map(Math.round); }, png.toString('base64'));
}
const reddest = c => c[0] > 1.5 * c[1] && c[0] > 1.5 * c[2], whitish = c => Math.min(...c) > 110 && Math.max(...c) - Math.min(...c) < 60;

// ---------- 0. the hand really holds the can: measured on the models (tools/station_grip.mjs; a unit is about two cans long) ----------
{
  const M = load(), G = {can: touch(M, M.R.HANDS.can), press: touch(M, M.R.HANDS.press)}, all = g => [g.palm, ...g.first, ...g.middle, ...g.ring, ...g.little, ...g.thumb];
  check('no part of the hand goes into the can', [G.can, G.press].every(g => all(g).every(v => v > -.006)), G.can);
  check('it lies in the palm, three fingers closed round it, the thumb on the other side', [G.can, G.press].every(g => Math.abs(g.palm) < .006 && ['middle', 'ring', 'little'].every(f => g[f].every(v => v < .008)) && g.thumb[1] < .006), G.press);
  check('the first finger rests over the button, and pressing is on it', G.press.button.off < .008 && G.press.button.press > .8 && G.can.button.off > .012 && G.can.button.off < .03, [G.can.button, G.press.button]);
}

// ---------- 1. the arm on Home, and the way in ----------
{
  const t = await open({ auto: true, ready: false }), p = t.page;
  check('the arm reaches in by itself a moment after Home shows', await until(p, () => LFUI.station.state().out > 0.97, null, 12000), await st(p));
  const b = await box(p, '#stArm'), f = await box(p, '#hub .hbattle'), a = await box(p, '#labAst');
  check('it is a real button at the right edge, big enough for a thumb', b && b.w >= 44 && b.h >= 44 && b.r >= 389, b);
  check('taps on the can reach it, and not over the robot', await E(p, ([x, y]) => { const at = (x, y) => document.elementFromPoint(x, y), r = document.getElementById('botTap').getBoundingClientRect(); return at(x, y).id === 'stArm' && at(innerWidth - 4, y).id === 'stArm' && at(r.left + r.width * .4, r.top + r.height * .6)?.id !== 'stArm'; }, [b.l + b.w * .25, b.t + b.h * .5]));
  check('it keeps its distance from the robot', b.l >= (await box(p, '#botTap')).r + 4, { arm: b.l, robot: (await box(p, '#botTap')).r });
  check('clear of every other button on Home', await E(p, () => { const a = document.getElementById('stArm').getBoundingClientRect(); return ['#passHand button', '#labAst .la-tap', '#labAst .la-go'].map(q => document.querySelector(q)).filter(Boolean).every(e => { const r = e.getBoundingClientRect(); return r.right <= a.left || r.left >= a.right || r.bottom <= a.top || r.top >= a.bottom; }); }));
  check('clear of FIGHT', b.b <= f.t + 2, { arm: b, fight: f });
  check('its canvas is only as big as the arm', await E(p, () => { const s = LFUI.stationGL.state(); return s.mode === 'arm' && s.size[0] * s.size[1] < 700 * 1300; }), await E(p, () => LFUI.stationGL.state().size));
  check('what the station needs is made ready in an idle moment', await until(p, () => LFUI.stationGL.ready, null, 15000));
  await shot(p, '1-home');
  await tap(p, '#stArm'); await sleep(120);
  const s0 = await st(p);
  check('a tap opens it: the arm pulls back first', s0.open && s0.want === 0 && s0.t < 0.2, { open: s0.open, t: s0.t, out: s0.out });
  check('in', await opened(p));
  const s1 = await st(p), snd = await E(p, () => SFX.slice(Math.max(0, SFX.indexOf('canin'))));   // (from the tap on: the arm on Home gives its can a shake now and then)
  check('the pods are up, the arms are out, the spray arm is gone', s1.up > 0.98 && Math.abs(s1.rise) < 0.5 && s1.out < 0.1, { up: s1.up, rise: s1.rise, out: s1.out });
  check('it sounds like it: the can pressed, the two hands rising, the panel going up, the can shaken', ['canin', 'armsup', 'pnup', 'shake'].every((n, i, L) => snd.indexOf(n) >= 0 && (!i || snd.indexOf(n) > snd.indexOf(L[i - 1]))), snd);
  check('...with none of the old code-made ones', !snd.some(n => /^st[A-Z]/.test(n)), snd);
  const ui = await E(p, () => ({ tabs: [...document.querySelectorAll('.st-tab')].map(e => e.dataset.tab), items: document.querySelectorAll('.st-it').length, small: [...document.querySelectorAll('#station button')].filter(e => !e.hidden).map(e => e.getBoundingClientRect()).filter(r => r.width < 43 || r.height < 43).length,
    low: document.querySelector('.st-dr').getBoundingClientRect().bottom, nav: +getComputedStyle(document.querySelector('#nav')).opacity, held: HOMEBOT.state().held, robot: !!document.querySelector('#labAst.on') }));
  check('the panel has the profile\'s choices and a song', ui.tabs.join() === 'colour,dance,music,card,entrance,victory' && ui.items >= 6, ui);
  check('every button in it is a thumb wide and it stands on the screen\'s foot', ui.small === 0 && Math.abs(ui.low - 844) < 2);
  check('Home\'s bars have slid away', ui.nav < 0.02);
  check('the Bad Pass\'s hand and the Lab Assistant are out of the way', await E(p, () => { const h = document.getElementById('passHand'); return (!h || h.hidden) && !document.querySelector('#labAst.on'); }));
  await shot(p, '2-open');
  // the console: it swings up on its hinge and locks as its sound latches, then stands still with nothing over it; your robot is in every picture
  const pics = () => E(p, () => [...document.querySelectorAll('.st-it')].map(b => { const c = b.querySelector('.st-bot'); if (!c) return null; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, r = 0, g = 0, bl = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; r += d[i]; g += d[i + 1]; bl += d[i + 2]; } return { id: b.dataset.id, full: +(n / (d.length / 4)).toFixed(2), rgb: [r, g, bl].map(v => Math.round(v / n)) }; }));
  const css = fs.readFileSync(new URL('../css/station.css', import.meta.url), 'utf8'), flip = { lock: +(/@keyframes stFlip\{.*?(\d+)%\{transform:rotateX\(0\)/.exec(css) || [])[1] / 100 * await E(p, () => parseFloat(getComputedStyle(document.querySelector('.st-dr')).animationDuration)) };
  check('the panel swings up on its hinge and locks .88 s in, as its sound latches', Math.abs(flip.lock - .88) < .02, flip);
  check('then it stands still, sharp and with nothing over it', await until(p, () => getComputedStyle(document.querySelector('.st-dr')).transform === 'none' && getComputedStyle(document.querySelector('.st-sh')).visibility === 'hidden', null, 3000));
  const c1 = await pics(); check('every colour shows the robot wearing it', c1.length === 14 && c1.every(c => c && c.full > .25 && c.full < .8) && c1.find(c => c.id === 'red').rgb[0] > c1.find(c => c.id === 'red').rgb[2] + 20 && c1.find(c => c.id === 'blue').rgb[2] > c1.find(c => c.id === 'blue').rgb[0] + 40, c1);
  check('what opens a locked one is on it', await E(p, () => /clr 2/i.test(document.querySelector('.st-it[data-id="toxic"] .st-lk em').textContent)));
  check('its art is there: in one piece, or cut up over a border with a colour (Safari leaves out a picture on a clear one) with itself behind it (no lines at the cuts)', await E(p, () => ['.st-dr', '.st-tab', '.st-it'].every(q => { const s = getComputedStyle(document.querySelector(q), '::before'); return /station\//.test(s.backgroundImage) && (s.borderImageSource === 'none' || s.borderImageSource === s.backgroundImage && !/rgba\(.*, 0\)|transparent/.test(s.borderTopColor)); })));

  // ---------- 2. a colour ----------
  const at = await E(p, () => { const c = { zoom: LFUI.station.state().zoom, dx: 0, dy: LFUI.station.state().dy, px: .5, py: .5 }, w = q => LFUI.stationGL.where(c, q); return { chest: w([0, -5, 19]), crown: w([0, -8, 46]) }; });
  const white = await look(p, ...at.chest);
  await E(p, () => { window.AIM = []; const look = () => { const s = LFUI.station.state(), n = s.nozzle; if (n && s.act === 'spray' && s.puffs > 5 && s.front < 56 && s.front > -8) { const d = n.to.map((v, i) => v - n.at[i]), l = Math.hypot(...d); AIM.push({ off: Math.acos(Math.min(1, d.reduce((t, v, i) => t + v / l * n.dir[i], 0))), to: n.to[2], far: l }); } if (AIM.length < 900) requestAnimationFrame(look); }; look(); });
  await tap(p, '.st-it[data-id="red"]'); await sleep(40);
  check('the colour is kept the moment it is tapped', await E(p, () => LFProgress.pro.skin === 'red' && LFProgress.hasSkin('red') && document.querySelector('.st-it[data-id="red"]').getAttribute('aria-checked') === 'true'));
  await until(p, () => LFUI.station.state().age > 0.4);
  const early = await look(p, ...at.chest), s2 = await st(p);
  check('the robot is still in its old paint as the can comes up', whitish(white) && whitish(early) && s2.act === 'spray' && s2.painting, { white, early });
  await until(p, () => LFUI.station.state().age > 1.1); const s3 = await st(p); await shot(p, '3-spray');
  check('the cloud builds as the can works down it', s3.puffs > 50 && s3.front < 50 && s3.front > -11, { puffs: s3.puffs, front: s3.front });
  await until(p, () => LFUI.station.state().age > 1.95); await shot(p, '4-cloud');
  const aim = await E(p, () => AIM.slice()); check('the can is pointed at where its paint goes on, all the way down', aim.length > 20 && Math.max(...aim.map(a => a.off)) < .6 && aim.some(a => a.to > 40) && aim.some(a => a.to < 10), { seen: aim.length, worst: Math.max(...aim.map(a => a.off)) });
  check('the spray settles', await until(p, () => { const s = LFUI.station.state(); return !s.act && !s.painting && s.puffs < 8; }));
  await until(p, () => !LFUI.station.state().move); await sleep(400);
  const red = await look(p, ...at.chest); await shot(p, '5-red');
  check('and it stands there in the new colour', reddest(red), { white, red });
  const ps = await E(p, () => SFX.slice(SFX.lastIndexOf('shake')));
  check('the can shaken, the platform turning, the spray, then the chime', ['shake', 'spin', 'spray', 'chime'].every((n, i, L) => ps.indexOf(n) >= 0 && (!i || ps.indexOf(n) > ps.indexOf(L[i - 1]))), ps);

  // ---------- 3. changing your mind in the middle of it, and a locked one ----------
  await tap(p, '.st-it[data-id="blue"]'); await sleep(900); await E(p, () => LFUI.station.tap('colour', 'green')); await sleep(200);
  check('another colour halfway through takes over', (await st(p)).act === 'spray' && await E(p, () => LFProgress.pro.skin === 'green'));
  check('and that one is what it ends in', await until(p, () => { const s = LFUI.station.state(); return s.skin === 'green' && !s.painting && !s.act; }, null, 9000), await st(p));
  const no = await E(p, () => { const r = LFUI.station.tap('colour', 'gold'); return { r, act: LFUI.station.state().act, tried: LFUI.station.state().tried, skin: LFProgress.pro.skin }; });
  check('a colour you have not earned is sprayed on to try, and yours stays yours (its price: tests/look-prices)', no.r === true && no.act === 'spray' && no.tried === 'gold' && no.skin === 'green', no);
  await E(p, () => LFUI.station.tap('colour', 'green')); await until(p, () => { const s = LFUI.station.state(); return s.skin === 'green' && !s.tried && !s.painting && !s.act; }, null, 9000);
  const onPass = await E(p, () => LF_CONFIG.skins.filter(s => s.pass).map(s => { const b = document.querySelector(`.st-it[data-id="${s.id}"]`); return b.classList.contains('lk') && !!b.querySelector('.st-lk em .ico') && /Bad Pass/.test(b.getAttribute('aria-label')); }));
  check('the colour on the Bad Pass shows it as its lock', onPass.length === 1 && onPass.every(Boolean), onPass);
  const inShop = await E(p, () => LF_CONFIG.skins.filter(s => s.shop).map(s => { const b = document.querySelector(`.st-it[data-id="${s.id}"]`); return b.classList.contains('lk') && !!b.querySelector('.st-lk em .ico') && /in the Shop, or \d+ Platinum/.test(b.getAttribute('aria-label')); }));
  check('and those the Shop sells say that', inShop.length === 3 && inShop.every(Boolean), inShop);

  // ---------- 3b. tapped again and again: it always ends up facing you ----------
  const facing = s => Math.abs(s.spin - 2 * Math.PI * Math.round(s.spin / (2 * Math.PI))) < .01, idle = () => until(p, () => { const s = LFUI.station.state(); return !s.painting && s.act !== 'spray' && Math.abs(s.spin) < .001; }, null, 9000), ends = [];
  for (const [n, ms] of [[14, 130], [9, 260], [5, 610], [4, 1150]]) { for (let i = 0; i < n; i++) { await E(p, id => LFUI.station.tap('colour', id), ['red', 'blue', 'yellow', 'black', 'classic'][i % 5]); await sleep(ms); } await idle(); ends.push([n, ms, (await st(p)).spin]); }
  check('colours tapped again and again: your robot still ends up facing you', ends.every(e => facing({ spin: e[2] })), ends);
  await E(p, () => LFUI.station.tap('colour', 'red')); await sleep(900); const g0 = await st(p); await E(p, () => LFUI.station.tap('colour', 'red')); await sleep(60); const g1 = await st(p);
  check('the colour that is going on tapped again: it just goes on', g1.act === 'spray' && g1.age > g0.age, [g0.age, g1.age]);
  await sleep(250); const mid = await st(p); await E(p, () => LFUI.station.tab('card')); await sleep(900); let c9 = await st(p);
  check('another tab in the middle of a turn: round it comes, in its new colour', !facing(mid) && c9.act !== 'spray' && !c9.painting && c9.skin === 'red' && facing(c9), { mid: mid.spin, then: c9.spin, act: c9.act, painting: c9.painting });
  await E(p, () => LFUI.station.tab('colour')); await sleep(200); await E(p, () => LFUI.station.tap('colour', 'green')); await idle(); await until(p, () => !LFUI.station.state().act, null, 6000);

  // ---------- 4. the other choices ----------
  await tap(p, '[data-tab="dance"]'); await sleep(350); const d = await E(p, () => LFAvatar.CELEBRATIONS[2].id); await tap(p, `.st-it[data-id="${d}"]`); await sleep(120);
  await until(p, () => document.querySelectorAll('.st-bot').length === LFAvatar.CELEBRATIONS.length, null, 5000); const c2 = await pics();
  check('every dance shows your robot at it, in your colour (green now)', c2.every(c => c && c.full > .12 && c.rgb[1] > c.rgb[0] + 20 && c.rgb[1] > c.rgb[2]) && new Set(c2.map(c => c.full + c.rgb.join())).size > 5, c2);
  let s = await st(p); check('a dance: the robot does it, the hand snaps along', s.move === d && s.act === 'snap' && await E(p, d => LFProgress.pro.cele === d, d), { move: s.move, act: s.act });
  await tap(p, '[data-tab="music"]'); await sleep(350); const song = await E(p, () => LFProgress.songs()[0]); await tap(p, `.st-it[data-id="${song}"]`); await sleep(250);
  s = await st(p); check('a song: it plays, and is yours in matches', s.song === song && s.act === 'deck' && await E(p, id => LFProgress.pro.song === id && JSON.parse(JSON.stringify(LFProgress.pro)).song === id, song), { song: s.song, act: s.act });
  // each song is its record, the owner's vinyl, with no tile round it: its picture is there, its cover lies on the label, its name is under it
  const recs = await E(p, async () => {
    const L = [...document.querySelectorAll('.st-it.m')], out = [];
    for (const b of L) {
      const vin = b.querySelector('.st-vin'), cov = b.querySelector('.st-cov'), name = b.querySelector('b'); await Promise.all([vin.decode(), cov.decode()]).catch(() => {});
      b.getAnimations({ subtree: true }).forEach(a => a.cancel()); const v = vin.getBoundingClientRect(), l = b.querySelector('.st-lab').getBoundingClientRect(), n = name.getBoundingClientRect(), w = document.querySelector('.st-items').getBoundingClientRect();
      out.push({ id: b.dataset.id, drawn: vin.naturalWidth > 200 && cov.naturalWidth > 200, box: getComputedStyle(b).backgroundColor + getComputedStyle(b, '::before').borderImageSource + getComputedStyle(b.querySelector('.st-pic')).backgroundImage, inside: l.left > v.left + 8 && l.right < v.right - 8 && l.top > v.top + 8 && l.bottom < v.bottom - 8, under: n.top >= v.bottom - 8 && n.bottom <= w.bottom + .5, cover: cov.getAttribute('src') });
    }
    return { n: L.length, want: LFProgress.songs().length + 1, out };
  });
  check('every song is its own record, with no box round it and its name underneath', recs.n === recs.want && recs.out.every(r => r.drawn && r.inside && r.under && r.box === 'rgba(0, 0, 0, 0)nonenone'), recs);
  check('its cover is what the song says it is, or the blank label', await E(p, L => L.every(r => r.cover === (r.id ? (LF_CONFIG.songs.find(s => s.id === r.id).cover || 'media/vinyl/blank.webp?v=1') : 'media/vinyl/shuffle.webp?v=1')), recs.out), recs.out.map(r => r.cover));
  check('a song\'s cover, when it has one, is a file that ships', await E(p, () => LF_CONFIG.songs.map(s => s.cover).filter(Boolean)).then(L => L.every(f => fs.existsSync(path.join(here, '..', f.split('?')[0])))));
  await tap(p, '.st-it[data-id=""]'); await sleep(120); await tap(p, `.st-it[data-id="${song}"]`); await sleep(250);
  check('while it plays its cover turns, and only its own', await E(p, id => { const on = [...document.querySelectorAll('.st-cov')].filter(c => c.getAnimations().some(a => a.animationName === 'stSpin')); return on.length === 1 && on[0].closest('.st-it').dataset.id === id; }, song));
  await shot(p, '6-music');
  await tap(p, '[data-tab="card"]'); await sleep(350); s = await st(p);
  check('leaving the music stops it', !s.song && await E(p, () => !document.querySelector('#station.playing')));
  const card = await E(p, () => LFCards.list()[1].id); await tap(p, `.st-it[data-id="${card}"]`); await sleep(1400); s = await st(p);
  check('a Title Card: the arms raise it behind the robot', s.card === card && s.cardZ > -2 && await E(p, c => LFProgress.pro.look.card === c, card), { card: s.card, z: s.cardZ });
  await shot(p, '7-card');
  await tap(p, '[data-tab="entrance"]'); await sleep(350); await tap(p, '.st-it[data-id="point"]'); await sleep(120); s = await st(p);
  check('an entrance: the robot makes it', s.act === 'intro' && !!s.move && await E(p, () => LFProgress.pro.look.entrance === 'point'), { act: s.act, move: s.move });
  await tap(p, '[data-tab="victory"]'); await sleep(350); const v = await E(p, () => { const on = LFCine.worn(), x = LFCine.list().find(d => !LFCine.lock(d.id) && !on.includes(d.id)); return x && x.id; });
  if (v) { await tap(p, `.st-it[data-id="${v}"]`); await sleep(120); s = await st(p); check('a victory: worn, and cheered', s.act === 'cheer' && await E(p, v => LFCine.worn().includes(v), v), { act: s.act, worn: await E(p, () => LFCine.worn()) }); }
  // (every card in its row, one after the other, with nothing of another screen's on it: the Social tab's radar once threw the blue ones up over the rest)
  const rowed = () => { const T = [...document.querySelectorAll('.st-it')]; return T.filter((e, k) => { const b = getComputedStyle(e, '::before'), s = getComputedStyle(e); return e.offsetTop !== T[0].offsetTop || e.offsetWidth !== T[0].offsetWidth || k > 0 && e.offsetLeft < T[k - 1].offsetLeft + T[k - 1].offsetWidth || s.translate !== 'none' || (e.classList.contains('m') ? !/^url\([^)]*\/media\/vinyl\/glow\.webp/.test(b.backgroundImage) : !/^url\([^)]*\/media\/station\/tile-\w+-w\.webp/.test(b.backgroundImage) || b.top !== '-2px' || b.left !== '-2px') || b.boxShadow !== 'none'; }).map(e => e.dataset.kind + ' ' + e.dataset.id); };
  // (a robot in a pose is all in its picture, with room round it, and wears its colour as it is, not washed out)
  const whole = () => [...document.querySelectorAll('.st-it:not(.c):not(.m)')].map(b => { const c = b.querySelector('.st-bot'); if (!c) return b.dataset.id + ': none'; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, W = c.width, Hh = c.height; let l = W, r = -1, o = Hh, u = -1; for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 60) { l = Math.min(l, x); r = Math.max(r, x); o = Math.min(o, y); u = Math.max(u, y); } return Math.min(l, W - 1 - r, o, Hh - 1 - u) >= 1 && u - o > Hh * .6 || r - l > W * .7 && Math.min(l, W - 1 - r, o, Hh - 1 - u) >= 1 ? null : `${b.dataset.id}: ${[l, W - 1 - r, o, Hh - 1 - u]} of ${W}x${Hh}`; }).filter(Boolean);
  const cut = []; const long = [], astray = []; for (const x of ['colour', 'dance', 'music', 'card', 'entrance', 'victory']) { await tap(p, `[data-tab="${x}"]`); await sleep(200); astray.push(...await E(p, rowed)); await until(p, () => [...document.querySelectorAll('.st-it:not(.m) .st-pic')].every(e => e.querySelector('.st-bot')), null, 4000); cut.push(...(await E(p, whole)).map(w => x + ' ' + w)); long.push(...await E(p, () => [...document.querySelectorAll('.st-it b')].filter(b => b.scrollWidth > b.clientWidth + 1).map(b => b.textContent))); }
  check('every card on every tab stands in its row, beside the next', !astray.length, astray);
  check('and the robot on it is all in the picture, its boots too', !cut.length, cut);
  check('every name fits on its plate', long.length === 0, long);
  // a victory's film: its card held down, whichever it is; no button for it, and Done where it is on every tab
  await E(p, () => { window.FILMS = []; const q = LFCine.play; LFCine.play = o => { FILMS.push(o.id); return window.FILM = q(o); }; });
  const done = []; for (const x of ['colour', 'victory']) { await tap(p, `[data-tab="${x}"]`); await sleep(250); done.push(await box(p, '[data-done]')); }
  check('no Watch button: Done alone, in the middle, as on the other tabs', await E(p, () => document.querySelectorAll('.st-foot button:not([hidden])').length === 1) && JSON.stringify(done[0]) === JSON.stringify(done[1]) && Math.abs(done[1].l + done[1].w / 2 - 195) < 1, done);
  const vics = await E(p, () => [...document.querySelectorAll('.st-it')].map(b => b.dataset.id)), own = await E(p, () => LFCine.list().map(d => d.id).filter(id => !LFCine.lock(id)).pop()), wears = () => E(p, () => LFCine.worn().sort().join()), films = () => E(p, () => FILMS.join());
  const w0 = await wears(), gone = () => until(p, () => !document.getElementById('cine')), centre = id => E(p, id => document.querySelector(`.st-it[data-id="${id}"]`).scrollIntoView({ inline: 'center' }), id).then(() => sleep(200));
  await centre(own); await tap(p, `.st-it[data-id="${own}"]`); await sleep(700); const w1 = await wears(); await tap(p, `.st-it[data-id="${own}"]`); await sleep(700);
  check('a tap puts one on or takes it off, and plays nothing', w1 !== w0 && await wears() === w0 && await films() === '', [w0, w1, await wears(), await films()]);
  await (await finger(p, `.st-it[data-id="${vics[1]}"]`, 600, -40))(); await sleep(300);
  check('nor does a finger moving along the row', await films() === '' && await wears() === w0 && await E(p, () => !document.querySelector('.st-it.hold')));
  await E(p, () => { document.querySelector('.st-items').scrollLeft = 0; }); await sleep(200);
  for (const [i, id] of vics.entries()) {                       // each of them: its own film, and what you wear stays as it was, however soon the finger is up
    await E(p, () => { FILMS.length = 0; }); await centre(id);
    const up = await finger(p, `.st-it[data-id="${id}"]`, 250), early = await films(); await sleep(i % 2 ? 260 : 900); const then = await films(); await up(); await sleep(350);
    check(`holding ${id} plays it, and lets go of it quietly`, early === '' && then === id && await films() === id && await wears() === w0 && await E(p, () => !!document.getElementById('cine') && FILM.phase !== 'hold'), { early, then, worn: await wears(), phase: await E(p, () => FILM.phase) });
    if (!i) await shot(p, '7-film'); await E(p, () => FILM.stop()); await gone(); await sleep(200);
  }
  await E(p, () => { window.LOCK = LFCine.lock; LFCine.lock = id => id === 'punk' ? 'level' : LOCK(id); FILMS.length = 0; }); await tap(p, '[data-tab="dance"]'); await sleep(200); await tap(p, '[data-tab="victory"]'); await sleep(400); await centre('punk');
  const lk = await E(p, () => !!document.querySelector('.st-it.lk[data-id="punk"]')); await (await finger(p, '.st-it[data-id="punk"]', 600))(); await sleep(300); check('a locked one plays too, so you see what you would get', lk && await films() === 'punk' && await wears() === w0, [lk, await films(), await wears()]);
  await E(p, () => { FILM.stop(); LFCine.lock = LOCK; }); await gone(); await tap(p, '[data-tab="dance"]'); await sleep(200); await tap(p, '[data-tab="victory"]'); await sleep(400); await centre(own);
  await tap(p, `.st-it[data-id="${own}"]`); await sleep(300); const w2 = await wears(); await tap(p, `.st-it[data-id="${own}"]`); await sleep(300); check('and the next tap is a tap again', w2 !== w0 && await wears() === w0, [w0, w2]);
  await shot(p, '7-victory'); await (await finger(p, `.st-it[data-id="${own}"]`, 600))(); await sleep(900);
  const f1 = await E(p, () => ({ film: !!document.querySelector('.cine, #cine, [class*=cine]'), n: LFUI.stationGL.state().frames })); await sleep(400); const f2 = await E(p, () => LFUI.stationGL.state().frames);
  check('the film plays over it, and the station draws nothing meanwhile', f1.film && f2 - f1.n <= 1, { f1, f2 });
  await E(p, () => { const x = document.querySelector('#cine [data-act], #cine button, .cine button'); if (LFCine.stop) LFCine.stop(); else if (x) x.click(); });
  check('then it carries on', await until(p, n => LFUI.stationGL.state().frames > n + 5, f2, 12000));

  // ---------- 5. Done ----------
  await tap(p, '[data-done]'); await sleep(100);
  check('Done folds it all away', (await st(p)).leaving >= 0);
  check('and Home is back', await until(p, () => !LFUI.station.busy && !document.getElementById('station') && !document.body.classList.contains('st-on')));
  await sleep(700);
  const h = await E(p, () => ({ nav: +getComputedStyle(document.querySelector('#nav')).opacity, anims: ['#nav', '#hub', '#resbar', '#botTap'].reduce((n, q) => n + document.querySelector(q).getAnimations().length, 0), held: HOMEBOT.state().held, run: HOMEBOT.state().running }));
  check('its bars are back, the robot is live', h.nav > 0.98 && h.anims === 0 && !h.held && h.run, h);
  check('and the spray arm reaches in again', await until(p, () => LFUI.station.state().out > 0.97));
  check('and the Bad Pass\'s hand', await until(p, () => !LFUI.pass || LFUI.pass.state().here && !LFUI.pass.state().away));
  check('and the present drops back in', await until(p, () => !LFUI.gift || LFUI.gift.state().here && !LFUI.gift.state().gone));
  await shot(p, '8-back');
  check('no errors', t.errors.length === 0, t.errors);

  // ---------- 6. the profile, FIGHT, another page ----------
  await E(p, () => LFUI.profile.open()); await sleep(500);
  check('the profile opens it too', !!(await box(p, '.pf-st')));
  await E(p, () => document.querySelector('.pf-st').scrollIntoView({ block: 'center' })); await sleep(200); await tap(p, '.pf-st'); check('from its Customize button', await opened(p));
  await E(p, () => LFUI.station.close()); await until(p, () => !LFUI.station.busy); await until(p, () => LFUI.station.state().out > 0.97);
  await E(p, () => { LFMatchmaking.use({ kind: 'test', find() { let no; return { promise: new Promise((_, j) => { no = j; }), cancel() { no(Object.assign(new Error('cancelled'), { cancelled: true })); return true; } }; } }); });
  await tap(p, '#hub .hbattle'); await sleep(900);
  check('FIGHT sends it back out of the way, and its memory goes to the match', await E(p, () => { const s = LFUI.station.state(), g = LFUI.stationGL.state(); return s.want === 0 && s.out < 0.1 && !g.buffers; }), await E(p, () => [LFUI.station.state(), LFUI.stationGL.state()]));
  check('it can\'t be opened during a search', await E(p, () => LFUI.station.open() === false));
  await sleep(2200); await tap(p, '#mm [data-act="cancel"]');
  check('cancelled, it comes back', await until(p, () => LFUI.station.state().out > 0.97, null, 12000), await st(p));
  await E(p, () => document.querySelector('#nav .nv[data-go="shop"]').click()); await sleep(900);
  check('on another tab it is not there', await E(p, () => { const b = document.getElementById('stArm'); return b.disabled; }));
  await E(p, () => LF.goHome()); check('back on Home, it is', await until(p, () => LFUI.station.state().out > 0.97 && !document.getElementById('stArm').disabled, null, 8000), await st(p));

  // ---------- 7. the graphics taken away, as iPhones do ----------
  await E(p, () => LFUI.station.open()); await opened(p);
  await E(p, () => { const c = document.getElementById('stationGl'); c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); });
  check('the graphics taken away: Home at once, nothing stuck', await until(p, () => !LFUI.station.busy && !document.getElementById('station') && !document.body.classList.contains('st-on') && !HOMEBOT.state().held));
  check('and the arm is made again', await until(p, () => LFUI.station.state().out > 0.97 && LFUI.station.can(), null, 12000), await st(p));
  // an iPhone short of memory may refuse the graphics once more when asked again (the owner, 2026-12-17: after the clearances
  // screen the arm never came back): it is tried again a little later
  await E(p, () => { const c = LFUI.stationGL.canvas || document.getElementById('stationGl'), x = c.getContext('webgl2').getExtension('WEBGL_lose_context'), g0 = HTMLCanvasElement.prototype.getContext; let n = 0;
    HTMLCanvasElement.prototype.getContext = function (k, ...a) { if (k === 'webgl2' && n++ < 1) return null; return g0.call(this, k, ...a); };
    x.loseContext(); });
  check('taken away again, and refused once: the arm still comes back', await until(p, () => LFUI.station.state().out > 0.97 && LFUI.station.can() && LFUI.stationGL.possible, null, 15000), await st(p));
  check('no errors', t.errors.length === 0, t.errors);
  await t.context.close();
}

// ---------- 8. a match started from under it ----------
{
  const t = await open(), p = t.page;
  await E(p, () => LFUI.station.open('card')); await opened(p); await sleep(700);
  check('opened on a tab, it starts there', (await st(p)).tab === 'card' && (await st(p)).cardZ > -10, await st(p));
  await E(p, () => LF.prog.practice()).catch(() => {}); await E(p, () => { if (LFUI.station.busy) document.getElementById('shell').hidden = true; });
  check('a match takes the screen: it is gone at once', await until(p, () => !LFUI.station.busy && !document.getElementById('station') && !document.getElementById('stationGl')?.isConnected));
  check('with its memory', await E(p, () => !LFUI.stationGL.state().buffers), await E(p, () => LFUI.stationGL.state()));
  check('no errors', t.errors.length === 0, t.errors); await t.context.close();
}
// ---------- 9. your song in a match ----------
{
  const t = await open({ ready: false }), p = t.page;
  const r = await E(p, () => { const L = LFProgress.songs(), out = {}; for (const id of L) { LFProgress.setSong(id); out[id] = Array.from({ length: 12 }, () => LFUI.H.song.mine()).every(x => x === id); } LFProgress.setSong('not-a-song'); const bad = LFProgress.pro.song; LFProgress.setSong(''); return { out, bad, any: L.includes(LFUI.H.song.mine()) }; });
  check('the song you pick is the one you bring to a match, and Shuffle brings any', Object.values(r.out).every(Boolean) && r.any && r.bad !== 'not-a-song', r);
  await t.context.close();
}
// ---------- 10. less motion ----------
{
  const t = await open({ reduce: true }), p = t.page;
  await tap(p, '#stArm'); check('with less motion it is simply there', await until(p, () => { const s = LFUI.station.state(); return s.open && s.up === 1 && s.rise === 0; }, null, 1500), await st(p));
  check('panel and all', await until(p, () => { const e = document.querySelector('#station.on [data-done]'); return e && e.getBoundingClientRect().bottom < innerHeight; }, null, 1500));
  await tap(p, '.st-it[data-id="red"]'); await sleep(900); const s = await st(p); await shot(p, '9-calm');
  check('and the new colour just fades in, no cloud', s.puffs === 0 && s.skin === 'red' && !s.painting, s);
  await E(p, () => LFUI.station.close()); check('and simply gone', await until(p, () => !LFUI.station.busy, null, 1500));
  check('no errors', t.errors.length === 0, t.errors); await t.context.close();
}
// ---------- 10b. in a hurry: tapping on the way in ----------
{
  const t = await open(), p = t.page, air = () => p.touchscreen.tap(195, 330), clock = f => E(p, f);
  const way = async taps => { const t0 = Date.now(); await tap(p, '#stArm'); for (let i = 0; i < taps; i++) { await sleep(130); await air(); } if (taps > 1) await sleep(80); const a = await st(p); await until(p, () => LFUI.station.state().t >= 1.88, null, 8000); return { a, ms: Date.now() - t0 }; };
  const home = async () => { await E(p, () => LFUI.station.close()); await until(p, () => !LFUI.station.busy && LFUI.station.state().out > .97 && +getComputedStyle(document.querySelector('#nav')).opacity > .98, null, 9000); await sleep(400); };
  const slow = await way(0); await home(); const quick = await way(1);
  check('one tap on the way in hurries it', quick.a.fast > 2 && !quick.a.skipped && quick.ms < slow.ms * .72, { slow: slow.ms, quick: quick.ms });
  check('...and it gets where it always does, at its own speed again', await until(p, () => { const s = LFUI.station.state(); return s.t > 2.6 && s.fast === 1 && s.up > .98 && Math.abs(s.rise) < .5; }) && await until(p, () => getComputedStyle(document.querySelector('.st-dr')).transform === 'none', null, 2000), await st(p));
  const rest = (await st(p)).zoom; await home(); const was = await clock(() => LFProgress.pro.skin);
  await E(p, () => { SFX.length = 0; }); const cut = await way(2); await shot(p, '10-skip');
  check('the next tap cuts straight to the panel, up and still, with the arms and the robot in their places', cut.a.skipped && cut.a.on && cut.a.t >= 2.1 && Math.abs(cut.a.rise) < .5 && cut.a.up > .98 && Math.abs(cut.a.zoom - rest) < .02 && cut.ms < slow.ms * .6 && await clock(() => getComputedStyle(document.querySelector('.st-dr')).transform === 'none' && +getComputedStyle(document.querySelector('#nav')).opacity < .02), { cut, rest });
  await tap(p, '.st-it[data-id="red"]'); await sleep(60); check('one tap too many picks nothing', await clock(() => LFProgress.pro.skin) === was);
  await sleep(450); await tap(p, '.st-it[data-id="red"]'); await sleep(60); check('...but the next one, a moment later, does', await clock(() => LFProgress.pro.skin) === 'red');
  await until(p, () => !LFUI.station.state().act); await tap(p, '#station [data-done]'); check('and Done goes back to Home as ever', await until(p, () => !LFUI.station.busy && !document.querySelector('#station') && +getComputedStyle(document.querySelector('#nav')).opacity > .98 && !document.body.classList.contains('st-on'), null, 5000));
  check('no errors', t.errors.length === 0, t.errors); await t.context.close();

  // the first time, before it can all be drawn: the panel is there all the same, and the arms follow
  const u = await open({ ready: false }), q = u.page; await E(q, () => LFUI.station.ready(false)); await until(q, () => LFUI.station.state().out > .97);
  await E(q, () => { const G = LFUI.stationGL, f = G.prepare; G.prepare = () => new Promise(r => setTimeout(r, 1500)).then(() => f.call(G)); }); await tap(q, '#stArm'); await sleep(100); await q.touchscreen.tap(195, 330); await sleep(100); await q.touchscreen.tap(195, 330); await sleep(60); const w = await st(q);
  check('skipped before the arms can be drawn: the panel is there at once', w.on && w.skipped && w.t < 0, w);
  check('...and the arms as soon as they can be', await until(q, () => { const s = LFUI.station.state(); return s.t >= 2.5 && s.up > .98 && Math.abs(s.rise) < .5; }, null, 15000) && u.errors.length === 0, [await st(q), u.errors]); await u.context.close();
}
// ---------- 11. a phone that can't draw it ----------
{
  const t = await open({ noGL: true, auto: true }), p = t.page; await sleep(2500);
  check('no WebGL2: no arm, and no dead button', await E(p, () => { const b = document.getElementById('stArm'); return !b || b.hidden; }));
  await E(p, () => LFUI.profile.open()); await sleep(500);
  check('and the profile still has its own choices', await E(p, () => !document.querySelector('.pf-st') && document.querySelectorAll('.pf-sk [data-skin]').length > 3));
  check('no errors', t.errors.length === 0, t.errors); await t.context.close();
}
// ---------- 12. small screens ----------
for (const [w, h] of [[320, 568], [375, 667], [430, 932]]) {
  const t = await open({ w, h }), p = t.page;
  await tap(p, '#stArm'); await opened(p);
  const r = await E(p, () => { const s = LFUI.station.state(), c = { zoom: s.zoom, dx: 0, dy: s.dy, px: .5, py: .5 }, d = document.querySelector('.st-dr').getBoundingClientRect(), G = LFUI.stationGL; return { top: G.where(c, [0, 0, 53])[1], foot: G.where(c, [0, -29, -10])[1], panel: d.top, done: document.querySelector('[data-done]').getBoundingClientRect().bottom }; });
  check(`${w}×${h}: the robot stands whole above the panel, and Done is on the screen`, r.top > 8 && r.foot < r.panel + 14 && r.done <= h, r);
  await shot(p, `10-${w}`); check('no errors', t.errors.length === 0, t.errors); await t.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
