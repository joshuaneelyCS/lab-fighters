// Headless checks for the picture over a construct's panel in the Lab (js/heroes.js, media/heroes, tools/heroes/make.py): every construct has its card's
// painting cut out there, never its 3D model; it is on the screen, stands on the panel's edge and leaves the name readable, on small and big phones and an iPad.
// Chrome's headless shell, no windows. Usage: node tests/hero-art.test.mjs [screenshotDir]
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import http from 'http';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok || info === '' ? '' : ' ' + JSON.stringify(info)}`); };

const src = fs.readFileSync(path.join(root, 'js/heroes.js'), 'utf8'), win = {}; new Function('window', 'addEventListener', src)(win, () => {});
const ART = win.LFHeroes.ART, files = fs.readdirSync(path.join(root, 'media/heroes'));
check('every picture is in media/heroes, and none there is left over', JSON.stringify(Object.entries(ART).flatMap(([k, a]) => a.tail ? [`${k}-tail.webp`, `${k}.webp`] : [`${k}.webp`]).sort()) === JSON.stringify(files.sort()), files);
check('they stay light: none over 320 KB', files.every(f => fs.statSync(path.join(root, 'media/heroes', f)).size < 320e3), files.map(f => [f, fs.statSync(path.join(root, 'media/heroes', f)).size]).filter(a => a[1] >= 320e3));

// (served, not opened as a file: a page on file:// may not read a picture's pixels)
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', json: 'application/json', mp4: 'video/mp4', mp3: 'audio/mpeg', png: 'image/png', woff2: 'font/woff2' };
const server = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream' }); s.end(e ? '' : d); }); });
await new Promise(r => server.listen(0, '127.0.0.1', r)); const URL_ = `http://127.0.0.1:${server.address().port}/index.html`;
const browser = await chromium.launch({ executablePath: EXE });
// each construct's panel: where its picture is, and how much of it lies over the name and the level
const look = k => {
  LF.closeSheet(); LF.showScr('build', { instant: true }); LF.openSheet(k);
  const R = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, words = e => { const r = document.createRange(); r.selectNodeContents(e); return R(r); };
  return Promise.all([...document.querySelectorAll('#dpHero img')].map(i => i.decode())).then(() => {
    const h = document.querySelector('#dpHero .hart'); if (!h) return { k, none: true };
    const box = R(document.querySelector('.dp-box')), H = R(h), imgs = [...h.querySelectorAll('img')], top = imgs.at(-1), c = document.createElement('canvas'), n = 200; c.width = n; c.height = Math.round(n * H.h / H.w); const g = c.getContext('2d', { willReadFrequently: true });
    for (const i of imgs) g.drawImage(i, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height).data, a = (x, y) => d[(Math.min(c.height - 1, Math.max(0, y | 0)) * c.width + Math.min(c.width - 1, Math.max(0, x | 0))) * 4 + 3];
    let over = 0, seen = 0, all = 0; for (const q of [document.getElementById('dpName'), document.getElementById('dpLv')]) { const r = words(q); for (let y = r.t; y < r.b; y += 3) for (let x = r.l; x < r.r; x += 3) { all++; if (x >= H.l && x < H.r && y >= H.t && y < H.b && !h.classList.contains('back') && a((x - H.l) / H.w * c.width, (y - H.t) / H.h * c.height) > 60) over++; } }
    for (let i = 3; i < d.length; i += 4) if (d[i] > 200) seen++;
    return { k, H, box, vw: innerWidth, over: over / all, solid: seen / (c.width * c.height), corners: [a(0, 0), a(c.width - 1, 0)], shape: Math.abs(top.naturalWidth / top.naturalHeight / (H.w / H.h) - 1), sharp: top.naturalWidth / H.w, sheet: !!document.querySelector('#dpHero .spr'), pager: document.querySelector('.dp-pg').offsetHeight, cut: (s => s.scrollHeight - s.clientHeight)(document.querySelector('.dp-st')) };
  });
};
await Promise.all([[320, 568], [375, 667], [390, 844], [430, 932], [768, 1024]].map(async ([w, h]) => {
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage(), errors = [], at = `${w}x${h}`; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && window.LFUI && LFUI.results);
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); for (const k of LF.prog.HOST.CRAFT) { LF.ob.own[k] = 1; LF.ob.bp[k] = 1; LF.ob.lvl[k] = LF.ob.lvl[k] || 1; } LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  const ks = await page.evaluate(() => LF.prog.HOST.CRAFT.slice()), r = [];
  for (const k of ks) r.push(await page.evaluate(look, k));
  const bad = f => r.filter(q => q.none || !f(q)).map(q => q.none ? q.k : [q.k, q]);
  const is = (name, f) => { const b = bad(f); check(`${at}: ${name}`, ks.length > 20 && !b.length, b.slice(0, 3)); };
  is('every construct has its painting over its panel, and no battle sprite', q => !q.sheet);
  is('...cut out: nothing in its top corners, and plenty of it there', q => q.corners.every(c => c < 40) && q.solid > 0.08);
  is('...in its own shape, and sharp', q => q.shape < 0.02 && (w > 430 || q.sharp > 1.6));
  is('...wholly on the screen', q => q.H.l >= 0 && q.H.r <= q.vw && q.H.t >= 0);
  is('...standing on the panel\'s edge, big', q => q.H.t < q.box.t - 50 && q.H.b >= q.box.t - 1 && q.H.b - q.box.t < q.H.h * 0.36);
  is('...and the name and the level can be read', q => q.over < 0.02);
  is('the pager under it keeps its room', q => q.pager >= 120);
  is('...and every one of its stats is seen on the second page', q => q.cut <= 0);
  const frog = await page.evaluate(k => { LF.closeSheet(); LF.openSheet(k); const t = document.querySelector('#dpHero .tail'), u = document.getElementById('dpUse'); return { tail: !!t, hang: document.querySelector('.hart').getBoundingClientRect().bottom - document.querySelector('.dp-box').getBoundingClientRect().top, use: u && [u.offsetHeight, u.scrollHeight, u.innerText] }; }, 'frog');
  check(`${at}: the Croaker's tongue hangs over the panel`, frog.tail && frog.hang > 12, frog);
  check(`${at}: ...and its Slot button shows its word`, !!frog.use && frog.use[1] <= frog.use[0] + 1 && /Use|Move/.test(frog.use[2]), frog.use);
  if (SHOTS) for (const k of ['frog', 'bunny']) { await page.evaluate(k => { LF.closeSheet(); LF.openSheet(k); }, k); await page.screenshot({ path: path.join(SHOTS, `${k}-${at}.png`) }); }
  check(`${at}: no page errors`, !errors.length, errors); await context.close();
}));
await browser.close(); server.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
