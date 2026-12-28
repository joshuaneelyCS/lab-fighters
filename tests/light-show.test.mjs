// Headless checks for the arena's light show (js/show.js, js/song-shows.js, tools/arena3d/show.mjs): every song has one, made from the sound
// file it has now; its lights land on its notes; it comes from the end of whoever is on Aux, takes the arena at the drop and draws back in a
// breakdown; their hits send a wave of it; it dims while you draw, and is out with the sound off and once somebody has won.
// Chrome's headless shell, no windows. Usage: node tests/light-show.test.mjs   (PLAYWRIGHT_CORE, CHROME_SHELL as in the other tests)
import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import { fileURLToPath, pathToFileURL } from 'url';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
const check = (name, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${d !== '' ? '  — ' + JSON.stringify(d) : ''}`); };

// ---- the show itself, without a page ----
const W = { dispatchEvent() {}, CustomEvent: class {} }; W.window = W.globalThis = W; vm.createContext(W);
for (const f of ['js/config.js', 'js/song-shows.js', 'js/show.js', ...fs.readdirSync(path.join(root, 'js/songs')).map(f => 'js/songs/' + f)]) vm.runInContext(read(f), W);
let fresh = true; try { execFileSync('node', [path.join(root, 'tools/song_show.mjs'), '--check'], { stdio: 'pipe' }); } catch (e) { fresh = String(e.stderr); }
check('every song has a light show, made from the sound file it has now', fresh === true, fresh);
const songs = vm.runInContext('LF_CONFIG.songs', W), S = W.LF_SONGS, F = W.LFShow, at = (id, bar, beat = 0) => JSON.parse(JSON.stringify(F.at(id, S[id], S[id].t0 + W.LF_SHOWS[id].late + ((bar - 1) * 4 + beat) * 60 / S[id].bpm)));
check('each with a shape and three colours', songs.every(s => { const l = F.lookOf(s); return F.LOOKS.includes(l.look) && [l.col2, l.col3].every(c => /^#[0-9a-f]{6}$/.test(c)) && l.col3 !== l.col; }));
const nu = F.lookOf({ id: 'a-new-song', col: '#ff3cc8' }); check('a new song with only a colour gets a look by itself', F.LOOKS.includes(nu.look) && [nu.col2, nu.col3].every(c => /^#[0-9a-f]{6}$/.test(c)) && nu.col3 !== nu.col, nu);
for (const id of Object.keys(S)) {
  const d = S[id].drop; let on = 0, off = 0;
  for (let b = 1; b < 9; b++) for (let k = 0; k < 4; k++) { on += at(id, d + b, k + 0.02).kick; off += at(id, d + b, k + 0.92).kick; }
  check(`${id}: the kick is brightest on the beat`, on > off * 1.25, { on: +on.toFixed(1), off: +off.toFixed(1) });
  const before = at(id, d - 1, 1), hit = at(id, d, 0.1), after = at(id, d + 2);
  check(`${id}: before its drop the light builds near its owner's end, at the drop it sweeps the arena, then it holds it`, before.reach < 0.75 && before.build > 0 && hit.dropped < 0.2 && hit.reach === 1 && after.reach >= 0.7 && after.lift > before.lift, { before: before.reach, lift: [before.lift, after.lift] });
  const hs = Array.from({ length: W.LF_SHOWS[id].bars }, (_, b) => at(id, b + 1, 2).heat), c = at(id, d, 2);
  check(`${id}: its chorus runs wild from the drop, the intro does not, and it calms down in between`, c.heat > 0.7 && hs[0] < 0.1 && Math.min(...hs.slice(d)) < 0.5 && at(id, d + 1).turn > at(id, d).turn, { intro: hs[0], drop: +c.heat.toFixed(2) });
  let ok = true; for (let t = -3; t < S[id].dur + 3; t += 0.37) { const o = F.at(id, S[id], t); for (const v of [o.kick, o.snare, o.hat, o.lift, o.heat, o.reach, o.build, ...o.bands]) if (!(v >= 0 && v <= 1.001)) ok = false; }
  check(`${id}: every light stays between none and full, from before the song to after it`, ok);
}
const dn = id => [...W.LF_SHOWS[id].m].reduce((a, c, i) => c === '!' ? [...a, i + 1] : a, []);
check('the drops later in a song are found too, and never flash close together', songs.every(s => { const d = dn(s.id); return d.length > 1 && d.every((r, i) => !i || r - d[i - 1] >= 8); }), Object.fromEntries(songs.map(s => [s.id, dn(s.id)])));

// ---- in a match ----
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [], E = (f, a) => page.evaluate(f, a);
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(own => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', sv: 2, ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })), { spear: 1, wall: 1, crawler: 1 });
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?a3&frame=0');
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 60000 });
await page.touchscreen.tap(60, 300);
await E(() => { LF.prog.practice(); LF.bot(false); LF.G.aux = { who: 'b', id: 'bass-house', match: true }; });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 120000 });
const until = async (f, ms = 40000) => { try { await page.waitForFunction(f, null, { timeout: ms }); return true; } catch (e) { return false; } };
const lit = () => E(() => LF.arena3d().info.show);
check('the show comes up with the song', await until(() => LF.aux.bus && LF.show.k > 0.9 && LF.arena3d().info.show));
let s = await lit(); check('drawn in two draws, in the song\'s own shape', s && s.look === 'checks' && s.draws === 2, s);
check('from the far end when it is their song, from yours when it is yours', await E(async () => { const f = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); await f(); const a = LF.show.o.from; LF.G.aux.who = 'p'; await f(); const b = LF.show.o.from; LF.G.aux.who = 'b'; return a === 0 && b === 1; }));
await until(() => LF.G.gate <= 0 && LF.G.phase === 'play');
const h = await E(async () => { const f = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); LFShow.fresh(); LF.prog.hurt('b', 10); await f(); const mine = LF.show.o.hit[1]; LF.prog.hurt('p', 10); await f(); return { mine, theirs: LF.show.o.hit[1], m: LFShow.wave.v }; });
check('a hit by whoever is on Aux sends a wave of it; the other player\'s does not', h.mine === 0 && h.theirs > 0.3 && h.m > 0, h);
await E(() => { const c = document.getElementById('cv'), r = c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 5, clientX: r.left + 60, clientY: r.top + r.height * 0.6, bubbles: true })); });
check('it dims while you draw', await until(() => LF.drawing && LF.show.calm < 0.6, 8000), await E(() => LF.show.calm));
await E(() => { document.getElementById('cv').dispatchEvent(new PointerEvent('pointercancel', { pointerId: 5, bubbles: true })); });
check('and comes back after', await until(() => LF.show.calm > 0.9, 10000));
await E(() => LF.prog.HOST.setMuted(true)); check('out with the sound off', await until(() => !LF.arena3d().info.show, 15000));
await E(() => LF.prog.HOST.setMuted(false)); check('and back with it', await until(() => LF.show.k > 0.5, 30000));
await E(() => LF.prog.hurt('p', 1e7)); check('it goes out with the song once somebody has won', await until(() => LF.show.k === 0 || LF.scr !== 'arena' || !LF.arena3d().info.show, 15000));
check('no errors', errors.length === 0, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
