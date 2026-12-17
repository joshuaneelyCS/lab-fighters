// Headless checks for the top of Home (js/ui/hub.js): your level, credits and Platinum Credits along the top exactly as over the Lab and
// the Shop; under them your name, and next to it your Chemical X in its droplet. What they say, what a tap on each opens, that they make
// way for FIGHT and Customize, and that every name fits on every phone, clear of everything else on Home. Chrome's headless shell.
// Usage: node tests/home-name.test.mjs [screenshotDir]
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
  await page.goto(URL_ + '?av=1'); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.hub);
  if (o.training) return { context, page, errors };
  await E(page, () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.xp = 80; LFProgress.pro.rp = 140; LFUI.H.setName('SynthZed'); LF.goHome(); LFUI.refresh(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await up(page); return { context, page, errors };
}
// Home as it stands once everything has come in: the Bad Pass's hand and the Lab Assistant's hologram too
const up = page => until(page, () => { const p = LFUI.pass.state(), n = document.getElementById('homeName'); return n.getBoundingClientRect().height > 0 && +getComputedStyle(n).opacity === 1 && !n.getAnimations().length && p.shown && !p.away && Math.abs(p.slide) < .03 && !!document.querySelector('#labAst.open') && document.fonts.status === 'loaded'; }, null, 15000);
const words = page => E(page, () => { const t = q => document.querySelector('#homeName ' + q), x = t('.nm-x'); return { name: t('.nm-n').textContent, x: x.textContent, drop: !!x.querySelector('use[href="#i-drop"]'), label: x.getAttribute('aria-label'), all: document.getElementById('homeName').textContent.trim().replace(/\s+/g, ' ') }; });
const tubes = page => E(page, () => ['lv', 'cr', 'bk'].map(c => { const e = document.querySelector('#resbar .tube.' + c), r = e.getBoundingClientRect(), s = getComputedStyle(e); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), seen: s.visibility === 'visible' && +s.opacity === 1 }; }));
const where = page => E(page, () => {
  const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, n = document.querySelector('#homeName .nm-n span'), a = document.createRange(); a.selectNodeContents(n); const q = a.getBoundingClientRect(), ink = { l: q.left, t: q.top, r: q.right, b: q.bottom };   // (the letters themselves, not their box)
  return { W: innerWidth, name: ink, box: R('#homeName .nm-n'), x: R('#homeName .nm-x'), bar: R('#resbar .tube.cr'), pass: R('#passHand button'), joy: R('.la-tap'), holo: R('.la-plane'), f: parseFloat(getComputedStyle(n).fontSize) };
});
const shut = page => E(page, () => document.querySelectorAll('.ov,.sh').forEach(e => e.remove()));

