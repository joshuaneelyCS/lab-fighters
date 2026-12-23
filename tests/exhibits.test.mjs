// Headless checks for your lab clearances (js/ui/exhibits.js, LF_CONFIG.labs and .exhibits; their 3D: tools/arena3d/cases/):
// it opens from the flask on Home and from DEV with your next clearance in view, the liquid rises to your Chemical X and settles, each
// tank says its clearance and shows its cards, the hand plays catch loop after loop (the bomb: off the wall, flat on the front glass, the floor and
// back), dragging over the tanks scrolls them with the pipe, what is off the screen stands still, and Back leaves nothing behind.
// Chrome's headless shell with the GPU on, no windows. Usage: node tests/exhibits.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const { chromium } = require(PW);
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function game(viewport, o = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (/exhibits/.test(m.text()) || m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (o.q == null ? '?dev=1' : o.q)); await page.waitForFunction(() => window.LF && window.LF.G && window.LFUI && LFUI.H);
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.rp = LFProgress.pro.best = 160; if (!LFUI.exhibits.on) LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  return { context, page, errors, cdp };
}
const ready = page => page.waitForFunction(() => LFUI.exhibits.info && LFUI.exhibits.info.ready, null, { timeout: 30000 });
const info = page => page.evaluate(() => { const i = LFUI.exhibits.info; return i && { level: i.level, scroll: i.scroll, L: i.layout, cases: i.gl.cases, frames: i.gl.frames, calls: i.gl.calls }; });
const box = (page, q) => page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom }; }, q);
async function drag(t, x, y0, y1, ms = 260) {   // a finger, slowly enough that nothing glides on after it
  const at = y => [{ x, y }]; await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(y0) });
  for (let i = 1; i <= 16; i++) { await sleep(ms / 16); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(y0 + (y1 - y0) * i / 16) }); }
  await sleep(120); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(250);
}
// the colour of the page's own 3D at a spot (CSS px down the column): drawn again then and there, as it is not kept between frames
const colour = (page, x, y) => page.evaluate(([x, y]) => { const i = LFUI.exhibits.info, c = document.querySelector('.xb-gl'), k = c.width / i.layout.w, o = document.createElement('canvas'); o.width = o.height = 1;
  i.stage.draw({ now: performance.now(), top: 0, bottom: i.layout.h, level: i.layout.along(i.level), hold: true }); o.getContext('2d').drawImage(c, x * k, y * k, 1, 1, 0, 0, 1, 1); return [...o.getContext('2d').getImageData(0, 0, 1, 1).data]; }, [x, y]);

