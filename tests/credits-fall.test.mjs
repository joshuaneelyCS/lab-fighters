// Headless checks for getting credits: each one falls as a solid plate of rose gold onto a floor you can't see, and the heap flies into
// your balance (js/core/heap.js: how they fall; js/ui/credits-gl.js: how they look; js/ui/credits.js: the show). The physics in node,
// then every place that pays credits out, in the game. Chrome's headless shell (on the GPU, no windows).
// Usage: node tests/credits-fall.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import vm from 'vm';

const require = createRequire(import.meta.url), here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---- 1. how they fall ----
vm.runInThisContext(fs.readFileSync(path.join(here, '../js/core/heap.js'), 'utf8')); const H = globalThis.LFHeap;
const fall = (n, seed) => { const h = H.make({ n, seed }), lands = []; let hits = 0; for (let i = 0; i < 120 * 8 && !(h.landed === n && h.t - h.last > 1.2); i++) { h.step(); for (const e of h.hits) { hits++; if (e.first) lands.push([h.t, e.v]); } } return { h, lands, hits }; };
const low = B => { const R = B.R, e = H.HALF; return B.p[1] - Math.abs(R[3]) * e[0] - Math.abs(R[4]) * e[1] - Math.abs(R[5]) * e[2]; };
{
  const bad = [], sunk = [], soft = [], out = [], slow = [];
  for (const n of [1, 2, 5, 10, 30, 45, 100]) for (const seed of [1, 2, 3, 4]) {
    const { h, lands } = fall(n, seed), k = `${n}/${seed}`;
    if (h.landed !== n || lands.length !== n || h.bodies.some(B => !B.p.concat(B.q).every(isFinite))) bad.push(k);
    for (const B of h.bodies) { B.turn(); if (low(B) < -0.05) sunk.push([k, +low(B).toFixed(3)]); if (Math.abs(B.p[0]) > h.a || Math.abs(B.p[2]) > h.b) out.push(k); }
    const s = lands.filter(l => l[1] < 4).length; if (s > n * 0.04) soft.push([k, s]); if (h.last > 4.6) slow.push([k, h.last]);
  }
  check('every credit falls and lands, once', !bad.length, bad);
  check('none sinks into the floor', !sunk.length, sunk);
  check('none leaves the floor\'s edge', !out.length, out);
  check('they land hard (but for a few on their way down against another)', !soft.length, soft);
  check('even a hundred are down in under five seconds', !slow.length, slow);
  const P = r => JSON.stringify(r.h.bodies.map(B => B.p)); check('the same seed always falls the same way, another another', P(fall(12, 9)) === P(fall(12, 9)) && P(fall(12, 9)) !== P(fall(12, 10)));
  const h = fall(30, 5).h, top = Math.max(...h.bodies.map(B => B.p[1])), flat = h.bodies.filter(B => Math.abs(B.R[4]) > 0.8).length; check('thirty make a heap, most of them lying flat on each other', top > 0.2 && top < 1.6 && flat > 22, { top: +top.toFixed(2), flat });
}

// ---- the game ----
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function open(o = {}) {
  const [width, height] = o.size || [402, 874], context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_F|net::/.test(m.text())) errors.push(m.text()); });
  if (o.nogl) await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return t === 'webgl2' ? null : g.call(this, t, ...a); }; });
  await page.goto(URL_ + (o.q || '')); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.credits && LFUI.H);
  await page.evaluate(hold => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); Object.assign(LFProgress.pro, { coins: 1000, bucks: 900 }); LFProgress.save(); LF.goHome(); LFUI.credits.hold = hold; }, !o.live);
  return { context, page, errors };
}
const E = (p, f, a) => p.evaluate(f, a), until = (p, f, ms = 12000) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
const shot = async (p, n) => { if (SHOTS) { await sleep(250); await p.screenshot({ path: path.join(SHOTS, n + '.png') }); } };
const now = (p, q) => E(p, q => { const C = LFUI.credits.cur, c = document.querySelector(q); return { n: C && C.n, phase: C && C.phase, chip: c ? +c.querySelector('b').textContent.replace(/\D/g, '') : null, coins: LFProgress.coins(), left: document.querySelectorAll('.ct').length }; }, q);
// its clock stopped: on to a phase, or to the end
const on = (p, ph) => E(p, ph => { const C = LFUI.credits; for (let i = 0; i < 1500 && C.cur && C.cur.phase !== ph; i++) C.step(1 / 60); return C.cur && C.cur.phase; }, ph);
// a payout, from the tap to the balance: the old balance stays until they land in it, then it is right, and nothing is left behind
async function pays(page, name, q, n, go, pic) {
  const was = await E(page, () => LFProgress.coins()); await go(); const came = await until(page, () => LFUI.credits.cur), a = await now(page, q);
  await on(page, 'rest'); if (pic) await shot(page, pic); const r = await now(page, q); await on(page, 'fly'); await E(page, () => LFUI.credits.step(0.55)); const f = await now(page, q); await on(page, 'none'); await sleep(350); const z = await now(page, q);
  check(`${name}: all ${n} fall, and only then is your balance up`, came && a.n === n && a.coins === was + n && a.chip === was && r.chip === was && r.phase === 'rest', { a, r: r.phase });
  check(`${name}: it counts up as they fly in, and ends right`, f.chip > was && f.chip <= was + n && z.chip === was + n && !z.left && !z.phase, { f: f.chip, z });
}

