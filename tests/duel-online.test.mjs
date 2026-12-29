// Headless checks for real matches with the eight classes, found and carried by the matchmaking server: every class's four constructs, and four older ones beside them (every one
// of those over the four matches), at levels from 1 to 140, both phones
// casting, throwing and sending at random for 25 seconds over a connection with a trip of its own. All of each player's constructs are seen on both phones, both boards are the
// same whenever they are compared, and no message is too long. What each construct does is tests/duel-kits.test.mjs. Needs npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/duel-online.test.mjs [ws url] [part/parts, such as 1/2]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import { player, ready } from './player.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const args = process.argv.slice(2), [part, parts] = (args.find(a => /^\d+\/\d+$/.test(a)) || '1/1').split('/').map(Number), WS = args.find(a => /^wss?:/.test(a)) || 'ws://127.0.0.1:8799/ws';
await needServer(WS);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 1400) : ''}`); };
const nap = ms => new Promise(r => setTimeout(r, ms)), KIT = c => ['wall', 'shot', 'trap', 'beast'].map(f => c + '_' + f), ID = { fluid_beast: 'bear', biotic_wall: 'tree', reactive_beast: 'crawler' };   // (three are an older construct through and through, by its name)

async function phone(browser, name, spec, lv, h, olds) {
  const context = await browser.newContext({ viewport: { width: 390, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }); context.setDefaultTimeout(90000);
  await context.addInitScript(u => {
    localStorage.setItem('lf.online.url', u);
    const W0 = window.WebSocket; let last = 0; window.__big = 0;                // a real connection's trip: 60 ms, give or take 20
    window.WebSocket = class extends W0 { send(m) { window.__big = Math.max(window.__big, new Blob([m]).size); super.send(m); } set onmessage(f) { super.onmessage = e => { const at = last = Math.max(last, performance.now() + 40 + Math.random() * 40); setTimeout(() => f(e), at - performance.now()); }; } };
  }, WS);
  await context.addInitScript(player, { name, spec, lv, olds });
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(name + ': ' + e.message + String(e.stack).split('\n').slice(1, 3).join(' | ')));
  await page.goto(URL_); await ready(page);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); }, name);
  await page.waitForFunction(() => LF.scr === 'home' && LFOnline.up);
  const deck = KIT(spec).concat(olds), lvs = await page.evaluate(d => d.map(k => LFRarity.fit(k, LF.ob.lvl[k])).join(), deck);   // (a rarer card has its own levels)
  return { name, spec, deck, lvs, page, errors, E: (f, a) => page.evaluate(f, a) };
}
const battle = async P => { await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm'); };
// what stands on a phone's board, as its host counts it: what it is, whose (by name), its level, its share of its health and whether it is neutralized. Not what flies: it is somewhere else a moment later
const board = P => P.E(() => { const mine = LF.net.role === 'host' ? 'p' : 'b'; return LF.things().filter(([, o]) => /^h?\d+$/.test(String(o.id)) && !(o.vol != null || o.el === 'spear' && !o.staged)).map(([k, o]) => ({ id: k + String(o.id).replace('h', ''), card: o.card || k, own: o.own === mine ? 'host' : 'guest', lv: LF.levelOf(o, k), hp: o.hp / (o.max || 1), had: (o.__h || []).map(q => q[1]), nul: LF.isNul(o) ? 1 : 0 })); });

const MATCHES = [['kinetic', 'fluid', 1, ['hand', 'battery', 'laser', 'kinetic_mirror'], ['frog', 'octo', 'puffs', 'fluid_mirror']], ['thermal', 'cryogenic', 30, ['rift', 'well', 'crayon', 'duplicator'], ['elytra', 'disco', 'laser', 'battery']],
  ['biotic', 'reactive', 77, ['fungus', 'springtail', 'hand', 'biotic_mirror'], ['duplicator', 'crayon', 'frog', 'reactive_mirror']], ['charge', 'mineral', 140, ['octo', 'elytra', 'battery', 'charge_mirror'], ['well', 'puffs', 'rift', 'mineral_mirror']]].filter((q, i) => i % parts === part - 1);
for (const [c1, c2, lv, x1, x2] of MATCHES) {
  const browsers = await Promise.all([0, 1].map(() => chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu'] }))), title = `${c1} against ${c2}, level ${lv}`;
  try {
    const [A, B] = await Promise.all([phone(browsers[0], 'Ana', c1, lv, 844, x1), phone(browsers[1], 'Ben', c2, lv, 700, x2)]);
    await battle(A); await nap(300); await battle(B);
    await Promise.all([A, B].map(async P => { await P.page.waitForSelector('#vs'); await nap(700); await P.page.click('#vs').catch(() => {}); await P.page.waitForFunction(() => LF.net.role && LF.scr === 'arena'); }));
    const host = await A.E(() => LF.net.role) === 'host' ? A : B, guest = host === A ? B : A;
    await Promise.all([A, B].map(P => P.page.waitForFunction(() => LF.G.phase === 'play' && !(LF.G.gate > 0))));
    const know = await Promise.all([host, guest].map(P => P.E(() => [LF.G.b.deck.join(), LF.G.b.deck.map(k => LF.net.foeLv[k]).join()])));
    check(`${title}: matched through the server; each phone knows the other's eight and their levels`, know[0][0] === guest.deck.join() && know[1][0] === host.deck.join() && know.every((q, i) => q[1] === (i ? host : guest).lvs), know.concat([guest.lvs, host.lvs]));
    await host.E(() => { for (const f of [LF.G.p, LF.G.b]) f.hp = f.max = 1e6; });   // (nobody wins while this looks)
    // each phone plays by itself; and notes everything it has seen, whose
    await Promise.all([host, guest].map((P, i) => P.E(([kit, seed]) => {
      const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648, C = LF.C, S = window.__seen = new Set(), at = (ms, f) => setTimeout(f, ms); let n = 0; window.__play = true;
      const look = () => { for (const o of LF.G.rifts) S.add((o.own === 'p' ? 'mine ' : 'theirs ') + 'rift');   // (not among the things: nothing hits it)
        for (const [k, o] of LF.things()) { S.add((o.own === 'p' ? 'mine ' : 'theirs ') + (o.card || k)); const h = o.__h || (o.__h = []), v = o.hp / (o.max || 1); h.push([performance.now(), v]); while (h.length > 1 && h[0][0] < performance.now() - 700) h.shift(); } requestAnimationFrame(look); }; look();
      const turn = () => { if (!window.__play) return;
        const f = kit[n++ % kit.length], g = LF.G.myc, web = f === 'springtail' && g ? [...g.own].findIndex((v, i) => v === 1 && LFMyc.Y(g, i) > LF.H * .56 && LFMyc.Y(g, i) < LF.H * .9 && rnd() < .05) : -1;   // (it lives on mycelium only)
        const x = web >= 0 ? LFMyc.X(g, web) : C.W * (.12 + .76 * rnd()), y = web >= 0 ? LFMyc.Y(g, web) : LF.H * (.54 + .36 * rnd()), ux = rnd() - .5, L = Math.hypot(ux, 1);
        LF.G.p.slots = LF.G.p.slots.map(() => null); if (LF.net.role === 'host') LF.G.b.slots = LF.G.b.slots.map(() => null);   // (the host judges whether the guest's card is ready)
        if (LF.cast('p', f, x, y)) { if (/_shot$/.test(f)) at(80 + 300 * rnd(), () => LF.net.role === 'guest' ? LF.netThrow(ux / L, -1 / L) : LF.launch('p', ux / L, -1 / L)); if (/_beast$/.test(f)) at(450, () => LF.G.crawlers.some(c => c.own === 'p' && c.st === 'idle') ? LF.sendCrawl('p', 0, -1) : LF.send('p', 0, -1));
          const to = { rift: 'riftAt', puffs: 'puffAt' }[f], aim = { frog: 'lick', octo: 'octoAim', laser: 'aim', well: 'roll' }[f], q = [ux / L, -1 / L];   // an older construct's own flick
          if (f === 'crayon' || f === 'springtail') at(500, () => LF.net.role === 'guest' ? LF.netThrow(...q) : LF.launch('p', ...q)); if (aim) at(700 + 500 * rnd(), () => LF[aim]('p', ...q)); if (to) at(f === 'puffs' ? 2600 : 700, () => LF[to]('p', C.W * (.2 + .6 * rnd()), LF.H * (.15 + .25 * rnd()))); }
        at(350 + 500 * rnd(), turn); }; turn();
    }, [P.deck, 7 + i])));
    // compared again and again as it goes on. The two are looked at a trip apart, so a thing may be new on one or just gone from the other: only what differs three looks in a row counts, and the guest's health has to be one the host had in the last 0.7 s
    const was = new Map(), hp = new Map(), off = new Set(); let most = 0, looks = 0;
    for (const end = Date.now() + 25000; Date.now() < end; looks++) {
      const [h, g] = await Promise.all([board(host), board(guest)]), G = new Map(g.map(q => [q.id, q])), now = new Set(); most = Math.max(most, h.length);
      for (const q of h) { const m = G.get(q.id); G.delete(q.id); if (!m) now.add(`${q.card} ${q.id} isn't on the guest's`); else for (const w of ['card', 'own', 'lv', 'nul']) if (q[w] !== m[w]) now.add(`${q.card} ${q.id}: ${w} ${q[w]} there, ${m[w]} here`); if (m && Math.min(q.hp, ...q.had) - m.hp > 0.011 || m && m.hp - Math.max(q.hp, ...q.had) > 0.011) { now.add(`${q.card} ${q.id}: health`); hp.set(`${q.card} ${q.id}: health`, [q.hp.toFixed(3), m.hp.toFixed(3)]); } }
      for (const q of G.values()) now.add(`${q.card} ${q.id} is only on the guest's`);
      for (const k of [...was.keys()]) if (!now.has(k)) was.delete(k);
      for (const k of now) { was.set(k, (was.get(k) || 0) + 1); if (was.get(k) === 3) off.add(k); }
      await nap(250);
    }
    await Promise.all([host, guest].map(P => P.E(() => { window.__play = false; })));
    const seen = await Promise.all([host, guest].map(P => P.E(() => [...window.__seen]))), need = (me, foe) => me.deck.map(k => 'mine ' + (ID[k] || k)).concat(foe.deck.map(k => 'theirs ' + (ID[k] || k))), missing = [need(host, guest).filter(k => !seen[0].includes(k)), need(guest, host).filter(k => !seen[1].includes(k))];
    check(`${title}: all sixteen constructs seen on both phones`, !missing.flat().length, { missing, seen: missing.flat().length ? seen : 0 });
    check(`${title}: the two boards are the same all the way (${looks} looks, up to ${most} things standing)`, looks > 20 && most >= 6 && !off.size, [...off].slice(0, 10).map(k => hp.has(k) ? k + ' ' + hp.get(k).join(' there, ') + ' here' : k));
    const big = Math.max(...await Promise.all([host, guest].map(P => P.E(() => window.__big))));
    check(`${title}: no message near the server's limit of 8,192 bytes, no page errors`, big < 7600 && !A.errors.length && !B.errors.length, { big, errors: A.errors.concat(B.errors).slice(0, 3) });
  } catch (e) { fail++; console.log('FAIL  ' + title + ' ' + (e.stack || e).slice(0, 900)); }
  await Promise.all(browsers.map(b => b.close()));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
