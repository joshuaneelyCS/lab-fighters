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
  const d = o.result === 'win' ? 30 : o.result === 'loss' ? -15 : 0, c = o.result === 'win' ? 30 : o.result === 'loss' ? 10 : 15;
  LFUI.results.show({ id: 'test', t: Date.now(), result: o.result, abandoned: !!o.abandoned, opp,
    rp: { before: q.rp, after: q.rp + d, delta: d }, coins: { earned: c, promo: 0, after: q.coins + c }, promoted: [], reached: [], lab: { before: n, after: n } });
}, o);
const resState = page => page.evaluate(() => {
  const r = document.getElementById('res'); if (!r) return null;
  const vis = s => { const e = r.querySelector(s); return !!(e && e.offsetParent && getComputedStyle(e).display !== 'none'); };
  return { three: r.classList.contains('three'), top: r.querySelector('.half.top').classList.contains('you') ? 'you' : 'foe', bot: r.querySelector('.half.bot').classList.contains('you') ? 'you' : 'foe',
    wtag: r.querySelector('.who.top .wtag') ? 'top' : r.querySelector('.who.bot .wtag') ? 'bot' : '', gain: r.querySelector('.who.top .gain') ? 'top' : r.querySelector('.who.bot .gain') ? 'bot' : '',
    btns: [...r.querySelectorAll('button')].map(b => b.textContent.trim()), h1: r.querySelector('h1').textContent, figs: vis('.fig.top .picon') && vis('.fig.bot .picon'),
    rp: r.querySelector('[data-n="rp"]').textContent, co: r.querySelector('[data-n="co"]').textContent };
});
async function done(page) {
  await page.click('#res [data-act="home"]');
  return page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home', null, { timeout: 3000 }).then(() => true).catch(() => false);
}
// the robots' boxes on each screen (fractions of the screen), clear of the names
const VS_BOX = { top: [0.6, 0.12, 0.92, 0.42], bot: [0.1, 0.62, 0.45, 0.92] };
const RES_BOX = { top: [0.45, 0.12, 0.85, 0.42], bot: [0.1, 0.66, 0.48, 0.85] };