// ---- 2. everywhere credits are won ----
{
  const { context, page, errors } = await open();
  await E(page, () => { LFProgress.pro.rp = LFProgress.pro.best = 60; LFProgress.save(); LF.goHome(); LFUI.daily.open(); }); await sleep(900);
  await pays(page, 'the daily gift', '#resbar [data-coin]', 40, () => page.click('[data-daily]'), 'daily');
  await E(page, () => { LFUI.daily.close(true); LFUI.exhibits.open(); }); await until(page, () => document.querySelector('button.xb-rw[data-v="50"]')); await sleep(900);
  await pays(page, 'a reward for your Chemical X', '.xb-bal [data-coin]', 50, () => page.click('button.xb-rw[data-v="50"]'), 'chemical-x'); await E(page, () => LFUI.exhibits.close()); await sleep(500);
  await E(page, () => LFUI.H.page('shop')); await sleep(900);
  await page.click('[data-cx="cr-medium"]'); await page.waitForSelector('.sh [data-v="1"]');
  const cost = await E(page, () => LF_CONFIG.exchange.find(x => x.id === 'cr-medium').coins);
  await pays(page, 'credits for Platinum Credits', '#resbar [data-coin]', cost, () => page.click('.sh [data-v="1"]'), 'shop');
  check('no errors', !errors.length, errors); await context.close();
}
{
  const { context, page, errors } = await open();
  const n = await E(page, () => { LFUI.H.page('pass'); return LFProgress.passReward('f', 1).coins; }); await sleep(900);
  await pays(page, 'the Bad Pass', '.bp-cash [data-coin]', n, () => E(page, () => document.querySelector('.bpc.f[data-n="1"]').click()), 'pass');
  check('no errors', !errors.length, errors); await context.close();
}

// ---- 3. a specimen case: they burst out of it and fall in front of it, then the next beat comes ----
{
  const { context, page, errors } = await open();
  const play = () => E(page, () => { LF.kit.K.hold = true; LFUI.H.reveal({ coins: 45, mats: { O: 6, C: 4 }, cards: { spear: 4 }, fresh: [] }, { title: 'Test case', sub: '', tier: 'large' }, () => { window.__done = 1; }); LF.kit.K.hold = true; });
  const toFall = () => E(page, () => { for (let f = 0; f < 900 && !LFUI.credits.cur; f++) LF.kit.step(1 / 60); return LFUI.credits.cur && LFUI.credits.cur.n; });
  await play(); await page.waitForFunction(() => LF.kit.K.ready, null, { timeout: 30000 }); const n = await toFall(); await on(page, 'rest'); await sleep(600); const still = await E(page, () => LF.kit.K.still); await shot(page, 'case');
  await on(page, 'none'); const b = await E(page, () => { LF.kit.step(0.8); const K = LF.kit.K; return { still: K.still, beat: K.seq.cur && K.seq.cur.kind }; });
  check('a case: its credits fall first, while the case waits, then its atoms come', n === 45 && still && !b.still && b.beat === 'atoms', { n, still, b });
  await E(page, () => { for (let f = 0; f < 3000 && !LF.kit.K.shown; f++) LF.kit.step(1 / 60); LF.kit.step(1.2); }); check('and they are in its summary', await E(page, () => LF.kit.K.shown && /\+45/.test(document.getElementById('kitLoot').textContent)));
  await E(page, () => { LF.kit.K.hold = false; LF.kit.close(); }); await page.waitForFunction(() => !LF.kit.K.on); await play(); await page.waitForFunction(() => LF.kit.K.ready); await toFall();
  const s = await E(page, () => { LF.kit.skip(); const K = LF.kit.K; LF.kit.step(0.5); return { cur: !!LFUI.credits.cur, still: K.still }; }); check('skipping the case skips them too', !s.cur && !s.still, s);
  check('no errors', !errors.length, errors); await context.close();
}

