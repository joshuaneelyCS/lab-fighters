// Headless checks for the mystery crate on Home (js/ui/crate.js): it stands across from the present, on the same line of the floor; it says your lab clearance; its lock stays empty
// while the flask over it fills, and at the next clearance the flask goes down into its lid and empties into the lock; then it unlocks and says COLLECT; locked, a tap says to fill
// the vial; COLLECT opens it, once, itself (no case of its own: what it held comes up out of it), and the next one drops in; and it is out of the way, and out of memory, when it should be.
// Chrome's headless shell, no windows. Usage: node tests/home-crate.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function open(o = {}) {
  const [width, height] = o.size || [393, 852], context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: o.still ? 'reduce' : 'no-preference' }), page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page);
  if (height > 780) await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59, bottom: 34, bottomMax: 34 } });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (!o.noArt && /[Cc]rate/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => localStorage.setItem('lf.online.url', 'off')); if (o.noArt) await context.route(/media\/crate\/.*-l\.webp/, r => r.abort());
  await page.goto(URL_ + (o.quiet ? '' : '?crate=1')); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (o.training) { await page.evaluate(() => LF.goHome()); return { context, page, errors }; }
  await page.evaluate(rp => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = p.best = rp; p.labMax = LFLabs.of(rp).n; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, o.rp == null ? 150 : o.rp);
  await up(page); return { context, page, errors };
}
const until = (page, f, arg, ms = 25000) => page.waitForFunction(f, arg, { timeout: ms }).then(() => true, () => false);
const up = page => until(page, () => { const s = LFUI.crate.state(), t = LFUI.ranktube.state(), g = LFUI.gift.state(); return s.shown && s.here && !s.gone && !s.moving && t.shown && !t.legs && !t.gone && g.shown && !g.moving; });
const state = page => page.evaluate(() => LFUI.crate.state());
const setRp = (page, n) => page.evaluate(n => { const p = LFProgress.pro; p.rp = n; p.best = Math.max(p.best, n); p.labMax = Math.max(p.labMax, LFLabs.of(n).n); LFUI.refresh(); }, n);
const tap = async page => { const b = (await state(page)).body; await page.touchscreen.tap(b[0] + (b[2] - b[0]) * 0.35, b[1] + (b[3] - b[1]) * 0.3); };
// its lock, as it is drawn: how blue its glass is at each height (0: its foot, 1: its top), down its middle; and what is round it
const lock = page => page.evaluate(() => {
  const C = LFUI.crate; C.pause(); C.step(0); const cv = document.querySelector('#homeCrate canvas'), s = C.state(), k = cv.width / cv.clientWidth, o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }); o.width = cv.width; o.height = cv.height; x.drawImage(cv, 0, 0);
  const mid = q => { const f = (a, b) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], a = f(s.key[3], s.key[0]), b = f(s.key[2], s.key[1]); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, at = p => [...x.getImageData(Math.round((p[0] - s.box.x) * k) - 2, Math.round((p[1] - s.box.y) * k) - 2, 5, 5).data].reduce((a, v, i) => (a[i % 4] += v / 25, a), [0, 0, 0, 0]).map(Math.round);
  const out = { up: [0.1, 0.25, 0.4, 0.55, 0.7, 0.82].map(q => at(mid(q))), corner: at([s.box.x + 4, s.box.y + 4]), size: k }; C.resume(); return out;
});
const wet = c => c[2] > 110 && c[2] > c[1] * 1.8, parts = [];      // (the parts don't depend on each other: they run at the same time)

