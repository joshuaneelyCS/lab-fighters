// Headless checks for the buttons that are pictures cut in pieces (css/steel.css, shop.css, social.css, sandbox.css, customize.css, station.css, panels.css, tools/plates.py): no line down
// them at any width, shrunk or between the screen's pixels, as in phone.html's smaller phone (the owner saw two on every price,
// 2026-12-17); and for the $, % and € in the game's own letters (tools/drip_signs.py). Chrome headless shell, no windows.
// Usage: node tests/plates.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname), SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const css = n => `<link rel="stylesheet" href="${pathToFileURL(path.join(path.dirname(FILE), 'css', n)).href}">`;
const HEAD = `<!doctype html><meta charset="utf-8">${['look.css', 'panels.css', 'steel.css', 'shop.css', 'social.css', 'sandbox.css', 'customize.css', 'station.css', 'type.css'].map(css).join('')}<style>:root{--wd:'Drip';--ol:#04141b}body{margin:0;background:#000!important}
  .stl::after{display:none!important}.x{display:contents}.x>*{position:absolute!important;box-shadow:none!important;animation:none!important;visibility:visible!important;box-sizing:border-box}</style>`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'plates-')), file = path.join(tmp, 'p.html');

// the page's pieces, their boxes, and how far the darkest column (or row) of each stands out from the ones two away
async function lines(html, D, name) {
  fs.writeFileSync(file, HEAD + html);
  const page = await browser.newPage({ viewport: { width: 440, height: 720 }, deviceScaleFactor: D }); await page.goto(pathToFileURL(file).href); await page.waitForTimeout(500);
  const png = await page.screenshot(); if (SHOTS) fs.writeFileSync(path.join(SHOTS, `${name}@${D}.png`), png);
  const out = await page.evaluate(async ([png, D]) => {
    const i = new Image(); i.src = 'data:image/png;base64,' + png; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
    const dip = (x, y, w, h) => { const d = g.getImageData(Math.round(x * D), Math.round(y * D), Math.max(1, Math.round(w * D)), Math.max(1, Math.round(h * D))).data, n = d.length / 4, L = q => d[q * 4] + d[q * 4 + 1] + d[q * 4 + 2]; let m = 0; for (let q = 2; q < n - 2; q++) m = Math.max(m, Math.min(L(q - 2), L(q + 2)) - L(q)); return m; };
    // and over its whole height, its top and bottom edges too: the most any spot stands out from the two either side of it, darker or lighter
    const speck = r => { const k = r.height / 2, n = Math.round((r.width - k * 1.6) * D), h = Math.ceil(r.height * D) + 4, d = g.getImageData(Math.round((r.left + k * .8) * D), Math.floor(r.top * D) - 2, n, h).data, L = (x, y) => { const q = (y * n + x) * 4; return d[q] + d[q + 1] + d[q + 2]; }; let m = 0; for (let y = 0; y < h; y++) for (let x = 2; x < n - 2; x++) { const a = L(x - 2, y), b = L(x + 2, y), v = L(x, y); m = Math.max(m, Math.min(a, b) - v, v - Math.max(a, b)); } return m; };
    return [...document.querySelectorAll('.x>*')].map(e => { const r = e.getBoundingClientRect(); return { k: e.className, speck: speck(r), m: Math.max(dip(r.left + r.height * .3, r.top + r.height * .45, r.width - r.height * .6, 0), e.dataset.rows ? dip(r.left + r.width * .5, r.top + r.height * .2, 0, r.height * .55) : 0) }; });
  }, [png.toString('base64'), D]);
  await page.close(); return out;
}
const SC = [1, .98, .923, .735, 1.04], at = (n, w) => `left:${5 + n % 3 * 142 + n * .37 % 1}px;top:${5 + Math.floor(n / 3) * 64 + n * .61 % 1}px;width:${w}px;transform:scale(${SC[n % 5]})`;
const TONES = [['stl dusk', 'v'], ['stl dusk', 'p'], ['stl dusk', 'g'], ['stl dusk', 'd'], ['shsh dusk', 'v'], ['stx dusk', 'g'], ['stx', '']];
const keys = extra => Array.from({ length: 33 }, (_, n) => { const [x, t] = TONES[n % TONES.length]; return `<div class="x ${x}"><span class="key ${t}" style="${at(n, 72 + n * 13.37 % 60)};${extra}"></span></div>`; }).join('');
for (const D of [1, 2, 3]) { const r = await lines(keys(''), D, 'keys'), bad = r.filter(x => x.m > 8); check(`no line down any of ${r.length} keys at ${D}×`, r.length === 33 && !bad.length, bad.slice(0, 5)); const sp = r.filter(x => x.speck > 70); check(`nor a speck at its top or bottom at ${D}×`, !sp.length, sp.length ? sp.slice(0, 5) : Math.max(...r.map(x => x.speck)) + ' at most'); }
const was = (await lines(keys('background:none'), 2, 'keys-bare')).filter(x => x.m > 8).length; check('(and the check sees them: without the picture behind, they are there)', was > 10, `${was} of 33`);
const own = Array.from({ length: 30 }, (_, n) => { const at_ = w => `style="${at(n, w)};right:auto;margin:0;display:grid"`;   // the buttons made of the same keys in their own way: the Sandbox's, Edit Lab's, the Duel page's
  return [`<div class="x"><button id="sbEdit" ${at_(120 + n * 1.37)}></button></div>`, `<div class="x"><button id="sbClear" ${at_(131.3)}></button></div>`,
    `<div id="pgDuel"><div id="duelS" class="x"><button class="btn" ${at_(127.7)}></button></div></div>`, `<div id="pgDuel"><div id="duelS" class="x"><button class="btn ghost" ${at_(101.9)}></button></div></div>`][n % 4]; }).join('');
