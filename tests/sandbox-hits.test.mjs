// Headless checks for the Sandbox's own tools (the owner's ask, 2026-12-14: "so you can prep for actual games"). Everything is in
// one options menu in the top right (the gear): the bot, the cooldowns, a − Lv N + that sets the bot's level and so its health (full
// at once), another for the level of its cards (or yours) and one for the level of yours, the damage numbers and the list of hits on or off, and Clear; all kept for next time. Every hit shows what it did: a
// number where it lands, in the colour of the side that dealt it, and the last five down the side in the bottom bar's glass (what
// hit what, for how much; ×2 on a robot). A steady burn (a beam, a crawler eating a wall) adds up into one. None of it anywhere
// else: a practice match shows no numbers.
// Chrome headless shell, no windows.
// Usage: node tests/sandbox-hits.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname)).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = { rec: { w: 3, l: 1 }, muted: true, name: '', ob: DONE, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } };

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify(s)); localStorage.removeItem('lf.sandbox'); } }, SAVE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
const E = (fn, arg) => page.evaluate(fn, arg);
const lvUI = () => E(() => { const L = document.getElementById('sbLvl'), [lo, hi] = L.querySelectorAll('button'); return { shown: getComputedStyle(document.getElementById('sbOpt')).display !== 'none', lv: L.querySelector('b').textContent, lo: lo.disabled, hi: hi.disabled, hp: LF.G.b.hp, max: LF.G.b.max, num: document.getElementById('hpBotN').textContent, list: getComputedStyle(document.getElementById('sbHits')).display !== 'none' }; });
const menuOpen = () => E(() => !document.getElementById('sbMenu').hidden);
const openMenu = async () => { if (!(await menuOpen())) { await page.click('#sbOpt', { force: true }); await page.waitForFunction(() => !document.getElementById('sbMenu').getAnimations().length, null, { timeout: 5000 }); } };
const tapLv = async (d, n = 1) => { await openMenu(); for (let i = 0; i < n; i++) { const b = `#sbLvl [data-lv="${d}"]`; if (await page.$eval(b, e => e.disabled)) break; await page.click(b, { force: true }); } };   // (a greyed-out button stops it; force: a hit's screen shake never settles while the test holds the clock)
const sandbox = async () => { await E(() => document.querySelector('.nv[data-go="sandbox"]').click()); await page.waitForFunction(() => LF.scr === "arena" && LF.prog.SB, null, { timeout: 15000 }); await E(() => { LF.manual(true); LF.bot(false); LF.G.gate = 0; }); await sleep(200); };

// ---------- 1. one options menu, in the top right ----------
await sandbox();
const m0 = await E(() => { const vis = s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0; }, o = document.getElementById('sbOpt').getBoundingClientRect();
  return { gear: vis('#sbOpt'), right: innerWidth - o.right, top: o.top, open: !document.getElementById('sbMenu').hidden, oldBar: !!document.getElementById('sbBar') || !!document.getElementById('sbCd'), lvByBar: !!document.querySelector('#hpwBot .sblv'), clearOut: vis('#sbClear') }; });
check('the Sandbox\'s top bar is one options button, top right; no bot, cooldown, level or Clear buttons out on the screen', m0.gear && m0.right < 30 && m0.top < 30 && !m0.open && !m0.oldBar && !m0.lvByBar && !m0.clearOut, m0);
await page.click('#sbOpt'); await sleep(300);
const m1 = await E(() => { const M = document.getElementById('sbMenu'), r = M.getBoundingClientRect(), hb = document.getElementById('hpwBot').getBoundingClientRect();
  return { open: !M.hidden, rows: [...M.querySelectorAll('.sbrow>b')].map(b => b.textContent), clear: !!M.querySelector('#sbClear'), within: r.left >= 0 && r.right <= innerWidth, belowBar: r.top >= hb.bottom, expanded: document.getElementById('sbOpt').getAttribute('aria-expanded'),
    fits: [...M.querySelectorAll('.sbrow')].every(w => { const [n, c] = w.children, a = n.getBoundingClientRect(), b = c.getBoundingClientRect(); return a.right <= b.left || a.bottom <= b.top; }) }; });
