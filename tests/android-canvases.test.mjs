// Headless checks for Android's limit of 8 WebGL canvases (js/core/gl.js): the owner came back Home from a match on an Android phone and the
// flask of Chemical X was a white square (2026-12-23). A ranked match and back, with that limit: nothing is ever taken by the browser, and the flask and the
// Bad Pass's hand are drawn; and taken all the same while out of sight, for good, each comes back on a fresh canvas. And no video shows Android's
// play button before its first picture. Chrome's headless shell, no windows. Usage: node tests/android-canvases.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const UA = 'Mozilla/5.0 (Linux; Android 16; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36';
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + JSON.stringify(detail)}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--max-active-webgl-contexts=8'] });

async function open() {
  const page = await (await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA })).newPage(), said = { taken: 0, errors: [], loads: 0 };
  page.on('console', m => { if (/Too many active WebGL/.test(m.text())) said.taken++; }); page.on('pageerror', e => said.errors.push(e.message)); page.on('load', () => said.loads++);
  // as on a phone, not under test: the FIGHT tube, the arena and the rest are got ready by themselves (but no intro)
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); sessionStorage.setItem('lf.intro', '1');
    if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ sv: 2, ob: { v: 10, step: 'done', spec: 'kinetic' } }));   // (who has chosen a specialization: the wheel, js/ui/spec.js, comes to a person who hasn't)
    window.__gl = []; const g0 = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const g = g0.call(this, t, ...a); if (/webgl/.test(t) && g && !__gl.includes(g)) __gl.push(g); return g; };
  });
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && typeof HOMEBOT !== 'undefined', null, { timeout: 40000 });
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = 150; p.labMax = 1; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await page.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 40000 });   // (the loading screen is gone)
  return { page, said };
}
const up = (page, ms = 15000) => page.waitForFunction(() => { const f = LFUI.ranktube.state(), h = LFUI.pass.state(); return f.shown && !f.gone && Math.abs(f.x) < .5 && h.ready && h.shown && !h.away && Math.abs(h.slide) < .03; }, null, { timeout: ms }).then(() => true, () => false);
// drawn: its graphics are there, and it isn't all one thing: glass or metal in the middle, nothing in the corner over it
const drawn = page => page.evaluate(() => Object.fromEntries([['flask', '#rankTube canvas', LFUI.ranktube], ['hand', '#passHand canvas', LFUI.pass]].map(([k, q, T]) => {
  const c = document.querySelector(q), g = c.getContext('webgl2') || c.getContext('webgl'); T.step(0); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.drawImage(c, 0, 0);
  const d = x.getImageData(0, 0, o.width, o.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 200) n++; const part = n / (d.length / 4);
  return [k, { ok: !!g && !g.isContextLost() && part > .05 && part < .95, lost: !g || g.isContextLost(), part: +part.toFixed(2) }];
})));
const live = page => page.evaluate(() => __gl.filter(g => !g.isContextLost()).length);

