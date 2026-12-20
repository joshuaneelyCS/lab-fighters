// Headless checks for Dr. Sky and the hand (js/ui/guide.js): the training walked from the very first opening to its end the way
// a player walks it, by real taps on the one thing the hand points at. At every stop a tap anywhere else does nothing; she is
// on the screen while she talks and out of the way when the hand shows; FIGHT always says FIGHT; the bar over it ticks off six
// sections; the battle waits while she talks over it; closed halfway, it carries on; and once training is done nothing is left.
// Chrome's headless shell, no windows.
// Usage: node tests/guide.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE: path to playwright-core; CHROME_SHELL: path to chrome-headless-shell; SHOTS: folder for screenshots)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname)).href, SHOTS = process.env.SHOTS || '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

async function open(vp) {
  const context = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.route(/^https?:/, r => r.abort());   // offline
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_); await up(page);
  return { context, page, errors };
}
const up = page => page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.guide && LFUI.H);
const E = (page, f, a) => page.evaluate(f, a);
const state = page => E(page, () => {
  const n = LFUI.guide.now, $ = q => document.querySelector(q), R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(v => Math.round(v)); }, vis = e => !!e && !e.hidden && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0;
  const fight = $('#hub .hbattle'), t = n && n.at && $(n.at), hand = $('#gdHand'), box = $('#gdBox');
  return { id: n && n.id, at0: n && n.at0, at: n && n.at, free: !!(n && n.free), say: n && n.say, box: vis(box) ? R($('#gdSay')) : null, sky: vis(box) ? [...document.querySelectorAll('#gdSky img')].filter(i => getComputedStyle(i).visibility === 'visible' && i.naturalWidth > 0).map(R)[0] : null,
    t: t ? R(t) : null, hand: vis(hand) ? hand.style.transform.match(/-?[\d.]+/g).map(Number) : null, scr: LF.scr, step: LF.ob.step, T: LF.T.step, clock: LF.T.clock, panel: LFUI.H.training.panel, kit: LF.kit.K.on, shown: LF.kit.K.shown, forge: LF.forge.F.on,
    over: !$('#over').hidden, tdone: !!$('#tdone'), fly: LFUI.guide.flying, fight: fight && fight.textContent, done: LFUI.guide.done(), ok: document.querySelectorAll('#hub .trb li.ok').length, vw: innerWidth, vh: innerHeight }; });
const mid = r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];