check('the gear opens it: Bot, Cooldown, Lifetime, both levels (no health of its own: it goes by the level), Bot cards, Your cards, Damage, Hit list and Clear, on the screen, under the bot\'s health bar', m1.open && m1.rows.join() === 'Bot,Cooldown,Lifetime,Bot level,Your level,Bot cards,Your cards,Damage,Hit list' && m1.clear && m1.within && m1.belowBar && m1.expanded === 'true', m1);
check('each row\'s name clear of its control (even in the fallback font)', m1.fits, m1);
const ink0 = await E(() => LF.G.log.length);
await page.touchscreen.tap(200, 620); await sleep(200);
const m2 = await E(n => ({ open: !document.getElementById('sbMenu').hidden, logged: LF.G.log.slice(n).map(e => e.type) }), ink0);
check('a tap on the arena closes it, and does only that', !m2.open && !m2.logged.length, m2);
await page.click('#sbOpt'); await sleep(280); await page.click('#sbOpt'); await sleep(200);
check('the gear closes it too', !(await menuOpen()));

// ---------- 2. the bot's level, in the options ----------
const l0 = await lvUI();
check('the bot\'s level: yours to start with (level 1: 250 health)', l0.shown && l0.lv === 'Lv 1' && l0.max === 250 && l0.lo && !l0.hi, l0);
await tapLv(1, 4);
const l1 = await lvUI();
check('+ raises it, and its health with it, full at once (Lv 5: 370)', l1.lv === 'Lv 5' && l1.max === 370 && l1.hp === 370 && l1.num === '370' && !l1.lo, l1);
await E(() => LF.prog.hurt('b', 40));
await tapLv(-1);
const l2 = await lvUI();
check('− lowers it: full again at the new level (Lv 4: 340)', l2.lv === 'Lv 4' && l2.max === 340 && l2.hp === 340, l2);
await tapLv(1, 98);
const l3 = await lvUI();
check('it stops at the top level (99: 3190), + greyed out', l3.lv === 'Lv 99' && l3.max === 3190 && l3.hi, l3);
await tapLv(-1, 91);
check('it is kept for next time', await E(() => JSON.parse(localStorage.getItem('lf.sandbox')).lv) === 8, await E(() => localStorage.getItem('lf.sandbox')));
await E(() => document.getElementById('sbClear').click()); await sleep(200);
check('clearing the board keeps the level', (await lvUI()).max === 460, await lvUI());

