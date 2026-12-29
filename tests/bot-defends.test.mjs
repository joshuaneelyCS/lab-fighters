// Headless checks that bots mind their robot (the owner, 2026-12-25: "it doesn't play like a human does and doesn't block many shots"): they leave a drawing to block,
// throw a star at a shot they can't block, and let fewer shots in than with the Balance Lab's switch off; training's bots don't. Nothing is drawn. No windows.
// Usage: node tests/bot-defends.test.mjs [path/to/index.html]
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
await page.addInitScript(s => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, rp: 100 } })); }, OB);
const ready = async () => { await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.daily); };
await ready();
await page.evaluate(() => { LF.showScr('arena'); LF.manual(true);
  // n shots at a bot (sk), one every 3.5 s, some off to the side: how many hurt it, and what it did about them
  window.shots = (sk, n = 200, deck) => { const c = { drop: 0, meet: 0, wall: 0, in: 0 }; let done = 0;
    for (let m = 0; done < n; m++) { LF.reset(500 + m, false); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.clock = 1e4; G.bot.sk = Object.assign({}, sk); if (deck) { G.b.deck = deck; for (const k of Object.keys(G.bot.deck)) G.bot.deck[k] = deck.some(c => LF.CARDS[c] && (LF.CARDS[c].form === 'shot' && k === 'spear' || LF.CARDS[c].form === 'wall' && k === 'wall')); } G.p.hp = G.p.max = G.b.hp = G.b.max = 1e6;
      const push = G.log.push; G.log.push = function (e) { if (e.type === 'botdrop') c.drop++; if (e.type === 'react') c.wall++; if (e.type === 'botcast' && e.kind === 'meet') c.meet++; if (e.type === 'hit' && e.target === 'b') c.in++; return push.call(this, e); };
      for (let i = 0; i < 20; i++, done++) { G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 60 + (i * 53) % 280, LF.H * 0.8); for (let t = 0; t < 3.5; t += 1 / 30) LF.step(1 / 30, 30); } }
    c.in = +(c.in / done).toFixed(3); return c; };
  window.lab = (k, v) => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'match.' + k, v); LF.balanceSet('live', { cfg, src: 'a test' }); }; });
const r = await page.evaluate(() => { const sk = LFBotSkill.forPlayer(1700, 'balanced', 99), low = LFBotSkill.forPlayer(100, 'balanced', 99), keen = Object.assign({}, sk, { wits: 1, block: 1 }), out = { keen: shots(keen), on: shots(sk, 800), low: shots(low, 800), train: shots(LFBotSkill.training(3)) };
  out.bare = shots(keen, 200, ['mineral_wall', 'mineral_shot', 'charge_shot', 'biotic_shot']);   // (Alpha 2.0: one wall and no reflector. With the usual eight it always has something left to block with)
  lab('botDefend', false); out.off = shots(keen); lab('botBlockK', 0); out.none = shots(sk); lab('botBlockK', 1); return out; });
// caught in the middle of a drawing: a star already on its way that it has just seen
const d = await page.evaluate(() => { const sk = Object.assign({}, LFBotSkill.forPlayer(1700, 'balanced', 99), { block: 1, react0: 0.05, react1: 0.06, think: 0, guard: 0, fumble: 0 }), one = wits => { let drop = 0, n = 0;
    for (let m = 0; m < 60; m++) { LF.reset(900 + m, false); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.clock = 1e4; G.bot.sk = Object.assign({}, sk, { wits });
      let t = 0; while (t < 8 && !(G.bot.pen && G.bot.pen.i === 0 && G.bot.pen.k < 0.1)) { LF.step(1 / 60, 60); t += 1 / 60; } if (!G.bot.pen || G.bot.pen.def) continue; n++; let left = false; const push = G.log.push; G.log.push = function (e) { if (e.type === 'botdrop') left = true; return push.call(this, e); };
      LF.shoot('p', LF.C.W / 2, LF.H * 0.8); for (let k = 0; k < 40; k++) LF.step(1 / 60, 60); drop += left; } return [drop, n]; }; return { with: one(1), without: one(0) }; });
// a cannon charging at it, a crayon scribbling its way, a bunny: what it does about them, with the switch on and off
const w = await page.evaluate(() => { const sk = Object.assign({}, LFBotSkill.forPlayer(1700, 'balanced', 99), { block: 1, wits: 1, react0: 0.3, react1: 0.4, think: 0 }), run = (card, deck) => { const c = { fend: 0, bear: 0, wall: 0, dmg: 0 };
    for (let m = 0; m < 25; m++) { LF.reset(1300 + m, false); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.clock = 1e4; G.bot.sk = Object.assign({}, sk); G.bot.deck = Object.assign({}, G.bot.deck, { mirror: false }, deck); G.p.hp = G.p.max = G.b.hp = G.b.max = 1e6;
      const push = G.log.push; G.log.push = function (e) { if (e.type === 'botcast' && e.kind === 'fend') c.fend++; if (e.type === 'botcast' && e.kind === 'bear' && e.for != null) c.bear++; if (e.type === 'react') c.wall++; return push.call(this, e); };
      for (let i = 0; i < 4; i++) { G.p.slots = [null, null, null]; const x = 80 + (i * 90) % 280, H = LF.H; if (card === 'laser') { if (!G.cells.some(q => q.own === 'p')) LF.cast('p', 'battery', x, H * 0.88); G.p.slots = [null, null, null]; LF.laser('p', x, H * 0.8); LF.aim('p', 0.0001, -1); } else { LF.cast('p', card, x, H * 0.76); LF.launch('p', 0.0001, -1); }
        const h = G.b.hp; for (let t = 0; t < (card === 'laser' ? 14 : 8); t += 1 / 30) LF.step(1 / 30, 30); c.dmg += h - G.b.hp; } } c.dmg = Math.round(c.dmg / 100); return c; };
  const all = () => ({ laser: run('laser', { bear: false }), crayon: run('crayon', { bear: true }), bunny: run('bunny', { bear: true }) }); lab('botDefend', true); const on = all(); lab('botDefend', false); const off = all(); lab('botDefend', true); return { on, off }; });
check('your cannon charging, and no mirror: a star at it or a wall across its line, and less of the beam gets in', w.on.laser.fend > 25 && !w.off.laser.fend && w.on.laser.dmg < w.off.laser.dmg * 0.85, [w.on.laser, w.off.laser]);
check('a crayon met with a Water Bear, and less of it gets in', w.on.crayon.bear > 10 && w.on.crayon.dmg < w.off.crayon.dmg, [w.on.crayon, w.off.crayon]);
check('a bunny met with a Water Bear', w.on.bunny.bear > 10 && !w.off.bunny.bear, [w.on.bunny, w.off.bunny]);
check('it leaves a drawing to block a shot', d.with[0] > d.with[1] * 0.3 && d.with[1] > 20 && !d.without[0], d);
check('it throws a star at one it has nothing to block with', r.bare.meet > 5, r.bare);
check('fewer get in than with the switch off', r.keen.in < r.off.in, [r.keen.in, r.off.in]);
check('switch off: neither of the two', !r.off.drop && !r.off.meet, r.off);
check('a beginner\'s bot lets more in', r.low.in > r.on.in, [r.low.in, r.on.in]);
check('training\'s bot plays as it did: none of it', !r.train.drop && !r.train.meet, r.train);
check('Balance Lab: blocking turned down to nothing', r.none.in > r.on.in && !r.none.wall, r.none);
check('no page errors', !errors.length, errors.slice(0, 5));
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
