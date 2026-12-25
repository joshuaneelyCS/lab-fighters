// Headless checks for the new-card event: Craft Construct in the Lab makes the card over the Lab, its blueprint and its atoms coming together.
// Chrome's headless shell, real touch events, no windows.
// Usage: node tests/forge.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const E = (page, fn, arg) => page.evaluate(fn, arg);

// past the training, with the Bouncy Bomb's blueprint (4 C, 6 H) and the atoms for it
const save = () => ({ v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } });

async function open(viewport = { width: 390, height: 844 }, opts = {}) {
  const mobile = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: mobile, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, save());
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.forge);
  await sleep(250);
  return { context, page, errors };
}
async function tap(t, sel) {   // like a player: scroll it into view first if something covers it or it's off screen
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    if (!hit()) e.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error('no ' + sel);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
async function toBlueprint(t) {   // the Lab, the Bouncy Bomb's blueprint open in its panel
  await tap(t, '.nv[data-go="build"]'); await t.page.waitForFunction(() => LF.scr === 'build', null, { timeout: 8000 }); await sleep(400);
  await tap(t, '.hcell[data-k="ball"] .hex'); await t.page.waitForSelector('#dpArt .hx', { timeout: 8000 }); await sleep(500);
  return E(t.page, () => { const R = e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; };
    return { art: R(document.querySelector('#dpArt .hx')), toks: [...document.querySelectorAll('#dpFoot .dp-need li')].map(l => [l.dataset.m, R(l.querySelector('.atom,.apic,i,span') || l)]), lv: document.getElementById('dpLv').textContent }; });
}

