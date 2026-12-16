// Headless checks for your name plate on Home (js/ui/plate.js): the projector and its sheet of neon glass between the bar along the
// top and the Bad Pass, see-through, with your real name, level and Research Points (RP), your rank left to its own frame; clear of everything on every phone, names
// up to the longest; nothing else on Home moves for it; it makes way for FIGHT, the station and notices; as much room over it as under it;
// its live light and the glitch (js/ui/plate-light.js); and the credits and U-Bucks, half of the bar each. Chrome's headless shell.
// Usage: node tests/home-plate.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const E = (page, fn, arg) => page.evaluate(fn, arg);
const until = (page, fn, arg, ms = 8000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
const shot = async (page, n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, n + '.png') }); };

async function open(w = 393, h = 852, top = 59, o = {}) {
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await (await context.newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top, bottom: top > 24 ? 34 : 0 } });
  await page.goto(URL_ + '?av=1'); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.plate);
  if (o.training) return { context, page, errors };
  await E(page, () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.xp = 80; LFProgress.pro.rp = 140; LFUI.H.setName('SynthZed'); LF.goHome(); LFUI.refresh(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await up(page); return { context, page, errors };
}
const up = page => until(page, () => { const s = LFUI.plate.state(), p = LFUI.pass.state(); return s.shown && !s.gone && !s.moving && p.shown && !p.away && Math.abs(p.slide) < .03 && !!document.querySelector('#labAst.open'); }, null, 15000);
const words = page => E(page, () => { const t = q => document.querySelector(q).textContent; return { name: t('.hp-name'), lv: t('.hp-lv'), all: document.querySelector('.hp-glass svg').textContent, xp: t('.hp-xp'), k: +getComputedStyle(document.querySelector('.hp-bar')).getPropertyValue('--k') }; });
// where everything is. The glass's outline is checked as it is drawn: its own corners (tools/home_plate/plate.mjs)
const where = page => E(page, () => {
  const R = q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, u = LFUI.plate.state().unit, o = document.getElementById('homePlate').getBoundingClientRect();
  const at = ([x, y]) => [o.left + x * u, o.top + y * u], poly = [[52, 1.6], [284, 4.4], [294.4, 15.4], [258.2, 62.4], [54, 63.4]].map(at), c = LFUI.assistant.corner(), pg = document.getElementById('pgHome').getBoundingClientRect();
  const holo = [c[0] + pg.left, c[1] + pg.top], right = y => { const [a, b] = [poly[2], poly[3]], k = Math.max(0, Math.min(1, (y - a[1]) / (b[1] - a[1]))); return a[0] + (b[0] - a[0]) * k; };   // the slanted end at a height
  return { u, W: innerWidth, poly, foot: poly[4][1], top: poly[0][1], bar: R('#resbar .tube.cr'), half: (([a, b, c, d]) => ({ gap: (b.r + c.l) / 2 - innerWidth / 2, size: (b.r - a.l) - (d.r - c.l), side: a.l - (innerWidth - d.r) }))(['.cr .ico', '.cr', '.bk .ico', '.bk'].map(q => R('#resbar .tube' + q))), hand: LFUI.pass.top() + pg.top, pass: R('#passHand button'), joy: R('.la-tap'), atJoy: right(R('.la-tap').t), gap: holo[1] > poly[4][1] ? 99 : holo[0] - right(holo[1]),
    texts: ['.hp-name', '.hp-lv', '.hp-xp'].map(R), bot: R('#botTap'), tap: R('.hp-tap'), f: +document.querySelector('.hp-name').getAttribute('font-size') * u };
});
const px = (page, clip) => page.screenshot({ clip });
const mean = (page, png) => E(page, async b => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data, o = [0, 0, 0]; for (let j = 0; j < d.length; j += 4) for (let k = 0; k < 3; k++) o[k] += d[j + k] / (d.length / 4); return o.map(Math.round); }, png.toString('base64'));

