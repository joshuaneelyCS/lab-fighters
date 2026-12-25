// Headless checks for the Sandbox, a ready arena: its tab (or a swipe to it) goes straight into the arena, with no cards to
// pick. A finger drawing on the far half makes things for the other side (a star, a wall, a battery and its cannon), which
// a swipe from them sends your way; your own half works as always, and your cooldown slots pay for both. The top bar
// switches the bot off, to easy or to hard, and the cooldowns from normal to fast (a second at most) to none, at once and
// kept for next time. Clear empties the board. The bottom bar stays over it: its other tabs leave, the Sandbox's tab comes
// back to the board as you left it (it waits meanwhile), and only another battle clears it. Real touches through the
// camera, in the tilted 2D arena and the 3D one. Chrome's headless shell, no windows.
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import { pathToFileURL, fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: { spear: 1, wall: 1 }, bp: all(1) };   // only stars and walls made: the Sandbox has every card anyway

const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(ob => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.clear(); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })); } }, DONE);
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
async function opt(t, sel) {   // a choice in the Sandbox's options: open them, tap it, close them (Clear closes them itself)
  if (await t.E(() => document.getElementById('sbMenu').hidden)) { await tap(t, '#sbOpt'); await t.page.waitForFunction(() => !document.getElementById('sbMenu').getAnimations().length, null, { timeout: 5000 }); }   // (once it has popped open)
  await tap(t, '#sbMenu ' + sel);
  if (!(await t.E(() => document.getElementById('sbMenu').hidden))) await tap(t, '#sbOpt');
}
async function tap(t, sel) {        // (a page still sliding in is waited for, up to 4 s: headless Chrome draws the 3D arena in software, slowly)
  const at = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, hit: document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) === e || e.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)) }; };
  let r = await t.E(at, sel);
  for (let k = 0; r && !r.hit && k < 40; k++) { await sleep(100); r = await t.E(at, sel); }
  if (!r) throw new Error('no ' + sel);
  if (!r.hit) throw new Error(sel + ' is covered');
  await t.page.touchscreen.tap(r.x, r.y);
  await sleep(60);
}
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
async function stroke(t, pts, ms = 260) {   // a finger along arena points, through the camera
  const sp = await t.E(ps => ps.map(p => LF.toScreen(p.x, p.y)), pts);
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(sp[0].x, sp[0].y) });
  for (let i = 1; i < sp.length; i++) { await sleep(ms / sp.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(sp[i].x, sp[i].y) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(40);
}
const seg = (cs, n = 8) => { const o = [cs[0]]; for (let i = 1; i < cs.length; i++) for (let k = 1; k <= n; k++) o.push({ x: cs[i - 1].x + (cs[i].x - cs[i - 1].x) * k / n, y: cs[i - 1].y + (cs[i].y - cs[i - 1].y) * k / n }); return o; };
const caret = (x, y, s = 56) => seg([{ x: x - s * 0.45, y: y + s * 0.35 }, { x, y: y - s * 0.35 }, { x: x + s * 0.45, y: y + s * 0.35 }]);   // a ^, as you draw it on either half
const swipe = (x, y, w = 120) => seg([{ x: x - w / 2, y }, { x: x + w / 2, y }], 12);
const bolt = (x, y, s = 60) => seg([{ x: x + s * 0.24, y: y - s / 2 }, { x: x - s * 0.13, y: y + s * 0.03 }, { x: x + s * 0.13, y: y - s * 0.03 }, { x: x - s * 0.24, y: y + s / 2 }]);   // a lightning bolt
const ell = (x, y, s = 60) => seg([{ x, y: y - s }, { x, y }, { x: x + s * 0.7, y }]);   // an L, its corner at (x, y)
const S = t => t.E(() => {   // what the Sandbox shows and holds
  const G = LF.G, vis = s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0; };
  return {
    scr: LF.scr, sb: LF.prog.SB && { bot: LF.prog.SB.bot, cd: LF.prog.SB.cd },
    bar: vis('#sbOpt'), plate: vis('#foeH .fplate'), foeSlots: vis('#slotsBot'), leave: vis('#homeB'), clear: vis('#sbOpt'), nav: vis('#nav'),   // (the bot, cooldowns and Clear are in its options: #sbOpt)
    lit: document.querySelector('.nv.on')?.dataset.go, mark: !!G.mark, t: +G.t.toFixed(2),
    slotsOverBar: document.getElementById('slotsYou').getBoundingClientRect().bottom <= document.getElementById('nav').getBoundingClientRect().top,
    pressed: [...document.querySelectorAll('#sbMenu [data-sbbot]')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.sbbot),
    cdLabel: document.querySelector('#sbMenu [data-sbcd][aria-pressed="true"]').textContent,
    p: G.p.slots.filter(Boolean).map(o => [o.card, +o.dur.toFixed(2)]), b: G.b.slots.filter(Boolean).map(o => o.card),
    shots: G.shots.map(d => ({ own: d.own, el: d.el, staged: !!d.staged, x: Math.round(d.x), y: Math.round(d.y), vy: d.vy })),
    walls: { p: G.p.walls.length, b: G.b.walls.length }, cells: G.cells.map(c => c.own), lasers: G.lasers.map(c => ({ own: c.own, st: c.st })),
    rejects: G.log.filter(e => e.type === 'reject').map(e => e.msg), H: LF.H, W: LF.C.W
  };
});

