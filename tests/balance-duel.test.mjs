// Headless checks that a live duel is played with one balance (the host's, whatever either phone had), and that what the new rules add runs
// the same on both phones: each of the 32 constructs' time, level and health, a Capacitor's charge, what a Whirlpool draws in, whom a Mutagen Pot turns, the
// fast second half, and a card switched off. Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/balance-duel.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import { player, ready } from './player.mjs';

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
  await context.addInitScript(player, { name, spec: name === 'Ana' ? 'charge' : 'biotic' });
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await ready(page);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); LF.prog.HOST.dev.unlockCards(); }, name);
  await page.waitForFunction(() => LF.scr === 'home' && LFOnline.up);
  return { name, page, errors, E: (f, a) => page.evaluate(f, a) };
}
const battle = async P => { await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm'); };
const make = (P, over) => P.E(over => { const cfg = LFBalance.defaults(); for (const k in over) LFBalance.set(cfg, k, over[k]); LF.balanceSet('live', { cfg, src: 'version 9' }); return LF.BAL.id; }, over);

try {
  const A = await phone('Ana'), B = await phone('Ben');
  // each phone has heard of another balance. Ana's is far from the built-in one: it has to come over in several pieces
  const idA = await make(A, { 'mineral_shot.hp': 71, 'fluid_trap.on': false, 'charge_wall.life': 9, 'match.late': 100 }), far = await A.E(() => { const cfg = LFBalance.defaults(); for (const p of LFBalance.paths()) { const s = LFBalance.statOf(p), v = LFBalance.get(cfg, p); if (s.group === 'feel' && s.type === 'num' && s.step < 1) LFBalance.set(cfg, p, v * 1.01); if (s.up) LFBalance.set(cfg, p, v + 0.125); } for (const [k, v] of [['mineral_shot.hp', 71], ['fluid_trap.on', false], ['charge_wall.life', 9], ['match.late', 100]]) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'version 9' }); return { id: LF.BAL.id, n: JSON.stringify(LFBalance.pack(cfg)).length }; });
  const idB = await make(B, { 'mineral_shot.hp': 33 });
  check('two phones with different balances, one a good deal longer than a message', far.id !== idB && far.id !== idA && far.n > 1900, far);
  await battle(A); await nap(400); await battle(B);
  await Promise.all([A, B].map(async P => { await P.page.waitForSelector('#vs'); await nap(700); await P.page.click('#vs').catch(() => {}); await P.page.waitForFunction(() => LF.net.role && LF.scr === 'arena'); }));
  const role = await A.E(() => LF.net.role), host = role === 'host' ? A : B, guest = host === A ? B : A, ids0 = { [A.name]: far.id, [B.name]: idB };
  await guest.page.waitForFunction(id => LF.BAL.id === id, ids0[host.name]);
  const ids = await Promise.all([host, guest].map(P => P.E(() => [LF.BAL.id, LF.CARDS.mineral_shot.hp[0], LF.cardOn('fluid_trap'), LF.BAL.src])));
  check(`both play with the host's (${host.name}'s)`, ids[0][0] === ids[1][0] && ids[0][0] === ids0[host.name] && ids[0][1] === ids[1][1] && ids[0][2] === ids[1][2], ids);
  // the rest with numbers both phones know, so what is checked doesn't hang on who became the host: the host changes to the built-in ones
  await host.E(() => LF.useBalance(LFBalance.defaults(), 'test run')); await guest.page.waitForFunction(() => LF.CARDS.mineral_shot.hp[0] === 50 && LF.cardOn('fluid_trap'));
  check('the host\'s numbers are the guest\'s even if they change while it waits', true);
  await Promise.all([host, guest].map(P => P.E(() => { window.free = () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.b.slots = LF.G.b.slots.map(() => null); }; LF.G.p.hp = LF.G.p.max; })));
  await Promise.all([host, guest].map(P => P.page.waitForFunction(() => LF.G.phase === 'play' && !(LF.G.gate > 0))));
  const H = await host.E(() => LF.H);

  // all 32, set down by the host and by the guest, a form at a time: the same clock on both phones
  const look = P => P.E(() => LF.things().map(([k, o]) => ({ k: o.card || k, me: o.own === 'p', x: Math.round((o.x1 != null ? (o.x1 + o.x2) / 2 : o.x) / 4), tl: o.tl == null ? null : o.tl, tp: o.tp, t: LF.timeK(o, k), lv: o.lv || 1, hp: o.hp / (o.max || 1) })).sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : a.me - b.me || a.x - b.x));
  const clear = () => host.E(() => { const G = LF.G; for (const L of [G.traps, G.crawlers, G.bears, G.shots, G.acids, G.blazes, G.p.walls, G.b.walls]) L.length = 0; });
  const forms = await host.E(() => ['wall', 'shot', 'trap', 'beast'].map(f => LFClass.CLASSES.map(c => c.id + '_' + f)));
  for (const list of forms) {
    await clear(); await nap(400);
    await Promise.all([host, guest].map(P => P.E(async l => { for (let i = 0; i < l.length; i++) { free(); LF.cast('p', l[i], 60 + 90 * (i % 4), LF.H * (i < 4 ? 0.62 : 0.82)); await new Promise(r => setTimeout(r, 90)); } }, list))); await nap(700);
    const [h, g] = await Promise.all([look(host), look(guest)]); g.sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : b.me - a.me || a.x - b.x);   // (his are hers)
    const off = h.map((q, i) => [q, g[i]]).filter(([a, b]) => !b || a.k !== b.k || a.me === b.me || Math.abs(a.x - b.x) > 1 || a.lv !== b.lv || Math.abs(a.hp - b.hp) > 0.02 || (a.tl == null) !== (b.tl == null) || a.tl != null && (Math.abs(a.tl - b.tl) > 0.5 || a.tp !== b.tp || b.t == null));
    check(`the eight ${list[0].split('_')[1]}s of both players: the same on both phones, each with the same time left (within half a second) on the same clock`, h.length >= 16 && h.length === g.length && !off.length, { n: [h.length, g.length], off: off.slice(0, 3) });
  }
  await clear(); await Promise.all([host, guest].map(P => P.E(() => { free(); LF.cast('p', 'mineral_shot', 100, LF.H * 0.8); free(); LF.cast('p', 'charge_trap', 300, LF.H * 0.8); }))); await nap(10800);
  const kinds = P => P.E(() => LF.things().map(([k, o]) => o.card + (o.own === 'p' ? 'Me' : 'Them')).sort().join()), left = await Promise.all([host, guest].map(kinds));
  check('a projectile nobody threw (10 s) is gone from both, quietly; the traps stay', left.every(x => x === 'charge_trapMe,charge_trapThem'), left);
  const ch = await Promise.all([host, guest].map(P => P.E(() => LF.G.traps.map(o => +(o.ch || 0).toFixed(2)))));
  check('a Capacitor\'s charge is the same on both', ch.flat().every(c => c > 0.9), ch);
  const quiet = await Promise.all([host, guest].map(P => P.E(() => [LF.G.p.max - LF.G.p.hp, LF.G.b.max - LF.G.b.hp])));
  check('...and no one was hurt by it', quiet.flat().every(x => x === 0), quiet);

  // the guest's Whirlpool draws in the host's Slinky, which would have walked past: on the guest's phone too, and it never jumps there
  await clear(); await nap(400); await guest.E(() => { free(); LF.cast('p', 'fluid_trap', 200, LF.H * 0.62); }); await nap(900);   // (their left is your left; only up is down)
  await host.E(() => { free(); LF.cast('p', 'kinetic_beast', 244, LF.H * 0.56); }); await nap(500);
  await guest.E(() => { const R = window.__t = []; const f = () => { const b = LF.G.bears[0]; if (b) R.push([performance.now(), b.x, b.y, b.trap == null ? 0 : 1]); if (R.length < 500) requestAnimationFrame(f); }; f(); });
  await host.E(() => LF.send('p', 0, -1)); const got = await host.page.waitForFunction(() => LF.G.bears[0] && LF.G.bears[0].trap != null, null, { timeout: 9000 }).then(() => true, () => false); await nap(600);
  const at = P => P.E(() => { const b = LF.G.bears[0], o = LF.G.traps[0]; return b && o && { x: b.x, y: b.y / LF.H, in: b.trap === o.id, on: o.on === b.id, hp: Math.round(b.hp) }; }), [th, tg] = await Promise.all([at(host), at(guest)]), tr = await guest.E(() => window.__t), steps = tr.slice(1).map((q, i) => Math.hypot(q[1] - tr[i][1], q[2] - tr[i][2]) / Math.max(1, (q[0] - tr[i][0]) / 16.7));
  check('a Whirlpool of the guest\'s draws in the host\'s Slinky, which is caught, on both phones', got && th && tg && th.in && tg.in && tg.on && Math.abs(th.x - tg.x) < 3 && Math.abs(th.y + tg.y - 1) < 0.01, [got, th, tg]);
  check('...and it goes there, never jumping', Math.max(...steps) < 8, Math.max(...steps));

  // the host's Mutagen Pot turns the guest's Axolotl: it is the host's now, on both
  await clear(); await nap(400); await host.E(() => { free(); LF.cast('p', 'reactive_trap', 200, LF.H * 0.62); }); await nap(900);
  await guest.E(() => { free(); LF.cast('p', 'biotic_beast', 200, LF.H * 0.56); }); await nap(500); await guest.E(() => LF.send('p', 0, -1));
  const own = P => P.E(() => LF.G.bears.map(b => [b.own, Math.round(b.hp), Math.round(b.max)].join())), turned = await host.page.waitForFunction(() => LF.G.log.some(q => q.type === 'turned'), null, { timeout: 12000 }).then(() => true, () => false); await nap(500); const [oh, og] = [await own(host), await own(guest)];
  check('a Mutagen Pot of the host\'s turns the guest\'s Axolotl: the host\'s on both phones, with the same health', turned && oh.length === 1 && og.length === 1 && oh[0][0] === 'p' && og[0][0] === 'b' && Math.abs(oh[0].split(',')[1] - og[0].split(',')[1]) <= 2 && oh[0].split(',')[2] === og[0].split(',')[2], [turned, oh, og]);

  // the fast half comes to both, whoever's clock it is
  await host.E(() => { LF.G.clock = 61; free(); }); await nap(300);
  await Promise.all([host, guest].map(P => P.E(() => { free(); LF.cast('p', 'mineral_shot', 100, LF.H * 0.8); }))); await nap(2200);
  const late = await Promise.all([host, guest].map(P => P.E(() => [LF.late(), LF.G.p.slots.find(Boolean).dur, LF.G.b.slots.find(Boolean).dur, LF.G.log.filter(l => l.type === 'fast').length])));
  check('the last minute\'s half cooldowns reach both phones, for what is cooling already too', late.every(x => x[0] && Math.abs(x[1] - 4.5) < 0.01 && Math.abs(x[2] - 4.5) < 0.2 && x[3] === 1), late);

  // a newer balance, published meanwhile, and the end of the duel
  const newer = await make(guest, { 'mineral_shot.hp': 91 }), still = await guest.E(() => LF.CARDS.mineral_shot.hp[0]);
  check('a balance published meanwhile changes nothing in this match', still === 50 && newer !== idB, [still, newer]);
  await host.E(() => { LF.G.b.hp = 1; LF.prog.hurt('b', 50); });
  await guest.page.waitForFunction(() => LF.G.phase === 'over' || LF.G.winner); await nap(1500);
  // over, both stay in the match's room through the winner's film and the results, to talk (since 2026-12-23), until they leave the results: then they are out of it at once
  await Promise.all([host, guest].map(P => P.page.waitForFunction(() => LFUI.results.open && !LFUI.results.film)));
  const still2 = await Promise.all([host, guest].map(P => P.E(() => !!LF.net.role && !!LF.net.room))); check('over: both are still in the room while the results are up', still2.every(Boolean), still2);
  await guest.page.click('.btns [data-act="home"]'); const gone = await guest.page.waitForFunction(() => !LF.net.role && !LF.net.room, null, { timeout: 5000 }).then(() => true, () => false); check('...and leaving them, the guest is out of it at once', gone, await guest.E(() => [LF.net.role, LF.net.mode]));
  const there = await host.E(() => !!LFUI.results.open); await host.page.click('.btns [data-act="home"]'); const gone2 = await host.page.waitForFunction(() => !LF.net.role && !LF.net.room, null, { timeout: 5000 }).then(() => true, () => false); check('...the host\'s results stay up till it leaves them too', there && gone2, [there, gone2]);
  await guest.E(() => LF.prog.practice());
  check('after it the guest plays with its own again, the newest', await guest.E(() => LF.CARDS.mineral_shot.hp[0]) === 91);
  const big = Math.max(...await Promise.all([host, guest].map(P => P.E(() => window.__big))));
  check('no message came near the server\'s limit of 8,192', big < 7000, big);
  check('no page errors', !A.errors.length && !B.errors.length, [A.errors, B.errors]);
} catch (e) { fail++; console.log('FAIL  ' + (e.stack || e).slice(0, 900)); }
for (const b of all) await b.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