// ---------- 1. what it says ----------
{
  const { context, page, errors } = await open();
  const w = await words(page);
  check('your name, and next to it your Chemical X in its droplet; nothing else', w.name === 'SynthZed' && w.x === '140' && w.drop && w.all === 'SynthZed 140' && /Chemical X: 140/.test(w.label), w);
  check('the hologram is gone', await E(page, () => !document.getElementById('homePlate') && !LFUI.plate));
  await shot(page, 'home');
  await E(page, () => { LFUI.H.setName('<b>&"Zed'); LFProgress.pro.rp = 1234; LFUI.refresh(); });
  const n = await words(page); check('it follows a new name and more Chemical X; a name is only ever text', n.name === '<b>&"Zed' && n.x === '1,234' && await E(page, () => !document.querySelector('#homeName .nm-n b')), n);
  check('the droplet is your clearance\'s colour, as the flask\'s liquid is', await E(page, () => getComputedStyle(document.querySelector('#homeName .nm-x')).getPropertyValue('--liq').trim() === LFLabs.of(1234).liquid));
  await E(page, () => { LFUI.H.setName(''); LFUI.refresh(); }); check('no name yet: Researcher', (await words(page)).name === 'Researcher');
  await E(page, () => { LFUI.H.setName('SynthZed'); LFProgress.pro.rp = 140; LFUI.refresh(); });

  // ---------- 2. the bar along the top is the Lab's and the Shop's ----------
  const home = await tubes(page); check('your level is at the top left, with the credits and the Platinum Credits', home.every(t => t.seen) && home[0].x < home[1].x && home[1].x < home[2].x && await E(page, () => document.querySelector('#resbar [data-lv]').textContent === '3' && document.querySelector('#resbar .tube-in b').textContent === '20/60'), home);
  for (const [go, what] of [['build', 'Lab'], ['shop', 'Shop']]) { await page.click(`.nv[data-go="${go}"]`); await sleep(700); const t = await tubes(page); check(`over the ${what} it is the same, to the pixel`, JSON.stringify(t) === JSON.stringify(home), t); }
  await page.click('.nv[data-go="home"]'); await sleep(700); check('and your name is there again on Home', await up(page));

  // ---------- 3. touches ----------
  const g = await where(page), mid = q => [(q.l + q.r) / 2, (q.t + q.b) / 2];
  const hit = (x, y) => E(page, ([x, y]) => { const e = document.elementFromPoint(x, y); return (e.closest('#passHand,#homeName,#labAst,#resbar') || e).id; }, [x, y]);
  check('the Bad Pass, the Lab Assistant and the credits keep their own taps', await hit(...mid(g.pass)) === 'passHand' && await hit(...mid(g.joy)) === 'labAst' && await hit(...mid(g.bar)) === 'resbar');
  check('both are big enough for a thumb', g.box.b - g.box.t >= 40 && g.x.b - g.x.t >= 40 && g.x.r - g.x.l >= 40);
  const profile = () => until(page, () => !!document.getElementById('pfName'));
  await page.touchscreen.tap(...mid(g.name)); check('tapping your name opens your profile', await profile()); await shut(page); await sleep(200);
  await page.click('#resbar .tube.lv'); check('so does your level', await profile());
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G && window.LFUI && LFUI.hub);
  await E(page, () => { LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }); await up(page);

  // ---------- 4. it makes way ----------
  const away = () => E(page, () => +getComputedStyle(document.getElementById('homeName')).opacity);
  await E(page, () => { LFMatchmaking.use({ kind: 'test', find() { let no; return { promise: new Promise((a, b) => { no = b; }), cancel() { no(Object.assign(new Error('x'), { cancelled: true })); return true; } }; } }); return LFUI.tube.prepare(); });
  await page.click('.hbattle');
  check('FIGHT: it is gone within half a second', await until(page, () => +getComputedStyle(document.getElementById('homeName')).opacity === 0, null, 1500), await away());
  await until(page, () => { const c = document.querySelector('#mm [data-act="cancel"]'); return c && !c.disabled; }); await page.click('#mm [data-act="cancel"]');
  check('back on Home it is there again', await up(page));
  await E(page, () => LFUI.station.ready(true)); await until(page, () => LFUI.station.state().out > .97); await E(page, () => document.getElementById('stArm').click());
  check('Customize: away too, and it takes no taps', await until(page, () => LFUI.station.state().open && +getComputedStyle(document.getElementById('homeName')).opacity === 0, null, 4000) && await E(page, () => getComputedStyle(document.querySelector('#homeName .nm-n')).pointerEvents === 'none'));
  check('no page errors', errors.length === 0, errors.join(' | ')); await context.close();
}
{
  const { context, page, errors } = await open(), g = await where(page);
  await page.touchscreen.tap((g.x.l + g.x.r) / 2, (g.x.t + g.x.b) / 2); check('tapping the droplet opens your lab clearances', await until(page, () => LF.scr !== 'home' || !!document.querySelector('.xb-rate'), null, 8000)); await shot(page, 'clearances');
  check('no page errors there', errors.length === 0, errors.join(' | ')); await context.close();
  const t = await open(393, 852, 59, { training: true }); await sleep(600); check('in training it is not there yet', await E(t.page, () => !document.getElementById('homeName').getBoundingClientRect().height)); await t.context.close();
}

// ---------- 5. every phone, every name ----------
const NAMES = ['Kai', 'Professor Quarks', 'MaximumMolecules', 'WWWWWWWWWWWWWWWW', '山田太郎の研究所あいうえおかきく'];
for (const [w, h, top] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 664, 0], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62], [768, 1024, 24]]) {
  const { context, page, errors } = await open(w, h, top), bad = [], fs_ = []; await sleep(1600);   // (the hologram has finished unfolding)
  for (const n of NAMES) {
    await E(page, n => { LFUI.H.setName(n); LFProgress.pro.rp = 12345; LFUI.refresh(); }, n); const g = await where(page); fs_.push(+g.f.toFixed(1));
    if (g.name.r > g.box.r + 1 || g.name.r > g.x.l) bad.push([n, 'runs into the droplet', g.name, g.x]); if (g.x.r > g.W - 8 || g.name.l < 8) bad.push([n, 'off the screen', g.x]);
    if (g.f < 11) bad.push([n, 'too small to read', g.f]); if (g.name.t < g.bar.b) bad.push([n, 'on the bar', g.name]);
    if (g.box.b > g.pass.t && g.box.r > g.pass.l) bad.push([n, 'on the Bad Pass', g.box, g.pass]); if (g.x.r > g.holo.l && g.x.b - 9 > g.holo.t) bad.push([n, 'on the hologram', g.x, g.holo]);
    if (g.x.b > g.joy.t && g.x.r > g.joy.l) bad.push([n, 'on the assistant', g.x, g.joy]);
    if (n[0] === 'W' && [320, 393, 768].includes(w)) await shot(page, `home-${w}`);
  }
  check(`${w}x${h}: every name fits, next to its droplet, clear of the bar, the Bad Pass and the assistant`, !bad.length && !errors.length, bad.length ? bad.slice(0, 3) : 'sizes ' + fs_.join(' '));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
