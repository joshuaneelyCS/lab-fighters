// Headless checks for the match music and its DJ: in every match one player is picked at random to be "on Aux", a banner says so,
// and a song from their records plays through the match, its drop landing as the striped wall drops; a long match loops it on the
// beat. Off in the menus and with the sound off. The DJ up past the far wall (his booth, two speakers, headphones) is in the 3D scene.
// Chrome's headless shell, no windows; the audio clock runs for real.
// Usage: node tests/dj-aux.test.mjs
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
const NAMES = { 'bass-house': 'Noxinity', 'bass-battle': 'Blue Ice', 'concrete-veil': 'Phase Shift', 'flashpoint': 'Stillblade', 'nightshade': 'Fallout', 'catalyst': 'Overload', 'malicia': 'Malicia', 'acid-loop': 'Acid Loop', 'crash-course': 'Crash Course', 'daybreak': 'Daybreak', 'redline': 'Redline', 'tumbao': 'TUMBAO', 'low-end': 'Flashpoint', 'main-event': 'Main Event' };
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(o = {}) {
  const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([own, muted, songs]) => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', sv: 2,
    ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own },
    pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, songs } })), [ALL, !!o.muted, o.songs || []]);
  await page.goto(URL_ + (o.query || '?frame=0'));
  await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 20000 });
  await sleep(300);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
const until = async (page, fn, ms = 10000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (err) { return false; } };
const banner = E => E(() => { const b = document.getElementById('auxB'); return { shown: !b.hidden, who: b.querySelector('b').textContent, song: b.querySelector('small').textContent }; });

