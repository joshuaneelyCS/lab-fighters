// Headless checks for Dr. Sky and the hand (js/ui/guide.js): the training walked from the very first opening to its end the way
// a player walks it, by real taps: on the one thing the hand points at, on her button for each line she says, on the briefcase that falls onto each
// win card. Nothing goes on by itself: every line waits. At every stop a tap anywhere else does nothing; she is
// on the screen while she talks and out of the way when the hand shows; FIGHT always says FIGHT; the bar over it ticks off three
// battles; the battle waits while she talks over it; closed halfway, it carries on; you pick your name; and once training is done nothing is left.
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

async function open(vp, q = '') {
  const context = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.route(/^https?:/, r => r.abort());   // offline
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::|WebSocket/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + q); await up(page);
  return { context, page, errors };
}
const up = page => page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.guide && LFUI.H);
const E = (page, f, a) => page.evaluate(f, a);
const state = page => E(page, () => {
  const n = LFUI.guide.now, $ = q => document.querySelector(q), R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(v => Math.round(v)); }, vis = e => !!e && !e.hidden && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0;
  const fight = $('#hub .hbattle'), t = n && n.at && $(n.at), hand = $('#gdHand'), box = $('#gdBox');
  return { id: n && n.id, bare: !!(n && n.bare), at0: n && n.at0, at: n && n.at, free: !!(n && n.free), say: n && n.say, box: vis(box) ? R($('#gdSay')) : null, sky: vis(box) ? [...document.querySelectorAll('#gdSky img')].filter(i => getComputedStyle(i).visibility === 'visible' && i.naturalWidth > 0).map(R)[0] : null,
    t: t ? R(t) : null, hand: vis(hand) ? hand.style.transform.match(/-?[\d.]+/g).map(Number) : null, scr: LF.scr, step: LF.ob.step, T: LF.T.step, clock: LF.T.clock, panel: LFUI.H.training.panel, lit: n && n.lit, form: !!(n && n.form), pick: n && n.pick || '', go: vis(box) ? R($('#gdGo')) : null, goT: vis(box) ? $('#gdGo').textContent : '', fig: vis(box) && !!$('#gdCard').firstChild, won: LF.ob.won, opened: LF.ob.opened, cheat: LF.scr === 'arena' && LF.G.p.deck ? LF.G.p.deck.filter((k, i) => k && document.querySelectorAll('#slotsYou .slot')[i].classList.contains('has')) : null, kit: LF.kit.K.on, shown: LF.kit.K.shown, forge: LF.forge.F.on,
    over: !$('#over').hidden, tdone: !!$('#tdone'), fly: LFUI.guide.flying, fight: fight && fight.textContent, done: LFUI.guide.done(), ok: document.querySelectorAll('#hub .trb li.ok').length, vw: innerWidth, vh: innerHeight }; });
const mid = r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];

