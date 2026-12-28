// Headless checks for the Creation Lab, the Lab's second tab (the owner, 2026-12-22): atoms make cards of a construct you have, as many as you
// choose, and an upgrade takes those cards; atoms no longer stand in for them by themselves. Chrome's headless shell, real taps, no windows.
// Usage: node tests/creation.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || detail === '' ? '' : '  — ' + JSON.stringify(detail)}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const SAVE = { v: 9, clr: 1, nine: 1, kits: 1, step: 'done', got: true, won: 3, opened: 3, chest: 0, cp: 3, mats: { Na: 40, Cl: 33, Si: 0, O: 13, H: 60, F: 6, C: 44, Ag: 4, Li: 2 },
  lvl: { spear: 3, wall: 2, crawler: 1, hand: 3 }, cards: { spear: 6, hand: 9 }, own: { spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1, bear: 1, battery: 1 },
  bp: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 } };

await Promise.all([[390, 844], [375, 667], [320, 568]].map(async ([w, h]) => {   // three phones, side by side
  const tag = `${w}x${h}`, context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), errors = [];
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(s => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); }, SAVE);
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G); await sleep(400);
  const E = (fn, a) => page.evaluate(fn, a), shot = n => SHOTS && page.screenshot({ path: path.join(SHOTS, `${tag}-${n}.png`) });
  const tap = async s => { const r = await E(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, s); if (!r) throw new Error('no ' + s); await page.touchscreen.tap(...r); await sleep(500); };
  const idle = () => page.waitForFunction(() => !LF.panel.busy && !document.querySelector('.hl'), null, { timeout: 15000 });
  const pan = () => E(() => { const R = q => { const e = document.querySelector(q); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }, box = document.querySelector('.dp-box');
    return { ...LF.panel, bar: document.getElementById('dpBar').textContent, rows: [...document.querySelectorAll('#dpMk li')].map(l => [l.dataset.m, l.querySelector('b').textContent, l.className]), go: (document.getElementById('dpNew') || {}).textContent, off: !!document.querySelector('#dpNew.off'), sw: (document.getElementById('dpSw') || {}).textContent, foot: document.getElementById('dpFoot').innerText.replace(/\s+/g, ' '), box: R('.dp-box'), nav: R('#nav'), q: R('.mk-q'), new: R('#dpNew'), up: R('#dpUp'), swR: R('#dpSw'), pager: R('.dp-pg'), over: box.scrollHeight - box.clientHeight }; });
  const fits = p => p.box[1] >= 0 && p.box[3] <= p.nav[1] && p.box[0] >= 0 && p.box[2] <= w && p.over <= 0;

  await tap('.nv[data-go="build"]');
  const a = await E(() => ({ inv: document.getElementById('labInv').hidden, t: document.querySelector('.hcell[data-k="spear"] .hbar').textContent, dot: !document.getElementById('labDot').hidden, nav: !document.getElementById('nvLab').hidden, can: LFUI.H.canUp('spear') }));
  check(`${tag}: the Lab opens on your constructs. The star's 6 cards of 10 are all that count, for all your atoms; a dot says they could make the rest`, a.inv && a.t === '6/10' && !a.can && a.dot && a.nav, a);
  await shot('1-lab');
  await tap('.hcell[data-k="spear"] .hex');
  let p = await pan();
  check(`${tag}: its panel is 4 short, with Create beside Upgrade`, !p.mk && p.bar === '6/10' && /4 more constructs/.test(p.foot) && p.sw === 'Create' && fits(p) && p.swR[2] <= p.up[0], p);
  check(`${tag}: ...and no upgrade out of atoms`, await E(() => !LF.upgrade('spear') && LF.ob.mats.Na === 40));
  await shot('2-short'); await tap('#dpX');

  await tap('#labMake');
  const talk = await E(() => LFUI.guide.now && [LFUI.guide.now.at0, LFUI.guide.now.say]);
  check(`${tag}: the first time, Dr. Sky says what the Creation Lab is for`, talk && talk[0] === 'talk' && /Creation Lab/.test(talk[1]), talk);
  await shot('3-sky'); await tap('#gdGo'); await tap('#gdGo'); await sleep(500);
  const m = await E(() => ({ gone: !LFUI.guide.now, title: document.getElementById('bdT').textContent, atoms: [...document.querySelectorAll('#labInv .inv-i')].map(e => e.textContent), ks: [...document.querySelectorAll('#makeL .hcell')].map(c => c.dataset.k), n: document.querySelector('#makeL [data-k="spear"] .hb').textContent, wall: document.querySelector('#makeL [data-k="wall"] .hb').textContent, bp: document.querySelector('#makeL [data-k="ball"] .hb').textContent, hand: document.querySelector('#makeL [data-k="hand"] .hb').textContent, head: document.querySelector('.lab-head').getBoundingClientRect().bottom, first: document.querySelector('#makeL .hcell').getBoundingClientRect().top, wide: document.querySelector('#labInv').scrollWidth - document.querySelector('#labInv').clientWidth }));
  check(`${tag}: then your atoms along the top, and every construct you have, each with how many you can make`, m.gone && m.title === 'Creation Lab' && m.atoms.length === 9 && m.ks.length === 9 && m.ks.includes('ball') && !m.ks.includes('frog') && m.n === '×33' && m.wall === '×0' && m.bp === 'Blueprint' && m.first >= m.head && m.wide <= 0, m);
  check(`${tag}: a Variant takes six recipes a card, and what a blueprint waits for is left alone`, m.hand === '×1', m.hand);
  await shot('4-create');
  await tap('#makeL .hcell[data-k="spear"] .hex'); p = await pan();
  check(`${tag}: a tap opens it: what it takes, set to the 4 its upgrade is short of`, p.mk && p.n === 4 && p.rows.map(r => r[1]).join() === '40/4,33/4' && /Create×4/.test(p.go) && !p.off && !p.sw && !p.pager && fits(p) && p.q[3] <= p.new[1], p);
  await shot('5-panel');
  await tap('[data-q="1"]'); await tap('[data-q="1"]'); await tap('[data-q="-1"]'); const n5 = (await pan()).n; await tap('[data-q="max"]'); p = await pan();
  check(`${tag}: + and − change how many, Max takes all your atoms make`, n5 === 5 && p.n === 33 && p.rows[1][1] === '33/33' && await E(() => document.querySelector('[data-q="1"]').disabled), [n5, p.n]);
  const c = await context.newCDPSession(page), b = await E(() => { const r = document.querySelector('[data-q="-1"]').getBoundingClientRect(); return { x: r.left + 20, y: r.top + 20 }; });
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [b] }); await sleep(1300); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(150); const held = (await pan()).n; await sleep(300);
  check(`${tag}: − held down runs on, and stops as you let go`, held < 29 && held >= 1 && (await pan()).n === held, held);
  while ((await pan()).n > 4) await E(() => document.querySelector('[data-q="-1"]').click());
  while ((await pan()).n < 4) await E(() => document.querySelector('[data-q="1"]').click());
  await tap('#dpNew'); await sleep(500); await shot('6-making');
  const mid = await E(() => [LF.ob.mats.Na, LF.ob.mats.Cl, LF.ob.cards.spear, JSON.parse(localStorage.labfighters).ob.cards.spear, !!document.querySelector('.hl')]);
  check(`${tag}: Create spends 4 of each atom, the 4 cards are yours and saved, and they pour into the Laboratory`, mid.join() === '36,29,10,10,true', mid);
  await idle(); p = await pan();
  check(`${tag}: enough for its upgrade now, and a key to go straight to it`, p.bar === '10/10' && p.sw === 'Upgrade' && fits(p), p);
  await shot('7-made'); await tap('#dpSw'); p = await pan();
  check(`${tag}: which opens its own panel, ready to upgrade`, !p.mk && p.up && /Level 4 is ready/.test(p.foot) && p.pager && fits(p), p);
  await tap('#dpUp');
  check(`${tag}: the upgrade takes the 10 cards and not one atom`, await E(() => LF.ob.lvl.spear === 4 && LF.ob.cards.spear === 0 && LF.ob.mats.Na === 36 && LF.ob.mats.Cl === 29));
  await tap('#dpX');
  await tap('#labMake'); await tap('#makeL .hcell[data-k="wall"] .hex'); p = await pan(); await tap('#dpNew');
  const no = await E(() => [document.getElementById('toast').textContent, LF.ob.mats.Si, LF.ob.cards.wall]);
  check(`${tag}: nothing is made of atoms you don't have, and it says which are missing`, p.off === (p.rows.some(r => /short/.test(r[2]))) && p.off && /Needs .*Silicon|Needs .*Oxygen/.test(no[0]) && no[1] === 0 && no[2] === 0, [p, no]);
  await tap('#dpX'); await tap('.nv[data-go="home"]'); await tap('.nv[data-go="build"]');
  check(`${tag}: back in the Lab later it opens on your constructs, and Dr. Sky has nothing to repeat`, await E(() => { const t = document.getElementById('labCards').getAttribute('aria-selected') === 'true'; LF.labTab('make'); return t && !LFUI.guide.talking; }));
  check(`${tag}: no page errors`, !errors.length, errors);
  await context.close();
}));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
