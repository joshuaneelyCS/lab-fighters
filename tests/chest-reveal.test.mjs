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
  // the loot, one reward at a time: step through the first beats, a frame at a time, watching what is out and what is on the stage
  const beat = await page.evaluate(() => {
    const K = LF.kit.K, S = K.seq, all = document.querySelectorAll('#kitLoot .loot').length, out = [], counts = [], left = [], first = [...document.querySelectorAll('#kitLoot .loot')].findIndex(c => c.classList.contains('drop'));   // the first atom (a training chest's credits come out before it)
    let prev = 0, jump = 0, most = 0, big = 0;
    for (let f = 0; f < 240; f++) {   // four seconds
      LF.kit.step(1 / 60);
      const n = all - S.q.length;   // how many have come out of the case so far
      if (n - prev > 1) jump++;
      if (n > prev) out.push(+K.t.toFixed(2));
      prev = n;
      most = Math.max(most, S.fly.filter(o => o.landed && !o.to).length);   // standing on the stage at once
      const c = S.fly.find(o => o.i === first);
      if (c && c.landed) { counts.push(c.qt.textContent); big = Math.max(big, c.p.getBoundingClientRect().width / c.c.querySelector('.spot').getBoundingClientRect().width); }
      const e = document.getElementById('kitLeft'); if (!e.hidden) left.push(+e.textContent);
    }
    return { out, jump, most, big: +big.toFixed(2), counts: [...new Set(counts)], left: [...new Set(left)], hidden: document.querySelectorAll('#kitLoot .loot:not(.on)').length };
  });
  check('the rewards come out one at a time', beat.jump === 0 && beat.out.length >= 2 && beat.out.every((x, k) => k === 0 || x - beat.out[k - 1] >= 0.8), JSON.stringify(beat.out));
  check('one stands on the stage at a time', beat.most === 1, 'at most ' + beat.most);
  check('centre stage, it is big (far bigger than its place in the tray)', beat.big > 2.5, '×' + beat.big);
  check('the rest wait in the case meanwhile', beat.hidden > 0, beat.hidden + ' still inside');
  check('the first atom\'s amount counts up', beat.counts.length >= 2 && beat.counts.at(-1) === '×2', JSON.stringify(beat.counts));
  check('a graffiti number by the case counts down what is left in it (no badge)', beat.left.length >= 2 && beat.left[0] > beat.left.at(-1) && await page.evaluate(() => document.getElementById('kitLeft').classList.contains('gfx')), JSON.stringify(beat.left));
  await shot(page, '08-one-reward');
  // the rest in real time
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForTimeout(500);
  await shot(page, '08b-next-reward');
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 20000 });
  await page.waitForTimeout(500);
  const end = await state(page);
  check('every card came out of the case', end.cards > 0 && end.landed === end.cards, `${end.landed}/${end.cards}`);
  const seq = await page.evaluate(() => LF.kit.K.seq.done.map(o => ({ bp: o.bp, i: o.i, hold: +(o.hEnd - o.t0).toFixed(2), t0: +o.t0.toFixed(2), home: !o.c.style.transform && !o.root.isConnected })));
  check('each in turn, in order', seq.length === end.cards && seq.every((o, k) => o.i === k && (k === 0 || o.t0 > seq[k - 1].t0 + 0.5)), JSON.stringify(seq.map(o => o.t0)));
  check('the blueprint comes last and holds longest', seq.at(-1).bp && seq.at(-1).hold > Math.max(...seq.slice(0, -1).map(o => o.hold)), JSON.stringify(seq.map(o => o.hold)));
  check('every card ends in its place, and the stage is empty', seq.every(o => o.home) && await page.evaluate(() => !document.querySelector('#kitStage .kst')));
  await page.waitForFunction(() => ![...document.getElementById('kitLoot').children].some(c => c.getAnimations().some(a => !(a instanceof CSSAnimation) && a.playState === 'running')), null, { timeout: 2500 }).catch(() => {});
  const sum = await page.evaluate(() => { const L = document.getElementById('kitLoot'); return { sum: L.classList.contains('sum'), stage: document.getElementById('kit').classList.contains('stage'), still: [...L.children].some(c => c.getAnimations().some(a => !(a instanceof CSSAnimation) && a.playState === 'running')), left: document.getElementById('kitLeft').hidden }; });
  check('the tray has grown into the summary, settled, and the count by the case is gone', sum.sum && !sum.stage && !sum.still && sum.left, JSON.stringify(sum));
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
  await page.waitForFunction(() => LF.kit.K.seq.started, null, { timeout: 4000 });
  await page.evaluate(() => { LF.kit.K.hold = true; });   // time stands still: only taps move it on
  const all = await page.evaluate(() => document.querySelectorAll('#kitLoot .loot').length);
  const outs = [], stage = [];
  const look = () => page.evaluate(() => { const S = LF.kit.K.seq; return { out: document.querySelectorAll('#kitLoot .loot').length - S.q.length, landed: S.fly.filter(o => o.landed && !o.to).length }; });
  for (let k = 0; k < all * 2 + 2; k++) {
    const o = await look(); outs.push(o.out); stage.push(o.landed);
    await page.tap('#kit', { position: { x: 180, y: 300 } });
  }
  const o = await look(); outs.push(o.out);
  check('each tap brings out the next reward, never two at once', outs.every((n, k) => k === 0 || n - outs[k - 1] <= 1) && outs.at(-1) === all && Math.max(...stage) <= 1, JSON.stringify(outs));
  check('a tap lands the one coming at once', await page.evaluate(() => { const it = LF.kit.K.seq.cur; return !it || it.landed || LF.kit.K.t >= it.ta; }));
  await page.evaluate(() => { LF.kit.K.last = performance.now(); LF.kit.K.hold = false; });
  await page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 3000 });
  check('after the last tap they are all out, in their places', await page.evaluate(() => [...document.querySelectorAll('#kitLoot .loot')].every(c => c.classList.contains('on') && !c.style.transform)));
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