for (const D of [2, 3]) { const r = await lines(own, D, 'own'), bad = r.filter(x => x.m > 8); check(`nor down the Sandbox's, Edit Lab's or the Duel page's at ${D}×`, r.length === 30 && !bad.length, bad.length ? bad.slice(0, 5) : r.length); }
const tabs = Array.from({ length: 30 }, (_, n) => `<div class="x stn">${n % 3 ? `<button class="st-tab" data-rows="1" aria-selected="${n % 3 === 2}" style="${at(n, n % 3 === 2 ? 121.3 : 63.7)}"></button>` : `<button class="${n % 2 ? 'st-play' : 'st-done'}" data-rows="1" style="${at(n, 127.4 + n % 4)}"></button>`}</div>`).join('');
for (const D of [2, 3]) { const bad = (await lines(tabs, D, 'customize')).filter(x => x.m > 8); check(`nor across Customize's tabs and buttons at ${D}×`, !bad.length, bad.slice(0, 5)); }

// the panels' keys (css/panels.css): a sheet's, dark and violet, the training's lime one, your profile's way to Customize, a card's Upgrade and Create
const PK = [['acts', 'pbtn'], ['acts', 'pbtn glass'], ['foot', 'pbtn'], ['', 'pf-st'], ['', 'dp-go up'], ['', 'dp-go make']];
const panel = extra => Array.from({ length: 30 }, (_, n) => { const [box, k] = PK[n % 6]; return `<div class="sh" style="display:contents"${box === 'foot' ? ' id="tdone"' : ''}><div class="x ${box}"><span class="${k}" style="${at(n, 131 + n * 7.37 % 9)};min-width:0;${extra}"></span></div></div>`; }).join('');
for (const D of [2, 3]) { const r = await lines(panel(''), D, 'panels'), bad = r.filter(x => x.m > 8); check(`nor down the panels' keys at ${D}×`, r.length === 30 && !bad.length, bad.slice(0, 5)); }
const wasP = (await lines(panel('background:none'), 2, 'panels-bare')).filter(x => x.m > 8).length; check('(and it sees them there too)', wasP > 6, `${wasP} of 30`);

// ---------- the signs ----------
const page = await browser.newPage({ viewport: { width: 440, height: 720 }, deviceScaleFactor: 2 }); fs.writeFileSync(file, HEAD + '<b id="t" style="font:40px Drip">$4.99 -20% 4,99 €</b>'); await page.goto(pathToFileURL(file).href); await page.waitForTimeout(400);
const ink = await page.evaluate(async () => {
  await document.fonts.load('80px Drip', '$%€'); const look = (ch, font) => { const c = document.createElement('canvas'); c.width = c.height = 140; const g = c.getContext('2d'); g.fillStyle = '#f00'; g.font = `80px ${font}`; g.fillText(ch, 20, 100); const d = g.getImageData(0, 0, 140, 140).data; let red = 0, white = 0, dark = 0, lime = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { const [r, g2, b] = [d[i], d[i + 1], d[i + 2]]; if (r > 200 && g2 < 60 && b < 60) red++; else if (r > 200 && g2 > 200 && b > 200) white++; else if (r < 50 && g2 < 50 && b < 60) dark++; else if (g2 > r && r > 120 && b < 90) lime++; } return { red, white, dark, lime, w: g.measureText(ch).width }; };
  return { $: look('$', 'Drip'), '%': look('%', 'Drip'), '€': look('€', 'Drip'), S: look('S', 'Drip') };
});
for (const c of ['$', '%', '€']) check(`the ${c} is a painted letter: white, an ink line, a lime shine`, ink[c].red === 0 && ink[c].white > 300 && ink[c].dark > 300 && ink[c].lime > 5, ink[c]);
check('the $ is as wide as a letter', Math.abs(ink.$.w / ink.S.w - 1) < .25, [ink.$.w, ink.S.w]);
const U = fs.readFileSync(path.join(path.dirname(FILE), 'js/ui/common.js'), 'utf8').match(/U\.cash = (.+?);   \/\//)[1], cash = new Function('U', 'return ' + U)({ esc: s => String(s) });
check('prices: $ and € in the game\'s letters, other signs in plain ones', cash('$4.99') === '$4.99' && cash('CA$4.99') === 'CA$4.99' && cash('4,49 €') === '4,49 €' && cash('£4.99') === '<u class="pc">£</u>4.99', [cash('$4.99'), cash('CA$4.99'), cash('4,49 €'), cash('£4.99')]);

await browser.close(); fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
