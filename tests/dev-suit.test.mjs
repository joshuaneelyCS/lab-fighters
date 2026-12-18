// Headless checks for the developer's suit (LF_CONFIG.skins 'dev', finish 'dev' in js/avatar.js: DEV): the game's maker's alone, a hologram of
// the robot (see-through, its far side showing, lit from inside) with the lines of a grid laid through it, data running up them, a scan of light
// from its boots to its crown every few seconds, and glitches now and then (slices of it jumping sideways). Here: its clock, that it is drawn as
// itself and the same for the same moment, that the scan really runs up it, that it is see-through, that it glitches (and how often), that
// reduced motion holds it still, that the colours drawn after it are exactly as before, and that the 3D arena draws it, see-through and with no
// shadow. Who may have it is tests/skins.test.mjs's (and tests/gift.test.mjs's: the server's word that a phone is the maker's).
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
    window.light = (d, y0, y1) => { let n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 260; x++) { const i = (y * 260 + x) * 4; n += (d[i] + d[i + 1] + d[i + 2]) * d[i + 3] / 195075; } return Math.round(n); };   // (how much light it gives there, see-through as it is)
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
    const low = [light(rest, 250, 380), light(early, 250, 380), light(late, 250, 380)], high = [light(rest, 0, 170), light(early, 0, 170), light(late, 0, 170)];
    return { vsBlack: diff(rest, OLD.black), vsClassic: diff(rest, OLD.classic), same, lines: glow(rest, 0, 380), low, high, gl: ST.gl.getError() };
  });
  check('it is drawn as itself (not black, not white), the same picture for the same moment', R.vsBlack > 15000 && R.vsClassic > 15000 && R.same === 0, R);
  check('its lines glow even with no scan going', R.lines > 300, R.lines);
  check('the scan runs up it: round its boots first, round its helmet last', R.low[1] > R.low[0] * 1.1 && R.high[2] > R.high[0] * 1.08 && R.high[1] < R.high[2] && R.low[2] < R.low[1], { low: R.low, high: R.high });
  check('no WebGL errors', R.gl === 0, R.gl);

  // ---------- a hologram: see-through, and glitching now and then ----------
  const S = await page.evaluate(() => {
    const seen = d => { let n = 0, part = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 12) { n++; if (d[i] < 235) part++; } return { n, part: +(part / Math.max(n, 1)).toFixed(3) }; };
    return { dev: seen(pic({ suit: 'dev', wear: 0.3 })), classic: seen(pic({ suit: 'classic', wear: 0 })) };
  });
  check('it is see-through: most of it lets what is behind it show (a plain robot only at its edge)', S.dev.part > 0.5 && S.classic.part < 0.15 && S.dev.n > 0.8 * S.classic.n, S);
  const G = await page.evaluate(() => {
    const A = LFAvatar; let on = 0, n = 0, big = 0, last = 0, gap = 0, was = false, starts = 0;
    for (let t = 0; t < 180; t += 1 / 60, n++) { const g = A.glitch(t); if (g[0] > 0) { on++; if (!was) { starts++; gap = Math.max(gap, t - last); } last = t; if (g[2] > 0.6) big++; } was = g[0] > 0; }
    return { share: +(on / n).toFixed(3), perMin: starts / 3, gap: +gap.toFixed(2), big: big > 0, none0: A.glitch(0).every(v => v === 0) };
  });
  check('it glitches now and then: a few percent of the time, never long without, some of them hard', G.share > 0.02 && G.share < 0.15 && G.perMin > 15 && G.gap < 10 && G.big && G.none0, G);
  const J = await page.evaluate(() => {
    const A = LFAvatar, D = A.DEV, calm = t => A.glitch(t)[0] === 0 && A.scan(t).t < 0;
    const edges = d => { const o = []; for (let y = 0; y < 380; y++) { let l = -1; for (let x = 0; x < 260; x++) if (d[(y * 260 + x) * 4 + 3] > 40) { l = x; break; } o.push(l); } return o; };
    const moved = (a, b) => a.filter((l, y) => l >= 0 && b[y] >= 0 && Math.abs(l - b[y]) >= 3).length;
    let t = D.first; while (!(A.glitch(t)[0] > 0.6)) t += 1 / 60;
    let c0 = t + 0.05; while (!calm(c0)) c0 += 1 / 60; let c1 = c0 + 0.5; while (!calm(c1)) c1 += 1 / 60;
    const hard = edges(pic({ suit: 'dev', wear: t })), q0 = edges(pic({ suit: 'dev', wear: c0 })), q1 = edges(pic({ suit: 'dev', wear: c1 }));
    return { t: +t.toFixed(2), glitching: moved(hard, q0), calm: moved(q1, q0) };
  });
  check('glitching, slices of it jump sideways (and calm, it stands whole)', J.glitching >= 12 && J.calm <= 2, J);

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
    const a = LF.arena3d(), bots = []; LFArena3D.room.dbg.scene.traverse(o => { const u = o.isMesh && o.material && o.material.uniforms; if (u && u.uFin && u.uB && o.visible && o.parent && o.parent.parent && o.parent.parent.visible) bots.push({ fin: u.uFin.value, see: o.material.transparent, shadow: o.castShadow }); });
    return { on: a.on, err: a.err, drawn: a.drawn, worn: LF.suits ? LF.suits().me : null, bots };
  });
  check('a match draws you in it in the 3D arena', A3.on && A3.drawn && !A3.err && A3.worn && A3.worn.fin === 5, A3);
  const me3 = A3.bots.filter(b => b.fin === 5), them3 = A3.bots.filter(b => b.fin !== 5);
  check('...see-through, casting no shadow, beside a robot that is solid and casts one', me3.length === 1 && me3[0].see && !me3[0].shadow && them3.some(b => !b.see && b.shadow), A3.bots);
  check('no page errors in the match', m.errors.length === 0, m.errors.slice(0, 4)); await m.context.close();
} catch (e) { fail++; console.log('FAIL  the run itself —', e.stack || e); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