// ---- 4. after a match none fall: the results only count them up (the owner, 2026-12-17) ----
{
  const { context, page, errors } = await open({ q: '?av' });
  const match = async how => {
    await E(page, () => { LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); }); await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 30000 });
    const was = await E(page, () => LFProgress.coins()); await E(page, how => { LF.manual(true); LF.bot(false); LF.step(6.5); LF.prog.hurt(how === 'win' ? 'b' : 'p', 99999); for (let k = 0; k < 120; k++) LF.step(1 / 30); LF.manual(false); }, how);
    for (let k = 0; k < 80 && !(await E(page, () => !!document.getElementById('res'))); k++) { await E(page, () => { let f = LFUI.results.film; if (f) f.skip(); f = LFUI.results.film; if (f && f.next) f.next(); }); await sleep(200); }
    await page.waitForSelector('#res [data-act="home"]'); return was;
  };
  const was = await match('win'), any = [];
  for (let k = 0; k < 24; k++) { any.push(await E(page, () => !!LFUI.credits.cur || !!document.querySelector('.credits,#ct-cv,canvas.ct-cv'))); await sleep(200); }   // (well past where they used to fall)
  const z = await E(page, () => ({ co: document.querySelector('#res .g.co').textContent, up: +getComputedStyle(document.querySelector('#res .g.co b')).opacity, coins: LFProgress.coins() }));
  check('a win: nothing falls on the results', !any.some(Boolean), any.filter(Boolean).length); await shot(page, 'win');
  check('...the number counts up to the 30 you won, and they are yours', /30/.test(z.co) && z.up > 0.9 && z.coins === was + 30, z);
  await E(page, () => document.querySelector('#res [data-act="home"]').click()); await until(page, () => !document.getElementById('res')); await sleep(400);
  check('nor on the way Home', !(await E(page, () => !!LFUI.credits.cur)));
  check('no errors', !errors.length, errors); await context.close();
}

// ---- 5. your first credits, on entering the lab ----
{
  const { context, page, errors } = await open(); await E(page, () => { LFProgress.pro.coins = 100; LFProgress.save(); LFUI.H.page('home'); LFUI.refresh(); LFUI.results.welcome(); }); await sleep(400);
  await E(page, () => document.querySelector('#tdone [data-act="go"]').click()); const came = await until(page, () => LFUI.credits.cur, 3000), a = await now(page, '#resbar [data-coin]'); await on(page, 'rest'); await shot(page, 'first'); await on(page, 'none'); await sleep(400); const z = await now(page, '#resbar [data-coin]');
  check('training done: your first 100 fall as you come in', came && a.n === 100 && a.chip === 0 && z.chip === 100 && !z.left, { a, z }); check('no errors', !errors.length, errors); await context.close();
}