// the first part by itself (it watches the clock), then the others side by side
async function whole() {
  const t = await game({ width: 440, height: 800 }), { page, errors } = t;
  await page.tap('#devBtn'); await sleep(260);
  // how the liquid goes, frame by frame, from before it opens
  await page.evaluate(() => { window.LV = []; const f = now => { const i = LFUI.exhibits.info; if (i && i.ready) { const s = document.querySelector('.xb-now').style.transform.match(/([\d.]+)px, ([\d.]+)px/); LV.push([now, i.level, s ? [+s[1], +s[2]] : [0, 0], +document.querySelector('.xb-now b').textContent]); } requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await page.tap('[data-a="exhibits"]'); await ready(page);
  const a = await info(page), v = await box(page, '.xb-view'), L = a.L;
  check('DEV → Clearances opens it, your next one (the first) at the bottom', Math.abs(a.scroll + L.V - L.h) < 1 && L.h > L.V + 200, { scroll: a.scroll, see: L.V, of: L.h });
  const names = await page.evaluate(() => [...document.querySelectorAll('.xb-name')].map(e => [e.textContent, e.getBoundingClientRect().top]));
  check('Chain Reaction, Ricochet, High Voltage, Quantum and on to Construct X, from the bottom up', names.length === 9 && names.map(n => n[0]).join() === await page.evaluate(() => LFLabs.list().slice(1).map(l => l.name).join()) && names[8][0] === 'Construct X' && names.every((n, i) => !i || n[1] < names[i - 1][1]), names);
  const c0 = L.cases[0]; check('Chain Reaction is all in view', c0.y >= a.scroll && c0.y + c0.h <= a.scroll + L.V);
  check('the tanks are low and wide, straight above each other, with room between them for the rewards', L.cases.every(c => c.x === c0.x && c.w === c0.w && c.h < c.w * 0.6 && c.h < L.V * 0.36) && L.cases.every((c, i) => !i || L.cases[i - 1].y - c.y - c.h > 120), { w: c0.w, h: c0.h, view: L.V });
  const pipe = await page.evaluate(() => { const L = LFUI.exhibits.info.layout, end = L.along(L.top), o = { down: 0, jump: 0, out: 0, bends: 0, off: 0, through: 0, feet: LFLabs.list().slice(1).map(l => L.marks[l.min]) }; let last = L.spot(0), way = 0; for (let q = 1; q <= end; q += 1) { const p = L.spot(q), d = p[0] - last[0]; o.down = Math.max(o.down, p[1] - last[1]); const j = Math.hypot(d, p[1] - last[1]); if (j > 1.05) { o.through++; if (Math.abs(j - L.cases[0].h * 0.95) > 2) o.jump = Math.max(o.jump, j); } if (p[0] < L.r || p[0] > L.w - L.r) o.out++; if (Math.abs(d) > 0.5 && Math.sign(d) !== way) { o.bends++; way = Math.sign(d); } last = p; } for (const [v, m] of Object.entries(L.marks)) { const p = L.spot(L.along(+v)); o.off = Math.max(o.off, Math.hypot(p[0] - m[0], p[1] - m[1])); if (Math.abs(L.of(L.along(+v)) - v) > 1e-6) o.off = 99; } return o; });
  check('one pipe winds up into each tank and out of its roof, never down, never broken, and every mark stands on it', pipe.down < 0.01 && !pipe.jump && pipe.through === 8 && !pipe.out && pipe.bends >= 18 && pipe.off < 1 && pipe.feet.every((m, i) => Math.abs(m[1] - L.cases[i].y - L.cases[i].h) < 0.01 && (m[0] > L.W / 2) === L.cases[i].right), pipe);
  const back = await box(page, '.xb-back'); check('the way back is at hand: top left, over 44 px', back.x < 40 && back.y < 70 && back.w >= 44 && back.h >= 44, back);
  await sleep(4600);
  const lv = await page.evaluate(() => LV), up = lv.filter(p => p[1] < 157), most = Math.max(...lv.map(p => p[1])), end = lv.slice(-20);
  check('the liquid starts at nothing and rises without a step back', lv[0][1] < 1 && up.length > 40 && up.every((p, i) => !i || p[1] >= up[i - 1][1] - 1e-6), { first: lv[0][1], frames: up.length });
  check('it goes a little past 160, then settles there', most > 161 && most < 176 && end.every(p => Math.abs(p[1] - 160) < 0.15 && p[3] === 160), { most: most.toFixed(2), end: end[0][1].toFixed(3) });
  const big = lv.reduce((m, p, i) => i ? Math.max(m, Math.abs(p[1] - lv[i - 1][1]) / Math.max(1, p[0] - lv[i - 1][0])) : 0, 0);
  check('never faster than liquid', big < 0.25, big.toFixed(3) + ' a ms');
  const spots = await page.evaluate(() => { const L = LFUI.exhibits.info.layout, q = L.along(160); return [L.spot(q - 26), L.spot(q + 26), L.spot(q)]; });
  const under = await colour(page, ...spots[0]), over = await colour(page, ...spots[1]);
  check('violet behind the surface, clear glass ahead of it', under[2] > 150 && under[0] > 70 && under[1] < 125 && over[3] < 190 && over[0] < 120, { under, over });
  const tick = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.xb-tick')].map(e => [e.dataset.v, [parseFloat(e.style.left), parseFloat(e.style.top)]])));
  check('the callout stands where the liquid ends: two fifths of the way from 150 to 175', Math.hypot(end[19][2][0] - spots[2][0], end[19][2][1] - spots[2][1]) < 1.5 && await page.evaluate(() => { const L = LFUI.exhibits.info.layout; return Math.abs((L.along(160) - L.along(150)) / (L.along(175) - L.along(150)) - 0.4) < 1e-6; }), [end[19][2], spots[2]]);
  const labs = await page.evaluate(() => ({ labs: LFLabs.list().map(l => [l.n, l.min, l.cards]), names: Object.fromEntries(Object.entries(LF.CARDS || LFUI.H.CARDS).map(([k, c]) => [k, c.name])), doors: [...document.querySelectorAll('.xb-tick.door')].map(e => +e.textContent), clr: [...document.querySelectorAll('.xb-clr')].map(e => { const r = e.getBoundingClientRect(); return { t: e.querySelector('b').textContent, aria: e.getAttribute('aria-label'), cards: e.querySelectorAll('.card-ic').length, pay: e.querySelector('.pay') ? e.querySelector('.pay').textContent : '', open: e.classList.contains('open'), far: e.classList.contains('far'), x: r.left, r: r.right }; }), head: document.querySelector('.xb-top h1').textContent, rate: document.querySelector('.xb-rate').getAttribute('aria-label') }));
  check('each clearance\'s mark is on the plate of its tank, where the pipe goes in', labs.doors.join() === labs.labs.slice(1).map(l => l[1]).join() && labs.doors.length === 9 && L.cases.every((c, i) => { const t = tick[labs.doors[i]]; return t[1] > c.y + c.h * 0.8 && t[1] < c.y + c.h && (t[0] > L.W / 2) === c.right; }), [labs.doors, labs.doors.map(d => tick[d]), L.cases.map(c => c.y)]);
  check('each tank says its clearance, shows the cards it opens (MORE SOON where there is nothing yet) and the credits it pays', labs.clr.every((c, i) => c.t === `Clearance ${i + 2}` && c.cards === (i === 8 ? 1 : labs.labs[i + 1][2].length || +!c.aria.includes(' robot')) && labs.labs[i + 1][2].every(k => c.aria.includes(labs.names[k])) && c.pay === (i === 8 ? '' : '150') && Math.abs(c.x - c0.x) < 1 && c.r <= c0.x + c0.w + 1), labs.clr);
  check('none is open yet, the later ones dimmed; the header says where you are', labs.clr.every((c, i) => !c.open && c.far === i > 0) && labs.head === 'Clearance 1' && labs.rate === '160 Chemical X', [labs.head, labs.rate]);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'bottom.png') });

  // ---- the loop, as it runs ----
  await page.evaluate(() => { const ex = LFUI.exhibits.info.stage.units[0].ex, at = ex.at; window.RUN = []; ex.at = q => { const s = at(q); RUN.push([performance.now(), q, s.ball.x, s.ball.y, s.ball.z, s.held, s.on]); return s; }; });
  await sleep(14500);
  const run = await page.evaluate(() => RUN.splice(0)); let seams = 0, jump = 0, stall = 0, throws = 0, catches = 0; const way = [], LOOP = await page.evaluate(() => LFUI.exhibits.info.stage.units[0].ex.loop);
  for (let i = 1; i < run.length; i++) {
    const p = run[i - 1], q = run[i], dt = (q[1] - p[1] + LOOP) % LOOP; if (q[1] < p[1]) { seams++; jump = Math.max(jump, Math.hypot(q[2] - p[2], q[3] - p[3], q[4] - p[4])); }
    if (dt > 0.1 || dt === 0) stall++; if (p[5] && !q[5]) throws++; if (!p[5] && q[5]) catches++; if (q[6] && q[6] !== p[6]) way.push(q[6]);
  }
  check('two loops and more, without a stop', seams >= 2 && throws >= 2 && catches >= 2 && stall === 0, { frames: run.length, seams, throws, catches, stall });
  check('every throw goes the long way round: the wall, the front glass, the floor, the hand', way.length >= 7 && way.every((w, i) => !i || w === { hand: 'wall', wall: 'glass', glass: 'floor', floor: 'hand' }[way[i - 1]]), way);
  check('no jump where the loop comes round', jump < 0.9, jump.toFixed(3) + ' of the case\'s 100');

  // ---- the loop, looked at moment by moment ----
  const m = await page.evaluate(() => {
    const U = LFUI.exhibits.info.stage.units[0], X = U.ex, S = U.stage, T = X.marks, C = T.catch, o = { r: X.r * X.k, floor: S.floor, roof: S.roof, gap: 9, shutGap: -9, lo: 1e9, hi: -1e9, zlo: 1e9, zhi: -1e9, top: 0, ball: [1e9, -1e9, 1e9, -1e9, -1e9, 1e9], sq: {}, wide: {}, front: 1e9, wall: -1e9, low: 1e9, step: 0, slide: [], up: 0 }; let last = null;
    for (let t = 0; t < X.loop; t += 0.01) {
      const s = X.at(t), b = { x: s.ball.x, y: s.ball.y, z: s.ball.z }, on = s.on, sq = s.squash, wide = s.wide, g = X.gaps(t), w = X.reach(t), k = X.skin(t);
      o.gap = Math.min(o.gap, ...g); if (t > C + 0.5 && t < C + 1.0) o.shutGap = Math.max(o.shutGap, Math.min(g[0], g[1], g[2]));
      o.lo = Math.min(o.lo, w[0]); o.hi = Math.max(o.hi, w[1]); o.zlo = Math.min(o.zlo, w[2]); o.zhi = Math.max(o.zhi, w[3]); o.top = Math.max(o.top, w[4]);
      o.ball = o.ball.map((v, i) => i % 2 && i < 4 || i === 4 ? Math.max(v, k[i]) : Math.min(v, k[i])); o.sq[on] = Math.min(o.sq[on] || 9, sq); o.wide[on] = Math.max(o.wide[on] || 0, wide);
      if (on === 'glass') { o.front = Math.min(o.front, k[3]); if (t < T.peel) { o.slide.push(b.y); } } if (on === 'wall') o.wall = Math.max(o.wall, k[1]); if (on === 'floor') o.low = Math.min(o.low, k[5]);
      if (last) o.step = Math.max(o.step, Math.hypot(b.x - last.x, b.y - last.y, b.z - last.z) * X.k); last = b;
    }
    o.up = Math.max(...o.slide.map((y, i) => i ? y - o.slide[i - 1] : 0)); o.slide = o.slide[0] - o.slide[o.slide.length - 1];
    const a = X.at(0), p = [a.ball.x, a.ball.y, a.ball.z, a.lean, ...a.curl], z = X.at(X.loop - 0.0001); o.seam = Math.max(...[z.ball.x, z.ball.y, z.ball.z, z.lean, ...z.curl].map((v, i) => Math.abs(v - p[i]))); return o;
  });
  check('it starts again exactly where it left off', m.seam < 0.02, m.seam.toFixed(4));
  check('the hand never leaves the tank', m.lo > -47.6 && m.hi < 47.6 && m.zlo > -54 && m.zhi < 0 && m.top < m.roof, m);
  check('nor does the bomb, however flat it goes: not through a wall, the front, the roof or the floor', m.ball[0] > -47.6 && m.ball[1] < 47.75 && m.ball[2] > -54 && m.ball[3] < 0.15 && m.ball[4] < m.roof && m.ball[5] > m.floor - 0.15, m.ball);
  check('it touches what it hits: the wall, the front glass, the floor', m.wall > 47.2 && m.front > -0.4 && m.low < m.floor + 0.3, [m.wall, m.front, m.low]);
  check('it goes flat on the glass, far wider than it is round, and keeps its volume: as it thins it spreads', m.sq.glass < 0.2 && m.wide.glass > 1.5 && m.wide.glass < 2.2 && m.wide.wall > 1.08 && m.wide.floor > 1.08, [m.sq, m.wide]);
  check('it slides down the glass before it peels off', m.slide > 4 && m.up < 0.12, { slid: m.slide, up: m.up });
  const own = await page.evaluate(() => {   // the battle's bomb as its GLB has it, beside the one in the tank, at rest in the hand
    const b = Uint8Array.from(atob(LFArenaModels.bomb), c => c.charCodeAt(0)), d = new DataView(b.buffer), n = d.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(b.slice(20, 20 + n))), a = j.accessors[j.meshes[0].primitives[0].attributes.POSITION], v = j.bufferViews[a.bufferView], o = 28 + n + (v.byteOffset || 0) + (a.byteOffset || 0), P = new Float32Array(b.buffer.slice(o, o + a.count * 12));
    const X = LFUI.exhibits.info.stage.units[0].ex; X.at(0.1); let mesh = null; X.group.traverse(q => { if (q.isMesh && q.geometry.attributes.position.count === a.count) mesh = q; }); if (!mesh) return { found: false };
    const Q = mesh.geometry.attributes.position.array, m = mesh.material; let off = 0; for (let i = 0; i < a.count * 3; i += 3) off = Math.max(off, Math.abs(Math.hypot(P[i], P[i + 1], P[i + 2]) - Math.hypot(Q[i], Q[i + 1], Q[i + 2]))); return { found: true, points: a.count, off, name: m.name, tint: m.color.getHexString(), map: [m.map.image.width, m.map.image.height] };
  });
  check('it is the battle\'s own bomb: its shape and its paint, nothing changed', own.found && own.off < 1e-4 && own.name === 'bomb' && own.tint === 'ffffff' && own.map.join() === '1024,512', own);
  check('the fingers close on it and never pass through it', m.gap > -1.6 && m.shutGap < 0.3, { least: m.gap, held: m.shutGap });
  check('nothing moves faster than the eye can follow', m.step < 2.4, m.step);

  // ---- the empty cases ----
  const b0 = await info(page); check('High Voltage, still off the screen, has not moved', b0.cases[2].t === 0 && !b0.cases[2].on && b0.cases[0].t > 10, b0.cases);

  // ---- a finger on the cases ----
  const gl0 = await box(page, '.xb-gl'), n0 = await box(page, '.xb-name'), k0 = await box(page, '.xb-now');
  await drag(t, 160, v.y + 330, v.y + 530); const s1 = await info(page), gl1 = await box(page, '.xb-gl'), n1 = await box(page, '.xb-name'), k1 = await box(page, '.xb-now'), went = b0.scroll - s1.scroll;
  check('dragging over the 3D scrolls it', went > 150 && went < 215, went);
  check('tanks, pipe, names and callout move as one', [gl1.y - gl0.y, n1.y - n0.y, k1.y - k0.y].every(d => Math.abs(d - went) < 1.5), [gl1.y - gl0.y, n1.y - n0.y, k1.y - k0.y]);
  const turn = () => page.evaluate(() => LFUI.exhibits.info.stage.units.map(u => u.stage.peds.map(p => p.userData.turn.rotation.y))), t1 = await turn(); await sleep(700); const t2 = await turn();
  const want = await page.evaluate(() => [...document.querySelectorAll('.xb-clr .gv')].map(e => Math.max(1, Math.min(3, +e.dataset.n)))); check('the next tanks have a pedestal for each thing in them, slowly turning', t1.slice(1, 8).every((p, i) => p.length === want[i + 1]) && t1[1].every((r, i) => Math.abs(t2[1][i] - r) > 0.1 && Math.abs(t2[1][i] - r) < 0.4) && await page.evaluate(() => !LFUI.exhibits.info.stage.units[1].ex && !LFUI.exhibits.info.stage.units[2].ex), [t1.map(p => p.length), want]);
  check('the header stays', Math.abs((await box(page, '.xb-back')).y - back.y) < 0.5);
  for (let i = 0; i < 16 && (await info(page)).scroll > 0; i++) await drag(t, i % 2 ? 380 : 160, v.y + 200, v.y + 660); const s2 = await info(page);
  check('and up to the top, past the empty cases', s2.scroll < 1, s2.scroll);
  await sleep(500); const s3 = await info(page); await sleep(700); const s4 = await info(page);
  check('Construct X moves once it is in view, at the top of it all', s4.cases[8].on && s4.cases[8].exhibit === 'mystery' && s4.cases[8].t - s3.cases[8].t > 0.5, s4.cases[8]);
  const sec = await page.evaluate(() => ({ clr: document.querySelector('.xb-clr[data-lab="10"]').getAttribute('aria-label'), q: document.querySelector('.xb-clr[data-lab="10"] .secret').textContent }));
  check('...and what it opens stays a secret', sec.q === '?' && sec.clr === 'Clearance 10, at 6000 Chemical X: a secret construct, a mystery crate', sec);
  const px = await page.evaluate(() => { const c = document.querySelector('.xb-gl'); return [c.width, c.height]; }); check('its picture is one a phone can hold', px[1] <= 8192 && px[0] * px[1] < 6.5e6, px);
  check('Chain Reaction, off the screen, stands still', !s4.cases[0].on && s4.cases[0].t === s3.cases[0].t, [s3.cases[0], s4.cases[0]]);
  check('the pipe ends in the foot of Construct X, the top of it all', L.cases[8].y >= 0 && L.cases[8].y < 60 && L.top === 6000 && Math.abs(L.marks[6000][1] - L.cases[8].y - L.cases[8].h) < 1 && (await colour(page, ...await page.evaluate(() => { const L = LFUI.exhibits.info.layout, p = L.spot(L.along(L.top) - 30); return [p[0] - L.r + 1.5, p[1]]; })))[3] > 20);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'top.png') });
  const went0 = Date.now(); for (let i = 0; i < 16 && !(await info(page)).cases[0].on; i++) await drag(t, 160, v.y + 660, v.y + 200); await sleep(200); const s5 = await info(page), gone = s5.cases[0].t - s4.cases[0].t, most5 = (Date.now() - went0) / 1000;
  check('back down, the catch carries on from where it was', s5.cases[0].on && gone > 0 && gone < most5, [gone, most5]);

  // ---- the graphics taken away, as a phone does ----
  await page.evaluate(() => { const c = document.querySelector('.xb-gl'); c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); });
  await page.waitForFunction(() => !LFUI.exhibits.info.stage, null, { timeout: 4000 }).catch(() => {}); await ready(page); await page.waitForFunction(() => { const i = LFUI.exhibits.info; return i.gl && i.gl.frames > 5; }, null, { timeout: 20000 }); const s6 = await info(page);
  check('if the phone takes its graphics away, it makes them again where you were', s6.frames > 5 && Math.abs(s6.scroll - s5.scroll) < 2 && s6.cases[0].on && Math.abs(s6.level - 160) < 0.2, { scroll: [s5.scroll, s6.scroll], level: s6.level });

  // ---- out, and in again ----
  const under2 = await page.evaluate(() => ({ shell: document.getElementById('shell').hidden, cov: document.body.classList.contains('scov') })); check('what is under it rests meanwhile', under2.shell && under2.cov, under2);
  await page.evaluate(() => { window.CV = document.querySelector('.xb-gl'); }); await page.tap('.xb-back'); await sleep(700);
  const out = await page.evaluate(() => ({ el: !!document.querySelector('.xb'), on: LFUI.exhibits.on, w: CV.width, shell: document.getElementById('shell').hidden, cov: document.body.classList.contains('scov'), scr: LF.scr, waits: LFGL.all().filter(c => c.kind === 'cases').map(c => c.used + '').join() === 'false', n: document.querySelectorAll('script[src^="js/arena3d.js"]').length }));
  check('Back goes home and leaves nothing behind', !out.el && !out.on && out.w <= 1 && out.waits && !out.shell && !out.cov && out.scr === 'home', out);
  await page.evaluate(() => { LV.length = 0; LFUI.exhibits.open(); }); await ready(page); await sleep(300); const l2 = await page.evaluate(() => LV.map(p => p[1]));
  check('opened again, the liquid is already up', l2.length > 5 && l2.every(x => Math.abs(x - 160) < 0.01), l2.slice(0, 3));
  await page.keyboard.press('Escape'); await sleep(400); check('Escape leaves too', await page.evaluate(() => !LFUI.exhibits.on));
  check('the 3D engine was fetched once', await page.evaluate(() => document.querySelectorAll('script[src^="js/arena3d.js"]').length === 1 && document.querySelectorAll('script[src^="js/arena-models.js"]').length === 1));
  check('no errors', !errors.length, errors); await t.context.close();
}
const sizes = () => Promise.all([[320, 568], [375, 647], [390, 763], [430, 850], [820, 1180]].map(async ([width, height]) => {   // every width an iPhone has, and a tablet
  const t = await game({ width, height }, { q: '?dev=1&exhibits' }); await ready(t.page); await sleep(300);
  const q = await t.page.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, W = e => { const g = document.createRange(); g.selectNodeContents(e); return R(g); }, all = q => [...document.querySelectorAll(q)], hit = (a, b, m = 0) => a.l < b.r - m && b.l < a.r - m && a.t < b.b - m && b.t < a.b - m;
    const top = document.querySelector('.xb-top'), kids = [...top.children].map(R), L = LFUI.exhibits.info.layout, col = R(document.querySelector('.xb-page')), tanks = L.cases.map(c => ({ l: col.l + c.x, r: col.l + c.x + c.w, t: col.t + c.y, b: col.t + c.y + c.h })), pods = all('.xb-rw').map(R), ticks = all('.xb-tick'), marks = ticks.filter(e => !e.classList.contains('door')).map(R), doors = ticks.filter(e => e.classList.contains('door')).map(R), names = all('.xb-name').map(W), now = R(document.querySelector('.xb-now b'));
    const clr = all('.xb-clr').map((e, i) => { const b = W(e.querySelector('b')), g = [...e.querySelector('.gv').children].map(R), p = e.querySelector('.pay') && R(e.querySelector('.pay')), t = tanks[i], in_ = r => r.l > t.l && r.r < t.r && r.t > t.t && r.b < t.b; return in_(b) && g.every(q => in_(q) && !hit(q, b) && !hit(q, names[i]) && (!p || !hit(q, p))) && (!p || in_(p) && !hit(p, b)); });
    return { over: kids.some((r, i) => i && r.l < kids[i - 1].r - 0.5) || kids[0].l < 0 || kids[kids.length - 1].r > innerWidth, names: names.every((n, i) => n.l > tanks[i].l && n.r < tanks[i].r && n.b < tanks[i].b && !hit(n, doors[i])), clr, pods: pods.length, small: Math.min(...pods.map(r => r.h)), crowd: pods.filter((r, i) => r.l < col.l || r.r > col.r || pods.some((o, j) => j > i && hit(r, o)) || tanks.some(o => hit(r, o)) || marks.some(o => hit(r, o, 0.5))).length, marks: marks.every(r => r.l >= col.l && r.r <= col.r), now: now.l >= col.l && now.r <= col.r, see: L.at(160) > LFUI.exhibits.info.scroll + 20 && L.at(50) < LFUI.exhibits.info.scroll + L.V, h: L.h };
  });
  check(`${width} × ${height}: the address opens it, everything fits, nothing on top of anything`, !q.over && q.names && q.clr.every(Boolean) && q.pods === 44 && q.small >= 44 && !q.crowd && q.marks && q.now && q.see && !t.errors.length, Object.assign(q, { errors: t.errors }));
  if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, `at-${width}.png`) }); await t.context.close();
}));
const notches = () => Promise.all([[375, 812, 50], [393, 852, 59], [402, 874, 59], [440, 956, 59]].map(async ([width, height, inset]) => {   // with the notch and the home bar
  const t = await game({ width, height }); await t.cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, bottom: 34 } }); await t.page.evaluate(() => LFUI.exhibits.open()); await ready(t.page); await sleep(200);
  const q = await t.page.evaluate(() => { const R = q => document.querySelector(q).getBoundingClientRect(), i = LFUI.exhibits.info; return { head: R('.xb-top').bottom, back: R('.xb-back').top, next: R('.xb-rw.next').top, lab: R('.xb-clr').top, low: innerHeight - R('.xb-rw[data-v="50"]').bottom, foot: innerHeight - (R('.xb-gl').top + i.layout.cases[0].y + i.layout.cases[0].h), hv: i.gl.cases[2].t }; });
  check(`iPhone ${width} × ${height}: your next clearance, the next reward and all you can claim in view, clear of the notch and the home bar`, q.back >= inset && q.lab > q.head && q.next > q.head && q.low > 34 && q.foot >= 20 && q.hv === 0, q); await t.context.close();
}));
async function colours() {   // the liquid is your clearance's own colour, the one the flask on Home has; each is open once you have it, and your next is in the middle
  const t = await game({ width: 390, height: 763 }, { reduce: true }), hues = [], open = [];
  for (const lab of await t.page.evaluate(() => LFLabs.list().map(l => ({ n: l.n, rp: l.min + 20, liquid: l.liquid })))) {
    await t.page.evaluate(rp => { LFProgress.pro.rp = rp; LFProgress.pro.labMax = LFLabs.of(rp).n; LFUI.ranktube.refresh(); LFUI.exhibits.open(); }, lab.rp); await ready(t.page); await sleep(150);
    const st = await t.page.evaluate(() => { const i = LFUI.exhibits.info, L = i.layout, q = [...document.querySelectorAll('.xb-clr')], n = q.findIndex(e => !e.classList.contains('open')), r = LFMilestones.ready(LFProgress.pro)[0], y = L.at(r ? Math.min(r.rp, LFProgress.pro.rp) : LFProgress.pro.rp); return { open: q.filter(e => e.classList.contains('open')).length, head: document.querySelector('.xb-top h1').textContent, next: n, seen: y >= i.scroll && y <= i.scroll + L.V, num: +document.querySelector('.xb-now b').textContent, level: i.level }; });
    const want = lab.rp; open.push(st.open === lab.n - 1 && st.head === `Clearance ${lab.n}` && st.seen && st.num === want && Math.abs(st.level - Math.min(want, 6000)) < 0.5 || [lab.n, st]);
    const at = await t.page.evaluate(() => { document.querySelectorAll('.xb-now, .xb-scale, .xb-rws').forEach(e => { e.style.visibility = 'hidden'; }); const r = document.querySelector('.xb-gl').getBoundingClientRect(), L = LFUI.exhibits.info.layout, v = LFUI.exhibits.info.level, p = L.spot(v < 75 ? L.along(v) - L.r * 1.7 : L.along(75)); return { x: r.left + p[0] - L.r * 0.5, y: r.top + p[1] - L.r * 0.5, width: L.r, height: L.r }; });
    const png = (await t.page.screenshot({ clip: at })).toString('base64');
    hues.push(await t.page.evaluate(async ([png, liquid]) => {
      const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 1, 1);
      const pale = ([r, g, b]) => Math.min(r, g, b) > 0.8 * Math.max(r, g, b), hue = ([r, g, b]) => { const a = Math.max(r, g, b), d = a - Math.min(r, g, b) || 1; return 60 * ((a === r ? (g - b) / d : a === g ? 2 + (b - r) / d : 4 + (r - g) / d) + 6) % 360; }, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      const seen = hue([...x.getImageData(0, 0, 1, 1).data]), flask = LFUI.ranktube.state().color, off = h => Math.round(Math.abs((h - hue(hex(liquid)) + 540) % 360 - 180));
      if (pale(hex(liquid))) return { liquid, pipette: pale([...x.getImageData(0, 0, 1, 1).data]) ? 0 : 99, flask: flask && pale(flask) ? 0 : 99 }; return { liquid, pipette: off(seen), flask: flask ? off(hue(flask)) : null };   // (the last one's is white: no hue to compare)
    }, [png, lab.liquid]));
    await t.page.evaluate(() => LFUI.exhibits.close()); await sleep(120);
  }
  check('every clearance you have is open, you (or the lowest reward you can claim) are in view, and the number is yours', open.length === 10 && open.every(o => o === true), open);
  check('the liquid is the colour of your clearance, as the flask on Home has it, ', hues.length === 10 && hues.every(h => h.pipette < 14 && h.flask === 0), hues);
  check('no errors at any clearance', !t.errors.length, t.errors); await t.context.close();
}
async function calm() {
  const t = await game({ width: 390, height: 763 }, { reduce: true }); await t.page.evaluate(() => LFUI.exhibits.open()); await ready(t.page); await sleep(500); const a = await info(t.page); await sleep(800); const b = await info(t.page);
  check('with less motion it stands still: full, the bomb in the hand', Math.abs(a.level - 160) < 1e-6 && b.cases.every(c => c.t === 0) && b.frames - a.frames < 3, { a: a.frames, b: b.frames });
  await drag(t, 150, 400, 600); const c = await info(t.page); check('and still scrolls', c.scroll < b.scroll - 100 && c.frames > b.frames, [b.scroll, c.scroll]); check('no errors with less motion', !t.errors.length, t.errors); await t.context.close();
}
async function doors() {
  const t = await game({ width: 390, height: 763 }, { q: '?dev=0&exhibits' }); await sleep(800); check('without DEV the address does not open it', await t.page.evaluate(() => !LFUI.exhibits.on && !document.getElementById('devBtn')));
  const here = () => t.page.waitForFunction(() => { const s = LFUI.ranktube.state(); return s.ready && s.shown && !s.gone && Math.abs(s.x) < 2; }, null, { timeout: 20000 });   // the flask, on Home
  await here(); const fl = await box(t.page, '#rankTube button'); await t.page.touchscreen.tap(fl.x + fl.w / 2, fl.y + fl.h / 2); await ready(t.page); await sleep(350); check('the flask on Home opens it', await t.page.evaluate(() => LFUI.exhibits.on && document.getElementById('shell').hidden));
  await t.page.tap('.xb-back'); await sleep(500); await here(); check('and Back is Home again, the flask in its place', await t.page.evaluate(() => !LFUI.exhibits.on && LF.scr === 'home')); check('no errors that way either', !t.errors.length, t.errors); await t.context.close();
}
async function rewards() {   // ---- the rewards: each at its mark, claimed here ----
  const t = await game({ width: 402, height: 874 }), { page } = t; await page.evaluate(() => { LFProgress.pro.cases = []; LFProgress.pro.coins = 100; LFUI.exhibits.open(); }); await ready(page); await sleep(300);
  const see = () => page.evaluate(() => ({ rw: [...document.querySelectorAll('.xb-rw')].map(e => [+e.dataset.v, e.matches('button') ? 'claim' : ['claimed', 'next', 'door', 'locked'].find(c => e.classList.contains(c)), [parseFloat(e.style.left), parseFloat(e.style.top)]]), tick: [...document.querySelectorAll('.xb-tick:not(.door)')].map(e => [+e.dataset.v, [parseFloat(e.style.left), parseFloat(e.style.top)]]), coins: LFProgress.coins(), chip: document.querySelector('.xb-bal').hidden ? null : document.querySelector('.xb-bal b').textContent, scroll: document.querySelector('.xb-view').scrollTop, kit: LFUI.H.kitOn() }));
  const all = await page.evaluate(() => LFMilestones.all().filter(m => m.rp && m.kind === 'step').map(m => m.rp)), a = await see();
  check('every reward of every clearance is there, standing over its mark', a.rw.map(r => r[0]).join() === all.join() && a.tick.every((k, i) => k[0] === a.rw[i][0] && Math.abs(k[1][0] - a.rw[i][2][0]) < 34 && k[1][1] - a.rw[i][2][1] > 30 && k[1][1] - a.rw[i][2][1] < 60), a.tick.map((k, i) => [Math.round(k[1][0] - a.rw[i][2][0]), Math.round(k[1][1] - a.rw[i][2][1])]).join(' '));
  check('those you have reached can be claimed (a construct is yours already), the next one stands out, the rest wait', a.rw.slice(0, 8).map(r => r[1]).join() === 'claimed,claim,claimed,claim,claim,next,locked,locked', a.rw.slice(0, 8));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'rewards.png') });
  const tap = async q => { const b = await box(page, q); await page.touchscreen.tap(b.x + b.w / 2, b.y + b.h / 2); }, until = f => page.waitForFunction(f, null, { timeout: 15000 }).then(() => true, () => false);
  const collect = async () => { await page.evaluate(() => LF.kit.skip()); await until(() => !document.getElementById('kitGo').hidden); await page.click('#kitGo'); await until(() => !LFUI.H.kitOn()); await sleep(250); };
  await tap('.xb-rw[data-v="50"]'); await sleep(120); const b = await see(); check('credits: paid at once, ticked, your balance looks in and waits for them to land', b.coins === 150 && b.rw[0][1] === 'claimed' && b.chip === '100' && Math.abs(b.scroll - a.scroll) < 1.5, [b.coins, b.rw[0], b.chip, a.scroll, b.scroll]);
  check('...then it counts up, and is away again', await until(() => document.querySelector('.xb-bal b').textContent === '150') && await until(() => document.querySelector('.xb-bal').hidden));
  const atoms = () => page.evaluate(() => Object.values(LF.ob.mats).reduce((x, y) => x + y, 0)), m0 = await atoms(); await tap('.xb-rw[data-v="150"]'); check('atoms open over it', await until(() => LFUI.H.kitOn()) && await atoms() === m0 + 20 && await page.evaluate(() => { const k = document.getElementById('kit'); return +getComputedStyle(k).zIndex > +getComputedStyle(document.querySelector('.xb')).zIndex; }));
  await collect(); check('...and you are back where you were', await page.evaluate(() => LFUI.exhibits.on && !!document.querySelector('.xb-rw[data-v="150"].claimed')));
  await tap('.xb-rw[data-v="100"]'); check('a case opens on the spot', await until(() => LFUI.H.kitOn())); await collect();
  const c = await see(); check('nothing is left to open, and all three are claimed', c.rw.slice(0, 3).every(r => r[1] === 'claimed') && await page.evaluate(() => LFProgress.pro.cases.length === 0), c.rw.slice(0, 3));
  check('claimed once, it stays claimed', await page.evaluate(() => { const n = LFProgress.coins(); document.querySelector('.xb-rw[data-v="50"]').click(); return LFProgress.coins() === n && !document.querySelector('button.xb-rw'); }));
  await page.evaluate(() => LFUI.exhibits.close()); await sleep(500); check('Home counts nothing more on the flask', await page.evaluate(() => document.querySelector('.rt-n').hidden && LFUI.ranktube.state().waiting === 0 && !document.body.classList.contains('xb-on')));
  check('no errors while claiming', !t.errors.length, t.errors); await t.context.close();
}
await whole(); await sizes(); await Promise.all([notches(), colours(), calm(), doors(), rewards()]);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
