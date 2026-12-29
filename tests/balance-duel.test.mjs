// Headless checks that a live duel is played with one balance (the host's, whatever either phone had), and that what the new rules add runs
// the same on both phones: each thing's time, its levels, a battery's charge, a Croaker's stomach, an 8 Ball's charge and what it drags, the
// fast second half, and a card switched off. Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/balance-duel.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', SLOW = 90000;
await needServer(WS);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 900) : ''}`); };
const nap = ms => new Promise(r => setTimeout(r, ms));

const all = [];
async function phone(name) {
  const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu'] }); all.push(browser);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); context.setDefaultTimeout(SLOW);
  await context.addInitScript(levelOne);
  await context.addInitScript(u => {
    localStorage.setItem('lf.online.url', u);
    const W0 = window.WebSocket; let last = 0;                // a real connection's trip: 60 ms, give or take 20
    window.__big = 0;
    window.WebSocket = class extends W0 { send(m) { window.__big = Math.max(window.__big, m.length); super.send(m); } set onmessage(f) { super.onmessage = e => { const at = last = Math.max(last, performance.now() + 40 + Math.random() * 40); setTimeout(() => f(e), at - performance.now()); }; } };
  }, WS);
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); LF.prog.HOST.dev.skipTutorial(); LF.prog.HOST.dev.unlockCards(); }, name);
  await page.click('#tdone [data-act="go"]'); await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home' && LFOnline.up);
  return { name, page, errors, E: (f, a) => page.evaluate(f, a) };
}
const battle = async P => { await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm'); };
const make = (P, over) => P.E(over => { const cfg = LFBalance.defaults(); for (const k in over) LFBalance.set(cfg, k, over[k]); LF.balanceSet('live', { cfg, src: 'version 9' }); return LF.BAL.id; }, over);

try {
  const A = await phone('Ana'), B = await phone('Ben');
  // each phone has heard of another balance. Ana's is far from the built-in one: it has to come over in several pieces
  const idA = await make(A, { 'spear.hp': 71, 'hand.on': false, 'wall.life': 9, 'match.late': 100 }), far = await A.E(() => { const cfg = LFBalance.defaults(); for (const p of LFBalance.paths()) { const s = LFBalance.statOf(p), v = LFBalance.get(cfg, p); if (s.group === 'feel' && s.type === 'num' && s.step < 1) LFBalance.set(cfg, p, v * 1.01); if (s.up) LFBalance.set(cfg, p, v + 0.125); } for (const [k, v] of [['spear.hp', 71], ['hand.on', false], ['wall.life', 9], ['match.late', 100]]) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'version 9' }); return { id: LF.BAL.id, n: JSON.stringify(LFBalance.pack(cfg)).length }; });
  const idB = await make(B, { 'spear.hp': 33 });
  check('two phones with different balances, one a good deal longer than a message', far.id !== idB && far.id !== idA && far.n > 1900, far);
  await battle(A); await nap(400); await battle(B);
  await Promise.all([A, B].map(async P => { await P.page.waitForSelector('#vs'); await nap(700); await P.page.click('#vs').catch(() => {}); await P.page.waitForFunction(() => LF.net.role && LF.scr === 'arena'); }));
  const role = await A.E(() => LF.net.role), host = role === 'host' ? A : B, guest = host === A ? B : A, own = { [A.name]: far.id, [B.name]: idB };
  await guest.page.waitForFunction(id => LF.BAL.id === id, own[host.name]);
  const ids = await Promise.all([host, guest].map(P => P.E(() => [LF.BAL.id, LF.CARDS.spear.hp[0], LF.cardOn('hand'), LF.BAL.src])));
  check(`both play with the host's (${host.name}'s)`, ids[0][0] === ids[1][0] && ids[0][0] === own[host.name] && ids[0][1] === ids[1][1] && ids[0][2] === ids[1][2], ids);
  // the rest with numbers both phones know, so what is checked doesn't hang on who became the host: the host changes to the built-in ones
  await host.E(() => LF.useBalance(LFBalance.defaults(), 'test run')); await guest.page.waitForFunction(() => LF.CARDS.spear.hp[0] === 50 && LF.cardOn('hand'));
  check('the host\'s numbers are the guest\'s even if they change while it waits', true);
  await Promise.all([host, guest].map(P => P.E(() => { window.free = () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.b.slots = LF.G.b.slots.map(() => null); }; LF.G.p.hp = LF.G.p.max; })));
  await Promise.all([host, guest].map(P => P.page.waitForFunction(() => LF.G.phase === 'play' && !(LF.G.gate > 0))));
  const H = await host.E(() => LF.H);

  // every construct, set down by the host and by the guest: the same clock on both phones
  const look = P => P.E(() => Object.fromEntries(LF.things().map(([k, o]) => [k + (o.own === 'p' ? 'Me' : 'Them'), { tl: o.tl, tp: o.tp, k: LF.timeK(o, k), lv: LF.levelOf(o, k), hp: o.hp / (o.max || 1), pow: o.pow, cap: o.cap, gut: o.gut, gutMax: o.gutMax }])));
  const spots = { wall: [0.25, 0.8], battery: [0.5, 0.88], mirror: [0.8, 0.7], laser: [0.5, 0.75], hand: [0.8, 0.85], spear: [0.15, 0.68], ball: [0.35, 0.68], bear: [0.2, 0.9], crawler: [0.6, 0.64] };
  await Promise.all([host, guest].map(P => P.E(async s => { for (const [k, [x, y]] of Object.entries(s)) { free(); LF.cast('p', k, x * 400, LF.H * y); await new Promise(r => setTimeout(r, 90)); } }, spots)));
  await nap(900);
  const [h, g] = await Promise.all([look(host), look(guest)]), flip = k => k.endsWith('Me') ? k.slice(0, -2) + 'Them' : k.slice(0, -4) + 'Me';
  const ks = Object.keys(h), off = ks.filter(k => !g[flip(k)] || h[k].tl == null !== (g[flip(k)].tl == null) || h[k].tl != null && (Math.abs(h[k].tl - g[flip(k)].tl) > 0.5 || h[k].tp !== g[flip(k)].tp || g[flip(k)].k == null));
  check(`${ks.length} things of both players: the same on both phones, each with the same time left (within half a second) on the same clock`, ks.length >= 16 && !off.length, { off, h, g });
  check('a battery shows its health and its charge on both', g.batteryThem && g.batteryThem.cap === 150 && g.batteryThem.pow === 150 && g.batteryThem.hp === 1 && h.batteryThem.cap === 150, [g.batteryThem, h.batteryThem]);
  await nap(6000);
  const [h2, g2] = await Promise.all([look(host), look(guest)]);
  check('mirrors (5 s) and crawlers (5 s, not sent) are gone from both, quietly', ['mirrorMe', 'mirrorThem', 'crawlerMe', 'crawlerThem'].every(k => !h2[k] && !g2[k]) && !!h2.wallMe && !!g2.wallMe, [Object.keys(h2), Object.keys(g2)]);
  const quiet = await Promise.all([host, guest].map(P => P.E(() => [LF.G.p.max - LF.G.p.hp, LF.G.b.max - LF.G.b.hp])));
  check('...and no one was hurt by it', quiet.flat().every(x => x === 0), quiet);

  // the guest's 8 Ball drags the host's wall: on the guest's phone it glides, on both it ends in the same place
  await host.E(() => { const G = LF.G; for (const L of [G.crawlers, G.hands, G.lasers, G.mirrors, G.bears, G.cells, G.shots, G.p.walls, G.b.walls]) L.length = 0; free(); LF.cast('p', 'wall', 200, LF.H * 0.58); }); await nap(500);
  await guest.E(() => { free(); LF.cast('p', 'well', 235, LF.H * 0.62); }); await nap(450);
  await guest.E(() => { const R = window.__t = []; const f = () => { const w = LF.G.b.walls[0]; if (w) R.push([performance.now(), (w.x1 + w.x2) / 2, w.y]); if (R.length < 400) requestAnimationFrame(f); }; f(); LF.roll('p', 0, -1, LF.H * 0.14); });
  await nap(3600);
  const wall = P => P.E(() => { const w = [...LF.G.p.walls, ...LF.G.b.walls][0], o = LF.G.wells[0]; return w && { x: (w.x1 + w.x2) / 2, y: w.y / LF.H, pow: o && o.pow, cap: o && o.cap, tl: o && o.tl }; });
  const [wh, wg] = await Promise.all([wall(host), wall(guest)]), tr = await guest.E(() => window.__t), steps = tr.slice(1).map((q, i) => Math.hypot(q[1] - tr[i][1], q[2] - tr[i][2]) / Math.max(1, (q[0] - tr[i][0]) / 16.7));
  check('an 8 Ball of the guest\'s drags the host\'s wall', wh && Math.hypot(wh.x - 200, (wh.y - 0.58) * H) > 12, wh);
  check('...to the same place on both phones, its charge running down on both', wh && wg && Math.abs(wh.x - wg.x) < 2 && Math.abs(wh.y + wg.y - 1) < 0.006 && Math.abs(wh.pow - wg.pow) < 6 && wh.pow < 80, [wh, wg]);
  check('...and it glides there, never jumping', Math.max(...steps) < 4, Math.max(...steps));

  // a Croaker's stomach, seen from the other side
  await host.E(() => { const G = LF.G; G.p.walls.length = G.wells.length = 0; free(); LF.cast('p', 'frog', 200, LF.H * 0.62); }); await nap(300);
  await guest.E(() => { free(); LF.cast('p', 'crawler', 200, LF.H * 0.6); }); await nap(400);
  await host.E(() => { const o = LF.G.frogs[0], q = LF.G.crawlers[0]; LF.lick('p', q.x - o.x, q.y - 6 - o.y, o); }); await nap(2100);
  const [fh, fg] = [await look(host), await look(guest)];
  check('a Croaker of the host\'s eats the guest\'s crawler: half its stomach is left, on both phones', fh.frogMe && fg.frogThem && fh.frogMe.gut === 50 && fg.frogThem.gut === 50 && fg.frogThem.gutMax === 100, [fh.frogMe, fg.frogThem]);

  // the fast half comes to both, whoever's clock it is
  await host.E(() => { LF.G.clock = 61; free(); }); await nap(300);
  await Promise.all([host, guest].map(P => P.E(() => { free(); LF.cast('p', 'wall', 100, LF.H * 0.8); }))); await nap(2200);
  const late = await Promise.all([host, guest].map(P => P.E(() => [LF.late(), LF.G.p.slots.find(Boolean).dur, LF.G.b.slots.find(Boolean).dur, LF.G.log.filter(l => l.type === 'fast').length])));
  check('the last minute\'s half cooldowns reach both phones, for what is cooling already too', late.every(x => x[0] && x[1] === 5.25 && Math.abs(x[2] - 5.25) < 0.2 && x[3] === 1), late);

  // a newer balance, published meanwhile, and the end of the duel
  const newer = await make(guest, { 'spear.hp': 91 }), still = await guest.E(() => LF.CARDS.spear.hp[0]);
  check('a balance published meanwhile changes nothing in this match', still === 50 && newer !== idB, [still, newer]);
  await host.E(() => { LF.G.b.hp = 1; LF.prog.hurt('b', 50); });
  await guest.page.waitForFunction(() => LF.G.phase === 'over' || LF.G.winner); await nap(1500);
  // over, both stay in the match's room through the winner's film and the results, to talk (since 2026-12-23), until they leave the results: then they are out of it at once
  await Promise.all([host, guest].map(P => P.page.waitForFunction(() => LFUI.results.open && !LFUI.results.film)));
  const still2 = await Promise.all([host, guest].map(P => P.E(() => !!LF.net.role && !!LF.net.room))); check('over: both are still in the room while the results are up', still2.every(Boolean), still2);
  await guest.page.click('.btns [data-act="home"]'); const gone = await guest.page.waitForFunction(() => !LF.net.role && !LF.net.room, null, { timeout: 5000 }).then(() => true, () => false); check('...and leaving them, the guest is out of it at once', gone, await guest.E(() => [LF.net.role, LF.net.mode]));
  const there = await host.E(() => !!LFUI.results.open); await host.page.click('.btns [data-act="home"]'); const gone2 = await host.page.waitForFunction(() => !LF.net.role && !LF.net.room, null, { timeout: 5000 }).then(() => true, () => false); check('...the host\'s results stay up till it leaves them too', there && gone2, [there, gone2]);
  await guest.E(() => LF.prog.practice());
  check('after it the guest plays with its own again, the newest', await guest.E(() => LF.CARDS.spear.hp[0]) === 91);
  const big = Math.max(...await Promise.all([host, guest].map(P => P.E(() => window.__big))));
  check('no message came near the server\'s limit of 8,192', big < 7000, big);
  check('no page errors', !A.errors.length && !B.errors.length, [A.errors, B.errors]);
} catch (e) { fail++; console.log('FAIL  ' + (e.stack || e).slice(0, 900)); }
for (const b of all) await b.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
