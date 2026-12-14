// Headless checks for the chest reveal (the Lab Kit case). Chrome's headless shell, no windows.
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });

async function open(viewport, opts = {}) {
  const mobile = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 3 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.kit);
  // a fresh profile that has just won its first training game (or n of them)
  await page.evaluate(([n, hold]) => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.kit.K.hold = hold; for (let i = 1; i <= n; i++) LF.awardChest(i); LF.goHome(); }, [opts.chests ?? 1, !!opts.hold]);   // a won chest opens by itself (hold: its clock waits for the test)
  await page.waitForTimeout(150);
  return { context, page, errors };
}
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const state = page => page.evaluate(() => { const K = LF.kit.K, p = K.pose; return { on: K.on, t: +K.t.toFixed(3), frame: p && p.frame, y: p && Math.round(p.y), rot: p && +p.rot.toFixed(3), parts: K.parts.length, shown: K.shown, cards: document.querySelectorAll('#kitLoot .loot').length, landed: document.querySelectorAll('#kitLoot .loot.on').length }; });

// ---- 1. the whole reveal, stepped frame by frame on a phone ----
{
  const { page, errors, context } = await open({ width: 390, height: 844 }, { hold: true });
  await page.waitForFunction(() => LF.kit.K.ready);
  check('a won chest never waits on the home screen: its reveal opens over everything at once', await page.evaluate(() => document.getElementById('crate').hidden && !document.getElementById('kit').hidden && LF.ob.opened === 1 && LF.kit.K.t === 0));
  await page.evaluate(() => LF.kit.step(0.25)); await shot(page, '00-fading-in');
  check('the lab fades dark into it (half way at a quarter second)', await page.evaluate(() => { const c = document.getElementById('kitCv'), x = c.getContext('2d'), d = x.getImageData(c.width / 2 | 0, 4, 1, 1).data; return d[3] > 60 && d[3] < 200; }));
  const beats = [[0.45, '01-light'], [0.84, '02-falling'], [1.03, '03-impact'], [1.3, '04-wobble'], [2.45, '05-straining'], [2.76, '06-burst'], [2.98, '07-open']];
  let now = 0.25;   // already a quarter second in
  const seen = {};
  for (const [t, name] of beats) {
    await page.evaluate(d => LF.kit.step(d), t - now); now = t;
    seen[name] = await state(page);
    await shot(page, name);
  }
  check('the case is off screen before it drops', (await page.evaluate(() => LF.kit.pose(0.5).a)) === 0);
  check('it falls from above the screen', seen['02-falling'].y < 422, JSON.stringify(seen['02-falling']));
  check('it lands on the floor and squashes', seen['03-impact'].y === Math.round(844 * 0.6), JSON.stringify(seen['03-impact']));
  check('it wobbles after landing', Math.abs(seen['04-wobble'].rot) > 0.01, 'rot ' + seen['04-wobble'].rot);
  check('it stays shut until the burst', seen['05-straining'].frame === 0);
  check('the lid falls open at the burst', seen['07-open'].frame >= 5, 'frame ' + seen['07-open'].frame);
  check('sparkles fly', seen['06-burst'].parts > 60, 'particles ' + seen['06-burst'].parts);
  // the loot, one reward at a time: step through the first two beats, a frame at a time, watching what is out
  const beat = await page.evaluate(() => {
    const K = LF.kit.K, out = [], counts = [], left = [], first = [...document.querySelectorAll('#kitLoot .loot')].findIndex(c => c.classList.contains('drop'));   // the first atom (a training chest's coins come out before it)
    let prev = 0, jump = 0;
    for (let f = 0; f < 180; f++) {   // three seconds
      LF.kit.step(1 / 60);
      const on = document.querySelectorAll('#kitLoot .loot.on').length;
      if (on - prev > 1) jump++;
      if (on > prev) out.push(+K.t.toFixed(2));
      prev = on;
      const c = K.seq.fly.find(o => o.i === first);   // the first atom, until it is home
      if (c) counts.push(c.q.textContent);
      left.push(K.seq.q.length);
    }
    return { out, jump, counts: [...new Set(counts)], left: [...new Set(left)], hidden: document.querySelectorAll('#kitLoot .loot:not(.on)').length };
  });
  check('the rewards come out one at a time', beat.jump === 0 && beat.out.length >= 2 && beat.out.every((x, k) => k === 0 || x - beat.out[k - 1] >= 0.8), JSON.stringify(beat.out));
  check('the rest wait in the case meanwhile', beat.hidden > 0, beat.hidden + ' still inside');
  check('the first atom\'s amount counts up', beat.counts.length >= 2 && beat.counts.at(-1) === '×2', JSON.stringify(beat.counts));
  check('the badge on the case counts down', beat.left.length >= 2 && beat.left[0] > beat.left.at(-1), JSON.stringify(beat.left));
  await shot(page, '08-one-reward');
  // the rest in real time
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForTimeout(500);
  await shot(page, '08b-next-reward');
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 20000 });
  await page.waitForTimeout(500);
  const end = await state(page);
  check('every card came out of the case', end.cards > 0 && end.landed === end.cards, `${end.landed}/${end.cards}`);
  const seq = await page.evaluate(() => LF.kit.K.seq.done.map(o => ({ bp: o.bp, i: o.i, hold: +(o.hEnd - o.t0).toFixed(2), t0: +o.t0.toFixed(2), home: !o.c.style.transform })));
  check('each in turn, in order', seq.length === end.cards && seq.every((o, k) => o.i === k && (k === 0 || o.t0 > seq[k - 1].t0 + 0.5)), JSON.stringify(seq.map(o => o.t0)));
  check('the blueprint comes last and holds longest', seq.at(-1).bp && seq.at(-1).hold > Math.max(...seq.slice(0, -1).map(o => o.hold)), JSON.stringify(seq.map(o => o.hold)));
  check('every card ends in its place', seq.every(o => o.home));
  check('the chest\'s blueprint is among them', await page.evaluate(() => !!document.querySelector('#kitLoot .loot.bp')));
  check('the title and the Collect button show', await page.evaluate(() => document.getElementById('kitT').textContent === 'Chest opened!' && !document.getElementById('kitGo').hidden));
  await shot(page, '09-collect');
  await page.tap('#kitGo', { force: true });
  await page.waitForFunction(() => document.getElementById('kit').hidden, null, { timeout: 3000 });
  await page.waitForTimeout(400);
  const home = await page.evaluate(() => ({ t: document.getElementById('hmT').textContent, loot: !document.getElementById('loot').hidden, crate: document.getElementById('crate').hidden, go: document.getElementById('hmGo').textContent, step: LF.ob.step }));
  check('back home: just the robot (nothing from the chest listed over it), and the guide moves on', home.t === 'Atoms ready' && !home.loot && home.crate && home.go === 'Upgrade cards' && home.step === 'upgrade', JSON.stringify(home));
  await shot(page, '10-home-after');
  check('no page errors (phone run)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. tapping skips: to the burst, then each tap the next reward ----
{
  const { page, errors, context } = await open({ width: 375, height: 667 }, { chests: 3 });
  await page.waitForTimeout(400);
  await page.tap('#kit', { position: { x: 180, y: 300 } });
  const t1 = await page.evaluate(() => LF.kit.K.t);
  check('a tap skips to the burst', t1 >= LF_KT_POP() - 0.1 && t1 < 2.9, 't ' + t1.toFixed(2));
  await page.waitForFunction(() => document.querySelectorAll('#kitLoot .loot.on').length > 0, null, { timeout: 4000 });
  await page.evaluate(() => { LF.kit.K.hold = true; });   // time stands still: only taps move it on
  const all = await page.evaluate(() => document.querySelectorAll('#kitLoot .loot').length);
  const ons = [await page.evaluate(() => document.querySelectorAll('#kitLoot .loot.on').length)];
  for (let k = 0; k < all; k++) {
    await page.tap('#kit', { position: { x: 180, y: 300 } });
    ons.push(await page.evaluate(() => document.querySelectorAll('#kitLoot .loot.on').length));
  }
  check('each tap brings out the next reward, one at a time', ons.slice(0, all).every((n, k) => n === k + 1) && ons[all] === all, JSON.stringify(ons));
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 3000 });
  check('after the last tap they are all out', await page.evaluate(() => [...document.querySelectorAll('#kitLoot .loot')].every(c => c.classList.contains('on') && !c.style.transform)));
  await page.waitForTimeout(500);
  await shot(page, '11-small-phone-many');
  await page.tap('#kitGo', { force: true });
  await page.waitForFunction(() => LF.ob.opened === 2, null, { timeout: 3000 });
  await page.waitForTimeout(300);
  const next = await page.evaluate(() => ({ crate: !document.getElementById('crate').hidden, reveal: LF.kit.K.on && !document.getElementById('kit').hidden, step: LF.ob.step, opened: LF.ob.opened, won: LF.ob.won }));
  check('with more chests won, the next one opens straight after', !next.crate && next.reveal && next.step === 'chest' && next.opened === 2 && next.won === 3, JSON.stringify(next));
  check('no page errors (skip run)', errors.length === 0, errors.join(' | '));
  await context.close();
}
function LF_KT_POP() { return 2.7; }

