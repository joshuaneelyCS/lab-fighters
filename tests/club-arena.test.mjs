// Headless checks for the club: a fight against someone else (a ranked FIGHT, a duel) is in the night club, with its crowd of
// six lab bots by the stage, the DJ at his booth in the top-right corner, and a light show that follows each song's parts: real
// spotlights in the 3D scene, their beams and the pools they throw on the floor.
// Practice, the Sandbox and training stay in the lab. The top bar fits in one row there: the foe's name, the clock, and their
// cooldown slots beside their robot.
// Chrome's headless shell, no windows.
// Usage: node tests/club-arena.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(o = {}) {
  const context = await browser.newContext({ viewport: o.viewport || { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([own]) => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
    ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own },
    pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })), [ALL]);
  await page.goto(URL_ + (o.query || '?frame=0'));
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 20000 });
  await sleep(300);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
const until = async (page, fn, ms = 10000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (err) { return false; } };
const ranked = E => E(() => LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())));
const room = E => E(() => ({ room: LF.room, club: document.body.classList.contains('club'), pic: LF.arenaPic }));

// ---- 1. the light show: each song's own parts, bar by bar ----
{
  const { context, E, errors } = await open();
  const r = await E(() => {
    const at = (id, bar, on = true) => { const since = (bar - (id === 'concrete-veil' ? 9 : 8)) * 4 + 0.1;   /* the bar each song drops at */ return LFClub.state(id, { on, sec: 0, since, k: 0.5, e: 0.6, col: [255, 60, 200] }, 0); };
    const part = (id, bar, on) => at(id, bar, on).part;
    return {
      house: [part('bass-house', 2), part('bass-house', 6), part('bass-house', 8), part('bass-house', 20), part('bass-house', 36), part('bass-house', 40), part('bass-house', 50)],
      battle: [part('bass-battle', 2), part('bass-battle', 5), part('bass-battle', 8), part('bass-battle', 20), part('bass-battle', 50), part('bass-battle', 58)],
      veil: [2, 6, 9, 20, 24, 30, 57, 63, 67, 75, 79, 81].map(b => part('concrete-veil', b)),
      shows: LF_CONFIG.songs.every(s => LFClub.SHOWS[s.id] && LFClub.SHOWS[s.id].cues),
      looks: [LFClub.SHOWS['bass-house'].look, LFClub.SHOWS['bass-battle'].look],
      off: part('bass-house', 36, false),                         // a beat that isn't the song playing: no parts, just a groove
      build: [at('bass-house', 5).lit, at('bass-house', 7.9).lit],  // the riser fills the room with light
      flash: [at('bass-house', 8).strobe, at('bass-house', 20).strobe],
      mood: LFClub.mood(at('bass-house', 20)),
      rig: (() => { const fl = [70, 436, 900, 1565], R = (id, bar) => LFClub.rig(at(id, bar), 400, 700, fl);
        const g = R('bass-house', 20), b = R('bass-battle', 20), brk = R('bass-house', 36);
        return { n: g.spots.length, high: g.Z > 0, onTruss: g.spots.every(s => s.y < 0 && s.ay > 0 && s.ay < 700 && s.ax > 0 && s.ax < 400),
          wide: Math.min(...g.spots.map(s => s.ang)), narrow: Math.max(...b.spots.map(s => s.ang)), brk: brk.spots.filter(s => s.k > 0).length, glows: g.glows.length }; })(),
    };
  });
  check('Bass House: intro, build, drop, groove, the break, the second drop, the peak', r.house.join() === 'intro,build,drop,groove,brk,drop,peak', r.house);
  check('Bass Battle: intro, build, drop, groove, the break, the peak', r.battle.join() === 'intro,build,drop,groove,brk,peak', r.battle);
  check('Concrete Veil: intro, build, drop, groove, a fill, the peak, the long break, the build, back in, the peak, a breath, the last drop', r.veil.join() === 'intro,build,drop,groove,fill,peak,brk,build,drop,peak,fill,drop', r.veil);
  check('every song in the game has a show of its own', r.shows);
  check('each song has its own look (wide sweeping spotlights, narrow beams)', r.looks.join() === 'sweep,beams', r.looks);
  check('four spotlights hang on the painted truss, high up, their beams landing on the board', r.rig.n === 4 && r.rig.high && r.rig.onTruss, r.rig);
  check('Bass Battle\'s beams are narrower than Bass House\'s spotlights', r.rig.narrow < r.rig.wide, r.rig);
  check('a break: one spot, the room dark', r.rig.brk === 1, r.rig);
  check('glows on the speakers and the lamps', r.rig.glows === 4, r.rig);
  check('with no song playing, no parts: a plain groove', r.off === 'groove', r.off);
  check('the build fills the room with light as it climbs', r.build[1] > r.build[0] + 0.3, r.build);
  check('the drop opens with a big flash', r.flash[0] > 0.5 && r.flash[0] > r.flash[1], r.flash);
  check('the song\'s colour tints the models, kept light so the cards read', r.mood.length === 4 && r.mood[3] > 0 && r.mood[3] <= 0.5, r.mood);
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 2. which room: the lab for practice, the Sandbox and training; the club for a fight against someone else ----
{
  const { context, page, E, errors } = await open();
  await E(() => LF.prog.practice());
  await sleep(500);
  const pr = await room(E);
  check('practice is in the lab', pr.room === 'lab' && !pr.club && pr.pic, pr);
  check('no club lights in the lab', await E(() => LF.clubLights() === null));
  await E(() => LF.goHome());
  await sleep(400);
  await ranked(E);
  await until(page, () => LF.room === 'club' && LF.arenaPic, 5000);
  const rk = await room(E);
  check('a ranked FIGHT is in the club (its own painted room)', rk.room === 'club' && rk.club && rk.pic, rk);
  check('no light show without the 3D scene (its lights are real lights in it)', await E(() => LF.clubLights() === null));
  const px = await E(() => LF.pixels(0, 0, 40, 40)), mean = px.reduce((s, v, i) => i % 4 === 3 ? s : s + v, 0) / 4800;
  check('its picture is drawn (not a blank floor)', mean > 5, +mean.toFixed(1));
  await E(() => LF.goHome());
  await sleep(400);
  await E(() => LF.prog.practice());
  await sleep(500);
  check('a practice match after it is back in the lab', (await room(E)).room === 'lab');
  await E(() => LF.goHome());
  await sleep(400);
  await E(() => LF.prog.sandbox());
  await sleep(500);
  check('the Sandbox is in the lab', (await room(E)).room === 'lab');
  await E(() => LF.goHome());
  await sleep(400);
  await E(() => LF.tutStart(true));
  await sleep(500);
  check('training is in the lab', (await room(E)).room === 'lab');
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 3. the club's top bar: one row, their cooldown slots beside their robot ----
{
  const { context, page, E, errors } = await open();
  await E(() => document.body.classList.add('ears'));   // as on a phone with a Dynamic Island: the name and clock sit beside it
  await ranked(E);
  await until(page, () => LF.room === 'club', 5000);
  await sleep(600);
  const L = await E(() => { const R = id => { const r = document.getElementById(id).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
    const bot = LF.toScreen(LF.C.W / 2, LF.robot('b').y);
    return { name: R('foeN'), clock: R('clock'), slots: R('slotsBot'), hp: R('hpwBot'), bot, W: innerWidth }; });
  check('the foe\'s name and the clock share the top row', Math.abs((L.name.t + L.name.b) / 2 - (L.clock.t + L.clock.b) / 2) < 16 && L.name.r < L.clock.l, L);
  check('their cooldown slots are beside their robot, on the right', L.slots.l > L.bot.x + 10 && L.slots.r <= L.W && Math.abs((L.slots.t + L.slots.b) / 2 - (L.hp.t + L.hp.b) / 2) < 24, { slots: L.slots, bot: L.bot, hp: L.hp });
  check('their slots don\'t cover their health bar', L.slots.l >= L.hp.r - 2 || L.slots.t >= L.hp.b, { slots: L.slots, hp: L.hp });
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 4. the 3D club: the DJ's booth with its laptop, six lab bots in the crowd, no lab speakers (the room has its own) ----
{
  const { context, page, E, errors } = await open({ query: '?frame=0&a3&av' });
  const ch = await E(() => { let nan = false, moved = 0, prev = null; const kinds = new Set();
    for (let i = 0; i < 6; i++) for (let b = -8; b < 64; b += 0.41) { const bo = LFAvatar.bones(LFAvatar.cheer(b, 0.7, i)); if (bo.some(v => !isFinite(v))) nan = true; if (prev) { let d = 0; for (let j = 0; j < bo.length; j++) d += Math.abs(bo[j] - prev[j]); if (d > 0.05) moved++; } prev = bo; }
    return { nan, moved }; });
  check('the crowd keeps moving to the beat, with no broken poses', !ch.nan && ch.moved > 600, ch);
  const lag = await E(() => { const a = LFAvatar.bones(LFAvatar.cheer(20.3, 0.7, 0)), b = LFAvatar.bones(LFAvatar.cheer(20.3, 0.7, 3)); let d = 0; for (let j = 0; j < a.length; j++) d += Math.abs(a[j] - b[j]); return d; });
  check('and not all in step (each one their own way)', lag > 0.1, +lag.toFixed(3));
  await ranked(E);
  const ok = await until(page, () => (LF.arena3d().on && LF.arena3d().info.things.includes('djdesk')) || LF.arena3d().err, 60000);
  await until(page, () => LF.arena3d().info.things.filter(k => k === 'bot').length >= 9, 20000);
  const t = await E(() => { const n = {}; for (const k of LF.arena3d().info.things) n[k] = (n[k] || 0) + 1; return { n, err: LF.arena3d().err, room: LF.room }; });
  check('the club in 3D: the DJ\'s booth, the DJ in headphones, six in the crowd and both players', ok && t.room === 'club' && t.n.djdesk === 1 && t.n.phones === 1 && t.n.bot === 9, t);
  check('no lab speakers (the club has its own, painted)', !t.n.speaker, t.n);
  const L = await E(() => { const S = LF.clubLights(); return { look: S && S.look, lit: S && S.lit, spots: LF.arena3d().info.club }; });
  check('the club\'s spotlights are on in the 3D scene', L.lit > 0 && Array.isArray(L.spots) && L.spots.length === 4 && L.spots.some(k => k > 0), L);
  const px = await E(() => { const a = LF.pixels(0, 0, 880, 400); LF.step(0.5); const b = LF.pixels(0, 0, 880, 400); let d = 0; for (let i = 0; i < a.length; i += 4) d += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); return d / (a.length / 4); });
  check('the stage moves (lights and dancers)', px > 0.5, +px.toFixed(2));
  await E(() => LF.goHome());
  await sleep(300);
  await E(() => LF.prog.practice());
  await until(page, () => LF.room === 'lab' && LF.arena3d().info.club === null, 10000);
  check('back in the lab the stage lights are off', await E(() => LF.arena3d().info.club === null));
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 5. the picture reaches every edge of the screen (the top corners of a tall phone and the top of a short one were bare: pale bands) ----
for (const [query, want] of [['?frame=0', 'club'], ['?frame=0&arena=painted', 'lab']]) for (const [w, h] of [[440, 956], [402, 874], [375, 667], [834, 1194]]) {
  const { context, page, E, errors } = await open({ query, viewport: { width: w, height: h } });
  if (want === 'club') await ranked(E); else await E(() => LF.prog.practice());
  await page.waitForFunction(r => LF.room === r && LF.arenaPic, want, { timeout: 8000 }).catch(() => null);
  await sleep(500);
  const r = await E(() => {
    const c = document.getElementById('cv'), g = c.getContext('2d'), W = c.width, H = c.height, bare = {top: 0, left: 0, right: 0, bottom: 0};
    const count = (k, x, y, w, h) => { const d = g.getImageData(x, y, w, h).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250 || (Math.abs(d[i] - 221) < 3 && Math.abs(d[i + 1] - 226) < 3 && Math.abs(d[i + 2] - 231) < 3)) bare[k]++; };
    count('top', 0, 1, W, 1); count('bottom', 0, H - 2, W, 1); count('left', 1, 0, 1, H); count('right', W - 2, 0, 1, H);
    return { bare, W, H };
  });
  check(`the ${want}'s picture fills the screen to every edge at ${w}×${h}`, want === 'club' ? Object.values(r.bare).every(n => n === 0) : r.bare.top < r.W / 4 && r.bare.bottom < r.W / 4, r);
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
