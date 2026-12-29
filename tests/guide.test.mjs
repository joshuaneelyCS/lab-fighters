// Headless checks for Dr. Sky and the hand (js/ui/guide.js): a new player's whole way in, walked as they walk it, by real touches: her welcome, FIGHT, five lessons and a battle, their robot's
// celebration, Home, three classes to meet, the wheel, a class chosen, Home. Nothing goes on by itself: every line waits for a tap. While the hand points, only what it points at can be pressed. She and
// her words are on the screen and never cut off, and the hand is on the floor where the move is. What each lesson does with a try that misses, and who is not sent through it: tests/tutorial.test.mjs.
// Three sizes of screen at once. Chrome's headless shell, no windows.
// Usage: node tests/guide.test.mjs [folder for stills]   (PLAYWRIGHT_CORE: path to playwright-core; CHROME_SHELL: path to chrome-headless-shell, or a wrapper with --use-angle=metal, which is quicker)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path'; import os from 'os';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const PAGE = pathToFileURL(path.join(path.resolve(new URL('..', import.meta.url).pathname), 'index.html')).href, SHOTS = process.argv[2]; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let fail = 0, pass = 0;
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

async function walk(width, height) {
  const tag = `${width}x${height}`, check = (n, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${tag}  ${n}${!ok && d !== '' ? '  — ' + JSON.stringify(d).slice(0, 700) : ''}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true }); await ctx.route(/^(https?|wss?):/, r => r.abort());
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); const E = (f, a) => p.evaluate(f, a), nap = ms => p.waitForTimeout(ms);
  const cdp = await ctx.newCDPSession(p), touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const draw = async (P, ms, hold = 0) => { const n = Math.max(3, Math.round(ms / 16 / (P.length - 1))); await touch('touchStart', ...P[0]); if (hold) await nap(hold); for (let i = 1; i < P.length; i++) for (let k = 1; k <= n; k++) { const [a, b] = [P[i - 1], P[i]]; await touch('touchMove', a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); await nap(12); } if (hold) await nap(160); await touch('touchEnd'); };
  let shots = 0; const shot = n => SHOTS && p.screenshot({ path: path.join(SHOTS, `${tag}-${String(++shots).padStart(2, '0')}-${n}.png`) });
  const st = () => E(() => { const n = LFUI.guide.now, h = document.querySelector('#gdHand'), R = q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
    return { scr: LF.scr, step: LF.ob.step, T: LF.T.mode === 'tut' ? LF.T.step : '', part: LF.T.part, hint: LF.T.hint && LF.T.hint.kind, clock: LF.T.clock, at0: n && n.at0, id: n && n.id, say: n && n.at0 === 'talk' ? n.say : '', at: n && n.at, box: R('#gdSay'), pic: R('#gdSky'), hand: h && !h.hidden ? h.style.transform.match(/-?[\d.]+/g).slice(0, 2).map(Number) : null, wheel: LFUI.spec.on, phase: LF.G.phase, bot: document.getElementById('over').hidden }; });
  const still = () => p.waitForFunction(() => document.getElementById('gdBox') && document.getElementById('gdBox').getAnimations({ subtree: true }).every(a => a.playState !== 'running' || a.effect.getComputedTiming().endTime === Infinity), null, { timeout: 5000 }).catch(() => {});
  const said = [], off = [], auto = [], hands = [];
  const line = async () => { await nap(420); await still(); const s = await st(); said.push(s.say); if (!s.box || s.box[0] < 0 || s.box[2] > width || s.box[1] < 0 || s.box[3] > height || !await E(() => [...document.querySelectorAll('#gdSay,#gdT,#gdGo')].every(e => e.scrollWidth <= e.clientWidth + 1))) off.push([s.say, s.box]); await shot('says'); await p.touchscreen.tap(width / 2, height - 30); await nap(120); };
  const talk = async (sec = 15) => { const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { if ((await st()).say) return true; await nap(50); } return false; };   // she has something to say, before long

  try {
    // ---------- Home: hello, and one thing to press ----------
    await p.goto(PAGE + '?a3&av&train'); await p.waitForFunction(() => window.LF && LF.ob && LF.scr === 'home', null, { timeout: 40000 });
    check('a first opening is on Home, and Dr. Sky says hello', await talk() && /Welcome to Bad Chemistry/.test((await st()).say), await st());
    const h0 = (await st()).say; await nap(2600); check('...and waits: nothing goes on by itself', (await st()).say === h0, await st());
    while ((await st()).say) await line();
    await p.waitForFunction(() => LFUI.guide.now && LFUI.guide.now.at0 === 'point', null, { timeout: 8000 }); await nap(500); const a = await st(), F = await E(() => { const r = document.querySelector('#hub .hbattle').getBoundingClientRect(); return { r: [r.left, r.top, r.right, r.bottom], t: document.querySelector('#hub .hbattle').textContent }; });
    check('then the hand is on FIGHT, which says FIGHT', a.at === '#hub .hbattle' && F.t === 'FIGHT' && a.hand && a.hand[0] > F.r[0] && a.hand[0] < F.r[2] && a.hand[1] > F.r[1] - 10 && a.hand[1] < F.r[3] + 10, [a, F]); await shot('fight');
    for (const [x, y] of [[width * 0.1, height - 24], [width * 0.9, height - 24], [width / 2, height * 0.3], [30, 40]]) { await p.touchscreen.tap(x, y); await nap(120); }
    const b = await st(); check('a tap anywhere else does nothing', b.scr === 'home' && b.at0 === 'point' && !await E(() => document.querySelector('.ov,.sh')), b);
    await p.touchscreen.tap((F.r[0] + F.r[2]) / 2, (F.r[1] + F.r[3]) / 2); await p.waitForFunction(() => LF.scr === 'arena' && LF.T.mode === 'tut', null, { timeout: 20000 }); check('FIGHT: into the arena, at the first lesson', (await st()).T === 'shot');

    // ---------- the lessons: every line tapped away, everything the hand does done after it ----------
    const at = k => E(k => LF.hintPaths(LF.T.hint).map(P => P.map(q => { const r = LF.toScreen(q.x, q.y); return [r.x, r.y]; })), k), did = {}; let t0 = Date.now(), first = true;
    for (;;) {
      const s = await st(); if (s.T === 'match' && !s.say) break; if (Date.now() - t0 > 150000) { check('the training is never stuck', false, s); break; }
      if (s.say) { if (first) { first = false; const c = s.clock; await nap(700); const q = await st(); if (q.clock !== c || q.say !== s.say) auto.push([s, q]); } await line(); continue; }
      if (s.hint && (s.part === 'draw' || s.part === 'hold')) {
        await nap(350); const P = await at(), q = await st(); if (q.hint !== s.hint) continue;
        const fl = await E(() => { const r = document.querySelector('#cv').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); if (!q.hand || q.hand[0] < 0 || q.hand[0] > width || q.hand[1] < height * 0.35 || q.hand[1] > fl[3]) hands.push([s.T, s.part, q.hand]);
        if (!did[s.T + s.part]) await shot(`${s.T}-${s.part}`); did[s.T + s.part] = (did[s.T + s.part] || 0) + 1;
        if (s.part === 'hold') await draw(P[0], 380, 260); else for (const k of P) { await draw(k, 240); await nap(90); } await nap(200); continue;
      }
      await nap(50);
    }
    check('while she talks the battle waits', !auto.length, auto);
    check('five lessons, each done at the first try by doing what the hand does', ['shot', 'wall', 'beast', 'trap', 'break'].every(k => did[k + 'draw'] === 1) && Object.values(did).every(n => n === 1), did);
    check('the hand is always on your half of the floor', !hands.length, hands);
    const all = said.join(' '); check('she said what beats what, and that the robot takes double', /Walls block projectiles/.test(all) && /Traps catch specimens/.test(all) && /Specimens break walls/.test(all) && /Projectiles destroy traps/.test(all) && /double damage/i.test(all), said);

    // ---------- the battle, won ----------
    await nap(600); const m = await st(); check('and then a battle', m.T === 'match' && m.phase === 'play', m); await shot('battle');
    await E(() => LF.prog.hurt('b', 1e6)); await p.waitForFunction(() => LFProgress.tutorialDone(), null, { timeout: 5000 }); check('won: the training is over', await E(() => LF.ob.step === 'done' && !LFProgress.begun()));
    await nap(3000); await shot('film'); check('no results, no scoreboard: your robot celebrates', await E(() => !document.getElementById('res') && document.getElementById('over').hidden));
    await p.waitForFunction(() => LF.scr === 'home' && LFUI.spec.on, null, { timeout: 45000 }); check('then Home, and the wheel comes up', true);

    // ---------- three classes to meet, then yours to choose ----------
    said.length = 0; check('with Dr. Sky', await talk(40), await st()); const meet = await E(() => LF_CONFIG.school.meet), turned = [];
    await p.waitForFunction(() => LFUI.spec.state.on3d, null, { timeout: 60000 }); 
    for (let i = 0; i < 12 && (await st()).say; i++) { await nap(900); if (i === 1) { said.push((await st()).say); turned.push(await E(() => LFUI.spec.at)); const q = await E(() => document.querySelector('.sz-go').getBoundingClientRect().top); await p.touchscreen.tap(width / 2, Math.min(height - 30, q + 20)); await nap(500); await shot('meet'); continue; } turned.push(await E(() => LFUI.spec.at)); await line(); }
    check('she introduces three of them, the wheel turning to each', meet.every(id => turned.includes(id)) && new Set(turned).size === 3 && meet.length === 3, [meet, turned]);
    check('each by its name, in a line', await E(([m, s]) => m.every(id => s.some(l => l.includes(`{${id}}`))), [meet, said]), said);
    check('nothing can be chosen before she is done', await E(() => !LF.ob.spec));
    check('and last of all: now choose your specialization', said[said.length - 1] === 'Now choose your specialization.', said); check('all she says is on the screen, and none of it cut off', !off.length, off);
    await nap(900); await shot('choose'); check('then it is all yours to turn', await E(() => !LFUI.spec.state.busy && !document.querySelector('.sz-meet') && !document.querySelector('#gd.g-on')));
    await E(() => LFUI.spec.show('biotic')); await p.waitForFunction(() => LFUI.spec.state.turn === LFUI.spec.state.to && LFUI.spec.at === 'biotic', null, { timeout: 15000 }); await nap(300);
    const g = await E(() => { const r = document.querySelector('.sz-go').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.touchscreen.tap(...g); await p.waitForFunction(() => !LFUI.spec.on && LF.scr === 'home', null, { timeout: 30000 });
    const z = await E(() => ({ spec: LF.ob.spec, deck: LF.ob.deck.slice(0, 4).join() === LFClass.kitOf('biotic').join(), begun: LFProgress.begun(), coins: LFProgress.pro.coins, give: LF_CONFIG.coins.tutorial, matches: LFProgress.pro.stats.matches, rec: LFSave.load().rec }));
    check('chosen: its four are in your slots, the first credits are yours, and only now have you begun', z.spec === 'biotic' && z.deck && z.begun && z.coins === z.give && z.matches === 0, z);
    await nap(1500); await shot('home'); check('Home, and nothing left of the training', await E(() => LF.scr === 'home' && !document.querySelector('#pgHome.train') && (!document.getElementById('gd') || document.getElementById('gd').hidden) && document.getElementById('gdHand').hidden && ![...document.querySelectorAll('.nv')].some(b => b.classList.contains('lk') && b.dataset.go !== 'social')));
    await p.reload(); await p.waitForFunction(() => window.LF && LF.ob && LF.scr === 'home', null, { timeout: 40000 }); await nap(1500); check('opened again: just Home', await E(() => !LFUI.spec.on && !LFUI.guide.talking && !LFUI.guide.now && LF.ob.spec === 'biotic'), await st());
  } catch (e) { check('walked to the end', false, [String(e.message).split('\n')[0], await st().catch(() => 0)]); await shot('stopped'); }
  check('no page errors', !errors.length, errors); await ctx.close();
}
await Promise.all([walk(390, 844), walk(320, 568), walk(768, 1024)]);
await browser.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
