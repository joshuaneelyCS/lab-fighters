// The words laid over a clip (tools/content/README.md): captions, the opening hook, the end card. Drawn by the browser in the
// game's own type (css/type.css: Exo for words) and saved as see-through pictures for the editor (edit.py) to lay over the film.
// Each picture is only as big as what's in it; cards.json says where it goes on the 1080x1920 frame.
// Usage: node tools/content/cards.mjs SPEC.json OUTDIR
//   SPEC: {cards: [{id, kind: 'caption', words: [...], hi: n} | {id, kind: 'hook', text} | {id, kind: 'end', title, sub} | {id, kind: 'tag', text} |
//          {id, kind: 'card', of: 'bunny', w: 0.46}]}   (a construct's own card, the game's picture of it; w: how wide, of the frame)
// Headless: no windows.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const SHELL = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const [specPath, outDir, gameDir = root] = process.argv.slice(2);   // gameDir: the game whose logo and type are used (make.mjs: main's, game.mjs)
if (!specPath || !outDir) { console.log('Usage: node tools/content/cards.mjs SPEC.json OUTDIR [GAMEDIR]'); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
fs.mkdirSync(outDir, {recursive: true});

// the logo's two layers (BAD and CHEMISTRY, one frame each), as the loading screen shows them: taken from index.html
const html = fs.readFileSync(path.join(gameDir, 'index.html'), 'utf8');
const layer = id => (html.match(new RegExp(`id="${id}"[^>]*?src="(data:image/[^"]+)"`)) || [])[1] || '';
const LOGO = {chem: layer('btChem'), bad: layer('btBadPic')};

const PIC = k => { const name = (html.match(new RegExp(`\\b${k}: (\\w+PIC)\\b`)) || [])[1]; return name && (html.match(new RegExp(`\\b${name} = '(data:image/[^']+)'`)) || [])[1]; };   // a construct's card, as index.html has it

// the shape in front of a tag's name, as the game draws it on the slot (js/core/slots.js): a line, an arrowhead, an X, an L, a 2, a lightning bolt. Any other is written as it is
const slots = path.join(gameDir, 'js/core/slots.js'); if (fs.existsSync(slots)) new Function(fs.readFileSync(slots, 'utf8'))();
const SHAPE = {'—': 'dash', '^': 'tick', 'X': 'cross', 'L': 'ell', '2': 'two', 'ϟ': 'bolt'}, S = globalThis.LFSlots;
const shape = t => S && S.at(SHAPE[t]) >= 0 ? S.glyph(S.at(SHAPE[t])) : esc(t);

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const page0 = `<!doctype html><html><head><meta charset="utf-8">
<style>${fs.readFileSync(path.join(gameDir, 'css/type.css'), 'utf8')}</style>
<style>
  html,body{margin:0;background:transparent;width:432px;height:768px;overflow:hidden}
  .c{position:absolute;left:0;right:0;display:flex;justify-content:center;text-align:center}
  /* a caption: the words being said, the one now in lime; thick dark edge so it reads over anything */
  .cap{top:0;padding:10px 14px;font:italic 900 36px/1.08 var(--text);letter-spacing:.01em;text-transform:uppercase;color:#fff;
    -webkit-text-stroke:7px #10061f;paint-order:stroke fill;filter:drop-shadow(0 3px 0 #10061f) drop-shadow(0 6px 10px #000a);max-width:400px;margin:0 auto;flex-wrap:wrap;gap:0 .28em}
  .cap b{font-weight:900}
  .cap .on{color:#c4ff3d}
  /* the hook: the first thing anyone reads, big (not tilted: the browser draws a turned layer at a quarter of the sharpness) */
  .hook{top:0;padding:16px 18px 22px;font:italic 900 54px/1.0 var(--text);text-transform:uppercase;color:#fff;-webkit-text-stroke:9px #10061f;paint-order:stroke fill;
    filter:drop-shadow(0 4px 0 #10061f) drop-shadow(0 0 18px #b04dffaa) drop-shadow(0 8px 14px #000c)}
  .hook>div{max-width:390px}
  .hook .hl{color:#c4ff3d}
  /* a small tag over the footage (a card's name) */
  .tag{top:0;padding:8px;font:900 25px/1 var(--text);text-transform:uppercase;letter-spacing:.06em;color:#fff}
  .tag i{font-style:normal;text-transform:none}   /* (the shape as you draw it: a small h stays small) */
  .tag .gly{width:1.02em;height:1.02em;margin:-.2em .22em -.17em 0;overflow:visible;fill:none;stroke:#c4ff3d;stroke-width:.17;stroke-linecap:round;stroke-linejoin:round}
  .tag span{background:#10061fe6;border:2.5px solid #c4ff3d;border-radius:12px;padding:8px 14px 7px;box-shadow:0 6px 16px #000a}
  /* a construct's card, popped up beside it */
  .pic{display:inline-block;padding:14px;filter:drop-shadow(0 8px 14px #000b) drop-shadow(0 0 16px #ffffff38)}
  .pic img{display:block;width:100%}
  /* the end card: the logo and what to do */
  .end{top:0;bottom:0;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(120% 70% at 50% 42%,#2a0f4cf2,#0a0414fa 70%)}
  .logo{position:relative;width:380px;aspect-ratio:1200/628}
  .logo img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .sub{font:italic 900 27px/1.1 var(--text);text-transform:uppercase;color:#fff;-webkit-text-stroke:6px #10061f;paint-order:stroke fill;filter:drop-shadow(0 3px 0 #10061f)}
  .sub2{font:800 17px/1.2 var(--text);letter-spacing:.08em;text-transform:uppercase;color:#c4ff3d;opacity:.95}
</style></head><body><div id="root"></div></body></html>`;

const browser = await chromium.launch({executablePath: SHELL, headless: true});
const context = await browser.newContext({viewport: {width: 432, height: 768}, deviceScaleFactor: 2.5});
const page = await context.newPage();   // (the page is set from text, so it can't fetch the game's files: the type comes in the page)
await page.setContent(page0);
await page.evaluate(() => document.fonts.ready);
const boxes = {};
for (const c of spec.cards) {
  let inner;
  if (c.kind === 'caption') inner = `<div class="c cap" id="el">${c.words.map((w, i) => `<b class="${i === c.hi ? 'on' : ''}">${esc(w)}</b>`).join('')}</div>`;
  else if (c.kind === 'hook') inner = `<div class="c hook" id="el"><div>${esc(c.text).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>')}</div></div>`;
  else if (c.kind === 'tag') inner = `<div class="c tag" id="el"><span>${c.text.includes('  ') ? `<i>${shape(c.text.split('  ')[0])}</i> ${esc(c.text.slice(c.text.indexOf('  ') + 2))}` : esc(c.text)}</span></div>`;   // (what you draw, then two spaces, then the name)
  else if (c.kind === 'card') { if (!PIC(c.of)) throw new Error(`the game has no card picture of "${c.of}"`); inner = `<div class="pic" id="el"><div style="width:${Math.round(432 * (c.w || 0.46))}px"><img src="${PIC(c.of)}"></div></div>`; }
  else if (c.kind === 'end') inner = `<div class="c end" id="el"><div class="logo"><img src="${LOGO.chem}"><img src="${LOGO.bad}"></div>` +
    (c.title ? `<div class="sub">${esc(c.title)}</div>` : '') + (c.sub ? `<div class="sub2">${esc(c.sub)}</div>` : '') + `</div>`;
  else throw new Error('unknown card kind ' + c.kind);
  await page.evaluate(h => { document.getElementById('root').innerHTML = h; }, inner);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  const el = page.locator('#el'), r = await el.boundingBox();
  const file = path.join(outDir, c.id + '.png');
  await el.screenshot({path: file, omitBackground: true});
  boxes[c.id] = {file, x: Math.round(r.x * 2.5), y: Math.round(r.y * 2.5), w: Math.round(r.width * 2.5), h: Math.round(r.height * 2.5)};
}
fs.writeFileSync(path.join(outDir, 'cards.json'), JSON.stringify(boxes, null, 1));
await browser.close();
console.log(`${spec.cards.length} cards drawn in ${outDir}`);
