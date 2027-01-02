// Headless checks that bots play at a person's pace (the owner, 2027-01-01: "they just instantly put cards every second they can... there's so much stuff on the board I can't even react and
// make plays"): they rest after a move before they make the next thing, send no more at you at once than the balance says, and block as they did. Training's bots play as they did. Nothing
// is drawn. No windows. Usage: node tests/bot-pace.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true }), errors = [];
const html = fs.readFileSync(FILE, 'utf8').replace('function render() {', 'function render() { return;');
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
page.on('pageerror', e => errors.push(e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await page.route(u => u.href.split(/[?#]/)[0] === pathToFileURL(FILE).href, r => r.fulfill({ contentType: 'text/html', body: html }));
await page.addInitScript(s => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, rp: 100 } })), OB);
await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && window.LF.G);
// (short cooldowns all through, as in a match's last minute: it is the rest that has to hold them back, not their cards)
const r = await page.evaluate(() => { LF.showScr('arena'); LF.manual(true);
  const lab = o => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'match.cdAll', 0.4); for (const k in o) LFBalance.set(cfg, 'match.' + k, o[k]); LF.balanceSet('live', { cfg, src: 'a test' }); };
  const BLOCK = ['wall', 'brick', 'plasma', 'hunt', 'snatch', 'meet', 'fend', 'mirror'];   // what it does about something of yours; the rest are moves of its own
  // n bots of a skill, a minute each, a star of yours coming every 5 s: the gaps between their own moves, the most on its way at you at once, and how many of your stars got in
  // (the same dice every time: two runs differ only by what is being compared)
  const dice = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const run = (rp, n, sk) => { const gaps = [], c = { own: 0, blocks: 0, most: 0, in: 0, shots: 0, late: 0, early: 0 };
    for (let i = 0; i < n; i++) { Math.random = dice(1000 + i); const o = LFMatchmaking.makeOpponent({ rp, recent: [], matches: 99 }); LF.reset(300 + i, false); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.clock = 1e4;
      G.bot.sk = sk || o.skill; Object.assign(G.bot.deck, o.deck); Object.assign(G.b.lv, o.levels); G.p.hp = G.p.max = G.b.hp = G.b.max = 1e6; let last = null;
      const push = G.log.push; G.log.push = function (e) { if (e.type === 'hit' && e.target === 'b') c.in++; if (e.type === 'botcast') { if (e.for != null || BLOCK.includes(e.kind)) c.blocks++; else { c.own++; if (last != null) gaps.push(G.t - last); last = G.t; } } return push.call(this, e); };
      for (let t = 0, k = 0; t < 60; t += 1 / 30) { if (t >= k * 5) { G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 60 + (k++ * 53) % 280, LF.H * 0.8); c.shots++; } LF.step(1 / 30, 30); c.most = Math.max(c.most, LF.botOut()); } }
    gaps.sort((a, b) => a - b); return { median: +gaps[gaps.length >> 1].toFixed(2), quick: +(gaps.filter(x => x < 1.5).length / gaps.length).toFixed(3), perMin: +(c.own / n).toFixed(1), blocks: +(c.blocks / n).toFixed(1), most: c.most, in: +(c.in / c.shots).toFixed(3) }; };
  const t3 = () => { const go = () => run(900, 12, LFBotSkill.training(3)); go(); return go(); };   // (the first is thrown away: a little of the match before it carries over)
  const out = { rests: [0, 690, 2950].map(rp => LFBotSkill.forPlayer(rp).rest), train: [1, 2, 3, 4].map(n => LFBotSkill.training(n).rest), fresh: LFBotSkill.forPlayer(0, 'balanced', 0).rest };
  lab({}); out.top = run(2850, 24); out.low = run(100, 16); out.t3 = t3();
  lab({ botRest: 0, botOut: 20 }); out.off = run(2850, 24); out.t3off = t3();
  lab({ botRest: 2 }); out.slow = run(2850, 12); return out; });
check('every bot rests, the better ones a little less', r.rests.every(x => x > 2.5) && r.rests[0] > r.rests[1] && r.rests[1] > r.rests[2], r.rests);
check('a newcomer\'s first bots rest longer', r.fresh > r.rests[0], r.fresh);
check('the best bots: seconds between their own moves, as a person has', r.top.median >= 3.8 && r.top.perMin <= 15, r.top);
check('hardly ever two at once', r.top.quick < 0.08 && r.low.quick < 0.08, [r.top.quick, r.low.quick]);
check('they don\'t stand about either', r.top.perMin >= 7 && r.low.perMin >= 5, [r.top.perMin, r.low.perMin]);
check('much slower than with both settings off', r.off.perMin > r.top.perMin * 1.25 && r.off.quick > r.top.quick * 2, r.off);
check('no more than a few on their way at you at once', r.top.most <= 4, [r.top.most, 'off', r.off.most]);   // (two, and what an octopus or a duplicator makes of them)
check('they block as well as they did', r.top.in <= r.off.in + 0.06, [r.top.in, r.off.in]);
check('Balance Lab: twice the rest, and slower still', r.slow.perMin < r.top.perMin * 0.85, r.slow);
check('training\'s bots have no rest: as they were', r.train.every(x => x === 0) && JSON.stringify(r.t3) === JSON.stringify(r.t3off), [r.t3, r.t3off]);
check('no page errors', !errors.length, errors.slice(0, 5));
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
