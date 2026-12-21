// Headless checks for Quantum Tide, the ocean of spray paint the Quantum Graffiti arena floats over (tools/arena3d/quantum-graffiti-void.mjs:
// QuantumGraffitiVoid): only a deck with a tide has one; nothing of it is ever drawn over the board or its walls, whatever it is set to; it
// moves without a jump, even where its clocks start over; nothing flashes, and it stays dark; every setting works, is kept in its range and is
// kept on the device; labs saved over the old concrete move over to it; and what it had on the graphics chip goes with the arena.
// Chrome's headless shell, no windows. Usage: node tests/quantum-tide.test.mjs [screenshotDir]
//   Drawn on the Mac's graphics chip (a few seconds; in software it takes minutes: SOFT=1).
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };

// ---------- the kit: which arenas have it ----------
require(path.join(ROOT, 'js/arena-kit.js'));
const K = globalThis.LFArenaKit, D = K.CATALOG.decks;
check('one deck has the ocean, and the Quantum Graffiti arena stands over it', Object.keys(D).filter(k => D[k].tide).join() === 'quantum-void' && Object.keys(K.THEMES).filter(t => K.resolve(K.preset(t)).deck.tide).join() === 'graffiti');
const whole = K.validate(K.preset('graffiti')).config, old = o => K.validate(Object.assign({}, whole, { v: 2, deck: 'yard-concrete', walls: 'dark-panels' }, o)).config;
check('a lab saved with that arena before the ocean came is over it now', old().deck === 'quantum-void' && old().walls === 'none' && old().v === K.VERSION, old());
check('...but only that one: another floor in the yard, or the yard picked since, stays', old({ floor: 'lab-tile' }).deck === 'yard-concrete' && old({ v: 3 }).deck === 'yard-concrete');
check('its floor, its tape, its pipes and its lights are what they were', (g => [g.floor, g.markings, g.railing.style, g.lights, g.curb].join() === 'quantum-graffiti,spray-tape,pipe-rail,spray,black-steel')(whole));

// ---------- in a battle ----------
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: process.platform === 'darwin' && !process.env.SOFT ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : [] });
const open = async (o = {}, query = '?a3&dev=1') => {
  const context = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, ...o }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::/.test(m.text())) errors.push(m.text().slice(0, 600)); });
  await page.addInitScript(own => { localStorage.setItem('lf.online.url', 'off'); if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })); }, { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 });
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + query); await page.waitForFunction(() => window.LF && LF.G, null, { timeout: 90000 });
  await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => LF.arena3d().on && LF.arenaKit().built, null, { timeout: 90000 });
  // the arena, then the tide stepped by hand: ST.go(seconds), ST.shot() -> the 3D canvas's own pixels, ST.off() -> the same with no tide
  await page.evaluate(async () => {
    window.H0 = LF.H; await LF.arenaSet(LFArenaKit.preset('graffiti')); LF.step(0.1);
    const R = LFArena3D.room.dbg.R, T = () => LFArena3D.room.dbg.ROOM.tide, w = 393, h = 852, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
    window.ST = {
      T, go(s) { for (let i = 0; i < s * 20; i++) T().update(0.05); },
      shot() { const u = T().update; T().update = () => {}; try { LF.pixels(0, 0, 1, 1); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.drawImage(R.domElement, 0, 0, w, h); } finally { T().update = u; } return g.getImageData(0, 0, w, h).data.slice(); },
      off() { T().group.visible = false; try { return this.shot(); } finally { T().group.visible = true; } },
      // the screen's shape of the board with its walls, as the battle's camera sees it on the floor's plane
      inside: (() => { const E = 11, P = [[-E, -E], [400 + E, -E], [400 + E, LF.H + E], [-E, LF.H + E]].map(([x, y]) => LF.cam.project(x, y)); return (x, y) => { let s = 0; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; s += (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x) > 0 ? 1 : -1; } return Math.abs(s) === 4; }; })()
    };
    ST.mask = new Uint8Array(w * h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) ST.mask[i] = ST.inside(x + 0.5, y + 0.5) ? 1 : 0;
    ST.diff = (a, b, over = 0) => { const n = [0, 0]; for (let i = 0; i < ST.mask.length; i++) if (Math.max(Math.abs(a[i * 4] - b[i * 4]), Math.abs(a[i * 4 + 1] - b[i * 4 + 1]), Math.abs(a[i * 4 + 2] - b[i * 4 + 2]), Math.abs(a[i * 4 + 3] - b[i * 4 + 3])) > over) n[ST.mask[i]]++; return n; };   // [how many pixels differ round the arena, how many in it]
    ST.lum = a => { let s = 0, n = 0, top = 0; for (let i = 0; i < ST.mask.length; i++) if (!ST.mask[i]) { const v = (a[i * 4] * 0.3 + a[i * 4 + 1] * 0.6 + a[i * 4 + 2] * 0.1) / 255; s += v; n++; if (v > 0.75) top++; } return [s / n, top / n]; };
  });
  return { context, page, errors };
};
const { page, errors } = await open(), E = (f, a) => page.evaluate(f, a);

