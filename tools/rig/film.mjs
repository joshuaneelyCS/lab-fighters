// A film strip of an animation, rendered with the game's own mesh and shader in a headless browser (nothing opens on screen):
//   node tools/rig/film.mjs flex                        -> scratch picture of the whole clip, and its audit
//   node tools/rig/film.mjs flex --from 0 --to 0.6 --n 12 --az 40 --el 8 --cols 6 --out /tmp/flex.png
//   node tools/rig/film.mjs slump shrug hit --n 8       several, a row or more each
//   node tools/rig/film.mjs --pose "P({both: 'flex', hips: {drop: 3}})" --pose "S('kneel', 1.62)"     poses side by side
// --from, --to seconds; --n frames; --az degrees round to its left (0: from the front), --el degrees up; --D how far (150);
// --at x,y,z what the camera looks at; --cell 260x300; --skin a skin's id; --o '{"arm":"r"}' the clip's options; --bones draws
// the skeleton over it. In --pose: P is LFAnim.pose, S is LFAnim.sample, any other text is JavaScript giving a pose.
import { createRequire } from 'module'; import { pathToFileURL, fileURLToPath } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url), ROOT = process.env.ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const argv = process.argv.slice(2), poses = [], opt = {}, clips = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--pose') poses.push(argv[++i]); else if (a === '--bones') opt.bones = true; else if (a.startsWith('--')) opt[a.slice(2)] = argv[++i]; else clips.push(a); }
const { chromium } = require(path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright'), EXE = process.env.CHROME_HEADLESS || fs.readdirSync(cache).filter(d => d.startsWith('chromium_headless_shell')).map(d => path.join(cache, d, 'chrome-headless-shell-mac-arm64/chrome-headless-shell')).find(f => fs.existsSync(f));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 })).newPage();
page.on('pageerror', e => { if (!/classList/.test(e.message)) console.log('page error:', e.message); });
page.on('console', m => { if (m.type() === 'warning' && /avatar|LFAnim/.test(m.text())) console.log(m.text()); });
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LFAvatar && LFAvatar.ok && window.LFCine, null, { timeout: 30000 });
const O = opt.o ? JSON.parse(opt.o) : {}, lens = await page.evaluate(ids => ids.map(id => LFAnim.has(id) ? LFAnim.len(id) : null), clips);
if (lens.includes(null)) { console.log(`no clip "${clips[lens.indexOf(null)]}". There are: ` + await page.evaluate(() => LFAnim.list().map(c => c.id).join(', '))); await browser.close(); process.exit(1); }
const n = clips.length ? +(opt.n || (clips.length > 1 ? 8 : 24)) : poses.length, cols = +(opt.cols || Math.min(n, 8)), [cw, ch] = (opt.cell || '230x270').split('x').map(Number), each = Math.ceil(n / cols), rows = each * Math.max(1, clips.length);
const frames = clips.flatMap((id, c) => { const from = +(opt.from || 0), to = opt.to ? +opt.to : Math.min(lens[c], 12); return Array.from({ length: n }, (_, i) => ({ id, t: from + (to - from) * (n > 1 ? i / (n - 1) : 0), cell: c * each * cols + i })); });
await page.setViewportSize({ width: cols * cw, height: rows * ch });
await page.evaluate(async q => {
  document.body.innerHTML = ''; document.body.style.background = '#39404a';
  const mk = () => { const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.appendChild(c); return c; };
  const cv = mk(), over = mk(), A = LFAvatar, st = A.stage(cv), P = LFAnim.pose, S = LFAnim.sample; await st.ready;
  const eye = (at, az, el, D) => [at[0] + D * Math.sin(az) * Math.cos(el), at[1] - D * Math.cos(az) * Math.cos(el), at[2] + D * Math.sin(el)], poses = q.frames.length ? q.frames.map(f => S(f.id, f.t, q.o)) : q.poses.map(e => eval('(' + e + ')'));
  const W = over.width = innerWidth, H = over.height = innerHeight, g = over.getContext('2d'); g.font = '12px sans-serif'; g.fillStyle = '#cfd8e6';
  const views = poses.map((pose, k) => {
    const i = q.frames.length ? q.frames[k].cell : k;
    const x0 = (i % q.cols) / q.cols, y0 = Math.floor(i / q.cols) / q.rows, x1 = x0 + 1 / q.cols, y1 = y0 + 1 / q.rows, at = q.at.slice(); if (q.track) { at[0] += pose.x || 0; at[1] += pose.y || 0; }
    const v = { mask: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], rect: [x0, y0, 1 / q.cols, 1 / q.rows], cam: { eye: eye(at, q.az, q.el, q.D), at, fov: 24 }, floor: [{ at: [at[0], at[1]], r: 26, col: [.3, .5, .7, .25] }], figs: [{ pose, shadow: true, rim: [.25, .28, .3], suit: A.suit(q.skin) }] };
    g.fillText(q.frames.length ? (q.frames[k].t === q.frames[0].t ? q.frames[k].id + ' ' : '') + q.frames[k].t.toFixed(2) + ' s' : String(i + 1), x0 * W + 6, y0 * H + 15);
    if (q.bones) { const s = LFRig.solve(pose), pr = p => A.project(v.cam, v.rect, W, H, p); g.lineWidth = 2; for (const j of LFRig.JOINTS) { const b = pr(s.x[j.i]); if (j.p >= 0) { const a = pr(s.x[j.p]); g.strokeStyle = '#ff5cc8'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(b[0], b[1], 2.5, 0, 7); g.fill(); } g.fillStyle = '#cfd8e6'; }
    return v;
  });
  st.draw({ views });
}, { frames, poses, cols, rows, az: (+opt.az || 0) * Math.PI / 180, el: (opt.el == null ? 5 : +opt.el) * Math.PI / 180, D: +(opt.D || 150), at: (opt.at || '0,0,24').split(',').map(Number), skin: opt.skin, o: O, bones: !!opt.bones, track: !!opt.track });
const out = opt.out || path.join(os.tmpdir(), `film-${clips.join('-') || 'poses'}.png`);
await page.waitForTimeout(150); await page.screenshot({ path: out });
for (const id of clips) { const a = await page.evaluate(([id, o]) => LFAnim.audit(id, { o }), [id, O]); console.log(`${id}: ${lens[clips.indexOf(id)].toFixed(2)} s; ${a.frames} frames looked at, fastest part ${a.fastest}/s${a.issues.length ? '' : ': clean'}`); for (const i of a.issues) console.log(`  ${i.kind.padEnd(7)} ${i.from}${i.until ? '-' + i.until : ''} s: ${i.says}${i.times > 1 ? ` (${i.times} frames)` : ''}`); }
console.log('wrote', out); await browser.close();