async function match() {
  const { page, said } = await open(); let most = 0; const see = async () => { most = Math.max(most, await live(page)); };
  await up(page); await sleep(5000); await see();
  await page.evaluate(() => document.querySelector('.hbattle').click());
  check('a match starts', await page.waitForFunction(() => LF.prog.RK && LF.G.t > 1, null, { timeout: 40000 }).then(() => true, () => false)); await see();
  await page.evaluate(() => { LF.G.b.hp = 1; LF.prog.hurt('b', 50); });
  const t0 = Date.now(); let left = false;
  while (Date.now() - t0 < 45000 && !left) { await see(); left = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /okay|continue/i.test(b.textContent + (b.getAttribute('aria-label') || '')) && b.offsetWidth && !b.disabled); if (b) b.click(); return !!b && !document.getElementById('shell').hidden; }); await sleep(400); }
  check('and is over, back Home', await up(page, 25000)); await sleep(4000); await see();
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'after-match.png') });
  const d = await drawn(page); check('the flask and the Bad Pass are drawn', d.flask.ok && d.hand.ok, d);
  check('the browser took nothing away', said.taken === 0 && most <= 8, { taken: said.taken, most }); check('the game never started over', said.loads === 1, said.loads);
  check('no errors', !said.errors.length, said.errors.slice(0, 3)); await page.close();
}
async function taken() {
  const { page, said } = await open(); await up(page); await sleep(1500);
  const lose = away => page.evaluate(async away => {
    if (away) { document.getElementById('shell').hidden = true; await new Promise(r => setTimeout(r, 500)); }
    for (const q of ['#rankTube canvas', '#passHand canvas']) { const c = document.querySelector(q), g = c.getContext('webgl2') || c.getContext('webgl'); g.getExtension('WEBGL_lose_context').loseContext(); }
    await new Promise(r => setTimeout(r, 500)); document.getElementById('shell').hidden = false;
  }, away);
  for (const [name, away] of [['taken while out of sight', true], ['taken in front of you', false]]) {
    await lose(away); await sleep(600); const u = await up(page), d = await drawn(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, away ? 'taken-away.png' : 'taken-here.png') });
    check(`${name}, never given back: both are drawn again`, u && d.flask.ok && d.hand.ok, d);
    const top = await page.evaluate(() => { const r = document.querySelector('#rankTube button').getBoundingClientRect(), e = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return e && e.closest('#rankTube') ? 'rankTube' : (e ? (e.id || e.className || e.tagName) + ' in ' + (e.closest('[id]') || {}).id : 'nothing'); });
    check('and the flask can still be tapped', top === 'rankTube', top);
  }
  check('no errors', !said.errors.length, said.errors.slice(0, 3)); await page.close();
}
// one canvas too many, while Home is up: the browser takes the sleeping arena and the robot (they were drawn longest ago). The game used to start over for it
// (testers, 2026-12-23); now it asks for them back, and the next battle has its arena
async function many() {
  const { page, said } = await open(); await up(page); await sleep(3000);
  const got = await page.evaluate(async () => {   // canvases of a frame of its own: the game can't make room for those
    const ids = []; addEventListener('webglcontextlost', e => ids.push(e.target.id), true); const f = document.createElement('iframe'); f.srcdoc = '<body></body>'; document.body.append(f); await new Promise(k => { f.onload = k; });
    f.contentWindow.L = []; for (let i = 0; i < 8 && !LFArena3D.lost; i++) { f.contentWindow.L.push(f.contentWindow.document.createElement('canvas').getContext('webgl')); await new Promise(k => setTimeout(k, 150)); } return { lost: LFArena3D.lost, ids };
  });
  check('one too many: the browser takes the arena', got.lost && got.ids.includes('cv3'), got.ids); await sleep(8000);
  check('...the game doesn\'t start over, and the robot is on Home', said.loads === 1 && await page.evaluate(() => { const c = document.getElementById('hmBot'); return !c.hidden && HOMEBOT.state().ready && !(c.getContext('webgl2') || c.getContext('webgl')).isContextLost(); }), said.loads);
  await page.evaluate(() => document.querySelector('.hbattle').click()); const on = await page.waitForFunction(() => LF.scr === 'arena' && LF.G.t > 1, null, { timeout: 40000 }).then(() => true, () => false); await sleep(1500);
  check('...and the next battle has its arena', on && said.loads === 1 && await page.evaluate(() => !LFArena3D.lost), { on, loads: said.loads });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'arena-back.png') });
  check('no errors', !said.errors.length, said.errors.slice(0, 3)); await page.close();
}
function videos() {
  const own = ['index.html', 'js/ui/assistant.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')), all = own.join('\n'), made = (all.match(/createElement\('video'\)|<video /g) || []).length, dressed = (all.match(/\.poster = 'data:|<video [^>]*poster="data:/g) || []).length;
  check('every video has a picture of its own till it plays (Android puts a play button there)', made === 3 && dressed === made, { made, dressed });
}
videos(); await Promise.all([match(), taken(), many()]);
await browser.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
