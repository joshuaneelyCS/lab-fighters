// node tools/soft/pictures.mjs [index.html] [folder] [brick,bricktop,piranha,piranhatop,plasma]
// The pictures of the Brick Wall, the Cyber Piranhas and the Plasma Wall, drawn by the game's own 3D renderer (tools/arena3d/bricks.mjs, piranha.mjs, plasma.mjs), so the Lab shows the very things you get in a match:
//   - BRICKSPR, BRICKTOP, PIRSPR, PIRTOP, PLASMASPR in index.html (on nothing: the card's page);
//   - with a folder: each of them there too, as <folder>/<name>_sprite.png. (Their cards are the owner's pictures: tools/cards/cards.json.)
// Runs headless (chrome-headless-shell, GPU on). Needs js/arena3d.js built first. (One page for each: what a page has drawn once stays in its later pictures.)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || 'index.html'), DIR = process.argv[3] && process.argv[3] !== '-' ? path.resolve(process.argv[3]) : null, ONLY = (process.argv[4] || 'brick,bricktop,piranha,piranhatop,plasma').split(',');

// each: the models in it, back to front (at: where one stands along the wall; dx, dy: moved over the picture, as a share of it), how it is looked at. lit: how much of the portrait's extra light is taken off again
const line = (n, len, f) => Array.from({ length: n + 1 }, (_, i) => { const v = i / n; return [(v - 0.5) * len, f(v)]; });
const PICS = {
  // as it stands in the owner's picture (which is its card), a little more from the side so that all four bricks are big
  brick: { m: 'brickwall', spr: 'BRICKSPR', wh: [600, 300], el: 30, az: -24, span: 150, parts: [{ x: 0, pose: { K: [1, 1, 1, 1], seed: 2 } }], lit: [1.12, 0.06] },
  // and straight on, a little from above, as it lies in the arena: what its page's little film puts down
  bricktop: { m: 'brickwall', spr: 'BRICKTOP', wh: [420, 180], el: 62, az: 0, span: 150, parts: [{ x: 0, pose: { K: [1, 1, 1, 1], seed: 2 } }], lit: [1.12, 0.06] },
  // swimming to the right, as in the owner's picture (which is their card)
  piranha: { spr: 'PIRSPR', wh: [600, 360], el: 14, az: 114, span: 110, parts: [[-0.33, -0.005, 21, 4], [-0.225, -0.135, 21, 1], [-0.19, 0.115, 25, 2], [-0.03, 0.17, 27, 3], [0.04, -0.01, 56, 0]].map(([dx, dy, s, i]) => ({ dx, dy, s, pose: { t: 0.62 + i * 0.41, seed: i, go: 1, bite: [1, 0.85, 1, 0.9, 0.7][i], flash: 0 } })), lit: [1.12, 0.06] },
  // the same pack from above, in its arrowhead: what goes up its page's little film (it has no card)
  piranhatop: { m: 'piranha', spr: 'PIRTOP', wh: [420, 300], el: 78, az: 0, span: 150, parts: [-2, 2, -1, 1, 0].map(i => ({ x: i * 25, y: 18 - Math.abs(i) * 21, s: 48, pose: { t: 0.62 + i * 0.37, seed: i + 2, go: 1, flash: 0 } })), lit: [1.12, 0.06] },
  // one wall, tower to tower, from nearly the same side as in the owner's picture (which is its card)
  plasma: { spr: 'PLASMASPR', wh: [600, 330], el: 20, az: 16, span: 150, up: 18, parts: [{ x: 0, pose: { t: 2.31, seed: 3, path: [[-38, 0], [38, 0]], posts: [[-38, 0, 1, -1], [38, 0, 1, 1]], k: 1, up: 1, out: 0, flash: 0 } }], lit: [1, 0], twice: true }
};
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
let html = fs.readFileSync(FILE, 'utf8');
await Promise.all(ONLY.map(async id => {
  const q = PICS[id], page = await (await browser.newContext({ viewport: { width: 440, height: 876 } })).newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await page.addInitScript(() => localStorage.setItem('labfighters', JSON.stringify({ muted: true, sv: 2, ob: { v: 7, step: 'done', got: true }, pro: { tutorial: true, tutorialPaid: true } })));
  await page.goto(pathToFileURL(FILE).href + '?a3');
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await page.waitForFunction(id => LFArena3D.has(id) && LFArena3D.info().warmed, q.m || id, { timeout: 60000 });
  const out = await page.evaluate(({ id, q }) => {
    const shot = (S, v, parts) => {   // the models, one over the other (twice: lightning is part light, which a picture can't hold: laid on again it is as bright as in a match)
      const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
      for (const p of parts) for (let i = v.twice ? 2 : 1; i > 0; i--) g.drawImage(LFArena3D.portrait({ m: q.m || id, pose: { x: 0, y: 0, z: 0, s: p.s || 1, pose: p.pose }, el: v.el, az: v.az, px: [S, S], span: v.span, at: [-(p.x || 0), -(p.y || 0), v.up || 0] }).cv, (p.dx || 0) * S, (p.dy || 0) * S);
      return c;
    };
    const down = (g, W, H, [gam, grey]) => { const D = g.getImageData(0, 0, W, H), a = D.data; for (let i = 0; i < a.length; i += 4) { const l = (0.3 * a[i] + 0.59 * a[i + 1] + 0.11 * a[i + 2]) / 255; for (let j = 0; j < 3; j++) { const v = a[i + j] / 255; a[i + j] = 255 * Math.pow(Math.max(0, v + (l - v) * -grey), gam); } } g.putImageData(D, 0, 0); };   // (a portrait is lit brighter than the arena)
    const S = 1536, c0 = shot(S, q, q.parts), a = c0.getContext('2d').getImageData(0, 0, S, S).data, b = [S, S, 0, 0];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (a[(y * S + x) * 4 + 3] > 8) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    const [W, H] = q.wh, bw = b[2] - b[0] + 1, bh = b[3] - b[1] + 1, k = Math.min(W * 0.98 / bw, H * 0.98 / bh), o = document.createElement('canvas'); o.width = Math.round(bw * k / 0.98); o.height = Math.round(bh * k / 0.98);
    let c = document.createElement('canvas'); c.width = bw; c.height = bh; c.getContext('2d').drawImage(c0, b[0], b[1], bw, bh, 0, 0, bw, bh);
    while (c.width / 2 >= bw * k) { const e = document.createElement('canvas'); e.width = Math.round(c.width / 2); e.height = Math.round(c.height / 2); const g = e.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, e.width, e.height); c = e; }
    const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, (o.width - bw * k) / 2, (o.height - bh * k) / 2, bw * k, bh * k); down(g, o.width, o.height, q.lit);
    const res = { box: [bw, bh], wh: [o.width, o.height], webp: o.toDataURL('image/webp', 0.86), png: o.toDataURL('image/png') };
    return res;
  }, { id, q });
  await page.close();
  if (errors.length) throw new Error('page errors: ' + errors.join(' | '));
  const re = new RegExp(`^const ${q.spr}WH = \\[[^\\]]*\\], ${q.spr} = '[^']*';`, 'm'); if (!re.test(html)) throw new Error(`no ${q.spr} in ${FILE}`);
  html = html.replace(re, () => `const ${q.spr}WH = [${out.wh}], ${q.spr} = '${out.webp}';`);
  if (DIR) { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(path.join(DIR, id + '_sprite.png'), Buffer.from(out.png.split(',')[1], 'base64')); }
  console.log(id, 'drawn at', out.box.join('x'), 'embedded', out.wh.join('x'), Math.round(out.webp.length / 1024) + ' KB');
}));
await browser.close(); fs.writeFileSync(FILE, html);