async function walk(vp, full) {
  const tag = `${vp.width}x${vp.height}`, { context, page, errors } = await open(vp), seen = [], lines = [], bad = { strays: [], off: [], cover: [], hand: [], fight: [] }, bars = {};
  let quiet = Date.now(), shots = 0, reloaded = false, held = null;
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `guide-${tag}-${String(++shots).padStart(2, '0')}-${n}.png`) }); };
  if (full) {
    await page.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'talk', null, { timeout: 15000 });
    const s = await state(page);
    check('a first opening is on Home, and Dr. Sky says hello', s.scr === 'home' && s.step === 'spear' && /Welcome to Bad Chemistry/.test(s.say) && !!s.sky, s);
    check('a bar of six sections stands over FIGHT, none done yet', await E(page, () => { const b = document.querySelector('#hub .trb'), f = document.querySelector('#hub .hbattle'); return b.querySelectorAll('li').length === 6 && !b.querySelector('li.ok') && b.getBoundingClientRect().bottom <= f.getBoundingClientRect().top + 1; }));
  }
  for (;;) {
    const s = await state(page), k = s.id + ':' + s.at0;
    if (s.fight && s.fight !== 'FIGHT') bad.fight.push(s.fight);
    if (s.scr === 'home' && s.at0 === 'point') bars[s.step + (s.id === 'chest2' ? '2' : '')] = [s.done, s.ok];
    if (Date.now() - quiet > 20000) { check(`${tag}: the training is never stuck`, false, s); break; }
    if (s.tdone) break;
    if (s.at0 === 'talk') {
      await sleep(520); const n = await state(page); if (n.at0 !== 'talk' || n.id !== s.id) continue;
      if (!seen.includes(k)) { seen.push(k); lines.push(n.say);
        if (!n.sky || n.sky[1] < 0 || n.sky[0] > 10 || n.sky[2] < n.vw * 0.6 || !n.box || n.box[0] < 0 || n.box[2] > n.vw || n.box[3] > n.vh || n.sky[3] < n.box[1]) bad.off.push([n.id, n.sky, n.box]);
        await shot('say-' + s.id); }
      if (n.free && held == null) { const a = n.clock; await sleep(400); held = (await state(page)).clock === a; }   // the battle waits
      await page.touchscreen.tap(50, vp.height * 0.18); quiet = Date.now(); await sleep(60); continue;
    }
    if (s.at0 === 'point') {
      await sleep(380); const n = await state(page); if (n.at0 !== 'point' || n.id !== s.id || !n.t) continue;
      if (!seen.includes(k)) { seen.push(k); await shot('do-' + s.id);
        if (n.box) bad.cover.push(n.id);
        if (!n.hand || n.hand[0] < n.t[0] - 4 || n.hand[0] > n.t[2] + 4 || n.hand[1] < n.t[1] - 4 || n.hand[1] > n.t[3] + 4) bad.hand.push([n.id, n.hand, n.t]);
        if (full && n.at !== '#kitGo') {          // everything else does nothing: the other tabs, FIGHT, the cards, a corner, a swipe to the next page
          const out = await E(page, at => { const q = ['.nv[data-go="sandbox"]', '.nv[data-go="build"]', '.nv[data-go="home"]', '.nv[data-go="shop"]', '.nv[data-go="social"]', '#hub .hbattle', '.hcell[data-k="wall"] .hex', '.hcell[data-k="laser"] .hex', '#dpX', '#dpUp'].filter(x => x !== at).map(x => document.querySelector(x)).filter(e => e && e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), t = document.querySelector(at).getBoundingClientRect();
            return [...q, [innerWidth / 2, innerHeight * 0.4]].filter(([x, y]) => x > 0 && y > 0 && x < innerWidth && y < innerHeight && !(x >= t.left - 8 && x <= t.right + 8 && y >= t.top - 8 && y <= t.bottom + 8)); }, n.at);
          for (const [x, y] of out) await page.touchscreen.tap(x, y);
          await E(page, () => dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))); await sleep(160);
          const m = await state(page); if (m.scr !== n.scr || m.panel !== n.panel || m.step !== n.step || m.id !== n.id || m.fly || m.kit) { bad.strays.push([n.id, m.id, m.scr, m.panel, m.step]); continue; } } }
      if (full && s.id === 'cell-crawler' && !reloaded) {   // closed halfway through the Lab, opened again
        reloaded = true; await page.reload(); await up(page); await page.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'talk', null, { timeout: 15000 });
        const r = await state(page); check('closed halfway and opened again, it carries on: Home, the bar at three of six, and off to the Laboratory', r.scr === 'home' && r.step === 'create' && r.ok === 3 && r.id === 'lab2', r); quiet = Date.now(); continue; }
      await page.touchscreen.tap(...mid(n.t)); quiet = Date.now(); await sleep(220); continue;
    }
    if (s.fly) { quiet = Date.now(); await sleep(100); continue; }
    if (s.over) { await sleep(300); await shot('over-' + s.T); await page.tap('#rematch'); quiet = Date.now(); await sleep(200); continue; }
    if (s.forge || s.kit) { await sleep(300); const n = await state(page); if (n.at0 || !(n.forge || n.kit)) continue; if (n.kit && n.shown && n.over === false && await E(page, () => LFProgress.tutorialDone())) { await page.tap('#kitGo'); quiet = Date.now(); await sleep(300); continue; }   // (the last chest ends the training: just its Collect is left)
      await page.touchscreen.tap(vp.width * 0.4, vp.height * 0.3); quiet = Date.now(); continue; }
    if (s.scr === 'arena' && !s.free) {        // the battles themselves are tests/tutorial's
      await sleep(1000); const n = await state(page); if (n.at0 === 'talk' || n.over || n.T !== s.T) continue;
      const a = 'arena-' + s.T; if (!seen.includes(a)) { seen.push(a); await shot(a); quiet = Date.now();
        await E(page, t => { const to = { spear: 'curve', curve: 'wall', wall: 'hand', hand: 'match', crawl: 'ball', ball: 'match2', laser: 'bear', bear: 'match3' }[t]; if (to) return LF.tutGo(to); LF.prog.hurt('b', 999); }, s.T); }
      continue;
    }
    await sleep(50);
  }
  const acts = seen.filter(k => /:point$/.test(k)).map(k => k.split(':')[0]);
  check(`${tag}: every step, one tap at a time, in order`, acts.join() === 'fight,chest1,collect,lab,cell-spear,up,x,cell-crawler,' + (full ? 'lab2,' : '') + 'make,tab,fight2,fight3,chest2', acts);
  check(`${tag}: she slides in with each line, whole on the screen, her words over her`, !bad.off.length && lines.length >= 14, bad.off);
  check(`${tag}: she has slid out again by the time the hand shows what to press`, !bad.cover.length, bad.cover);
  check(`${tag}: the hand's fingertip is on what it asks for`, !bad.hand.length, bad.hand);
  check(`${tag}: FIGHT always says FIGHT`, !bad.fight.length, bad.fight);
  if (full) {
    check('a tap on anything else does nothing, at every step', !bad.strays.length, bad.strays);
    check('the battle waits while she talks over it', held === true, held);
    check('the bar ticks off its sections as they are done', Object.entries({ spear: 0, chest: 3, upgrade: 3, create: 3, crawl: 4, laser: 5 }).every(([k, n]) => bars[k] && bars[k][0] === n && bars[k][1] === n), bars);
    check('she tells you about the world, upgrades and counters', [/anything you draw comes to life/, /rival labs/, /upgrade makes a card stronger/i, /counter/].every(r => lines.some(l => r.test(l))), lines);
    check('no line of hers runs long', lines.every(l => l.length <= 90), lines.filter(l => l.length > 90));
  }
  await sleep(1500); await shot('tdone');
  const t = await E(page, () => { const d = document.getElementById('tdone'), i = d && d.querySelector('.td-sky img'), b = d && d.querySelector('[data-act="go"]').getBoundingClientRect(); return d && { sky: i.naturalWidth > 0 && i.getBoundingClientRect().top >= 0, ok: d.querySelectorAll('.trb li.ok').length, go: b.bottom <= innerHeight && b.top > 0, over: [...d.querySelectorAll('.td-say,.gl div,.trb ol,h1')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }) }; });
  check(`${tag}: training complete, with Dr. Sky and all six done`, t && t.sky && t.ok === 6 && t.go && t.over, t);
  await page.tap('#tdone [data-act="go"]'); await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  await page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(500); await shot('free');
  const f = await E(page, () => ({ gd: !!document.getElementById('gd'), hand: !document.getElementById('gdHand') || document.getElementById('gdHand').hidden, bar: !!document.querySelector('#hub .trb'), now: LFUI.guide.now, fight: document.querySelector('#hub .hbattle').textContent }));
  check(`${tag}: after it, nothing of it is left on Home`, !f.gd && f.hand && !f.bar && !f.now && f.fight === 'FIGHT', f);
  await page.tap('.nv[data-go="shop"]'); await sleep(400);
  check(`${tag}: ...and you can go anywhere`, (await E(page, () => LF.scr)) === 'shop');
  check(`${tag}: no page errors`, !errors.length, errors);
  await context.close();
}
await walk({ width: 393, height: 852 }, true);
await walk({ width: 320, height: 568 }, false);