// ---------- 1. what it says ----------
{
  const { context, page, errors } = await open();
  const w = await words(page);
  check('your name, level and Research Points, as they are, and not your rank: that has its own frame', w.name === 'SynthZed' && w.lv === 'LVL 3' && !/rank|140/i.test(w.all) && await E(page, () => document.querySelector('.hub-rank').getAttribute('aria-label') === 'Your rank: 140') && w.xp === '20/60 RP' && Math.abs(w.k - 1 / 3) < .001, w);
  check('the level is the one in your profile and over the Lab', await E(page, () => document.querySelector('#resbar [data-lv]').textContent === '3' && LFProgress.level().level === 3));
  await shot(page, 'home');
  await E(page, () => { LFUI.H.setName('<b>&"Zed'); LFProgress.pro.xp = 200; LFProgress.pro.rp = 1234; LFUI.refresh(); });
  const n = await words(page);
  check('it follows a new name and RP; a name is only ever text', n.name === '<b>&"Zed' && n.lv === 'LVL 5' && n.xp === '0/100 RP' && await E(page, () => !document.querySelector('#homePlate b') && getComputedStyle(document.querySelector('.hp-bar i')).display === 'none'), n);
  await E(page, () => { LFUI.H.setName(''); LFProgress.pro.xp = 1e6; LFUI.refresh(); });
  const m = await words(page); check('at the top level it says MAX, the track full; no name yet: Researcher', m.name === 'Researcher' && m.xp === 'MAX' && m.k === 1, m);
  await E(page, () => { LFUI.H.setName('SynthZed'); LFProgress.pro.xp = 80; LFUI.refresh(); });

  // ---------- 2. you see through it ----------
  await E(page, () => { LFUI.plate.light.hold(); document.querySelector('.hp-light').style.visibility = 'hidden'; });
  const g = await where(page), clip = { x: g.poly[4][0] + 20, y: g.top + 8, width: 60, height: g.foot - g.top - 12 };
  const hide = (q, on) => E(page, ([q, on]) => { document.querySelector(q).style.visibility = on ? 'hidden' : ''; }, [q, on]);
  await E(page, () => LFUI.pass.pause()); await hide('#homePlate svg', true); await hide('.hp-bar', true);
  const arm = await mean(page, await px(page, clip)); await hide('#passHand', true); const none = await mean(page, await px(page, clip)); await hide('#homePlate', true); await hide('#passHand', false); const open_ = await mean(page, await px(page, clip));
  await hide('#homePlate', false); await hide('#homePlate svg', false); await hide('.hp-bar', false); await E(page, () => LFUI.pass.resume());
  await E(page, () => { document.querySelector('.hp-light').style.visibility = ''; LFUI.plate.light.go(); });
  check('the Bad Pass\'s arm shows through the glass, dimmer than beside it', arm[0] - none[0] > 12 && open_[0] > arm[0] + 10, { through: arm, noArm: none, bare: open_ });

  // ---------- 3. touches ----------
  const hit = (x, y) => E(page, ([x, y]) => { const e = document.elementFromPoint(x, y); return (e.closest('#passHand,#homePlate,#labAst,#resbar') || e).id + (e.className && e.className.baseVal === undefined ? '.' + e.className : ''); }, [x, y]);
  const mid = q => [(q.l + q.r) / 2, (q.t + q.b) / 2];
  check('the Bad Pass, the Lab Assistant and the credits keep their own taps', (await hit(...mid(g.pass))).startsWith('passHand') && (await hit(...mid(g.joy))).startsWith('labAst') && (await hit(...mid(g.bar))).startsWith('resbar'));
  const badge = () => E(page, () => { const e = document.querySelector('#resbar .tube.lv'); return { v: getComputedStyle(e).visibility, o: +getComputedStyle(e).opacity }; });
  const b0 = await badge(); check('on Home the bar leaves the level to the plate', b0.v === 'hidden' && b0.o === 0, b0);
  await page.touchscreen.tap(...mid({ l: g.poly[0][0], r: g.poly[3][0], t: g.top, b: g.foot })); await sleep(300);
  check('tapping the plate opens your profile', await until(page, () => !!document.getElementById('pfName')));
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G && window.LFUI && LFUI.plate);
  await E(page, () => { LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }); await up(page);
  await page.click('.nv[data-go="build"]'); await sleep(700);
  const b1 = await badge(); check('over the Lab the bar\'s level is back', b1.v === 'visible' && b1.o > .95, b1);
  await page.click('.nv[data-go="home"]'); await sleep(700); check('and the plate is there again on Home', await up(page));

  // ---------- 4. it makes way ----------
  await E(page, () => { LFMatchmaking.use({ kind: 'test', find() { let no; return { promise: new Promise((a, b) => { no = b; }), cancel() { no(Object.assign(new Error('x'), { cancelled: true })); return true; } }; } }); return LFUI.tube.prepare(); });
  await page.click('.hbattle');
  check('FIGHT: its live light goes out with it', await until(page, () => !LFUI.plate.light.state().on && !LFUI.plate.light.state().running, null, 700), await E(page, () => LFUI.plate.light.state()));
  check('FIGHT: the light goes out and the projector is away within half a second', await until(page, () => !LFUI.plate.state().shown, null, 700), await E(page, () => LFUI.plate.state()));
  await until(page, () => { const c = document.querySelector('#mm [data-act="cancel"]'); return c && !c.disabled; }); await page.click('#mm [data-act="cancel"]');
  check('back on Home it is thrown again', await up(page));
  await E(page, () => LFUI.station.ready(true)); await until(page, () => LFUI.station.state().out > .97); await E(page, () => document.getElementById('stArm').click());
  check('the station: away too', await until(page, () => LFUI.station.state().open && !LFUI.plate.state().shown, null, 3000));
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  const { context, page } = await open();
  const bar = await E(page, () => { const s = LFProgress.takeNotice; LFProgress.takeNotice = () => { LFProgress.takeNotice = s; return 'A match was left unfinished'; }; LFUI.hub.render(); return !!document.getElementById('hubNotice'); });
  check('a notice on Home has the space first', bar && await until(page, () => !LFUI.plate.state().shown, null, 1500));
  await page.click('#hubNotice'); check('once it is read, the plate is back', await up(page));
  await context.close();
  // ---------- its live light, and the glitch ----------
  {
    const { context, page, errors } = await open(), L = f => E(page, f), S = () => L(() => LFUI.plate.light.state());
    const lit = async () => { const r = await L(() => { const q = document.getElementById('homePlate').getBoundingClientRect(); return { x: 0, y: q.top - 8, width: 62, height: 76 }; }); return page.screenshot({ clip: r }); };
    check('the light is live and stands in for its still picture', (await S()).running && await L(() => getComputedStyle(document.querySelector('.hp-beam')).display === 'none' && document.querySelector('.hp-light').width > 300));
    await L(() => { LFUI.plate.light.hold(); LFUI.pass.pause(); }); const a = await lit(); await L(() => LFUI.plate.light.step(400)); const b = await lit(); await L(() => { document.querySelector('.hp-light').style.visibility = 'hidden'; }); const none = await lit(); await L(() => { document.querySelector('.hp-light').style.visibility = ''; });
    const [ma, mn] = [await mean(page, a), await mean(page, none)];
    check('it moves, and lights the wall, the projector and the arm by its lens', !a.equals(b) && ma[0] > mn[0] + 25 && ma[2] > mn[2] + 10, { with: ma, without: mn });
    const before = await L(() => ({ t: document.querySelector('.hp-name').textContent, g: document.querySelector('.hp-glass').style.opacity }));
    const went = await L(() => { const q = LFUI.plate.light, ok = q.glitch('big'); q.step(5, 11); q.step(52, 18); q.step(60, 25); q.step(56, 32); return { ok, s: q.state(), g: document.querySelector('.hp-glass').style.opacity }; }); await shot(page, 'glitch');
    check('a glitch: the glass stands aside for its torn picture', went.ok && went.s.slipping && went.s.picture && went.g === '0' && before.g === '', went);
    const over = await L(() => { const q = LFUI.plate.light; let ms = 0; while (q.state().slipping && ms < 3000) { q.step(20); ms += 20; } return { ms, g: document.querySelector('.hp-glass').style.opacity, next: q.state().next }; });
    check('...and within a second the plate is itself again, the next one at least eight seconds off', over.ms < 1000 && over.g === '' && over.next > 7000, over);
    await L(() => { LFUI.plate.light.go(); LFUI.pass.resume(); }); await L(() => { const q = LFUI.plate.light; q.hold(); while (!q.state().slipping) q.step(50); q.go(); });
    check('it comes by itself, now and then', (await S()).slipping); await page.touchscreen.tap(150, (await where(page)).top + 30); check('a tap in the middle of one still opens your profile', await until(page, () => !!document.getElementById('pfName')));
    await L(() => document.querySelectorAll('.ov,.sh').forEach(e => e.remove())); await page.click('.nv[data-go="build"]'); check('away from Home it rests', await until(page, () => !LFUI.plate.light.state().running && !LFUI.plate.light.state().slipping, null, 3000));
    check('no page errors with the light on', !errors.length, errors.join(' | ')); await context.close();
  }
  const t = await open(393, 852, 59, { training: true }); await sleep(600); check('in training it is not there yet', await E(t.page, () => !LFUI.plate.state().shown)); await t.context.close();
  const r = await open(393, 852, 59, { reduce: true }); check('with reduced motion it is simply there, still, without the live light', await E(r.page, () => LFUI.plate.state().shown && !LFUI.plate.light && getComputedStyle(document.querySelector('.hp-beam')).display !== 'none' && !document.getAnimations().some(a => a.effect && document.getElementById('homePlate').contains(a.effect.target)))); await r.context.close();
}

