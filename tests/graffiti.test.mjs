// Headless checks for the Quantum Graffiti suit (the Bad Pass's; js/avatar.js, js/bot-graffiti.js, made by tools/quantum_graffiti):
// it is fetched only when somebody wears it; its sheets, armour and spray all come; the wave of spray lifts off and all lies down
// again every few seconds, and rests with reduced motion; and the robot's other colours are drawn exactly as before beside it.
// Chrome's headless shell, no windows; the robots are drawn in software, so ?av.
// Usage: node tests/graffiti.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const open = async opts => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, ...opts }), page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + '?av'); await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
  // one robot on a stage of its own: pic({suit, wear, still, lit}) -> its pixels (rgba, see-through where there is no robot)
  await page.evaluate(async () => {
    const A = LFAvatar, cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:260px;height:380px;z-index:-1'; document.body.appendChild(cv);
    const st = A.stage(cv); await st.ready; const c = document.createElement('canvas'); c.width = 260; c.height = 380; const x = c.getContext('2d', { willReadFrequently: true });
    window.ST = st; window.CV = c;
    window.pic = f => { st.draw({ views: [{ cam: A.orbit([0, 0, 27], 64, -0.3, 0.1), figs: [{ pose: A.pose('ready', 0), shadow: false, ...f, suit: A.suit(f.suit) }] }] }); x.clearRect(0, 0, 260, 380); x.drawImage(st.gl.canvas, 0, 0); return x.getImageData(0, 0, 260, 380).data; };
    window.diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
  });
  return { context, page, errors };
};

