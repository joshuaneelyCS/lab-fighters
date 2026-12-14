// Puts the Sandbox tab's spray can into index.html, from what tools/blender/spray_can.py wrote:
//   - n-sandbox: the can at rest, the symbol the bar's Sandbox button shows while its tab is shut;
//   - <style id="canArt">: the spin sheet as --can-spin, its frame count --can-n and frame shape --can-ar, and where the can's
//     middle (--can-mx, --can-my) and radius (--can-r) are in a frame, for the open tab's spin and the ring round it
//     (.nvcan in css/progression.css).
// Each picture gets the thin dark edge the other tab icons have (tools/nav_icon_embed.mjs), so it pops on the dark bar.
// Replaces them where they are. Runs in Chrome's headless shell, no windows.
//
//   node tools/spray_can_embed.mjs [source_assets/sandbox/render] [index.html]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || path.join(root, 'source_assets/sandbox/render');
const HTML = process.argv[3] || path.join(root, 'index.html');
const meta = JSON.parse(fs.readFileSync(path.join(SRC, 'meta.json'), 'utf8'));
const url = n => 'data:image/webp;base64,' + fs.readFileSync(path.join(SRC, n)).toString('base64');
const ES = Math.max(3, Math.round(meta.w / 40)), EN = Math.max(1, Math.round(ES * meta.fw / meta.w));   // the edge, in the still's and in a frame's pixels

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext()).newPage();
await page.setContent('<body></body>');
const out = await page.evaluate(async ([still, sheet, m, ES, EN]) => {
  const load = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };
  // a picture with the dark edge: its shape, filled dark, drawn round it in 16 directions; then the picture on top
  const edged = (img, sx, sw, h, E, ctx, dx) => {
    const art = document.createElement('canvas'); art.width = sw + 2 * E; art.height = h + 2 * E;
    const ax = art.getContext('2d');
    for (let a = 0; a < 16; a++) ax.drawImage(img, sx, 0, sw, h, E + Math.cos(a * Math.PI / 8) * E, E + Math.sin(a * Math.PI / 8) * E, sw, h);
    ax.globalCompositeOperation = 'source-in'; ax.fillStyle = '#04141b'; ax.fillRect(0, 0, art.width, art.height);
    ax.globalCompositeOperation = 'source-over'; ax.drawImage(img, sx, 0, sw, h, E, E, sw, h);
    ctx.drawImage(art, dx, 0);
  };
  const s = await load(still), sh = await load(sheet);
  const c1 = document.createElement('canvas'); c1.width = m.w + 2 * ES; c1.height = m.h + 2 * ES;
  edged(s, 0, m.w, m.h, ES, c1.getContext('2d'), 0);
  const FW = m.fw + 2 * EN, c2 = document.createElement('canvas'); c2.width = FW * m.n; c2.height = m.fh + 2 * EN;
  const x2 = c2.getContext('2d');
  for (let i = 0; i < m.n; i++) edged(sh, i * m.fw, m.fw, m.fh, EN, x2, i * FW);
  return { still: c1.toDataURL('image/webp', 0.9), w: c1.width, h: c1.height, sheet: c2.toDataURL('image/webp', 0.88), fw: FW, fh: c2.height };
}, [url('can.webp'), url('can_spin.webp'), meta, ES, EN]);
await browser.close();

const f = v => +v.toFixed(4);
const mx = f((meta.mx * meta.fw + EN) / out.fw), my = f((meta.my * meta.fh + EN) / out.fh), r = f(meta.r * meta.fw / out.fw);
const sym = `<symbol id="n-sandbox" viewBox="0 0 ${out.w} ${out.h}"><image href="${out.still}" width="${out.w}" height="${out.h}"/></symbol>`;
const css = `<style id="canArt">:root{--can-spin:url(${out.sheet});--can-n:${meta.n};--can-ar:${out.fw}/${out.fh};--can-mx:${mx};--can-my:${my};--can-r:${r};--can-roll:${meta.roll}deg}</style>`;
let html = fs.readFileSync(HTML, 'utf8');
const old = html.match(/<symbol id="n-sandbox"[^]*?<\/symbol>/);
if (!old) throw new Error('index.html: no <symbol id="n-sandbox"> to replace');
html = html.replace(old[0], () => sym);
const was = html.match(/<style id="canArt">[^]*?<\/style>/);
if (was) html = html.replace(was[0], () => css);
else {
  const cr = html.match(/<style id="creditArt">[^]*?<\/style>/);
  if (!cr) throw new Error('index.html: no <style id="creditArt"> to put the can after');
  html = html.replace(cr[0], () => cr[0] + '\n' + css);
}
fs.writeFileSync(HTML, html);
console.log(`n-sandbox: ${out.w}x${out.h}, ${Math.round(out.still.length / 1024)} KB as text; spin: ${meta.n} frames of ${out.fw}x${out.fh}, ${Math.round(out.sheet.length / 1024)} KB as text; middle ${mx}, ${my}, radius ${r}`);