// ---- 6. taps, a hidden page, many at once, every size of screen ----
{
  const { context, page, errors } = await open({ live: true }); await E(page, () => LFUI.H.page('shop')); await sleep(600);
  const drop = (n, o = {}) => E(page, ([n, o]) => { window.__end = 0; LFUI.credits.drop(n, Object.assign({ chip: document.querySelector('#resbar [data-coin]'), base: 1000, seed: 3, done: () => { window.__end++; } }, o)); }, [n, o]);
  const time = async tap => { const t = Date.now(); await drop(30); if (tap) { await sleep(500); await page.touchscreen.tap(200, 500); } await until(page, () => window.__end, 15000); return (Date.now() - t) / 1000; };
  const slow = await time(false), fast = await time(true); check('thirty take about five seconds; a tap hurries them', slow > 3.8 && slow < 6.5 && fast < slow * 0.72, { slow, fast });
  await E(page, () => { LFUI.credits.hold = true; }); await drop(30); await on(page, 'rest'); await page.touchscreen.tap(200, 500); check('a tap on the heap takes it', (await now(page, '#resbar [data-coin]')).phase === 'fly'); await on(page, 'none'); check('done is told once', await E(page, () => window.__end) === 1);
  await sleep(400); await E(page, () => { document.querySelector('#resbar [data-coin] b').textContent = '1,000'; }); await drop(30); await E(page, () => LFUI.credits.step(0.4)); await page.touchscreen.tap(200, 500); const one = await E(page, () => !!LFUI.credits.cur && LFUI.credits.cur.speed > 1);
  await page.touchscreen.tap(200, 500); const two = await E(page, () => [!!LFUI.credits.cur, window.__end, document.querySelector('#resbar [data-coin] b').textContent]);
  check('quick taps: the first hurries them, the next skips the rest, with your balance right at once', one && !two[0] && two[1] === 1 && two[2] === '1,030', [one, two]);
  await drop(30); await E(page, () => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); check('the app put away meanwhile: they are yours', await E(page, () => window.__end === 1 && !LFUI.credits.cur)); await E(page, () => { delete document.hidden; });
  await drop(1200); const many = await E(page, () => LFUI.credits.cur.m); await on(page, 'rest'); check('1,200 are a hundred plates, each a few', many === 100); await on(page, 'none');
  await sleep(300); const idle = await E(page, () => { const c = LFUI.creditsGL.canvas; return { wh: c.width * c.height, on: c.isConnected, err: LFUI.creditsGL.info().err }; }); check('afterwards its picture is let go (the phone\'s memory)', idle.wh === 1 && !idle.on && !idle.err, idle);
  const over = [];
  for (const [w, h] of [[320, 568], [375, 667], [402, 874], [440, 956], [768, 1024]]) {
    await page.setViewportSize({ width: w, height: h }); await sleep(150);
    for (const n of [1, 5, 30, 100]) for (let seed = 1; seed < 4; seed++) { await drop(n, { seed }); await on(page, 'rest');
      const r = await E(page, () => { const G = LFUI.creditsGL; let x0 = 1e9, x1 = -1e9, y1 = -1e9; for (const B of LFUI.credits.cur.heap.bodies) { B.turn(); const R = B.R; for (let k = 0; k < 8; k++) { const x = k & 1 ? 0.5 : -0.5, y = k & 2 ? 0.0425 : -0.0425, z = k & 4 ? 0.2545 : -0.2545, p = G.at(B.p[0] + R[0] * x + R[1] * y + R[2] * z, B.p[1] + R[3] * x + R[4] * y + R[5] * z, B.p[2] + R[6] * x + R[7] * y + R[8] * z); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); } } return { l: Math.round(x0), r: Math.round(innerWidth - x1), b: Math.round(innerHeight - y1) }; });
      if (r.l < -10 || r.r < -10 || r.b < 60) over.push([w, n, seed, r]); await E(page, () => LFUI.credits.cur.finish()); }
  }
  check('the heap stays on every screen', !over.length, over); check('no errors', !errors.length, errors); await context.close();
}