// ---- 1. the robot itself: its skeleton and every move ----
{
  const { page, context, errors } = await open();
  const m = await page.evaluate(async () => {
    const A = LFAvatar, M = LUMENBOT.meta, J = M.joints, B = M.bones, BI = {};
    B.forEach((b, i) => { BI[b.name] = i; });
    let loaded = false; try { await A.load(); loaded = true; } catch (e) {}
    // a joint carried by a bone's matrix (column-major 4x4)
    const at = (bs, name, p) => { const o = BI[name] * 16; return [0, 1, 2].map(r => bs[o + r] * p[0] + bs[o + 4 + r] * p[1] + bs[o + 8 + r] * p[2] + bs[o + 12 + r]); };
    const moves = {}, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const CX = J.pelvis[0], CY = J.pelvis[1];   // the robot stands with the middle of its feet at the origin
    for (const mv of A.MOVES) {
      let finite = true, low = 99, skate = 0, prev = null, hands = [99, 0], top = -99, sway = [99, -99], yaw = [99, -99], back = -99, air = 0, lift = 0, jump = 0, last = null;
      for (let t = 0; t <= 8; t += 0.02) {
        const p = A.pose(mv, t), bs = A.bones(p);
        if (!bs.every(Number.isFinite)) finite = false;
        const toes = [at(bs, 'foot.L', J.toeL), at(bs, 'foot.R', J.toeR)], ank = [at(bs, 'foot.L', J.ankleL), at(bs, 'foot.R', J.ankleR)];
        low = Math.min(low, toes[0][2], toes[1][2]);
        air = Math.max(air, Math.min(toes[0][2], toes[1][2]) - J.toeL[2]);   // both feet off the floor
        lift = Math.max(lift, Math.max(toes[0][2], toes[1][2]) - J.toeL[2]);  // either foot
        // a foot sliding: moving sideways while it is down on the floor
        if (prev) for (let i = 0; i < 2; i++) if (toes[i][2] < J.toeL[2] + 0.12 && prev[i][2] < J.toeL[2] + 0.12) skate += Math.hypot(toes[i][0] - prev[i][0], toes[i][1] - prev[i][1]);
        prev = toes;
        const hl = at(bs, 'fore.L', J.handL), hr = at(bs, 'fore.R', J.handR), d = dist(hl, hr);
        // the most any hand or foot moves in one step (a pop, as where a loop starts again)
        const pts = [hl, hr, ...toes];
        if (last) jump = Math.max(jump, ...pts.map((q, i) => dist(q, last[i])));
        last = pts;
        hands = [Math.min(hands[0], d), Math.max(hands[1], d)];
        top = Math.max(top, hl[2], hr[2]);
        const pl = at(bs, 'pelvis', [CX, CY, 9]);
        sway = [Math.min(sway[0], pl[0]), Math.max(sway[1], pl[0])]; yaw = [Math.min(yaw[0], p.yaw || 0), Math.max(yaw[1], p.yaw || 0)];
        // the seat behind the ankles, in the robot's own frame (it faces -Y; undo its turn)
        const c = Math.cos(-(p.yaw || 0)), sn = Math.sin(-(p.yaw || 0)), ly = v => sn * (v[0] - (p.x || 0)) + c * (v[1] - (p.y || 0));
        back = Math.max(back, ly(pl) - (ly(ank[0]) + ly(ank[1])) / 2);
      }
      const r = v => Math.round(v * 100) / 100;
      moves[mv] = { finite, low: r(low), skate: r(skate), hands: hands.map(r), top: r(top), sway: r(sway[1] - sway[0]), yaw: r(yaw[1] - yaw[0]), back: r(back), air: r(air), lift: r(lift), jump: r(jump) };
    }
    const rh = at(A.bones(A.DEF), 'fore.L', J.handL);
    // the Gangnam Style dance (motion capture, js/dances.js): played right through, and round its loop
    const G = LF_DANCES.gangnam, len = G.n / G.fps;
    let gj = 0, gl = null, gskate = 0, gprev = null, steps = [];
    for (let t = 0; t <= len * 2 + 1; t += 1 / 60) {
      const bs = A.bones(A.pose('gangnam', t)), toes = [at(bs, 'foot.L', J.toeL), at(bs, 'foot.R', J.toeR)], pts = [at(bs, 'fore.L', J.handL), at(bs, 'fore.R', J.handR), ...toes];
      if (gl) steps.push(pts.map((q, i) => dist(q, gl[i])));
      if (gprev) for (let i = 0; i < 2; i++) if (toes[i][2] < J.toeL[2] + 0.12 && gprev[i][2] < J.toeL[2] + 0.12) gskate += Math.hypot(toes[i][0] - gprev[i][0], toes[i][1] - gprev[i][1]);
      gl = pts; gprev = toes;
    }
    // a pop: one step far longer than the steps either side of it (a quick move has long steps all along)
    for (let i = 1; i + 1 < steps.length; i++) for (let k = 0; k < 4; k++) gj = Math.max(gj, steps[i][k] - Math.max(steps[i - 1][k], steps[i + 1][k]));
    // the horse ride (1-4 s): the right fist above the left one and over on its left side (the robot's own frame)
    let on = 0, all = 0;
    for (let t = 1; t < 4; t += 0.05) {
      const p = A.pose('gangnam', t), bs = A.bones(p), hl = at(bs, 'fore.L', J.handL), hr = at(bs, 'fore.R', J.handR);
      const c = Math.cos(p.yaw || 0), sn = Math.sin(p.yaw || 0), lx = v => c * v[0] + sn * v[1];
      all++; if (hr[2] > hl[2] + 0.5 && lx(hr) > lx(hl) - 1) on++;
    }
    const gangnam = { frames: G.n, fps: G.fps, len: Math.round(len * 10) / 10, jump: Math.round(gj * 100) / 100, skate: Math.round(gskate * 100) / 100, stack: Math.round(on / all * 100) / 100 };
    // a finger's tip carried by its own bones, against the same point carried rigidly by the forearm
    const curl = (mv, t, side, bone) => { const bs = A.bones(A.pose(mv, t)), h = M.hand[side], q = h.pip.map((v, i) => 2 * v - h.mcp[i]); return dist(at(bs, bone + '.' + side, q), at(bs, 'fore.' + side, q)); };
    const glove = { clap: Math.round(curl('clap', 2, 'L', 'ftip') * 100) / 100, point: Math.round(curl('point', 1, 'R', 'itip') * 100) / 100, fists: Math.round(curl('fists', 1, 'L', 'ftip') * 100) / 100 };
    return { ok: A.ok, loaded, bones: B.map(b => b.name), cele: A.CELEBRATIONS.map(c => c.id), moves, gangnam, glove, restHand: dist(rh, [J.handL[0] - CX, J.handL[1] - CY, J.handL[2]]), toe: J.toeL[2] };
  });
  const per = k => Object.fromEntries(Object.entries(m.moves).map(([n, v]) => [n, v[k]]));
  check('with ?av the avatar is on and its mesh unpacks', m.ok && m.loaded);
  check('a 25-bone skeleton: pelvis, chest, head, both arms, legs and feet, and in each glove a wrist, fingers, index and thumb',
    m.bones.join() === 'pelvis,chest,head,upper.L,fore.L,upper.R,fore.R,thigh.L,shin.L,foot.L,thigh.R,shin.R,foot.R,' +
      'hand.L,fing.L,ftip.L,index.L,itip.L,thumb.L,hand.R,fing.R,ftip.R,index.R,itip.R,thumb.R', m.bones.join());
  check('the fingers move: open to clap, a finger pointed on the versus screen, tight fists in a guard', m.glove.clap > 1 && m.glove.point > 1.5 && m.glove.fists < m.glove.clap, m.glove);
  check('four celebrations to choose from: Flex, Wiggle, Dance, Gangnam', m.cele.join() === 'flex,wiggle,dance,gangnam', m.cele.join());
  check('the moves: the celebrations, the versus intro moves and the applause', ['flex', 'wiggle', 'dance', 'gangnam', 'clap', 'fists', 'point', 'idle'].every(k => m.moves[k]), Object.keys(m.moves).join());
  check('every move is finite all the way through', Object.values(m.moves).every(v => v.finite));
  check('at rest the IK puts the hand exactly where the model has it', m.restHand < 0.05, m.restHand.toFixed(3));
  check('no foot ever goes through the floor', Object.values(m.moves).every(v => v.low > m.toe - 0.1), per('low'));
  check('feet never slide along the floor (they lift to move): under 3 units in 8 seconds of any move', Object.values(m.moves).every(v => v.skate < 3), per('skate'));
  check('the applause: the hands meet and part again', m.moves.clap.hands[0] < 6 && m.moves.clap.hands[1] > 9, m.moves.clap.hands);
  check('the flex raises both fists to about head height', m.moves.flex.top > 30, m.moves.flex.top);
  check('the wiggle sticks its seat out behind its feet', m.moves.wiggle.back > 1.2, per('back'));
  check('the dance sways from side to side, and jumps to spin round', m.moves.dance.sway > 1.5 && m.moves.dance.yaw > 6 && m.moves.dance.air > 2, { sway: m.moves.dance.sway, yaw: m.moves.dance.yaw, air: m.moves.dance.air });
  const gm = m.moves.gangnam, gn = m.gangnam;
  check('Gangnam is the motion capture: about 12 seconds at 30 frames a second, then round again', gn.frames > 300 && gn.fps === 30 && gn.len > 11 && gn.len < 13, gn);
  check('...the horse ride: hands together in front, knees up high', gm.hands[0] < 6 && gm.lift > 1.5, { hands: gm.hands, lift: gm.lift });
  check('...its wrists crossed, the right fist on top of the left (most of the ride)', gn.stack > 0.7, gn.stack);
  check('...the lasso: a hand up by its head', gm.top > 28, gm.top);
  check('...it steps sideways, and stays near its spot', m.moves.gangnam.sway > 3 && m.moves.gangnam.sway < 12, gm.sway);
  check('...no pops anywhere, the loop included (no hand or foot jumps in one 1/60 s step), and its feet stay planted', gn.jump < 0.3 && gn.skate < 3 * gn.len * 2 / 8, gn);
  const opps = await page.evaluate(() => Array.from({ length: 30 }, () => LFMatchmaking.makeOpponent(LFProgress.findRequest()).cele));
  check('AI opponents come with a celebration of their own', opps.every(c => ['flex', 'wiggle', 'dance', 'gangnam'].includes(c)) && new Set(opps).size > 1, [...new Set(opps)].join());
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
  check('versus: a robot close-up in each half (theirs on top, yours below)', vs.three && vs.canvas && vw[0] > 0.04 && vw[1] > 0.04, { vs, white: vw });
  await shot(page, 'av1-versus');
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 5000 });
  check('the versus preview closes on its own', true);

  await results(page, { result: 'win', cele: 'dance' });
  await page.waitForSelector('#res'); await sleep(1200);
  let r = await resState(page), w = [(await white(page, [RES_BOX.top]))[0], (await white(page, [RES_BOX.bot], 150))[0]];
  check('a win: your half on top, with the WINNER ribbon and what you got', r.three && r.top === 'you' && r.bot === 'foe' && r.wtag === 'top' && r.gain === 'top' && r.h1 === 'VICTORY', r);
  check('...your robot celebrating on top, theirs below acting out its defeat (lit dimmer)', w[0] > 0.04 && w[1] > 0.04, w);
  check('...and one button: Done', r.btns.join() === 'DONE', r.btns.join());
  await shot(page, 'av2-results-win');
  await page.evaluate(() => LFUI.results.skip());
  r = await resState(page);
  check('the counting ends at what you got', r.rp === '+30' && r.co === '+30', { rp: r.rp, co: r.co });
  check('Done goes home', await done(page));

  await results(page, { result: 'loss', oppCele: 'wiggle' });
  await page.waitForSelector('#res'); await sleep(1200);
  r = await resState(page); w = [(await white(page, [RES_BOX.top]))[0], (await white(page, [RES_BOX.bot], 150))[0]];
  check('a loss: their half on top with the ribbon, yours below with what you got', r.three && r.top === 'foe' && r.bot === 'you' && r.wtag === 'top' && r.gain === 'bot' && r.h1 === 'DEFEAT', r);
  check('...both robots drawn', w[0] > 0.03 && w[1] > 0.04, w);
  await shot(page, 'av3-results-loss');
  check('Done goes home (loss)', await done(page));

  await results(page, { result: 'draw' });
  await page.waitForSelector('#res'); await sleep(1200);
  r = await resState(page); w = await white(page, [RES_BOX.top, RES_BOX.bot]);
  check('a draw: no ribbon, theirs on top as on the versus screen, both applauding', r.three && r.top === 'foe' && r.bot === 'you' && r.wtag === '' && r.gain === 'bot' && r.h1 === 'DRAW' && w[0] > 0.04 && w[1] > 0.04, { r, w });
  await shot(page, 'av4-results-draw');
  check('Done goes home (draw)', await done(page));

  await results(page, { result: 'loss', abandoned: true });
  await page.waitForSelector('#res'); await sleep(400);
  r = await resState(page);
  check('a match you left: no robots, each half shows its player\'s icon, and the note', !r.three && r.figs && await page.evaluate(() => /counted as a defeat/.test(document.querySelector('#res .note').textContent)), r);
  check('Done goes home (left early)', await done(page));
  check('no page errors (versus and results)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 3. in motion: the winner keeps celebrating until Done ----
{
  const { page, context, errors } = await open({ motion: true });
  await results(page, { result: 'win', cele: 'flex' });
  await page.waitForSelector('#res'); await sleep(2500);
  const moving = await change(page, RES_BOX.top, 450);
  check('the winner\'s robot keeps moving', moving > 1.5, moving);
  await sleep(2000);
  const still = await page.evaluate(() => document.getElementById('res') && !!document.querySelector('#res [data-act="home"]'));
  check('the results stay until you tap Done', still);
  check('Done goes home (in motion)', await done(page));
  await results(page, { result: 'win', cele: 'gangnam' });
  await page.waitForSelector('#res'); await sleep(2500);
  const gmv = await change(page, RES_BOX.top, 450), gw = await white(page, [RES_BOX.top]);
  check('a Gangnam winner dances on top, never still', gmv > 1.5 && gw[0] > 0.04, { moving: gmv, white: gw });
  await shot(page, 'av7-results-gangnam');
  check('Done goes home (Gangnam)', await done(page));
  check('no page errors (in motion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. choosing your celebration on the profile ----
{
  const { page, context, errors } = await open();
  check('a new profile celebrates with Flex', await page.evaluate(() => LFProgress.pro.cele) === 'flex');
  await page.evaluate(() => LFUI.profile.open());
  await page.waitForSelector('.pf-cele'); await page.evaluate(() => document.querySelector('.pf-cele').scrollIntoView({ block: 'center' })); await sleep(900);
  const pk = await page.evaluate(() => ({ btns: [...document.querySelectorAll('.pf-cele [data-cele]')].map(b => b.textContent.trim() + ':' + b.getAttribute('aria-checked')), role: document.querySelector('.pf-cele .pf-cl').getAttribute('role'), box: (r => [r.left / innerWidth, r.top / innerHeight, r.right / innerWidth, r.bottom / innerHeight])(document.querySelector('.pf-cele .pf-av').getBoundingClientRect()) }));
  check('the profile lists Flex, Wiggle, Dance and Gangnam, Flex chosen', pk.btns.join() === 'Flex:true,Wiggle:false,Dance:false,Gangnam:false' && pk.role === 'radiogroup', pk.btns.join());
  const b = pk.box, mid = [b[0] + (b[2] - b[0]) * 0.3, b[1] + (b[3] - b[1]) * 0.15, b[0] + (b[2] - b[0]) * 0.7, b[1] + (b[3] - b[1]) * 0.9];
  const pw = await white(page, [mid]);
  check('...with your robot doing it', pw[0] > 0.05, pw);
  await shot(page, 'av5-profile');
  await page.click('.pf-cele [data-cele="wiggle"]');
  const after = await page.evaluate(() => ({ cele: LFProgress.pro.cele, checked: [...document.querySelectorAll('.pf-cele [data-cele]')].map(b => b.getAttribute('aria-checked')).join() }));
  check('tapping Wiggle chooses it', after.cele === 'wiggle' && after.checked === 'false,true,false,false', after);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('...and it is saved', await page.evaluate(() => LFProgress.pro.cele) === 'wiggle');
  await page.evaluate(() => { LFProgress.pro.cele = 'moonwalk'; LFProgress.save(); });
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
  check(`${label}: the results split the same way, with icons instead of robots`, !r.three && r.figs && r.top === 'you' && r.wtag === 'top' && r.btns.join() === 'DONE', r);
  if (label === 'without ?av') check('test browsers skip the robots unless asked (?av)', ok === false);
  await shot(page, 'av6-results-' + (opts.noGL ? 'nogl' : 'noav'));
  check(`${label}: Done goes home`, await done(page));
  await page.evaluate(() => LFUI.profile.open()); await sleep(300);
  check(`${label}: the profile has no celebration picker`, await page.evaluate(() => !document.querySelector('.pf-cele')));
  check(`no page errors (${label})`, errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
