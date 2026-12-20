// Headless checks for opening a case: the 3D opening (?a3: the lit case, LFArena3D.kit), the only one there is. Where no 3D can be had there
// is no case at all, just the light and what was in it; and it must come back in 3D every time: long after the last one, and when its
// graphics are lost halfway. What was in it comes out in beats: credits, every atom together, Platinum Credits, then each construct's cards, the
// rarest and the new last (and something to wear or do before them all: rarity.test.mjs, looks.test.mjs).
// (Its credits as a beat like the others, as a phone that can't draw them falling has it; the fall itself: credits-fall.test.mjs.)
// Chrome's headless shell, no windows.
// Usage: node tests/chest-reveal.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { if (typeof detail !== 'string') detail = JSON.stringify(detail); ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

async function open(viewport, opts = {}) {
  const mobile = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: opts.dsf || (mobile ? 2 : 1), isMobile: mobile, hasTouch: mobile, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (opts.a3 ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.kit);
  // a fresh profile that has just won its first training game (or n of them)
  await page.evaluate(([n, hold]) => { LFUI.credits.off = true; const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.kit.K.hold = hold; for (let i = 1; i <= n; i++) LF.awardChest(i); LF.goHome(); if (n) document.getElementById('crate').click(); }, [opts.chests ?? 1, !!opts.hold]);   // (tapped: it waits on the platform)
  await page.waitForTimeout(150);
  return { context, page, errors };
}
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const ready = (page, tier) => page.waitForFunction(t => LF.kit.K.ready && (!t || LF.kit.K.tier === t), tier || null, { timeout: 30000 });
// a case played to the test: what it holds, its tier; its clock held
const play = (page, ch, tier = 'large') => page.evaluate(([ch, tier]) => { LF.kit.K.hold = true; LFUI.H.reveal(ch, { title: 'Test case', sub: '', tier }, () => { window.__done = (window.__done || 0) + 1; }); LF.kit.K.hold = true; }, [ch, tier]);
const through = async page => {       // the rest of the film, to its end (stepped: a busy machine draws 3D slowly), and what flies into the summary at rest; then its clock runs again
  await page.evaluate(() => { for (let f = 0; f < 3000 && !LF.kit.K.shown; f++) LF.kit.step(1 / 60); LF.kit.step(1.2); LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForFunction(() => LF.kit.K.shown && ![...document.getElementById('kitLoot').children].some(c => c.getAnimations().some(a => !(a instanceof CSSAnimation) && a.playState === 'running')), null, { timeout: 15000 });
};
const shut = async page => { await page.evaluate(() => LF.kit.close()); await page.waitForFunction(() => !LF.kit.K.on && document.getElementById('kit').hidden); };   // closed for good before the next one opens
const LOOT = { coins: 45, mats: { O: 6, C: 4, H: 5, Si: 2, Na: 3 }, cards: { spear: 4, wall: 2, ball: 3 }, fresh: ['ball'], bucks: 12 };
// the whole film, a frame at a time: each beat's times and what stood on the stage with it
const film = page => page.evaluate(() => {
  const K = LF.kit.K, S = K.seq, seen = [], stage = []; let most = 0, f = 0;
  for (; f < 3000 && !K.shown; f++) {
    LF.kit.step(1 / 60);
    most = Math.max(most, S.fly.filter(o => o.landed && K.t < o.hEnd).length);
    const c = S.cur; if (!c) continue;
    let b = seen.find(o => o.i === c.i); if (!b) seen.push(b = { i: c.i, kind: c.kind, k: c.k, n: c.n, t0: c.t0, big: !!c.big, fresh: !!c.fresh, txt: [], w: [], up: 0 });
    if (c.kind === 'atoms') { const on = c.ats.filter(a => +a.e.style.opacity > 0.99 && a.on).length; b.together = Math.max(b.together || 0, on); b.cells = c.ats.length; if (on === c.ats.length && !b.box) b.box = c.ats.map(a => { const r = a.p.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }); if (c.punched) b.txt = c.ats.map(a => a.q.textContent); }
    else { if (c.landed && b.txt.at(-1) !== c.qt.textContent) b.txt.push(c.qt.textContent); b.w.push(Math.round(c.p.getBoundingClientRect().height)); if (c.bar) b.bar = c.bar.textContent; }
    b.hold = +(c.hEnd - c.t0).toFixed(2);
  }
  return { seen, most, sec: +(f / 60).toFixed(2), end: K.shown };
});

for (const a3 of [true, false]) {
  const tag = a3 ? '3D' : 'no 3D';
  // ---- the case: drops in, lands, strains, bursts open ----
  const { page, errors, context } = await open({ width: 390, height: 844 }, { hold: true, a3 });
  await ready(page);
  check(`${tag}: a won chest is tapped open: its reveal comes up over everything`, await page.evaluate(() => document.getElementById('crate').hidden && !document.getElementById('kit').hidden && LF.ob.opened === 1 && !LF.kit.K.seq.started));
  check(`${tag}: ${a3 ? 'the case is a lit 3D model' : 'it goes straight to the burst, with no case drawn'}`, await page.evaluate(a3 => { const K = LF.kit.K; return a3 ? !!K.st && K.t === 0 : !K.st && K.t > 2.4 && K.t < LF.kit.KT.pop; }, a3));
  if (a3) {
    const at = await page.evaluate(() => { const out = {}; let now = 0; for (const t of [0.45, 0.84, 1.03, 1.2, 2.45, 2.76, 3.0]) { LF.kit.step(t - now); now = t; const K = LF.kit.K, p = K.pose; out[t] = { y: Math.round(p.y), a: p.a, lid: p.lid, rot: p.rot, parts: K.parts.length }; } return out; });
    check(`${tag}: it falls in and lands`, at[0.84].y < at[1.03].y && Math.abs(at[1.2].y - at[1.03].y) < 20, at);
    check(`${tag}: it stays shut until the burst, and is open after it`, at[2.45].lid < 8 && at[3].lid > 70, at);
    check(`${tag}: sparkles fly at the burst`, at[2.76].parts > 60, at[2.76].parts);
  } else await page.evaluate(() => LF.kit.step(0.3));
  await shot(page, `${tag}-burst`);
  await through(page);
  await shot(page, `${tag}-training-chest`);
  check(`${tag}: the title and the Collect button show`, await page.evaluate(() => document.getElementById('kitT').textContent === 'Chest opened!' && !document.getElementById('kitGo').hidden));
  await page.tap('#kitGo', { force: true });
  await page.waitForFunction(() => document.getElementById('kit').hidden, null, { timeout: 3000 });
  await page.waitForTimeout(400);
  const home = await page.evaluate(() => ({ go: document.querySelector('#hub .hbattle').textContent, done: document.querySelectorAll('#hub .trb .ok').length, step: LF.ob.step, crate: document.getElementById('crate').hidden }));
  check(`${tag}: back home, and the guide moves on`, home.go === 'FIGHT' && home.done === 3 && home.step === 'upgrade' && home.crate, home);

  // ---- what comes out, and in what order ----
  await play(page, LOOT); await ready(page, 'large');
  const F = await film(page), kinds = F.seen.map(b => b.kind + (b.kind === 'card' ? ':' + b.k : ''));
  check(`${tag}: credits, then every atom together, then Platinum Credits, then each construct's cards, the new one last`, kinds.join() === 'coin,atoms,bucks,card:wall,card:spear,card:ball', kinds);
  check(`${tag}: one beat stands on the stage at a time`, F.most === 1, F.most);
  const A = F.seen[1];
  check(`${tag}: all five kinds of atom stand there at the same moment, each with its amount`, A.together === 5 && A.cells === 5 && A.txt.join() === [LOOT.mats.Na, LOOT.mats.Si, LOOT.mats.O, LOOT.mats.H, LOOT.mats.C].map(n => '×' + n).sort().join() || A.together === 5 && [...A.txt].sort().join() === Object.values(LOOT.mats).map(n => '×' + n).sort().join(), A);
  check(`${tag}: none over another, and all on the screen`, A.box && A.box.every((a, i) => a[0] >= 0 && a[2] <= 390 && A.box.every((b, j) => i >= j || a[2] <= b[0] + 2 || b[2] <= a[0] + 2 || a[3] <= b[1] + 2 || b[3] <= a[1] + 2)), A.box);
  const coin = F.seen[0], spear = F.seen[4], ball = F.seen[5];
  check(`${tag}: an amount counts up, in a few clean steps`, coin.txt.at(-1) === '+45' && coin.txt.length >= 4 && coin.txt.length <= 10, coin.txt);
  check(`${tag}: it comes out of the case small and grows`, coin.w[0] < Math.max(...coin.w) * 0.45, [coin.w[0], Math.max(...coin.w)]);
  check(`${tag}: a construct's cards show how many, and the way to its next level`, spear.txt.at(-1) === '×4' && /^\d+\/\d+$/.test(spear.bar), spear);
  check(`${tag}: a construct you didn't have is held longest`, ball.fresh && ball.big && F.seen.filter(b => !b.big).every(b => b.hold < ball.hold), F.seen.map(b => [b.k, b.hold]));
  check(`${tag}: six beats take about two seconds each, without a tap, and the two rare ones the build-up before them`, F.end && F.sec < 3.1 + 6 * 2.2 + 1.9 + 1.1, F.sec);
  const sum = await page.evaluate(() => { LF.kit.step(1); const L = document.getElementById('kitLoot'), cs = [...L.querySelectorAll('.loot')]; return { sum: L.classList.contains('sum'), n: cs.length, on: cs.every(c => c.classList.contains('on')), left: document.getElementById('kitLeft').hidden, stage: !document.querySelector('#kitStage .kst'), spin: !!L.querySelector('.coin .crspin'), fresh: !!L.querySelector('.cd.new .kst-new'), out: cs.filter(c => { const r = c.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1; }).length }; });
  check(`${tag}: then everything comes back together: each tile in its place, the new one marked`, sum.sum && sum.n === 10 && sum.on && sum.left && sum.stage && sum.fresh && !sum.out, sum);
  check(`${tag}: credits are the spinning credit`, sum.spin, sum);
  await page.waitForTimeout(900); await shot(page, `${tag}-all`);
  await shut(page);
  check(`${tag}: closing it hands back once`, await page.evaluate(() => window.__done) === 1);

  // ---- smooth: nothing jumps between one frame and the next ----
  await play(page, LOOT); await ready(page, 'large');
  const jolt = await page.evaluate(() => {   // the biggest step the reward on the stage takes in a frame, once it is in: it floats, it never hops
    const K = LF.kit.K, S = K.seq; let last = null, most = 0;
    for (let f = 0; f < 1200 && !K.shown; f++) { LF.kit.step(1 / 60); const c = S.cur; if (!c || !c.landed || c.kind === 'atoms' || K.t > c.hEnd) { last = null; continue; } if (last && last.i === c.i) most = Math.max(most, Math.hypot(c.lx - last.x, c.ly - last.y)); last = { i: c.i, x: c.lx, y: c.ly }; }
    return +most.toFixed(2); });
  check(`${tag}: a reward on the stage floats, never hops`, jolt < 2.5, jolt + 'px a frame at most');
  await shut(page);

  // ---- each tier is its own case ----
  if (a3) {
    const seen = {};
    for (const tier of ['small', 'large', 'advanced']) {
      await play(page, { mats: { O: 4, C: 6 }, coins: 20 }, tier); await ready(page, tier);
      await page.evaluate(() => LF.kit.step(1.8));   // landed and settled, still shut
      await shot(page, `${tag}-${tier}-shut`);
      seen[tier] = await page.evaluate(() => ({ tier: LF.kit.K.tier, st: !!LF.kit.K.st }));
      await shut(page);
    }
    check(`${tag}: each tier opens its own case`, Object.entries(seen).every(([t, o]) => o.tier === t && o.st), seen);

    // ---- it never goes back to anything older: long after the last one, when its graphics go halfway, and several in a row ----
    await page.evaluate(() => { const T = LF.kit.three; window.__cv = T.cv; clearTimeout(T.bye); }); await page.waitForTimeout(100);
    await page.evaluate(() => LF.kit.rest()); await page.waitForTimeout(600);   // put away, as 25 s after an opening: its graphics are given back a moment later
    check(`${tag}: some time after an opening its stage is put away`, await page.evaluate(() => !LF.kit.three.st && !document.getElementById('kitGl')));
    await play(page, LOOT); await ready(page, 'large');
    check(`${tag}: and the next one, long after, is in 3D again`, await page.evaluate(() => !!LF.kit.K.st && window.__cv === LF.kit.three.cv && LFGL.all().filter(c => c.kind === 'kit').length === 1));   // (on the same canvas: js/core/gl.js)
    const t0 = await page.evaluate(() => { LF.kit.step(3.4); const t = LF.kit.K.t; window.__st = LF.kit.K.st; LF.kit.three.cv.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); return t; });
    await page.waitForFunction(() => LF.kit.K.ready && LF.kit.K.st && LF.kit.K.st !== window.__st, null, { timeout: 30000 });
    const t1 = await page.evaluate(() => LF.kit.K.t);
    check(`${tag}: its graphics lost halfway, it goes on in 3D from where it was`, Math.abs(t1 - t0) < 0.2, [t0, t1]);
    await through(page); await shut(page);
    await page.evaluate(() => { window.__n = []; const go = i => LFUI.H.reveal({ coins: 10 * i, mats: { O: 1 }, cards: {} }, { title: 'Case ' + i, sub: `${i}/2`, tier: 'small', more: i < 2 }, () => { window.__n.push(i); if (i < 2) go(i + 1); }); go(1); });
    await ready(page, 'small'); await through(page);
    const k1 = await page.evaluate(() => document.getElementById('kitGo').textContent); await page.tap('#kitGo', { force: true });
    const dark = await page.evaluate(() => new Promise(ok => { const k = document.getElementById('kit'), t0 = performance.now(); let shut = true;   // nothing of the menu behind is seen on the way to the next one
      const f = () => { const s = getComputedStyle(k); if (k.hidden || +s.opacity < 1 || !/^rgb\(/.test(s.backgroundColor)) shut = false; performance.now() - t0 < 900 ? requestAnimationFrame(f) : ok(shut); }; f(); }));
    await page.waitForFunction(() => window.__n.length === 1 && LF.kit.K.on && LF.kit.K.ready && !LF.kit.K.shown, null, { timeout: 30000 });
    const st2 = await page.evaluate(() => !!LF.kit.K.st); await through(page);
    const k2 = await page.evaluate(() => [document.getElementById('kitGo').textContent, document.getElementById('kitT').textContent]); await page.tap('#kitGo', { force: true });
    await page.waitForFunction(() => document.getElementById('kit').hidden, null, { timeout: 4000 });
    check(`${tag}: several in a row: Next opens the next one in the same dark, Collect ends it`, k1 === 'Next' && dark && st2 && k2[0] === 'Collect' && k2[1] === 'Case 2' && (await page.evaluate(() => window.__n.join())) === '1,2', { k1, dark, st2, k2 });
  }
  check(`${tag}: no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- tapping skips: to the burst, then each tap the next beat ----
{
  const { page, errors, context } = await open({ width: 375, height: 667 }, { chests: 2, a3: true });
  await ready(page); await page.waitForTimeout(250);
  await page.tap('#kit', { position: { x: 180, y: 300 } });
  const t1 = await page.evaluate(() => LF.kit.K.t);
  check('a tap skips to the burst', t1 >= 2.6 && t1 < 2.95, 't ' + t1.toFixed(2));
  await page.waitForFunction(() => LF.kit.K.seq.started, null, { timeout: 4000 });
  await page.evaluate(() => { LF.kit.K.hold = true; });   // time stands still: only taps move it on
  const look = () => page.evaluate(() => LF.kit.K.seq.q.length), n0 = await look(), outs = [n0];
  for (let k = 0; k < n0 * 2 + 2; k++) { await page.tap('#kit', { position: { x: 180, y: 300 } }); outs.push(await look()); }
  check('each tap brings out the next, never two at once', outs.every((n, k) => k === 0 || outs[k - 1] - n <= 1) && outs.at(-1) === 0, outs);
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 3000 });
  check('after the last tap they are all out, in their places', await page.evaluate(() => [...document.querySelectorAll('#kitLoot .loot')].every(c => c.classList.contains('on'))));
  await page.waitForTimeout(900);
  await page.tap('#kitGo', { force: true });
  await page.waitForFunction(() => !LF.kit.K.on && document.getElementById('kit').hidden, null, { timeout: 3000 });
  await page.evaluate(() => document.getElementById('crate').click());
  await page.waitForFunction(() => LF.ob.opened === 2, null, { timeout: 3000 });
  await page.waitForTimeout(300);
  const next = await page.evaluate(() => ({ crate: !document.getElementById('crate').hidden, reveal: LF.kit.K.on && !document.getElementById('kit').hidden, step: LF.ob.step, opened: LF.ob.opened, won: LF.ob.won }));
  check('with more chests won, the next one waits there, and opens with a tap', !next.crate && next.reveal && next.opened === 2 && next.won === 2, next);
  check('no page errors (skip run)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- a full case on a small phone, a desktop window, and reduced motion ----
const BIG = { coins: 220, mats: { Na: 4, Cl: 4, Si: 6, O: 9, H: 12, F: 3, C: 8, Ag: 2, Li: 2 }, cards: { spear: 4, wall: 5, crawler: 3, ball: 2, hand: 2 }, fresh: ['ball', 'hand'], bucks: 40 };
for (const [vp, reduce, a3, name] of [[{ width: 375, height: 667 }, false, true, 'small phone'], [{ width: 1280, height: 800 }, false, true, 'desktop'], [{ width: 390, height: 844 }, true, false, 'reduced motion']]) {
  const { page, errors, context } = await open(vp, { reduce, a3, chests: 0 });
  await play(page, BIG, 'advanced'); await ready(page, 'advanced');
  await through(page);
  await shot(page, name.replace(' ', '-'));
  const fit = await page.evaluate(() => { const go = document.getElementById('kitGo').getBoundingClientRect(), ti = document.getElementById('kitT').getBoundingClientRect(), cs = [...document.querySelectorAll('#kitLoot .loot')].map(c => c.getBoundingClientRect()); return { n: cs.length, go: go.bottom <= innerHeight && !document.getElementById('kitGo').hidden, low: Math.round(Math.max(...cs.map(r => r.bottom)) - go.top), high: Math.round(Math.min(...cs.map(r => r.top)) - ti.bottom), over: [...document.querySelectorAll('#kitLoot .loot')].flatMap(c => [...c.children].filter(e => !e.matches('.kcd'))).map(e => e.getBoundingClientRect()).filter((a, i, l) => l.some((b, j) => j > i && a.left < b.right - 3 && b.left < a.right - 3 && a.top < b.bottom - 3 && b.top < a.bottom - 3)).length, side: cs.every(r => r.left >= 0 && r.right <= innerWidth) }; });
  check(`${name}: the fullest case plays through, and all of it fits between the title and Collect`, fit.n === 16 && fit.go && fit.low <= 2 && fit.high >= -2 && fit.side && !fit.over, fit);
  check(`${name}: no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
