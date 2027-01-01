// Headless checks for the top of Home (js/ui/hub.js): your level, credits and Platinum Credits along the top exactly as over the Lab and
// the Shop; under them your researcher badge: your robot in its colour, and your name. What it says, what a tap opens, that it hangs and makes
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
  await E(page, () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.xp = 120; LFProgress.pro.rp = 140; LFUI.H.setName('SynthZed'); LF.goHome(); LFUI.refresh(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await up(page); return { context, page, errors };
}
// Home as it stands once everything has come in: the Bad Pass's hand and the Lab Assistant's hologram too
const up = page => until(page, () => { const p = LFUI.pass.state(), n = document.getElementById('homeName'); return n.getBoundingClientRect().height > 0 && +getComputedStyle(n).opacity === 1 && !n.getAnimations().length && p.shown && !p.away && Math.abs(p.slide) < .03 && !!document.querySelector('#labAst.open') && document.fonts.status === 'loaded'; }, null, 15000);
// CANCEL, pressed once, as a player can: when it has come up (css/launch.css: mmX, .5 s). It sits out the first 0.4 s, as a double tap on FIGHT is not a
// Cancel (js/ui/match.js), and Home's keys and badge are gone in .16 s: pressed the moment they are, it does nothing, and the search goes on.
const cancel = async page => { const up = await until(page, () => { const c = document.querySelector('#mm [data-act="cancel"]'), a = c && !c.disabled ? c.getAnimations() : []; return a.length > 0 && a.every(x => x.playState === 'finished'); }); if (up) await page.click('#mm [data-act="cancel"]'); return up; };
const words = page => E(page, () => { const t = q => document.querySelector('#homeName ' + q), i = t('.nm-bot img'); return { name: t('.nm-n').textContent.trim(), photo: i.getAttribute('src').replace(/.*bot-|\.webp.*/g, ''), seen: i.complete && i.naturalWidth > 0, label: t('.nm-n').getAttribute('aria-label'), all: document.getElementById('homeName').textContent.trim().replace(/\s+/g, ' ') }; });
const tubes = page => E(page, () => ['lv', 'cr', 'bk'].map(c => { const e = document.querySelector('#resbar .tube.' + c), r = e.getBoundingClientRect(), s = getComputedStyle(e); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), seen: s.visibility === 'visible' && +s.opacity === 1 }; }));
const where = page => E(page, () => {
  const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, n = document.querySelector('#homeName .nm-n span'), a = document.createRange(); a.selectNodeContents(n); const q = a.getBoundingClientRect(), ink = { l: q.left, t: q.top, r: q.right, b: q.bottom };   // (the letters themselves, not their box)
  return { W: innerWidth, name: ink, box: R('#homeName .nm-n'), line: R('#homeName .nm-n b'), photo: R('#homeName .nm-bot'), u: parseFloat(getComputedStyle(document.querySelector('#homeName .nm-n')).width) / 236, bar: R('#resbar .tube.cr'), pass: R('#passHand button'), joy: R('.la-tap'), holo: R('.la-plane'), f: parseFloat(getComputedStyle(n).fontSize) };
});
const shut = page => E(page, () => document.querySelectorAll('.ov,.sh').forEach(e => e.remove()));

