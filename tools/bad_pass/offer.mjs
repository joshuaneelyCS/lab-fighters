// What the Bad Pass's offer at the top of the Shop is made from, taken in the game itself: its arena, photographed in the Lab's own room by
// night, and its suit in a pose, large and see-through. tools/bad_pass/offer.py puts them together with what else the pass holds.
//   node tools/bad_pass/offer.mjs [out dir]      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests: with the graphics chip) -> arena.png, bot-<pose>.png
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const OUT = process.argv[2] || path.join(os.homedir(), 'lab-fighters/source_assets/bad_pass/offer'); fs.mkdirSync(OUT, { recursive: true });
const put = (n, u) => fs.writeFileSync(path.join(OUT, n), Buffer.from(u.split(',')[1], 'base64'));
const ONLY = (process.env.ONLY || 'arena,suit,cards').split(',');
const b = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const FLY = JSON.parse(process.env.FLY || 'null') || { tx: 200, tz: 330, th: 0, ph: 1.27, d: 600 };
// ---------- the arena ----------
if (ONLY.includes('arena')) {
  const c = await b.newContext({ viewport: { width: 600, height: 560 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await c.newPage();
  await p.addInitScript(() => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own: { spear: 1, wall: 1 }, bp: { spear: 1, wall: 1 } }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, skins: ['graffiti'] } })); });
  await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?a3'); await p.waitForFunction(() => window.LF && window.LF.G && document.querySelector('#hub .hbattle')); await p.waitForTimeout(400);
  await p.evaluate(() => { LFUI.sandbox.set('bot', 'off'); document.querySelector('.nv[data-go="sandbox"]').click(); }); await p.waitForFunction(() => LF.scr === 'arena' && LF.arenaKit().on && !LF.arenaKit().busy, null, { timeout: 60000 }); await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelector('#sbEdit').click()); await p.waitForFunction(() => LFUI.customize.isOpen && !LFUI.customize.state().building, null, { timeout: 60000 }); await p.waitForTimeout(800);
  await p.evaluate(async () => { const K = LFArenaKit; await LFUI.customize.lab.set(K.resolve(Object.assign(K.preset('graffiti'), { lighting: 'night-shift' }))); }); await p.waitForTimeout(1500);
  for (const [i, f] of (Array.isArray(FLY) ? FLY : [FLY]).entries()) {
    const png = await p.evaluate(async f => { const L = LFUI.customize.lab; L.inset(0, 0); L.fly(f, 10); await new Promise(r => setTimeout(r, 900)); const cv = document.querySelector('#myLab canvas'); L.draw && L.draw(); return new Promise(res => requestAnimationFrame(() => res(cv.toDataURL('image/png')))); }, f);
    put(Array.isArray(FLY) ? `arena-${i}.png` : 'arena.png', png);
  }
  const alt = await p.screenshot({ path: path.join(OUT, 'arena-screen.png') }); await c.close();
}
// ---------- the suit ----------
if (ONLY.includes('suit')) {
  const p = await b.newPage({ viewport: { width: 1600, height: 1600 } }); await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
  for (const [n, clip, t, az, wear] of [['point', 'point', 1.4, -20, 2.55], ['dab', 'dab', 1.2, 10, 2.55]]) {
    const u = await p.evaluate(async ([clip, t, az, wear]) => {
      const A = LFAvatar, W = 1000, H = 1160, cv = document.createElement('canvas'); await A.wear('graffiti'); cv.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px`; document.body.appendChild(cv);
      const st = A.stage(cv, { size: [W * 2, H * 2] }); await st.ready; const draw = () => st.draw({ views: [{ cam: A.orbit([0, 0, 26.5], 62, az * Math.PI / 180, .07, 26), figs: [{ pose: A.pose(clip, t), suit: A.suit('graffiti'), wear, shadow: false, rim: [1.0, .30, .86], key: [.20, .16, .14], lit: 1.15 }] }] });
      draw(); await new Promise(r => setTimeout(r, 1000)); draw(); const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').drawImage(st.cv || cv, 0, 0, W, H); const s = o.toDataURL('image/png'); st.destroy(); cv.remove(); return s;
    }, [clip, t, az, wear]);
    put(`bot-${n}.png`, u);
  }
}
// ---------- a card of every rarity ----------
if (ONLY.includes('cards')) {
  const c = await b.newContext({ viewport: { width: 800, height: 800 }, deviceScaleFactor: 3 }), p = await c.newPage(); await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFUI && LFUI.cdi && document.querySelector('#hub .hbattle')); await p.waitForTimeout(2500);
  const ks = await p.evaluate(() => { document.documentElement.style.background = document.body.style.background = 'none'; for (const e of [...document.body.children]) e.style.display = 'none'; const d = document.createElement('div'); d.id = 'cc'; d.style.cssText = 'position:fixed;left:20px;top:20px;display:flex;gap:30px;background:none'; document.body.append(d); const seen = {};
    for (const x of LFBalance.CARDS || LFBalance.LIST || Object.keys(LF.prog.HOST.CARDS).map(id => LFBalance.of(id))) if (['spear', 'hand', 'laser', 'well'].includes(x.id) || !seen[x.rarity]) seen[x.rarity] = x.id; for (const r of ['Standard', 'Variant', 'Prime', 'Hyper']) d.insertAdjacentHTML('beforeend', `<span id="c-${r}" style="display:block;padding:6px">${LFUI.cdi(seen[r], 'own').replace('class="cdi"', 'class="cdi" style="width:150px"')}</span>`); return seen; });
  await p.waitForTimeout(900); for (const r of ['Standard', 'Variant', 'Prime', 'Hyper']) await p.locator('#c-' + r).screenshot({ path: path.join(OUT, `card-${r}.png`), omitBackground: true }); console.log(JSON.stringify(ks));
}
await b.close(); console.log('done', OUT);
