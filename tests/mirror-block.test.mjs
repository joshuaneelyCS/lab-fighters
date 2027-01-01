// Headless checks for the Mirror as a barrier: the other side's Salt Ninja Stars shatter on it and its Bouncy Bombs come off it (knocking it flat
// for a moment), your own shots fly past your own mirror, Acid Crawlers and Water Bears walk round it (the crawler never eats it), the bear's aim line shows that way round,
// and the Lab's level badges carry only the level and its bar. Chrome headless shell, no windows.
// Usage: node tests/mirror-block.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 1 }, copies: all(0), lvl: all(1), own: { ...all(1), battery: 0 }, bp: all(1) });

async function open(ob) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 900, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G); await noClocks(page);
  await sleep(250);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

const t = await open(OWNED());
await E(t.page, () => (document.querySelector('.nv[data-go="social"]').click(), document.querySelector('#socS [data-act="practice"]').click())); await sleep(300);
const fresh = () => E(t.page, () => { window.free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }; LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });

// ---------- 0. the numbers: a mirror's health, and the bomb's blast ----------
const num = await E(t.page, () => ({ mhp: LF.CARDS.mirror.hp, star: LF.CARDS.spear.lv, bomb: LF.CARDS.ball.lv }));
check('a mirror has 65 health at level 1', num.mhp[0] === 65, num.mhp);
check('at every level it outlasts one star of that level, and not two', num.mhp.every((h, i) => h > num.star[i] && h < 2 * num.star[i]), num);
check('the bomb\'s blast is 0.4 of a star\'s damage at every level (20 at level 1)', num.bomb[0] === 20 && num.bomb.every((v, i) => v === Math.round(num.star[i] * 0.4)), num.bomb);

// ---------- 1. a star of theirs shatters on your mirror; the next one breaks it ----------
await fresh();
const st = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.mirror('p', 200, H * 0.62); const m = G.mirrors[0], hp = G.p.hp, hp0 = m.hp;
  free('b'); LF.shoot('b', 200, H * 0.3);
  let t = 0; while (G.shots.length && t < 4) { LF.step(1 / 30); t += 1 / 30; }
  const one = { hp0, hp1: m.hp, mirrors: G.mirrors.length, shots: G.shots.length, hurt: hp - G.p.hp, crack: G.log.filter(e => e.type === 'crack').map(e => e.on), hits: G.log.filter(e => e.type === 'mirrorhit').map(e => ({ own: e.own, el: e.el, dmg: e.dmg, hp: e.hp, broke: e.broke })) };
  LF.step(0.2); free('b'); LF.shoot('b', 200, H * 0.3); const d = G.shots[G.shots.length - 1];
  t = 0; while (G.mirrors.includes(m) && t < 4) { LF.step(1 / 30); t += 1 / 30; }
  const two = { mirrors: G.mirrors.length, flies: G.shots.includes(d), starHp: d.hp, cracks: G.log.filter(e => e.type === 'crack').length, hit: G.log.filter(e => e.type === 'mirrorhit').map(e => ({ dmg: e.dmg, hp: e.hp, broke: e.broke })).pop() };
  return { one, two };
});
check('their star hits your mirror (65 health) for 50 and shatters; you are not hurt', st.one.hp0 === 65 && st.one.hp1 === 15 && st.one.crack.join() === 'mirror' && st.one.shots === 0 && st.one.hurt === 0, st.one);
check('...and the mirror is still standing, with 15 health left', st.one.mirrors === 1 && st.one.hits.length === 1 && st.one.hits[0].own === 'p' && st.one.hits[0].hp === 15 && !st.one.hits[0].broke, st.one.hits);
check('a second star breaks it, and flies on with the health the mirror didn\'t take (50 − 15)', st.two.mirrors === 0 && st.two.hit.broke && st.two.flies && st.two.starHp === 35 && st.two.cracks === 1, st.two);