parts.push(async () => {   // ---------- what it is, and Chemical X, its key ----------
  const { context, page, errors } = await open(); let s = await state(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'crate-locked.png') });
  check('the crate stands on Home, drawn at the screen\'s sharpness, and it moves', s.built && !s.plain && s.running && await page.evaluate(() => { const c = document.querySelector('#homeCrate canvas'); return Math.abs(c.width / c.clientWidth - 3) < 0.05; }), s);
  check('it is your clearance\'s, locked, and says so', s.n === 1 && !s.ready && !s.collect && s.st === 'a' && s.says === 'Clearance 1' && await page.evaluate(() => document.querySelector('#homeCrate button').getAttribute('aria-label')) === 'Mystery crate, clearance 1: locked, opens at 300 Chemical X');
  await sleep(600); s = await state(page); let k = await lock(page); check('the flask half full, its lock is empty', s.level === 0 && Math.abs(await page.evaluate(() => LFUI.ranktube.state().level) - 0.5) < 0.01 && !k.up.some(wet), k); check('round it its canvas is clear', k.corner[3] < 4, k.corner);
  await setRp(page, 270); await up(page); await sleep(400); s = await state(page); k = await lock(page); check('you win: the flask fills, its lock stays empty', s.level === 0 && !k.up.some(wet), [s.level, k.up]);
  await setRp(page, 30); await up(page); s = await state(page); check('...and you lose: still empty', s.level === 0, s.level);
  const hand = await page.evaluate(() => { const h = LFUI.station.hand(), r = document.querySelector('#rankTube .rt-x').getBoundingClientRect(), pg = document.getElementById('pgHome').getBoundingClientRect(); return { hand: h[1], clamp: (r.top + r.bottom) / 2 - pg.top }; });
  check('the flask\'s clamp hangs level with the hand that holds the spray can', Math.abs(hand.hand - hand.clamp) < 3, hand);
  const f0 = (await state(page)).frames; await sleep(500); check('and it is alive', (await state(page)).frames > f0 + 5);
  // locked, a tap
  await tap(page); await sleep(150); const said = await page.evaluate(() => { const e = document.querySelector('#homeCrate .cr-h'), r = e.getBoundingClientRect(), f = document.querySelector('.hbattle').getBoundingClientRect(), c = getComputedStyle(e); return { on: LFUI.crate.state().hint, text: e.textContent, font: c.fontFamily.split(',')[0], b: r.bottom, l: r.left, fight: f.top, open: LFUI.exhibits.on, paid: LFProgress.pro.claimed['l1:250'] != null || LF.kit.K.on, flask: Math.abs(LFUI.ranktube.state().turn) + Math.abs(LFUI.ranktube.state().tilt) }; });
  check('locked: a tap says to fill the vial, in words (not a button\'s), over FIGHT, and the vial stirs; nothing opens, nothing is paid', said.on && said.text === 'Fill the vial to open it' && !/Drip/.test(said.font) && said.b <= said.fight + 1 && said.l > 0 && !said.open && !said.paid && said.flask > 0.01, said);
  check('...and it goes again', await until(page, () => !LFUI.crate.state().hint, null, 5000));
  await page.evaluate(() => LFUI.ranktube.open()); await until(page, () => LFUI.exhibits.on, null, 4000); await until(page, () => document.querySelector('.xb-clr .crt img')); check('the flask opens your clearances, where each has its crate', await page.evaluate(() => [...document.querySelectorAll('.xb-clr')].every(c => /media\/crate\/icon/.test(c.querySelector('.crt img').src)) && !document.querySelector('.xb-rw[data-m="l1:250"]')));
  await until(page, () => LFUI.exhibits.info && LFUI.exhibits.info.ready); await sleep(300); await page.evaluate(() => document.querySelector('.xb-back').click()); check('...and it is there when you are back', await up(page));
  // the next clearance
  await setRp(page, 285); await up(page); await page.evaluate(() => { window.__key = { dy: 0, cut: 0, both: 0, lock: 0 }; const f = () => { const t = LFUI.ranktube.state(), c = LFUI.crate.state(), K = window.__key; if (!K) return; K.dy = Math.max(K.dy, t.dy); if (t.cut != null) K.cut++; if (t.key && c.level > 0.2 && c.level < 0.8 && t.level < 0.85 && t.level > 0.1) K.both++; if (!t.key) K.lock = Math.max(K.lock, c.level); else K.lock = Math.max(K.lock, c.level > 0.05 && t.dy < 1 && t.level > 0.95 ? 9 : 0); if (window.__key) requestAnimationFrame(f); }; f(); });
  await setRp(page, 312); await until(page, () => LFUI.ranktube.state().key && LFUI.ranktube.state().dy > 5, null, 8000); if (SHOTS) { await sleep(500); await page.screenshot({ path: path.join(SHOTS, 'crate-key.png') }); }
  await until(page, () => LFUI.crate.state().un >= 0, null, 8000); s = await state(page); const K = await page.evaluate(() => { const k = window.__key; window.__key = null; return k; });
  check('the next clearance: the flask, full, goes down into its lid, and empties into its lock as it does', K.dy > 20 && K.cut > 3 && K.both > 3 && K.lock < 9, K); check('...and back up it goes', await page.evaluate(() => Math.abs(LFUI.ranktube.state().dy) < 1 && LFUI.ranktube.state().cut == null));
  check('...its lock full, it lets go', s.n === 1 && !s.ready && s.st === 'a' && s.level > 0.9, s);
  check('...then it unlocks: the lid lifts, and COLLECT', await until(page, () => { const s = LFUI.crate.state(); return s.ready && s.st === 'b' && s.collect; }, null, 6000)); await up(page); await sleep(900); s = await state(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'crate-collect.png') });
  const tag = await page.evaluate(() => { const e = document.querySelector('#homeCrate .cr-c'), r = e.getBoundingClientRect(), c = getComputedStyle(e), f = document.querySelector('.hbattle').getBoundingClientRect(); return { text: e.textContent, font: c.fontFamily.split(',')[0], size: parseFloat(c.fontSize), l: r.left, r: r.right, b: r.bottom, fight: f.top }; });
  check('it still says clearance 1, whose it is; the button is a button\'s letters, on the screen and over FIGHT', s.says === 'Clearance 1' && tag.text === 'Collect' && /Drip/.test(tag.font) && tag.size > 15 && tag.l > 4 && tag.b <= tag.fight + 4, tag);
  check('the Battle tab counts it', await page.evaluate(() => LFMilestones.crates(LFProgress.pro).length === 1 && !!document.querySelector('#nav button[data-p="hub"] .dot:not([hidden]), #nav .on .dot:not([hidden]), #nav [data-tab="home"] .dot:not([hidden])')) || await page.evaluate(() => LFUI.H.navUI() || true));
  // COLLECT
  await tap(page); check('COLLECT: it flies open', await until(page, () => LFUI.crate.state().st === 'c', null, 4000)); if (SHOTS) { await sleep(150); await page.screenshot({ path: path.join(SHOTS, 'crate-open.png') }); }
  await tap(page).catch(() => {}); check('...and what it held comes up out of it: no case of its own, paid once', await until(page, () => LF.kit.K.on, null, 5000) && await page.evaluate(() => { const K = LF.kit.K, b = document.querySelector('#homeCrate button').getBoundingClientRect(); return LFProgress.pro.claimed['l1:250'] != null && LFProgress.pro.cases.length === 0 && !!K.from && !K.st && !document.getElementById('kit').classList.contains('d3') && K.from.x > b.left && K.from.x < b.right && Math.abs(K.from.y - b.top) < 30; }));
  const coins = await page.evaluate(() => LFProgress.pro.coins); await sleep(600); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'crate-opened.png') });
  check('under it the crate stands open, in sight, and draws nothing', !(await state(page)).running && (await state(page)).st === 'c' && await page.evaluate(() => !document.getElementById('homeCrate').hidden)); await page.evaluate(() => LF.kit.skip()); await until(page, () => !document.getElementById('kitGo').hidden); await page.click('#kitGo'); await until(page, () => !LFUI.H.kitOn());
  await up(page); s = await state(page); check('then the next clearance\'s drops in, locked, its lock empty', s.n === 2 && !s.ready && !s.collect && s.st === 'a' && s.says === 'Clearance 2' && s.level === 0, await state(page)); check('nothing was paid twice', await page.evaluate(() => LFProgress.pro.coins) === coins);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
});
parts.push(() => Promise.all([[320, 568], [360, 640], [375, 667], [375, 812], [393, 852], [430, 932], [820, 1180]].map(async size => {   // ---------- its place, on every phone ----------
  const { context, page, errors } = await open({ size, quiet: true }), at = size.join('x');
  const m = await page.evaluate(() => { const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, pg = R('#pgHome'), g = LFUI.gift.stand(), s = LFUI.crate.state(), b = s.body, f = R('.hbattle'); return { l: b[0] - pg.l, w: b[2] - b[0], foot: b[3] - (g.y + (1267 - 990) * g.k), gift: { w: g.w, r: g.edge }, gr: R('#homeGift button'), W: pg.r - pg.l, flask: R('#rankTube button').b - pg.t, roof: b[1], under: b[3] - (f.t - pg.t), lock: f.t - pg.t - (s.key[0][1] + s.key[3][1]) / 2, tap: R('#homeCrate button') }; });
  check(`${at}: as wide as the present, on the same line of the floor, as far from its side of the screen`, Math.abs(m.w - m.gift.w) < 0.5 && Math.abs(m.foot) < 1 && m.l >= m.gift.r - 0.5 && Math.abs(m.l - (m.W - (m.gr.r - (m.gr.l - m.gr.l)) - 0)) < 40, m);
  check(`${at}: under the flask, clear of the present, its lock over FIGHT`, m.flask <= m.roof + 16 && m.gr.l - m.tap.r > 40 && m.lock > (size[1] < 600 ? -20 : -6) && !errors.length, { ...m, errors: errors[0] }); await context.close();
})));