// ---- 1. the records: one song is everyone's, the rest come out of cases (js/core/looks.js); someone from before that has them all ----
{
  const { context, E, errors } = await open({ songs: ['bass-house', 'nope', 'bass-house', 'raw-contour'] });
  const r = await E(() => ({ cfg: LF_CONFIG.songs.map(s => [s.id, s.starter, s.col]), mine: LFProgress.songs(), saved: LFProgress.pro.songs }));
  check('fourteen songs, the first everyone\'s, each with a colour of its own', r.cfg.length === 14 && r.cfg.every((s, i) => !!s[1] === !i) && r.cfg.every(s => /^#[0-9a-f]{6}$/i.test(s[2])) && new Set(r.cfg.map(s => s[2])).size === 14, r.cfg);
  check('a player from before has them all', Object.keys(NAMES).every(id => r.mine.includes(id)), r.mine);
  check('a save keeps only songs that are won, and one that is out of the game for now', Array.isArray(r.saved) && r.saved.join() === 'raw-contour,bass-battle,concrete-veil,flashpoint,nightshade,catalyst,malicia,acid-loop,crash-course,daybreak,redline,tumbao,low-end,main-event', r.saved);
  check('a song out of the game isn\'t played, picked or won', await E(() => !LFProgress.songs().includes('raw-contour') && !LFProgress.setSong('raw-contour') && !LFLooks.inPool('song', 'raw-contour')));
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 2. who's on Aux: picked at random each match, the banner says who and what ----
{
  const { context, page, E, errors } = await open({ muted: true });
  await E(() => LF.prog.practice());
  await sleep(400);
  const a = await E(() => ({ aux: LF.G.aux, foe: document.getElementById('foeN').textContent }));
  check('a practice match has someone on Aux, playing a song they have', a.aux && ['p', 'b'].includes(a.aux.who) && a.aux.id in NAMES && a.aux.match, a.aux);
  const b = await banner(E);
  const want = a.aux.who === 'p' ? 'You’re on Aux' : a.foe + '’s on Aux', name = NAMES[a.aux.id];
  check('the banner names who is on Aux and the song', b.shown && b.who === want && b.song === name, b);
  await sleep(3600);
  check('the banner goes after a few seconds', !(await banner(E)).shown);
  const picks = await E(() => { const n = { p: 0, b: 0 }; for (const s of LF_CONFIG.songs) n[s.id] = 0; for (let i = 0; i < 900; i++) { LF.reset(); const x = LF.G.aux; n[x.who]++; n[x.id]++; } return n; });
  check('over many matches each player is on Aux about half the time', picks.p > 350 && picks.b > 350, picks);
  check('and every song comes up', Object.keys(NAMES).every(id => picks[id] > 20), picks);
  const sb = await E(() => { LF.prog.sandbox(); return { aux: LF.G.aux, gate: LF.G.gate }; });
  await sleep(300);
  check('the Sandbox plays its own music (the Lab Game Loop), with no banner', sb.aux && sb.aux.id === 'lab-loop' && sb.aux.sb && !sb.aux.match && !(await banner(E)).shown, sb);
  // the versus poster says whose arena it is and the record that will play, and the match keeps to it (the owner, 2026-12-23)
  for (const home of [true, false]) {
    const ok = [];
    for (let i = 0; i < 6; i++) ok.push(await E(home => { LF.goHome(); const opp = LFMatchmaking.makeOpponent(LFProgress.findRequest()); opp.rp = LFProgress.pro.rp + (home ? -5 : 5); let said = null;
      LF.prog.HOST.meet(opp, m => { said = m; }); LF.prog.startRanked(opp); const a = LF.G.aux, r = { home: said.home, song: said.song && said.song.id, who: a.who, id: a.id, at: LF.prog.RK.home }; return r; }, home));
    check(`the versus says ${home ? 'home, and their' : 'away, and your'} record: the match is there, and plays it`, ok.every(r => r.home === home && r.at === home && r.who === (home ? 'b' : 'p') && r.song && r.song === r.id), ok);
  }
  check('muted: no match music', await E(() => !LF.aux.bus));
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 3. each song plays in the match, its drop on "Go!", and stops in the menus ----
for (const song of Object.keys(NAMES)) {
  console.log(`-- ${NAMES[song]}`);
  const { context, page, E, errors } = await open();
  await page.touchscreen.tap(60, 300);   // a tap lets the page make sound (the menu music starts)
  await until(page, () => LF.ac && LF.ac.state === 'running', 5000);
  check('the home screen: no match music', await E(() => !LF.aux.bus));
  await E(id => { LF.prog.practice(); LF.G.aux.id = id; }, song);
  const on = await until(page, () => LF.aux.bus && LF.aux.pass, 15000);
  const m = await E(() => ({ id: LF.aux.id, aux: LF.G.aux.id, ac: LF.ac.state, vol: LF.aux.vol, srcs: LF.aux.srcs.length, menu: !!LF.music.bus, gate: LF.G.gate }));
  check('the match music starts in the match', on && m.id === song && m.aux === song && m.ac === 'running' && m.srcs === 1, m);
  check('the menu music is off in the match', !m.menu, m);
  check('it plays quietly, under the sound effects', m.vol > 0.15 && m.vol <= 0.5, m.vol);
  const env = await E(() => { const e = LF.aux.env[LF.aux.id]; const S = LF_SONGS[LF.aux.id]; const i0 = Math.floor(LF.barT(LF.aux.id, 2) / e.step), i1 = Math.floor(LF.barT(LF.aux.id, S.drop) / e.step);
    const mean = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += e.lo[i]; return s / (b - a); };
    return { n: e.lo.length, ok: e.lo.every(v => v >= 0 && v <= 1) && e.all.every(v => v >= 0 && v <= 1), intro: mean(i0, i1 - 8), drop: mean(i1, i1 + 256) }; });
  check('its loudness, every eighth of a beat: quiet intro, a loud drop (for the DJ and the speakers)', env.n > 1000 && env.ok && env.drop > env.intro + 0.2, env);
  await until(page, () => LF.G.gdown != null && LF.G.gdown > 0.4, 12000);
  const d = await E(() => { const B = LF.auxBeat(), lat = LF.ac.outputLatency || LF.ac.baseLatency || 0; return { sec: B.sec, since: B.since, gdown: LF.G.gdown, drop: LF.barT(LF.aux.id, LF_SONGS[LF.aux.id].drop), bpm: LF_SONGS[LF.aux.id].bpm, on: B.on, lat }; });
  const miss = d.sec - d.gdown - d.drop;
  check('its drop lands as the striped wall drops ("Go!")', d.on && Math.abs(miss) < 0.3, Object.assign(d, { miss: +miss.toFixed(3) }));
  check('the DJ counts beats from the drop', Math.abs(d.since - (d.sec - d.drop) * d.bpm / 60) < 0.01, d.since);

  // a match that outlasts the song: it crossfades from bar B back into bar A, on the beat
  const L = await E(() => { const id = LF.aux.id, S = LF_SONGS[id], A = LF.barT(id, S.loop[0]), B = LF.barT(id, S.loop[1]), drop = LF.barT(id, S.drop);
    LF.G.gdown = B - 3.5 - drop; LF.aux.g = {}; LF.auxTick(); return { A, B }; });   // as if the match were 3.5 s from the end of the loop
  await until(page, () => LF.aux.bus && LF.aux.pass, 4000);
  const s0 = await E(() => LF.auxBeat().sec);
  check('restarted near the end of its loop', Math.abs(s0 - (L.B - 3.5)) < 0.4, { s0, B: L.B });
  await sleep(1700);
  const two = await E(() => ({ srcs: LF.aux.srcs.length, next: LF.aux.next }));
  check('a second pass is lined up before the seam', two.srcs === 2 && two.next && Math.abs(two.next.off - L.A) < 0.05, two);
  await sleep(3200);
  const s1 = await E(() => ({ sec: LF.auxBeat().sec, srcs: LF.aux.srcs.length }));
  check('past the seam it plays on from bar A', s1.sec > L.A && s1.sec < L.A + 2.5, Object.assign(s1, { A: L.A }));

  await E(() => LF.goHome());
  await sleep(1500);
  const h = await E(() => ({ aux: !!LF.aux.bus, menu: !!LF.music.bus, scr: LF.scr }));
  check('home again: the match music fades out (the menu music takes over)', !h.aux && h.scr === 'home', h);
  await E(() => LF.setMuted ? LF.setMuted(true) : LF.prog.HOST.setMuted(true));
  await E(() => LF.prog.practice());
  await sleep(1500);
  check('with the sound off: no match music', await E(() => !LF.aux.bus));
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

// ---- 4. the DJ: his moves, and the booth, speakers and headphones in the 3D scene ----
{
  const { context, page, E, errors } = await open({ muted: true, query: '?frame=0&a3&av' });
  const mv = await E(() => { const out = { nan: false, moves: new Set() }; let prev = null, moved = 0;
    for (let b = -8; b < 80; b += 0.37) { const p = LFAvatar.dj(b, 0.8), bo = LFAvatar.bones(p); if (bo.some(v => !isFinite(v))) out.nan = true; if (prev) { let d = 0; for (let i = 0; i < bo.length; i++) d += Math.abs(bo[i] - prev[i]); if (d > 0.05) moved++; } prev = bo; }
    return { nan: out.nan, moved }; });
  check('the DJ keeps moving to the beat, with no broken poses', !mv.nan && mv.moved > 200, mv);
  await E(() => LF.prog.practice());
  const ok = await until(page, () => (LF.arena3d().on && LF.arena3d().info.things.includes('djdesk')) || LF.arena3d().err, 60000);
  await until(page, () => LF.arena3d().info.things.includes('phones'), 20000);
  const t = await E(() => { const n = {}; for (const k of LF.arena3d().info.things) n[k] = (n[k] || 0) + 1; return { n, err: LF.arena3d().err }; });
  check('the 3D arena has the DJ\'s booth, two speakers, and the DJ in headphones', ok && t.n.djdesk === 1 && t.n.speaker === 2 && t.n.phones === 1 && t.n.bot === 3, t);
  check('no errors', errors.length === 0, errors.slice(0, 3));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
