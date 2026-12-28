// Headless checks for the victory cinematics (js/cine.js, the engine; js/cine-wins.js, the nine that come with the game):
// the registry and adding one from outside, the camera keeping the winner in the picture on three phone sizes (never inside
// it, never under the floor), the Punk's hand in front of its guitar's strings and never in it, the flask in the fist, a backflip that keeps to gravity, feet that stay planted as it struts, the clock (the freeze holds the robot still), the hold and
// the way on (tap: to the end; SKIP; NEXT), the sounds in order, the cosmetics (worn, saved, locked), the profile's Victory row
// and its WIN preview, and the match: a ranked knockout plays the winner's film, then the results; not after a draw, a match
// you left, or where the robot can't be drawn.
// Chrome's headless shell, no windows. The robot is drawn in software here, so the page asks for it with ?av.
// Usage: node tests/victory-cinematic.test.mjs [screenshotDir]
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

async function open(o = {}) {
  const context = await browser.newContext({ viewport: o.size || { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (o.q != null ? o.q : '?av'));
  await page.waitForFunction(() => window.LF && LF.G && window.LFCine && window.LFProgress);
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await sleep(200);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
const IDS = ['showoff', 'eureka', 'punk', 'chill', 'superhero', 'smooth', 'overload', 'highlight', 'ninja'];

{
  const { context, page, errors, E } = await open();
  // ---------- 1. the registry ----------
  const reg = await E(() => ({ can: LFCine.can(), list: LFCine.list().map(d => ({ id: d.id, name: d.name, len: d.len, icon: !!d.icon, rarity: d.rarity })),
    cos: LFCine.list().map(d => LFCosmetics.item('victory:' + d.id)).map(i => i && { part: i.part, cat: i.cat, rarity: i.rarity }),
    inLab: LFCosmetics.items().some(i => i.part === 'victory'), extras: LFCosmetics.extras('victory').length }));
  check('the robot can be drawn here, so the films can play', reg.can);
  check('nine films come with the game, each named, timed, with an icon', reg.list.length === 9 && IDS.every(id => reg.list.some(d => d.id === id)) && reg.list.every(d => d.name && d.len > 3 && d.len < 6 && d.icon), reg.list);
  check('each is a cosmetic (victory:<id>) with its rarity, outside the Customize Lab\'s inventory', reg.cos.every(c => c && c.part === 'victory' && c.cat === null) && !reg.inLab && reg.extras === 9, reg.cos);
  const custom = await E(() => {
    LFAvatar.addMove('tstWave', t => ({ ro: 12, ru: 30 + Math.sin(t * 9) * 2 }));
    LFCine.add({ id: 'test-wave', name: 'Test Wave', len: 2, tracks: { act: [[0, 'tstWave']], cam: [[0, { at: 'chest', h: 80 }]] }, beats: [['intro', 0, {}], ['impact', 1, { freeze: 0.4 }], ['finale', 1.8, {}]] });
    const B = LFCine.build(LFCine.get('test-wave')), s = LFCine.sample('test-wave', 1.2);
    let bad = null; try { LFCine.add({ id: 'Bad Id!' }); } catch (e) { bad = e.message; }
    return { has: LFCine.has('test-wave'), keys: Object.fromEntries(Object.entries(B.T).map(([k, v]) => [k, v.length])), story: [B.story(1), B.story(1.2), B.story(1.4), B.story(1.6)], s: !!s, bad };
  });
  check('a new film is just data: added from outside, with its own move, its components laid out into tracks', custom.has && custom.s && custom.keys.time === 2 && custom.keys.ui >= 6 && custom.keys.sfx === 2, custom.keys);
  check('the freeze stops the story clock, then it runs on, coming back up to speed over a quarter of a second', Math.abs(custom.story[1] - custom.story[0]) < 1e-3 && Math.abs(custom.story[2] - custom.story[0]) < 1e-3 && custom.story[3] > custom.story[2] + 0.06 && custom.story[3] < custom.story[2] + 0.12, custom.story);
  check('a bad id is refused', /id/.test(custom.bad || ''), custom.bad);
  check('and taken out again', await E(() => LFCine.remove('test-wave') && !LFCine.has('test-wave') && LFCine.list().length === 9 && !LFCosmetics.item('victory:test-wave')));

  // ---------- 2. the camera: the winner in the picture on three phones, never inside it, never under the floor ----------
  for (const [W, H] of [[390, 844], [375, 667], [430, 932]]) {
    const r = await E(([W, H, IDS]) => {
      const out = [];
      for (const id of IDS) {
        const d = LFCine.get(id), B = LFCine.build(d), free = t => { const K = B.T.cam; let i = 0; while (i + 1 < K.length && K[i + 1][0] <= t) i++; return !!(K[i][1].free || (K[i + 1] && K[i + 1][1].free && t > K[i][0])); };
        for (let t = 0.3; t < d.len + d.wait; t += 0.05) {
          const s = LFCine.sample(id, t, { W, H }), P = s.pts, top = P.top, mid = P.chest, e = s.cam.eye;
          const inRobot = e[2] < 56 && s.eyeR < 20.5, under = e[2] < 1, fov = s.cam.fov < 16 || s.cam.fov > 62;
          const headOut = !free(t) && (!top || top[1] < H * 0.06), midOut = !mid || mid[0] < 0 || mid[0] > W, hold = t >= d.len + 0.55;
          const holdBad = hold && (top[1] < H * 0.06 || P.footL[1] > H * 0.98 || mid[0] < W * 0.25 || mid[0] > W * 0.8);
          if (inRobot || under || fov || headOut || midOut || holdBad) out.push({ id, t: +t.toFixed(2), inRobot, under, fov, headOut, midOut, holdBad, top: top && Math.round(top[1]), mid: mid && Math.round(mid[0]) });
        }
      }
      return out;
    }, [W, H, IDS]);
    check(`${W}x${H}: every frame of all nine keeps the winner's head and middle in the picture, the lens outside the robot and above the floor; the held pose whole, once the camera has eased off to it`, r.length === 0, r.slice(0, 6));
  }

  // ---------- 2b. the camera swoops: never still before the picture is taken, most of the way round the robot, from close to far out ----------
  const fly = await E(() => LFCine.list().map(d => {
    const T = LFCine.build(d).T, f = T.time.findIndex(k => k[1] === 0), F = T.time[f][0], open = T.time[f + 1][0], dt = 1 / 60;
    let turned = 0, still = 0, near = 1e9, far = 0, a = null, up = 0;
    for (let t = 0.3; t < F; t += dt) {
      const c = LFCine.sample(d.id, t).cam, v = c.eye.map((q, i) => q - c.at[i]), D = Math.hypot(...v), h = 2 * D * Math.tan(c.fov * Math.PI / 360), b = {e: c.eye, w: Math.atan2(v[0], -v[1])};
      near = Math.min(near, h); far = Math.max(far, h); up = Math.max(up, Math.abs(c.roll));
      if (a) { const m = Math.hypot(...b.e.map((q, i) => q - a.e[i])) / dt; if (m < 1600) { turned += Math.abs(((b.w - a.w + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (m < 12) still += dt; } }
      a = b;
    }
    // after the picture: the same shot carries on. Frame by frame, how far the camera goes, and the robot's head and middle across the screen
    let hop = 0, slide = 0, eye0 = null, p0 = null; const E0 = LFCine.sample(d.id, open - 0.02).cam, E1 = LFCine.sample(d.id, d.len + d.wait).cam, W = 390;
    for (let t = open - 0.1; t < d.len + d.wait; t += dt) {
      const s = LFCine.sample(d.id, t), p = [s.pts.top, s.pts.chest];
      if (eye0) { hop = Math.max(hop, Math.hypot(...s.cam.eye.map((q, i) => q - eye0[i]))); slide = Math.max(slide, ...p.map((q, i) => Math.hypot(q[0] - p0[i][0], q[1] - p0[i][1]))); }
      eye0 = s.cam.eye; p0 = p;
    }
    const az = c => Math.atan2(c.eye[0] - c.at[0], c.at[1] - c.eye[1]);
    return {id: d.id, turned: Math.round(turned * 57.3), still: +still.toFixed(2), near: Math.round(near), far: Math.round(far), tilt: +up.toFixed(2), cutAfter: T.cam.some(k => k[0] >= F && k[2] === 'cut'), hop: +hop.toFixed(1), slide: Math.round(slide), on: Math.round(Math.abs(az(E1) - az(E0)) * 57.3)};
  }));
  check('every film\'s camera swoops: it never stands still before the picture is taken, turns at least 150 degrees round the robot, and goes from close in to far out, on a tilt', fly.length === 9 && fly.every(f => f.still < 0.05 && f.turned >= 150 && f.far > f.near * 2.2 && f.far >= 120 && f.tilt > 0.12), fly);
  check('after the picture the same shot carries on to the end: no cut, no jump from one frame to the next (camera or robot), and hardly round from where it was taken', fly.every(f => !f.cutAfter && f.hop < 2.5 && f.slide < 30 && f.on <= 20), fly.map(f => [f.id, f.cutAfter, f.hop, f.slide, f.on]));

  // ---------- 2c. the real things in its hands (js/cine-props.js) ----------
  // The Punk's guitar: every point of the strumming glove and arm, the whole film through, against the guitar's own outline (the owner, 2026-12-21: "make sure his
  // hand is strumming in front of the guitar"). In the guitar's own place its strings are at y -0.056 and face -y, z is along the neck, 1 is `size` units.
  const strum = await E(async () => {
    const me = await LFAvatar.mesh(), n = me.verts, q = me.off, M = LUMENBOT.meta, V = new Int16Array(me.buf, q.pos, n * 3), BO = new Uint8Array(me.buf, q.bone, n * 4), W = new Uint8Array(me.buf, q.w, n * 4), IX = LFRig.IX;
    const set = re => new Set(Object.keys(IX).filter(k => re.test(k)).map(k => IX[k])), arm = set(/^(upper|fore|cuff|hand|fing|ftip|index|itip|thumb).*R$/), glove = set(/^(hand|fing|ftip|index|itip|thumb).*R$/), pts = [];
    for (let i = 0; i < n; i++) { const b = [0, 1, 2, 3].map(j => BO[i * 4 + j]), w = [0, 1, 2, 3].map(j => W[i * 4 + j] / 255); let a = 0, g = 0; b.forEach((x, j) => { if (arm.has(x)) a += w[j]; if (glove.has(x)) g += w[j]; }); if (a > 0.6) pts.push({p: [0, 1, 2].map(k => V[i * 3 + k] / 32767 * M.q.h[k] + M.q.c[k]), b, w, g: g > 0.6}); }
    const G = (await LFProps.load(['guitar'])).guitar, dv = new DataView(G.v.buffer, G.v.byteOffset), N = 96, band = Array.from({length: N}, () => [9, -9]), zi = z => Math.floor((z + 1) / 2 * N);      // its outline: from where to where across, all the way along it
    for (let i = 0; i < G.v.length / 14; i++) { const x = dv.getInt16(i * 14, true) / 32767, k = band[zi(dv.getInt16(i * 14 + 4, true) / 32767)]; if (k) { k[0] = Math.min(k[0], x); k[1] = Math.max(k[1], x); } }
    const d = LFCine.get('punk'), g = d.props.find(p => p.kind === 'guitar'), SZ = g.seat.size, front = z => z > 0.02 ? -0.045 : -0.035, over = l => l[2] > -0.95 && l[2] < 0.95 ? Math.min(l[0] - band[zi(l[2])][0], band[zi(l[2])][1] - l[0]) : -1;
    const o = {on: g.on, size: SZ, frames: 0, deep: 0, hidden: 0, strokes: 0, near: 9, far: 0, neck: 0}; let side = 0;
    for (let t = 0.05; t < d.len + d.wait; t += 1 / 30) {
      const s = LFCine.sample('punk', t), Z = LFRig.solve(s.pose), pal = LFRig.palette(Z), m = LFProps.mul(LFRig.matrix(Z, g.on), LFProps.seat(g.seat)), u = m[0] ** 2 + m[1] ** 2 + m[2] ** 2;
      const I = p => { const r = [p[0] - m[12], p[1] - m[13], p[2] - m[14]]; return [0, 4, 8].map(c => (r[0] * m[c] + r[1] * m[c + 1] + r[2] * m[c + 2]) / u); }, eye = I(s.cam.eye); let hid = 0, all = 0;
      for (const v of pts) {
        const l = I(LFRig.skin(pal, v.p, v.b, v.w)), e = over(l); if (e > 0 && l[1] > front(l[2]) && l[1] < 0.35) o.deep = Math.max(o.deep, Math.min(e, l[1] - front(l[2])) * SZ);
        if (v.g) { all++; const f = (front(l[2]) - eye[1]) / (l[1] - eye[1]); if (f > 0 && f < 0.995 && over([0, 1, 2].map(i => eye[i] + (l[i] - eye[i]) * f)) > 0) hid++; }      // the guitar between it and the lens
      }
      o.hidden = Math.max(o.hidden, hid / all); o.frames++; o.neck = Math.max(o.neck, Math.abs(Z.hand.L.off));
      if (s.story < 1.95) { const h = I(Z.hand.R.at), out = (-0.056 - h[1]) * SZ, x = Math.sign(h[0] + 0.03); o.near = Math.min(o.near, out); o.far = Math.max(o.far, out); if (side && x !== side) o.strokes++; side = x; }
    }
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(2) : v]));
  });
  check('the Punk strums in front of its guitar: no point of the glove or arm in the wood, nothing of the glove ever behind it from where the camera is, the other hand on the neck', strum.on === 'chest' && strum.frames > 150 && strum.deep < 0.35 && strum.hidden < 0.02 && strum.neck < 0.6, strum);
  check('...and over the strings, close to them, back and forth across them the whole riff', strum.strokes >= 8 && strum.near > 2 && strum.far < 5.5, strum);

  const things = await E(async () => {
    const all = LFCine.list().flatMap(d => (d.props || []).filter(p => p.seat).map(p => [d.id, p])), kinds = [...new Set(all.map(a => a[1].kind))], L = await LFProps.load(kinds), old = LFCine.list().flatMap(d => (d.props || []).filter(p => !p.seat && /flask|guitar/.test(p.kind)).map(() => d.id));
    const f = all.find(a => a[1].kind === 'flask'), p = f[1], far = []; let hold = 0, mouth = 9, mouth0 = null;
    for (let t = 0.05; t < p.to; t += 0.05) { if (t > 1.35) mouth0 = mouth0 == null ? mouth : mouth0; const Z = LFRig.solve(LFCine.sample(f[0], t).pose), m = LFProps.mul(LFRig.matrix(Z, p.on), LFProps.seat(p.seat)), at = LFProps.to(m, p.seat.pin), up = LFProps.to(m, [0, 0, 1]).map((v, i) => v - LFProps.to(m, [0, 0, -1])[i]); hold = Math.max(hold, Math.hypot(...at.map((v, i) => v - Z.hand.R.at[i]))); mouth = Math.min(mouth, up[2] / Math.hypot(...up)); }
    return {kinds: all.map(a => a[0] + ' ' + a[1].kind), data: kinds.map(k => !!L[k]), old, hold: +hold.toFixed(1), mouth: +mouth0.toFixed(2), tossed: !!p.toss};
  });
  check('the guitar and the flask are the owner\'s models, not painted ones; the flask\'s neck stays in the fist, its mouth up till the arm goes back to toss it', things.kinds.join() === 'eureka flask,punk guitar' && things.data.every(Boolean) && !things.old.length && things.hold < 3 && things.mouth > 0.55 && things.tossed, things);

  // the backflip: its weight goes along the arc of a thrown thing, one whole turn, quicker tucked than long, high enough to miss the floor
  const flip = await E(() => {
    const c = LFAnim.get('flipOver'), J = c.jumps[1], up = J[0], air = J[1], N = 41, z = [], turn = []; let low = 99, feet = 0;
    for (let i = 0; i < N; i++) { const p = LFAnim.sample('flipOver', up + air * i / (N - 1) - (i === N - 1 ? 1e-6 : 0) + (i ? 0 : 1e-6)), Z = LFRig.solve(p), P = LFRig.parts(Z); z.push(LFRig.balance(Z).at[2]); turn.push(p.pitch); low = Math.min(low, P.head[2] - LFRig.HEAD.r); feet = Math.max(feet, Math.min(P.footL[2], P.footR[2])); }
    const dt = air / (N - 1), g = [], w = []; for (let i = 4; i < N - 4; i++) g.push(-(z[i + 2] - 2 * z[i] + z[i - 2]) / (4 * dt * dt)); for (let i = 1; i < N; i++) w.push(-(turn[i] - turn[i - 1]) / dt);
    return {gravity: [Math.min(...g), Math.max(...g)].map(Math.round), rise: +(Math.max(...z) - z[0]).toFixed(1), round: +((turn[0] - turn[N - 1]) / (2 * Math.PI)).toFixed(3), slow: +w[0].toFixed(1), fast: +Math.max(...w).toFixed(1), last: +w[w.length - 1].toFixed(1), helmet: Math.round(low), feet: Math.round(feet), knees: LFAnim.audit('flipOver').issues.length};
  });
  check('the backflip is a body\'s: gravity pulls it evenly all the way, one whole turn, nearly a third as fast again tucked as stretched out, the helmet well clear of the floor', flip.gravity[0] > 225 && flip.gravity[1] < 275 && flip.rise > 15 && flip.round === 1 && flip.fast > 1.3 * flip.slow && flip.fast > 1.3 * flip.last && flip.helmet > 14 && flip.feet > 40 && !flip.knees, flip);

  const boots = await E(() => {
    const d = LFCine.get('highlight'), T = LFCine.build(d).T, down = [], was = {}, R = LFRig;
    for (let t = 0.32; t < 1.3; t += 0.005) { const Z = R.solve(LFCine.sample('highlight', t).pose); for (const s of ['L', 'R']) { const z = Math.min(R.place(Z, 'toe' + s, R.AT[s].ball)[2], R.place(Z, 'foot' + s, R.AT[s].heel)[2], R.place(Z, 'toe' + s, R.AT[s].toe)[2]), up = z > 0.12; if (was[s] && !up) down.push(t); was[s] = up; } }
    return {down: down.map(t => +t.toFixed(2)), heard: T.sfx.filter(k => /^run|^land-soft/.test(k[1])).map(k => [k[1], +k[0].toFixed(2)])};
  });
  check('its run is heard as its boots come down, and so is the hop onto both feet', boots.heard.length === 5 && boots.heard.every(h => boots.down.some(t => Math.abs(t - h[1]) < 0.03)), boots);

  // the flip's slow motion is on its face (the owner, 2026-12-21): the camera climbs over it as it goes over backward, close in, its visor to the lens all the while
  const face = await E(() => {
    const D = LFCine.build(LFCine.get('highlight')), K = D.T.time.filter(k => k[1] !== 0), slow = K[0], end = K[1][0], a = []; let up = [], near = [];
    for (let t = slow[0] + slow[2]; t <= end; t += 0.04) { const s = LFCine.sample('highlight', t), Z = LFRig.solve(s.pose), H = LFRig.matrix(Z, 'head'), f = [-H[4], -H[5], -H[6]], n = Math.hypot(...f), v = s.cam.eye.map((q, i) => q - s.J.head[i]), d = Math.hypot(...v); a.push(Math.acos((f[0] * v[0] + f[1] * v[1] + f[2] * v[2]) / n / d) * 57.3); up.push(Math.asin(v[2] / d) * 57.3); near.push(2 * d * Math.tan(s.cam.fov * Math.PI / 360)); }
    return {secs: +(end - slow[0]).toFixed(2), rate: slow[1], off: Math.round(Math.max(...a)), from: Math.round(up[0]), to: Math.round(up[up.length - 1]), sees: Math.round(near[near.length - 1])};
  });
  check('its slow motion is on its face: over a second of it, the visor never more than 50 degrees off the lens, the camera climbing from in front to over it, close', face.secs > 1.2 && face.rate < 0.25 && face.off < 50 && face.from < 45 && face.to > 65 && face.sees < 60, face);

  // the Ninja: its moves are on the beats of its music (140 a minute), the last kick on the last one; and it is still kicking, off the floor, in slow motion, at the end
  const nin = await E(() => {
    const d = LFCine.get('ninja'), T = LFCine.build(d).T, B = 60 / 140, F = T.time.find(k => k[1] === 0)[0], b1 = F - 8 * B, R = LFRig, at = t => { const s = LFCine.sample('ninja', t), Z = R.solve(s.pose), P = R.parts(Z); return {z: s.pose.z, yaw: s.pose.yaw, story: s.story, fist: Math.hypot(...P.handR.map((v, i) => v - Z.x[R.IX.upperR][i])), kickR: P.footR[2], legL: Math.hypot(...P.footL.map((v, i) => v - Z.x[R.IX.thighL][i])), footL: P.footL[2]}; };
    const cue = n => T.sfx.find(k => k[1] === n)[0], beat = t => +((t - b1) / B).toFixed(2), E = d.len + d.wait, s = at(F + 0.001), e = at(E), o = at(b1 + 5 * B - 0.02);
    return {beats: ['st-ninja', 'land', 'punch', 'kick', 'jump', 'photo'].map(n => beat(cue(n))), fist: [at(b1 + 2.6 * B).fist, at(b1 + 3 * B).fist].map(v => +v.toFixed(1)), high: +at(b1 + 4 * B + 0.02).kickR.toFixed(1), turned: Math.round((s.yaw - o.yaw) * 57.3), up: +s.z.toFixed(1), slam: [+s.legL.toFixed(1), +s.footL.toFixed(1)], end: [+e.legL.toFixed(1), +e.footL.toFixed(1), +e.z.toFixed(1)], rate: +((at(E).story - at(E - 0.5).story) / 0.5).toFixed(3), audit: LFAnim.audit('ninja').issues.length};
  });
  check('the Ninja fights on the beat: down on the second, the punch on the fourth, the high kick on the fifth, off the floor on the sixth, and the picture on the ninth', nin.beats.join() === '0,1,3,4,5,8' && nin.fist[1] > nin.fist[0] + 2 && nin.high > 14, nin);
  check('...the flying kick is the picture, most of a turn into the air, its leg out; and it is still up there kicking, in slow motion, when the film ends', nin.turned > 270 && nin.up > 14 && nin.slam[0] > 11 && nin.slam[1] > 30 && nin.end[0] > 11 && nin.end[2] > 12 && nin.rate > 0.05 && nin.rate < 0.2 && !nin.audit, nin);

  // a boot off the floor goes with its leg (the owner, 2026-12-21, of the flying kick: "his foot looks deformed"): how far its shin leans from where it stands on the boot when he is upright
  const ank = await E(() => {
    const R = LFRig, D = 57.3, n = v => { const l = Math.hypot(...v); return v.map(q => q / l); }, worst = (id, a, b) => {
      let w = [0]; for (let t = a; t <= b; t += 0.01) { const Z = R.solve(LFAnim.sample(id, t)); for (const s of ['L', 'R']) { const up = i => { const A = R.matrix(Z, 'foot' + s), B = R.matrix(Z, 'shin' + s); return [0, 1, 2].map(r => A[i * 4] * B[r * 4] + A[i * 4 + 1] * B[r * 4 + 1] + A[i * 4 + 2] * B[r * 4 + 2]); }, e = n(R.AT[s].knee.map((q, i) => q - R.AT[s].ankle[i])), v = [0, 1, 2].map(i => { const m = up(i); return m[0] * e[0] + m[1] * e[1] + m[2] * e[2]; }), g = Math.acos(Math.min(1, v[0] * e[0] + v[1] * e[1] + v[2] * e[2])) * D; if (g > w[0]) w = [Math.round(g), +t.toFixed(2), s]; } } return w; };
    const B = 60 / 140, K = 0.216 + 4 * B, J = K + B;
    return {kick: worst('ninja', K - 0.1, K + 0.09), flying: worst('ninja', J + 0.15, J + 0.55), flip: worst('flipOver', 0.5, 0.95)};
  });
  check('on both kicks and all through the tuck of the flip, no ankle is bent further than one goes', ank.kick[0] <= 45 && ank.flying[0] <= 45 && ank.flip[0] <= 55, ank);

  // ---------- 3. the stroll: one boot always planted (no sliding), and no waddle ----------
  const strut = await E(() => {
    const dt = 1 / 120, sp = [];
    // a boot rolls from its heel to its toes as it bears weight: it stands still where it touches, at its heel or its ball
    const soles = t => { const S = LFRig.solve(LFAvatar.pose('showStroll', t)); return ['L', 'R'].map(s => ['heel', 'ball'].map(e => LFRig.place(S, 'foot' + s, LFRig.AT[s][e]))); };
    let a = soles(0.05);
    for (let t = 0.05 + dt; t < 2.2; t += dt) {
      const b = soles(t);
      sp.push(Math.min(...b.flatMap((f, i) => f.map((q, j) => q[2] < 0.6 ? Math.hypot(q[0] - a[i][j][0], q[1] - a[i][j][1]) / dt : 99)))); a = b;
    }
    const s = sp.slice().sort((x, y) => x - y);
    const end = LFAvatar.joints(LFAvatar.pose('showStroll', 2.4)).root, st = LFAvatar.joints(LFAvatar.pose('showStroll', 0)).root;
    const head = []; for (let t = 0.3; t < 2; t += 0.02) { const S = LFRig.solve(LFAvatar.pose('showStroll', t)), h = LFRig.parts(S).head, M = LFRig.matrix(S, 'head'); head.push([h[0], Math.asin(M[2] / Math.hypot(M[0], M[1], M[2])) * 57.3]); }
    const span = i => +(Math.max(...head.map(h => h[i])) - Math.min(...head.map(h => h[i]))).toFixed(1);
    return { p90: s[Math.floor(s.length * 0.9)], travel: Math.hypot(end[0] - st[0], end[1] - st[1]), endY: end[1], sway: span(0), rock: span(1), steps: LFCine.build(LFCine.get('showoff')).T.sfx.filter(k => /^step/.test(k[1])).map(k => +k[0].toFixed(2)) };
  });
  check('the stroll walks (over 24 units: half its height) with a boot on the floor at all times: what it stands on barely moves (90% of the time under 4 units/s)', strut.travel > 24 && strut.p90 < 4, strut);
  check('in no hurry and with no waddle: under two and a half steps a second, its head hardly swaying or rocking from side to side', strut.steps.length === 5 && strut.steps.every((t, i) => !i || t - strut.steps[i - 1] > 0.4) && strut.sway < 1.6 && strut.rock < 5, strut);
  check('it ends where the next move starts (on its mark)', Math.abs(strut.endY) < 1.2, strut.endY);

  // ---------- 4. a film played: the card, the freeze, the hold, NEXT ----------
  await E(() => { window.__cues = []; window.__off = LFCine.on((n, o) => __cues.push([+(window.__p ? __p.t : 0).toFixed(2), n, !!o.quiet])); window.__why = null;
    window.__p = LFCine.play({ id: 'showoff', who: { name: 'Josh', card: 'concrete' }, manual: true, onDone: w => { window.__why = w; } }); });
  check('it opens on the logo card, over everything', await E(() => !!document.querySelector('#cine .cn-card.on') && getComputedStyle(document.getElementById('cine')).zIndex >= 50));
  check('while it plays, the arena under it rests (LFCine.busy)', await E(() => LFCine.busy));
  await page.waitForFunction(() => __p.ready, null, { timeout: 20000 });
  const run = [];
  for (const t of [0.6, 2.0, 3.43, 3.9, 5.1, 5.4]) {
    run.push(await E(t => { __p.step(1 / 30, Math.max(0, Math.round((t - __p.t) * 30))); const el = __p.el, cs = c => el.classList.contains(c);
      return { t: +__p.t.toFixed(2), phase: __p.phase, card: !!el.querySelector('.cn-card.on'), frame: cs('cn-frame-on'), name: cs('cn-name-on'), btns: el.querySelectorAll('button').length, parts: __p.parts,
        nameOp: +getComputedStyle(el.querySelector('.cn-nm')).opacity, word: !!el.querySelector('.cn-word svg.px-let'), story: LFCine.sample('showoff', __p.t).story }; }, t));
    if (t === 3.43) await shot(page, 'freeze');
    if (t === 5.1) await shot(page, 'hold');
  }
  check('the card is gone once the film is going', !run[0].card, run[0]);
  check('at the hit: the comic panel, the name slammed on, particles in the air', run[2].frame && run[2].name && run[2].parts > 10, run[2]);
  check('the robot is frozen through the hit (its story clock stops)', Math.abs(run[3].story - run[2].story) < 0.02, [run[2].story, run[3].story]);
  check('then the held pose: no panel, the name and the word stay', run[4].phase === 'hold' && !run[4].frame && run[4].name && run[4].word, run[4]);
  check('no SKIP and no NEXT, from its start to its end', run.every(r => r.btns === 0), run.map(r => r.btns));
  check('it holds (in a match, until it moves on by itself)', run[5].phase === 'hold', run[5]);
  // the words are the posters': the winner's name small and clean, the film's word under it in the display lettering
  await sleep(700);   // (they slam in on the page's own clock)
  const let1 = await E(() => { const el = __p.el, n = el.querySelector('.cn-nm'), w = el.querySelector('.cn-word'), s = w.querySelector('svg.px-let'), a = n.firstChild.getBoundingClientRect(), b = s.getBoundingClientRect();
    return { name: n.textContent, font: getComputedStyle(n).fontFamily, up: getComputedStyle(n).fontStyle, over: a.bottom <= b.top + 4, bigger: b.height > a.height * 1.8, left: Math.abs(a.left - b.left), letters: s.querySelectorAll('g path').length, gap: [a.bottom, b.top], old: !!el.querySelector('.cn-who canvas,.px-name'), words: LFCine.list().map(d => (typeof d === 'string' ? LFCine.get(d) : d).word || 'WINS') }; });
  check('the words are the posters\' own: the name clean and upright, over the big slanted word, no old graffiti', let1.name === 'Josh' && !/Knewave|Drip/.test(let1.font.split(',')[0]) && let1.up === 'normal' && let1.over && let1.bigger && let1.left < 12 && let1.letters >= 4 && !let1.old, let1);
  check('every film\'s word has its letters (capitals, nothing after them)', let1.words.length >= 4 && let1.words.every(w => /^[A-Z ]+$/.test(w)) && await E(ws => ws.every(w => { const d = document.createElement('div'); d.innerHTML = LFPresent.word(w); return [...d.querySelectorAll('g path')].length === w.replace(/ /g, '').length; }), let1.words), let1.words);
  const order = await E(() => __cues.map(c => c[1]));
  const at = n => order.indexOf(n);
  check('the sounds come in order: the logo card, the film\'s own music, footsteps, its arm going up, the photo; then the pose is held in silence (tests/victory-sounds: the sound itself)', at('card') === 0 && at('st-showoff') > 0 && order.filter(n => /^step/.test(n)).length === 5 && at('step2') > at('step1') && at('swish1') > at('step5') && at('photo') > at('swish1') && order.filter(n => n === 'photo').length === 1 && at('photo') === order.length - 1, order);
  // the film fades to black and lets its pictures go, then moves on (onDone), then leaves: waited for, as a busy computer is slow to draw what was stepped
  const left = () => page.waitForFunction(() => window.__why && !document.getElementById('cine'), null, { timeout: 60000 }).catch(() => {});
  const held = await E(() => { for (let i = 0; i < 5; i++) __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return { why: window.__why, phase: __p.phase }; });
  check('tapping the held pose does nothing', held.why == null && held.phase === 'hold', held);
  await E(() => { const d = __p.def; __p.step(1 / 30, Math.ceil((d.len + d.wait - __p.t) * 30) + 1); });
  await left();
  const done = await E(() => ({ why: window.__why, gone: !document.getElementById('cine'), wait: __p.def.wait }));
  check('its end: on to whatever comes after by itself (onDone), a second after the pose, and the film is gone', done.why === 'auto' && done.gone && done.wait <= 1.2, done);
  check('and the arena is drawn again', await E(() => !LFCine.busy));

  // ---------- 5. a match's film can't be skipped; a preview can: a tap to the held pose at once (silently), a second tap goes on; SKIP goes straight on ----------
  await E(() => { window.__why = null; window.__p = LFCine.play({ id: 'punk', who: { name: 'Josh', card: 'comic' }, manual: true, onDone: w => { window.__why = w; } }); __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
  await page.waitForFunction(() => __p.ready, null, { timeout: 20000 });
  const no = await E(() => { __p.step(1 / 30, 20); const t0 = __p.t; for (let i = 0; i < 5; i++) __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return { t0, t: __p.t, phase: __p.phase, why: window.__why, btns: __p.el.querySelectorAll('button').length }; });
  check('taps mid-film do nothing: it plays on from where it is', no.t === no.t0 && no.phase === 'play' && no.why == null && !no.btns, no);
  await E(() => __p.stop()); await left();
  await E(() => { __cues.length = 0; window.__why = null; window.__p = LFCine.play({ id: 'punk', preview: true, who: { name: 'Josh', card: 'comic' }, manual: true, onDone: w => { window.__why = w; } }); });
  await page.waitForFunction(() => __p.ready, null, { timeout: 20000 });
  const sk = await E(() => { __p.step(1 / 30, 20); const t0 = __p.t, n0 = __cues.length; __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return { t0, t: __p.t, phase: __p.phase, name: __p.el.classList.contains('cn-name-on'), loud: __cues.slice(n0).filter(c => !c[2]).map(c => c[1]) }; });
  check('a preview: a tap mid-film jumps to the held pose, its name on, without replaying every sound on the way', sk.phase === 'hold' && sk.t >= 4.5 && sk.name && sk.loud.length === 0, sk);
  await E(() => __p.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
  await left();
  check('a second tap goes on', await E(() => window.__why === 'next' && !document.getElementById('cine')));
  await E(() => { window.__why = null; window.__p = LFCine.play({ id: 'chill', preview: true, who: { name: 'Josh' }, manual: true, onDone: w => { window.__why = w; } }); });
  await E(() => __p.el.querySelector('[data-act="skip"]').click());
  await left();
  check('SKIP: straight on, even before it has started', await E(() => window.__why === 'skip' && !document.getElementById('cine')));

  // ---------- 6. every film plays through without an error, on its own clock ----------
  for (const id of IDS) {
    const r = await E(async id => {
      let why = null; const p = LFCine.play({ id, who: { name: 'Robo Rex', card: 'manga' }, manual: true, onDone: w => { why = w; } });
      for (let i = 0; i < 400 && !p.ready; i++) await new Promise(r => setTimeout(r, 50));
      const d = LFCine.get(id); let maxParts = 0;
      for (let t = 0; t < d.len + d.wait + 0.3; t += 1 / 15) { p.step(1 / 15); maxParts = Math.max(maxParts, p.parts); }
      for (let i = 0; i < 600 && !(why && !document.getElementById('cine')); i++) await new Promise(r => setTimeout(r, 100));
      return { why, maxParts, gone: !document.getElementById('cine') };
    }, id);
    check(`${id}: plays to the end and moves on by itself; its effects stay within the particle budget`, r.why === 'auto' && r.gone && r.maxParts > 0 && r.maxParts <= 520, r);
  }

  // ---------- 6b. the room: a real floor and wall under the film's own camera, so nothing can slide against the robot ----------
  const room = await E(async () => {
    const start = async id => { const p = LFCine.play({ id, who: { name: 'Josh', card: 'comic' }, manual: true, stay: true }); for (let i = 0; i < 400 && !p.ready; i++) await new Promise(r => setTimeout(r, 50)); return p; };
    const px = (p, x, y) => { const c = p.el.querySelector('.cn-3d'), g = c.getContext('webgl2') || c.getContext('webgl'), b = new Uint8Array(4); p.step(0.0001); g.readPixels(Math.round(x * c.width), Math.round((1 - y) * c.height), 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); return [...b]; };
    const to = (p, t) => p.step(1 / 30, Math.max(0, Math.round((t - p.t) * 30))), out = {};
    let p = await start('showoff'); out.flat = [...p.el.querySelectorAll('.cn-bg canvas')].map(c => c.dataset.l); out.layers = p.el.querySelectorAll('.cn-stage > canvas, .cn-bg canvas').length;
    to(p, 2.0); out.floor = px(p, 0.5, 0.985); out.wall = px(p, 0.04, 0.3); to(p, 3.9); out.freeze = px(p, 0.04, 0.3); to(p, 5.4); out.hold = px(p, 0.5, 0.985); out.err = p.el.querySelector('.cn-3d').getContext('webgl2').getError(); p.stop();
    p = await start('punk'); const ink = () => { const d = p.wall.getContext('2d').getImageData(0, 0, p.wall.width, p.wall.height).data; let n = 0; for (let i = 3; i < d.length; i += 4 * 7) n += d[i]; return n; };
    const a = ink(); to(p, 0.7); out.before = ink() === a; to(p, 2.2); out.tags = ink() > a * 1.05; p.stop(); return out;
  });
  const solid = q => q[3] > 160 && q[0] + q[1] + q[2] > 12;
  check('the films happen in one room: the only flat picture is the comic burst, all the rest is drawn on the robot\'s own canvas', room.flat.join() === 'burst' && room.layers === 2 && room.err === 0, room);
  check('...with a floor under the robot in the action and the hold, and a wall behind it', solid(room.floor) && solid(room.hold) && room.wall[3] === 255, room);
  check('...and in the freeze only the comic panel behind it', room.freeze[3] < 40, room.freeze);
  check('...The Punk\'s wall is sprayed on before it starts, and each cut\'s tag lands on it', room.before && room.tags, room);

  // ---------- 7. the cosmetics: worn, saved, locked ----------
  const cos = await E(() => {
    const was = LF_CONFIG.lab.devUnlockAll; LF_CONFIG.lab.devUnlockAll = false;
    const a = { lockPunk: LFCine.lock('punk'), lockShow: LFCine.lock('showoff'), lvl: LFLevel.of(LFProgress.pro.xp || 0).level };
    a.wearLocked = LFCine.wear(['punk']);
    a.grant = LFCine.grant('punk', 'shop'); a.lockAfter = LFCine.lock('punk');
    a.wear = LFCine.wear(['showoff', 'punk', 'nope']); a.worn = LFCine.worn();
    a.saved = JSON.parse(localStorage.getItem('badchem-alpha2') || '{}');
    a.roll = [...Array(40)].map(() => LFCine.roll());
    a.mine = LFCine.forWinner({ you: true }); a.theirs = LFCine.forWinner({ name: 'Somebody' }); a.again = LFCine.forWinner({ name: 'Somebody' }); a.sent = LFCine.forWinner({ name: 'X', vic: 'eureka' }); a.unknown = LFCine.forWinner({ name: 'X', vic: 'zzz' });
    a.clean = LFSave.clean({ tutorial: true, look: { wins: ['showoff', 'BAD!', 'x'.repeat(40), 'showoff', 'chill'] } }).look.wins;
    LF_CONFIG.lab.devUnlockAll = was;
    return a;
  });
  check('the first is everyone\'s; another is locked until it comes out of a case', cos.lockShow === null && cos.lockPunk === 'case' && cos.wearLocked === false, cos);
  check('won (the shop, a case...): yours, and you can wear it', cos.grant && cos.lockAfter === null && cos.wear && cos.worn.join() === 'showoff,punk', cos);
  check('what you wear is saved with your profile', JSON.stringify(cos.saved).includes('"wins":["showoff","punk"]'), JSON.stringify(cos.saved).match(/"look":\{[^}]*\}/));
  check('each win plays one of those you wear, at random', cos.roll.every(id => ['showoff', 'punk'].includes(id)) && new Set(cos.roll).size === 2, [...new Set(cos.roll)]);
  check('an opponent\'s: the one their phone sent, or one that always goes with their name', cos.theirs === cos.again && IDS.includes(cos.theirs) && cos.sent === 'eureka' && IDS.includes(cos.unknown), cos);
  check('a damaged save keeps only well-formed ids, once each', cos.clean.join() === 'showoff,chill', cos.clean);

  // ---------- 8. the profile: the Victory row, wearing one, WIN plays one over it ----------
  await E(() => { LF_CONFIG.lab.devUnlockAll = true; LFLooks.all(LFProgress.pro); LFCine.wear(['showoff']); });
  await page.click('#homeName .nm-n', { timeout: 8000 }).catch(async () => { await E(() => LFUI.profile && LFUI.profile.open ? LFUI.profile.open() : null); });
  await page.waitForSelector('.pf-vi', { timeout: 6000 }).catch(() => {});
  const pf = await E(() => { const v = document.querySelector('.pf-vi'); return v && { n: v.querySelectorAll('[data-vic]').length, on: [...v.querySelectorAll('[aria-checked="true"]')].map(b => b.dataset.vic), win: !!document.querySelector('[data-act="win"]'), words: v.textContent.trim().split(/\s+/).length }; });
  check('the profile has a Victory row: all nine, a word each, the worn one lit, and WIN on the robot\'s stage', pf && pf.n === 9 && pf.on.join() === 'showoff' && pf.win && pf.words <= 5, pf);
  await page.click('.pf-vi [data-vic="chill"]').catch(() => {});
  await page.click('.pf-vi [data-vic="showoff"]').catch(() => {});
  const pf2 = await E(() => ({ on: [...document.querySelectorAll('.pf-vi [aria-checked="true"]')].map(b => b.dataset.vic), worn: LFCine.worn() }));
  check('tapping puts one on and takes one off (saved)', pf2.on.join() === 'chill' && pf2.worn.join() === 'chill', pf2);
  await page.click('.pf-vi [data-vic="chill"]').catch(() => {});
  check('the last one stays on', (await E(() => LFCine.worn())).join() === 'chill');
  await page.click('[data-act="win"]').catch(() => {});
  await page.waitForSelector('#cine', { timeout: 4000 }).catch(() => {});
  const pv = await E(() => { const c = document.getElementById('cine'), sh = document.querySelector('.sh'); return c && { over: +getComputedStyle(c).zIndex > +getComputedStyle(sh).zIndex, id: c.getAttribute('aria-label') }; });
  check('WIN plays one of yours over the profile', pv && pv.over, pv);
  await sleep(500); await shot(page, 'profile-win');
  await E(() => { const c = document.getElementById('cine'); if (c) c.querySelector('[data-act="skip"]').click(); });
  await page.waitForFunction(() => !document.getElementById('cine'), null, { timeout: 4000 }).catch(() => {});
  check('and closes back onto it', await E(() => !document.getElementById('cine') && !!document.querySelector('.pf-vi')));
  await E(() => document.querySelectorAll('.sh').forEach(e => e.remove()));

  // ---------- 9. the match: a ranked knockout plays the winner's film, then the results ----------
  const res = async (how, extra) => {
    await E(([how, extra]) => {
      document.querySelectorAll('.ov,.sh').forEach(e => e.remove());
      const opp = Object.assign(LFMatchmaking.makeOpponent(LFProgress.findRequest()), extra || {});
      LF.prog.startRanked(opp);
    }, [how, extra]);
    await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
    await E(() => { LF.manual(true); LF.bot(false); LF.step(6.5); });
    await E(how => { const P = LF.prog; if (how === 'win') P.hurt('b', 999); else if (how === 'loss') P.hurt('p', 999); else { LF.G.p.hp = 1; P.hurt('b', 999); P.hurt('p', 999); } for (let i = 0; i < 120; i++) LF.step(1 / 30); }, how);
    await page.waitForSelector('#cine, #res', { timeout: 8000 }).catch(() => {});
    return E(() => ({ cine: !!document.getElementById('cine'), res: !!document.getElementById('res'), label: (document.getElementById('cine') || {}).getAttribute ? document.getElementById('cine').getAttribute('aria-label') : '', film: LFUI.results.film && LFUI.results.film.def.id }));
  };
  const w = await res('win');
  check('a ranked win: your film first (one you wear), not yet the results', w.cine && !w.res && w.film === 'chill' && /wins/.test(w.label), w);
  await page.waitForFunction(() => LFUI.results.film && LFUI.results.film.ready, null, { timeout: 20000 }).catch(() => {});
  await sleep(300); await shot(page, 'match-win');
  await page.mouse.click(200, 400); await page.mouse.click(200, 800); await sleep(300);
  check('tapping it, in a match, changes nothing', await E(() => !!LFUI.results.film && LFUI.results.film.phase === 'play' && !document.querySelector('#cine button, #res')));
  await page.waitForSelector('#res', { timeout: 30000 }).catch(() => {});   // (nobody touches it: it goes on by itself)
  await page.waitForFunction(() => !document.getElementById('cine'), null, { timeout: 3000 }).catch(() => {});   // (the film fades out over them)
  check('then the results, as before', await E(() => !!document.getElementById('res') && !document.getElementById('cine')), await E(() => ({ res: !!document.getElementById('res'), cine: !!document.getElementById('cine') })));
  const l = await res('loss', { vic: 'eureka', name: 'Rival Bot' });
  check('a loss: the winner\'s film (the one their phone picked), with their name', l.cine && l.film === 'eureka' && /Rival Bot/.test(l.label), l);
  await E(() => { const f = LFUI.results.film; f.stop(); });
  await page.waitForSelector('#res', { timeout: 6000 }).catch(() => {});
  check('stopped: the results all the same', await E(() => !!document.getElementById('res')));
  const dr = await res('draw');
  check('a draw: straight to the results', !dr.cine && dr.res, dr);
  const ab = await E(() => { document.querySelectorAll('.ov,.sh').forEach(e => e.remove()); LFUI.results.after({ id: 'x', t: Date.now(), result: 'loss', abandoned: true, opp: { name: 'X' }, rp: { delta: -10 }, coins: { earned: 0, promo: 0, after: 0 }, promoted: [], reached: [] }); return { cine: !!document.getElementById('cine'), res: !!document.getElementById('res') }; });
  check('a match you left: straight to the results', !ab.cine && ab.res, ab);
  check('no page errors', errors.length === 0, errors.slice(0, 5));
  await context.close();
}

// ---------- 10. where the robot can't be drawn (no ?av here: software GL), and with reduced motion ----------
{
  const { context, errors, E } = await open({ q: '' });
  const r = await E(() => ({ can: LFCine.can(), play: LFCine.play({ id: 'showoff' }) === null }));
  check('without the robot: no films (play gives nothing)', !r.can && r.play, r);
  const a = await E(() => { LFUI.results.after({ id: 'x', t: Date.now(), result: 'win', opp: { name: 'X' }, rp: { delta: 10 }, coins: { earned: 5, promo: 0, after: 5 }, promoted: [], reached: [] }); return { cine: !!document.getElementById('cine'), res: !!document.getElementById('res') }; });
  check('a win goes straight to the results', !a.cine && a.res, a);
  check('no page errors (no robot)', errors.length === 0, errors.slice(0, 5));
  await context.close();
}
{
  const { context, page, errors, E } = await open({ reduce: true });
  await E(() => { window.__p = LFCine.play({ id: 'eureka', who: { name: 'Josh' } }); });
  await page.waitForFunction(() => __p.ready, null, { timeout: 20000 });
  await sleep(200);
  const r = await E(() => ({ phase: __p.phase, t: __p.t, name: __p.el.classList.contains('cn-name-on'), parts: __p.parts }));
  check('reduced motion: straight to the held pose and the name, no flying particles', r.phase === 'hold' && r.name && r.parts === 0, r);
  await E(() => __p.stop());
  check('no page errors (reduced motion)', errors.length === 0, errors.slice(0, 5));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