// ---------- 2. your own star flies on past your own mirror ----------
await fresh();
const own = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.mirror('p', 200, H * 0.7); free('p'); LF.shoot('p', 200, H * 0.86);
  let t = 0; while (G.shots.length && t < 4) { LF.step(1 / 30); t += 1 / 30; }
  return { mirrors: G.mirrors.length, hits: G.log.filter(e => e.type === 'mirrorhit').length, strike: G.log.some(e => e.type === 'strike' || e.type === 'hit') || G.b.hp < LF.C.hp };
});
check('your own star flies on past your own mirror to their end', own.hits === 0 && own.mirrors === 1 && own.strike, own);

// ---------- 3. a bomb of theirs comes off your mirror, and both the bounce and its blast on it hurt it ----------
await fresh();
const bo = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.mirror('p', 200, H * 0.62); const m = G.mirrors[0], hp = G.p.hp;
  free('b'); LF.ball('b', 200, H * 0.3);
  let t = 0, vy = null; while (t < 6 && !G.log.some(e => e.type === 'rebound')) { LF.step(1 / 60); t += 1 / 60; }
  const d = G.shots[0]; vy = d ? d.vy : null;
  const bounce = { reb: G.log.filter(e => e.type === 'rebound').map(e => ({ on: e.on, left: e.left })), vy, mhp: m.hp, mirrors: G.mirrors.length, hurt: hp - G.p.hp };
  LF.step(0.6); const knocked = { kt: m.kt != null, dy: +(m.y - H * 0.62).toFixed(1) };
  LF.step(1.6); free('b'); LF.ball('b', m.x, H * 0.3); const d2 = G.shots[G.shots.length - 1]; d2.hp = d2.max / 3;   // once it stands again: a bomb with a third of its health left, its last hit
  t = 0; while (t < 6 && G.shots.includes(d2)) { LF.step(1 / 60); t += 1 / 60; }
  const bm = G.log.filter(e => e.type === 'boom').pop();
  return { bounce, knocked, boom: { on: bm && bm.on, dmg: bm && bm.dmg, mhp: m.hp, mirrors: G.mirrors.length, hurt: hp - G.p.hp } };
});
check('their bomb comes off your mirror, back the way it came, and the bounce takes 20 off it (the owner, 2027-01-01)', bo.bounce.reb.length === 1 && bo.bounce.reb[0].on === 'mirror' && bo.bounce.vy < 0 && bo.bounce.mhp === 45 && bo.bounce.mirrors === 1 && bo.bounce.hurt === 0, bo.bounce);
check('...it knocks it back, flat for a moment, and it stands up again', bo.knocked.kt && bo.knocked.dy > 10, bo.knocked);
check('a bomb that goes off on it (its last hit) takes another 20 off it', bo.boom.on === 'mirror' && bo.boom.dmg === 20 && bo.boom.mhp === 25 && bo.boom.mirrors === 1 && bo.boom.hurt === 0, bo.boom);

// ---------- 4. a crawler walks round a mirror, and never eats it ----------
await fresh();
const cr = await E(t.page, () => {
  const G = LF.G, H = LF.H, K = LF.CARDS.crawler; LF.mirror('p', 200, H * 0.62); const m = G.mirrors[0];
  free('b'); LF.crawl('b', 200, H * 0.4); const c = G.crawlers[0];
  let t = 0, inside = 0, maxOff = 0; const sts = new Set();
  while (t < 14 && G.crawlers.includes(c) && c.st !== 'gone') {
    LF.step(1 / 30); t += 1 / 30; sts.add(c.st);
    if (Math.abs(c.x - m.x) < m.w / 2 + K.size * 0.5 && Math.abs(c.y - m.y) < 5 + K.size * 0.5) inside++;
    maxOff = Math.max(maxOff, Math.abs(c.x - m.x));
  }
  return { half: m.w / 2, inside, maxOff: Math.round(maxOff), past: c.y > m.y + 30 || G.log.some(e => e.type === 'arrive' || e.type === 'boom' || e.type === 'crawlhit') || !G.crawlers.includes(c), mirrors: G.mirrors.length, sts: [...sts], y: Math.round(c.y), my: Math.round(m.y) };
});
check('their crawler steps sideways round your mirror instead of through it', cr.inside === 0 && cr.maxOff > cr.half, cr);
check('...walks on past it, and the mirror is still standing (crawlers don\'t eat mirrors)', cr.past && cr.mirrors === 1 && !cr.sts.includes('feed'), cr);

