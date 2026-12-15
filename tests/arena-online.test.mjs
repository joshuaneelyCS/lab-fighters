// Headless checks for home and away (index.html, "home and away"; js/arena-kit.js, wire and forMatch): a live duel is fought in
// the host's home arena on both phones. Alice has made a lab of her own; Bob hasn't (he has the classic lab). When Alice hosts,
// both phones are in her arena: Bob's builds it for the duel from what her presence carries (once, then it's taken out again),
// his own setting is untouched, and he is back in his own room afterwards. When Bob hosts, he has none to share: both are in the club.
// The duel itself plays as before.
// The phones are drawn by the GPU (still headless, no windows). Drawn in software, both building their arena at the same moment stand still
// for longer than the 15 s the game gives the other phone to turn up. On a busy machine a phone can still stand still for longer than the
// game's 8 s search, so the phones here search for longer, each wait is SLOW, and one says so at once if a bot turns up.
// Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/arena-online.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href + '?a3';
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
const SHOTS = process.argv[3] || null;
const SLOW = 90000;   // ms: how long a step may take
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const allErrors = [];
const shot = async (P, name) => { if (SHOTS) await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

// Alice's home arena: another theme, another floor and lighting, a prop moved and one added, a decal
const ALICE = { format: 'lf-arena', v: 1, id: 'alice-lab', name: 'Alice lab', theme: 'night-shift', floor: 'concrete-pad', lighting: { preset: 'toxic-alert' },
  props: [{ asset: 'lab-console', slot: 'bench-c', id: 'console' }, { asset: 'chem-drum', slot: 'corner-fl', id: 'drum' }, { asset: 'beacon-pole', slot: 'corner-fr' }, { asset: 'meshy-lab-kit', slot: 'bench-r' }],
  decals: [{ decal: 'radiation', at: [60, 80], size: 70 }], banners: [{ banner: 'neon-lab', slot: 'wall-c' }] };

async function phone(name, arena) {
  const context = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([u, a]) => {
    if (sessionStorage.getItem('lf.test.seeded')) return;   // (once: a reload keeps what the game saved)
    sessionStorage.setItem('lf.test.seeded', '1');
    localStorage.setItem('lf.online.url', u);
    if (a) { localStorage.setItem('lf.arena.modular', 'true'); localStorage.setItem('lf.arena.home', JSON.stringify(a)); }
  }, [WS, arena || null]);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(name + ': ' + e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|WebSocket|net::|GPU stall/.test(m.text())) { errors.push(m.text()); allErrors.push(name + ': ' + m.text()); } });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120, connect: 30 }); }, name);   // (the search's own length is tests/online.test.mjs's business)
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  await page.evaluate(() => LF.prog.practice());   // the 3D arena built once beforehand, so the duel's start isn't held up by it (the game gives the other phone 15 s to turn up)
  await page.waitForFunction(() => LF.arenaKit().on && !LF.arenaKit().busy, null, { timeout: SLOW });
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));   // (drawn, too)
  await page.evaluate(() => LF.goHome());
  return { page, context, errors, name, E: (fn, arg) => page.evaluate(fn, arg) };
}
const idle = P => P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy, null, { timeout: SLOW });
async function battle(P) { await idle(P); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm', { timeout: SLOW }); }
async function intoDuel(...Ps) {     // both phones, once each has its versus screen: into the arena together, until round 1 is on
  await Promise.all(Ps.map(P => P.page.waitForSelector('#vs', { timeout: SLOW })));
  await Ps[0].page.waitForTimeout(500);
  await Promise.all(Ps.map(async P => {
    await P.page.click('#vs').catch(() => {});
    await P.page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK, null, { timeout: SLOW });
    if (!await P.E(() => LF.prog.RK.opp.live)) throw new Error(P.name + ' was given a bot: the phones never met in the search');
    await P.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play' || !LF.prog.RK, null, { timeout: SLOW });
    if (!await P.E(() => LF.prog.RK)) throw new Error(P.name + ': the match was called off before round 1 (the other phone took over 15 s to turn up)');
  }));
}
async function home(P) { await P.E(() => LFUI.results.skip()); await P.page.click('#res [data-act="home"]'); await P.page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home'); }
const kit = P => P.E(() => { const k = LF.arenaKit(); return { want: k.want, built: k.built, on: k.on, at: k.at, away: k.away, duel: k.duel, club: k.club, room: LF.room, arIn: k.arIn, arOut: k.arOut, sent: k.sent,
  role: LF.net.role, phase: LF.G.phase, cfg: k.cfg, props: k.room && k.room.stats ? k.room.stats.props : null, enabled: LFArenaKit.enabled(), chosen: LFArenaKit.chosen(), home: localStorage.getItem('lf.arena.home'), err: k.err, busy: k.busy, a3: LF.arena3d(), assets: !!window.LFArenaAssets }; });
const bare = c => { if (!c) return null; c = JSON.parse(JSON.stringify(c)); for (const k of ['props', 'decals', 'banners']) (c[k] || []).forEach(p => delete p.id); return JSON.stringify(c); };

try {
  const A = await phone('Alice', ALICE), B = await phone('Bob', null);
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: SLOW });
  await B.page.waitForFunction(() => LFOnline.up, null, { timeout: SLOW });
  check('both phones speak the same duel protocol (3: the host\'s arena)', await A.E(() => LFOnline.PROTO) === 3 && await B.E(() => LFOnline.PROTO) === 3);

  // ---- 1. Alice hosts: both phones in her arena ----
  await battle(A); await B.page.waitForTimeout(400); await battle(B);
  await intoDuel(A, B);
  await A.page.waitForFunction(() => LF.arenaKit().duel, null, { timeout: 60000 }).catch(() => {});
  await B.page.waitForFunction(() => LF.arenaKit().duel, null, { timeout: 60000 }).catch(() => {});
  await A.page.waitForTimeout(600);
  const a1 = await kit(A), b1 = await kit(B);
  check('Alice (searched first) hosts, Bob is the guest', a1.role === 'host' && b1.role === 'guest', [a1.role, b1.role]);
  check('the host duels in her own arena, not the club', a1.duel && a1.on && !a1.club && a1.room === 'lab' && a1.at === 'home', { duel: a1.duel, on: a1.on, club: a1.club, at: a1.at, err: a1.err });
  check('the guest duels in the host\'s arena too (built for the duel)', b1.duel && b1.on && !b1.club && b1.room === 'lab' && b1.at === 'away' && b1.built, { duel: b1.duel, on: b1.on, club: b1.club, at: b1.at, err: b1.err, away: b1.away, busy: b1.busy, a3: b1.a3 && b1.a3.on, assets: b1.assets });
  check('...the same arena on both phones: her theme, floor, lighting, props, decals and banner', bare(a1.cfg) === bare(b1.cfg) && b1.cfg && b1.cfg.floor === 'concrete-pad' && b1.cfg.lighting.preset === 'toxic-alert' && b1.props === a1.props && a1.props === 4,
    bare(a1.cfg) === bare(b1.cfg) ? { props: [a1.props, b1.props] } : { a: bare(a1.cfg), b: bare(b1.cfg) });
  check('the guest said it has it, and the host took it out of her presence again', b1.arIn && b1.arIn === (a1.arOut && a1.arOut.k) && a1.arOut.on === false && a1.sent === false, { arIn: b1.arIn, arOut: a1.arOut, sent: a1.sent });
  check('the guest\'s own setting is untouched (no lab of his own, none saved)', b1.chosen === false && b1.home === null, { want: b1.want, enabled: b1.enabled, home: b1.home });
  await shot(A, 'a01-host'); await shot(B, 'a02-guest');
  // the duel itself is the same: the guest's wall reaches the host, a hit on the guest shows on its phone
  const walls = await A.E(() => LF.G.b.walls.length);
  await B.E(() => LF.cast('p', 'wall', 195, 600));
  await A.page.waitForFunction(n => LF.G.b.walls.length > n, walls, { timeout: 30000 }).then(() => check('the duel plays as before: the guest\'s wall reaches the host', true), () => check('the duel plays as before: the guest\'s wall reaches the host', false));
  const hp0 = await B.E(() => LF.G.p.hp);
  await A.E(() => LF.prog.hurt('b', 30));
  await B.page.waitForFunction(h => LF.G.p.hp === h - 30, hp0, { timeout: 30000 }).then(() => check('...and the host\'s hit reaches the guest', true), () => check('...and the host\'s hit reaches the guest', false));
  await A.E(() => LF.prog.hurt('b', 999));
  await Promise.all([A.page.waitForSelector('#res', { timeout: 60000 }), B.page.waitForSelector('#res', { timeout: 60000 })]);
  const b1r = await kit(B);
  check('under the results the guest\'s board stays in the host\'s arena', b1r.on && b1r.at === 'away', { on: b1r.on, at: b1r.at });
  await home(A); await home(B);
  await B.E(() => LF.prog.practice());
  await B.page.waitForFunction(() => !LF.arenaKit().away && LF.arenaKit().at === 'home' && !LF.arenaKit().busy, null, { timeout: 15000 }).catch(() => {});
  const b2 = await kit(B);
  check('afterwards the guest is back in its own room (the classic lab)', !b2.away && b2.at === 'home' && b2.cfg && b2.cfg.id === 'lab' && b2.on && b2.room === 'lab', { away: b2.away, built: b2.built, on: b2.on, room: b2.room });
  await B.E(() => LF.goHome()); await B.page.waitForTimeout(300);

  // ---- 2. Bob hosts: he has no arena of his own, so both phones are in the club ----
  await battle(B); await A.page.waitForTimeout(400); await battle(A);
  await intoDuel(A, B);
  await A.page.waitForTimeout(800);
  const a3 = await kit(A), b3 = await kit(B);
  check('this time Bob searched first and hosts', b3.role === 'host' && a3.role === 'guest', [a3.role, b3.role]);
  check('a host who hasn\'t made a lab his own sends none', !b3.arOut && !b3.sent && !a3.arIn, { arOut: b3.arOut, arIn: a3.arIn });
  check('...so both duel in the painted club, Alice\'s own arena put away meanwhile', a3.club && b3.club && !a3.duel && !a3.on && !b3.on, { a: [a3.club, a3.duel, a3.on], b: [b3.club, b3.on] });
  await shot(A, 'a03-club-guest');
  await B.E(() => LF.prog.hurt('b', 999));
  await Promise.all([A.page.waitForSelector('#res', { timeout: 60000 }), B.page.waitForSelector('#res', { timeout: 60000 })]);
  await home(A); await home(B);
  await A.E(() => LF.prog.practice());
  await A.page.waitForFunction(() => LF.arenaKit().on && !LF.arenaKit().busy, null, { timeout: 15000 }).catch(() => {});
  const a4 = await kit(A);
  check('Alice is back in her own arena for practice', a4.on && a4.at === 'home' && a4.cfg && a4.cfg.id === 'alice-lab', { on: a4.on, at: a4.at, id: a4.cfg && a4.cfg.id });
  await shot(A, 'a04-practice');
  check('no page errors', allErrors.length === 0, allErrors.slice(0, 4).join(' | '));
} catch (e) {
  check('the test ran to the end', false, e.message.split('\n')[0] + ' ' + (e.stack || '').split('\n').find(l => l.includes('arena-online')));
  console.log('errors:', allErrors.slice(0, 6).join(' | '));
  for (const P of browser.contexts().map(c => c.pages()[0]).filter(Boolean)) {
    const st = await P.evaluate(() => { const k = LF.arenaKit(); return { name: LF.name, scr: LF.scr, role: LF.net.role, mode: LF.net.mode, phase: LF.G.phase, wait: LF.G.wait, rk: !!LF.prog.RK, want: k.want, built: k.built, on: k.on, at: k.at, away: k.away, busy: k.busy, duel: k.duel, club: k.club, arIn: k.arIn, arOut: k.arOut, err: k.err }; }).catch(e => e.message);
    console.log(JSON.stringify(st));
  }
} finally {
  await browser.close();
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