// ---------- 2b. the level of its cards ----------
const crd = () => E(() => { const L = document.getElementById('sbCrd'), [lo, hi] = L.querySelectorAll('button'); return { lv: L.querySelector('b').textContent, lo: lo.disabled, hi: hi.disabled, b: { ...LF.G.b.lv }, p: { ...LF.G.p.lv }, max: LF.G.b.max }; });
const tapCrd = async (d, n = 1, row = 'sbCrd') => { await openMenu(); for (let i = 0; i < n; i++) await page.click(`#${row} [data-clv="${d}"]`, { force: true }); };
await openMenu(); const c0 = await crd();
check('the bot\'s cards: as high as yours to start with', c0.lv === 'Yours' && c0.lo && !c0.hi && JSON.stringify(c0.b) === JSON.stringify(c0.p), c0);
await E(() => { const H = LF.H; LF.cast('b', 'wall', 120, H * 0.25); LF.cast('b', 'mirror', 290, H * 0.3); LF.cast('p', 'wall', 120, H * 0.75); LF.step(0.3); const w = LF.G.b.walls[0]; w.hp = w.max / 2; });
const stand = () => E(() => { const w = LF.G.b.walls[0], m = LF.G.mirrors[0], mine = LF.G.p.walls[0]; return { w: [w.lv, w.max, w.hp / w.max], m: [m.lv, m.w], mine: [mine.lv, mine.max] }; }), s0 = await stand();
await tapCrd(1, 8); const c1 = await crd(), s1 = await stand(), want = await E(() => ({ lv: Object.fromEntries(LFBalance.ids().map(k => [k, 8])), wall: LF.CARDS.wall.hp[7], mirror: LF.CARDS.mirror.lv[7] }));
check('+ raises every one to exactly Lv 8, the rarer ones too; yours and the bot\'s health stay', c1.lv === 'Lv 8' && Object.entries(want.lv).every(([k, v]) => c1.b[k] === v) && JSON.stringify(c1.p) === JSON.stringify(c0.p) && c1.max === c0.max, { c1, want });
check('what stands on its side has the new level at once, with the share of its health it had; yours is left alone', s1.w[0] === want.lv.wall && s1.w[1] === want.wall && s1.w[1] > s0.w[1] && Math.abs(s1.w[2] - s0.w[2]) < 0.01 && s1.m[0] === want.lv.mirror && s1.m[1] === want.mirror && s1.mine.join() === s0.mine.join(), { s0, s1, want });
check('what is drawn for it next has it too, and is as strong', await E(() => { LF.G.b.slots = LF.G.b.slots.map(() => null); LF.cast('b', 'ball', 200, LF.H * 0.2); const d = LF.G.shots.find(q => q.el === 'ball'); return d.lv === 8 && d.dmg === LF.CARDS.ball.lv[d.lv - 1]; }));
await E(() => document.getElementById('sbClear').click()); await sleep(200); await openMenu();
check('clearing the board keeps it, and it is kept for next time', (await crd()).b.wall === want.lv.wall && await E(() => JSON.parse(localStorage.getItem('lf.sandbox')).cards) === 8, await crd());
await tapCrd(-1, 8); const c2 = await crd();
check('− goes back down to yours', c2.lv === 'Yours' && c2.lo && JSON.stringify(c2.b) === JSON.stringify(c2.p), c2);
await tapCrd(1, 3); await E(() => { LF.prog.practice(); }); check('no other battle knows of it', await E(() => JSON.stringify(LF.G.b.lv) !== JSON.stringify(Object.fromEntries(LFBalance.ids().map(k => [k, 3])))));
await E(() => LF.prog.sandbox()); await E(() => { LF.manual(true); LF.bot(false); LF.G.gate = 0; }); await openMenu(); check('back in the Sandbox it is as you left it', (await crd()).lv === 'Lv 3', await crd()); await tapCrd(-1, 3);

// ---------- 2c. the level of yours ----------
// your level, and your health by it; nothing sets a health apart from its level (the owner, 2026-12-23)
{ await openMenu(); const see = () => E(() => ({ me: document.querySelector('#sbMe b').textContent, p: [LF.G.p.hp, LF.G.p.max], b: [LF.G.b.hp, LF.G.b.max], own: LFProgress.level().level, scroll: (M => [M.getBoundingClientRect().bottom <= innerHeight, M.scrollHeight - M.clientHeight])(document.getElementById('sbMenu')) }));
  const press = (q, n = 1) => E(([q, n]) => { for (let i = 0; i < n; i++) document.querySelector(q).click(); }, [q, n]);
  const a = await see(); await press('#sbMe [data-mlv="1"]', 4); const b = await see(); await press('#sbClear'); await openMenu(); const d = await see(); await press('#sbMe [data-mlv="-1"]', 4); const e = await see();
  const lv = +a.me.slice(3), hp = n => 250 + 30 * (n - 1);
  check('your level there goes up and your health with it, full at once; the level you own stays', a.p.every(v => v === hp(lv)) && b.me === 'Lv ' + (lv + 4) && b.p.every(v => v === hp(lv + 4)) && b.own === a.own, [a, b]);
  check('Clear keeps both healths at what the levels give', d.p.every(v => v === hp(lv + 4)) && JSON.stringify(d.b) === JSON.stringify(b.b), [b, d]);
  check('a level chosen again has its own health', e.p.every(v => v === hp(lv)), e); check('the menu stays on the screen', a.scroll[0], a.scroll);
  await press('#sbLvl [data-lv="1"]'); await press('#sbLvl [data-lv="-1"]'); }