// a crawler of yours goes round your own mirror too
await fresh();
const cr2 = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.mirror('p', 120, H * 0.66); const m = G.mirrors[0]; free('p'); LF.crawl('p', 110, H * 0.86); const c = G.crawlers[0];
  let t = 0, inside = 0; while (t < 4 && c.y > m.y - 40) { LF.step(1 / 30); t += 1 / 30; if (Math.abs(c.x - m.x) < m.w / 2 && Math.abs(c.y - m.y) < 5) inside++; }
  return { inside, past: c.y < m.y - 40, x: Math.round(c.x), mirrors: G.mirrors.length };
});
check('your own crawler walks round your own mirror as well', cr2.inside === 0 && cr2.past && cr2.mirrors === 1, cr2);

// ---------- 5. a Water Bear walks round a mirror, and its aim line shows it ----------
await fresh();
const be = await E(t.page, () => {
  const G = LF.G, H = LF.H, K = LF.CARDS.bear; LF.mirror('p', 200, H * 0.62); const m = G.mirrors[0];
  free('b'); LF.bear('b', 205, H * 0.3); const route = LF.bearRoute(205, H * 0.3, 0, 1); LF.send('b', 0, 1); const b = G.bears[0];
  let t = 0, inside = 0, maxOff = 0;
  while (t < 14 && G.bears.includes(b) && b.st !== 'gone') {
    LF.step(1 / 30); t += 1 / 30;
    if (Math.abs(b.x - m.x) < m.w / 2 + K.size * 0.5 && Math.abs(b.y - m.y) < 5 + K.size * 0.5) inside++;
    maxOff = Math.max(maxOff, Math.abs(b.x - m.x));
  }
  const rIn = route.filter(p => Math.abs(p.x - m.x) < m.w / 2 + K.size * 0.5 && Math.abs(p.y - m.y) < 5 + K.size * 0.5).length;
  return { half: m.w / 2, inside, maxOff: Math.round(maxOff), gone: G.log.filter(e => e.type === 'beargone').map(e => e.how), mirrors: G.mirrors.length, rIn, rPast: route.some(p => p.y > m.y + 30), rOff: Math.round(Math.max(...route.map(p => Math.abs(p.x - m.x)))) };
});
check('their Water Bear walks round your mirror instead of through it', be.inside === 0 && be.maxOff > be.half && be.mirrors === 1, be);
check('...and on to your end', be.gone.join() === '1', be.gone);
check('the line you aim a bear with goes round mirrors the same way', be.rIn === 0 && be.rPast && be.rOff > be.half, be);