// ---- 3. a desktop window, and reduced motion ----
for (const [vp, reduce, name] of [[{ width: 1280, height: 800 }, false, '12-desktop'], [{ width: 390, height: 844 }, true, '13-reduced-motion']]) {
  const { page, errors, context } = await open(vp, { reduce });
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 20000 });
  await page.waitForTimeout(600);
  await shot(page, name);
  check(`${name}: plays through to Collect`, await page.evaluate(() => !document.getElementById('kitGo').hidden));
  check(`${name}: no page errors`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. elements come out as the atoms themselves: thrown up out of the case, falling onto their place, bouncing, then how many ----
{
  const { page, errors, context } = await open({ width: 390, height: 844 }, { chests: 0 });
  await page.evaluate(() => { LF.kit.play({ mats: { O: 4, C: 6, Na: 2 }, bp: 'hand' }, 'test', () => {}); LF.kit.K.hold = true; });
  await page.waitForFunction(() => LF.kit.K.ready);
  const look = await page.evaluate(() => [...document.querySelectorAll('#kitLoot .loot')].map(c => {
    const s = getComputedStyle(c), p = c.querySelector('.apic');
    return { cls: c.className.replace(/\s*(on|in)\b/g, ''), card: s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none',
      pic: p ? /data:image\/webp/.test(getComputedStyle(p).backgroundImage) : false, words: [...c.children].filter(e => e.matches('.q,b')).map(e => e.tagName === 'B' ? 'name' : 'count') };
  }));
  check('elements are atoms, not cards: no card behind them', look.filter(o => /drop/.test(o.cls)).length === 3 && look.filter(o => /drop/.test(o.cls)).every(o => !o.card), JSON.stringify(look));
  const models = await page.evaluate(() => Object.keys(ATOMS));
  check('carbon and oxygen show their models; an element with no model yet keeps its round atom', look.filter(o => /drop/.test(o.cls)).every(o => o.pic === models.includes(/at-(\w+)/.exec(o.cls)[1])) && models.includes('C') && models.includes('O'), JSON.stringify(look.map(o => [o.cls, o.pic])));
  check('the amount, then the name under it', look.filter(o => /drop/.test(o.cls)).every(o => o.words.join() === 'count,name'));
  check('the new card shows as the card itself, no panel behind it', !look.at(-1).card && /bp/.test(look.at(-1).cls) && await page.evaluate(() => !!document.querySelector('#kitLoot .loot.bp .card-ic')));
  const fl = await page.evaluate(() => {
    const K = LF.kit.K, out = [];
    for (let f = 0; f < 600 && !(K.seq.cur && K.seq.cur.m === 'C'); f++) LF.kit.step(1 / 60);   // until carbon is just out of the case
    const it = K.seq.cur;
    for (let f = 0; f < 90; f++) {   // a second and a half, a frame at a time (it is placed from the frame after it comes out)
      LF.kit.step(1 / 60);
      const r = it.ab.getBoundingClientRect(), y = r.top + r.height / 2;
      out.push({ t: +(K.t - it.t0).toFixed(3), y: Math.round(y), f: it.ab.firstElementChild.style.getPropertyValue('--f'), q: it.q.style.opacity, nm: it.nm.style.opacity,   // hidden in the air ('0'), shown (fading in, in real time) once it lands ('')
        txt: it.q.textContent, sh: +it.sh.style.opacity || 0, tr: it.ab.style.transform });
    }
    return { sym: it.m, y0: Math.round(it.y0), ey: Math.round(it.ey), out, home: it.home, f: it.ab.firstElementChild.style.getPropertyValue('--f'), tr: it.ab.style.transform };
  });
  const air = fl.out.filter(o => o.t < 0.66), after = fl.out.filter(o => o.t >= 0.66), top = Math.min(...air.map(o => o.y));
  check('carbon is next out', fl.sym === 'C', fl.sym);
  check('it starts at the case\'s mouth (one frame of its throw away)', Math.abs(air[0].y - fl.y0) < 50, `${air[0].y} vs mouth ${fl.y0}`);
  check('thrown up, higher than its place', top < fl.ey - 40, `top ${top}, place ${fl.ey}`);
  check('then it falls onto its place', Math.abs(after[0].y - fl.ey) < 8, `${after[0].y} vs ${fl.ey}`);
  const hop = after.slice(6);
  check('it bounces up off it', Math.min(...hop.map(o => o.y)) < fl.ey - 6, JSON.stringify(after.map(o => o.y)));
  check('it rolls as it flies, through its frames', new Set(air.map(o => o.f)).size >= 6, [...new Set(air.map(o => o.f))].join());
  check('and comes to rest upright, on frame 0, in its place', fl.home && fl.f === '0' && !fl.tr, JSON.stringify({ home: fl.home, f: fl.f, tr: fl.tr }));
  check('its amount and name stay hidden while it is in the air', air.every(o => o.q === '0' && o.nm === '0'));
  check('they come up when it lands, counting up to ×6', after.at(-1).q === '' && after.at(-1).nm === '' && after.at(-1).txt === '×6' && new Set(after.map(o => o.txt)).size >= 3, JSON.stringify([...new Set(after.map(o => o.txt))]) + ' ' + JSON.stringify(after.at(-1)));
  check('its shadow darkens under its place as it comes down', air.at(-1).sh > 0.8 && air[0].sh === 0, `${air[0].sh} → ${air.at(-1).sh}`);
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 8000 });
  await page.waitForTimeout(300);
  await shot(page, '14-atoms');
  check('no page errors (atoms)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 5. each tier is its own case: the briefcase, the toolbox, the crate, bigger as they go ----
{
  const { page, errors, context } = await open({ width: 390, height: 844 }, { chests: 0 });
  const seen = {};
  for (const tier of ['small', 'large', 'advanced']) {
    await page.evaluate(tier => { LF.kit.play({ mats: { O: 4, C: 6 }, bp: 'hand' }, 'test', () => {}, { tier }); LF.kit.K.hold = true; }, tier);
    await page.waitForFunction(tier => LF.kit.K.ready && LF.kit.K.tier === tier, tier, { timeout: 15000 });
    await page.evaluate(() => LF.kit.step(1.8));   // landed and settled, still shut
    const shut = await page.evaluate(() => ({ frame: LF.kit.K.pose.frame, y: Math.round(LF.kit.K.pose.y) }));
    await shot(page, '15-tier-' + tier + '-shut');
    await page.evaluate(() => LF.kit.step(1.8));   // the burst, lid open
    seen[tier] = await page.evaluate(() => { const K = LF.kit.K, M = LF.kit.M; return { kind: M.kind || 'briefcase', frames: K.img.length, glow: K.glow.length,
      loaded: K.img.every(i => i.naturalWidth > 0) && K.glow.every(i => i.naturalWidth > 0), w: Math.round(K.L.s * (M.right[0] - M.left[0])), frame: K.pose && K.pose.frame, on: K.on && !document.getElementById('kit').hidden }; });
    seen[tier].shut = shut;
    await shot(page, '15-tier-' + tier);
    await page.evaluate(() => LF.kit.close());
    await page.waitForFunction(() => !LF.kit.K.on && document.getElementById('kit').hidden);   // closed for good before the next tier opens
  }
  const S = seen.small, L = seen.large, A = seen.advanced;
  check('a small case is the briefcase, a large one the toolbox, an advanced one the crate', S.kind === 'briefcase' && L.kind === 'toolbox' && A.kind === 'crate', JSON.stringify([S.kind, L.kind, A.kind]));
  check('every tier has all its frames and glows loaded', [S, L, A].every(o => o.loaded && o.frames === 7 && o.glow === 7), JSON.stringify([S, L, A].map(o => [o.frames, o.glow, o.loaded])));
  check('the reveal stays on screen through each tier', [S, L, A].every(o => o.on), JSON.stringify([S.on, L.on, A.on]));
  check('each lands on the floor shut, then opens its lid', [S, L, A].every(o => o.shut.frame === 0 && o.shut.y === Math.round(844 * 0.6) && o.frame >= 5), JSON.stringify([S, L, A].map(o => [o.shut.frame, o.shut.y, o.frame])));
  check('bigger tiers are drawn bigger, and all fit the phone', S.w < L.w && L.w < A.w && A.w < 390 * 0.85, JSON.stringify([S.w, L.w, A.w]));
  const icons = await page.evaluate(() => ['small', 'large', 'advanced'].map(t => LFUI.H.caseIcon(t)));
  check('the shop and shelf show each tier as its own case', icons.every(i => /^data:image\/webp/.test(i)) && new Set(icons).size === 3, JSON.stringify(icons.map(i => i.length)));
  check('no page errors (tiers)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