async function walk(vp, full) {
  const tag = `${vp.width}x${vp.height}`, { context, page, errors } = await open(vp), seen = [], lines = [], bad = { strays: [], off: [], cover: [], hand: [], fight: [], go: [], auto: [], over: [] }, bars = {}, cases = [], sheets = {}, picks = {};
  let quiet = Date.now(), shots = 0, reloaded = false, held = null, waited = 0, own6 = null, back6 = null;
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `guide-${tag}-${String(++shots).padStart(2, '0')}-${n}.png`) }); };
  if (full) {
    await page.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'talk', null, { timeout: 15000 });
    const s = await state(page);
    check('a first opening is on Home, and Dr. Sky says hello', s.scr === 'home' && s.step === 'spear' && /Welcome to Bad Chemistry/.test(s.say) && !!s.sky, s);
    check('a bar of the three battles stands over FIGHT, none won yet', await E(page, () => { const b = document.querySelector('#hub .trb'), f = document.querySelector('#hub .hbattle'); return b.querySelectorAll('li').length === 3 && !b.querySelector('li.ok') && b.getBoundingClientRect().bottom <= f.getBoundingClientRect().top; }));
  }
  for (;;) {
    const s = await state(page), k = s.id + ':' + s.at0;
    if (s.fight && s.fight !== 'FIGHT') bad.fight.push(s.fight);
    if (s.scr === 'home' && s.at0) bars[s.step] = [s.done, s.ok];
    if (Date.now() - quiet > 20000) { check(`${tag}: the training is never stuck`, false, s); break; }
    if (s.tdone && !s.kit) break;
    if (s.at0 === 'talk') {
      await sleep(560); await page.waitForFunction(() => document.getElementById('gd').getAnimations({ subtree: true }).every(a => a.playState !== 'running' || a.effect.getComputedTiming().endTime === Infinity), null, { timeout: 4000 }).catch(() => {});   // (she stands still before she is measured, however slow the computer)
      const n = await state(page); if (n.at0 !== 'talk' || n.id !== s.id) continue;
      const nk = n.free ? n.say : n.id;
      if (!seen.includes(nk + ':talk')) { seen.push(nk + ':talk'); lines.push(n.say);
        if (!n.sky || n.sky[1] < 0 || n.sky[0] > 10 || n.sky[2] < n.vw * 0.5 || !n.box || n.box[0] < 0 || n.box[2] > n.vw || n.box[3] > n.vh || n.sky[3] < n.box[1]) bad.off.push([n.say, n.sky, n.box]);
        if (!n.go || n.go[2] - n.go[0] < 80 || n.go[3] - n.go[1] < 30 || n.go[0] < n.box[0] || n.go[2] > n.box[2] || n.go[3] > n.box[3] + 2 || !n.goT) bad.go.push([n.say, n.go, n.goT]);
        if (/^(rar|cr3)/.test(n.id)) { await sleep(500); const f = await E(page, () => [...document.querySelectorAll('#gdCard .hx-pic')].map(e => [getComputedStyle(e).visibility, e.naturalWidth > 0, e.getBoundingClientRect().width > 20].join())); check(`${tag}: ${n.id}: what she shows can be seen`, f.length === (n.id === 'cr3' ? 1 : 4) && f.every(v => v === 'visible,true,true'), f); }
        await shot('say-' + (n.free ? n.T : n.id)); }
      if (full && waited < 3 && (waited === 0 || n.free || n.at)) { waited++; await sleep(5200); const m = await state(page); if (m.id !== n.id || m.at0 !== 'talk') bad.auto.push([n.id, m.id]); }   // (she waits: nothing scrolls on by itself)
      if (n.free && held == null) { const a = n.clock; await sleep(400); held = (await state(page)).clock === a; }   // the battle waits
      if (n.form) {                              // your name: needed before she goes on
        await page.touchscreen.tap(50, vp.height * 0.18); await page.touchscreen.tap(...mid(n.go)); await sleep(250);
        const m = await state(page); if (full) check('she asks for your name, and waits for one', m.id === n.id && m.at0 === 'talk', m.id);
        await page.tap('#gdName'); await page.keyboard.type('Nova  Quill'); await shot('named'); }
      if (n.pick) {                              // three to choose from: her button waits for one, and what you tap is yours, and on
        const tiles = () => E(page, () => [...document.querySelectorAll('.gd-pick button')].map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.id, on: b.classList.contains('on'), r: [r.left, r.top, r.right, r.bottom].map(Math.round) }; }));
        await page.touchscreen.tap(...mid(n.go)); await page.touchscreen.tap(50, 8); await sleep(300);
        const m = await state(page), T = await tiles(), none = T.every(t => !t.on);
        await page.touchscreen.tap(...mid(T[0].r)); await sleep(250); await page.touchscreen.tap(...mid(T[1].r)); await sleep(1600);
        const U = await tiles(); await shot('picked-' + n.pick); await page.touchscreen.tap(...mid(n.go)); await sleep(250);
        const g = await E(page, k => { const p = LFProgress.pro; return { on: k === 'skin' ? p.skin : k === 'song' ? p.song : p.look.wins, has: LFLooks.has(k, k === 'skin' ? p.skin : k === 'song' ? p.song : p.look.wins[0]), done: LFLooks.picked(k) }; }, n.pick);
        picks[n.pick] = m.id === n.id && none && T.length === 3 && new Set(T.map(t => t.id)).size === 3 && T.every(t => t.r[0] >= 0 && t.r[2] <= n.vw && t.r[1] >= 0 && t.r[3] <= n.vh) && !U[0].on && U[1].on && String(g.on) === T[1].id && g.has && g.done || { m: m.id, none, T, U, g, sky: n.sky };
        quiet = Date.now(); continue; }
      if (n.form || lines.length % 2) await page.touchscreen.tap(...mid(n.go)); else await page.touchscreen.tap(50, vp.height * 0.18);   // her button, or anywhere else
      quiet = Date.now(); await sleep(60); continue;
    }
    if (s.at0 === 'point') {
      await sleep(380); const n = await state(page); if (n.at0 !== 'point' || n.id !== s.id || !n.t) continue;
      if (!seen.includes(k)) { seen.push(k); await shot('do-' + s.id);
        if (n.box) bad.cover.push(n.id);
        if (!n.hand || n.hand[0] < n.t[0] - 4 || n.hand[0] > n.t[2] + 4 || n.hand[1] < n.t[1] - 4 || n.hand[1] > n.t[3] + 4) bad.hand.push([n.id, n.hand, n.t]);
        if (full && !n.bare) {          // everything else does nothing: the other tabs, FIGHT, the cards, a corner, a swipe to the next page
          const out = await E(page, at => { const q = ['.nv[data-go="sandbox"]', '.nv[data-go="build"]', '.nv[data-go="home"]', '.nv[data-go="shop"]', '.nv[data-go="social"]', '#hub .hbattle', '.hcell[data-k="wall"] .hex', '.hcell[data-k="laser"] .hex', '#dpX', '#dpUp', '#dpNew', '#dpSw', '#labCore', '#labSpec'].filter(x => x !== at).map(x => document.querySelector(x)).filter(e => e && e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), t = document.querySelector(at).getBoundingClientRect();
            return [...q, [innerWidth / 2, innerHeight * 0.4]].filter(([x, y]) => x > 0 && y > 0 && x < innerWidth && y < innerHeight && !(x >= t.left - 8 && x <= t.right + 8 && y >= t.top - 8 && y <= t.bottom + 8)); }, n.at);
          for (const [x, y] of out) await page.touchscreen.tap(x, y);
          await E(page, () => dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))); await sleep(160);
          const m = await state(page); if (m.scr !== n.scr || m.panel !== n.panel || m.step !== n.step || m.id !== n.id || m.fly || m.kit) { bad.strays.push([n.id, m.id, m.scr, m.panel, m.step]); continue; } } }
      if (full && s.id === 'cell-crawler' && !reloaded) {   // closed halfway through the Lab, opened again
        reloaded = true; await page.reload(); await up(page); await page.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'talk', null, { timeout: 15000 });
        const r = await state(page); check('closed halfway and opened again, it carries on: Home, one battle of three ticked, and off to the Laboratory', r.scr === 'home' && r.step === 'create' && r.ok === 1 && r.id === 'lab2', r); quiet = Date.now(); continue; }
      if (n.id === 'six-go' && !own6) {         // the Lab is yours: everything in it works, by a tap or by carrying, and the other pages stay shut
        const deck = () => E(page, () => LF.ob.deck.join()), tap = async q => { const r = await E(page, q => { const e = document.querySelector(q); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, q); await page.touchscreen.tap(...mid(r)); await sleep(500); };
        own6 = [n.step, await deck()];
        await tap('#labCore');
        { const cdp = await context.newCDPSession(page), ev = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1], id: 1 }] : [] }), at = q => E(page, q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q);
          const a = await at('#build .hcell.here[data-k="crawler"] .hex'), b = await at('#deckL .hcell[data-slot="2"] .hex'); await ev('touchStart', a); await sleep(480); for (let i = 1; i <= 8; i++) { await ev('touchMove', [a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]); await sleep(20); } await ev('touchEnd'); await sleep(450); own6.push(await deck()); }
        await tap('#labSpec'); await tap('#build .hcell.here[data-k="ball"] .hex'); own6.push(await E(page, () => LFUI.guide.now && LFUI.guide.now.id)); await tap('#dpUse'); await shot('six-pick'); await tap('#deckL .hcell[data-slot="4"] .hex'); own6.push(await deck());
        await tap('.nv[data-go="shop"]'); own6.push(await E(page, () => LF.scr)); await shot('six-yours'); quiet = Date.now(); continue; }
      if (n.id === 'fight4' && !back6) { back6 = true; await page.touchscreen.tap(...mid(await E(page, () => { const r = document.querySelector('.nv[data-go="build"]').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }))); await sleep(700); back6 = (await state(page)).scr; quiet = Date.now(); continue; }   // (the Lab is open from Home as well)
      await page.touchscreen.tap(...mid(n.t)); quiet = Date.now(); await sleep(220); continue;
    }
    if (s.fly) { quiet = Date.now(); await sleep(100); continue; }
    if (s.over) {                                // a win: its briefcase falls onto the card, and a tap on it goes straight into its opening
      await sleep(400); await shot('fall-' + s.T); await sleep(1000); await shot('over-' + s.T);
      const o = await E(page, () => { const e = document.getElementById('overKit'), r = e.getBoundingClientRect(), i = document.getElementById('okImg'), g = document.getElementById('rematch').getBoundingClientRect(), c = document.getElementById('over'), sky = getComputedStyle(c.firstElementChild, '::before'); return { kit: !e.hidden && r.width > 100 && r.left >= 0 && r.right <= innerWidth && i.naturalWidth > 0, go: g.bottom <= innerHeight && g.top >= r.bottom - 4, t: document.getElementById('resT').textContent, r: document.getElementById('rematch').textContent, sky: sky.content !== 'none', txt: c.textContent }; });
      if (!o.kit || !o.go || o.t !== 'You win!' || o.sky || /chest/i.test(o.txt)) bad.over.push([s.T, o]);
      const home = await E(page, async btn => { let seen = false; document.getElementById(btn).click(); const t0 = performance.now(); while (performance.now() - t0 < 700) { const k = document.getElementById('kit'); if (k.hidden) seen = true; await new Promise(r => requestAnimationFrame(r)); } return seen; }, s.T === 'match2' ? 'rematch' : 'overKit');
      const n = await state(page); cases.push([s.T, n.kit, n.scr, home, n.opened]);
      quiet = Date.now(); continue; }
    if (s.forge || s.kit) { await sleep(300); const n = await state(page); if (n.at0 || !(n.forge || n.kit)) continue;
      await page.touchscreen.tap(vp.width * 0.4, vp.height * 0.3); quiet = Date.now(); continue; }
    if (s.scr === 'arena' && !s.free && s.step !== 'bye') {        // the battles themselves are tests/tutorial's
      await sleep(1000); const n = await state(page); if (n.at0 === 'talk' || n.over || n.T !== s.T) continue;
      const a = 'arena-' + s.T; if (!seen.includes(a)) { seen.push(a); await shot(a); quiet = Date.now(); sheets[s.T] = n.cheat && n.cheat.join();
        await E(page, t => { const to = { spear: 'curve', curve: 'wall', wall: 'hand', hand: 'match', crawl: 'ball', ball: 'match2', laser: 'bear' }[t]; if (to) return LF.tutGo(to); if (t === 'bear') return LF.tutSwap(); LF.prog.hurt('b', 999); }, s.T); }
      continue;
    }
    await sleep(50);
  }
  const acts = seen.filter(k => /:point$/.test(k)).map(k => k.split(':')[0]);
  check(`${tag}: every step, one tap at a time, in order`, acts.join() === 'fight,collect,lab,crcell,sw,crgo,crdone,up,x-spear,cell-crawler,' + (full ? 'lab2,' : '') + 'make-crawler,x-crawler,cell-ball,make-ball,tab,fight2,lab3,cell-battery,make-battery,x-battery,cell-laser,make-laser,x-laser,cell-mirror,make-mirror,x-mirror,cell-bear,make-bear,tab2,fight3,lab4,six-tab,six-hand,six-use,six-slot,six-go,fight4,lab-go,lab-edit,lab-tab,lab-mood,lab-done,lab-home', acts);
  const at = q => seen.findIndex(k => k.startsWith(q));
  check(`${tag}: a colour after the first battle, a soundtrack after the second, a celebration after the last: one of three each, yours and on`, ['skin', 'song', 'victory'].every(k => picks[k] === true) && at('pick-skin') < at('lab:point') && at('fight2') < at('pick-song') && at('pick-song') < at('lab3') && at('fight3') < at('pick-victory'), [picks, seen]);
  check(`${tag}: your lab and how to change it, and only then her send-off, the last thing she says`, at('pick-victory') < at('lab-go') && at('lab-home') < at('bye2') && at('bye2') < at('name') && seen.filter(k => /:talk$/.test(k)).pop() === 'bye7:talk', seen.slice(-20));
  check(`${tag}: she slides in with each line, whole on the screen, her words over her`, !bad.off.length && lines.length >= 40, [lines.length, bad.off]);
  check(`${tag}: every line has a button to go on`, !bad.go.length, bad.go);
  check(`${tag}: she has slid out again by the time the hand shows what to press`, !bad.cover.length, bad.cover);
  check(`${tag}: the hand's fingertip is on what it asks for`, !bad.hand.length, bad.hand);
  check(`${tag}: FIGHT always says FIGHT`, !bad.fight.length, bad.fight);
  const poses = await E(page, () => { const h = document.createElement('div'); h.innerHTML = '<div id="gd" class="g-on g-talk is-talk"><div id="gdBox"><div id="gdSky"><div style="animation:none">' + ['talk', 'arms', 'cheer', 'shock'].map(p => `<img class="p-${p}" src="media/guide/${p}.webp">`).join('') + '</div></div></div></div>'; document.body.append(h); const out = Promise.all([...h.querySelectorAll('img')].map(i => i.decode().then(() => { const r = i.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join() + ':' + i.naturalWidth + 'x' + i.naturalHeight; }))); return out.finally(() => h.remove()); });
  check(`${tag}: every pose stands in the same spot, the same size`, poses.length === 4 && new Set(poses).size === 1, poses);
  check(`${tag}: each win card has its briefcase, no Dr. Sky and no "chest"`, !bad.over.length, bad.over);
  check(`${tag}: a tap on the briefcase goes straight into its opening, Home never in between`, cases.length === 3 && cases.every(([, on, , home]) => on && !home) && cases.map(c => c[4]).join() === '1,2,3', cases);
  check(`${tag}: your slots fill up as you learn: none before its lesson, and with all six full a new one takes the place of an old one`, Object.entries({ spear: 'spear', hand: 'wall,spear,hand', match: 'wall,spear,hand', crawl: 'wall,spear,crawler,hand', match2: 'wall,spear,crawler,hand,ball', laser: 'wall,spear,crawler,laser,mirror,battery', bear: 'wall,spear,bear,laser,mirror,battery', match3: 'wall,spear,crawler,hand,ball,battery' }).every(([k, v]) => sheets[k] === v), sheets);
  check(`${tag}: before the last battle, one swap by the hand; then the Lab is yours, and the six you leave it with are the ones you fight with`, own6 && own6.join(' ') === 'match3 wall,spear,bear,hand,mirror,battery wall,spear,crawler,hand,mirror,battery  wall,spear,crawler,hand,ball,battery build' && back6 === 'build', [own6, back6]);
  check(`${tag}: ...and they are still yours once training is over`, (await E(page, () => LF.ob.deck.join())) === 'wall,spear,crawler,hand,ball,battery');
  if (full) {
    check('a tap on anything else does nothing, at every step', !bad.strays.length, bad.strays);
    check('nothing she says goes on by itself', waited === 3 && !bad.auto.length, [waited, bad.auto]);
    check('the battle waits while she talks over it', held === true, held);
    check('the bar ticks off the battles you have won, and only those', Object.entries({ spear: 0, upgrade: 1, create: 1, crawl: 1, laser: 2, bye: 3 }).every(([k, n]) => bars[k] && bars[k][0] === n && bars[k][1] === n), bars);
    const all = lines.join(' ');
    check('she tells you about the world, drawing, levels, rarities, reactions and the Sandbox', [/world of science/, /DRAW them/, /fill it up/, /Make your own!/, /recipe never changes/, /four rarities/, /higher ranked player hosts/, /gets the aux/, /Don’t tell the others/, /starts at: 1, 3, 7, or a whopping 10/, /reactions/, /Sandbox/].every(r => r.test(all)), lines);
    check('they are constructs, never cards; briefcases, never chests; and no counters', !/\bcards?\b|\bchests?\b|counter/i.test(all), lines.filter(l => /\bcards?\b|\bchests?\b|counter/i.test(l)));
    check('no line of hers runs long', lines.every(l => l.length <= 150), lines.filter(l => l.length > 150));
    check('the name you pick is yours, and she uses it', (await E(page, () => LFUI.H.name)) === 'Nova Quill' && lines.filter(l => /Nova Quill/.test(l)).length === 2, lines.slice(-4));
  }
  await sleep(1500); await shot('tdone');
  const t = await E(page, () => { const d = document.getElementById('tdone'), i = d && d.querySelector('.td-sky img'), b = d && d.querySelector('[data-act="go"]').getBoundingClientRect(); return d && { sky: i.naturalWidth > 0 && i.getBoundingClientRect().top >= 0, ok: d.querySelectorAll('.trb li.ok').length, go: b.bottom <= innerHeight && b.top > 0, over: [...d.querySelectorAll('.td-say,.gl div,.trb ol,h1')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }) }; });
  check(`${tag}: training complete, with Dr. Sky and all three won`, t && t.sky && t.ok === 3 && t.go && t.over, t);
  await page.tap('#tdone [data-act="go"]'); await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  await page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(500); await shot('free');
  const f = await E(page, () => ({ gd: !!document.getElementById('gd'), hand: !document.getElementById('gdHand') || document.getElementById('gdHand').hidden, bar: !!document.querySelector('#hub .trb'), now: LFUI.guide.now, fight: document.querySelector('#hub .hbattle').textContent }));
  check(`${tag}: after it, nothing of it is left on Home`, !f.gd && f.hand && !f.bar && !f.now && f.fight === 'FIGHT', f);
  await page.tap('.nv[data-go="shop"]'); await sleep(400);
  check(`${tag}: ...and you can go anywhere`, (await E(page, () => LF.scr)) === 'shop');
  check(`${tag}: no page errors`, !errors.length, errors);
  await context.close();
}
// a lesson played on its own: she looks in there too, and leaves nothing behind
const later = async () => {
  const { context, page, errors } = await open({ width: 390, height: 844 });
  await E(page, () => { LF.prog.HOST.dev.skipTutorial(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.lesson ? LF.lesson('hand') : LF.tutStart(true); });
  await E(page, () => { LF.tutGo('hand'); }); await sleep(500);
  const a = await state(page); check('a later card\'s lesson opens with her too', a.at0 === 'talk' && a.free && !!a.sky, a);
  await page.touchscreen.tap(60, 160); await sleep(900);
  const a2 = await state(page); check('...the Rubber Hand up over her as she hands it over, and a second line', a.say !== a2.say && a2.at0 === 'talk' && a.fig, [a.say, a2.say]);
  await page.touchscreen.tap(...mid(a2.go)); await sleep(900);
  const b = await state(page); check('a tap and she is out, and the hand draws the move', !b.box && !!b.hand && b.id === null, b);
  await E(page, () => { LF.goHome(); }); await sleep(400);
  const c = await E(page, () => ({ gd: !!document.getElementById('gd'), hand: document.getElementById('gdHand').hidden, held: document.body.classList.contains('sky-on') }));
  check('back on Home, nothing of it is left', !c.gd && c.hand && !c.held, c);
  check('later lessons: no page errors', !errors.length, errors);
  await context.close();
};
await Promise.all([walk({ width: 393, height: 852 }, true), walk({ width: 320, height: 568 }, false), later()]);   // (side by side: each in a phone of its own)
// a battle won, with the robot drawn (?av: a page run by a test goes without it): its celebration first, YOU WIN over it, and only then the win card
{
  const { context, page, errors } = await open({ width: 393, height: 852 }, '?av');
  await E(page, () => { LFUI.H.train(); LF.tutGo('match'); LFUI.guide.skip(); }); await sleep(800);
  const music = await E(page, () => { const a = LF.G.aux; LF.tutGo('hand'); return [a && a.id, LF.G.aux && LF.G.aux.id, !document.getElementById('auxB').hidden]; });
  check('the training plays the lab\'s own music, lessons and battles, with no banner', music.join() === 'lab-loop,lab-loop,false', music);
  await E(page, () => { LF.tutGo('match'); LFUI.guide.skip(); LF.prog.hurt('b', 999); });
  const f = await page.waitForFunction(() => { const c = document.getElementById('cine'); return c && c.classList.contains('cn-word-on') && { say: c.getAttribute('aria-label'), name: c.querySelector('.cn-nm').textContent, card: !document.getElementById('over').hidden }; }, null, { timeout: 20000 }).then(h => h.jsonValue(), e => e.message);
  check('a battle won is celebrated first: YOU WIN, no name, and no win card yet', f.say === 'YOU WIN' && f.name === '' && !f.card, f);
  await sleep(500); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'film.png') });
  const wide = await E(page, () => { const e = document.querySelector('#cine .cn-word svg'), out = [e.getBoundingClientRect().right <= innerWidth]; for (const w of [320, 375]) out.push(e.getBoundingClientRect().width * w / innerWidth < w - 40); return out; });
  check('...the words whole on the screen', wide.every(Boolean), wide);
  const o = await page.waitForFunction(() => !document.getElementById('over').hidden && !document.getElementById('cine') && { kit: !document.getElementById('overKit').hidden, res: !!document.getElementById('res'), won: LF.ob.won }, null, { timeout: 15000 }).then(h => h.jsonValue(), e => e.message);
  check('...then its briefcase on the win card, and no results screen', o.kit === true && !o.res && o.won === 1, o);
  await sleep(1300); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'film-card.png') });
  check('the celebration: no page errors', !errors.length, errors); await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
