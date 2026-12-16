// The robots on the Bad Pass: a picture of the player's robot in each colour it gives (LF_CONFIG.skins with pass: true), drawn by the
// game itself (js/avatar.js), into css/badpass.css between its two "robots" marks. Run it again when a colour is added or changed.
//   node tools/bad_pass/skins.mjs      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
const pics = await p.evaluate(async () => {
  const S = 640, out = {}, cv = document.createElement('canvas'); cv.style.cssText = `position:fixed;left:0;top:0;width:${S}px;height:${S}px;z-index:999`; cv.width = cv.height = S; document.body.appendChild(cv);
  const A = LFAvatar, st = A.stage(cv); await st.ready;
  for (const s of LF_CONFIG.skins.filter(s => s.pass)) {
    const scene = { views: [{ cam: A.orbit([-3.6, 0, 35.5], 34, -0.42, 0.10, 24), floor: [], figs: [{ pose: A.pose('flex', 1.4), suit: A.suit(s.id), rim: [0.42, 0.36, 0.30] }] }] };
    const c = document.createElement('canvas'); c.width = c.height = 176; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    for (let i = 0; i < 3; i++) { st.draw(scene); x.clearRect(0, 0, 176, 176); x.drawImage(cv, 0, 0, 176, 176); await new Promise(r => requestAnimationFrame(r)); }
    out[s.id] = c.toDataURL('image/webp', 0.86);
  }
  return out;
});
await b.close();
const css = path.join(root, 'css/badpass.css'), M = ['/* robots: tools/bad_pass/skins.mjs */', '/* end robots */'];
let t = fs.existsSync(css) ? fs.readFileSync(css, 'utf8') : ''; if (!t.includes(M[0])) t += `\n${M[0]}\n${M[1]}\n`;
const [a, rest] = t.split(M[0]), z = rest.split(M[1])[1];
fs.writeFileSync(css, a + M[0] + '\n' + Object.entries(pics).map(([id, u]) => `.bp-bot.${id}{background-image:url(${u})}`).join('\n') + '\n' + M[1] + z);
console.log(Object.entries(pics).map(([id, u]) => `${id} ${(u.length / 1024).toFixed(1)} KB`).join(', '));
if (process.argv[2]) for (const [id, u] of Object.entries(pics)) fs.writeFileSync(path.join(process.argv[2], `bot-${id}.webp`), Buffer.from(u.split(',')[1], 'base64'));