// ---- 1. the whole event, stepped frame by frame on a phone ----
{
  const t = await open();
  const bp = await toBlueprint(t);
  check('the Bouncy Bomb\'s blueprint is open in its panel, ready to craft', bp.lv === 'Blueprint' && bp.toks.length === 2, bp);
  await E(t.page, () => { LF.forge.F.hold = true; });   // its clock waits for the test
  const had = await E(t.page, () => [LF.ob.mats.C, LF.ob.mats.H]);
  await tap(t, '#dpMake'); await sleep(120);
  const st = await E(t.page, () => {
    const F = LF.forge.F, fe = document.getElementById('forge'), nav = document.getElementById('nav');
    return { on: F.on, shown: !fe.hidden && getComputedStyle(fe).display !== 'none', z: +getComputedStyle(fe).zIndex, cover: document.elementFromPoint(innerWidth / 2, innerHeight - 30)?.closest('#forge') != null,
      bp: !!F.card.querySelector('.hx.st-bp .hx-bp'), art: document.getElementById('dpArt').classList.contains('hide'), atoms: F.atoms.map(a => a.m), own: LF.ob.own.ball, mats: [LF.ob.mats.C, LF.ob.mats.H], L: F.L, from: F.from };
  });
  check('Craft Construct opens the event over everything, the Lab and its buttons under it', st.on && st.shown && st.cover, st);
  check('the card is yours at once (its atoms spent), whatever happens to the event', st.own === 1 && st.mats.join() === [had[0] - 4, had[1] - 6].join(), { had, now: st.mats });
  check('the blueprint lifts out of the panel: gone from it, in the middle of the screen', st.bp && st.art, st);
  const runs = st.atoms.reduce((a, m, i) => (i && m === st.atoms[i - 1] ? a[a.length - 1]++ : a.push(1), a), []);
  check('one atom for each the recipe takes (4 Carbon, 6 Hydrogen), the elements mixed round the ring', st.atoms.length === 10 && st.atoms.filter(m => m === 'C').length === 4 && Math.max(...runs) <= 2, st.atoms.join(''));
  const run = await E(t.page, () => {
    const F = LF.forge.F, L = F.L, fr = [], hitT = [];
    let prev = 0, jump = 0, fillDown = 0, lastFill = 0, orbit = null, first = null, strain = 0, clipOk = true;
    const end = F.tb + 1.2;
    for (let f = 0; F.t < end && f < 600; f++) {
      LF.forge.step(1 / 60);
      const p = F.pose, t = F.t;
      if (F.hits - prev > 1 && !F.burst) jump++;
      if (F.hits > prev && !F.burst) hitT.push(+t.toFixed(3));
      prev = F.hits;
      if (!F.burst) {
        if (F.fill < lastFill - 1e-6) fillDown++;
        lastFill = F.fill;
        const c = F.card.querySelector('.hx-bp'); if (c && !new RegExp(`inset\\(0(px)? 0(px)? ${(F.fill * 100).toFixed(2).replace(/\.?0+$/, '')}`).test(c.style.clipPath) && F.fill > 0.01) clipOk = false;
      }
      const a0 = F.atoms[0];
      if (!first && t > a0.tOut && a0.x != null) first = { x: a0.x, y: a0.y, src: a0.src };
      if (!orbit && t > F.atoms[0].tIn - 0.05) orbit = F.atoms.map(a => ({ x: a.x, y: a.y, z: a.el.style.zIndex, vis: a.el.style.visibility !== 'hidden' }));
      if (t > F.tc0 + 0.1 && t < F.tb) strain = Math.max(strain, Math.abs(p.x - L.cx));
      fr.push({ t: +t.toFixed(3), x: p.x, y: p.y, s: p.s, ry: p.ry, hits: F.hits, fill: F.fill, burst: F.burst });
    }
    const at = tt => fr.reduce((b, o) => Math.abs(o.t - tt) < Math.abs(b.t - tt) ? o : b);
    return { L: { cx: L.cx, cy: L.cy, cw: L.cw, R: L.R, W: L.W }, FT: LF.forge.FT, tb: F.tb, tc0: F.tc0, start: fr[0], mid: at(LF.forge.FT.fly), turn: at(F.tb + 0.3), turned: at(F.tb + 1), before: at(F.tb - 0.02), hitT, jump, fillDown, clipOk, first, orbit, strain,
      own: F.card.querySelector('.hx').classList.contains('st-own') && !F.card.querySelector('.hx-bp,.hx-grid') && F.card.classList.contains('made'), n: F.atoms.length, hits: F.hits, gone: F.atoms.every(a => a.el.style.visibility === 'hidden') };
  });
  const L = run.L;
  check('it lifts straight from the panel\'s card…', Math.hypot(run.start.x - st.from.x, run.start.y - st.from.y) < 30 && Math.abs(run.start.s * L.cw - st.from.w) < st.from.w * 0.25, { start: run.start, from: st.from });
  check('…into the middle, full size', Math.abs(run.mid.x - L.cx) < 2 && Math.abs(run.mid.y - L.cy) < 8 && Math.abs(run.mid.s - 1) < 0.03, run.mid);
  check('the atoms fly out of the recipe', run.first && Math.hypot(run.first.x - run.first.src.x, run.first.y - run.first.src.y) < 40, run.first);
  const o = run.orbit || [];
  check('they circle the card, some in front of it, some behind', o.length === 10 && o.every(a => a.vis && Math.abs(a.x - L.cx) <= L.R + 2) && o.some(a => a.z === '3') && o.some(a => a.z === '0'), o.map(a => [Math.round(a.x - L.cx), Math.round(a.y - L.cy), a.z]));
  check('then dive in one at a time', run.jump === 0 && run.hitT.length === 10 && run.hitT.every((x, k) => k === 0 || x - run.hitT[k - 1] >= 0.05), JSON.stringify(run.hitT));
  check('and the card fills with its colours from the bottom up, never back', run.fillDown === 0 && run.before.fill > 0.9 && run.clipOk, { down: run.fillDown, before: run.before.fill, clip: run.clipOk });
  check('full, it strains (shaking) before it bursts', run.strain > 1, 'shakes ' + run.strain.toFixed(2) + 'px');
  check('it bursts: the blueprint gone, the card itself, every atom in it', run.own && run.hits === run.n && run.gone, run);
  check('and turns once round to show itself', run.turn.ry > 30 && run.turn.ry < 359 && run.turned.ry === 360, [run.turn.ry, run.turned.ry]);
  await sleep(750);   // (the words come up in real time)
  const words = await E(t.page, () => { const T = document.getElementById('fgT'), N = document.getElementById('fgN'), g = document.createRange(); g.selectNodeContents(T); const r = g.getBoundingClientRect();
    return { t: T.textContent, gfx: T.classList.contains('gfx'), op: +getComputedStyle(T).opacity, n: N.textContent, nop: +getComputedStyle(N).opacity, inside: r.left >= 0 && r.right <= innerWidth && r.top >= 0, box: [r.left, r.right, r.top].map(Math.round), tap: document.getElementById('fgTap').classList.contains('on') }; });
  check('NEW CARD! slams down over it in the graffiti font, its name under it', words.t === 'NEW CARD!' && words.gfx && words.op === 1 && words.n === 'Bouncy Bomb' && words.nop === 1 && words.inside, words);
  check('then Tap to continue', words.tap, words);
  await shot(t, 'forge-01-made');
  await t.page.touchscreen.tap(195, 300);
  const cl = await E(t.page, () => { const F = LF.forge.F; LF.forge.step(0.2); const a = { closing: F.closing, s: F.pose.s }; LF.forge.step(0.5); return { ...a, on: F.on, hidden: document.getElementById('forge').hidden }; });
  await sleep(300);
  const after = await E(t.page, () => ({ lv: document.getElementById('dpLv').textContent, art: document.getElementById('dpArt').classList.contains('hide'), own: !!document.querySelector('#dpArt .hx.st-own'), open: !document.getElementById('dpWrap').hidden && LF.panel.k === 'ball', toast: document.getElementById('toast').textContent, cell: document.querySelector('.hcell[data-k="ball"]').className }));
  check('a tap takes the card back down into the panel, and the event is gone', cl.closing && cl.s < 1 && !cl.on && cl.hidden, cl);
  check('the panel now shows the card, Level 1, and says it is ready', after.lv === 'Level 1' && !after.art && after.own && after.open && /Bouncy Bomb is ready/.test(after.toast) && /s-own/.test(after.cell), after);
  await shot(t, 'forge-02-panel');
  check('no page errors (phone run)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---- 2. in real time: a tap skips to the burst, Escape works like a tap, and the panel stays open ----
{
  const t = await open({ width: 375, height: 667 });
  await toBlueprint(t);
  await tap(t, '#dpMake'); await sleep(400);
  const a = await E(t.page, () => { const F = LF.forge.F; return { t: F.t, hits: F.hits, burst: F.burst }; });
  await t.page.touchscreen.tap(190, 300); await sleep(60);
  const b = await E(t.page, () => { const F = LF.forge.F; return { t: +F.t.toFixed(2), tb: +F.tb.toFixed(2), hits: F.hits, n: F.atoms.length, burst: F.burst, own: !!F.card.querySelector('.hx.st-own') }; });
  check('a tap skips straight to the burst, every atom in', a.t < 1 && !a.burst && b.burst && b.hits === b.n && b.own && b.t >= b.tb, { a, b });
  await t.page.keyboard.press('Escape'); await sleep(80);
  await t.page.keyboard.press('Escape');
  await t.page.waitForFunction(() => !LF.forge.F.on, null, { timeout: 3000 }); await sleep(300);
  const c = await E(t.page, () => ({ open: !document.getElementById('dpWrap').hidden && LF.panel.k === 'ball', lv: document.getElementById('dpLv').textContent }));
  check('Escape moves it on like a tap and never closes the panel under it', c.open && c.lv === 'Level 1', c);
  await shot(t, 'forge-03-small-phone');
  check('no page errors (skip run)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---- 3. a desktop window, a small phone and reduced motion: it fits, and plays through ----
for (const [vp, reduce, name] of [[{ width: 1280, height: 800 }, false, 'desktop'], [{ width: 375, height: 667 }, false, 'small phone'], [{ width: 390, height: 844 }, true, 'reduced motion']]) {
  const t = await open(vp, { reduce });
  await toBlueprint(t);
  await E(t.page, () => { LF.forge.F.hold = true; });
  await tap(t, '#dpMake'); await sleep(100);
  const fit = await E(t.page, () => { const F = LF.forge.F, W = innerWidth, H = innerHeight, out = [];
    for (let f = 0; F.t < F.atoms[0].tIn - 0.05 && f < 400; f++) LF.forge.step(1 / 60);
    for (const a of F.atoms) { const r = a.el.getBoundingClientRect(); out.push(r.left >= 0 && r.right <= W && r.top >= 0 && r.bottom <= H); }
    const c = F.card.getBoundingClientRect();
    return { atoms: out.every(Boolean), card: c.left >= 0 && c.right <= W && c.top >= 0 && c.bottom <= H, cw: Math.round(c.width) }; });
  check(`${name}: the card and its ring of atoms fit the screen`, fit.atoms && fit.card, fit);
  await E(t.page, () => { LF.forge.F.last = performance.now(); LF.forge.F.hold = false; });
  await t.page.waitForFunction(() => LF.forge.F.shown, null, { timeout: 6000 });
  await sleep(500);
  await shot(t, 'forge-04-' + name.replace(' ', '-'));
  await t.page.touchscreen.tap(vp.width / 2, vp.height / 2);
  await t.page.waitForFunction(() => !LF.forge.F.on, null, { timeout: 3000 }); await sleep(300);
  check(`${name}: plays through, back to the panel at Level 1`, await E(t.page, () => document.getElementById('dpLv').textContent === 'Level 1' && LF.ob.own.ball === 1));
  check(`${name}: no page errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
