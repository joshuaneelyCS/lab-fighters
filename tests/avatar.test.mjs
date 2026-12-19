// Headless checks for the avatar (js/avatar.js): the hazmat robot with its whole skeleton, its moves (the celebrations,
// the versus intro moves, the applause, the defeats), the versus close-ups, the split results (the winner's move on top,
// the other player's defeat below, one Done button), choosing your celebration on the profile, and the screens without WebGL.
// Chrome's headless shell, no windows. The robots are drawn in software here, so the page asks for them with ?av.
// Usage: node tests/avatar.test.mjs [screenshotDir]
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const PHONE = { width: 390, height: 844 };

// a phone with training done, on the home screen. opts.motion: animations on (otherwise reduced motion: every robot
// screen draws one still frame, the same each time); opts.noGL: a browser without WebGL; opts.q: the query string
async function open(opts = {}) {
  const context = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.motion ? 'no-preference' : 'reduce' });
  if (opts.noGL) await context.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a); }; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (opts.q != null ? opts.q : '?av'));
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
  await graduate(page);
  return { context, page, errors };
}
async function graduate(page) {
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  // every robot in the white it was made in (bots wear colours, tests/skins.test.mjs): the checks here count white suits
  await page.evaluate(() => { const mk = LFMatchmaking.makeOpponent; LFMatchmaking.makeOpponent = r => Object.assign(mk(r), { skin: 'classic' }); });
  await sleep(200);
}
// the share of near-white pixels (the robots' suits) in boxes given in fractions of the screen, from a screenshot
// (min: how bright a pixel must be; the loser of a match is lit dimmer, js/present.js, so its suit is a light grey)
async function white(page, boxes, min = 190) {
  const png = (await page.screenshot()).toString('base64');
  return page.evaluate(async ([b64, boxes, min]) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    return boxes.map(([x0, y0, x1, y1]) => {
      const X = Math.round(x0 * c.width), Y = Math.round(y0 * c.height), W = Math.round((x1 - x0) * c.width), H = Math.round((y1 - y0) * c.height);
      const d = x.getImageData(X, Y, W, H).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.min(d[i], d[i + 1], d[i + 2]) > min && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) < 45) n++;
      return +(n / (W * H)).toFixed(3);
    });
  }, [png, boxes, min]);
}
// how much a box of the screen changes between two screenshots (mean difference per channel, 0..255)
async function change(page, box, ms) {
  const a = (await page.screenshot()).toString('base64'); await sleep(ms);
  const b = (await page.screenshot()).toString('base64');
  return page.evaluate(async ([a, b, [x0, y0, x1, y1]]) => {
    const px = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(Math.round(x0 * c.width), Math.round(y0 * c.height), Math.round((x1 - x0) * c.width), Math.round((y1 - y0) * c.height)).data; };
    const A = await px(a), B = await px(b); let s = 0;
    for (let i = 0; i < A.length; i += 4) s += Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]);
    return +(s / (A.length / 4 * 3)).toFixed(2);
  }, [a, b, box]);
}
// the results screen as after a match (nothing saved): o.result, o.cele (yours), o.oppCele
const results = (page, o) => page.evaluate(o => {
  if (o.cele) LFProgress.setCele(o.cele);
  const q = LFProgress.pro, n = LFLabs.of(q.rp).n, opp = Object.assign(LFMatchmaking.makeOpponent(LFProgress.findRequest()), o.oppCele ? { cele: o.oppCele } : {});
  const d = o.result === 'win' ? 30 : o.result === 'loss' ? -30 : 0, c = o.result === 'win' ? 30 : o.result === 'loss' ? 10 : 15;
  LFUI.results.show({ id: 'test', t: Date.now(), result: o.result, abandoned: !!o.abandoned, opp,
    rp: { before: q.rp, after: q.rp + d, delta: d }, coins: { earned: c, promo: 0, after: q.coins + c }, promoted: [], reached: [], lab: { before: n, after: n } });
}, o);
const resState = page => page.evaluate(() => {
  const r = document.getElementById('res'); if (!r) return null;
  const vis = s => { const e = r.querySelector(s); return !!(e && e.offsetParent && getComputedStyle(e).display !== 'none'); };
  return { three: r.classList.contains('three'), top: r.querySelector('.half.top').classList.contains('you') ? 'you' : 'foe', bot: r.querySelector('.half.bot').classList.contains('you') ? 'you' : 'foe',
    bot1: r.querySelector('.px-word.bot').textContent.trim(), gain: r.querySelector('.who.top .px-gain') ? 'top' : r.querySelector('.who.bot .px-gain') ? 'bot' : '',
    btns: [...r.querySelectorAll('button')].map(b => b.getAttribute('aria-label')), h1: r.querySelector('h1').textContent.trim(), figs: vis('.fig.top .picon') && vis('.fig.bot .picon'),
    rp: r.querySelector('[data-n="rp"]').textContent, co: r.querySelector('[data-n="co"]').textContent };
});
async function done(page) {
  await page.click('#res [data-act="home"]');
  return page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home', null, { timeout: 3000 }).then(() => true).catch(() => false);
}
// the robots' boxes on each screen (fractions of the screen), clear of the names
const VS_BOX = { top: [0.56, 0.13, 0.94, 0.43], bot: [0.06, 0.61, 0.46, 0.89] };
const CELES = ['flex', 'wiggle', 'dance', 'gangnam', 'yuh', 'floss', 'goggles', 'sixseven', 'shuffle', 'moonwalk', 'robot', 'aura', 'tubeman', 'kicks', 'fistpump', 'leap', 'cheerup', 'wave', 'crossed', 'dab', 'shh', 'nap', 'cold', 'airspin', 'backflip', 'bow'];   // LF_CONFIG.celebrations, in order
const RES_BOX = { top: [0.55, 0.13, 0.97, 0.43], bot: [0.06, 0.53, 0.44, 0.81] };

