// node tools/sprites/crawler-sprites.mjs [index.html] [preview dir]
// The acid crawler's pictures, drawn by the game's own 3D renderer from its model (tools/blender/acid_crawler.py, in js/arena-models.js), so
// they look exactly as it does in a match; written into index.html in place:
//   BUGPIC + BUG   the 2D arena's sheet (when 3D is off): rows away/toward (seen from behind / in front, 50° down, as the arena is seen), columns
//                  walk0-23 (three strides, 8 frames each, looking left and right once), eat0/eat1 (head down, jaws shut/open), all without the
//                  abdomen, then abd/abdlit (the abdomen alone, dim/glowing: drawCrawler swells it about BUG.anchors.ped)
//   CRAWLHERO      the Lab's picture of it (the card panel's hero, sprite('crawler')): three-quarters from its front left, a little swollen
// Runs headless (chrome-headless-shell, GPU on). Needs js/arena3d.js and js/arena-models.js built first. A preview dir gets the pictures as PNGs.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || 'index.html'), PREV = process.argv[3];
const MU = 0.24, PX = 3, OVER = 4;          // arena units per model unit (CARDS.crawler.look × 0.24 / look); sheet px per arena unit; drawn this many times bigger, then shrunk
const HERO_H = 460;                          // the hero's height in px (the panel shows it up to 158 css px tall, at 3x)

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 440, height: 876 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await page.addInitScript(() => localStorage.setItem('badchem-alpha2', JSON.stringify({ muted: true, sv: 2, ob: { v: 7, step: 'done', got: true }, pro: { tutorial: true, tutorialPaid: true } })));
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
if (!(await page.evaluate(() => LF.arena3d().on))) throw new Error('3D did not start: ' + (await page.evaluate(() => LF.arena3d().err)));
await page.waitForFunction(() => LFArena3D.has('crawler'), null, { timeout: 60000 });

