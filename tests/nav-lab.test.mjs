// Headless checks for the bottom navigation, the honeycomb Lab and the construct panel. Chrome headless shell, real touch events, no windows.
// Usage: node tests/nav-lab.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=3,4 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const base = () => ({ v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } });
const MID = () => ({ v: 5, step: 'make', got: true, won: 2, opened: 2, chest: 0, old: false,
  mats: { Na: 2, Cl: 2, Si: 2, O: 4, H: 10, F: 2, C: 5, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 0, ball: 0, laser: 0, mirror: 0 }, bp: { crawler: 1, hand: 1, ball: 0, laser: 0, mirror: 0 } });
const CHEST1 = () => ({ v: 5, step: 'chest', got: true, won: 1, opened: 0, chest: 1, old: false,
  mats: { Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 }, bp: { crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 } });

async function open(ob, viewport = { width: 390, height: 844 }, query = '') {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function forgeThrough(t) {   // the new-card event Craft Construct opens over the Lab: tap through it like a player, until it has gone back into the panel
  await t.page.waitForFunction(() => LF.forge.F.on, null, { timeout: 2000 });
  for (let i = 0; i < 8 && await E(t.page, () => LF.forge.F.on && !LF.forge.F.closing); i++) { await t.page.touchscreen.tap(195, 300); await sleep(450); }
  await t.page.waitForFunction(() => !LF.forge.F.on, null, { timeout: 3000 }); await sleep(300);
}
// an element with a 3D model (ATOMS) is drawn as its picture with its symbol on a chip; one without, as a tile with its atomic number
const rect = (page, sel) => E(page, s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
// in training: Dr. Sky's lines tapped through, then the one thing the hand points at (see: only looked at)
async function guided(t, sel, see) {
  for (let i = 0; i < 80; i++) {
    const n = await E(t.page, () => { const n = LFUI.guide.now; return n && { at: n.at, at0: n.at0 }; });
    if (n && n.at0 === 'talk') { await t.page.touchscreen.tap(60, 120); await sleep(200); continue; }
    if (n && n.at0 === 'point' && n.at === sel) { if (see) return true; const r = await E(t.page, q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel); await t.page.touchscreen.tap(...r); return true; }
    await sleep(100);
  }
  throw new Error('the hand never pointed at ' + sel + ': ' + JSON.stringify(await E(t.page, () => LFUI.guide.now)));
}
async function tap(t, sel) {   // like a player: scroll it into view first if something covers it or it's off screen
  await settle(t.page);
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
async function swipe(t, x0, y0, x1, y1, ms = 220, steps = 12) {
  await settle(t.page);
  const pt = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(x0, y0) });
  for (let i = 1; i <= steps; i++) { await sleep(ms / steps); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
// Headless Chrome draws the robot on Home in software and copies its picture back for every frame both pages are on: on a busy machine a
// slide can stand still for seconds. So nothing here goes by the clock:
// a page slide over, and the page that slid away put away (one that never is still fails the check that follows)
const pgAnims = `document.getAnimations().filter(a => a.effect && a.effect.target && !a.effect.pseudoElement && /^pg/.test(a.effect.target.id))`;
const settle = page => page.waitForFunction(`!document.querySelector('.pg.peek') && !${pgAnims}.some(a => a.playState === 'running')`, null, { timeout: 20000 }).catch(() => {});
// two pages' slide, caught while it runs: where each is 90 ms in, and its timing
const sliding = async (page, a, b) => {
  const h = await page.waitForFunction(`(() => {
    const an = ${pgAnims}, on = id => an.find(x => x.effect.target.id === id), two = ['${a}', '${b}'];
    if (!two.every(on)) return null;
    const at90 = id => { const x = on(id), t = x.currentTime; x.currentTime = 90; const m = new DOMMatrix(getComputedStyle(x.effect.target).transform).m41; x.currentTime = t; return Math.round(m); };
    return { ${a}: at90('${a}'), ${b}: at90('${b}'), anim: an.map(x => ({ id: x.effect.target.id, d: x.effect.getTiming().duration, e: x.effect.getTiming().easing })) };
  })()`, null, { timeout: 20000 }).catch(() => null);
  return h ? h.jsonValue() : { anim: [] };
};
const state = async page => { await settle(page); return E(page, () => ({ scr: LF.scr, page: LF.page, shell: !document.getElementById('shell').hidden,
  navOn: [...document.querySelectorAll('.nv')].filter(b => b.classList.contains('on')).map(b => b.dataset.go),
  cur: document.querySelector('.nv[aria-current="page"]')?.dataset.go || null,
  vis: ['pgSb', 'pgLab', 'pgHome', 'pgShop', 'pgSoc', 'pgDuel'].filter(id => getComputedStyle(document.getElementById(id)).visibility === 'visible') })); };
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

// ---------- 1. a first run starts on Home, with the menu bar; the arena comes with FIGHT, without it ----------
if (want(1)) {
  const t = await open(null);
  const s = await state(t.page);
  check('first run opens on Home, the bar showing', s.scr === 'home' && s.shell && s.cur === 'home', s);
  await E(t.page, () => LF.tutStart()); const a = await state(t.page);
  check('the training\'s arena hides the bar', a.scr === 'arena' && !a.shell, a);
  check('no errors on a first run', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. navigation: Sandbox, Laboratory, Battle (Home), Shop, Social; Duel opens from Social, Rewards from tapping the robot ----------
if (want(2)) {
  const t = await open(base());
  let s = await state(t.page);
  check('a finished save opens on Home with the bar showing', s.scr === 'home' && s.shell && s.cur === 'home' && s.vis.join() === 'pgHome', s);
  const nav = await E(t.page, () => { const n = document.getElementById('nav').getBoundingClientRect(), b = [...document.querySelectorAll('.nv')].map(e => { const r = e.getBoundingClientRect(); return { w: r.width, cx: r.left + r.width / 2, label: e.textContent.trim(), icon: !!e.querySelector('svg use') }; }); return { top: n.top, bottom: n.bottom, left: n.left, right: n.right, b, vh: innerHeight, vw: innerWidth }; });
  check('five destinations, each with an icon and a short label', nav.b.length === 5 && nav.b.every(b => b.icon && b.label.length <= 10), nav.b.map(b => b.label));
  const ws = nav.b.map(b => b.w), gaps = nav.b.slice(1).map((b, i) => b.cx - nav.b[i].cx);
  check('items evenly distributed across the bar', Math.max(...ws) - Math.min(...ws) < 1 && Math.max(...gaps) - Math.min(...gaps) < 1, { ws, gaps });
  check('the bar floats just above the bottom edge, centred, inset from the sides', nav.vh - nav.bottom >= 16 && nav.vh - nav.bottom <= 30 && nav.left >= 8 && Math.abs((nav.vw - nav.right) - nav.left) < 1, nav);
  const homeBtns = await E(t.page, () => [...document.querySelectorAll('#pages button')].filter(b => b.offsetParent && /home/i.test(b.textContent)).map(b => b.textContent.trim()));
  check('no Home buttons left at the top of the menu pages', homeBtns.length === 0, homeBtns);
  const hl0 = await E(t.page, () => getComputedStyle(document.getElementById('nvHl')).getPropertyValue('--x').trim());
  await sleep(400);   // the cards' grow-and-shrink settles
  const active = await E(t.page, () => { const b = document.querySelector('.nv.on'), o = [...document.querySelectorAll('.nv:not(.on)')], cs = e => getComputedStyle(e), w = e => e.querySelector('.nvcard').getBoundingClientRect().width / e.querySelector('.nvcard').offsetWidth,
      lit = e => getComputedStyle(e.querySelector('.nvglass'), '::after'), clear = e => getComputedStyle(e.querySelector('.nvglass'), '::before');
    return { onColor: cs(b).color, offColor: cs(o[0]).color, onScale: +w(b).toFixed(3), offScale: o.map(e => +w(e).toFixed(3)), onLit: +lit(b).opacity, offLit: o.map(e => +lit(e).opacity), onClear: +clear(b).opacity, offClear: o.map(e => +clear(e).opacity),
      glass: /^url\("data:image\/webp/.test(clear(b).backgroundImage), litGlass: /^url\("data:image\/webp/.test(lit(b).backgroundImage), labels: [...document.querySelectorAll('.nv span')].map(s => s.getBoundingClientRect().width > 10) }; });
  // the hologram bar (the owner's picture): every card says its name; the open one grows and the pool's purple light shines up into its
  // glass (that picture replaces the clear one, since the glass is see-through), the others shrink a little
  check('current destination: colour change, purple light in its glass, it grows and the others shrink', hl0 === '2' && active.onColor !== active.offColor && active.onScale > 1.05 && active.offScale.every(v => v < 0.97)
    && active.glass && active.litGlass && active.onLit === 1 && active.offLit.every(v => v === 0) && active.onClear === 0 && active.offClear.every(v => v === 1) && active.labels.every(Boolean), active);
  const holo = await E(t.page, () => { const n = document.getElementById('nav').getBoundingClientRect(), pool = document.querySelector('#nav .nvcore').getBoundingClientRect(), cs = e => getComputedStyle(e),
      beams = [...document.querySelectorAll('#nav .nvbeam')], root = cs(document.documentElement),
      tex = ['floor', 'disc', 'ringa', 'ringb', 'ripple', 'flare', 'haze', 'dust', 'bloom', 'lit', 'glint', 'card', 'cardon', 'beam', 'beamon'].filter(k => /^url\(data:image\/webp/.test(root.getPropertyValue('--hn-' + k).trim().replace(/["']/g, '')));
    return { poolX: Math.round(pool.left + pool.width / 2 - (n.left + n.width / 2)), poolBelow: pool.top + pool.height / 2 > n.bottom, beams: beams.length,
      lean: beams.map(e => Math.sign(Math.round(parseFloat(e.style.getPropertyValue('--sk')) || 0))), skewed: beams.every(e => cs(e).transform !== 'none' || e === beams[2]),
      added: [beams[0], document.querySelector('#nav .nv-pool'), document.querySelector('#nav .nvhaze'), document.getElementById('nvHl')].map(e => cs(e).mixBlendMode), tex: tex.length }; });
  // rendered light (tools/holo_nav.mjs): every texture embedded, the light added (plus-lighter) rather than painted over, and each beam leaning in to the pool
  check('a pool of light under the middle of the bar, a beam from every card leaning into it, all of it rendered light added up', Math.abs(holo.poolX) <= 1 && holo.poolBelow && holo.beams === 5
    && holo.lean.join() === '1,1,0,-1,-1' && holo.skewed && holo.added.every(m => m === 'plus-lighter') && holo.tex === 15, holo);
  await shot(t, '01-home');

  const navR0 = await rect(t.page, '#nav');
  await tap(t, '.nv[data-go="build"]');
  const mid = await sliding(t.page, 'pgLab', 'pgHome');
  const navR1 = await rect(t.page, '#nav');
  check('Home → Lab slides right (the Lab is to the left on the bar)', mid.pgLab < 0 && mid.pgHome > 0, mid);
  check('transition is ~280 ms with easing', mid.anim.length === 2 && mid.anim.every(a => a.d >= 250 && a.d <= 300 && /cubic-bezier/.test(a.e)), mid.anim);
  check('the bar stays put while the pages move', JSON.stringify(navR0) === JSON.stringify(navR1));
  await sleep(320);
  s = await state(t.page);
  check('Lab is current, Home slid away', s.scr === 'build' && s.cur === 'build' && s.vis.join() === 'pgLab', s);
  await tap(t, '.nv[data-go="social"]'); await sleep(400);
  await tap(t, '#socS [data-act="duel"]');
  const mid2 = await sliding(t.page, 'pgDuel', 'pgSoc');
  check('Social → Duel a friend slides in from the right', mid2.pgDuel > 0 && mid2.pgSoc < 0, mid2);
  await sleep(1700);   // initNet waits ~1.5 s for Claude before using invite links
  s = await state(t.page);
  const duel = await E(t.page, () => ({ link: !document.getElementById('link').hidden, lobby: !document.getElementById('lobby').hidden, go: document.getElementById('lnGo').textContent, back: document.getElementById('lnX').hidden, text: document.getElementById('duelS').innerText }));
  check('Duel page shows the invite-link card (the bar keeps Social lit)', s.scr === 'duel' && s.cur === 'social' && duel.link && !duel.lobby && duel.go === 'Create invite link' && duel.back, { s, duel });
  await shot(t, '05-duel');
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  s = await state(t.page);
  check('Duel → Home', s.scr === 'home' && s.vis.join() === 'pgHome', s);

  // swiping
  await swipe(t, 320, 420, 70, 430);
  await sleep(400); s = await state(t.page);
  check('swipe left on Battle goes to the Shop', s.scr === 'shop', s);
  await swipe(t, 320, 420, 70, 430); await sleep(400); s = await state(t.page);
  check('and on to Social', s.scr === 'social' && s.vis.join() === 'pgSoc', s);
  await swipe(t, 320, 420, 70, 430); await sleep(400); s = await state(t.page);
  check('swiping past the last page just springs back', s.scr === 'social' && s.vis.join() === 'pgSoc', s);
  await swipe(t, 60, 420, 330, 410); await sleep(400);
  await swipe(t, 60, 420, 330, 410); await sleep(400);
  await swipe(t, 60, 420, 330, 410); await sleep(400); s = await state(t.page);
  check('three swipes right go Social → Shop → Battle → Lab', s.scr === 'build' && s.vis.join() === 'pgLab', s);
  await swipe(t, 60, 420, 330, 410); await sleep(400); s = await state(t.page);
  check('one more goes straight into the Sandbox, a ready arena', s.scr === 'arena' && await E(t.page, () => !!LF.prog.SB), s);
  check('...with the bottom bar still there, the Sandbox lit', await E(t.page, () => !!document.getElementById('nav').getClientRects().length && document.querySelector('.nv.on')?.dataset.go === 'sandbox'));
  await tap(t, '.nv[data-go="build"]'); await sleep(450); s = await state(t.page);
  check('and its Lab tab brings you back to the Lab, every page back in place (the Sandbox\'s board kept for later)', s.scr === 'build' && s.vis.join() === 'pgLab' && await E(t.page, () => !!LF.prog.SB && !/\bsb[mo]\b/.test(document.getElementById('shell').className) && [...document.querySelectorAll('#pages > .pg')].every(p => p.style.transform === '' && !p.classList.contains('peek'))), s);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  await swipe(t, 250, 420, 200, 425, 500); await sleep(400);
  s = await state(t.page);
  check('a short slow swipe springs back', s.scr === 'build' && s.vis.join() === 'pgLab', s);
  const spearCell = await rect(t.page, '.hcell[data-k="spear"]');
  await swipe(t, spearCell.cx + 70, spearCell.cy, spearCell.cx, spearCell.cy, 500); await sleep(400);   // a drag that springs back, released over a card
  s = await state(t.page);
  check('a drag released over a card does not open it', s.scr === 'build' && !(await E(t.page, () => LF.panel.k || !document.getElementById('dpWrap').hidden)), s);
  await swipe(t, 200, 600, 205, 380, 250); await sleep(400); s = await state(t.page);
  check('a vertical drag on the Lab is a scroll, not a page change', s.scr === 'build', s);
  // the robot on Battle opens nothing; what Chemical X gives is at the flask, the daily gifts in the present (exhibits, daily-gift)
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  check('no Rewards or Collection on the bar', await E(t.page, () => !document.querySelector('.nv[data-go="rewards"],.nv[data-go="coll"]')));
  await tap(t, '#botTap'); await sleep(400); s = await state(t.page);
  check('tapping the robot opens nothing', s.scr === 'home' && s.cur === 'home' && s.vis.join() === 'pgHome' && await E(t.page, () => !LFUI.daily.state().open && !LFUI.exhibits.on && !document.querySelector('.ov')), s);

  // battles hide the bar
  await tap(t, '.nv[data-go="social"]'); await sleep(400);
  await tap(t, '#socS [data-act="practice"]'); await sleep(200);
  s = await state(t.page);
  const arena = await E(t.page, () => ({ phase: LF.G.phase, navShown: !!document.getElementById('nav').offsetParent }));
  check('Battle hides the bar (the battle owns the screen)', s.scr === 'arena' && !s.shell && !arena.navShown, { s, arena });
  const star = await E(t.page, () => { const G = LF.G; LF.manual(true); LF.bot(false); LF.step(G.gate + 0.5);   // (the start wall down first: a star thrown before then breaks on it)
    LF.shoot('p', 200, LF.H * 0.8); LF.step(6); return { gate: G.gate, hp: G.b.hp, max: G.b.max, want: G.b.max - LF.STAND.k * LF.CARDS.spear.lv[G.p.lv.spear - 1] }; });   // (the bot's health goes by your level; up the middle, into its robot: double)
  check('battle still plays (a thrown star hurts the bot)', star.gate === 0 && star.hp < star.max && star.hp === star.want, star);
  await E(t.page, () => { LF.manual(false); LF.bot(true); });
  const btns = await E(t.page, () => ['homeB', 'mute'].filter(id => { const b = document.getElementById(id); return b && b.offsetParent; }));
  check('a battle has no Home or Sound button: the arena has the whole screen', btns.length === 0, btns);
  await E(t.page, () => LFUI.H.goHome()); await sleep(400);
  s = await state(t.page);
  check('back from a battle, the bar is back on Home', s.scr === 'home' && s.shell && s.cur === 'home', s);
  check('no errors while navigating', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the Lab: honeycomb, each card's atoms and copies bar, the one-screen panel, upgrading with atoms ----------
// an upgrade takes 2, 4 or 10 of the construct's own cards and credits. Atoms make cards in the Creation Lab (tests/creation), and never stand in for them
const LAB = () => ({ v: 8, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 3, Si: 6, O: 13, H: 24, F: 6, C: 14, Ag: 4, Li: 2 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 }, cards: { spear: 3, wall: 6, crawler: 4 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1, bear: 1, battery: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 } });
const panelInfo = page => E(page, () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
  const $ = id => document.getElementById(id), sc = $('dpSc'), pg = [...sc.querySelectorAll('.dp-page')], box = document.querySelector('.dp-box'), tx = e => e ? e.innerText.replace(/\s+/g, ' ').trim() : null;
  return { dp: R($('dp')), box: R(box), nav: R($('nav')), hero: R($('dpHero').firstElementChild), art: R($('dpArt')), artHidden: $('dpArt').classList.contains('hide'),
    ring: getComputedStyle($('dpArt'), '::before').content, frame1: [$('dpArt').querySelector('.hx').className, getComputedStyle($('dpArt').querySelector('.hx')).getPropertyValue('--rc')], drop: !!$('dpDrop') || !!document.querySelector('#dp .dp-drop'),
    bar: $('dpBar').hidden ? null : { r: R($('dpBar')), t: $('dpBar').textContent, ready: $('dpBar').classList.contains('ready'), arrow: !!$('dpBar').querySelector('svg'), w: $('dpBar').querySelector('i').style.width },
    name: $('dpName').textContent, nameR: R($('dpName')), lv: $('dpLv').textContent, lvR: R($('dpLv')), chips: [...$('dpChips').children].map(tx), chipR: [...$('dpChips').children].map(R),
    x: R($('dpX')), xBg: getComputedStyle($('dpX')).backgroundImage, frame: R(document.querySelector('.dp-pg')), foot: tx($('dpFoot')), footR: R($('dpFoot')),
    dots: [...$('dpDots').children].map(d => d.getAttribute('aria-current')), pages: pg.map(p => p.getAttribute('aria-label')), over: pg.map(p => p.scrollHeight - p.clientHeight), boxOver: box.scrollHeight - box.clientHeight,
    shown: Math.round(sc.scrollLeft / sc.clientWidth), cast: tx(sc.querySelector('.dp-act .dp-cast')), anims: sc.querySelector('.dp-act .act').getAnimations({ subtree: true }).length, clip: !!sc.querySelector('.dp-act video.clip'),
    desc: sc.querySelector('.dp-desc')?.textContent || '', descShown: !!sc.querySelector('.dp-desc') && getComputedStyle(sc.querySelector('.dp-desc')).display !== 'none', stats: [...sc.querySelectorAll('.sg div')].map(tx),
    rows: [...$('dpFoot').querySelectorAll('.dp-need li')].map(l => [l.dataset.m, l.querySelector('b').textContent, tx(l.querySelector('small'))]), short: [...$('dpFoot').querySelectorAll('.dp-need li.short')].map(l => l.dataset.m),
    needR: R($('dpFoot').querySelector('.dp-need')), makeR: R($('dpMake')),
    up: $('dpUp') ? { off: $('dpUp').classList.contains('off'), ready: $('dpUp').classList.contains('ready'), t: tx($('dpUp')), bg: getComputedStyle($('dpUp')).backgroundImage } : null,
    qty: !!document.querySelector('#dp .qty,#dpCraft,#dpQ'), make: $('dpMake') ? $('dpMake').textContent : null };
});
const cardOf = (page, k) => E(page, k => { const c = document.querySelector(`.hcell[data-k="${k}"]`), hb = c.querySelector('.hb'), bar = hb.querySelector('.hbar'), cs = bar && getComputedStyle(bar);
  return { cls: hb.className, lv: hb.querySelector('b').textContent, atoms: [...hb.querySelectorAll('.ha>span')].map(s => [s.querySelector('.ab').className.match(/at-(\w+)/)[1], s.textContent]), lo: [...hb.querySelectorAll('.ha>span.lo')].map(s => s.querySelector('.ab').className.match(/at-(\w+)/)[1]),
    t: bar ? bar.textContent : null, ok: !!bar && bar.classList.contains('ok'), arrow: !!bar && !!bar.querySelector('svg'), p: cs && cs.getPropertyValue('--p').trim(), green: cs ? getComputedStyle(bar, '::before').backgroundImage : '', label: c.querySelector('.hex').getAttribute('aria-label') }; }, k);
if (want(3)) {
  const t = await open(LAB());
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lab = await E(t.page, () => {
    const cells = [...document.querySelectorAll('#cardsL .hcell')].map(c => { const r = c.getBoundingClientRect(); return { k: c.dataset.k || 'soon', st: c.className, x: r.left, y: r.top, w: r.width, h: r.height }; });
    const rows = {}; for (const c of cells) (rows[Math.round(c.y)] ||= []).push(c);
    const comb = document.getElementById('cardsL').getBoundingClientRect(), head = document.querySelector('.lab-head');
    return { tabs: document.querySelectorAll('.tab,[role=tab]').length, craftList: /Craft &|Upgrade<small/.test(document.getElementById('build').innerHTML), cells, rows: Object.values(rows).map(r => r.map(c => c.k)), comb: { l: comb.left, r: comb.right },
      inv: !!document.getElementById('inv'), headAtoms: head.querySelectorAll('.atile,.ab,.inv-i').length, headH: Math.round(head.getBoundingClientRect().height) };
  });
  check('two tabs, Constructs and Create, and no crafting list among the constructs', lab.tabs === 2 && !lab.craftList);
  check('every construct appears (22, and MORE SOON to fill the last row)', lab.cells.length === 23 && lab.cells.filter(c => c.k !== 'soon').length === 22 && lab.cells[10].k === 'well' && lab.cells[11].k === 'slime' && lab.cells[12].k === 'fungus' && lab.cells[13].k === 'puffs' && lab.cells[14].k === 'tree', lab.cells.map(c => c.k));
  check('rows of three, two, three, two, and so on', JSON.stringify(lab.rows.map(r => r.length)) === '[3,2,3,2,3,2,3,2,3]', lab.rows);
  const [r0, r1] = [lab.rows[0].map(k => lab.cells.find(c => c.k === k)), lab.rows[1].map(k => lab.cells.find(c => c.k === k))];
  const nest = r1.map((c, i) => Math.abs(c.x + c.w / 2 - ((r0[i].x + r0[i].w / 2) + (r0[i + 1].x + r0[i + 1].w / 2)) / 2));
  const gapX = r0[1].x - (r0[0].x + r0[0].w), gapY = r1[0].y - r0[0].y - r0[0].h * 0.75;
  check('two-card rows centred between, hexes nested with even spacing', Math.max(...nest) < 0.6 && gapX > 4 && Math.abs(gapY - gapX * 0.866) < 0.6, { nest, gapX, gapY });
  check('comb fits the screen width', lab.cells.every(c => c.x >= lab.comb.l - 0.5 && c.x + c.w <= lab.comb.r + 0.5), lab.comb);
  check('no atoms bar above the honeycomb: just the title and the tabs', !lab.inv && lab.headAtoms === 0 && lab.headH < 125, lab);
  let sp = await cardOf(t.page, 'spear');
  const wall = await cardOf(t.page, 'wall'), crawler = await cardOf(t.page, 'crawler'), ball = await cardOf(t.page, 'ball');
  check('the cards show no atoms: just the level, and how far it is to the next', [sp, wall, crawler, ball].every(c => c.atoms.length === 0) && await E(t.page, () => document.querySelectorAll('#cardsL .hb .ha,#cardsL .hb .ab').length === 0), { sp: sp.atoms, wall: wall.atoms });
  check('the star: Lv 3, 3/10 toward the next (its 3 cards of the 10 Level 4 takes), the bar 30% full and blue', sp.lv === 'Lv 3' && sp.t === '3/10' && +sp.p === 0.3 && /115, 228, 247/.test(sp.green) && !sp.ok && !sp.arrow && !/ready/.test(sp.cls) && sp.label === 'Salt Ninja Star: level 3, 3 of 10 cards to level 4', sp);
  check('the wall: 6 cards of the 4 it needs: Lv 2 with a full green bar, 6/4, an upgrade arrow, and it glows', wall.lv === 'Lv 2' && wall.t === '6/4' && +wall.p === 1 && wall.ok && wall.arrow && /ready/.test(wall.cls) && /134, 247, 166/.test(wall.green) && /upgrade available/.test(wall.label), wall);
  check('the crawler: an upgrade arrow too', crawler.arrow && crawler.ok && /ready/.test(crawler.cls), crawler);
  check('blueprint state on the Bouncy Bomb', /hb bp/.test(ball.cls) && ball.lv === 'Blueprint' && await E(t.page, () => !!document.querySelector('.hcell[data-k="ball"] .hx.st-bp .hx-grid svg') && getComputedStyle(document.querySelector('.hcell[data-k="ball"] .hx-bp')).mixBlendMode === 'color'), ball);
  check('Lab nav item shows a dot (an upgrade is waiting)', await E(t.page, () => !document.getElementById('nvLab').hidden));
  // the bar is the cards you hold now, whatever atoms you have
  await E(t.page, () => { LF.ob.cards.spear = 20; LF.openBuild(); });
  const sp20 = await cardOf(t.page, 'spear');
  await E(t.page, () => { LF.ob.cards.spear = 0; LF.ob.mats.Cl = 20; LF.openBuild(); });
  const sp0 = await cardOf(t.page, 'spear');
  await E(t.page, () => { LF.ob.cards.spear = 3; LF.ob.mats.Cl = 3; LF.openBuild(); });
  check('20 cards: the star gets its upgrade arrow; none, and it has none, for all its 20 Na and 20 Cl', sp20.ok && sp20.arrow && /upgrade available/.test(sp20.label) && sp0.t === '0/10' && +sp0.p === 0 && !sp0.arrow && !/ready/.test(sp0.cls), { sp20, sp0 });
  const purse = await E(t.page, () => { const c = LFProgress.coins(); LF.ob.cards.spear = 20; LFProgress.spend(c); LF.openBuild(); return c; });
  const poor = await cardOf(t.page, 'spear');
  await E(t.page, c => { LF.ob.cards.spear = 3; LFProgress.pro.coins = c; LF.openBuild(); }, purse);
  check('enough copies but no coins: the bar is full and green, with no arrow and no glow', poor.t === '20/10' && poor.ok && !poor.arrow && !/ready/.test(poor.cls), poor);
  // the badges: over the cards of the next row, off the art, and a tap on one (or on a card's own corner) is a tap on that card
  const bg = await E(t.page, () => [...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => {
    const r = c.getBoundingClientRect(), b = c.querySelector('.hb').getBoundingClientRect(), k = c.dataset.k, at = (x, y) => document.elementFromPoint(x, y)?.closest('button.hex')?.dataset.k, ins = 5;
    const inView = b.bottom < document.getElementById('nav').getBoundingClientRect().top - 20;
    return { k, top: +((b.top - r.top) / r.height).toFixed(3), low: +((b.bottom - r.top) / r.height).toFixed(3), w: +(b.width / r.width).toFixed(2), inView, hits: [[b.left + ins, b.top + ins], [b.right - ins, b.top + ins], [b.left + ins, b.bottom - ins], [b.right - ins, b.bottom - ins], [r.left + r.width / 2, r.top + r.height / 2], [r.left + r.width * 0.12, r.top + r.height * 0.74], [r.left + r.width * 0.88, r.top + r.height * 0.74]].map(p => at(...p)) };
  }));
  check('every badge starts below the card\'s lower corners (75%), stays on its card and is no wider than it', bg.every(b => b.top > 0.75 && b.low < 1 && b.w <= 1), bg.map(b => [b.k, b.top, b.low, b.w]));
  check('tapping a card, its badge or its lower corners always means that card', bg.filter(b => b.inView).length >= 7 && bg.filter(b => b.inView).every(b => b.hits.every(h => h === b.k)), bg.map(b => [b.k, b.inView, b.hits.join()]));
  await shot(t, '02-lab');

  // one plain blue bar, no second colour in it
  await E(t.page, () => { LF.ob.cards.spear = 5; });
  await tap(t, '.hcell[data-k="spear"] .hb'); await sleep(450);
  const mix = await E(t.page, () => ({ t: document.getElementById('dpBar').textContent, fills: [...document.querySelectorAll('#dpBar i')].map(i => [i.style.width, getComputedStyle(i).backgroundImage]) }));
  check('tapping the star\'s badge opens the star; 5 cards are one blue bar, 5/10', await E(t.page, () => document.getElementById('dpName').textContent) === 'Salt Ninja Star' && mix.t === '5/10' && mix.fills.length === 1 && /^50(\.0)?%$/.test(mix.fills[0][0]) && /127, 214, 255/.test(mix.fills[0][1]), mix);
  await tap(t, '#dpX'); await sleep(450);
  await E(t.page, () => { LF.ob.cards.spear = 3; LF.openBuild(); });

  // open the Salt Ninja Star
  await tap(t, '.hcell[data-k="spear"] .hex');
  await sleep(60);
  const pop = await E(t.page, () => { const q = s => document.querySelector(s), own = e => getComputedStyle(e); return { stay: own(q('.hcell[data-k="spear"]')).opacity, art: own(q('#dpArt .hx')).visibility, loose: [...document.body.children].filter(e => e.querySelector(':scope > .hx')).length, wrap: !q('#dpWrap').hidden, blur: own(q('#dpDim')).backdropFilter }; });
  check('tapping a card: the panel pops up with the card in it, over a dimmed, blurred Lab; nothing flies, and the card in the Lab stays', pop.stay === '1' && pop.art === 'visible' && pop.loose === 0 && pop.wrap && /blur/.test(pop.blur), pop);
  await sleep(450);
  let pan = await panelInfo(t.page);
  check('the panel fits on one screen above the bar: nothing in it scrolls', pan.dp.t >= 0 && pan.box.b <= pan.nav.t + 0.5 && pan.boxOver <= 0 && pan.over.every(o => o <= 0) && !pan.artHidden, pan);
  check('the construct stands over the panel\'s top edge, centred', pan.hero.t < pan.box.t && pan.hero.b > pan.box.t && Math.abs(pan.hero.l + pan.hero.w / 2 - (pan.box.l + pan.box.w / 2)) < 2, { hero: pan.hero, box: pan.box });
  check('top left: the card as the Lab shows it, its frame in its rarity\'s colour (a Standard\'s white), no ring round it and no cooldown drop on it', pan.art.l - pan.box.l < 30 && pan.art.t - pan.box.t < 40 && !pan.drop && pan.ring === 'none' && /\brar\b/.test(pan.frame1[0]) && pan.frame1[1].trim() === '#f3f6ff', pan);
  check('under the card: its copies toward the next level, 3/10 and still blue', pan.bar && pan.bar.t === '3/10' && !pan.bar.ready && !pan.bar.arrow && /^30(\.0)?%$/.test(pan.bar.w) && pan.bar.r.t >= pan.art.b - 1 && Math.abs(pan.bar.r.l + pan.bar.r.w / 2 - (pan.art.l + pan.art.w / 2)) < 3, pan.bar);
  check('top right: the big name, "Level 3" under it, then Rarity and Type side by side', pan.name === 'Salt Ninja Star' && pan.nameR.l > pan.art.r && pan.lv === 'Level 3' && pan.lvR.t >= pan.nameR.b - 2 && JSON.stringify(pan.chips) === '["RARITY Standard","TYPE Projectile"]' && Math.abs(pan.chipR[0].t - pan.chipR[1].t) < 1 && pan.chipR[0].r <= pan.chipR[1].l && pan.chipR[0].t >= pan.lvR.b - 1, pan);
  check('a red ✕ at the panel\'s top right', pan.x.r > pan.box.r - 20 && pan.x.t < pan.box.t + 10 && /224, 40, 58/.test(pan.xBg), pan.x);
  check('the middle: a framed pager of two pages, on the construct in action (its recorded plays, or its sketch)', JSON.stringify(pan.pages) === '["In action","Statistics"]' && pan.dots.join() === 'true,false' && pan.shown === 0 && pan.cast === 'Draw ^, then hold, slide, let go' && (pan.clip || pan.anims >= 2) && pan.frame.t > pan.art.b && pan.frame.b < pan.footR.t + 1, pan);
  check('the bottom: Upgrade with its coin cost, greyed, and how many it\'s short of, with Create to make them', pan.up && pan.up.t === 'Upgrade 200' && pan.up.off && /7 more constructs Create/.test(pan.foot) && pan.footR.b <= pan.box.b && !pan.qty, pan);
  const starH = pan.hero.h;
  await tap(t, '#dpUp'); await sleep(120);
  check('tapping Upgrade while short says what\'s missing and changes nothing', await E(t.page, () => LF.ob.lvl.spear === 3 && LFProgress.coins() === 5000 && LF.ob.mats.Na === 20 && /^Needs 7 more constructs$/.test(document.getElementById('toast').textContent)));
  await shot(t, '03-panel-owned');
  // swipe the pager to the statistics, tap the dot for the atoms
  const pr = await rect(t.page, '#dpSc');
  await swipe(t, pr.x + pr.w * 0.8, pr.cy, pr.x + pr.w * 0.15, pr.cy, 200); await sleep(700);
  pan = await panelInfo(t.page);
  check('swiping the pager shows the statistics, and the dots follow', pan.shown === 1 && pan.dots.join() === 'false,true', { shown: pan.shown, dots: pan.dots });
  check('statistics: a short description, the next level\'s gains in green', pan.descShown && pan.desc.length > 20 && pan.desc.length < 160 && /^Damage 60 ?\+6$/.test(pan.stats[0]) && pan.stats.some(s => /Cooldown 9 s/.test(s)), { desc: pan.desc, shown: pan.descShown, stats: pan.stats });
  check('no third page: an owned card\'s footer is Upgrade, with no recipe beside it', pan.rows.length === 0 && pan.dots.length === 2, pan.rows);
  await tap(t, '#dpX'); await sleep(450);

  // more cards (a case, say): the star is ready
  await E(t.page, () => { LF.ob.cards.spear = 20; LF.openBuild(); });
  await tap(t, '.hcell[data-k="spear"] .hex'); await sleep(450);
  pan = await panelInfo(t.page);
  const spR = await cardOf(t.page, 'spear');
  check('enough cards: 20/10 turns green with an arrow, Upgrade lights up, the card glows, nothing short', pan.bar.t === '20/10' && pan.bar.ready && pan.bar.arrow && !pan.up.off && pan.up.ready && /Level 4 is ready/.test(pan.foot) && pan.short.length === 0 && /ready/.test(spR.cls), { bar: pan.bar, up: pan.up, foot: pan.foot, cell: spR.cls });
  await sleep(500);
  await shot(t, '03c-panel-ready');
  await tap(t, '#dpUp'); await sleep(80);
  const flying = await E(t.page, () => document.querySelectorAll('.atile.fly').length);
  await sleep(100);
  const up = await E(t.page, () => ({ lv: LF.ob.lvl.spear, na: LF.ob.mats.Na, cl: LF.ob.mats.Cl, coins: LFProgress.coins(), saved: JSON.parse(localStorage.labfighters), text: document.getElementById('dpLv').textContent, pop: document.querySelector('#dpArt .pop')?.textContent, glow: document.getElementById('dpArt').classList.contains('lvup') }));
  check('upgrade: no atoms fly, for it takes none', flying === 0, flying);
  check('it spends 10 cards and 200 coins, and no atoms: level 4, glow and level pop, all saved', up.lv === 4 && up.na === 20 && up.cl === 3 && up.coins === 4800 && up.saved.ob.lvl.spear === 4 && up.saved.ob.cards.spear === 10 && up.saved.pro.coins === 4800 && !('copies' in up.saved.ob) && up.text === 'Level 4' && up.pop === 'Level 4!' && up.glow, { ...up, saved: undefined });
  pan = await panelInfo(t.page);
  check('no top level: level 4 goes on to 5 for 20 copies and 350 coins, its gain in green', pan.up && pan.up.t === 'Upgrade 350' && pan.up.off && pan.bar && pan.bar.t === '10/20' && /10 more constructs Create/.test(pan.foot) && /^Damage 66 ?\+6$/.test(pan.stats[0]) && pan.over.every(o => o <= 0), pan);
  await sleep(900);
  await shot(t, '03d-panel-level-4');

  // close: the panel goes, and the Lab is as it was
  await tap(t, '#dpX'); await sleep(60);
  const cl = await E(t.page, () => ({ closing: document.getElementById('dpWrap').className, stay: getComputedStyle(document.querySelector('.hcell[data-k="spear"]')).opacity }));
  await sleep(400);
  sp = await cardOf(t.page, 'spear');
  const cl2 = await E(t.page, () => ({ hidden: document.getElementById('dpWrap').hidden }));
  check('closing: the panel goes, the card in the Lab never left, now Lv 4 with no Max bar', cl.closing === 'closing' && cl.stay === '1' && cl2.hidden && sp.lv === 'Lv 4' && !/max/.test(sp.cls) && sp.t === '10/20' && sp.atoms.length === 0, { cl, cl2, sp });

  // a Variant: ten cards for its upgrade, three levels at once
  await E(t.page, () => { LF.ob.cards.hand = 10; LF.ob.mats.C = 4; LF.ob.mats.H = 8; LF.openBuild(); });
  await tap(t, '.hcell[data-k="hand"] .hex'); await sleep(450);
  pan = await panelInfo(t.page);
  check('the Ninja Star stands smaller over the panel than the others', starH < pan.hero.h * 0.75, { starH, handH: pan.hero.h });
  check('the hand: ten of the 2 it takes, Upgrade 1,100 for its three levels', pan.lv === 'Level 3' && pan.bar.t === '10/2' && pan.bar.ready && pan.up.t === 'Upgrade 1,100' && pan.up.ready && /Level 6 is ready/.test(pan.foot), pan);
  await tap(t, '#dpUp'); await sleep(300);
  await tap(t, '#dpX'); await sleep(450);
  const cr = await cardOf(t.page, 'crawler'), hd = await E(t.page, () => ({ lv: LF.ob.lvl.hand, C: LF.ob.mats.C, H: LF.ob.mats.H }));
  check('the hand\'s upgrade takes its cards alone: the atoms stay, and the crawler\'s arrow with them', hd.lv === 6 && hd.C === 4 && hd.H === 8 && cr.t === '4/4' && cr.arrow && /ready/.test(cr.cls), { hd, cr });

  // blueprint → manufactured
  await tap(t, '.hcell[data-k="ball"] .hex'); await sleep(450);
  const bp = await panelInfo(t.page);
  const bpArt = await E(t.page, () => !!document.querySelector('#dpArt .hx.st-bp'));
  check('blueprint panel: bottom left, each atom it takes as have/need (Carbon 4/4, Hydrogen 8/6), beside Craft Construct', bp.lv === 'Blueprint' && bpArt && JSON.stringify(bp.rows) === '[["C","4/4","Carbon"],["H","8/6","Hydrogen"]]' && bp.short.length === 0 && bp.make === 'Craft Construct' && bp.needR.r <= bp.makeR.l && bp.needR.l - bp.box.l < 40 && bp.needR.b <= bp.box.b && !bp.up && !bp.bar && bp.stats.length > 0, bp);
  await shot(t, '04-panel-blueprint');
  await tap(t, '#dpMake'); await sleep(600);
  const mk = await E(t.page, () => ({ forge: LF.forge.F.on && !document.getElementById('forge').hidden, card: !!document.querySelector('#fgStage .fg-card .hx'), art: document.getElementById('dpArt').classList.contains('hide'), own: LF.ob.own.ball, mats: [LF.ob.mats.C, LF.ob.mats.H], cell: document.querySelector('.hcell[data-k="ball"]').className }));
  check('Craft Construct: the new card is made over the Lab (its blueprint lifted out of the panel), and is yours at once', mk.forge && mk.card && mk.art && mk.own === 1 && mk.mats.join() === '0,2' && /s-own/.test(mk.cell), mk);
  await forgeThrough(t);
  const mk2 = await panelInfo(t.page);
  check('…then the panel turns into the owned view (Level 1, cards 0/2, its lesson, Upgrade 50)', mk2.lv === 'Level 1' && mk2.bar && mk2.bar.t === '0/2' && mk2.up && mk2.up.t === 'Upgrade 50' && mk2.up.off && /Learn/.test(mk2.foot) && !mk2.qty, mk2);
  await shot(t, '04b-panel-made');
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  check('tapping the Lab button again closes the panel', await E(t.page, () => document.getElementById('dpWrap').hidden && !LF.panel.k));
  check('no errors in the Lab', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. locked constructs say their clearance; a card made after training has its lesson ----------
if (want(4)) {
  const t = await open(MID(), { width: 375, height: 667 });
  check('a save from partway through the old, longer training: its end is celebrated, once', await E(t.page, () => LFProgress.tutorialDone() && !!document.getElementById('tdone')));
  await tap(t, '#tdone [data-act="go"]'); await t.page.waitForFunction(() => !document.getElementById('tdone')); await sleep(300);
  await t.page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(300);   // its credits fall first: until they are in, a tap only hurries them
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lk = await E(t.page, () => ({ st: Object.fromEntries([...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => [c.dataset.k, c.className.replace('hcell ', '')])),
    lock: !!document.querySelector('.hcell[data-k="frog"] .hx-lk svg'), lbl: document.querySelector('.hcell[data-k="frog"] .hb').textContent, dark: getComputedStyle(document.querySelector('.hcell[data-k="frog"] .hx-face')).filter }));
  check('three ownership states side by side', lk.st.spear.includes('s-own') && lk.st.hand.includes('s-bp') && lk.st.laser.includes('s-bp') && lk.st.frog.includes('s-lock') && lk.st.well.includes('s-lock'), lk.st);
  check('locked: darkened art with its silhouette still showing, centred padlock, and the clearance that opens it', lk.lock && lk.lbl === 'Clearance 5' && (v => v > 0.25 && v < 0.5)(+(/brightness\(([\d.]+)/.exec(lk.dark) || [])[1]), lk);
  await shot(t, '06-lab-states');
  await tap(t, '.hcell[data-k="frog"] .hex'); await sleep(450);
  const lp = await E(t.page, () => ({ lv: document.getElementById('dpLv').textContent, foot: document.getElementById('dpFoot').innerText, steps: [...document.querySelectorAll('.steps li')].map(l => [l.className, l.innerText.replace(/\s+/g, ' ')]), btns: [...document.querySelectorAll('#dpSc button, #dpFoot button')].length, stats: document.querySelectorAll('.sg').length }));
  check('locked panel says which clearance opens it, and the Chemical X it takes', lp.lv === 'Locked' && /Opens at Clearance 5\s*1800/.test(lp.foot.replace(/,/g, '')) && lp.steps.length === 0, lp);
  check('locked panel has nothing to craft', lp.btns === 0, lp);
  await shot(t, '07-panel-locked');
  await tap(t, '#dpX'); await sleep(450);
  await tap(t, '.hcell[data-k="hand"] .hex'); await sleep(450);
  await tap(t, '#dpMake'); await forgeThrough(t);
  const hd = await E(t.page, () => ({ own: LF.ob.own.hand, step: LF.ob.step, learn: (document.getElementById('dpLearn') || {}).textContent, up: !!document.getElementById('dpUp') }));
  check('the Rubber Hand made: its panel offers its lesson, beside Upgrade', hd.own === 1 && hd.step === 'done' && hd.learn === 'Learn' && hd.up, hd);
  await shot(t, '07b-panel-learn');
  check('no errors (locked / training)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the first chest → create with its atoms → upgrade → build, all in the panel ----------
if (want(5)) {
  const t = await open(CHEST1());
  await t.page.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'talk', null, { timeout: 8000 });   // the game was closed on the win card: Dr. Sky brings you the briefcase you left behind
  check('a won briefcase that wasn\'t opened: Dr. Sky has it, on Home', await E(t.page, () => LF.scr === 'home' && /briefcase/.test(LFUI.guide.now.say) && document.getElementById('gdGo').textContent === 'Open it' && !LF.kit.K.on));
  await sleep(500); await t.page.touchscreen.tap(60, 120); await sleep(300);
  check('tapped, its reveal opens', await E(t.page, () => LF.kit.K.on && !document.getElementById('kit').hidden && LF.ob.opened === 1));
  await t.page.waitForFunction(() => LF.kit.K.ready, null, { timeout: 5000 });
  for (let i = 0; i < 14 && !(await E(t.page, () => LF.kit.K.shown)); i++) { await t.page.touchscreen.tap(195, 300); await sleep(350); }   // like a player: a tap per reward
  await t.page.waitForFunction(() => LF.kit.K.shown, null, { timeout: 15000 });
  check('the chest reveal hands out every reward, then Collect', await E(t.page, () => !document.getElementById('kitGo').hidden && [...document.querySelectorAll('#kitLoot .loot')].every(e => e.classList.contains('on'))));
  await tap(t, '#kitGo');
  await t.page.waitForFunction(() => document.getElementById('kit').hidden, null, { timeout: 3000 }); await sleep(300);
  const c = await E(t.page, () => ({ step: LF.ob.step, go: document.querySelector('#hub .hbattle').textContent, dot: !document.getElementById('nvLab').hidden, coins: LFProgress.coins() }));
  check('chest opened: its 100 coins paid, FIGHT still says FIGHT, and the Lab button has a dot', c.step === 'upgrade' && c.go === 'FIGHT' && c.dot && c.coins === 100, c);
  await guided(t, '.nv[data-go="build"]'); await sleep(400);
  check('the Lab opens on your constructs, the star with none of its 2 cards yet', await E(t.page, () => LF.scr === 'build' && document.querySelector('.hcell[data-k="spear"] .hbar').textContent === '0/2'));
  await guided(t, '#labMake'); await sleep(400);
  check('off to the Creation Lab, pointing at the Salt Ninja Star: its 2 Na and 2 Cl make 2', await E(t.page, () => document.querySelector('#makeL .hcell.guide')?.dataset.k === 'spear' && document.querySelector('#makeL [data-k="spear"] .hb').textContent === '×2'));
  await guided(t, '#makeL .hcell[data-k="spear"] .hex'); await sleep(450); await guided(t, '#dpNew'); await t.page.waitForFunction(() => !LF.panel.busy && !document.querySelector('.hl'), null, { timeout: 15000 });
  check('both made at once, of all 2 Na and 2 Cl', await E(t.page, () => LF.ob.cards.spear === 2 && LF.ob.mats.Na === 0 && LF.ob.mats.Cl === 0 && LF.ob.step === 'upgrade'));
  await guided(t, '#dpSw'); await sleep(450);
  const s1 = await E(t.page, () => ({ pulse: document.getElementById('dpUp').classList.contains('pulse'), ready: document.getElementById('dpUp').classList.contains('ready'), cost: document.querySelector('#dpUp small').textContent, crafting: !!document.querySelector('#dpCraft,#dpQ') }));
  check('its Upgrade button pulses, costing 50 coins even in training, with nothing to craft first', s1.pulse && s1.ready && s1.cost === '50' && !s1.crafting, s1);
  await guided(t, '#dpUp'); await sleep(300);
  const s2 = await E(t.page, () => ({ step: LF.ob.step, lv: LF.ob.lvl.spear, na: LF.ob.mats.Na, cl: LF.ob.mats.Cl, coins: LFProgress.coins() }));
  check('upgrade done (its 2 cards and 50 coins spent): on to creating the Acid Crawler', s2.step === 'create' && s2.lv === 2 && s2.na === 0 && s2.cl === 0 && s2.coins === 50, s2);
  await guided(t, '#dpX'); await sleep(450);
  const gk = await E(t.page, () => document.querySelector('.hcell.guide')?.dataset.k);
  check('the guide moves to the crawler', gk === 'crawler', gk);
  await guided(t, '.hcell[data-k="crawler"] .hex'); await sleep(450);
  await guided(t, '#dpMake'); await forgeThrough(t);
  const s3 = await E(t.page, () => ({ step: LF.ob.step, own: LF.ob.own.crawler, mats: LF.ob.mats }));
  check('Acid Crawler made: the Bouncy Bomb is next, its atoms still there', s3.step === 'create' && s3.own === 1 && s3.mats.H === 6 && s3.mats.C === 4 && s3.mats.F === 0, s3);
  await guided(t, '#dpX'); await sleep(450);
  await guided(t, '.hcell[data-k="ball"] .hex'); await sleep(450);
  await guided(t, '#dpMake'); await forgeThrough(t);
  const s4 = await E(t.page, () => ({ step: LF.ob.step, own: LF.ob.own.ball, mats: LF.ob.mats }));
  check('...built too: their lessons are next, every atom used', s4.step === 'crawl' && s4.own === 1 && s4.mats.H === 0 && s4.mats.C === 0, s4);
  await guided(t, '.nv[data-go="home"]'); await sleep(400);
  check('Home: FIGHT is next', await guided(t, '#hub .hbattle', true));
  check('no errors in the first-run flow', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. scroll positions survive page changes and the panel ----------
if (want(6)) {
  const t = await open(base(), { width: 360, height: 520 });
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const max = await E(t.page, () => { const s = document.getElementById('paneCards'); s.scrollTop = 9999; return s.scrollTop; });
  check('the Lab scrolls on a short screen', max > 20, max);
  await tap(t, '.nv[data-go="home"]'); await sleep(400);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const back = await E(t.page, () => document.getElementById('paneCards').scrollTop);
  check('Lab scroll position kept across Home and back', Math.abs(back - max) < 1, { max, back });
  const cell = await E(t.page, () => { const c = [...document.querySelectorAll('.hcell[data-k]')].filter(e => { const r = e.getBoundingClientRect(); return r.top > 100 && r.bottom < innerHeight - 90; }).pop(); return c && c.dataset.k; });
  await tap(t, `.hcell[data-k="${cell}"] .hex`); await sleep(450);
  await tap(t, '#dpX'); await sleep(450);
  const after = await E(t.page, () => document.getElementById('paneCards').scrollTop);
  check('closing a panel returns to the same collection scroll position', Math.abs(after - max) < 1, { cell, max, after });
  await t.context.close();
}

// ---------- 7. an invite link opens the Duel page ----------
if (want(7)) {
  const t = await open(base(), undefined, '?duel=abcdef23');
  await sleep(1700);
  const d = await E(t.page, () => ({ scr: LF.scr, link: !document.getElementById('link').hidden, t: document.getElementById('lnT').textContent, go: document.getElementById('lnGo').textContent }));
  check('an invite link lands on the Duel page, ready to join', d.scr === 'duel' && d.link && /invited/.test(d.t) && d.go === 'Join the duel', d);
  await t.context.close();
}

// ---------- 8. older saves still load ----------
if (want(8)) {
  const v4 = { v: 4, step: 'done', got: true, won: 5, opened: 5, mats: { Na: 3, Cl: 3, Si: 1, O: 2, H: 4, F: 1, C: 2, Ag: 0 }, copies: { spear: 1, wall: 3, crawler: 0, hand: 0, ball: 1, laser: 0, mirror: 0 }, lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 }, own: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } };
  const t = await open(v4);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const s = await E(t.page, () => ({ v: LF.ob.v, n: document.querySelectorAll('.hcell.s-own').length, wall: document.querySelector('.hcell[data-k="wall"] .hb b').textContent, bar: !!document.querySelector('.hcell[data-k="wall"] .hbar.ok svg'), copies: LF.ob.copies, Na: LF.ob.mats.Na, Si: LF.ob.mats.Si }));
  check('a v4 save loads into the new Lab, its crafted copies turned back into their atoms (1 star: +1 Na; 3 walls: +3 Si)', s.v === 9 && s.n === 7 && s.wall === 'Lv 2' && s.copies === undefined && s.Na === 4 && s.Si === 4 && !s.bar, s);
  check('no errors with an old save', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. phone sizes ----------
if (want(9)) for (const vp of [{ width: 320, height: 568 }, { width: 375, height: 667 }, { width: 430, height: 932 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }]) {
  const t = await open(base(), vp);
  const tag = `${vp.width}×${vp.height}`;
  const home = await E(t.page, () => { const b = document.querySelector('#hub .hbattle').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(); return { over: b.bottom > n.top, ox: document.documentElement.scrollWidth - innerWidth }; });
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const lab = await E(t.page, () => { const n = document.getElementById('nav').getBoundingClientRect(), comb = document.getElementById('cardsL').getBoundingClientRect(), cells = [...document.querySelectorAll('.hcell')].map(c => c.getBoundingClientRect()), ws = [...document.querySelectorAll('.nv')].map(b => Math.round(b.getBoundingClientRect().width));
    return { ox: document.documentElement.scrollWidth - innerWidth, nav: n.bottom <= innerHeight && n.left >= 0 && n.right <= innerWidth, fit: cells.every(r => r.left >= comb.left - 0.5 && r.right <= comb.right + 0.5), w: Math.round(cells[0].width), ws }; });
  await tap(t, '.hcell[data-k="crawler"] .hex'); await sleep(450);
  const pan = await E(t.page, () => { const d = document.querySelector('.dp-box').getBoundingClientRect(), h = document.getElementById('dpHero').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(), b = document.querySelector('.dp-box');
    return { top: h.top, above: d.bottom <= n.top + 0.5, left: d.left, right: d.right, vw: innerWidth, over: [b.scrollHeight - b.clientHeight, ...[...document.querySelectorAll('#dpSc .dp-page')].map(p => p.scrollHeight - p.clientHeight)], up: !!document.getElementById('dpUp') }; });
  check(`${tag}: Home button clear of the bar, no sideways overflow`, !home.over && home.ox === 0, home);
  check(`${tag}: Lab fits, bar inside the screen, items equal`, lab.ox === 0 && lab.nav && lab.fit && new Set(lab.ws).size === 1, lab);
  check(`${tag}: panel on one screen, above the bar, nothing in it scrolls`, pan.top >= 0 && pan.above && pan.left >= 0 && pan.right <= pan.vw && pan.over.every(o => o <= 0) && pan.up, pan);
  if (vp.width === 320) await shot(t, '08-panel-320');
  check(`${tag}: no errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