for (const query of ['', '?a3']) {
  const mode = query ? '3D' : 'tilted';
  const t = await open(query);
  if (query) await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 20000 }).catch(() => {});

  // ---------- 1. the tab goes straight into a ready arena ----------
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const CAN = () => t.E(async () => {   // the Sandbox tab's spray can: the still, or the spin
    const d = s => getComputedStyle(document.querySelector(s)).display, an = document.getAnimations().filter(a => /^can/.test(a.animationName));
    const img = document.querySelector('#n-sandbox image'), vb = document.getElementById('n-sandbox').viewBox.baseVal, cs = getComputedStyle(document.documentElement);
    const sheet = getComputedStyle(document.querySelector('.nvcs'), '::before').backgroundImage, one = new Image(); one.src = img.getAttribute('href');
    const ok = await one.decode().then(() => one.naturalWidth > 100, () => false);
    const [fw, fh] = cs.getPropertyValue('--can-ar').split('/').map(Number);
    return { rings: document.querySelectorAll('.nvcan svg, .nvcan ellipse').length, still: d('.nv[data-go="sandbox"] .nvst'), spin: (e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > 0.01 ? 'block' : 'none')(document.querySelector('.nvcan')),   // (shut it is there, unseen, its picture ready)
      anims: an.map(a => a.animationName + ':' + a.playState).sort(), n: +cs.getPropertyValue('--can-n'), sheet: /^url\("?data:image\/webp;base64,/.test(sheet), stillOk: ok, ar: [+(vb.width / vb.height).toFixed(3), +(fw / fh).toFixed(3)] };
  });
  let c = await CAN();
  check(`${mode}: the Sandbox tab, shut: the spray can still, at rest (no spin)`, c.still !== 'none' && c.spin === 'none' && c.stillOk && !c.anims.some(a => /running/.test(a)), c);
  await tap(t, '.nv[data-go="sandbox"]'); await sleep(500);
  c = await CAN();
  check(`${mode}: open, it turns, still leaning, round an upright line (${c.n} frames, a full turn), with no ring; the still and the spin framed alike`, c.still === 'none' && c.spin === 'block' && c.n === 40 && c.sheet && c.anims.join() === 'canSpin:running' && c.rings === 0 && Math.abs(c.ar[0] - c.ar[1]) < 0.01, c);
  let s = await S(t);
  check(`${mode}: the Sandbox tab goes straight into its arena, no cards to pick`, s.scr === 'arena' && !!s.sb, s);
  check(`${mode}: the bottom bar stays, the Sandbox lit, your cooldown slots just over it`, s.nav && s.lit === 'sandbox' && s.slotsOverBar, s);
  check(`${mode}: its top bar: the bot and the cooldowns, and Clear (no Leave, no foe name or foe cooldowns)`, s.bar && !s.plate && !s.foeSlots && !s.leave && s.clear, s);
  check(`${mode}: at first the bot is easy and the cooldowns fast`, s.sb.bot === 'easy' && s.sb.cd === 'fast' && s.pressed.join() === 'easy' && s.cdLabel === 'Fast', s);
  if (query) check('3D: the 3D arena is drawing', await t.E(() => LF.arena3d().drawn), await t.E(() => LF.arena3d()));

  // ---------- 2. the bot off: a board that only changes when you change it ----------
  await opt(t, '[data-sbbot="off"]');
  s = await S(t);
  check(`${mode}: Off switches the bot off`, s.sb.bot === 'off' && s.pressed.join() === 'off', s);
  await t.E(() => { LF.manual(true); LF.G.shots = []; LF.step(6); });
  s = await S(t);
  check(`${mode}: with the bot off, six seconds go by and it makes nothing`, s.shots.length === 0 && s.b.length === 0 && s.walls.b === 0, s);

  // ---------- 3. drawing on their half makes it theirs; on yours, yours ----------
  const H = s.H, W = s.W;
  await stroke(t, caret(W * 0.35, H * 0.3));
  await t.E(() => LF.step(0.1));
  s = await S(t);
  const foeStar = s.shots.find(d => d.own === 'b');
  check(`${mode}: a ^ drawn on their half makes a star for them, waiting where it was drawn`, !!foeStar && foeStar.staged && foeStar.el === 'spear' && foeStar.y < H / 2 && Math.abs(foeStar.x - W * 0.35) < 30, s);
  check(`${mode}: nothing says "Draw on your half"`, !s.rejects.length && !(await t.E(() => LF.G.texts.some(o => /your half/.test(o.s)))), s.rejects);
  check(`${mode}: your cooldown slot pays for it (fast: a second at most), not theirs`, s.p.length === 1 && s.p[0][0] === 'spear' && s.p[0][1] <= 1 && s.b.length === 0, s);
  await stroke(t, seg([{ x: foeStar.x, y: foeStar.y - 8 }, { x: foeStar.x + 10, y: foeStar.y + 70 }]), 160);   // a swipe from their star, down at you
  await t.E(() => LF.step(0.05));
  s = await S(t);
  const flown = s.shots.find(d => d.own === 'b');
  check(`${mode}: a swipe from their star throws it your way`, !!flown && !flown.staged && flown.vy > 0, s);
  await t.E(() => { LF.G.shots = []; LF.step(1.2); });
  await stroke(t, caret(W * 0.6, H * 0.75));
  await t.E(() => LF.step(0.1));
  s = await S(t);
  check(`${mode}: a ^ on your half is still yours`, s.shots.length === 1 && s.shots[0].own === 'p' && s.shots[0].staged && s.shots[0].y > H / 2, s);
  await t.E(() => LF.step(1.2));
  await stroke(t, swipe(W * 0.5, H * 0.25));
  await t.E(() => LF.step(0.6));
  s = await S(t);
  check(`${mode}: a swipe on their half raises a wall for them`, s.walls.b === 1 && s.walls.p === 0, s);

  // their battery, then their cannon by it, aimed with a swipe from it
  await t.E(([z, l]) => { LF.step(1.2); LF.release(z); LF.step(1.2); LF.release(l); LF.step(0.1); }, [bolt(W * 0.7, H * 0.18), ell(W * 0.7 - 20, H * 0.24)]);
  s = await S(t);
  check(`${mode}: a lightning bolt and then an L on their half: their battery, and their cannon beside it`, s.cells.join() === 'b' && s.lasers.length === 1 && s.lasers[0].own === 'b' && s.lasers[0].st === 'idle', s);
  const cn = await t.E(() => { const c = LF.G.lasers[0]; return { x: c.x, y: c.y }; });
  await stroke(t, seg([{ x: cn.x, y: cn.y }, { x: cn.x - 15, y: cn.y + 80 }]), 160);
  await t.E(() => LF.step(0.05));
  s = await S(t);
  check(`${mode}: a swipe from their cannon aims it at you, and it charges`, s.lasers.length === 1 && s.lasers[0].st !== 'idle', s);

  // ---------- 4. cooldowns: fast, none, normal ----------
  await opt(t, '#sbClear'); await t.E(() => LF.step(0.1));
  s = await S(t);
  check(`${mode}: Clear empties the board and keeps the choices`, !s.shots.length && !s.walls.b && !s.cells.length && !s.lasers.length && !s.p.length && s.sb.bot === 'off' && s.sb.cd === 'fast', s);
  await opt(t, '[data-sbcd="none"]');
  s = await S(t);
  check(`${mode}: Cooldown: None`, s.sb.cd === 'none' && s.cdLabel === 'None', s);
  await stroke(t, caret(W * 0.3, H * 0.75)); await stroke(t, caret(W * 0.7, H * 0.75)); await stroke(t, caret(W * 0.5, H * 0.3));
  await t.E(() => LF.step(0.05));
  s = await S(t);
  check(`${mode}: with no cooldowns, star after star at once, on both halves, and no slot is held`, s.shots.filter(d => d.own === 'p').length === 2 && s.shots.filter(d => d.own === 'b').length === 1 && !s.p.length, s);
  await opt(t, '[data-sbcd="normal"]');
  await opt(t, '#sbClear');
  await stroke(t, caret(W * 0.5, H * 0.75));
  s = await S(t);
  const full = await t.E(() => LF.cdOf('spear'));
  check(`${mode}: then Normal: the star's whole cooldown`, s.sb.cd === 'normal' && s.cdLabel === 'Normal' && s.p.length === 1 && Math.abs(s.p[0][1] - full) < 0.01, { s, full });
  await opt(t, '[data-sbcd="fast"]');
  s = await S(t);
  check(`${mode}: and back to Fast cuts the one cooling to a second`, s.sb.cd === 'fast' && s.p.length === 1 && s.p[0][1] <= 1, s);

  // ---------- 5. the bot on: easy, hard ----------
  await opt(t, '[data-sbbot="hard"]');
  await opt(t, '#sbClear');
  const hard = await t.E(() => { LF.step(8); const G = LF.G; return { bot: LF.prog.SB.bot, made: G.log.filter(e => ['stage', 'cannon', 'mirror', 'wall', 'crawler', 'hand', 'bear', 'cell', 'battery'].includes(e.type) && e.own === 'b').length + G.b.walls.length + G.shots.filter(d => d.own === 'b').length, sk: LF.prog.SB.sk === G.bot.sk }; });
  check(`${mode}: Hard switches the bot on: in eight seconds it plays`, hard.bot === 'hard' && hard.made > 0 && hard.sk, hard);
  await opt(t, '[data-sbbot="easy"]');
  s = await S(t);
  check(`${mode}: Easy: a gentler bot`, s.sb.bot === 'easy' && s.pressed.join() === 'easy' && await t.E(() => LF.G.bot.sk === LF.prog.SB.sk && LF.prog.SB.sk.gap0 >= LF.prog.bk().gap0), s);
  check(`${mode}: the bot plays only cards you have (here stars and walls: no laser, mirror or crawler)`, await t.E(() => { const d = LF.G.bot.deck; return !!d && !d.laser && !d.mirror && !d.crawler && !d.battery && !LF.G.lasers.some(l => l.own === 'b') && !LF.G.crawlers.some(c => c.own === 'b'); }), await t.E(() => LF.G.bot.deck));

  // ---------- 6. the bottom bar: off to another tab and back, the board as you left it; the choices kept ----------
  await opt(t, '[data-sbbot="hard"]'); await opt(t, '[data-sbcd="none"]');   // hard, and no cooldowns, for next time
  await stroke(t, caret(200, H * 0.75)); await sleep(150);
  await t.E(() => { LF.G.mark = 1; });
  const before = await S(t);
  await tap(t, '.nv[data-go="build"]'); await sleep(450);
  s = await S(t);
  check(`${mode}: ...and the can stops, back to its still`, (c = await CAN()).still !== 'none' && c.spin === 'none', c);
  check(`${mode}: the Lab tab leaves it for the Lab`, s.scr === 'build' && s.lit === 'build' && s.nav && await t.E(() => !document.getElementById('shell').className.match(/\bsb[mo]\b/)), { s, shell: await t.E(() => document.getElementById('shell').className) });
  const away = (await S(t)).t; await sleep(700);
  check(`${mode}: ...and the Sandbox waits meanwhile (the bot too)`, (await S(t)).t === away, { away, now: (await S(t)).t });
  await tap(t, '.nv[data-go="sandbox"]'); await sleep(450);
  s = await S(t);
  check(`${mode}: its tab brings you back to the same board, just as you left it`, s.scr === 'arena' && s.lit === 'sandbox' && s.mark && s.t >= before.t && s.t < before.t + 0.8 && s.shots.length >= before.shots.length && s.sb.bot === 'hard', { before: { t: before.t, shots: before.shots.length }, s });
  await tap(t, '.nv[data-go="sandbox"]'); await sleep(200);
  check(`${mode}: its tab again, in it: nothing changes`, (await S(t)).scr === 'arena' && (await S(t)).mark);
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await tap(t, '.nv[data-go="sandbox"]'); await sleep(400);
  s = await S(t);
  check(`${mode}: the bot and cooldowns chosen last time are kept`, s.scr === 'arena' && s.sb.bot === 'hard' && s.sb.cd === 'none' && s.pressed.join() === 'hard' && s.cdLabel === 'None', s);
  await t.E(() => { LF.G.mark = 1; });
  await tap(t, '.nv[data-go="social"]'); await sleep(450);
  await tap(t, '#socS [data-act="practice"]'); await sleep(500);
  s = await S(t);
  check(`${mode}: another battle (Practice) takes the arena: no bottom bar there, no Sandbox`, s.scr === 'arena' && !s.sb && !s.nav && !s.bar && !s.clear && await t.E(() => document.getElementById('shell').hidden), s);
  await t.E(() => LF.goHome()); await sleep(400);
  await tap(t, '.nv[data-go="sandbox"]'); await sleep(450);
  s = await S(t);
  check(`${mode}: so the Sandbox after it is a new board`, s.scr === 'arena' && !!s.sb && !s.mark && s.nav && s.lit === 'sandbox' && s.bar, s);
  await tap(t, '.nv[data-go="home"]'); await sleep(450);
  check(`${mode}: the Fight tab leaves it for Fight`, (await S(t)).scr === 'home');

  // ---------- 7. a swipe to the Sandbox goes straight in too ----------
  await tap(t, '.nv[data-go="build"]'); await sleep(450);
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(60, 500) });
  for (let i = 1; i <= 8; i++) { await sleep(16); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(60 + i * 32, 502) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(500);
  s = await S(t);
  check(`${mode}: swiping from the Lab to the Sandbox goes straight into its arena`, s.scr === 'arena' && !!s.sb && s.nav && s.lit === 'sandbox', s);

  check(`${mode}: no page errors`, !t.errors.length, t.errors);
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