// ---- 4. each reward comes up out of the case onto the stage, big: its amount counts up under it, then it flies to its place in the tray ----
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
    for (let f = 0; f < 900 && !(K.seq.cur && K.seq.cur.k === 'C'); f++) LF.kit.step(1 / 60);   // until carbon is just out of the case
    const it = K.seq.cur, g = K.G, slot = it.c.querySelector('.spot').getBoundingClientRect();
    let q = null;
    for (let f = 0; f < 160 && !it.home; f++) {   // a frame at a time until it is in its place in the tray
      LF.kit.step(1 / 60);
      if (it.home) break;
      const r = it.p.getBoundingClientRect();
      out.push({ t: +(K.t - it.t0).toFixed(3), y: Math.round(r.top + r.height / 2), w: Math.round(r.width), f: it.ab.firstElementChild.style.getPropertyValue('--f'), q: +it.q.style.opacity, nm: +it.nm.style.opacity,
        txt: it.qt.textContent, exit: !!it.to });
      if (it.punched && !q) { const c = getComputedStyle(it.qt), b = getComputedStyle(it.q); q = { fontFamily: c.fontFamily, color: c.color, webkitTextStrokeWidth: c.webkitTextStrokeWidth, webkitTextStrokeColor: c.webkitTextStrokeColor, ring: b.borderRadius, bg: b.backgroundColor }; }
    }
    return { sym: it.k, gy: Math.round(g.y), P: Math.round(g.P), sw: Math.round(slot.width), mouth: Math.round(K.pose.y - 30), out, home: it.home, on: it.c.classList.contains('on'), gone: !it.root.isConnected,
      font: q.fontFamily, color: q.color, stroke: q.webkitTextStrokeWidth, sc: q.webkitTextStrokeColor, ring: q.ring === '0px' && q.bg === 'rgba(0, 0, 0, 0)' ? '0px' : q.ring + ' ' + q.bg };
  });
  const up = fl.out.filter(o => o.t < 0.5), stay = fl.out.filter(o => o.t >= 0.5 && !o.exit), away = fl.out.filter(o => o.exit);
  check('carbon is next out', fl.sym === 'C', fl.sym);
  check('it comes up out of the case\'s mouth, small', up[0].y > fl.gy + fl.P * 0.6 && up[0].w < fl.P * 0.6, `${up[0].y} (stage ${fl.gy}), ${up[0].w}px`);
  check('and grows as it rises onto the stage', up.at(-1).w > fl.P * 0.95 && Math.abs(stay[0].y - fl.gy) < 10, `${up.at(-1).w}px, ${stay[0].y} vs ${fl.gy}`);
  check('it lands with a spring, then floats at full size', Math.max(...stay.slice(0, 12).map(o => o.w)) > fl.P * 1.04 && Math.abs(stay.at(-1).w - fl.P) < fl.P * 0.04, JSON.stringify(stay.slice(0, 12).map(o => o.w)));
  check('it rolls as it rises, through its frames, and stands upright on the stage', new Set(up.map(o => o.f)).size >= 4 && stay.at(-1).f === '0', [...new Set(up.map(o => o.f))].join() + ' → ' + stay.at(-1).f);
  check('its amount and name stay hidden while it rises', up.every(o => o.q === 0 && o.nm === 0));
  check('they come up once it lands, counting up to ×6', stay.at(-1).q === 1 && stay.at(-1).nm === 1 && stay.at(-1).txt === '×6' && new Set(stay.map(o => o.txt)).size >= 3, JSON.stringify([...new Set(stay.map(o => o.txt))]));
  check('the amount is in the graffiti font, white with a black outline, out of any circle', /Sedgwick Ave Display/.test(fl.font) && fl.color === 'rgb(255, 255, 255)' && parseFloat(fl.stroke) >= 3 && /^rgb\((\d), (\d), (\d{1,2})\)$/.test(fl.sc) && fl.ring === '0px', JSON.stringify([fl.font, fl.color, fl.stroke, fl.sc, fl.ring]));
  check('then it flies off, shrinking to its place in the tray, and pops in there', away.length > 5 && away.at(-1).w < fl.sw * 1.6 && fl.home && fl.on && fl.gone, JSON.stringify({ end: away.at(-1)?.w, slot: fl.sw, home: fl.home, on: fl.on }));
  // credits: the spinning credit, never the backpack; a shower of small ones when it lands
  await page.evaluate(() => LF.kit.close());
  await page.waitForFunction(() => !LF.kit.K.on && document.getElementById('kit').hidden);   // closed for good before the next one opens
  const cr = await page.evaluate(() => { LF.kit.play({ mats: { O: 2 }, coins: 40 }, 'test', () => {}); LF.kit.K.hold = true; return true; });
  await page.waitForFunction(() => LF.kit.K.ready);
  const coin = await page.evaluate(() => {
    const K = LF.kit.K;
    for (let f = 0; f < 900 && !(K.seq.cur && K.seq.cur.kind === 'coin' && K.seq.cur.landed); f++) LF.kit.step(1 / 60);
    LF.kit.step(0.1);
    const it = K.seq.cur;
    return { pic: !!it.p.querySelector('.crspin'), bag: !!document.querySelector('#kit .crbag'), slot: !!it.c.querySelector('.crspin'), shower: document.querySelectorAll('#kitStage .kst-mini').length };
  });
  check('credits show the spinning credit, in the tray and centre stage, never the backpack', cr && coin.pic && coin.slot && !coin.bag, JSON.stringify(coin));
  check('a shower of small credits flies off it as it lands', coin.shower >= 6, coin.shower + ' small credits');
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