// a bear sent at a slant still gets round
await fresh();
const sl = await E(t.page, () => {
  const G = LF.G, H = LF.H, K = LF.CARDS.bear; LF.mirror('p', 150, H * 0.62); const m = G.mirrors[0];
  free('b'); LF.bear('b', 260, H * 0.3); LF.send('b', -0.35, 0.94); const b = G.bears[0];
  let t = 0, inside = 0; while (t < 14 && G.bears.includes(b) && b.st !== 'gone') { LF.step(1 / 30); t += 1 / 30; if (Math.abs(b.x - m.x) < m.w / 2 + K.size * 0.5 && Math.abs(b.y - m.y) < 5 + K.size * 0.5) inside++; }
  return { inside, gone: G.log.filter(e => e.type === 'beargone').map(e => e.how) };
});
check('a bear sent at a slant gets round it too', sl.inside === 0 && sl.gone.join() === '1', sl);
// ---------- 5a. a turned mirror (m.a, radians from level) blocks and is walked round the same way ----------
await fresh();
const tu = await E(t.page, () => {
  const G = LF.G, H = LF.H, K = LF.CARDS.crawler, inBox = (m, x, y, r) => { const a = m.a, c = Math.cos(a), s = Math.sin(a), u = (x - m.x) * c + (y - m.y) * s, v = -(x - m.x) * s + (y - m.y) * c; return Math.abs(u) < m.w / 2 + r && Math.abs(v) < 5 + r; };
  LF.mirror('p', 200, H * 0.62); const m = G.mirrors[0]; m.a = 0.6;
  free('b'); LF.shoot('b', 205, H * 0.3); let t = 0; while (G.shots.length && t < 4) { LF.step(1 / 30); t += 1 / 30; }
  const star = { crack: G.log.filter(e => e.type === 'crack').map(e => e.on), hp: m.hp };
  m.hp = m.max; LF.step(0.3); free('b'); LF.ball('b', 200, H * 0.3); const d = G.shots[G.shots.length - 1]; const vx0 = d.vx;
  t = 0; while (t < 5 && !G.log.some(e => e.type === 'rebound')) { LF.step(1 / 60); t += 1 / 60; }
  const ball = { reb: (G.log.find(e => e.type === 'rebound') || {}).on, vx0: Math.round(vx0), vx: Math.round(d.vx), vy: Math.round(d.vy) };
  G.shots = []; LF.step(0.3); free('b'); LF.crawl('b', 200, H * 0.4); const c = G.crawlers[0];
  t = 0; let inside = 0; while (t < 14 && G.crawlers.includes(c) && c.st !== 'gone') { LF.step(1 / 30); t += 1 / 30; if (inBox(m, c.x, c.y, K.size * 0.5)) inside++; }
  return { star, ball, crawl: { inside, past: c.y > m.y + 40 || !G.crawlers.includes(c) || c.st === 'gone', mirrors: G.mirrors.length } };
});
check('a turned mirror still stops their star', tu.star.crack.join() === 'mirror' && tu.star.hp === 15, tu.star);
check('a bomb glances off a turned mirror\'s face: sent sideways as well as back', tu.ball.reb === 'mirror' && tu.ball.vx0 === 0 && Math.abs(tu.ball.vx) > 50 && tu.ball.vy < 0, tu.ball);
check('a crawler walks round a turned mirror, never through it', tu.crawl.inside === 0 && tu.crawl.past && tu.crawl.mirrors === 1, tu.crawl);

// ---------- 5b. a crawler eats the other side's laser cannon ----------
await fresh();
const ln = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.battery('b', 245, H * 0.33); free('b'); LF.laser('b', 200, H * 0.35); const L = G.lasers[0]; free('p'); LF.crawl('p', 200, H * 0.8); const c = G.crawlers[0];
  const seen = []; let t = 0, txt = new Set(), g0 = null, g1 = null;
  while (t < 14 && G.crawlers.includes(c)) { LF.step(1 / 30); t += 1 / 30; if (seen[seen.length - 1] !== c.st) seen.push(c.st); if (c.st === 'gnaw' && g0 == null) g0 = t; if (g0 != null && g1 == null && c.st !== 'gnaw') g1 = t; for (const q of G.texts) txt.add(q.s); if (g1 != null && t > g1 + 0.3) break; }
  return { seen, lasers: G.lasers.length, gone: L.st, charge: Math.round(c.charge * 100) / 100, eat: g0 != null && g1 != null ? +(g1 - g0).toFixed(2) : null, txt: [...txt], log: G.log.filter(e => e.type === 'gnaw' || e.type === 'munched').map(e => e.type + ':' + e.of) };
});
check('your crawler walks into their laser cannon and stops to eat it', ln.seen.slice(0, 3).join() === 'crawl,gnaw,crawl' && ln.log.join() === 'gnaw:b,munched:b', ln);
check('it takes 1.5 s, 33 of its 50 health a second: the cannon is gone and the crawler walks on half full', ln.eat >= 1.4 && ln.eat <= 1.65 && ln.lasers === 0 && ln.gone === 'gone' && ln.charge === 0.5 && ln.txt.includes('Cannon eaten!'), ln);

