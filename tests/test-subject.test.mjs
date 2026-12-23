// Headless checks for the Test Subject suit (LF_CONFIG.skins 'subject', js/avatar.js SUBJECT, js/bot-subject.js): the testers' own. That only a
// gift gives it (never for sale, never won, never a bot's, hidden from whoever hasn't got it), that it is drawn as itself (its green seams, its
// cracked visor, in a player's colour too, its patch), that a surge climbs it, that reduced motion holds it still, that the colours drawn after it
// are exactly as before, and that the 3D arena draws it.
// Usage: node tests/test-subject.test.mjs [folder for pictures]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; the robots are drawn in software, so ?av)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), SHOTS = process.argv[2];
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const open = async (opts = {}, q = '?av') => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, ...opts }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (/avatar:|no subject/.test(m.text()) || m.type() === 'error' && !/fonts\.g|net::|ERR_FAILED|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + q); await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
  // one robot on a stage of its own: pic({suit, wear, tint}) -> its pixels
  await page.evaluate(async () => {
    const A = LFAvatar, cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:260px;height:380px;z-index:-1'; document.body.appendChild(cv);
    await A.wear('subject'); const st = A.stage(cv); await st.ready; const c = document.createElement('canvas'); c.width = 260; c.height = 380; const x = c.getContext('2d', { willReadFrequently: true });
    window.ST = st;
    window.pic = f => { st.draw({ views: [{ cam: A.orbit([0, 0, 27], 64, 0, 0.1), figs: [{ pose: A.pose('ready', 0), shadow: false, ...f, suit: A.suit(f.suit) }] }] }); x.clearRect(0, 0, 260, 380); x.drawImage(st.gl.canvas, 0, 0); return x.getImageData(0, 0, 260, 380).data; };
    window.diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
    window.green = (d, y0 = 0, y1 = 380) => { let n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 260; x++) { const i = (y * 260 + x) * 4; if (d[i + 1] > 150 && d[i + 1] > d[i] * 1.3 && d[i + 1] > d[i + 2] * 1.5) n++; } return n; };
    window.light = (d, y0, y1) => { let n = 0; for (let i = y0 * 1040; i < y1 * 1040; i += 4) n += d[i + 1]; return n; };
    pic({ suit: 'subject', wear: 0 }); await new Promise(r => setTimeout(r, 400));      // (its things sent to the GPU)
  });
  return { context, page, errors };
};
try {
  const { context, page, errors } = await open();
  // ---------- whose it is ----------
  const O = await page.evaluate(() => {
    const P = LFProgress, p = P.pro, id = 'subject', o = {}; P.finishTutorial(); p.bucks = 9999; p.labMax = 9;
    o.has = P.hasSkin(id); o.set = P.setSkin(id); o.offer = P.lookOffer('skin', id); o.buy = P.buyLook('skin', id); LFLooks.all(p); o.all = P.hasSkin(id);
    o.pool = LFLooks.inPool('skin', id); o.giftable = LFGifts.skins().some(s => s.id === id); o.bots = 0; for (let i = 0; i < 400; i++) if (LFMatchmaking.makeOpponent(Object.assign(P.findRequest(), { rp: 1900 })).skin === id) o.bots++;
    const got = LFGifts.apply('gtest1234', { skins: [id] }); o.gave = got && got.skins.join(); o.after = P.hasSkin(id) && P.setSkin(id) && p.skin; o.kept = LFSave.clean(JSON.parse(JSON.stringify(p))).skin; return o;
  });
  check('nobody has it, can wear it, buy it or win it', !O.has && !O.set && !O.offer && !O.buy && !O.all && !O.pool && O.bots === 0, O);
  check('a gift gives it, and it stays theirs', O.giftable && O.gave === 'subject' && O.after === 'subject' && O.kept === 'subject', O);
  const mk = await page.evaluate(() => { const p = LFProgress.pro; p.skins = []; p.skin = 'classic'; const a = LFProgress.maker(), w = p.skin; p.skins = ['dev']; p.skin = 'red'; const b = LFProgress.maker(); return [a.join(), w, b.join(), p.skin]; });
  check('the game\'s maker has it too, without being put into it', mk.join('|') === 'dev,subject|dev|subject|red', mk);
  // ---------- drawn as itself ----------
  const R = await page.evaluate(() => {
    window.OLD = {}; for (const k of ['classic', 'black', 'gold', 'dev']) OLD[k] = pic({ suit: k, wear: 0.3 }).slice();
    const a = pic({ suit: 'subject', wear: 0 }).slice(), S = LFAvatar.SUBJECT, at = h => S.every + h / S.speed + 0.12;      // (at: when the surge is that high up it)
    const low = pic({ suit: 'subject', wear: at(4) }).slice(), high = pic({ suit: 'subject', wear: at(44) }).slice();
    const face = d => { let n = 0; for (let y = 95; y < 160; y++) for (let x = 90; x < 170; x++) { const i = (y * 260 + x) * 4; if (d[i] > d[i + 1] * 1.4 && d[i] > 60) n++; } return n; };
    return { fin: LFAvatar.suit('subject').fin, seams: green(a), black: green(OLD.black), same: diff(a, pic({ suit: 'subject', wear: 0 })), low: [light(low, 250, 380) / light(a, 250, 380), light(low, 0, 90) / light(a, 0, 90)], high: [light(high, 250, 380) / light(a, 250, 380), light(high, 0, 90) / light(a, 0, 90)],
      red: [face(a), face(pic({ suit: 'subject', wear: 0, tint: [1, 0.15, 0.1] }))], gl: ST.gl.getError() };
  });
  check('its seams glow green on black, the same picture for the same moment', R.fin === 6 && R.seams > 500 && R.black < 40 && R.same === 0, R);
  check('a surge climbs it: its boots first, its helmet last', R.low[0] > R.low[1] + 0.02 && R.high[1] > R.high[0], { low: R.low, high: R.high });
  check('its visor takes a player\'s colour, so you can tell who is who', R.red[1] > R.red[0] + 400, R.red);
  check('no WebGL errors', R.gl === 0, R.gl);
  const N = await page.evaluate(() => Object.fromEntries(Object.keys(OLD).map(k => { pic({ suit: 'subject', wear: 1 }); return [k, diff(OLD[k], pic({ suit: k, wear: 0.3 }))]; })));
  check('the other colours are drawn exactly as before, even right after it', Object.values(N).every(n => n === 0), N);
  check('its pictures for the Social tab are there', ['bot', 'stand'].every(k => fs.existsSync(path.join(ROOT, `media/social/${k}-subject.webp`))));
  check('no page errors', errors.length === 0, errors.slice(0, 4)); await context.close();
  // ---------- reduced motion ----------
  const q = await open({ reducedMotion: 'reduce' }), still = await q.page.evaluate(() => { const a = pic({ suit: 'subject' }).slice(); return [diff(a, pic({ suit: 'subject', wear: 3.6 })), diff(a, pic({ suit: 'subject', wear: 9 }))]; });
  check('with reduced motion it holds still', still[0] === 0 && still[1] === 0, still); await q.context.close();
  // ---------- in a match: the 3D arena ----------
  const m = await open({ deviceScaleFactor: SHOTS ? 3 : 1 }, '?av&a3');
  const A3 = await m.page.evaluate(async () => {
    LFGifts.apply('gtest5678', { skins: ['subject'] }); LFProgress.setSkin('subject'); LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false);
    for (let i = 0; i < 200 && !(LF.arena3d().on || LF.arena3d().err); i++) await new Promise(r => setTimeout(r, 100));
    for (let i = 0; i < 30; i++) { LF.step(0.1); await new Promise(r => setTimeout(r, 30)); }
    const a = LF.arena3d(), bots = []; LFArena3D.room.dbg.scene.traverse(o => { const u = o.isMesh && o.material && o.material.uniforms; if (u && u.uFin && u.uB && o.visible && o.parent && o.parent.parent && o.parent.parent.visible) bots.push({ fin: u.uFin.value, sub: !!u.uFab.value, det: !!u.uDet.value, clock: u.uClock.value, shadow: o.castShadow }); });
    return { on: a.on, err: a.err, drawn: a.drawn, bots };
  });
  const me = A3.bots.filter(b => b.fin === 6);
  check('a match draws you in it in the 3D arena, with all its things', A3.on && A3.drawn && !A3.err && me.length === 1 && me[0].sub && me[0].det && me[0].clock > 0 && me[0].shadow, A3);
  if (SHOTS) { await m.page.evaluate(async () => { for (let i = 0; i < 60; i++) { LF.step(0.1); await new Promise(r => setTimeout(r, 30)); } }); await m.page.screenshot({ path: path.join(SHOTS, 'match.png') }); await m.page.evaluate(() => { LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.ob.step = 'done'; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }); await new Promise(r => setTimeout(r, 6000)); await m.page.screenshot({ path: path.join(SHOTS, 'home.png') }); }
  check('no page errors in the match', m.errors.length === 0, m.errors.slice(0, 4)); await m.context.close();
} catch (e) { fail++; console.log('FAIL  the run itself —', e.stack || e); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
