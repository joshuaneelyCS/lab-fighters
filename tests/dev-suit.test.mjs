// Headless checks for the developer's suit (LF_CONFIG.skins 'dev', finish 'dev' in js/avatar.js: DEV): the game's maker's alone, night-black
// with the lines of a grid laid through the robot lit from inside, data running up them, and a scan of light from its boots to its crown every
// few seconds. Here: its clock, that it is drawn as itself and the same for the same moment, that the scan really runs up it, that reduced motion
// holds it still, that the colours drawn after it are exactly as before, and that the 3D arena draws it. Who may have it is tests/skins.test.mjs's
// (and tests/gift.test.mjs's: the server's word that a phone is the maker's).
// Usage: node tests/dev-suit.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; the robots are drawn in software, so ?av)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });

const open = async (opts, q = '?av') => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, ...opts }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::|ERR_FAILED|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + q); await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
  // one robot on a stage of its own: pic({suit, wear}) -> its pixels; rows(d, y0, y1): how bright its lines are between those rows
  await page.evaluate(async () => {
    const A = LFAvatar, cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:260px;height:380px;z-index:-1'; document.body.appendChild(cv);
    const st = A.stage(cv); await st.ready; const c = document.createElement('canvas'); c.width = 260; c.height = 380; const x = c.getContext('2d', { willReadFrequently: true });
    window.ST = st;
    window.pic = f => { st.draw({ views: [{ cam: A.orbit([0, 0, 27], 64, -0.3, 0.1), figs: [{ pose: A.pose('ready', 0), shadow: false, ...f, suit: A.suit(f.suit) }] }] }); x.clearRect(0, 0, 260, 380); x.drawImage(st.gl.canvas, 0, 0); return x.getImageData(0, 0, 260, 380).data; };
    window.diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
    window.glow = (d, y0, y1) => { let n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 260; x++) { const i = (y * 260 + x) * 4; if (d[i + 3] > 200 && d[i + 2] > 150 && d[i + 1] > 120) n++; } return n; };   // (cyan-white: its lines, lit)
  });
  return { context, page, errors };
};

try {
  const { context, page, errors } = await open();

  // ---------- its clock ----------
  const T = await page.evaluate(() => { const A = LFAvatar, D = A.DEV, at = t => A.scan(t).t; return { D: { every: D.every, first: D.first, cross: D.cross }, rest0: at(0), just: at(D.first + 0.01), mid: at(D.first + 0.7), over: at(D.first + D.cross + 0.31), again: at(D.first + D.every + 0.7), clock: A.scan(12.5).clock }; });
  check('one scan every few seconds, the rest of the time none', T.D.every >= 3 && T.rest0 === -1 && T.over === -1 && Math.abs(T.just - 0.01) < 1e-6 && Math.abs(T.mid - 0.7) < 1e-6 && Math.abs(T.again - 0.7) < 1e-6 && T.clock === 12.5, T);
  check('it is a finish of its own, no recolour of another', await page.evaluate(() => LFAvatar.suit('dev').fin === LFAvatar.FIN.dev && LFAvatar.FIN.dev === 5 && LF_CONFIG.skins.find(s => s.id === 'dev').dev === true));

  // ---------- drawn as itself ----------
  const R = await page.evaluate(() => {
    window.OLD = {}; for (const k of ['classic', 'black', 'gold', 'quantum']) OLD[k] = pic({ suit: k, wear: 0 }).slice();
    const D = LFAvatar.DEV, rest = pic({ suit: 'dev', wear: 0.3 }).slice(), same = diff(rest, pic({ suit: 'dev', wear: 0.3 }).slice());
    // the scan: low on it early in a scan, high on it late. Its boots are low in the picture, its helmet high
    const early = pic({ suit: 'dev', wear: D.first + D.cross * 0.22 }).slice(), late = pic({ suit: 'dev', wear: D.first + D.cross * 0.85 }).slice();
    const low = [glow(rest, 250, 380), glow(early, 250, 380), glow(late, 250, 380)], high = [glow(rest, 0, 170), glow(early, 0, 170), glow(late, 0, 170)];
    return { vsBlack: diff(rest, OLD.black), vsClassic: diff(rest, OLD.classic), same, lines: glow(rest, 0, 380), low, high, gl: ST.gl.getError() };
  });
  check('it is drawn as itself (not black, not white), the same picture for the same moment', R.vsBlack > 15000 && R.vsClassic > 15000 && R.same === 0, R);
  check('its lines glow even with no scan going', R.lines > 300, R.lines);
  check('the scan runs up it: round its boots first, round its helmet last', R.low[1] > R.low[0] * 1.15 && R.high[2] > R.high[0] * 1.15 && R.high[1] < R.high[2], { low: R.low, high: R.high });
  check('no WebGL errors', R.gl === 0, R.gl);

  // ---------- the others beside it ----------
  const O = await page.evaluate(() => Object.fromEntries(Object.keys(OLD).map(k => { pic({ suit: 'dev', wear: LFAvatar.DEV.first + 0.7 }); return [k, diff(OLD[k], pic({ suit: k, wear: 0 }))]; })));
  check('the other colours are drawn exactly as before, even right after it', Object.values(O).every(n => n === 0), O);
  check('no page errors', errors.length === 0, errors.slice(0, 4)); await context.close();

  // ---------- reduced motion ----------
  const q = await open({ reducedMotion: 'reduce' });
  const still = await q.page.evaluate(() => { const a = pic({ suit: 'dev' }).slice(); return [diff(a, pic({ suit: 'dev', wear: LFAvatar.DEV.first + 0.7 })), diff(a, pic({ suit: 'dev', wear: 3.3 }))]; });
  check('with reduced motion it holds still: no scan, no data running', still[0] === 0 && still[1] === 0, still); await q.context.close();

  // ---------- in a match: the 3D arena ----------
  const m = await open({}, '?av&a3');
  const A3 = await m.page.evaluate(async () => {
    LFProgress.maker(); LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false);
    for (let i = 0; i < 200 && !(LF.arena3d().on || LF.arena3d().err); i++) await new Promise(r => setTimeout(r, 100));
    for (let i = 0; i < 30; i++) { LF.step(0.1); await new Promise(r => setTimeout(r, 30)); }
    const a = LF.arena3d(); return { on: a.on, err: a.err, drawn: a.drawn, worn: LF.suits ? LF.suits().me : null };
  });
  check('a match draws you in it in the 3D arena', A3.on && A3.drawn && !A3.err && A3.worn && A3.worn.fin === 5, A3);
  check('no page errors in the match', m.errors.length === 0, m.errors.slice(0, 4)); await m.context.close();
} catch (e) { fail++; console.log('FAIL  the run itself —', e.stack || e); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
