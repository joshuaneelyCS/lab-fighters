// The Quantum Graffiti suit's two still pictures, drawn by the game's own robot (js/avatar.js), its spray and armour with it:
//   node tools/quantum_graffiti/stills.mjs      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests) -> media/badpass/bot-graffiti.webp (whole, in a pose) and media/social/bot-graffiti.webp (its head)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const LIT = { rim: [.95, .62, .30], key: [.16, .12, .10] };
const SHOTS = [      // h: units of height it sees; w: its width over its height; px: the picture's height; wear: how far into its wave (LFAvatar.BURST)
  { file: 'media/badpass/bot-graffiti.webp', pose: ['dance', 2.3], at: [.4, 0, 22.9], h: 48.6, w: .78, az: 4, el: 5, px: 400, wear: 2.75 },
  { file: 'media/social/bot-graffiti.webp', pose: ['ready', 0], at: [.8, 0, 39.6], h: 34.7, w: 1, az: -24, el: 4, px: 216, wear: 2.2 }   // (room over it: its spray isn't cut off)
];
const b = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
for (const s of SHOTS) {
  const url = await p.evaluate(async ([s, lit]) => {
    const A = LFAvatar, cv = document.createElement('canvas'), big = 4; await A.wear('graffiti');
    cv.style.cssText = `position:fixed;left:0;top:0;width:${Math.round(s.px * s.w) * big}px;height:${s.px * big}px`; document.body.appendChild(cv);
    const st = A.stage(cv); await st.ready; const draw = () => st.draw({ views: [{ cam: A.orbit(s.at, s.h, s.az * Math.PI / 180, s.el * Math.PI / 180), figs: [{ pose: LFAnim.sample(...s.pose), suit: A.suit('graffiti'), wear: s.wear, shadow: false, ...lit }] }] });
    draw(); await new Promise(r => setTimeout(r, 900)); draw();
    let c = cv; for (let k = big; k > 1; k /= 2) { const n = document.createElement('canvas'); n.width = c.width / 2; n.height = c.height / 2; n.getContext('2d').drawImage(c, 0, 0, n.width, n.height); c = n; }
    const u = c.toDataURL('image/webp', .92); st.destroy(); return u;
  }, [s, LIT]);
  fs.writeFileSync(path.join(root, s.file), Buffer.from(url.split(',')[1], 'base64')); console.log(s.file, Math.round(url.length * .75 / 1024), 'KB');
}
await b.close();