const out = await page.evaluate(async ({ MU, PX, OVER, HERO_H }) => {
  const k = MU * PX * OVER, S = 640, span = S / k;      // px per model unit while drawing; the drawing's size
  const C = LF.CARDS.crawler, stride = C.stride / (C.look * 0.24);
  const R = LFArena3D.rig ? LFArena3D.rig('crawler') : null;   // (its rig, crawler.json: where its abdomen joins the body and its middle)
  const ANCH = { floor: [0, 0, 0], ped: R ? R.ped : [0, -24, 1], abd: R ? R.sac.c.map((v, i) => i ? v : 0) : [0, -54, 21.5], head: [0, 60, 25] };
  const frame = i => ({ walk: i / 8, stride, yaw: 0.26 * Math.sin(i / 24 * 2 * Math.PI), roll: 0.08 * Math.sin(i / 24 * 2 * Math.PI) });
  const COLS = [...Array.from({ length: 24 }, (_, i) => ['walk' + i, frame(i), 'body', 0.5, 0]),
    ['eat0', { chew: 0.05, nod: 0.35 }, 'body', 0.5, 0], ['eat1', { chew: 1, nod: 0.35 }, 'body', 0.5, 0],
    ['abd', {}, 'abd', 0.5, 0], ['abdlit', {}, 'abd', 1.1, 1]];
  const ROWS = [['away', 0], ['toward', 180]];
  const alphaBox = (cv, b) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 6) { b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); } return b; };
  const shrink = (src, x, y, w, h, W, H) => {   // a crop, halved step by step then to its size (smooth, no shimmer)
    let c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(src, x, y, w, h, 0, 0, w, h);
    while (c.width / 2 >= W) { const d = document.createElement('canvas'); d.width = Math.round(c.width / 2); d.height = Math.round(c.height / 2); const g = d.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, d.width, d.height); c = d; }
    const d = document.createElement('canvas'); d.width = W; d.height = H; const g = d.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, W, H); return d;
  };
  // the sheet
  const shots = {}, anchors = {}, box = {};
  for (const [v, az] of ROWS) {
    const b = { x0: 1e9, y0: 1e9, x1: -1, y1: -1 };
    for (const [n, pose, part, seam, fill] of COLS) {
      const r = LFArena3D.portrait({ m: 'crawler', pose: Object.assign({ seed: 0 }, pose), el: 50, az, px: [S, S], span, at: [0, -10, 12], part, seam, fill });
      shots[v + '-' + n] = r.cv; alphaBox(r.cv, b);
      if (n === 'walk0') anchors[v] = Object.fromEntries(Object.entries(ANCH).map(([a, p]) => [a, r.where(...p)]));
    }
    const pad = 2 * OVER; box[v] = { x0: b.x0 - pad, y0: b.y0 - pad, w: b.x1 - b.x0 + 1 + 2 * pad, h: b.y1 - b.y0 + 1 + 2 * pad };
  }
  const fw = Math.ceil(Math.max(...ROWS.map(([v]) => box[v].w)) / OVER), fh = Math.ceil(Math.max(...ROWS.map(([v]) => box[v].h)) / OVER);
  const sheet = document.createElement('canvas'); sheet.width = fw * COLS.length; sheet.height = fh * ROWS.length; const sg = sheet.getContext('2d');
  const meta = { fw, fh, cols: COLS.map(c => c[0]), rows: ROWS.map(r => r[0]), px: PX, anchors: {}, mu: MU };
  for (const [ri, [v]] of ROWS.entries()) {
    // every frame of a view cut the same (centred in its frame, whole px of the sheet, so they line up), at the sheet's scale
    const W = fw * OVER, H = fh * OVER, x0 = Math.round(box[v].x0 + box[v].w / 2 - W / 2), y0 = Math.round(box[v].y0 + box[v].h / 2 - H / 2);
    for (const [ci, [n]] of COLS.entries()) sg.drawImage(shrink(shots[v + '-' + n], x0, y0, W, H, fw, fh), ci * fw, ri * fh);
    meta.anchors[v] = Object.fromEntries(Object.entries(anchors[v]).map(([a, [x, y]]) => [a, [+((x - x0) / OVER).toFixed(1), +((y - y0) / OVER).toFixed(1)]]));
  }
  // the hero: three-quarters from its front left (as the owner's reference picture has it), mid-stride, head turned to you, its acid glowing a little
  const HS = 1100, hk = HS / 150;
  const h = LFArena3D.portrait({ m: 'crawler', pose: { seed: 0, walk: 0.18, stride, yaw: 0.2, roll: 0.04, nod: 0.06, swell: 1.15 }, el: 32, az: 215, px: [HS, HS], span: 170, at: [0, -10, 14], seam: 0.8, fill: 0.1 });
  const hb = alphaBox(h.cv, { x0: 1e9, y0: 1e9, x1: -1, y1: -1 }), hp = 0.02 * HS;
  const hw = hb.x1 - hb.x0 + 1 + 2 * hp, hh = hb.y1 - hb.y0 + 1 + 2 * hp, HW = Math.round(hw * HERO_H / hh);
  const hero = shrink(h.cv, hb.x0 - hp, hb.y0 - hp, hw, hh, HW, HERO_H);
  const url = (cv, t, q) => cv.toDataURL(t, q);
  return { meta, sheet: url(sheet, 'image/webp', 0.9), sheetPng: url(sheet, 'image/png'), hero: url(hero, 'image/webp', 0.86), heroPng: url(hero, 'image/png'), heroWH: [HW, HERO_H] };
}, { MU, PX, OVER, HERO_H });
await browser.close();
if (errors.length) throw new Error('page errors: ' + errors.join(' | '));

let html = fs.readFileSync(FILE, 'utf8');
const put = (re, line, after) => {
  if (re.test(html)) html = html.replace(re, () => line);
  else { const m = html.match(after); if (!m) throw new Error('no place for ' + line.slice(0, 30)); html = html.replace(after, s => s + '\n' + line); }
};
put(/^const BUGPIC = '[^']*';$/m, `const BUGPIC = '${out.sheet}';`);
put(/^const BUG = \{.*\};$/m, `const BUG = ${JSON.stringify(out.meta)};`);
put(/^const CRAWLHERO = '[^']*'.*$/m, `const CRAWLHERO = '${out.hero}', CRAWLHEROWH = ${JSON.stringify(out.heroWH)};   // the crawler in the Lab (tools/sprites/crawler-sprites.mjs)`, /^const BUGPIC = '[^']*';$/m);
fs.writeFileSync(FILE, html);
if (PREV) {
  fs.mkdirSync(PREV, { recursive: true });
  for (const [n, u] of [['crawler-sheet.png', out.sheetPng], ['crawler-hero.png', out.heroPng]]) fs.writeFileSync(path.join(PREV, n), Buffer.from(u.split(',')[1], 'base64'));
}
console.log(JSON.stringify({ frame: [out.meta.fw, out.meta.fh], sheetKB: Math.round(out.sheet.length / 1024), heroKB: Math.round(out.hero.length / 1024), hero: out.heroWH, anchors: out.meta.anchors }));