const a = await E(() => ({ on: LFArena3D.tide.on, name: ST.T().constructor.name, n: ST.T().n, stats: LFArena3D.room.info().stats, H: [LF.H, H0], deck: LFArena3D.room.dbg.ROOM.live.children.filter(c => c.name === 'deck').length }));
check('the arena is built over the ocean, within the budget of a room, and the board is as long as in any other', a.on && a.n > 5000 && a.stats.calls <= 48 && a.stats.tris <= 90000 && a.H[0] === a.H[1], a);
const over = await E(() => { const r = []; for (const s of [0, 3, 8, 15]) { ST.go(s); r.push(ST.diff(ST.shot(), ST.off())); } return r; });
check('it is all round the arena, and not one pixel of the board or its walls is any different for it', over.every(([out, inn]) => inn === 0 && out > 15000), over);
const wild = await E(() => { const T = LFArena3D.tide; T.set({ density: 2.5, size: 2.5, amplitude: 2.5, turbulence: 2.5, depth: 40, glow: 2.5, opacity: 1.5 }); const r = []; for (const s of [0, 4, 6]) { ST.go(s); r.push(ST.diff(ST.shot(), ST.off())); } T.reset(); return r; });
check('...not even with every setting at its most and the waves right under it', wild.every(([out, inn]) => inn === 0 && out > 15000), wild);

// ---------- how it moves ----------
const m = await E(() => { const f = [ST.shot()]; for (let i = 0; i < 24; i++) { ST.T().update(1 / 30); f.push(ST.shot()); } const L = f.map(ST.lum), step = L.slice(1).map((v, i) => Math.abs(v[0] - L[i][0]) / L[i][0]); ST.go(2); return { lum: L[0][0], top: Math.max(...L.map(l => l[1])), step: Math.max(...step), far: ST.diff(f[0], ST.shot(), 12)[0] }; });
check('it moves', m.far > 5000, m);
check('nothing flashes: from one frame to the next its light changes by less than 3%', m.step < 0.03, m);
check('it stays dark: most of it black, hardly any of it bright', m.lum > 0.01 && m.lum < 0.2 && m.top < 0.03, m);
const wrap = await E(() => {             // each clock put just before it starts over, then a moment on: no more than any other moment changes
  const T = ST.T(), P = T.phase, step = () => { const x = ST.shot(); T.update(1 / 60); return ST.diff(x, ST.shot(), 24)[0]; }, plain = [step(), step(), step()], r = {};
  T.lives = 64 - 1e-4; T.update(0); r.lives = step(); r.livesOver = T.lives < 1; T.beat = Math.PI * 40 - 1e-3; T.update(0); r.beat = step(); r.beatOver = T.beat < 1;
  for (let i = 0; i < P.length; i++) P[i] = i % 2 ? 1e-4 : Math.PI * 2 - 1e-4; r.phases = step();
  return { plain: Math.max(...plain), ...r };
});
check('it never starts over: where a clock comes round there is no jump', wrap.livesOver && wrap.beatOver && ['lives', 'beat', 'phases'].every(k => wrap[k] < wrap.plain * 2.5 + 150), wrap);