const own = () => E(() => { const L = document.getElementById('sbMine'), [lo, hi] = L.querySelectorAll('button'), o = LF.save ? LF.save().lvl : null; return { lv: L.querySelector('b').textContent, bot: document.querySelector('#sbCrd b').textContent, lo: lo.disabled, hi: hi.disabled, b: { ...LF.G.b.lv }, p: { ...LF.G.p.lv }, mine: { ...o }, hp: LF.G.p.max }; });
const every = (o, n) => Object.keys(want.lv).every(k => o[k] === n);
await E(() => document.getElementById('sbClear').click()); await sleep(200); await openMenu(); const o0 = await own();
check('your cards: as you have them to start with', o0.lv === 'Normal' && o0.lo && !o0.hi && JSON.stringify(o0.p) === JSON.stringify({ ...o0.p, ...o0.mine }), o0);
await E(() => { const H = LF.H; for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.cast('p', 'wall', 120, H * 0.75); LF.cast('b', 'wall', 120, H * 0.25); LF.step(0.3); const w = LF.G.p.walls[0]; w.hp = w.max / 2; });
await tapCrd(1, 1, 'sbMine'); const o1 = await own();
check('+ starts at Lv 1, every card at exactly that, also those that come higher: the Balance Lab\'s own numbers', o1.lv === 'Lv 1' && every(o1.p, 1) && await E(() => LFBalance.ids().every(k => !LF.CARDS[k].hp || LF.CARDS[k].hp[LF.G.p.lv[k] - 1] === LF.BAL.cfg.cards[k].hp)), o1);
await tapCrd(1, 9, 'sbMine'); const o2 = await own(), q2 = await E(() => { const a = LF.G.p.walls[0], b = LF.G.b.walls[0], m = LF.CARDS.wall.hp[9]; return { a: [a.lv, a.max === m, a.hp / a.max], b: [b.lv, b.max === m] }; });
check('...and up to Lv 10; the bot\'s, as high as yours, go with them; your health stays, and what you own', o2.lv === 'Lv 10' && o2.bot === 'Yours' && every(o2.p, 10) && every(o2.b, 10) && o2.hp === o0.hp && JSON.stringify(o2.mine) === JSON.stringify(o0.mine), o2);
check('what stands on both sides has it at once, with the share of its health it had', q2.a[0] === 10 && q2.a[1] && Math.abs(q2.a[2] - 0.5) < 0.01 && q2.b[0] === 10 && q2.b[1], q2);
await tapCrd(1, 4); const o3 = await own(), q3 = await E(() => [LF.G.p.walls[0].lv, LF.G.b.walls[0].lv]);
// a Dimension Rift still waiting takes its side's new level too; one thrown keeps the size it was aimed with
await E(() => { const H = LF.H; for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.rift('p', 250, H * 0.7); LF.rift('b', 250, H * 0.3); LF.step(0.1); });
const shards = () => E(() => LF.G.rifts.map(o => [o.own, o.lv, +o.r.toFixed(3), o.st])), rAt = n => E(n => +LF.CARDS.rift.lv[n - 1].toFixed(3), n), rf0 = await shards();
await tapCrd(1, 1, 'sbMine'); await tapCrd(1, 1); const rf1 = await shards(), rw = [await rAt(10), await rAt(4), await rAt(11), await rAt(5)];
const rn = await E(() => { const c = LFBalance.defaults(), d = LF.G.rifts[0], a = d.r, tl = d.tl / LF.lifeFull('rift', 1); LFBalance.set(c, 'rift.radius', 90); LFBalance.set(c, 'rift.pLife', 24); LF.balanceSet('test', { cfg: c, src: 'test' }); const up = [d.r === LF.CARDS.rift.lv[10], d.r > a, Math.abs(d.tl / LF.lifeFull('rift', 1) - tl) < 0.01, LF.lifeFull('rift', 1)]; LF.balanceSet('test', { cfg: LFBalance.defaults(), src: 'test' }); return [...up, d.r === a]; });
check('...and a number changed in the Balance Lab as it waits: its size, and the share of its time left', rn.join() === 'true,true,true,24,true', rn);
await E(() => { LF.riftAt('p', 200, LF.H * 0.3); LF.step(0.1); }); await tapCrd(-1, 1, 'sbMine'); const rf2 = await shards(); await tapCrd(-1, 1); await E(() => { LF.G.rifts.length = 0; });
check('a Dimension Rift still waiting has it at once too, each side\'s its own; one thrown stays as it was aimed', JSON.stringify(rf0.map(q => q.slice(0, 3))) === JSON.stringify([['p', 10, rw[0]], ['b', 4, rw[1]]]) && JSON.stringify(rf1.map(q => q.slice(0, 3))) === JSON.stringify([['p', 11, rw[2]], ['b', 5, rw[3]]]) && rw[2] !== rw[0] && rf2[0][3] !== 'idle' && rf2[0][1] === 11 && rf2[0][2] === rw[2], { rf0, rf1, rf2, rw });
check('the bot\'s can have another level than yours', every(o3.p, 10) && every(o3.b, 4) && q3.join() === '10,4', { o3, q3 });
check('what you draw next is as strong as its level', await E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.cast('p', 'ball', 200, LF.H * 0.8); const d = LF.G.shots.find(q => q.el === 'ball' && q.own === 'p'); return d.lv === 10 && d.dmg === LF.CARDS.ball.lv[9]; }));
await E(() => document.getElementById('sbClear').click()); await sleep(200); await openMenu(); const o4 = await own();
check('clearing the board keeps both, and they are kept for next time', every(o4.p, 10) && every(o4.b, 4) && await E(() => { const c = JSON.parse(localStorage.getItem('lf.sandbox')); return c.mine === 10 && c.cards === 4; }), o4);
await E(() => { LF.prog.practice(); }); const o5 = await own(); check('a practice match has your cards as you have them', JSON.stringify(o5.p) === JSON.stringify(o0.p), o5);
await E(() => LF.prog.sandbox()); await E(() => { LF.manual(true); LF.bot(false); LF.G.gate = 0; }); await tapCrd(-1, 4); await tapCrd(-1, 10, 'sbMine'); const o6 = await own();
check('− goes back down to your own', o6.lv === 'Normal' && o6.lo && JSON.stringify(o6.p) === JSON.stringify(o0.p) && JSON.stringify(o6.b) === JSON.stringify(o6.p), o6);
await E(() => { const c = JSON.parse(localStorage.getItem('lf.sandbox')); c.hpP = 900; c.hpB = 900; localStorage.setItem('lf.sandbox', JSON.stringify(c)); });   // healths kept from when they could be set (2026-12-22): left out now
await page.reload(); await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
await sandbox();
const l4 = await lvUI();
check('...and so does opening the app again, whatever health was once kept (Lv 8: 460)', l4.lv === 'Lv 8' && l4.max === 460 && l4.hp === 460, l4);