// ---- 1. the robot itself: its skeleton and every move ----
{
  const { page, context, errors } = await open();
  const m = await page.evaluate(async () => {
    const A = LFAvatar, R = LFRig, GL = R.AT.L.grip, GR = R.AT.R.grip;
    let loaded = false; try { await A.load(); loaded = true; } catch (e) {}
    const moves = {}, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    // a pose's hands (their grips), the balls and heels of its feet, its pelvis and ankles, where the rig puts them
    const look = p => { const S = R.solve(p), at = (j, q) => R.place(S, j, q);
      return { S, hl: at('handL', GL), hr: at('handR', GR), toes: [at('footL', R.AT.L.ball), at('footR', R.AT.R.ball)], heels: [at('footL', R.AT.L.heel), at('footR', R.AT.R.heel)], ank: [at('footL', R.AT.L.ankle), at('footR', R.AT.R.ankle)], hips: at('pelvis', R.AT.pelvis) }; };
    // how far a planted foot slid since the last look: where it touches, at its heel or its ball
    const slid = (a, b) => [0, 1].reduce((s, i) => { const d = ['toes', 'heels'].filter(e => a[e][i][2] < 0.15 && b[e][i][2] < 0.15).map(e => Math.hypot(a[e][i][0] - b[e][i][0], a[e][i][1] - b[e][i][1])); return s + (d.length ? Math.min(...d) : 0); }, 0);
    for (const mv of A.MOVES) {
      let finite = true, low = 99, skate = 0, hands = [99, 0], top = -99, sway = [99, -99], yaw = [99, -99], back = -99, air = 0, lift = 0, last = null;
      for (let t = 0; t <= 8; t += 0.02) {
        const p = A.pose(mv, t), bs = A.bones(p), k = look(p), under = [0, 1].map(i => Math.min(k.toes[i][2], k.heels[i][2]));
        if (!bs.every(Number.isFinite)) finite = false;
        low = Math.min(low, ...under); air = Math.max(air, Math.min(...under)); lift = Math.max(lift, Math.max(...under));
        if (last) skate += slid(last, k);
        last = k;
        const d = dist(k.hl, k.hr); hands = [Math.min(hands[0], d), Math.max(hands[1], d)];
        top = Math.max(top, k.hl[2], k.hr[2]);
        sway = [Math.min(sway[0], k.hips[0]), Math.max(sway[1], k.hips[0])]; yaw = [Math.min(yaw[0], p.yaw || 0), Math.max(yaw[1], p.yaw || 0)];
        // the seat behind the ankles, in the robot's own frame (it faces -Y; undo its turn)
        const c = Math.cos(-(p.yaw || 0)), sn = Math.sin(-(p.yaw || 0)), ly = v => sn * (v[0] - (p.x || 0)) + c * (v[1] - (p.y || 0));
        back = Math.max(back, ly(k.hips) - (ly(k.ank[0]) + ly(k.ank[1])) / 2);
      }
      const r = v => Math.round(v * 100) / 100;
      moves[mv] = { finite, low: r(low), skate: r(skate), hands: hands.map(r), top: r(top), sway: r(sway[1] - sway[0]), yaw: r(yaw[1] - yaw[0]), back: r(back), air: r(air), lift: r(lift) };
    }
    // the rig in its rest pose (its own middle on the model's) leaves every joint where the model has it
    const rest = R.solve({ x: R.MID[0], y: R.MID[1] }), restOff = Math.max(...R.JOINTS.slice(0, R.NB).map((j, i) => dist(rest.x[i], j.at)));
    // the Gangnam Style dance (motion capture, js/dances.js): played right through, and round its loop
    const G = LF_DANCES.gangnam, len = G.n / G.fps, steps = [];
    let gj = 0, gl = null, gskate = 0;
    for (let t = 0; t <= len * 2 + 1; t += 1 / 60) {
      const k = look(A.pose('gangnam', t)), pts = q => [q.hl, q.hr, ...q.toes];
      if (gl) { steps.push(pts(k).map((q, i) => dist(q, pts(gl)[i]))); gskate += slid(gl, k); }
      gl = k;
    }
    // a pop: one step far longer than the steps either side of it (a quick move has long steps all along)
    for (let i = 1; i + 1 < steps.length; i++) for (let k = 0; k < 4; k++) gj = Math.max(gj, steps[i][k] - Math.max(steps[i - 1][k], steps[i + 1][k]));
    // the horse ride (1-4 s): the right fist above the left one and over on its left side (the robot's own frame)
    let on = 0, all = 0;
    for (let t = 1; t < 4; t += 0.05) {
      const p = A.pose('gangnam', t), k = look(p), c = Math.cos(p.yaw || 0), sn = Math.sin(p.yaw || 0), lx = v => c * v[0] + sn * v[1];
      all++; if (k.hr[2] > k.hl[2] - 0.5 && lx(k.hr) > lx(k.hl) - 6) on++;
    }
    const gangnam = { frames: G.n, fps: G.fps, len: Math.round(len * 10) / 10, jump: Math.round(gj * 100) / 100, skate: Math.round(gskate * 100) / 100, stack: Math.round(on / all * 100) / 100 };
    // how far a finger's own joints have turned (degrees)
    const curl = (mv, t, joint, of = 'hand') => { const S = R.solve(A.pose(mv, t)), a = S.q[R.IX[joint]], b = S.q[R.IX[of + joint.slice(-1)]]; return Math.round(2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))) * 180 / Math.PI); };
    const glove = { clap: curl('clap', 2, 'ftipL'), point: curl('point', 1, 'itipR'), bent: curl('point', 1, 'itipR', 'index'), out: A.pose('point', 1).rix, fists: curl('fists', 1, 'ftipL') };
    return { ok: A.ok, loaded, bones: R.JOINTS.slice(0, R.NB).map(b => b.name), cele: A.CELEBRATIONS.map(c => c.id), moves, gangnam, glove, restOff };
  });
  const per = k => Object.fromEntries(Object.entries(m.moves).map(([n, v]) => [n, v[k]]));
  check('with ?av the avatar is on and its mesh unpacks', m.ok && m.loaded);
  check('the standard skeleton (js/rig.js): pelvis, spine, chest, neck, head; collar bones, shoulders, arms, cuffs and gloves with fingers; hips, legs, feet and toes',
    m.bones.length === 37 && ['pelvis', 'spine', 'chest', 'neck', 'head', ...['clav', 'shoulder', 'upper', 'fore', 'cuff', 'hand', 'fing', 'ftip', 'index', 'itip', 'thumb', 'hip', 'thigh', 'shin', 'foot', 'toe'].flatMap(b => [b + 'L', b + 'R'])].every(b => m.bones.includes(b)), m.bones.join());
  check('the fingers move: opened out to clap, a finger straight out to point on the versus screen, tight fists in a guard (the model\'s own hands are half closed)', m.glove.clap > 70 && m.glove.point > 50 && m.glove.bent < 3 && m.glove.out > 0.95 && m.glove.fists < 60, m.glove);
  check('twenty-six celebrations to choose from', m.cele.join() === CELES.join(), m.cele.join());
  const cel = await page.evaluate(() => LFAvatar.CELEBRATIONS.map(c => { const d = LFAnim.get(c.id), v = LFPresent.VICTORIES[c.id]; return { id: c.id, loop: !!d.loop, tag: d.tags.includes('celebrate'), freeze: v ? v.freeze : -1, len: d.len }; }));
  check('...each one a clip that goes on for as long as the results stay up, with its own shot and a moment of it to freeze on', cel.every(c => c.loop && c.tag && c.freeze > 0.5 && c.freeze < c.len), cel);
  check('the moves: the celebrations, the versus intro moves and the applause', ['flex', 'wiggle', 'dance', 'gangnam', 'clap', 'fists', 'point', 'idle'].every(k => m.moves[k]), Object.keys(m.moves).join());
  check('every move is finite all the way through', Object.values(m.moves).every(v => v.finite));
  check('its middle on the model\'s, every joint is within a step of where the model was made with it', m.restOff < 3.2, m.restOff.toFixed(3));
  check('no foot ever goes through the floor', Object.values(m.moves).every(v => v.low > -0.15), per('low'));
  check('feet never slide along the floor (they lift to move): under 3 units in 8 seconds of any move', Object.entries(m.moves).every(([n, v]) => ['walk', 'shuffle', 'moonwalk', 'smoothGlide'].includes(n) || v.skate < 1.6), per('skate'))   // (the shuffle and the moonwalk glide, a hair off the floor: that is the dance. walk is on the spot: its floor goes by; tests/animation.test.mjs walks it along)
 ;
  check('the applause: the hands meet and part again', m.moves.clap.hands[0] < 6 && m.moves.clap.hands[1] > 9, m.moves.clap.hands);
  check('the flex raises both fists to about head height', m.moves.flex.top > 30, m.moves.flex.top);
  check('the wiggle sticks its seat out behind its feet', m.moves.wiggle.back > m.moves.idle.back + 2, { wiggle: m.moves.wiggle.back, idle: m.moves.idle.back });
  check('the dance sways from side to side, and jumps to spin round', m.moves.dance.sway > 1.5 && m.moves.dance.yaw > 6 && m.moves.dance.air > 2, { sway: m.moves.dance.sway, yaw: m.moves.dance.yaw, air: m.moves.dance.air });
  const gm = m.moves.gangnam, gn = m.gangnam;
  check('Gangnam is the motion capture: about 12 seconds at 30 frames a second, then round again', gn.frames > 300 && gn.fps === 30 && gn.len > 11 && gn.len < 13, gn);
  check('...the horse ride: hands together in front, knees up high', gm.hands[0] < 6 && gm.lift > 1.5, { hands: gm.hands, lift: gm.lift });
  check('...its wrists crossed, the right fist on top of the left (most of the ride)', gn.stack > 0.7, gn.stack);
  check('...the lasso: a hand up by its head', gm.top > 28, gm.top);
  check('...it steps sideways, and stays near its spot', m.moves.gangnam.sway > 3 && m.moves.gangnam.sway < 12, gm.sway);
  check('...no pops anywhere, the loop included (no hand or foot jumps in one 1/60 s step), and its feet stay planted', gn.jump < 1 && gn.skate < 1, gn);
  const opps = await page.evaluate(() => Array.from({ length: 30 }, () => LFMatchmaking.makeOpponent(LFProgress.findRequest()).cele));
  check('AI opponents come with a celebration of their own', opps.every(c => CELES.includes(c)) && new Set(opps).size > 1, [...new Set(opps)].join());
  check('no page errors (the robot)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. the versus close-ups and the split results ----
{
  const { page, context, errors } = await open();
  await page.evaluate(() => LFUI.match.preview());
  await page.waitForSelector('#vs');
  await sleep(1500);
  const vs = await page.evaluate(() => ({ three: document.getElementById('vs').classList.contains('three'), canvas: !!document.querySelector('#vs .vs3d').offsetParent }));
  const vw = await white(page, [VS_BOX.top, VS_BOX.bot]);
  check('versus: a robot on each stage', vs.three && vs.canvas && vw[0] > 0.04 && vw[1] > 0.04, { vs, white: vw });
  await shot(page, 'av1-versus');
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 5000 });
  check('the versus preview closes on its own', true);

  await results(page, { result: 'win', cele: 'dance' });
  await page.waitForSelector('#res'); await sleep(1200);
  let r = await resState(page), w = [(await white(page, [RES_BOX.top]))[0], (await white(page, [RES_BOX.bot], 150))[0]];
  check('a win: you on top, VICTORY and what you got beside you, DEFEAT beside them', r.three && r.top === 'you' && r.bot === 'foe' && r.gain === 'top' && r.h1 === 'VICTORY' && r.bot1 === 'DEFEAT', r);
  check('...your robot celebrating on top, theirs below acting out its defeat (lit dimmer)', w[0] > 0.04 && w[1] > 0.04, w);
  check('...and two buttons: Fight again, Okay', r.btns.join() === 'Fight again,Okay', r.btns.join());
  await shot(page, 'av2-results-win');
  await page.evaluate(() => LFUI.results.skip());
  r = await resState(page);
  check('the counting ends at what you got', r.rp === '+30' && r.co === '30', { rp: r.rp, co: r.co });
  check('Okay goes home', await done(page));

  await results(page, { result: 'loss', oppCele: 'wiggle' });
  await page.waitForSelector('#res'); await sleep(1200);
  r = await resState(page); w = [(await white(page, [RES_BOX.top], 150))[0], (await white(page, [RES_BOX.bot]))[0]];
  check('a loss: you are still on top, DEFEAT and what you got beside you, VICTORY beside them', r.three && r.top === 'you' && r.bot === 'foe' && r.gain === 'top' && r.h1 === 'DEFEAT' && r.bot1 === 'VICTORY', r);
  check('...both robots drawn', w[0] > 0.03 && w[1] > 0.04, w);
  await shot(page, 'av3-results-loss');
  check('Okay goes home (loss)', await done(page));

  await results(page, { result: 'draw' });
  await page.waitForSelector('#res'); await sleep(1200);
  r = await resState(page); w = await white(page, [RES_BOX.top, RES_BOX.bot]);
  check('a draw: you on top, DRAW beside both, both applauding', r.three && r.top === 'you' && r.bot === 'foe' && r.gain === 'top' && r.h1 === 'DRAW' && r.bot1 === 'DRAW' && w[0] > 0.04 && w[1] > 0.04, { r, w });
  await shot(page, 'av4-results-draw');
  check('Okay goes home (draw)', await done(page));

  await results(page, { result: 'loss', abandoned: true });
  await page.waitForSelector('#res'); await sleep(400);
  r = await resState(page);
  check('a match you left: no robots, each half shows its player\'s icon, and the note', !r.three && r.figs && await page.evaluate(() => /counted as a defeat/.test(document.querySelector('#res .note').textContent)), r);
  check('Okay goes home (left early)', await done(page));
  check('no page errors (versus and results)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 3. in motion: the winner keeps celebrating until you go on ----
{
  const { page, context, errors } = await open({ motion: true });
  await page.evaluate(() => { LFUI.credits.off = true; });   // (the credits that rain over the robots: tests/credits-fall.test.mjs)
  await results(page, { result: 'win', cele: 'flex' });
  await page.waitForSelector('#res'); await sleep(2500);
  const moving = await change(page, RES_BOX.top, 450);
  check('the winner\'s robot keeps moving', moving > 1.5, moving);
  await sleep(2000);
  const still = await page.evaluate(() => document.getElementById('res') && !!document.querySelector('#res [data-act="home"]'));
  check('the results stay until you tap a button', still);
  check('Okay goes home (in motion)', await done(page));
  await results(page, { result: 'win', cele: 'gangnam' });
  await page.waitForSelector('#res'); await sleep(2500);
  const gmv = await change(page, RES_BOX.top, 450), gw = await white(page, [RES_BOX.top]);
  check('a Gangnam winner dances on top, never still', gmv > 1.5 && gw[0] > 0.04, { moving: gmv, white: gw });
  await shot(page, 'av7-results-gangnam');
  check('Okay goes home (Gangnam)', await done(page));
  await results(page, { result: 'win', cele: 'leap' });
  await page.waitForSelector('#res'); await sleep(2500);
  const lmv = []; for (let i = 0; i < 3; i++) lmv.push(await change(page, RES_BOX.top, 500));
  check('a Jump winner goes on jumping on top', Math.max(...lmv) > 1.5, lmv);
  await shot(page, 'av8-results-leap');
  check('Okay goes home (Jump)', await done(page));
  check('no page errors (in motion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. choosing your celebration on the profile ----
{
  const { page, context, errors } = await open();
  check('a new profile celebrates with Flex', await page.evaluate(() => LFProgress.pro.cele) === 'flex');
  await page.evaluate(() => { LFLooks.all(LFProgress.pro); LFUI.profile.open(); });
  await page.waitForSelector('.pf-cele'); await page.evaluate(() => document.querySelector('.pf-cele').scrollIntoView({ block: 'center' })); await sleep(900);
  const pk = await page.evaluate(() => ({ btns: [...document.querySelectorAll('.pf-cele [data-cele]')].map(b => b.textContent.trim() + ':' + b.getAttribute('aria-checked')), role: document.querySelector('.pf-cele .pf-cl').getAttribute('role'), box: (r => [r.left / innerWidth, r.top / innerHeight, r.right / innerWidth, r.bottom / innerHeight])(document.querySelector('.pf-cele .pf-av').getBoundingClientRect()) }));
  check('the profile lists them all, Flex chosen', pk.btns.join() === 'Flex:true,Wiggle:false,Dance:false,Gangnam:false,YUH:false,Floss:false,Goggles:false,6 7:false,Shuffle:false,Moonwalk:false,Robot:false,Aura:false,Tube Man:false,Kicks:false,Fist pump:false,Jump:false,Hooray:false,Wave:false,Crossed:false,Dab:false,Shh:false,Nap Time:false,Ice Cold:false,Air Spin:false,Backflip:false,Bow:false' && pk.role === 'radiogroup', pk.btns.join());
  const fit = await page.evaluate(() => [...document.querySelectorAll('.pf-cele [data-cele]')].map(b => { const s = b.querySelector('span'), r = document.createRange(); r.selectNodeContents(s); return { id: b.dataset.cele, icon: !!b.querySelector('svg'), lines: r.getClientRects().length, over: Math.round(r.getBoundingClientRect().width - b.clientWidth) }; }));
  check('...each with an icon and its name on one line inside its button', fit.every(f => f.icon && f.lines === 1 && f.over <= 0), fit);
  const b = pk.box, mid = [b[0] + (b[2] - b[0]) * 0.3, b[1] + (b[3] - b[1]) * 0.15, b[0] + (b[2] - b[0]) * 0.7, b[1] + (b[3] - b[1]) * 0.9];
  const pw = await white(page, [mid]);
  check('...with your robot doing it', pw[0] > 0.05, pw);
  await shot(page, 'av5-profile');
  await page.click('.pf-cele [data-cele="wiggle"]');
  const after = await page.evaluate(() => ({ cele: LFProgress.pro.cele, checked: [...document.querySelectorAll('.pf-cele [data-cele]')].map(b => b.getAttribute('aria-checked')).join() }));
  check('tapping Wiggle chooses it', after.cele === 'wiggle' && after.checked === CELES.map(c => c === 'wiggle').join(), after);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('...and it is saved', await page.evaluate(() => LFProgress.pro.cele) === 'wiggle');
  await page.evaluate(() => { LFProgress.pro.cele = 'nosuchdance'; LFProgress.save(); });
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('a celebration that does not exist falls back to Flex', await page.evaluate(() => LFProgress.pro.cele) === 'flex');
  check('no page errors (profile)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 5. without WebGL, and in test browsers without ?av: the screens still work, with the players' icons ----
for (const [label, opts] of [['without WebGL', { noGL: true }], ['without ?av', { q: '' }]]) {
  const { page, context, errors } = await open(opts);
  const ok = await page.evaluate(() => LFAvatar.ok);
  await page.evaluate(() => LFUI.match.preview());
  await page.waitForSelector('#vs'); await sleep(300);
  const vs = await page.evaluate(() => ({ three: document.getElementById('vs').classList.contains('three'), icons: [...document.querySelectorAll('#vs .who .picon.lg')].filter(e => e.offsetParent && getComputedStyle(e).display !== 'none').length }));
  check(`${label}: the versus screen shows both players' icons`, !vs.three && vs.icons === 2, vs);
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 5000 });
  await results(page, { result: 'win' });
  await page.waitForSelector('#res'); await sleep(300);
  const r = await resState(page);
  check(`${label}: the results split the same way, with icons instead of robots`, !r.three && r.figs && r.top === 'you' && r.btns.join() === 'Fight again,Okay', r);
  if (label === 'without ?av') check('test browsers skip the robots unless asked (?av)', ok === false);
  await shot(page, 'av6-results-' + (opts.noGL ? 'nogl' : 'noav'));
  check(`${label}: Okay goes home`, await done(page));
  await page.evaluate(() => LFUI.profile.open()); await sleep(300);
  check(`${label}: the profile has no celebration picker`, await page.evaluate(() => !document.querySelector('.pf-cele')));
  check(`no page errors (${label})`, errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