await fresh();
const lc = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.battery('b', 245, H * 0.33); free('b'); LF.laser('b', 200, H * 0.35); const L = G.lasers[0]; free('p'); LF.crawl('p', 200, H * 0.8); const c = G.crawlers[0];
  let t = 0; while (t < 14 && c.st !== 'gnaw') { LF.step(1 / 30); t += 1 / 30; }
  const aimed = LF.aim('b', 0, 1); const t0 = L.t;
  LF.step(0.6); const t1 = L.t;
  t = 0; while (t < 3 && G.lasers.includes(L)) { LF.step(1 / 30); t += 1 / 30; }
  return { aimed, frozen: t1 === t0, fired: G.log.some(e => e.type === 'fire'), lasers: G.lasers.length, alive: G.crawlers.includes(c) && c.st !== 'gone' };
});
check('a cannon being eaten doesn\'t charge or fire, even aimed: it is eaten first', lc.aimed && lc.frozen && !lc.fired && lc.lasers === 0 && lc.alive, lc);

await fresh();
const lo = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.battery('p', 245, H * 0.74); free('p'); LF.laser('p', 200, H * 0.72); free('p'); LF.crawl('p', 200, H * 0.9); LF.step(3);
  return { lasers: G.lasers.length, gnaw: G.log.some(e => e.type === 'gnaw') };
});
check('it leaves your own cannons alone', lo.lasers === 1 && !lo.gnaw, lo);

await fresh();
const lf = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.battery('b', 245, H * 0.33); free('b'); LF.laser('b', 200, H * 0.35); free('p'); LF.crawl('p', 200, H * 0.8); const c = G.crawlers[0]; c.charge = 0.8;
  let t = 0; while (t < 14 && G.crawlers.includes(c) && c.st !== 'gone') { LF.step(1 / 30); t += 1 / 30; }
  const b = G.log.find(e => e.type === 'burst');
  return { burst: b && { cannon: b.cannon != null, eaten: b.eaten }, lasers: G.lasers.length, acids: G.acids.length };
});
check('a crawler that fills up on a cannon explodes there, and the cannon goes', lf.burst && lf.burst.cannon && lf.burst.eaten && lf.lasers === 0 && lf.acids >= 1, lf);

// ---------- 5c. a bomb on its last bounce goes off in the rubber hand that catches it ----------
await fresh();
const hb = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.hand('p', 200, H * 0.74); const h = G.hands[0], hp = G.p.hp;
  free('b'); LF.ball('b', 200, H * 0.3); const d = G.shots[G.shots.length - 1]; d.hp = d.max / 3;   // a third of its health left: its next hit sets it off
  let t = 0; while (t < 5 && G.shots.includes(d)) { LF.step(1 / 60); t += 1 / 60; }
  const one = { share: Math.round(h.hp / h.max * 3), gone: !!h.gone, hurt: hp - G.p.hp, boom: (G.log.filter(e => e.type === 'boom').pop() || {}).on, blast: G.log.filter(e => e.type === 'handblast').length, grab: G.log.filter(e => e.type === 'grab').length };
  LF.step(0.3); free('b'); LF.ball('b', 200, H * 0.3); const d2 = G.shots[G.shots.length - 1]; d2.hp = d2.max / 3;
  t = 0; while (t < 5 && G.shots.includes(d2)) { LF.step(1 / 60); t += 1 / 60; }
  return { one, two: { hp: h.hp, gone: !!h.gone, snap: G.log.some(e => e.type === 'snap'), hurt: hp - G.p.hp } };
});
check('a bomb on its last third that your hand catches goes off in its palm (no catch, no throw)', hb.one.boom === 'hand' && hb.one.grab === 0 && hb.one.hurt === 0, hb.one);
check('...and that costs the hand two thirds of its health', hb.one.blast === 1 && hb.one.share === 1 && !hb.one.gone, hb.one);
check('a second one snaps it', hb.two.hp === 0 && hb.two.gone && hb.two.snap && hb.two.hurt === 0, hb.two);