// ---------- 3. every hit shows what it did ----------
const free = `const free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }, fly = () => { for (let i = 0; i < 80 && LF.G.shots.some(d => !d.staged); i++) LF.step(0.1, 60); LF.step(0.1, 60); };`;   // fly: until what was thrown has landed
const hits = () => sleep(150).then(() => E(() => ({ list: LF.hits(), rows: [...document.querySelectorAll('#sbHits .hr')].map(e => e.textContent), nums: LF.G.texts.filter(t => t.hit).map(t => t.s) })));
const star = await E(new Function(`${free} const G = LF.G, H = LF.H;
  free('b'); LF.cast('b', 'wall', 200, H * 0.3); const w = G.b.walls[0], w0 = w.hp;
  free('p'); LF.shoot('p', 200, H * 0.75); fly();
  return { lost: w0 - (G.b.walls[0] ? G.b.walls[0].hp : 0), hits: LF.hits() };`));
const h1 = await hits();
check('your star on their wall: its damage pops up at the wall', star.hits.length === 1 && star.hits[0].by === 'spear' && star.hits[0].what === 'wall' && star.hits[0].own === 'p' && star.hits[0].dmg === star.lost && h1.nums.includes('−' + star.lost), { star, h1 });
check('and is listed down the side: Star › Wall −50', h1.rows[0] === 'Star›Wall−' + star.lost, h1.rows);
const direct = await E(new Function(`${free} const G = LF.G, H = LF.H, b0 = G.b.hp; G.b.walls = [];
  free('p'); LF.shoot('p', LF.STAND ? LF.STAND.x || 200 : 200, H * 0.75); fly();
  return { lost: b0 - G.b.hp, top: LF.hits()[0] };`));
check('a star on their robot: listed as Bot, ×2, the double damage it did', direct.top.what === 'b' && direct.top.x2 && direct.top.dmg === direct.lost && direct.lost > 0, direct);
const side = await E(new Function(`${free} const G = LF.G, H = LF.H, b0 = G.b.hp;
  free('p'); LF.shoot('p', 60, H * 0.75); fly();
  return { lost: b0 - G.b.hp, top: LF.hits()[0] };`));