// a lesson played on its own: she looks in there too, and leaves nothing behind
{
  const { context, page, errors } = await open({ width: 390, height: 844 });
  await E(page, () => { LF.prog.HOST.dev.skipTutorial(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.lesson ? LF.lesson('hand') : LF.tutStart(true); });
  await E(page, () => { LF.tutGo('hand'); }); await sleep(500);
  const a = await state(page); check('a later card\'s lesson opens with her too', a.at0 === 'talk' && a.free && !!a.sky, a);
  await page.touchscreen.tap(60, 160); await sleep(900);
  const a2 = await state(page); check('...the Rubber Hand up over her as she hands it over, and a second line', a.say !== a2.say && a2.at0 === 'talk', [a.say, a2.say]);
  await page.touchscreen.tap(60, 160); await sleep(900);
  const b = await state(page); check('a tap and she is out, and the hand draws the move', !b.box && !!b.hand && b.id === null, b);
  await E(page, () => { LF.goHome(); }); await sleep(400);
  const c = await E(page, () => ({ gd: !!document.getElementById('gd'), hand: document.getElementById('gdHand').hidden, held: document.body.classList.contains('sky-on') }));
  check('back on Home, nothing of it is left', !c.gd && c.hand && !c.held, c);
  check('later lessons: no page errors', !errors.length, errors);
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