await fresh();
const hc = await E(t.page, () => {
  const G = LF.G, H = LF.H; LF.hand('p', 200, H * 0.74); const h = G.hands[0];
  free('b'); LF.ball('b', 200, H * 0.3); const d = G.shots[G.shots.length - 1];
  let t = 0; while (t < 3 && !G.log.some(e => e.type === 'grab')) { LF.step(1 / 60); t += 1 / 60; }
  return { grab: G.log.filter(e => e.type === 'grab').length, blast: G.log.filter(e => e.type === 'handblast').length, share: Math.round(h.hp / h.max * 3), bomb: Math.round(d.hp / d.max * 3) };
});
check('a bomb with more health than that is caught and thrown as before (a third of the hand\'s health; the bomb keeps its own)', hc.grab === 1 && hc.blast === 0 && hc.share === 2 && hc.bomb === 3, hc);

await shot(t, 'mirror-arena');
check('no errors (arena)', t.errors.length === 0, t.errors.join(' | '));

// ---------- 6. the Lab: a level badge is just the level (and an arrow once it can be upgraded), nothing over the art below it ----------
await E(t.page, () => { LF.endDuel && 0; LF.showScr('build'); }); await sleep(900);
const lab = await E(t.page, () => {
  const cells = [...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => ({ k: c.dataset.k, st: [...c.classList].find(x => x.startsWith('s-')), atoms: c.querySelectorAll('.hb .ha').length, lv: !!c.querySelector('.hb .hr b'), bar: !!c.querySelector('.hb .hbar') }));
  const own = cells.filter(c => c.st === 's-own'), bp = cells.filter(c => c.st === 's-bp');
  const hb = document.querySelector('#deckL .hcell.s-own .hb'), hx = hb && hb.closest('.hcell').getBoundingClientRect(), r = hb && hb.getBoundingClientRect();
  return { own: own.length, ownAtoms: own.reduce((n, c) => n + c.atoms, 0), ownLv: own.every(c => c.lv), bp: bp.map(c => ({ k: c.k, atoms: c.atoms })), rows: [...document.querySelectorAll('#cardsL .hcell.s-own .hb')].map(b => b.children.length), badgeH: r ? +(r.height / hx.height).toFixed(3) : null };
});
check('every card you own shows its level, with no atoms under them', lab.own >= 8 && lab.ownAtoms === 0 && lab.ownLv, lab);
check('each of those badges is one row: the level and its bar', lab.rows.length >= 8 && lab.rows.every(n => n === 1), { rows: lab.rows, badgeH: lab.badgeH });
check('a blueprint says Blueprint, with no atoms either', lab.bp.length === 1 && lab.bp[0].k === 'battery' && lab.bp[0].atoms === 0, lab.bp);
await shot(t, 'mirror-lab');
await E(t.page, () => LF.openSheet('mirror')); await sleep(900);
const stats = await E(t.page, () => [...document.querySelectorAll('div > span')].filter(e => /^(Width|Health|Reflects)$/.test(e.textContent.trim()) && e.nextElementSibling && e.nextElementSibling.tagName === 'B').map(e => e.textContent.trim() + ' ' + e.nextElementSibling.textContent.trim()));
check('the Mirror\'s statistics list its health: 65, +7 at the next level', stats.includes('Health 65+7'), stats);
await E(t.page, () => LF.closeSheet(true)); await sleep(400);
check('no errors (Lab)', t.errors.length === 0, t.errors.join(' | '));

await t.context.close();
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