check('one on their line beside the robot: Bot, no ×2', side.top.what === 'b' && !side.top.x2 && side.top.dmg === side.lost && side.lost > 0, side);
const theirs = await E(new Function(`${free} const G = LF.G, H = LF.H, p0 = G.p.hp;
  free('b'); LF.shoot('b', 60, H * 0.25); fly();
  return { lost: p0 - G.p.hp, top: LF.hits()[0], rows: [...document.querySelectorAll('#sbHits .hr')].map(e => e.className) };`));
check('theirs on you: listed in their colour', theirs.top.own === 'b' && theirs.top.what === 'p' && theirs.top.dmg === theirs.lost, theirs);
const bomb = await E(new Function(`${free} const G = LF.G, H = LF.H;
  G.b.walls = []; free('b'); LF.cast('b', 'wall', 300, H * 0.35); const w = G.b.walls[0], w0 = w.hp;
  free('p'); LF.ball('p', 300, H * 0.75); const d = G.shots[G.shots.length - 1]; if (d.max) d.hp = 0.01; else d.bnc = 0; fly();   // on its last bounce: it goes off on the wall
  return { lost: w0 - Math.max(0, w.hp), top: LF.hits().find(q => q.by === 'ball') };`));
check('a bomb on a wall: Bomb › Wall, what it took', bomb.top && bomb.top.what === 'wall' && bomb.top.dmg === Math.round(bomb.lost * 10) / 10 && bomb.lost > 0, bomb);
const bite = await E(new Function(`${free} const G = LF.G, H = LF.H;
  G.b.walls = []; free('b'); LF.cast('b', 'wall', 200, H * 0.3); const w = G.b.walls[0], w0 = w.hp;
  free('p'); LF.crawl('p', 200, H * 0.75); LF.step(9, 60);
  const mine = LF.hits().filter(q => q.by === 'crawler' && q.what === 'wall');
  return { lost: w0 - Math.max(0, w.hp), n: mine.length, dmg: mine.reduce((a, q) => a + q.dmg, 0) };`));
check('a crawler eating a wall: its bites add up, not one note a bite', bite.lost > 0 && bite.n >= 1 && bite.n <= 3 && Math.abs(bite.dmg - bite.lost) < 1, bite);
const beam = await E(new Function(`${free} const G = LF.G, H = LF.H;
  G.b.walls = []; G.acids = []; free('b'); LF.cast('b', 'wall', 200, H * 0.4); const w = G.b.walls[0], w0 = w.hp;
  free('p'); LF.battery('p', 200, H * 0.82); free('p'); LF.laser('p', 200, H * 0.76); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge + 3.5, 60);
  const mine = LF.hits().filter(q => q.by === 'laser');
  return { fired: G.log.some(e => e.type === 'fire'), lost: w0 - Math.max(0, w.hp), wall: mine.filter(q => q.what === 'wall').reduce((a, q) => a + q.dmg, 0), n: mine.length, all: mine };`));
check('a laser\'s beam: what it burns adds up into one number', beam.fired && beam.lost > 0 && Math.abs(beam.wall - beam.lost) < 1 && beam.n <= 3, beam);
const clash = await E(new Function(`${free} const G = LF.G, H = LF.H; G.shots = []; G.b.walls = []; G.p.walls = [];
  free('b'); LF.cast('b', 'spear', 120, H * 0.4); free('p'); LF.shoot('p', 120, H * 0.75); fly();
  return LF.hits().filter(q => q.by === 'spear' && q.what === 'spear');`));   // (yours flies on with what it has left, onto their line)
check('a star into one waiting: both ways, full in and half back', clash.length === 2 && clash.some(q => q.own === 'p') && clash.some(q => q.own === 'b') && Math.abs(clash.find(q => q.own === 'p').dmg / 2 - clash.find(q => q.own === 'b').dmg) < 0.2, clash);
const keep = await E(() => ({ n: LF.hits().length, rows: document.querySelectorAll('#sbHits .hr').length }));
check('only the last five are listed', keep.n === 5 && keep.rows === 5, keep);
await E(() => document.getElementById('sbClear').click()); await sleep(200);
check('clearing the board clears the list', (await hits()).rows.length === 0, await hits());
const shot = await page.screenshot({ type: 'png' }).then(b => b.length);
check('the arena draws with the numbers on (a picture is taken)', shot > 10000, shot);