// ---------- 1. what it says ----------
{
  const { context, page, errors } = await open();
  const w = await words(page);
  check('your badge: your robot and your name; nothing else', w.name === 'SynthZed' && w.photo === 'classic' && w.seen && w.all === 'SynthZed' && w.label === 'SynthZed. Your profile', w);
  check('your Chemical X is not on it: it is on the flask', await E(page, () => !document.querySelector('#homeName .nm-x') && document.querySelector('#rankTube .rt-x').textContent === '140'));
  check('the card itself is there, from behind the bar', await E(page, async () => { const n = document.querySelector('#homeName .nm-n'), m = getComputedStyle(n, '::before').backgroundImage.match(/url\("(.*?)"\)/); const i = new Image(); i.src = m[1]; await i.decode(); return i.naturalWidth === 1008 && i.naturalHeight === 440 && +getComputedStyle(document.getElementById('homeName')).zIndex < +getComputedStyle(document.getElementById('resbar')).zIndex; }));
  check('the hologram is gone', await E(page, () => !document.getElementById('homePlate') && !LFUI.plate));
  await shot(page, 'home');
  await E(page, () => { LFUI.H.setName('<i>&"Zed'); LFUI.refresh(); });
  const n = await words(page); check('it follows a new name; a name is only ever text', n.name === '<i>&"Zed' && await E(page, () => !document.querySelector('#homeName .nm-n span i')), n);
  await E(page, () => { LFUI.H.setName('SynthZed'); const id = LF_CONFIG.skins.find(x => x.id !== 'classic').id; LFProgress.pro.skins.push(id); LFProgress.setSkin(id); });
  const q = await words(page); check('a new colour of robot: a new photo, at once', q.photo === await E(page, () => LFProgress.pro.skin) && q.photo !== 'classic', q); await E(page, () => LFProgress.setSkin('classic'));
  await E(page, () => { LFUI.H.setName(''); LFUI.refresh(); }); check('no name yet: Researcher', (await words(page)).name === 'Researcher');
  await E(page, () => { LFUI.H.setName('SynthZed'); LFProgress.pro.rp = 140; LFUI.refresh(); });

  // ---------- 2. the bar along the top is the Lab's and the Shop's ----------
  const home = await tubes(page); check('your level is at the top left, with the credits and the Platinum Credits', home.every(t => t.seen) && home[0].x < home[1].x && home[1].x < home[2].x && await E(page, () => document.querySelector('#resbar [data-lv]').textContent === '3' && document.querySelector('#resbar .tube-in b').textContent === '20/160'), home);
  for (const [go, what] of [['build', 'Lab'], ['shop', 'Shop']]) { await page.click(`.nv[data-go="${go}"]`); await sleep(700); const t = await tubes(page); check(`over the ${what} it is the same, to the pixel`, JSON.stringify(t) === JSON.stringify(home), t); }
  await page.click('.nv[data-go="home"]'); await sleep(700); check('and your name is there again on Home', await up(page));

  // ---------- 3. touches ----------
  const g = await where(page), mid = q => [(q.l + q.r) / 2, (q.t + q.b) / 2];
  const hit = (x, y) => E(page, ([x, y]) => { const e = document.elementFromPoint(x, y); return (e.closest('#passHand,#homeName,#labAst,#resbar') || e).id; }, [x, y]);
  check('the Bad Pass, the Lab Assistant and the credits keep their own taps', await hit(...mid(g.pass)) === 'passHand' && await hit(...mid(g.joy)) === 'labAst' && await hit(...mid(g.bar)) === 'resbar');
  check('it is big enough for a thumb', g.box.b - g.box.t >= 44 && g.box.r - g.box.l >= 120);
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
  check('CANCEL comes up, and a press on it counts', await cancel(page) && await until(page, () => !document.querySelector('#mm:not(.back)'), null, 1000));
  check('back on Home it is there again', await up(page));
  await E(page, () => LFUI.station.ready(true)); await until(page, () => LFUI.station.state().out > .97); await E(page, () => document.getElementById('stArm').click());
  check('Customize: away too, and it takes no taps', await until(page, () => LFUI.station.state().open && +getComputedStyle(document.getElementById('homeName')).opacity === 0, null, 4000) && await E(page, () => getComputedStyle(document.querySelector('#homeName .nm-n')).pointerEvents === 'none'));
  check('no page errors', errors.length === 0, errors.join(' | ')); await context.close();
}
{
  const { context, page, errors } = await open(393, 852, 59, { reduce: true }); check('less motion: it just hangs there', await E(page, () => !document.querySelector('#homeName .nm-n').classList.contains('in')) && (await words(page)).seen);
  check('no page errors there', errors.length === 0, errors.join(' | ')); await context.close();
  const t = await open(393, 852, 59, { training: true }); await sleep(600); check('in training it is not there yet', await E(t.page, () => !document.getElementById('homeName').getBoundingClientRect().height)); await t.context.close();
}

// ---------- 5. every phone, every name ----------
const NAMES = ['Kai', 'Professor Quarks', 'MaximumMolecules', 'WWWWWWWWWWWWWWWW', '山田太郎の研究所あいうえおかきく'];
for (const [w, h, top] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 664, 0], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62], [768, 1024, 24]]) {
  const { context, page, errors } = await open(w, h, top), bad = [], fs_ = []; await sleep(1600);   // (the hologram has finished unfolding)
  for (const n of NAMES) {
    await E(page, n => { LFUI.H.setName(n); LFProgress.pro.rp = 12345; LFUI.refresh(); }, n); const g = await where(page); fs_.push(+g.f.toFixed(1));
    if (g.name.l < g.line.l - 1 || g.name.r > g.line.r + 1 || g.name.l < g.photo.r) bad.push([n, 'off its line', g.name, g.line]); if (g.box.r > g.W - 8 || g.box.l < 8) bad.push([n, 'off the screen', g.box]);
    if (g.f < 8.5) bad.push([n, 'too small to read', g.f]); if (g.name.t < g.bar.b) bad.push([n, 'on the bar', g.name]); if (g.box.t - 25.5 * g.u > g.bar.b) bad.push([n, 'not hanging from the bar', g.box, g.bar]); if (g.box.t < g.bar.b + 7 || g.box.t > g.bar.b + 18) bad.push([n, 'too near the bar, or too far from it', g.box, g.bar]);      // (its strap goes up behind the bar; the card is clear of it)
    if (g.box.b > g.pass.t && g.box.r > g.pass.l) bad.push([n, 'on the Bad Pass', g.box, g.pass]); if (g.box.r + 2 * g.u > g.holo.l && g.box.b > g.holo.t) bad.push([n, 'on the hologram', g.box, g.holo]);
    if (g.box.b > g.joy.t + 6 && g.box.r > g.joy.l) bad.push([n, 'on the assistant', g.box, g.joy]);
    if (n[0] === 'W' && [320, 393, 768].includes(w)) await shot(page, `home-${w}`);
  }
  check(`${w}x${h}: every name fits its badge, which hangs from the bar, clear of the Bad Pass and the assistant`, !bad.length && !errors.length, bad.length ? bad.slice(0, 3) : 'sizes ' + fs_.join(' '));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
