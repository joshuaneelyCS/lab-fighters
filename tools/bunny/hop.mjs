// node tools/bunny/hop.mjs <out.png> [index.html]
// The bunny for its card's picture: in mid-hop, on nothing, drawn by the game's own 3D renderer from its model. Then tools/bunny/card.py puts the lava behind it.
// Runs headless (chrome-headless-shell, GPU on). Needs js/arena3d.js built first.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const OUT = path.resolve(process.argv[2]), FILE = path.resolve(process.argv[3] || 'index.html');

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 440, height: 876 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await page.addInitScript(() => localStorage.setItem('badchem-alpha2', JSON.stringify({ muted: true, sv: 2, ob: { v: 7, step: 'done', got: true }, pro: { tutorial: true, tutorialPaid: true } })));
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
await page.waitForFunction(() => LFArena3D.has('bunny') && LFArena3D.info().warmed, null, { timeout: 60000 });
const png = await page.evaluate(() => { const r = LFArena3D.portrait({ m: 'bunny', pose: { x: 0, y: 0, z: 0, s: 40, pose: { dir: Math.PI / 2 - 0.55, t: 1, up: 1, u: 0.74, seed: 0.4 } }, el: 10, az: 0, px: [1536, 1536], span: 190, at: [0, 0, 40] }); return r.cv.toDataURL('image/png'); });
await browser.close(); if (errors.length) throw new Error('page errors: ' + errors.join(' | '));
fs.writeFileSync(OUT, Buffer.from(png.split(',')[1], 'base64')); console.log('wrote', OUT);
