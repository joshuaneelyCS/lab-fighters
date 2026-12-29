// Headless checks for the ways the bots play (the owner, 2026-12-22: "I want them to have like personalities and play styles... so when people play bots, they kind of see different ways to
// play"). Whole matches against each kind, at a clearance that has its cards: it plays its own cards, more than any other kind does. Nothing is drawn (render returns at once). No windows.
// Usage: node tests/bot-styles.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname), N = 14;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true }), errors = [];
const html = fs.readFileSync(FILE, 'utf8').replace('function render() {', 'function render() { return;');
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
async function open() {
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await page.route(u => u.href.split(/[?#]/)[0] === pathToFileURL(FILE).href, r => r.fulfill({ contentType: 'text/html', body: html }));
  await page.addInitScript(s => localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, rp: 100 } })), OB);
  await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => { LF.showScr('arena'); LF.manual(true);
    // n matches against one kind: what it cast, as shares. You stand there with walls going up now and then and a star coming, so that every card has something to do
    window.fights = (style, rp, n, off) => { const c = {}; let T = 0; for (let i = 0; i < n; i++) {
      const o = LFMatchmaking.makeOpponent({ rp, recent: [], matches: 99, personality: style }); LF.reset(100 + i, false); LF.manual(true); LF.bot(true); const G = LF.G; G.b.deck = LFClass.kitOf(LFClass.CLASSES[i % 8].id).concat(o.hand.slice(4)); G.wait = 0; G.phase = 'play'; G.gate = 0;
      G.bot.sk = o.skill; if (off) delete G.bot.sk.play; Object.assign(G.bot.deck, o.deck); Object.assign(G.b.lv, o.levels); G.p.hp = G.p.max = G.b.hp = G.b.max = 1e5;
      const push = G.log.push; G.log.push = function (e) { if (e.type === 'botcast') { const k = { guard: 'wall', ready: 'spear', hunt: 'spear', weed: 'spear' }[e.kind] || e.kind; if (LFBalance.ids().includes(k)) { c[k] = (c[k] || 0) + 1; T++; } } return push.call(this, e); };
      for (let t = 0, k = 0; t < 60; t += 1 / 30) { if (t >= k * 3) { G.p.slots = G.p.slots.map(() => null); if (k++ % 2) LF.castWall('p', 'wall', 80 + (k * 67) % 240, LF.H * 0.72); else LF.shoot('p', 60 + (k * 53) % 280, LF.H * 0.7); } LF.step(1 / 30); } }
      return { c, T, per: T / n }; }; });
  return page;
}
const KINDS = { darts: [950, ['spear']], fortress: [950, ['wall', 'trap']], tamer: [950, ['beast']], trapper: [950, ['trap']],
  cannon: [950, ['laser']], frogs: [950, ['frog']], fungi: [950, ['fungus', 'springtail']], fire: [950, ['crayon', 'puffs']], theorist: [2850, ['well', 'rift', 'duplicator', 'octo']], balanced: [2850, null], chaotic: [2850, null] };   // the four types, and the older constructs beside them (LF_CONFIG.few, olds)
const pages = await Promise.all([0, 1, 2, 3].map(open)), todo = Object.entries(KINDS), R = {};
await Promise.all(pages.map(async p => { for (let q; (q = todo.shift());) { const [k, [rp]] = q; R[k] = await p.evaluate(([k, rp, N]) => fights(k, rp, N), [k, rp, N]); R[k].plain = (await p.evaluate(([k, rp, N]) => fights(k, rp, N, true), [k, rp, N])); } }));
const share = (r, ks) => ks.reduce((t, k) => t + (r.c[k] || 0), 0) / Math.max(1, r.T);
check('every kind there is is tried here', pages.length && JSON.stringify(Object.keys(KINDS).sort()) === JSON.stringify((await pages[0].evaluate(() => LFBotSkill.personalities())).sort()));
for (const [k, [, own]] of Object.entries(KINDS)) if (own) {
  const mine = share(R[k], own), rest = Object.keys(KINDS).filter(q => q !== k && KINDS[q][1]).map(q => share(R[q], own)), mean = rest.reduce((a, b) => a + b, 0) / rest.length;
  check(`${k}: plays ${own.join(', ')} more than the others do`, mine > mean * (k === 'tamer' ? 1.3 : 1.1) && mine >= 0.12, `${Math.round(mine * 100)}% of its casts, the others ${Math.round(mean * 100)}%, itself without a style ${Math.round(share(R[k].plain, own) * 100)}%`);
}
for (const k of ['balanced', 'chaotic']) check(`${k}: a bit of everything`, ['wall', 'spear', 'trap', 'beast'].every(q => R[k].c[q] > 5) && Object.keys(R[k].c).length > 8, R[k].c);
check('none of them stands about: at least a cast every 10 s', Object.values(R).every(r => r.per >= 6), Object.fromEntries(Object.entries(R).map(([k, r]) => [k, +r.per.toFixed(1)])));
const o = await pages[0].evaluate(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'match.styles', false); LF.balanceSet('live', { cfg, src: 'a test' }); const off = fights('tamer', 950, 8); LFBalance.set(cfg, 'match.styles', true); LF.balanceSet('live', { cfg: structuredClone(cfg), src: 'a test' }); return [off, fights('tamer', 950, 8)]; });
check('Balance Lab: play styles off, and it mixes its cards like any bot', share(o[0], ['beast']) < share(o[1], ['beast']) * 0.85, o.map(r => Math.round(share(r, ['beast']) * 100) + '%').join(' off, on '));
const pr = await pages[0].evaluate(() => { const s = new Set(); for (let i = 0; i < 12; i++) { LF.prog.practice(); const k = LF.G.bot.sk; s.add(k.style); } return [...s]; });
check('practice: bots with ways to play, only with cards you own', pr.length >= 3, pr);
const sb = await pages[0].evaluate(() => { LF.prog.sandbox({ bot: 'hard', cd: 'normal' }); return [!!LF.G.bot.sk, !!LF.G.bot.sk.play]; }); check('the Sandbox\'s bot has none: it tries every card', sb[0] && !sb[1], sb);
check('no page errors', !errors.length, errors.slice(0, 5));
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