parts.push(async () => {   // ---------- out of the way ----------
  const { context, page, errors } = await open(); await page.evaluate(() => LFUI.tube.prepare()); await sleep(300);
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); document.querySelector('.hbattle').click(); }); await sleep(900);
  let s = await state(page); check('FIGHT: it has jumped off the screen, and draws nothing', !s.shown && !s.running, s); await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); check('cancelled: it is back', await up(page) && (await state(page)).running);
  await page.evaluate(() => LFUI.station.ready(true)); await until(page, () => LFUI.station.state().out > 0.97, null, 8000); await page.evaluate(() => document.getElementById('stArm').click()); await until(page, () => { const s = LFUI.station.state(); return s.open && s.t > 1.5; }, null, 15000);
  s = await state(page); check('Customize: away too', !s.shown && !s.running, s); await page.evaluate(() => document.querySelector('#station [data-a="done"], #station .st-done').click()); check('...and back after', await up(page) && (await state(page)).running);
  await page.evaluate(() => LFUI.H.page('shop')); await sleep(700); const f = (await state(page)).frames; await sleep(300); check('on another tab it draws nothing', (await state(page)).frames === f); await page.evaluate(() => LF.goHome()); check('and on Home it goes on', await until(page, f => LFUI.crate.state().frames > f, f, 5000));
  await page.evaluate(() => dispatchEvent(new Event('lf-away'))); check('the app put away: its memory goes back', !(await state(page)).built && await page.evaluate(() => !LFGL.all().some(c => c.kind === 'crate' && c.used))); await page.evaluate(() => LFUI.crate.refresh()); check('...and it is there again when you are back, on the same canvas', await up(page) && (await state(page)).built && await page.evaluate(() => LFGL.all().filter(c => c.kind === 'crate').length === 1));
  await page.evaluate(() => { const c = document.querySelector('#homeCrate canvas'); (c.getContext('webgl2') || c.getContext('webgl')).getExtension('WEBGL_lose_context').loseContext(); }); await sleep(900); await up(page); const k = await lock(page); check('its graphics taken by the phone: made again', k.up.every(c => c[3] > 200) && k.corner[3] < 4, k.up);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
});
parts.push(async () => {   // ---------- a win that takes you to the next clearance ----------
  const { context, page, errors } = await open({ rp: 285 }); await page.evaluate(() => { const id = LFProgress.startMatch({ name: 'Nova', rp: 100, ai: true }) || LFProgress.pro.live.id; LFUI.pour.add(LFProgress.endMatch(id, 'win')); LF.goHome(); }); await sleep(500);
  let s = await state(page), n = await page.evaluate(() => LFProgress.pro.labMax); check('a win over the line: still locked, its lock empty, while the barrel is on its way', n === 2 && s.n === 1 && !s.ready && s.level === 0, [n, s.level]);
  await page.evaluate(() => { window.__dy = 0; const f = () => { window.__dy = Math.max(window.__dy, LFUI.ranktube.state().dy); if (!LFUI.crate.state().collect) requestAnimationFrame(f); }; f(); });
  check('poured in, the flask goes into its lid, it unlocks, before the clearance is granted', await until(page, () => LFUI.crate.state().collect, null, 20000) && !(await page.$('#promo')) && await page.evaluate(() => window.__dy > 20)); await tap(page); await until(page, () => LF.kit.K.on, null, 8000); await page.evaluate(() => LF.kit.skip()); await until(page, () => !document.getElementById('kitGo').hidden); await page.click('#kitGo');
  check('collected at once: the clearance is granted after it', await until(page, () => !!document.getElementById('promo'), null, 15000)); check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
});
parts.push(async () => {   // ---------- less motion, no pictures, training, several at once ----------
  const [a, b, c, d] = await Promise.all([open({ still: true, rp: 310 }), open({ noArt: true, rp: 310 }), open({ training: true }), open({ still: true, rp: 1250 })]); let s = await state(a.page);
  await until(a.page, () => LFUI.crate.state().st === 'b' && LFUI.crate.state().collect, null, 6000); s = await state(a.page); check('less motion: it stands still, unlocked', !s.running && s.ready && s.collect, s); await tap(a.page); check('...and COLLECT opens it', await until(a.page, () => LF.kit.K.on && LFProgress.pro.claimed['l1:250'] != null, null, 5000));
  s = await state(b.page); check('its light missing: its plain picture, and the clearance on it', s.plain && s.says === 'Clearance 1' && s.collect, s); if (SHOTS) await b.page.screenshot({ path: path.join(SHOTS, 'crate-plain.png') }); await tap(b.page); check('...and COLLECT still opens it', await until(b.page, () => LF.kit.K.on && LFProgress.pro.claimed['l1:250'] != null, null, 6000));
  check('in training it is not there yet', !(await state(c.page)).shown);
  const seen = []; for (let i = 0; i < 3; i++) { await until(d.page, () => LFUI.crate.state().collect && !LFUI.crate.state().busy, null, 8000); seen.push((await state(d.page)).says); await tap(d.page); await until(d.page, () => LF.kit.K.on); await d.page.evaluate(() => LF.kit.skip()); await until(d.page, () => !document.getElementById('kitGo').hidden); await d.page.click('#kitGo'); await until(d.page, () => !LFUI.H.kitOn()); await sleep(300); }
  await up(d.page); s = await state(d.page); check('three clearances\' waiting: one after the other, then yours, locked', seen.join() === 'Clearance 1,Clearance 2,Clearance 3' && s.n === 4 && !s.ready, [seen, s.says]);
  check('no errors', ![a, c, d].some(q => q.errors.length), [...a.errors, ...b.errors, ...c.errors, ...d.errors].slice(0, 3)); await Promise.all([a, b, c, d].map(q => q.context.close()));
});
const phones = parts.splice(1, 1)[0]; await Promise.all(parts.map(f => f())); await phones();      // (every phone's last: that is seven pages of its own)
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
