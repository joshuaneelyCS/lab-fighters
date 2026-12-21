// Headless checks of what used to close the game (the owner, 2026-12-20: "my game still crashes randomly"). Safari keeps 16 WebGL canvases at most and
// a match made five new ones: past 16 it takes away the one drawn longest ago, and when that was the arena's, the game loaded itself again. So
// each kind of 3D scene has one canvas, handed back as good as new (js/core/gl.js). Put away, the game lets go of what isn't on screen, so
// iOS has less reason to end it, and makes it again once you are back. And how each run ended is kept on the phone (js/core/blackbox.js). Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com|workers\.dev/, r => r.abort());
const page = await context.newPage(), errors = []; page.setDefaultTimeout(60000);
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {       // every WebGL context the page ever makes, counted
  window.__made = 0; const seen = new WeakSet(), get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (k, ...a) { const g = get.call(this, k, ...a); if (g && /webgl/.test(k) && !seen.has(this)) { seen.add(this); window.__made++; } return g; };
});
const E = (f, a) => page.evaluate(f, a), until = (f, a, ms = 30000) => page.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
const home = () => E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.goHome(); });
const start = async () => { await page.waitForFunction(() => window.LF && LF.G && window.LFCine && window.LFProgress && LF.arena3d().on); await home(); };
await page.goto(URL_ + '?a3&av&tube=1&station=1&case=1'); await start();

