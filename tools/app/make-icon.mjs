// The app icon (1024, opaque) from tools/app/icon-art.webp (the startled robot), and the launch image (2732, opaque) from the Salt Ninja Star card art.
// node tools/app/make-icon.mjs   (headless Chrome via playwright-core, as the tests use; writes into ios/App/App/Assets.xcassets)
import { createRequire } from 'module';
import fs from 'fs'; import os from 'os'; import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-icon-'));
const star = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/const STARPIC = '(data:image\/webp;base64,[^']+)'/)[1];   // the Salt Ninja Star card
const art = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'tools/app/icon-art.webp')).toString('base64');   // the icon picture, square
const b = await chromium.launch({ executablePath: EXE, headless: true });
const p = await b.newPage();
await p.setContent('<html><body></body></html>');
const out = await p.evaluate(async ([src, artSrc]) => {
  const img = new Image(); img.src = src; await img.decode();
  const pic = new Image(); pic.src = artSrc; await pic.decode();
  function icon() {   // the picture as it is, scaled to 1024 (iOS rounds the corners itself)
    const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    const k = Math.min(pic.width, pic.height);
    g.drawImage(pic, (pic.width - k) / 2, (pic.height - k) / 2, k, k, 0, 0, S, S);
    return c.toDataURL('image/jpeg', 0.97);
  }
  function splash() {
    const S = 2732, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    g.fillStyle = '#eef2f3'; g.fillRect(0, 0, S, S);
    const h = 520, w = h * img.width / img.height;
    g.shadowColor = 'rgba(20,40,60,0.25)'; g.shadowBlur = 30; g.shadowOffsetY = 10;
    g.drawImage(img, (S - w) / 2, (S - h) / 2 - 40, w, h);
    g.shadowColor = 'transparent';
    g.fillStyle = '#1c2a31'; g.textAlign = 'center'; g.textBaseline = 'top';
    g.font = '800 76px "Barlow Condensed", "Helvetica Neue", Arial, sans-serif';
    g.fillText('BAD CHEMISTRY', S / 2, S / 2 + h / 2 - 10);
    return c.toDataURL('image/jpeg', 0.92);
  }
  return {icon: icon(), splash: splash()};
}, [star, art]);
fs.writeFileSync(path.join(OUT, 'icon.jpg'), Buffer.from(out.icon.split(',')[1], 'base64'));
fs.writeFileSync(path.join(OUT, 'splash.jpg'), Buffer.from(out.splash.split(',')[1], 'base64'));
await b.close();
// into the asset catalog, without alpha (App Store icons must be opaque): JPEG out of the canvas, then PNG
import {execFileSync} from 'child_process';
const A = path.join(ROOT, 'ios/App/App/Assets.xcassets');
execFileSync('sips', ['-s', 'format', 'png', path.join(OUT, 'icon.jpg'), '--out', path.join(A, 'AppIcon.appiconset/AppIcon-512@2x.png')]);
for (const f of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) execFileSync('sips', ['-s', 'format', 'png', path.join(OUT, 'splash.jpg'), '--out', path.join(A, 'Splash.imageset', f)]);
console.log('icon and launch image written to', path.relative(ROOT, A));
