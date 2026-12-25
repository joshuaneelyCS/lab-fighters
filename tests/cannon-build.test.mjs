// Headless checks for the Laser Cannon building itself up out of the floor as it is set down, in step with the owner's Laser Deploy
// sound (LASERDEPLOY and CANNONUP in index.html; its model cut into parts by js/arena3d.js): a hatch in the floor opens, the two
// halves of its plinth come up apart and slam together, the deck swings round into line on them, the pillar comes up and a hose
// swings in each side, the turret grinds up out of the deck onto its pillar as the sound grinds, and the barrel ratchets out of the
// turret on the latches' clicks. Its lights stay dark until the sound's thunk, then come on from the floor up on the steps of its
// chime, and it stands ready as the chime dies away. It is only how it looks: the cannon stands there and can be aimed from the
// moment it is set down (aimed while building, it hurries and its sound fades), and on the other phone in a duel it builds itself
// up too, the guest's own from the moment the guest drew it. Its beam over (burnt out, or its battery dry), it is out of the game at
// once but stands on while the beam's glow fades, then powers down in step with its sound (LASERDOWN): its lights die and its barrel
// slides in, its turret slumps and its hoses pop loose on the sputter's clunks, and it is lowered back into the floor through its
// hatch, the doors shutting over it. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SEED = { rec: { w: 3, l: 1 }, muted: false, name: '', sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(o => localStorage.setItem('badchem-alpha2', JSON.stringify(o)), Object.assign({ ob: DONE }, SEED));
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => {
    LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1);
    window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
    window.STEPS = (sec, until) => { for (let t = 0; t < sec - 1e-9; t += 1 / 60) { LF.step(Math.min(1 / 60, sec - t)); if (until && until()) return true; } return false; };
    window.CLEAR = () => { const G = LF.G; G.lasers = []; G.downs = []; G.cells = []; G.shots = []; G.mirrors = []; G.fx = []; FREE(); };
    window.CANNON = (s, x, y) => { FREE(); LF.battery(s, x + (x < 195 ? 34 : -34), y + 6); FREE(); LF.laser(s, x, y); return LF.G.lasers[LF.G.lasers.length - 1]; };   // with a battery beside it
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. its sound, and the build-up's timeline in step with it ----------
{
  const { context, page, errors, E } = await open();
  const snd = await E(async () => {
    LF.sounds(); for (let i = 0; i < 200 && !LF.deploySnds.buf; i++) { CLEAR(); CANNON('p', 200, LF.H * 0.72); LF.step(1 / 60); await new Promise(r => setTimeout(r, 50)); }   // (it loads with a cannon on the board)
    const B = LF.deploySnds.buf; if (!B) return null;
    const d = B.getChannelData(0), sr = B.sampleRate, rms = (t, w = 0.005) => { const i = Math.round(t * sr), n = Math.round(w * sr); let s = 0; for (let j = i; j < i + n; j++) s += d[j] * d[j]; return Math.sqrt(s / n); };
    const db = v => 20 * Math.log10(v + 1e-9), K = LF.CANNON;
    const jump = (from, to) => { let best = null, bj = 0; for (let t = from; t < to; t += 0.005) { const j = db(rms(t)) - db(Math.max(rms(t - 0.03, 0.03), 1e-6)); if (j > bj) { bj = j; best = t; } } return { at: best == null ? null : +best.toFixed(3), by: +bj.toFixed(1) }; };
    let hp = []; { let prev = 0; for (let t = 2.5; t < 3.0; t += 0.005) { const i = Math.round(t * sr), n = Math.round(0.005 * sr); let s = 0; for (let j = i; j < i + n; j++) { const v = d[j] - prev; prev = d[j]; s += v * v; } hp.push([+t.toFixed(3), Math.sqrt(s / n)]); } }
    const click = hp.reduce((m, q) => q[1] > m[1] ? q : m);   // the loudest latch click
    return { ch: B.numberOfChannels, dur: +B.duration.toFixed(2), power: jump(K.POWER - 0.1, K.POWER + 0.1), click: click[0], grind: [db(rms(2.4, 0.1)), db(rms(2.58, 0.04))].map(v => +v.toFixed(1)) };
  });
  const K = await E(() => LF.CANNON);
  const lock = K.UP.map(k => k[k.length - 1][0]), I = n => K.PARTS.indexOf(n), L = n => lock[I(n)];
  check('its sound (the owner\'s Laser Deploy) decodes from the page: stereo, about 4.8 s', snd && snd.ch === 2 && Math.abs(snd.dur - 4.8) < 0.08, snd && { ch: snd.ch, dur: snd.dur });
  check(`the sound's power-up thunk is where its lights come on (CANNONPOWER ${K.POWER} s)`, snd && snd.power.at != null && Math.abs(snd.power.at - K.POWER) <= 0.03 && snd.power.by > 6, snd && snd.power);
  check('the loudest latch click is where the barrel\'s coil locks out of the turret', snd && Math.abs(snd.click - L('coil')) <= 0.03, snd && { click: snd.click, coil: L('coil') });
  check('the grinding stops as the turret comes down onto its pillar', snd && snd.grind[0] - snd.grind[1] > 8 && Math.abs(L('turret') - 2.55) < 0.03, snd && { grind: snd.grind, turret: L('turret') });

  const T = await E(() => {
    const K = LF.CANNON, P = K.PARTS, lock = K.UP.map(k => k[k.length - 1][0]), at = b => LF.cannonBuild(b), on = K.LIT.map(s => K.STEP[s]);
    const b0 = at(0), part = (b, name) => at(b)[P.indexOf(name)];
    const still = P.map((_, i) => { const t = lock[i]; return { at: at(t + 0.004)[i].slice(0, 4).map(v => +v.toFixed(3)), after: at(t + 0.13)[i].slice(0, 4) }; });
    const dark = P.map((_, i) => at(on[i] - 0.02)[i][4]), lit = P.map((_, i) => at(Math.min(on[i] + 0.15, K.SET - 0.01))[i][4]);
    const last = K.STEP[K.STEP.length - 1];
    return { P, lock, on, b0, still, dark, lit, glow: [at(K.LOCK)[0][4], at(K.POWER - 0.01)[0][4]], surge: at(last + 0.01)[0][4], done: at(K.SET), mid: { deck: part(0.62, 'deck'), turret: part(2.0, 'turret'), muzzle: part(2.82, 'muzzle'), plinthL: part(0.18, 'plinthL') } };
  });
  check('the cannon is cut into its parts: plinth halves, deck, hoses, pillar, turret, and the barrel\'s coil, sleeve and muzzle', T.P.join() === 'plinthL,plinthR,deck,hoseL,hoseR,pillar,turret,coil,sleeve,muzzle', T.P);
  check('set down, every part starts under the floor or tucked away: the plinth halves below it and apart, the deck, hoses, pillar and turret below it, the barrel\'s sections pulled back into the turret',
    T.b0[I('plinthL')][1] <= -5 && T.b0[I('plinthL')][0] <= -8 && T.b0[I('plinthR')][0] >= 8 && ['deck', 'hoseL', 'hoseR', 'pillar'].every(n => T.b0[I(n)][1] <= -8) && T.b0[I('turret')][1] <= -30 && ['coil', 'sleeve', 'muzzle'].every(n => T.b0[I(n)][2] >= 8), T.b0);
  check('it builds from the floor up: the plinth locks first, then the deck, the pillar and hoses, the turret, then the barrel out to its muzzle',
    L('plinthL') === L('plinthR') && L('plinthL') < L('deck') && L('deck') < Math.min(L('hoseL'), L('hoseR'), L('pillar')) && Math.max(L('hoseL'), L('hoseR'), L('pillar')) < L('turret') && L('turret') < L('coil') && L('coil') < L('sleeve') && L('sleeve') < L('muzzle'), lock);
  check('the plinth halves slam together on the sound\'s third thump (0.26 s), up out of the floor by its second (0.15 s)', L('plinthL') === 0.26 && T.mid.plinthL[1] === 0 && T.mid.plinthL[0] < -5, { lock: L('plinthL'), at018: T.mid.plinthL });
  check(`the muzzle is the last part out (${K.LOCK} s), it powers up after (${K.POWER} s) and stands ready as the chime dies away (${K.SET} s)`, K.LOCK === L('muzzle') && K.LOCK < K.POWER && K.POWER === K.STEP[0] && K.STEP[K.STEP.length - 1] < K.SET && K.SET <= 4.6, { LOCK: K.LOCK, POWER: K.POWER, STEP: K.STEP, SET: K.SET });
  check('the deck comes up turned sideways and swings round into line', Math.abs(T.mid.deck[3]) > 1, T.mid.deck);
  check('the turret spins as it grinds up out of the deck', T.mid.turret[1] < 0 && T.mid.turret[1] > -30 && Math.abs(T.mid.turret[3]) > 0.5, T.mid.turret);
  check('the barrel ratchets out: just before the end the muzzle is still sliding', T.mid.muzzle[2] > 0.5, T.mid.muzzle);
  check('each part is in its place as it locks (a little clank-jolt past it at the most), and still there once the jolt is over',
    T.still.every(s => s.at.every(v => Math.abs(v) < 1)) && T.still.every(s => s.after.every(v => v === 0)), T.still);
  check('its lights are dark until the sound powers it up, a glow gathering in it as the sound hums', T.dark.every(v => v < 0.5) && T.glow[0] <= 0.1 && T.glow[1] > 0.25, { dark: T.dark, glow: T.glow });
  check('...then they come on from the floor up, a part on each step of the chime, the muzzle last', T.lit.every(v => v >= 1) && T.on[I('plinthL')] === K.POWER && T.on[I('deck')] <= T.on[I('turret')] && T.on[I('turret')] < T.on[I('muzzle')] && T.on[I('muzzle')] === K.STEP[K.STEP.length - 1], { on: T.on, lit: T.lit });
  check('the chime\'s last note sends a surge of light through it', T.surge > 1.5, { surge: T.surge });
  check('built, it is drawn whole again', T.done === null, T.done);

  // ---------- 2. in the game: only how it looks ----------
  const g = await E(() => {
    CLEAR(); const G = LF.G, H = LF.H, c = CANNON('p', 200, H * 0.72), out = { made: !!c, b: LF.cannonLook(c).b, building: !!LF.cannonLook(c).build };
    out.aim = LF.aim('p', 0, -1); out.st = c.st;
    return out;
  });
  check('set down, it is there at once and starts building', g.made && g.b < 0.02 && g.building, g);
  check('...and can be aimed the moment it is set down', g.aim === true && g.st === 'charge', g);
  const h = await E(() => {
    CLEAR(); const G = LF.G, H = LF.H, c = CANNON('p', 200, H * 0.62); c.hp = c.max = 999;
    FREE(); LF.cast('b', 'ball', 200, H * 0.45); LF.launch('b', 0, 1);   // (a star flies over a cannon; a bomb meets it)
    const n0 = G.log.length, got = STEPS(1, () => G.log.slice(n0).some(e => e.type === 'knock' && e.what === 'cannon' && e.id === c.id));
    return { got, at: +(G.t - c.born).toFixed(3), set: LF.CANNON.SET };
  });
  check('a bomb into a cannon still building knocks it (it stands there from the moment it is set down)', h.got && h.at < h.set, h);
  const s0 = await E(async () => { CLEAR(); LF.step(1 / 60); await new Promise(r => setTimeout(r, 100)); return LF.deploySnds; });   // (the last cannon's sound gone with it)
  const bt = await E(() => {
    const G = LF.G, H = LF.H, c = CANNON('p', 200, H * 0.72), K = LF.CANNON;
    const s1 = LF.deploySnds;
    STEPS(K.SET + 0.2);
    return { beats: c.beats, s1, build: LF.cannonLook(c).build };
  });
  await sleep(150);
  const s2 = await E(() => LF.deploySnds);
  const beat = n => bt.beats.find(b => b.part === n), near = (v, t) => v != null && v >= t && v - t <= 1 / 60 + 0.002;   // (on the frame it locks in)
  check('set down, its sound starts at once, from its start', bt.s1.n === s0.n + 1 && Math.abs(bt.s1.at) < 0.02, { before: s0, after: bt.s1 });
  check('...and plays on to its end (nothing cuts it)', s2.cut === s0.cut && s2.n === s0.n + 1, { before: s0, after: s2 });
  check('each part throws its sparks as it locks into place, in time', K.PARTS.every((n, i) => beat(n) && near(beat(n).at, lock[i])), bt.beats);
  check('...a ring of light goes round it on the thunk, and a flash at its muzzle on the last note', beat('power') && near(beat('power').at, K.POWER) && beat('ready') && near(beat('ready').at, K.STEP[K.STEP.length - 1]), [beat('power'), beat('ready')]);
  check('...and it stands ready after', bt.build === null);
  const a0 = await E(async () => { CLEAR(); LF.step(1 / 60); await new Promise(r => setTimeout(r, 100)); return LF.deploySnds; });
  const rush = await E(() => {
    const G = LF.G, H = LF.H, c = CANNON('p', 200, H * 0.72);
    STEPS(0.8); LF.aim('p', 0, -1); const t0 = G.t;
    STEPS(2, () => LF.cannonLook(c).build === null);
    return { took: +(G.t - t0).toFixed(3), st: c.st, rush: LF.CANNON.RUSH, beats: (c.beats || []).length };
  });
  await sleep(150);
  const a1 = await E(() => LF.deploySnds);
  check('aimed while still building, it hurries: done within CANNONRUSH s, every part still throwing its sparks', rush.st === 'charge' && rush.took <= rush.rush + 0.02 && rush.beats === 12, rush);
  check('...and its sound fades for the charging sound', a1.cut === a0.cut + 1 && a1.playing === 0, { before: a0, after: a1 });
  const theirs = await E(() => {
    CLEAR(); const G = LF.G, H = LF.H, c = CANNON('b', 200, H * 0.28), L = LF.cannonLook(c);
    STEPS(LF.CANNON.SET + 0.1);
    return { building: !!L.build, yaw: +L.yaw.toFixed(3), beats: (c.beats || []).length };
  });
  check('the opponent\'s cannon builds itself up the same way (facing you)', theirs.building && Math.abs(Math.abs(theirs.yaw) - Math.PI) < 0.01 && theirs.beats === 12, theirs);
  const gone = await E(async () => {
    CLEAR(); const c = CANNON('p', 200, LF.H * 0.72); STEPS(0.5); const a = LF.deploySnds; LF.G.lasers = []; LF.step(1 / 60);
    await new Promise(r => setTimeout(r, 100)); return { a, b: LF.deploySnds };
  });
  check('one destroyed while building: its sound fades with it', gone.b.cut === gone.a.cut + 1 && gone.b.playing === 0, gone);

  // ---------- its beam over: it powers down where it stands ----------
  const D = await E(() => LF.DOWN);
  await E(async () => { CLEAR(); CANNON('p', 200, LF.H * 0.72); LF.sounds(); for (let i = 0; i < 100 && !LF.sounds().down; i++) { LF.step(1 / 60); await new Promise(r => setTimeout(r, 50)); } });   // (its sounds load while it stands)
  const pd = await E(() => {
    const G = LF.G, c = G.lasers[0]; STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1);
    const n0 = LF.laserSnds.downs; STEPS(30, () => !G.lasers.includes(c));
    const d = () => LF.downs[0], out = { cid: c.id, at: [c.x, c.y], downs: LF.downs.map(q => ({ id: q.id, x: q.x, y: q.y, sink: q.sink })), glow: G.beams.length, end: G.log.filter(e => e.type === 'beamend').pop(), mine: LF.mineAt(c.x, c.y), snd: LF.laserSnds.downs - n0, light: d().light };
    STEPS(0.32); out.at032 = { glow: G.beams.length, sink: d().sink, light: +d().light.toFixed(2) };
    STEPS(LF.DOWN.SINK[0] - 0.32 - 0.03); out.before = d().sink;
    STEPS(LF.DOWN.SHUT - LF.DOWN.SINK[0] + 0.03 + 0.02); out.shut = { sink: d().sink, beats: d().beats };
    STEPS(LF.DOWN.GONE - LF.DOWN.SHUT); out.after = LF.downs.length;
    return out;
  });
  const pb = n => pd.shut.beats.find(b => b.part === n);
  check('its beam burnt out: it is out of the game at once (as before), and powers down where it stood', !pd.end.cut && pd.downs.length === 1 && pd.downs[0].id === pd.cid && pd.downs[0].x === pd.at[0] && pd.downs[0].y === pd.at[1] && pd.downs[0].sink === 0, pd);
  check('...from its firing glow (its lights as bright as they were as it fired), its sound starting that moment', pd.light > 3 && pd.snd === 1, { light: pd.light, snd: pd.snd });
  check('...nothing finds it there (a double tap, a beam, a bomb)', pd.mine === null, pd.mine);
  check('...and it stands on, in front of the beam\'s fading glow, until the glow is gone (its lights going out with it)', pd.glow === 1 && pd.at032.glow === 0 && pd.at032.sink === 0 && pd.at032.light < 0.4 && pd.before === 0, { glow: pd.glow, at032: pd.at032, before: pd.before });
  check('its turret slumps, its hoses pop loose and its turret drops, on the clunks of its sound, and its hatch slams shut over it as the sputter ends',
    ['slump', 'hoseL', 'hoseR', 'drop', 'shut'].every(n => pb(n)) && near(pb('slump').at, 0.66) && near(pb('hoseL').at, 0.89) && near(pb('hoseR').at, 1.25) && near(pb('drop').at, 1.96) && near(pb('shut').at, D.SHUT), pd.shut.beats);
  check(`...lowered into the floor by then (${D.SINK[1]} s), and gone once its hatch has faded (${D.GONE} s)`, pd.shut.sink === 1 && pd.after === 0, { sink: pd.shut.sink, after: pd.after });
  const dry = await E(() => {
    CLEAR(); const G = LF.G, c = CANNON('p', 200, LF.H * 0.72); STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1);
    STEPS(30, () => c.st === 'fire'); G.cells[0].pow = 2; STEPS(1, () => !G.lasers.includes(c));
    return { end: G.log.filter(e => e.type === 'beamend').pop(), downs: LF.downs.length, gone: !G.lasers.includes(c) };
  });
  check('its battery run dry partway: it powers down just the same', dry.gone && dry.end && dry.end.cut && dry.downs === 1, dry);
  const zap = await E(() => {
    CLEAR(); const G = LF.G, c = CANNON('p', 200, LF.H * 0.72); STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1);
    STEPS(30, () => c.st === 'fire'); STEPS(0.5); c.st = 'gone'; G.lasers = G.lasers.filter(q => q !== c); STEPS(0.2);   // (destroyed as it fires: it vaporizes)
    return { downs: LF.downs.length };
  });
  check('one destroyed as it fires does not power down (it is gone, vaporized)', zap.downs === 0, zap);
  const away = await E(() => {
    CLEAR(); const G = LF.G, c = CANNON('p', 200, LF.H * 0.72); STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1); STEPS(30, () => !G.lasers.includes(c));
    STEPS(0.5); FREE(); LF.laser('p', 205, LF.H * 0.72); const t0 = G.t; STEPS(1, () => !LF.downs.length);
    return { took: +(G.t - t0).toFixed(3) };
  });
  check('a new cannon set down on one powering down hurries it away (lowered into the floor in a moment)', away.took <= 0.3, away);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. in the 3D arena ----------
{
  const { context, page, errors, E } = await open('?a3');
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 30000 });
  await page.waitForFunction(() => window.LFArena3D && LFArena3D.info().warmed, null, { timeout: 60000 });
  const frame = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const pose = () => E(() => { const c = LF.G.lasers[0], p = LFArena3D.parts(c); return p && { building: p.building, whole: p.whole, b: +LF.cannonLook(c).b.toFixed(3), parts: Object.fromEntries(p.parts.map(q => [q.name, { x: +(q.x - c.x).toFixed(2), y: +(q.y - c.y).toFixed(2), z: +q.z.toFixed(2), lk: q.lk }])) }; });
  const p0 = await E(() => { CLEAR(); const c = CANNON('p', 200, LF.H * 0.72); return LFArena3D.info().programs; });
  // its parts where they rest: a first cannon, drawn just after its last jolt
  await E(() => STEPS(LF.CANNON.LOCK + 0.13)); await frame();
  const rest = await pose();
  await E(() => STEPS(LF.CANNON.SET - LF.CANNON.LOCK - 0.1)); await frame();
  const built = await pose();
  // a second one, as it is set down, and partway
  await E(() => { CLEAR(); CANNON('p', 200, LF.H * 0.72); LF.step(1 / 60); }); await frame();
  const a = await pose();
  await E(() => STEPS(1.05 - 1 / 60)); await frame();
  const b = await pose();
  await E(() => STEPS(1.75)); await frame();
  const c = await pose();
  await E(() => STEPS(1.4)); await frame();
  const e = await pose();
  const more = await E(() => LFArena3D.info().programs) - p0;
  const d = (q, r) => [q.x - r.x, q.y - r.y, q.z - r.z].map(v => +v.toFixed(2));
  check('3D: while it builds, its parts are drawn in place of the whole', rest && rest.building && !rest.whole && a.building && !a.whole, { rest: rest && [rest.building, rest.whole], a: [a.building, a.whole] });
  check('3D: built, the whole model is drawn again (one draw instead of ten)', built && !built.building && built.whole, built && [built.building, built.whole]);
  check('3D: set down, the plinth halves are under the floor and apart, the turret deep under it', d(a.parts.plinthL, rest.parts.plinthL)[0] < -9 && a.parts.plinthL.z < 0 && d(a.parts.plinthR, rest.parts.plinthR)[0] > 9 && a.parts.turret.z + 9 < 0, { L: d(a.parts.plinthL, rest.parts.plinthL), R: d(a.parts.plinthR, rest.parts.plinthR), turret: a.parts.turret });
  check('3D: ...the barrel\'s sections are pulled back into the turret (the muzzle 31 back), its lights off', d(a.parts.muzzle, rest.parts.muzzle)[1] > 30 && a.parts.muzzle.lk <= 0.1, { muzzle: d(a.parts.muzzle, rest.parts.muzzle), lk: a.parts.muzzle.lk });
  check('3D: 1 s in, the plinth, deck and pillar are in place (still dark), the hoses coming up, the turret still under the floor', ['plinthL', 'plinthR', 'deck', 'pillar'].every(n => d(b.parts[n], rest.parts[n]).every(v => Math.abs(v) < 0.6) && b.parts[n].lk <= 0.1) && d(b.parts.hoseL, rest.parts.hoseL)[2] < -5 && b.parts.turret.z < 0, b.parts);
  check('3D: 2.8 s in, the turret is on its pillar and the barrel is ratcheting out, the muzzle the last part still on its way', d(c.parts.turret, rest.parts.turret).every(v => Math.abs(v) < 0.01) && d(c.parts.muzzle, rest.parts.muzzle)[1] > 0.5, { turret: d(c.parts.turret, rest.parts.turret), muzzle: d(c.parts.muzzle, rest.parts.muzzle) });
  check('3D: 4.2 s in, powered up: every part lit', Object.values(e.parts).every(q => q.lk >= 1), Object.fromEntries(Object.entries(e.parts).map(([k, q]) => [k, +q.lk.toFixed(2)])));
  check('3D: no shader was built for any of it mid-match', more <= 1, { more });
  // the hatch on the floor: dark where it opens, gone once the plinth covers it
  await E(() => { CLEAR(); FREE(); LF.battery('p', 166, LF.H * 0.72 + 6); STEPS(0.6); });
  const spot = { x: 223, y: await E(() => LF.H * 0.72 + 14) };   // inside the hatch's right half, clear of its rings and the battery's
  const floorAt = async () => { await frame(); return E(({ x, y }) => { const fl = document.querySelector('#cv0'), g = fl.getContext('2d'), q = LFArena3D.project(x, y, 0), k = fl.width / document.querySelector('#cv3').width, px = g.getImageData(Math.round(q.x * k), Math.round(q.y * k), 1, 1).data; return [px[0], px[1], px[2]]; }, spot); };
  const bare = await floorAt();
  await E(() => { FREE(); LF.laser('p', 200, LF.H * 0.72); STEPS(0.06); }); const open1 = await floorAt();
  await E(() => STEPS(0.5)); const gone = await floorAt();
  const lum = p => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
  check('3D: a hatch opens in the floor where it comes up (dark there), and is gone once it is up', lum(open1) < 0.4 * lum(bare) && lum(gone) > 0.75 * lum(bare), { bare, open: open1, gone });
  // its beam over: the same model powers down, and is lowered back into the floor through its hatch
  const pr0 = await E(() => LFArena3D.info().programs);
  await E(() => { CLEAR(); const c = CANNON('p', 200, LF.H * 0.72); STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1); STEPS(30, () => !LF.G.lasers.includes(c)); LF.G.shake = 0; window.__dc = c; });   // (its beam's hits shake the arena: still, to measure its parts)
  const dn = async () => { await frame(); return E(() => { const c = window.__dc, p = LFArena3D.parts(c), d = LF.downs[0]; return { d: d && { t: +d.t.toFixed(3), sink: +d.sink.toFixed(3) }, building: p && p.building, parts: p && Object.fromEntries(p.parts.map(q => [q.name, { x: +(q.x - c.x).toFixed(2), y: +(q.y - c.y).toFixed(2), z: +q.z.toFixed(2) }])), live: LFArena3D.info().live }; }); };
  const q0 = await dn();
  await E(() => STEPS(0.6)); const q1 = await dn();
  await E(() => STEPS(0.2)); const q2 = await dn();
  await E(() => STEPS(1.5 - 0.8)); const q15 = await dn();
  await E(() => STEPS(LF.DOWN.SINK[1] + 0.02 - 1.5)); const q3 = await dn();
  const shaft = await floorAt();
  await E(() => STEPS(LF.DOWN.GONE - LF.DOWN.SINK[1] + 0.1)); const q4 = await dn();
  const shut = await floorAt();
  const pr1 = await E(() => LFArena3D.info().programs);
  check('3D: its beam over, the same model stands on (its parts drawn, to move)', q0.d && q0.d.sink === 0 && q0.building === true, { d: q0.d, building: q0.building });
  check('3D: ...its barrel slides back into itself as its lights die (the muzzle 13 back)', q1.parts && q0.parts.muzzle.y - q1.parts.muzzle.y < -12, { at0: q0.parts.muzzle, at06: q1.parts && q1.parts.muzzle });
  check('3D: ...its turret slumps on the first clunk, and a hose has popped loose by 1.5 s', q2.parts.turret.z < q1.parts.turret.z - 1 && q15.parts.hoseL.x - q1.parts.hoseL.x < -2, { turret: [q1.parts.turret.z, q2.parts.turret.z], hoseL: [q1.parts.hoseL.x, q15.parts.hoseL.x] });   // (against 0.6 s: the beam's end shakes the arena a moment)
  check('3D: ...it is lowered into the floor (every part under it), its hatch open round it, dark', q3.parts && Object.values(q3.parts).every(q => q.z < 0) && lum(shaft) < 0.4 * lum(shut), { z: q3.parts && Object.fromEntries(Object.entries(q3.parts).map(([k, q]) => [k, q.z])), shaft, shut });
  check('3D: ...and once its hatch has shut and faded into the floor, it is gone from the scene', !q4.parts && !q4.d && q4.live < q3.live, { live: [q3.live, q4.live] });
  check('3D: no shader was built for its powering down', pr1 - pr0 <= 0, { more: pr1 - pr0 });
  check('no page errors (3D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 4. without the 3D arena: the 2D drawing comes up out of the floor a row at a time ----------
{
  const { context, page, errors, E } = await open();   // (headless and without ?a3, the 3D arena isn't fetched: the 2D one stands in)
  check('2D: the 3D arena is off here', await E(() => !LF.arena3d().on));
  await E(() => { CLEAR(); CANNON('p', 200, LF.H * 0.72); STEPS(1.2); });
  const early = await page.screenshot({ type: 'png' });
  await E(() => STEPS(2.3));
  const late = await page.screenshot({ type: 'png' });
  const px = await E(async ([e, l]) => {
    const c = LF.G.lasers[0], cv = document.querySelector('#cv'), b = cv.getBoundingClientRect(), P = (x, y) => LF.cam.project(x, y);
    const load = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const x = document.createElement('canvas'); x.width = im.width; x.height = im.height; const g = x.getContext('2d'); g.drawImage(im, 0, 0); return g; };
    const ge = await load(e), gl = await load(l), k = ge.canvas.width / innerWidth;
    const f = P(c.x, c.y), u = P(c.x + 1, c.y).x - f.x, sx = b.left + f.x, sy = b.top + f.y;   // the cannon's foot on the screen, and a board unit there
    const diff = (y0, y1) => { let n = 0, d = 0; for (let y = y0; y < y1; y += 1) for (let x = -8; x <= 8; x += 1) { const X = Math.round((sx + x * u) * k), Y = Math.round((sy + y * u) * k), p = ge.getImageData(X, Y, 1, 1).data, q = gl.getImageData(X, Y, 1, 1).data; n++; if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) > 60) d++; } return +(d / n).toFixed(3); };
    return { top: diff(-30, -20), foot: diff(3, 12), u: +u.toFixed(2) };   // its turret's top rows, and its plinth's front under its foot: what changed between 1.2 s and 3.5 s in
  }, [early.toString('base64'), late.toString('base64')]);
  check('2D: partway built, its plinth is drawn but not yet its turret\'s top (it comes up from the floor a row at a time)', px.top > 0.3 && px.foot < 0.15, px);
  const fl = await E(() => { CLEAR(); const c = CANNON('p', 200, LF.H * 0.72); STEPS(LF.CANNON.SET + 0.1); LF.aim('p', 0, -1); STEPS(30, () => !LF.G.lasers.includes(c)); STEPS(1); return LF.downs.length; });
  await page.screenshot({ type: 'png' });
  const fl2 = await E(() => { STEPS(LF.DOWN.GONE); return LF.downs.length; });
  check('2D: one powering down is drawn too, and is gone after', fl === 1 && fl2 === 0, { fl, fl2 });
  check('no page errors (2D)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 5. in a duel: on both phones ----------
const FAKE_PEER = () => {
  const ev = o => { o.h = {}; o.on = (e, f) => { (o.h[e] ||= []).push(f); return o; }; o.emit = (e, ...a) => { for (const f of o.h[e] || []) { try { f(...a); } catch (err) { console.error(String(err && err.stack || err)); } } }; };
  class Conn { constructor(peer) { ev(this); this.peer = peer; this.open = false; } send(d) { window.__bridge('send', JSON.stringify(d)); } close() { if (this.shut) return; this.shut = true; this.emit('close'); } }
  window.Peer = class { constructor(id) { ev(this); this.id = id || 'zz-guest-' + Math.random().toString(36).slice(2, 8); window.__peer = this; window.__bridge('reg', this.id).then(() => this.emit('open', this.id)); }
    connect(to) { const c = new Conn(to); window.__conn = c; window.__bridge('connect', this.id, to); return c; } destroy() {} reconnect() {} };
  window.__in = from => { const c = new Conn(from); window.__conn = c; window.__peer.emit('connection', c); };
  window.__open = () => { const c = window.__conn; c.open = true; c.emit('open'); };
  window.__data = s => { if (window.__conn) window.__conn.emit('data', JSON.parse(s)); };
};
const PEERS = {}, LINKED = new Map();
async function phone(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.exposeBinding('__bridge', async ({ page }, type, a, b) => {
    if (type === 'reg') { PEERS[a] = page; return; }
    if (type === 'connect') {
      const other = PEERS[b]; if (!other) return;
      LINKED.set(page, other); LINKED.set(other, page);
      await other.evaluate(f => window.__in(f), a);
      await Promise.all([page.evaluate(() => window.__open()), other.evaluate(() => window.__open())]);
      return;
    }
    if (type === 'send') { const other = LINKED.get(page); if (other) other.evaluate(s => window.__data(s), a).catch(() => {}); }
  });
  await context.addInitScript(FAKE_PEER);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(o => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify(o)); } }, Object.assign({ ob: DONE }, SEED, { muted: true }));
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G);
  await sleep(250);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
{
  const host = await phone();
  await host.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await host.E(() => document.querySelector('#socS [data-act="duel"]').click());
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await host.E(() => document.getElementById('lnGo').click());
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await phone('?duel=' + code);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await guest.E(() => document.getElementById('lnGo').click());
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('duel: two headless phones join through an invite link', ok);
  if (ok) {
    // the host sets one down: the guest's phone builds it up too, clanking
    await host.E(() => { const G = LF.G, f = G.p; f.slots = f.slots.map(() => null); f.cool = {}; LF.battery('p', 234, LF.H * 0.75); f.slots = f.slots.map(() => null); f.cool = {}; LF.laser('p', 200, LF.H * 0.74); });
    const g1 = await guest.E(() => new Promise(done => {
      const G = LF.G, t0 = G.t, out = {};
      const tick = () => {
        const c = G.lasers.find(o => o.own === 'b');
        if (c && !out.seen) out.seen = { b: +LF.cannonLook(c).b.toFixed(3), building: !!LF.cannonLook(c).build };
        if (c && LF.cannonLook(c).build === null && out.done == null) out.done = { beats: (c.beats || []).map(q => q.part), b: +LF.cannonLook(c).b.toFixed(3) };
        if (out.done || G.t - t0 > 7) return done(out);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    check('duel: the host\'s cannon builds itself up on the guest\'s phone too', g1.seen && g1.seen.building && g1.seen.b < 0.4, g1.seen);
    check('duel: ...its parts locking into place there, and powering up', g1.done && g1.done.beats.includes('turret') && g1.done.beats.includes('muzzle') && g1.done.beats.includes('power') && g1.done.beats.includes('ready'), g1.done);
    // the guest sets one down: on the guest's phone it builds from when the guest drew it, not from when the host's copy arrived
    const g2 = await guest.E(() => new Promise(done => {
      const G = LF.G, f = G.p; f.slots = f.slots.map(() => null); f.cool = {}; LF.battery('p', 234, LF.H * 0.72);
      setTimeout(() => {
        f.slots = f.slots.map(() => null); f.cool = {};
        const t0 = G.t, before = new Set(G.lasers.map(c => c.id)); LF.laser('p', 200, LF.H * 0.71);
        const out = {}; const tick = () => {
          const c = G.lasers.find(o => o.own === 'p' && !before.has(o.id));
          if (c && !out.seen) out.seen = { since: +(G.t - t0).toFixed(3), b: +LF.cannonLook(c).b.toFixed(3) };
          if (out.seen || G.t - t0 > 2) return done(out);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, 400);
    }));
    check('duel: on the guest\'s phone its own cannon builds from when the guest set it down, not from when the host\'s copy arrived', g2.seen && g2.seen.since > 0 && Math.abs(g2.seen.b - g2.seen.since) < 0.05, g2.seen);
    // the host's cannon fires and burns out: on the guest's phone it powers down too
    await host.E(() => { const c = LF.G.lasers.find(o => o.own === 'p'); LF.aim('p', 0, -1); window.__hc = c && c.id; });
    const g3 = await guest.E(() => new Promise(done => {
      const G = LF.G, t0 = G.t; let seen = false;
      const tick = () => {
        const d = LF.downs.find(q => q.own === 'b');
        if (d && !seen) { seen = true; return done({ id: d.id, sink: d.sink, inGame: G.lasers.some(c => c.id === d.id), glow: G.beams.length, wait: +(G.t - t0).toFixed(1) }); }
        if (G.t - t0 > 16) return done(null);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    const hEnd = await host.E(() => LF.G.log.filter(e => e.type === 'beamend').pop());
    check('duel: the host\'s cannon burns out, and on the guest\'s phone it powers down too (out of the game there, its glow fading in front of it)', g3 && hEnd && !hEnd.cut && !g3.inGame && g3.sink === 0 && g3.glow >= 1, { g3, hEnd });
  }
  check('duel: no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('duel: no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