// ---------- its settings ----------
const s = await E(() => {
  const T = LFArena3D.tide, base = ST.shot(), P = T.PARAMS, r = { names: Object.keys(P).join(), dead: [] };
  for (const k of Object.keys(P)) {
    if (k === 'palette') T.set({ palette: ['#00ff00', '#00ff00', '#00ff00', '#00ff00', '#00ff00'] }); else T.set({ [k]: P[k].v[k === 'darkness' ? 1 : 2] });
    if (k === 'speed' || k === 'pulse') { const n = () => { const x = ST.T().phase[9] + ST.T().beat; ST.T().update(0.01); return ST.T().phase[9] + ST.T().beat - x; }, fast = n(); T.reset(); if (!(fast > n() * 1.3)) r.dead.push(k); }
    else { const now = ST.shot(); if (ST.diff(base, now, 6)[0] < 800) r.dead.push(k); if (k === 'palette') { let bad = 0; for (let i = 0; i < ST.mask.length; i++) if (!ST.mask[i] && now[i * 4] > now[i * 4 + 1] + 12) bad++; r.green = bad; } }
    T.reset();
  }
  r.back = ST.diff(base, ST.shot(), 40)[0];
  T.set({ density: 99, size: -3, speed: 'x', palette: ['red'], nonsense: 4 }); r.held = [T.values.density, T.values.size, T.values.speed, T.values.palette[0], 'nonsense' in T.values]; r.kept = JSON.parse(localStorage.getItem('lf.tide')); T.reset(); r.gone = localStorage.getItem('lf.tide');
  T.set({ amplitude: 1.7 }); return r;
});
check('density, size, amplitude, frequency, speed, turbulence, glow, pulsation, darkness, depth, opacity and the colours can all be set, and each does something', s.names === 'density,size,amplitude,frequency,speed,turbulence,glow,pulse,darkness,depth,opacity,palette' && !s.dead.length, s);
check('what is out of range or no such setting is held off', s.held.join() === '2.5,0.4,1,#17d9f2,false' && s.gone === null, s);
await E(async () => { await LF.arenaSet(LFArenaKit.preset('lab')); }); const none = await E(() => ({ on: LFArena3D.tide.on, left: LFArena3D.room.dbg.ROOM.live.children.filter(c => /tide|void/.test(c.name)).length }));
check('another arena has none of it, and it is let go', !none.on && !none.left, none);
const again = await E(async () => {
  await LF.arenaSet(LFArenaKit.preset('graffiti')); LF.step(0.1); const T = ST.T(), all = [T.geo, ...T.nets, ...T.group.children.map(m => m.material)], gone = new Set(); for (const x of all) x.addEventListener('dispose', () => gone.add(x));
  await LF.arenaSet(Object.assign(LFArenaKit.preset('graffiti'), { floor: 'lab-tile' })); LF.step(0.1); const kept = ST.T() === T && !gone.size;
  await LF.arenaSet(LFArenaKit.preset('lab')); LF.step(0.1); const n = [all.length, gone.size]; await LF.arenaSet(LFArenaKit.preset('graffiti')); LF.step(0.1); return { kept, n, amp: LFArena3D.tide.values.amplitude };
});
check('it is kept while the arena is only changed, all of it leaves the graphics chip with the void, and what was set is still set after', again.kept && again.n[0] === again.n[1] && again.n[0] > 6 && again.amp === 1.7, again);

// ---------- the developer's panel ----------
await E(() => { LFArena3D.tide.reset(); LFArenaKit.setHome(LFArenaKit.preset('lab')); return LF.arenaSet(LFArenaKit.preset('lab')); });
await E(() => { LF.showScr('home'); LFUI.dev.open(); }); await page.click('[data-a="tide"]'); await page.waitForSelector('#tideSet', { timeout: 30000 });
const p = await E(() => { const el = document.querySelector('#tideSet'), q = el.getBoundingClientRect(), i = el.querySelector('[data-k="glow"]'); i.value = 2; i.dispatchEvent(new Event('input', { bubbles: true })); return { rows: el.querySelectorAll('[type=range]').length, cols: el.querySelectorAll('[type=color]').length, fits: q.left >= 0 && q.right <= innerWidth && q.top >= 0 && q.bottom <= innerHeight, over: el.scrollWidth <= el.clientWidth, glow: LFArena3D.tide.values.glow, out: el.querySelector('[data-o="glow"]').textContent, on: LFArena3D.tide.on, scr: LF.scr, home: LFArenaKit.home().floor }; });
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'tide-panel.png') });
check('DEV → Quantum Tide: a slider for each setting and five colours over the live arena, your own lab left alone', p.rows === 11 && p.cols === 5 && p.fits && p.over && p.glow === 2 && p.out === '2.00' && p.on && p.scr === 'arena' && p.home === 'lab-tile', p);
await page.click('#tideSet [data-a="reset"]'); const back = await E(() => [LFArena3D.tide.values.glow, document.querySelector('#tideSet [data-k="glow"]').value]); await page.click('#tideSet [data-a="x"]');
await page.waitForFunction(() => !document.querySelector('#tideSet') && !LFArena3D.tide.on, null, { timeout: 30000 }).catch(() => {});
check('Reset puts it back, and closing it puts your own lab back', back.join() === '1,1' && await E(() => !document.querySelector('#tideSet') && !LFArena3D.tide.on && LFArena3D.room.dbg.ROOM.spec.floor.id === 'lab-tile'), back);
check('no errors', !errors.length, errors);

// ---------- less motion ----------
const calm = await open({ reducedMotion: 'reduce' }, '?a3'); const slow = await calm.page.evaluate(() => ST.T().calm);
check('with reduced motion the sea is a slow one', slow > 0 && slow < 0.5, slow);
if (SHOTS) await calm.page.screenshot({ path: path.join(SHOTS, 'tide.png') });
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