// ---------- 5. every phone, every name ----------
const NAMES = ['Kai', 'Professor Quarks', 'MaximumMolecules', 'WWWWWWWWWWWWWWWW', '山田太郎の研究所あいうえおかきく'];
for (const [w, h, top] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 664, 0], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62], [768, 1024, 24]]) {
  const { context, page, errors } = await open(w, h, top); const bad = [], fs_ = []; let g = null;
  for (const n of NAMES) {
    await E(page, n => { LFUI.H.setName(n); LFProgress.pro.xp = 1500; LFProgress.pro.rp = 12345; LFUI.refresh(); }, n); g = await where(page); const [nm, lv, xp] = g.texts; fs_.push(+g.f.toFixed(1));
    if (nm.r > lv.l - 4 * g.u || nm.l < g.poly[0][0]) bad.push([n, 'name', nm, lv]); if (xp.l < g.poly[0][0]) bad.push([n, 'stats']); if (xp.r > g.poly[3][0]) bad.push([n, 'xp']);
  }
  if (w === 393 || w === 320) await shot(page, `home-${w}`);
  check(`${w}x${h}: the credits and the U-Bucks have half of the bar each`, Math.abs(g.half.gap) <= 1 && Math.abs(g.half.size) <= 2 && Math.abs(g.half.side) <= 2, g.half);
  const even = [g.top - g.bar.b, g.hand - g.foot]; check(`${w}x${h}: as much room over the plate as under it`, Math.abs(even[0] - even[1]) < 1, even.map(v => +v.toFixed(1)));
  const clear = { bar: g.top - g.bar.b, pass: g.pass.t - g.foot, joy: Math.max(g.joy.t + 3 - g.foot, g.joy.l - g.atJoy), holo: g.gap, robot: g.bot.t - g.foot };
  check(`${w}x${h}: clear of the bar, the Bad Pass, the assistant, its hologram and the robot; every name fits`, !bad.length && clear.bar >= 4 && clear.pass >= 6 && clear.joy >= 0 && clear.holo >= 3 && clear.robot > 20 && !errors.length, bad.length ? bad.slice(0, 3) : { ...Object.fromEntries(Object.entries(clear).map(([k, v]) => [k, +v.toFixed(1)])), name: fs_.join(' ') });
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