try {
  const { context, page, errors } = await open();

  // ---------- fetched only when it is worn ----------
  const before = await page.evaluate(async () => {
    window.OLD = {}; for (const k of ['classic', 'red', 'chrome', 'quantum']) OLD[k] = pic({ suit: k, wear: 0 }).slice();
    const none = !window.LFGraffiti; window.PLAIN = pic({ suit: 'graffiti', wear: 0 }).slice();      // (asked for: plain dark until it is in)
    await LFAvatar.wear('graffiti'); return { none, got: !!window.LFGraffiti, plain: PLAIN.some((v, i) => i % 4 === 3 && v > 250) };
  });
  check('nothing of it is fetched for the other colours; a robot wearing it before it is in is drawn plain', before.none && before.got && before.plain, before);
  const W = await page.evaluate(async () => { const g = await LFAvatar.graffiti(), G = LFAvatar.GEAR.reduce((a, q) => a + q[1], 0), D = LFAvatar.DROPS.reduce((a, q) => a + q[1], 0);
    return { pics: Object.keys(g.pics).sort().join(), big: Math.max(...Object.values(g.pics).map(i => i.width)), mb: Object.values(g.pics).reduce((n, i) => n + i.width * i.height * 4 * 4 / 3, 0) / 1048576, gear: [g.gear.n, g.gear.idx.length / 3, g.gear.buf.length === g.gear.n * G, Math.max(...g.gear.idx) < g.gear.n], spray: [g.spray.n, g.spray.buf.length === g.spray.n * D], bad: [...g.gear.buf, ...g.spray.buf].some(v => !Number.isFinite(v)) }; });
  check('its sheets, its armour and its spray are all there', W.pics === 'col,fab,gcol,gnrm,gorm,nrm,orm' && W.gear[0] > 5000 && W.gear[2] && W.gear[3] && W.spray[0] > 2000 && W.spray[1] && !W.bad, W);
  check('its pictures stay light on an iPhone\'s memory (under 60 MB)', W.big <= 2048 && W.mb < 60, Math.round(W.mb) + ' MB');

  // ---------- the wave: its clock ----------
  const B = await page.evaluate(() => { const A = LFAvatar, b = A.BURST, at = t => A.burst(t).t; return { b, len: A.WAVELEN, rest0: at(0), just: at(b.first + 0.01), mid: at(b.first + 1), over: at(b.first + A.WAVELEN + 0.01), again: at(b.first + b.every + 1), end: at(b.first + b.every - 0.01) }; });
  check('one short wave every few seconds, the rest of the time at rest', B.b.every >= 3 && B.len < B.b.every * 0.7 && B.rest0 === -1 && B.over === -1 && B.end === -1 && Math.abs(B.just - 0.01) < 1e-6 && Math.abs(B.mid - 1) < 1e-6 && Math.abs(B.again - 1) < 1e-6, B);

  // ---------- the wave: what it does ----------
  const R = await page.evaluate(async () => {
    await new Promise(r => setTimeout(r, 60)); pic({ suit: 'graffiti', wear: 0 });      // (its sheets go up with the first picture it is in)
    const b = LFAvatar.BURST, body = OLD.classic, air = d => { let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60 && body[i] === 0) n++; return n; };
    // the share of the spray in the air that is low (round its boots) and high (round its head)
    const part = (d, y0, y1) => { let n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 260; x++) { const i = (y * 260 + x) * 4 + 3; if (d[i] > 60 && body[i] === 0) n++; } return n; };
    const rest = pic({ suit: 'graffiti', wear: 0.5 }).slice(), same = diff(rest, pic({ suit: 'graffiti', wear: 0.5 }).slice()), seen = {}; for (const t of [0.35, 0.9, 1.5, 2.1]) { const d = pic({ suit: 'graffiti', wear: b.first + t }); seen[t] = [air(d), part(d, 250, 380), part(d, 0, 190)]; }
    const done = pic({ suit: 'graffiti', wear: b.first + LFAvatar.WAVELEN + 0.02 });
    const g = ST.gl; return { plain: diff(rest, PLAIN), same, rest: air(rest), restLow: part(rest, 250, 380), restHigh: part(rest, 0, 190), seen, done: air(done), gl: g.getError() };
  });
  check('it is drawn as itself once it is in, and the same picture for the same moment', R.plain > 20000 && R.same === 0, { plain: R.plain, same: R.same });
  const peak = Math.max(...Object.values(R.seen).map(s => s[0]));
  check('the wave lifts spray off all round it, and it all lies down again', peak > R.rest * 1.35 && Math.abs(R.done - R.rest) < (peak - R.rest) * 0.5, R);
  check('it runs up the robot: round its boots first, round its head last', R.seen['0.35'][1] + R.seen['0.9'][1] > 2 * R.restLow && R.seen['1.5'][2] > R.restHigh * 1.25 && R.seen['0.35'][2] < R.seen['1.5'][2], R.seen);
  check('no WebGL errors', R.gl === 0, R.gl);

  // ---------- the other colours beside it ----------
  const O = await page.evaluate(() => Object.fromEntries(Object.keys(OLD).map(k => { pic({ suit: 'graffiti', wear: 2 }); return [k, diff(OLD[k], pic({ suit: k, wear: 0 }))]; })));
  check('the other colours are drawn exactly as before, even right after it', Object.values(O).every(n => n === 0), O);
  if (SHOTS) for (const [n, t] of [['rest', 0.5], ['wave', 2.4]]) fs.writeFileSync(path.join(SHOTS, `graffiti-${n}.png`), Buffer.from((await page.evaluate(t => { pic({ suit: 'graffiti', wear: t }); return CV.toDataURL(); }, t)).split(',')[1], 'base64'));
  check('no page errors', errors.length === 0, errors.slice(0, 4)); await context.close();

  // ---------- reduced motion ----------
  const q = await open({ reducedMotion: 'reduce' });
  const still = await q.page.evaluate(async () => { await LFAvatar.wear('graffiti'); await new Promise(r => setTimeout(r, 60)); pic({ suit: 'graffiti' }); const a = pic({ suit: 'graffiti', wear: 0.5 }).slice(); return [diff(a, pic({ suit: 'graffiti', wear: 2.4 })), a.some((v, i) => i % 4 === 3 && v > 250)]; });
  check('with reduced motion the spray hangs still', still[0] === 0 && still[1], still); await q.context.close();

  // ---------- winning it ----------
  const w = await open();
  const won = await w.page.evaluate(() => { const C = LF_CONFIG.pass.tiers, n = C.findIndex(t => t[1].skin === 'graffiti') + 1, had = LFProgress.hasSkin('graffiti'); LFProgress.unlockSkin('graffiti'); const on = LFProgress.setSkin('graffiti'); return { n, had, on, kept: LFSave.clean(JSON.parse(JSON.stringify(LFProgress.pro))).skin, online: LFOnline.profileOf({ rp: 0 }).skin }; });
  check('it is on the Bad Pass\'s paid side, locked till then, and then worn, kept and sent online', won.n > 0 && !won.had && won.on && won.kept === 'graffiti' && won.online === 'graffiti', won); await w.context.close();
} catch (e) { fail++; console.log('FAIL  the run itself —', e.stack || e); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