// ---------- 1. one canvas of each kind, as good as new each time ----------
const clean = await E(() => {
  const ask = {alpha: true, antialias: true, depth: true, stencil: true}, K = 'a test', P = `ACTIVE_TEXTURE ARRAY_BUFFER_BINDING BLEND BLEND_COLOR BLEND_DST_ALPHA BLEND_DST_RGB BLEND_EQUATION_ALPHA BLEND_EQUATION_RGB BLEND_SRC_ALPHA BLEND_SRC_RGB COLOR_CLEAR_VALUE COLOR_WRITEMASK CULL_FACE CULL_FACE_MODE CURRENT_PROGRAM DEPTH_CLEAR_VALUE DEPTH_FUNC DEPTH_RANGE DEPTH_TEST DEPTH_WRITEMASK DITHER
    DRAW_FRAMEBUFFER_BINDING ELEMENT_ARRAY_BUFFER_BINDING FRAMEBUFFER_BINDING FRONT_FACE GENERATE_MIPMAP_HINT LINE_WIDTH PACK_ALIGNMENT PIXEL_PACK_BUFFER_BINDING PIXEL_UNPACK_BUFFER_BINDING POLYGON_OFFSET_FACTOR POLYGON_OFFSET_FILL POLYGON_OFFSET_UNITS RASTERIZER_DISCARD READ_BUFFER DRAW_BUFFER0 READ_FRAMEBUFFER_BINDING RENDERBUFFER_BINDING SAMPLER_BINDING SAMPLE_ALPHA_TO_COVERAGE SAMPLE_COVERAGE
    SAMPLE_COVERAGE_INVERT SAMPLE_COVERAGE_VALUE SCISSOR_TEST STENCIL_BACK_FAIL STENCIL_BACK_FUNC STENCIL_BACK_PASS_DEPTH_FAIL STENCIL_BACK_PASS_DEPTH_PASS STENCIL_BACK_REF STENCIL_BACK_VALUE_MASK STENCIL_BACK_WRITEMASK STENCIL_CLEAR_VALUE STENCIL_FAIL STENCIL_FUNC STENCIL_PASS_DEPTH_FAIL STENCIL_PASS_DEPTH_PASS STENCIL_REF STENCIL_TEST STENCIL_VALUE_MASK STENCIL_WRITEMASK TEXTURE_BINDING_2D
    TEXTURE_BINDING_2D_ARRAY TEXTURE_BINDING_3D TEXTURE_BINDING_CUBE_MAP TRANSFORM_FEEDBACK_BUFFER_BINDING UNIFORM_BUFFER_BINDING UNPACK_ALIGNMENT UNPACK_COLORSPACE_CONVERSION_WEBGL UNPACK_FLIP_Y_WEBGL UNPACK_IMAGE_HEIGHT UNPACK_PREMULTIPLY_ALPHA_WEBGL UNPACK_ROW_LENGTH UNPACK_SKIP_IMAGES UNPACK_SKIP_PIXELS UNPACK_SKIP_ROWS VERTEX_ARRAY_BINDING`.split(/\s+/);
  const look = g => Object.fromEntries(P.map(k => { const v = g.getParameter(g[k]); return [k, v && v.length != null ? [...v].join() : v && typeof v === 'object' ? 'something' : v]; }).concat([...Array(8)].map((_, i) => ['attrib ' + i, [g.getVertexAttrib(i, g.VERTEX_ATTRIB_ARRAY_ENABLED), [...g.getVertexAttrib(i, g.CURRENT_VERTEX_ATTRIB)].join(), g.getVertexAttrib(i, g.VERTEX_ATTRIB_ARRAY_DIVISOR)].join(' ')])));
  const box = document.createElement('div'), slot = Object.assign(document.createElement('canvas'), {id: 'slot', className: 'one two'}); box.append(slot); document.body.append(box);
  const a = LFGL.take(K, ask, slot), g = a.gl, placed = box.firstChild === a.cv && a.cv.id === 'slot' && a.cv.className === 'one two'; let heard = 0;
  a.cv.addEventListener('ping', () => heard++); a.cv.dispatchEvent(new Event('ping')); a.cv.width = a.cv.height = 64;
  // everything moved from where it starts, and things made on it
  const tx = g.createTexture(), bf = g.createBuffer(), vao = g.createVertexArray(), fb = g.createFramebuffer(), rb = g.createRenderbuffer(), sm = g.createSampler(), sh = g.createShader(g.VERTEX_SHADER), pr = g.createProgram();
  g.vertexAttrib4f(3, 1, 2, 3, 4); g.bindBuffer(g.ARRAY_BUFFER, bf); g.bufferData(g.ARRAY_BUFFER, 64, g.STATIC_DRAW); g.enableVertexAttribArray(2); g.vertexAttribPointer(2, 4, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(2, 1); g.bindVertexArray(vao); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, bf === 0 ? null : g.createBuffer());
  g.activeTexture(g.TEXTURE5); g.bindTexture(g.TEXTURE_2D, tx); g.bindSampler(5, sm); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.bindRenderbuffer(g.RENDERBUFFER, rb);
  for (const k of ['BLEND', 'CULL_FACE', 'DEPTH_TEST', 'SCISSOR_TEST', 'STENCIL_TEST', 'POLYGON_OFFSET_FILL', 'RASTERIZER_DISCARD', 'SAMPLE_COVERAGE', 'SAMPLE_ALPHA_TO_COVERAGE']) g.enable(g[k]); g.disable(g.DITHER);
  g.blendFuncSeparate(g.SRC_ALPHA, g.ONE, g.ONE, g.ONE); g.blendEquation(g.MAX); g.blendColor(1, 1, 1, 1); g.colorMask(false, true, false, true); g.cullFace(g.FRONT); g.frontFace(g.CW); g.depthFunc(g.ALWAYS); g.depthMask(false); g.depthRange(.2, .6); g.clearColor(1, 0, 1, 1); g.clearDepth(.5); g.clearStencil(3);
  g.polygonOffset(2, 2); g.sampleCoverage(.5, true); g.stencilFunc(g.EQUAL, 1, 7); g.stencilMask(3); g.stencilOp(g.INCR, g.DECR, g.ZERO); g.hint(g.GENERATE_MIPMAP_HINT, g.NICEST);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.pixelStorei(g.UNPACK_ROW_LENGTH, 9); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.uniform1f = () => {};   // (and a call of its own laid over, as js/avatar.js does)
  LFGL.give(a.cv); const gone = !g.isTexture(tx) && !g.isBuffer(bf) && !g.isVertexArray(vao) && !g.isFramebuffer(fb) && !g.isRenderbuffer(rb) && !g.isSampler(sm) && !g.isShader(sh) && !g.isProgram(pr);
  const px = [a.cv.width, a.cv.height], twice = LFGL.give(a.cv), b = LFGL.take(K, ask), same = b.cv === a.cv && b.gl === g, two = LFGL.take(K, ask); b.cv.dispatchEvent(new Event('ping'));
  const fresh = document.createElement('canvas').getContext('webgl2', ask), L = look(b.gl), F = look(fresh), off = Object.keys(F).filter(k => L[k] !== F[k]).map(k => [k, L[k], F[k]]);
  const out = {placed, gone, px, twice, same, other: two.cv !== b.cv, bare: !b.cv.id && !b.cv.className && !b.cv.style.cssText, heard, own: Object.prototype.hasOwnProperty.call(b.gl, 'uniform1f'), off, err: g.getError()};
  LFGL.give(b.cv); LFGL.give(two.cv); box.remove(); return out;
});
check('a 3D canvas takes the place, the id and the classes of the one in the page', clean.placed, clean);
check('given back, everything made on it is gone and it is a pixel big', clean.gone && clean.px.join() === '1,1', clean.px);
check('the next to ask has the same one, every one of its settings as on a new one', clean.same && !clean.off.length && !clean.err, clean.off);
check('...with nothing of whoever had it: no id, no style, no listeners, no calls laid over its own', clean.bare && clean.heard === 1 && !clean.own, { heard: clean.heard });
check('given back twice does no harm, and two at once are two', clean.twice && clean.other);