// ---------- 4. the damage numbers and the list of hits, each switched off and on in the options ----------
const drawn = () => E(async () => {   // the hit numbers the arena draws over a few frames
  const P = CanvasRenderingContext2D.prototype, f = P.fillText, out = [];
  P.fillText = function (t, ...a) { if (/^−/.test(t)) out.push(t); return f.call(this, t, ...a); };
  await new Promise(r => setTimeout(r, 350)); P.fillText = f; return out.length;
});
await E(new Function(`${free} const G = LF.G, H = LF.H; G.b.walls = []; free('p'); LF.shoot('p', 60, H * 0.75); fly();`));
const on0 = await drawn();
await openMenu(); await page.click('#sbMenu [data-sbtog="nums"]', { force: true }); await sleep(150);
const off0 = await drawn(), sw0 = await E(() => ({ aria: document.querySelector('[data-sbtog="nums"]').getAttribute('aria-checked'), kept: JSON.parse(localStorage.getItem('lf.sandbox')).nums, still: LF.hits().length }));
check('Damage off: the numbers stop showing (the hits are still counted)', on0 > 0 && off0 === 0 && sw0.aria === 'false' && sw0.kept === false && sw0.still > 0, { on0, off0, sw0 });
await page.click('#sbMenu [data-sbtog="list"]', { force: true }); await sleep(150);
const sw1 = await E(() => ({ aria: document.querySelector('[data-sbtog="list"]').getAttribute('aria-checked'), kept: JSON.parse(localStorage.getItem('lf.sandbox')).list, shown: getComputedStyle(document.getElementById('sbHits')).display }));
check('Hit list off: the list down the side goes', sw1.aria === 'false' && sw1.kept === false && sw1.shown === 'none', sw1);
await page.reload(); await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
await sandbox();
const sw2 = await E(() => ({ nums: LF.prog.SB.nums, list: LF.prog.SB.list, shown: getComputedStyle(document.getElementById('sbHits')).display, aria: [...document.querySelectorAll('[data-sbtog]')].map(b => b.getAttribute('aria-checked')).join() }));
check('both stay off next time (and lifetimes on)', sw2.nums === false && sw2.list === false && sw2.shown === 'none' && sw2.aria === 'true,false,false', sw2);
await openMenu(); await page.click('#sbMenu [data-sbtog="nums"]', { force: true }); await page.click('#sbMenu [data-sbtog="list"]', { force: true }); await page.click('#sbOpt', { force: true }); await sleep(150);
await E(new Function(`${free} const G = LF.G, H = LF.H; free('p'); LF.shoot('p', 60, H * 0.75); fly();`));
const back = await drawn(), sw3 = await E(() => ({ shown: getComputedStyle(document.getElementById('sbHits')).display, rows: document.querySelectorAll('#sbHits .hr').length }));
check('and on again: numbers and list back', back > 0 && sw3.shown === 'flex' && sw3.rows === 1, { back, sw3 });

// ---------- 5. none of it anywhere else ----------
await E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
await E(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
await E(() => { LF.manual(true); LF.bot(false); LF.step(6.5); });
const pr = await E(new Function(`${free} const G = LF.G, H = LF.H, b0 = G.b.hp; free('p'); LF.shoot('p', 60, H * 0.75); fly();
  return { lost: b0 - G.b.hp, hits: LF.hits().length, nums: G.texts.filter(t => t.hit).length, opt: getComputedStyle(document.getElementById('sbOpt')).display, menu: getComputedStyle(document.getElementById('sbMenu')).display, list: getComputedStyle(document.getElementById('sbHits')).display, max: G.b.max };`));
check('in practice: no numbers, no list, no options; the bot\'s health is yours (250)', pr.lost > 0 && pr.hits === 0 && pr.nums === 0 && pr.opt === 'none' && pr.menu === 'none' && pr.list === 'none' && pr.max === 250, pr);
check('no page errors', errors.length === 0, errors.join(' | '));

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
