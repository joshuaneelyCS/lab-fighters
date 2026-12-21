// A pose, still, from three sides (front, three-quarters, side), rendered headless: for writing a victory cinematic's moves
// (js/cine-wins.js) without a phone. Each argument is a pose (an expression with P = LFAnim.pose, M(id, t) = a clip
// t s in); one row each. ANIMATION_GUIDE.md; film strips: tools/rig/film.mjs.
// PROPS=<film> puts what that film's robot holds in its hands (js/cine-props.js); FROM=0,0.9,-0.9,1.57 other sides (radians), HIGH=60 how much of it is seen.
// Usage: node tools/cine/pose-lab.mjs out.png "M('showHero', 2.5)" "P({both: 'hip', head: {nod: -6}})"
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const [out, ...exprs] = process.argv.slice(2);
if (!out || !exprs.length) { console.log('usage: node tools/cine/pose-lab.mjs out.png "<pose>" ...'); process.exit(1); }
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext({ viewport: { width: 720, height: 300 * exprs.length }, deviceScaleFactor: 1 })).newPage();
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LFAvatar && LFAvatar.ok && window.LFCine);
const FROM = (process.env.FROM || '0,0.75,1.57').split(',').map(Number);
await page.setViewportSize({ width: 240 * FROM.length, height: 300 * exprs.length });
await page.evaluate(async ([exprs, FROM, film, HIGH]) => {
  document.body.innerHTML = ''; document.body.style.background = '#333';
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.appendChild(cv);
  cv.width = innerWidth; cv.height = innerHeight;
  const A = LFAvatar, P = LFAnim.pose, M = (id, t) => A.pose(id, t), st = A.stage(cv); await st.ready;
  const REAL = film ? LFCine.get(film).props.filter(p => p.seat) : [], gear = REAL.length ? LFProps.make(st.gl, await LFProps.load(REAL.map(p => p.kind)), st.env) : null;
  const views = [];
  exprs.forEach((e, r) => {
    const pose = eval(e);   // (a pose written on the command line by whoever runs this)
    const Z = LFRig.solve(pose), H = Z.hand, mid = (a, b) => a.map((v, i) => (v + b[i]) / 2), shade = [[...LFRig.place(Z, 'head', LFRig.HEAD.c), 11.2], [...H.R.at, 2.7], [...mid(H.R.wrist, H.R.elbow), 2.2], [...H.R.elbow, 2.2], [...H.L.at, 2.7]];
    const mine = REAL.map(p => ({ kind: p.kind, shade, m: LFProps.mul(LFRig.matrix(Z, p.on), LFProps.seat(p.seat)) })), look = { rim: [0.8, 0.6, 0.3] };
    FROM.forEach((az, i) => {
      const at = [0, 0, HIGH < 65 ? 22 : 26], D = 150 * HIGH / 69;
      views.push({ solid: gear && (v => gear.solid(v, mine, look)), glass: gear && (v => gear.glass(v, mine, look)), rect: [i / FROM.length, r / exprs.length, 1 / FROM.length, 1 / exprs.length], cam: { eye: [D * Math.sin(az), -D * Math.cos(az), at[2] + 8], at, fov: 26 }, floor: [], figs: [{ pose, shadow: true, rim: [0.8, 0.6, 0.3] }] });
    });
  });
  st.draw({ views });
}, [exprs, FROM, process.env.PROPS || '', +(process.env.HIGH || 69)]);
await new Promise(r => setTimeout(r, 300));
await page.screenshot({ path: out });
await browser.close();
console.log('wrote', out);