// ---------- 2. the game's own screens, again and again ----------
await E(async () => { await LFUI.tube.prepare(); });
const tour = async i => {
  await E(async i => {
    const nap = ms => new Promise(r => setTimeout(r, ms));
    for (const cls of ['px-3d', 'cn-3d', 'pf-av']) {      // the versus screen, the film and your profile: the robots
      const c = document.createElement('canvas'); c.className = cls; document.body.append(c); const st = LFAvatar.stage(c, { size: [200, 300] }); await st.ready; if (!st.cv.isConnected || st.cv.className !== cls) throw new Error('not in its place');
      st.draw({ views: [{ cam: LFAvatar.orbit([0, 0, 25], 60, -.28, .12, 28), figs: [{ pose: LFAvatar.pose('wiggle', .5), suit: LFAvatar.suit('classic') }] }] });
      const g = st.cv.getContext('webgl2') || st.cv.getContext('webgl'), p = new Uint8Array(200 * 300 * 4); g.readPixels(0, 0, 200, 300, g.RGBA, g.UNSIGNED_BYTE, p); let n = 0; for (let k = 3; k < p.length; k += 4) if (p[k]) n++; (window.__lit = window.__lit || []).push(n);
      const shown = st.cv; st.destroy(); if (document.body.contains(shown) && shown.className) throw new Error('still there'); await nap(20);
    }
    LFUI.tube.free(); await LFUI.tube.prepare();
    LFUI.exhibits.open(); for (let k = 0; k < 60 && !(LFUI.exhibits.info.gl && LFUI.exhibits.info.gl.frames > 1); k++) await nap(100); LFUI.exhibits.close(); await nap(500);
  }, i);
  return E(() => ({ made: __made, kinds: LFGL.all().map(c => c.kind + (c.used ? '*' : '')).join(' ') }));
};
const one = await tour(0), T = []; for (let i = 1; i < 5; i++) T.push(await tour(i)); const last = T[T.length - 1], lit = await E(() => __lit);
check('the robots\' screens, the tube and the clearances five times over make no more WebGL canvases than once', last.made === one.made && last.made <= 16, { once: one.made, after: last.made, kinds: last.kinds });
check('...and the robot is drawn every time', lit.length === 15 && lit.every(n => n > 2000), lit);
check('the arena still has its own', await E(() => !document.getElementById('cv3').getContext('webgl2').isContextLost()));
// taken by the phone while it is in use: not handed out again
const taken = await E(async () => { const a = LFGL.take('taken', {}), x = a.gl.getExtension('WEBGL_lose_context'); x.loseContext(); await new Promise(r => setTimeout(r, 100)); LFGL.give(a.cv); const b = LFGL.take('taken', {}); const out = [b.cv !== a.cv, b.gl.isContextLost()]; LFGL.give(b.cv); return out; });
check('one the phone took away isn\'t handed out again', taken[0] && !taken[1], taken);

// ---------- 3. the app put away, and back ----------
await home(); await E(() => { LF.sounds(); }); await until(() => Object.keys(LF.sounds()).length && Object.values(LF.sounds()).every(Boolean)); await until(() => LF.music.buf && LFUI.stationGL.ready && LFUI.tube.ready && LF.nap.on);
const hide = v => E(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, v);
const held = () => E(() => ({ tube: LFUI.tube.ready, station: LFUI.stationGL.ready, arm: LFUI.stationGL.armReady, music: !!LF.music.buf, sounds: Object.values(LF.sounds()).filter(Boolean).length }));
const before = await held(); await hide(true); await sleep(300); const away = await held();
check('on Home it has all it needs ready', before.tube && before.station && before.music && before.sounds > 40, before);
check('put away, the tube, the station, the music and the sounds are let go; the arm on Home stays', !away.tube && !away.station && away.arm && !away.music && away.sounds === 0, away);
await hide(false); const back = await until(n => LFUI.tube.ready && LFUI.stationGL.ready && LF.music.buf && Object.values(LF.sounds()).filter(Boolean).length >= n, before.sounds, 40000);
check('back, all of it is made again by itself', back, await held());
// in a match nothing goes
await E(() => { LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); }); await until(() => LF.scr === 'arena' && LF.arena3d().drawn); await sleep(400);
check('a match doesn\'t keep the menu\'s track', await E(() => !LF.music.buf));
const m0 = (await held()).sounds; await hide(true); await sleep(200); const m1 = (await held()).sounds; await hide(false);
check('a match put away keeps its sounds: you may be right back', m0 > 40 && m1 === m0, [m0, m1]);