// ---- 7. where it can't be shown, or not well ----
{
  const { context, page, errors } = await open({ live: true }); await E(page, () => LFUI.H.page('shop')); await sleep(600);
  const r = await E(page, () => new Promise(done => { const raf = window.requestAnimationFrame; let t = performance.now(); window.requestAnimationFrame = f => raf.call(window, () => f(t += 400));   // (a phone that takes 0.4 s over each picture)
    LFUI.credits.drop(30, { chip: document.querySelector('#resbar [data-coin]'), base: 1000, done: () => { window.requestAnimationFrame = raf; done({ t: +LFUI.credits.tired, can: LFUI.credits.can(), chip: document.querySelector('#resbar [data-coin] b').textContent }); } }); }));
  check('a phone that can\'t keep up: yours at once, and the small ones from then on', r.t === 1 && !r.can && r.chip === '1,030' && !errors.length, r); await context.close();
}
for (const [name, o] of [['a phone set to less motion', { reduce: true }], ['a phone that can\'t draw it', { nogl: true }]]) {
  const { context, page, errors } = await open({ ...o, live: true }); await E(page, () => LFUI.daily.open()); await sleep(900); await page.click('[data-daily]'); const ok = await until(page, () => document.querySelector('#resbar [data-coin] b').textContent === '1,040', 6000);
  check(`${name}: paid all the same, without it`, ok && !(await E(page, () => !!LFUI.credits.cur || LFUI.credits.can())) && !errors.length, errors); await context.close();
}
// ---- 8. what you hear: the owner's click, made into many ----
{
  const { context, page, errors } = await open(); await page.touchscreen.tap(200, 60); await until(page, () => LFUI.H.audio());
  const early = await E(page, () => { const b = LFUI.H.buf, n = { starts: 0 }, ac = LFUI.H.audio().ac, f = ac.createBufferSource; ac.createBufferSource = function () { n.starts++; return f.call(ac); }; LFUI.H.buf = () => null; LFUI.credits.drop(5, { chip: null, base: 0, seed: 3 }); LFUI.credits.step(2); LFUI.credits.cur.finish(); LFUI.H.buf = b; ac.createBufferSource = f; return n.starts; });
  check('the recording not there yet: they fall all the same, in silence', early === 0, early);
  check('it is got ready by itself', await until(page, () => LFUI.H.buf('credit')));
  const kit = await E(page, () => { const S = LFUI.credits.sounds(LFUI.H.audio()), bad = [], n = {}; for (const [k, L] of Object.entries(S.kit)) { n[k] = L.length; L.forEach((b, i) => { const d = b.getChannelData(0), sr = b.sampleRate; let top = 0, end = 0, on = -1; for (const v of d) top = Math.max(top, Math.abs(v)); d.forEach((v, j) => { if (on < 0 && Math.abs(v) > top * 0.1) on = j / sr; if (Math.abs(v) > top * 0.1) end = j / sr; }); if (top < 0.3 || on > 0.006 || end > 0.2) bad.push([k, i, +top.toFixed(2), +on.toFixed(4), +end.toFixed(3)]); }); } return { n, bad }; });
  check('23 hits are cut out of it: each starts at once, and is over quickly (no long ring)', kit.n.metal === 12 && kit.n.floor === 4 && kit.n.tick === 6 && kit.n.slam === 1 && !kit.bad.length, kit);
  const ring = await E(page, () => { const S = LFUI.credits.sounds(LFUI.H.audio()), rms = (d, a, b) => { let s = 0; for (let i = a; i < b; i++) s += d[i] * d[i]; return Math.sqrt(s / (b - a)); }, out = S.kit.metal.concat(S.kit.floor).map(b => { const d = b.getChannelData(0), sr = b.sampleRate; return 20 * Math.log10(rms(d, Math.round(sr * 0.13), Math.round(sr * 0.17)) / rms(d, 0, Math.round(sr * 0.02))); }).sort((a, b) => a - b), R = S.room; return { mid: +out[out.length >> 1].toFixed(1), s: +Math.min(...S.kit.metal.map(b => b.duration)).toFixed(2), room: R && R.buffer.numberOfChannels, wet: S.wet.gain.value }; });
  check('...but it rings: still there 0.15 s on, not a dud (the owner, 2026-12-21), with a touch of room round it', ring.mid > -34 && ring.mid < -16 && ring.s > 0.2 && ring.room === 2 && ring.wet > 0 && ring.wet < 2, ring);
  const notes = await E(page, () => { const S = LFUI.credits.sounds(LFUI.H.audio()), out = []; for (const [k, L] of Object.entries(S.kit)) L.forEach((b, i) => { const d = b.getChannelData(0), sr = b.sampleRate, n = Math.min(d.length, Math.round(sr * 0.06)); let best = 0, at = 0; for (let f = 2000; f < 3800; f += 10) { const w = 2 * Math.PI * f / sr; let x = 0, y = 0; for (let j = 0; j < n; j++) { x += d[j] * Math.cos(w * j); y += d[j] * Math.sin(w * j); } const p = x * x + y * y; if (p > best) { best = p; at = f; } } out.push(at); }); return out; });
  check('every one of them rings on the same note (the credits are all the same metal)', Math.max(...notes) / Math.min(...notes) < 1.04, { low: Math.min(...notes), high: Math.max(...notes) });
  const heard = n => E(page, n => {                             // every sound a fall starts: which of them, how fast, how loud, when, and how long it goes on
    const A = LFUI.H.audio(), S = LFUI.credits.sounds(A), name = new Map(), L = [], f = A.ac.createBufferSource; let now = 0; for (const [k, set] of Object.entries(S.kit)) set.forEach((b, i) => name.set(b, k + i));
    A.ac.createBufferSource = function () { const s = f.call(A.ac), go = s.start, to = s.connect; let g = null; s.connect = function (x) { g = x; if (x.frequency && x.connect) { const c = x.connect; x.connect = function (y) { if (y.gain) g = y; return c.apply(x, arguments); }; } return to.apply(s, arguments); }; s.start = (...a) => { L.push({ k: name.get(s.buffer) || '?', rate: s.playbackRate.value, vol: g.gain.value, at: now + (a[0] ? Math.max(0, a[0] - A.ac.currentTime) : 0), len: s.buffer.duration }); S.live = 0; S.last = -1; return go.apply(s, a); }; return s; };   // (its clock is stopped, so nothing it starts is ever over: let as many sound as it likes)
    LFUI.credits.drop(n, { chip: null, base: 0, seed: 3 }); for (let i = 0; i < 900 && LFUI.credits.cur.phase === 'fall'; i++) { now = i / 60; LFUI.credits.step(1 / 60); } delete A.ac.createBufferSource; LFUI.credits.cur.finish(); return L;
  }, n);
  const L = await heard(30), kinds = new Set(L.map(l => l.k)), again = L.filter((l, i) => i && l.k === L[i - 1].k).length, body = L.filter(l => l.k !== 'slam0');
  check('thirty credits: all of them heard, and more over them, only from that recording', L.length > 45 && !kinds.has('?'), { heard: L.length });
  check('never the same one twice running, and many different ones', !again && kinds.size >= 16, { again, kinds: kinds.size });
  check('none is played higher or lower than another', L.every(l => l.rate === 1));
  const vols = body.map(l => l.vol).sort((a, b) => a - b), q = p => vols[Math.floor(p * (vols.length - 1))]; check('some land hard and some softly', q(0.9) > q(0.1) * 3, { soft: +q(0.1).toFixed(3), hard: +q(0.9).toFixed(3) });
  const over = body.filter(l => body.some(m => m !== l && m.at <= l.at && m.at + m.len > l.at)).length; check('most of them start while another still sounds', over > body.length * 0.7, { over, of: body.length });
  check('the last one slams, once', L.filter(l => l.k === 'slam0').length === 1 && !(await heard(1)).some(l => l.k === 'slam0'));
  await E(page, () => LFUI.H.page('shop')); await sleep(700);
  const all = await E(page, () => {                            // the whole of it, from the first one falling to the last one in your balance: is anything but their recording in it?
    const C = LFUI.credits, A = LFUI.H.audio(), S = C.sounds(A), kit = new Set(Object.values(S.kit).flat()), T = { notes: 0, fall: 0, home: 0 }, o = A.ac.createOscillator, f = A.ac.createBufferSource;
    A.ac.createOscillator = function () { T.notes++; return o.call(A.ac); }; A.ac.createBufferSource = function () { const s = f.call(A.ac), go = s.start; s.start = (...a) => { if (kit.has(s.buffer)) T[C.cur && C.cur.phase === 'fly' ? 'home' : 'fall']++; S.live = 0; return go.apply(s, a); }; return s; };
    C.drop(30, { chip: document.querySelector('#resbar [data-coin]'), base: 0, seed: 3 }); for (let i = 0; i < 1500 && C.cur; i++) C.step(1 / 60); delete A.ac.createOscillator; delete A.ac.createBufferSource; return T;
  });
  check('from the first falling to the last in your balance, no made-up notes: only the recording', all.notes === 0 && all.fall > 30 && all.home > 0, all);
  await E(page, () => LFUI.H.setMuted(true)); const mute = await E(page, () => { LFUI.credits.drop(5, { chip: null, base: 0, seed: 3 }); LFUI.credits.step(2); LFUI.credits.cur.finish(); return LFUI.H.audio(); }); check('sound off: not a sound', mute === null); check('no errors', !errors.length, errors); await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