// ---------- 4. how each run ended ----------
const box = () => E(() => ({ list: LFBox.list(), now: LFBox.now() }));
await E(() => LFBox.mark()); const b0 = await box(); check('it knows a match is on, and that one was played', /^match/.test(b0.now.at) && b0.now.n === 1 && b0.now.front, b0.now);
await E(() => { LFBox.why('a test'); location.reload(); }); await page.waitForFunction(() => window.LFBox && LFBox.list().length); const b1 = await box();
check('loaded again: it says so, and why', b1.list[0].id === b0.now.id && b1.list[0].how === 'again' && b1.list[0].why === 'a test', b1.list[0]);
// iOS ends the page without a word: no goodbye, and the page view's own storage still there
const quiet = async keep => { const id = await E(() => LFBox.now().id); await E(() => { addEventListener('pagehide', e => e.stopImmediatePropagation(), true); window.__now = localStorage.getItem('lf.box.now'); }); await E(() => { Storage.prototype.setItem = () => {}; }); if (!keep) await E(() => sessionStorage.clear()); await page.reload(); await page.waitForFunction(id => window.LFBox && LFBox.list()[0] && LFBox.list()[0].id === id, id); return (await box()).list[0]; };
await sleep(300); const k = await quiet(true); check('ended by iOS with the app still open: a crash, and it was in front', k.how === 'killed' && k.front, k);
const c = await quiet(false); check('the app itself gone: closed', c.how === 'closed', c);
await start(); await E(() => { setTimeout(() => { throw new Error('a test error'); }, 0); }); await sleep(200); const e1 = (await box()).now; check('an error in the page is kept with it', e1.err === 1 && /a test error/.test(e1.said[0]), e1.said);

// ---------- 5. something goes wrong, and the game goes on ----------
// one part of a frame failing, every frame (here the match's song): the match is still played and drawn, and the error told once, not sixty times a second
await E(() => { LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); }); await until(() => LF.scr === 'arena' && LF.G.phase === 'play' && !(LF.G.gate > 0) && LF.arena3d().drawn);
const seen = () => E(() => ({ t: LF.G.t, clock: LF.G.clock, says: document.getElementById('clock').textContent }));
await E(() => { window.__fails = 0; let aux = LF.G.aux; Object.defineProperty(LF.G, 'aux', { configurable: true, enumerable: true, set(v) { aux = v; }, get() { if (/auxTick/.test(new Error().stack)) { __fails++; throw new Error('a part that fails'); } return aux; } }); });
await sleep(400); const p0 = await seen(); await sleep(2600); const p1 = await seen(), fails = await E(() => __fails), told = errors.filter(m => /a part that fails/.test(m)).length;
check('a part of each frame that fails doesn\'t stop the match: it goes on, and its clock with it', fails > 5 && p1.t - p0.t > 0.8 && p1.says !== p0.says, { p0, p1, fails });
check('...and the error is told once', told === 1, told);
// a phone short of memory may refuse to decode a picture ahead of time: once loaded it is drawn all the same
await context.addInitScript(() => { HTMLImageElement.prototype.decode = () => Promise.reject(new Error('EncodingError')); });
const p2 = await context.newPage(); p2.on('pageerror', e => errors.push(e.message)); await p2.goto(URL_ + '?a3&av&tube=1&station=1&case=1'); await p2.waitForFunction(() => window.LF && LF.G && window.LFAvatar && window.LFUI && LFUI.tube, null, { timeout: 60000 });
const shown = await p2.evaluate(async () => {
  const c = document.createElement('canvas'); document.body.append(c); const st = LFAvatar.stage(c, { size: [200, 300] }), ok = await st.ready; let n = 0;
  if (ok) { st.draw({ views: [{ cam: LFAvatar.orbit([0, 0, 25], 60, -.28, .12, 28), figs: [{ pose: LFAvatar.pose('wiggle', .5), suit: LFAvatar.suit('classic') }] }] }); const g = st.cv.getContext('webgl2'), p = new Uint8Array(200 * 300 * 4); g.readPixels(0, 0, 200, 300, g.RGBA, g.UNSIGNED_BYTE, p); for (let k = 3; k < p.length; k += 4) if (p[k]) n++; }
  st.destroy(); await LFUI.tube.prepare(); return { ok: !!ok, n, tube: !!LFUI.tube.ready };
});
check('a picture the phone won\'t decode ahead of time is drawn all the same: the robots, the tube', shown.ok && shown.n > 2000 && shown.tube, shown);
check('no page errors but those two', errors.filter(m => !/a test error|a part that fails/.test(m)).length === 0, errors.slice(0, 6));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
