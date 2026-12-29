// Headless checks for Dr. Sky's training (index.html, "Dr. Sky's training"; the owner, 2026-12-28): five lessons and a battle, one thing to draw and one thing it beats at a time: a tick is a projectile,
// a line a wall, an X a specimen, a U a trap, and projectiles destroy traps. Nothing goes on until her line is tapped away; only the lesson's own shape makes anything; a try that misses is taken back
// and tried again; the battle lost is tried again, a bit easier; won, it is saved there and then. Closed halfway it carries on, and nobody who has played already is sent through it.
// Time is stepped by hand here; the same walked by real taps, Home, the wheel and what is on the screen: tests/guide.test.mjs. Chrome's headless shell, no windows.
// Usage: node tests/tutorial.test.mjs   (PLAYWRIGHT_CORE: path to playwright-core; CHROME_SHELL: path to chrome-headless-shell)
// In a test's browser there is no training unless ?train is in the address.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path'; import os from 'os';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), PAGE = pathToFileURL(path.join(ROOT, 'index.html')).href;
let pass = 0, fail = 0; const errors = [];
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });

const up = p => p.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && LFUI.H, null, { timeout: 40000 });
async function open({ q = '?train', save = null, store = null, start = true } = {}) {      // a phone. save: what 'labfighters' holds; store: all of localStorage; start: into the lesson it is at, time in our hands
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }); await ctx.route(/^(https?|wss?):/, r => r.abort());
  const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(s => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const k in s) localStorage.setItem(k, s[k]); }, store || (save ? { labfighters: JSON.stringify(save) } : {}));
  await p.goto(PAGE + q); await up(p); if (start) await hands(p); return { ctx, p, E: (f, a) => p.evaluate(f, a) };
}
const hands = p => p.evaluate(() => {
  LF.tutStart(); LF.manual(true);
  window.TT = {
    said: [], hear: () => { if (!LFUI.guide.talking) return ''; const l = LFUI.guide.lines; TT.said.push(...l); LFUI.guide.skip(); return l.join(' '); },           // everything she is saying, heard and tapped away
    coach: () => document.getElementById('coach').hidden ? '' : document.getElementById('coachT').textContent + [...document.querySelectorAll('#coachT .gd-g')].map(i => `{${i.ariaLabel}}`).join(''),
    until(f, sec = 20, deaf) { for (let t = 0; t < sec && !f(); t += 1 / 30) { if (LFUI.guide.talking) { if (deaf) return !!f(); TT.hear(); } LF.step(1 / 30, 30); } return !!f(); },
    T: () => [LF.T.step, LF.T.part, LF.T.hint && LF.T.hint.kind, TT.coach()], to: part => TT.until(() => LF.T.part === part && LF.T.hint),
    dense: P => { const o = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 8)); for (let k = 1; k <= n; k++) o.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n }); } return o; },
    draw(kind, x, y, s = 90) { for (const P of LF.hintPaths({ kind, x, fy: y / LF.H, s })) LF.release(TT.dense(P)); },                                                  // a shape, as the hand draws it
    follow() { const h = LF.T.hint; for (const P of LF.hintPaths(h)) (h.kind === 'flick' ? LF.flickStar : LF.release)(TT.dense(P)); LF.step(1 / 30, 30); },              // just what the hand shows
    slide(dx, dy) { const d = LF.stars('p')[0] || LF.G.bears.find(b => b.own === 'p' && b.st === 'idle'); LF.flickStar(TT.dense([{ x: d.x, y: d.y }, { x: d.x + dx, y: d.y + dy }])); },
    lesson(step) { return TT.until(() => LF.T.step === step && !LFUI.guide.talking, 30); },
    play(until) { for (let n = 0; n < 40 && LF.T.step !== until; n++) { TT.until(() => LF.T.hint || LF.T.step === until, 30); if (LF.T.hint) TT.follow(); LF.step(1 / 30, 30); } TT.hear(); return LF.T.step; }      // the lessons, by just doing what the hand does
  };
});

// ---------- 1. projectile: the first thing you draw ----------
{
  const { ctx, p, E } = await open({ start: false });
  const a = await E(() => ({ scr: LF.scr, step: LF.ob.step, spec: LF.ob.spec, done: LFProgress.tutorialDone(), begun: LFProgress.begun(), wheel: LFUI.spec.on, coins: LFProgress.pro.coins, TUT: LF.TUT }));
  check('a new save starts on Home, at the first lesson: no class yet, no wheel, nothing earned', a.scr === 'home' && a.step === 'shot' && !a.spec && !a.done && !a.begun && !a.wheel && a.coins === 0, a);
  check('five lessons and a battle', a.TUT.join() === 'shot,wall,beast,trap,break,match', a.TUT);
  await hands(p);
  const b = await E(() => { const o = { mode: LF.T.mode, step: LF.T.step, hp: [LF.G.p.hp, LF.G.b.hp], max: [LF.G.p.max, LF.G.b.max], hold: LFUI.guide.talking, decks: [LF.G.p.deck.join(), LF.G.b.deck.join()], hand: LF_CONFIG.school.hand.join() }; o.say = TT.hear(); return o; });
  check('she speaks first', b.mode === 'tut' && b.step === 'shot' && b.hold, b);
  check('...of what drawing does, and the first shape', /comes to life/.test(b.say) && /projectile/.test(b.say) && /\{tick\}/.test(b.say), b.say);
  check('both sides play the training’s own four, at full health', b.decks[0] === b.hand && b.decks[1] === b.hand && b.hp[0] === b.max[0] && b.hp[1] === b.max[1], b);
  check('the hand draws a tick, and the words say so', await E(() => TT.T().join()) === 'shot,draw,tick,Draw a {tick}' || /^shot,draw,tick,Draw a .*\{(tick|check)/i.test(await E(() => TT.T().join())), await E(() => TT.T()));
  const w = await E(() => { const n = () => [LF.G.p.walls.length, LF.G.traps.filter(t => t.own === 'p').length, LF.G.bears.length, LF.stars('p').length].join(), o = []; for (const k of ['dash', 'cup', 'cross']) { TT.draw(k, 195, LF.H * 0.74); o.push([k, n(), TT.coach()]); LF.step(1 / 30, 45); } o.slots = [...document.querySelectorAll('#slotsYou .sc')].map(e => e.classList.contains('yet')); return { o, slots: o.slots }; });
  check('any other shape makes nothing, and she says what to draw', w.o.every(q => q[1] === '0,0,0,0' && q[2]), w.o);
  check('along the bottom only what you have been shown stands out', w.slots.filter(v => !v).length === 1, w.slots);
  const s = await E(() => { TT.follow(); const o = { made: LF.stars('p').length, at: TT.T() }; const t0 = LF.T.clock; while (LF.T.clock < t0 + 1) LF.step(1 / 30, 30); o.quiet = [LFUI.guide.talking, LF.T.hint]; o.back = TT.until(() => LFUI.guide.talking, 3, true); o.say = TT.hear(); LF.step(1 / 30, 30); o.then = TT.T(); return o; });
  check('drawn as the hand draws it, it is made; a moment to look at it before a word is said', s.made === 1 && s.at[1] === 'hold' && !s.quiet[0] && !s.quiet[1] && s.back, s);
  check('...then how to throw it: hold, slide, let go. Never a flick', /Hold it, slide to aim, and let go/.test(s.say) && s.then[2] === 'flick' && /Hold it, slide/.test(s.then[3]) && !/flick/i.test(s.say + s.then[3]), s);
  const m = await E(() => { const o = {}; TT.slide(0, -6); o.short = [LF.stars('p').length, TT.coach()]; TT.slide(0, 110); LF.step(1 / 30, 30); o.back = [LF.stars('p').length, TT.coach()]; return o; });
  check('let go too soon, or thrown the wrong way, it stays where it is', m.short[0] === 1 && m.short[1] && m.back[0] === 1 && m.back[1], m);
  const x = await E(() => { TT.slide(110, -150); const o = { gone: LF.stars('p').length }; TT.until(() => LF.T.part === 'done', 6); o.say = TT.coach(); o.step = LF.T.step; TT.until(() => LF.T.part === 'draw', 8); LF.step(1 / 30, 30); o.again = TT.T(); o.hp = LF.G.b.hp === LF.G.b.max; return o; });
  check('a throw that misses the robot is taken back and tried again, with nothing said twice', x.gone === 0 && x.say && x.step === 'shot' && x.again[0] === 'shot' && x.again[2] === 'tick', x);
  const h = await E(() => { TT.follow(); TT.to('hold'); TT.follow(); TT.until(() => LF.T.part === 'done', 8, true); const o = { coach: TT.coach(), lost: LF.G.b.max - LF.G.b.hp, step: LF.T.step }; TT.until(() => LFUI.guide.talking, 4, true); o.say = TT.hear(); o.next = LF.T.step; o.saved = JSON.parse(localStorage.labfighters).ob.step; return o; });
  check('slid as the hand slides, it hits the robot: double damage, said and shown', /Double damage/.test(h.coach) && h.lost > 0 && /double damage/i.test(h.say), h);
  check('...and it is on to the wall, which the save knows at once', h.next === 'wall' && h.saved === 'wall', h);

  // ---------- 2. wall ----------
  const c = await E(() => { const o = { full: LF.G.b.hp === LF.G.b.max }; TT.until(() => LFUI.guide.talking, 12, true); o.say = TT.hear(); o.T = TT.T(); o.frozen = LF.T.freeze; const y = LF.G.shots[0] && LF.G.shots[0].y; for (let i = 0; i < 40; i++) LF.step(1 / 30, 30); o.still = LF.G.shots[0] && LF.G.shots[0].y === y; o.aim = LF.T.lane && LF.T.lane.y / LF.H; return o; });
  check('their projectile comes at you, and halfway time stops for as long as you like', c.full && c.frozen && c.still && c.aim > 0.3 && c.aim < 0.5, c);
  check('...a line is a wall, and walls block projectiles', /Walls block projectiles/.test(c.say) && c.T[0] === 'wall' && c.T[2] === 'dash', c);
  const o1 = await E(() => { const far = LF.T.hint.x > 195 ? 60 : 330; TT.draw('dash', far, LF.H * 0.7, 70); LF.step(1 / 30, 30); const o = { walls: LF.G.p.walls.length, frozen: LF.T.freeze, coach: TT.coach(), step: LF.T.step }; TT.follow(); LF.step(1 / 30, 30); o.up = LF.G.p.walls.length; o.goes = !LF.T.freeze; TT.until(() => LF.T.part === 'done', 8, true); o.done = TT.coach(); o.hp = LF.G.p.hp === LF.G.p.max; TT.until(() => LF.T.step === 'beast', 10); return Object.assign(o, { next: LF.T.step }); });
  check('a wall that isn’t in its way is taken back, and time stands still', o1.walls === 0 && o1.frozen && /red line/.test(o1.coach), o1);
  check('one that is stops it cold', o1.up === 1 && o1.goes && /Blocked/.test(o1.done) && o1.hp && o1.next === 'beast', o1);

  // ---------- 3. specimen ----------
  const d = await E(() => { const o = { wall: LF.G.b.walls.length }; TT.to('draw'); o.said = TT.said.slice(-2).join(' '); o.T = TT.T(); LF.release(TT.dense(LF.hintPaths(LF.T.hint)[0])); LF.step(1 / 30, 30); o.half = LF.G.bears.length; for (let i = 0; i < 90; i++) LF.step(1 / 30, 30); TT.follow(); LF.step(1 / 30, 30); o.made = LF.G.bears.filter(b => b.own === 'p').length; TT.to('hold'); o.T2 = TT.T(); TT.follow(); TT.until(() => LF.T.part === 'done', 25, true); o.broke = LF.G.b.walls.length; o.coach = TT.coach(); TT.until(() => LF.T.step === 'trap', 10); o.next = LF.T.step; return o; });
  check('now they have a wall: an X is a specimen, and specimens break walls', d.wall === 1 && /Specimens break walls/.test(d.said) && d.T[2] === 'cross', d);
  check('half an X makes nothing; both strokes make one', d.half === 0 && d.made === 1, d);
  check('sent at the wall, it goes right through', /wall/.test(d.T2[3]) && d.broke === 0 && /through/.test(d.coach) && d.next === 'trap', d);

  // ---------- 4. trap ----------
  const t = await E(() => { const o = {}; TT.until(() => LFUI.guide.talking, 15, true); o.say = TT.hear(); o.T = TT.T(); o.frozen = LF.T.freeze; const far = LF.T.hint.x > 195 ? 60 : 330; TT.draw('cup', far, LF.H * 0.72, 90); LF.step(1 / 30, 30); o.off = [LF.G.traps.filter(q => q.own === 'p').length, LF.T.freeze]; TT.follow(); LF.step(1 / 30, 30); o.set = LF.G.traps.filter(q => q.own === 'p').length; TT.until(() => LF.T.part === 'done', 40, true); o.coach = TT.coach(); o.hp = LF.G.p.hp === LF.G.p.max; TT.until(() => LF.T.step === 'break', 10); o.next = LF.T.step; return o; });
  check('their specimen comes, and time stops: a U is a trap, and traps catch specimens', t.frozen && /Traps catch specimens/.test(t.say) && t.T[2] === 'cup', t);
  check('a trap out of its way is taken back; in its way it catches it', t.off[0] === 0 && t.off[1] && t.set === 1 && /Caught/.test(t.coach) && t.hp && t.next === 'break', t);

  // ---------- 5. and round again ----------
  const e = await E(() => { const o = { trap: LF.G.traps.filter(q => q.own === 'b').length }; TT.to('draw'); o.said = TT.said.slice(-1)[0]; o.T = TT.T(); TT.follow(); TT.to('hold'); TT.follow(); TT.until(() => LF.T.part === 'done', 12, true); o.coach = TT.coach(); o.left = LF.G.traps.filter(q => q.own === 'b' && q.st !== 'gone').length; TT.until(() => LFUI.guide.talking, 5, true); const n = LFUI.guide.lines; o.lines = n; return o; });
  check('their trap: projectiles destroy it', e.trap === 1 && /Projectiles destroy traps/.test(e.said) && e.T[2] === 'tick' && /destroyed/.test(e.coach) && e.left === 0, e);
  await p.waitForFunction(() => document.querySelector('#gdCard .gd-loop'), null, { timeout: 5000 }).catch(() => {});
  const L = await E(() => { const c = document.querySelector('#gdCard'); return { n: c.querySelectorAll('.gd-loop>div').length, names: [...c.querySelectorAll('b')].map(b => b.textContent), gl: c.querySelectorAll('.gly').length, arrows: c.querySelectorAll('svg[viewBox="0 0 100 100"] g').length }; });
  check('then all of it in one picture: the four, each with its symbol, each beating the next', L.n === 4 && L.gl === 4 && L.arrows === 4 && new Set(L.names).size === 4 && /beats the next/.test(e.lines.join(' ')), [L, e.lines]);
  const g = await E(() => { const all = () => TT.said.join(' '); TT.until(() => LF.T.step === 'match', 5); return { step: LF.T.step, saved: LF.ob.step, all: all() }; });
  check('and the battle is next', g.step === 'match' && g.saved === 'match', g);
  check('in all she says: constructs or what they are, never cards, never flick', !/\bcards?\b|flick/i.test(g.all), g.all.match(/.{20}(\bcards?\b|flick).{20}/i));
  check('few words: no line of hers is longer than 90 letters', await E(() => TT.said.every(l => l.length <= 90)), await E(() => TT.said.filter(l => l.length > 90)));

  // ---------- 6. the battle ----------
  const f = await E(() => { TT.hear(); const bk = LF.prog.bk(); return { hp: LF.G.p.hp === LF.G.p.max && LF.G.b.hp === LF.G.b.max, react: bk.react0, std: LF.prog.SK0.react0, block: bk.block, lit: [...document.querySelectorAll('#slotsYou .sc')].map(e => e.classList.contains('yet') ? 1 : 0).join(''), made: ['dash', 'tick', 'cup'].map((k, i) => { TT.draw(k, [110, 200, 290][i], LF.H * 0.76, 90); LF.step(1 / 30, 30); return [LF.G.p.walls.length, LF.stars('p').length, LF.G.traps.filter(t => t.own === 'p').length].join(''); }) }; });
  check('at full health, against a gentle bot, all four yours to draw', f.hp && f.react > f.std && f.lit === '00001111' && f.made.join() === '100,110,111', f);
  const n = await E(() => { LF.G.traps = []; LF.G.p.walls = []; LF.G.b.walls = []; LF.G.bears = []; let words = ''; const d = LF.stars('p')[0]; for (let i = 0; i < 30 * 12 && !words; i++) { LF.G.bot.next = 99; LF.step(1 / 30, 30); words = TT.coach(); } return { words, d: !!d, hint: LF.T.hint && LF.T.hint.kind }; });
  check('stuck for a while, it helps: with what you made and haven’t thrown', n.d && /let go/.test(n.words) && n.hint === 'flick', n);
  const l = await E(() => { const b0 = LF.prog.bk(); LF.prog.hurt('p', 1e6); TT.until(() => !document.getElementById('over').hidden, 12); const o = { t: document.getElementById('resT').textContent, s: document.getElementById('resS').textContent, b: document.getElementById('rematch').textContent, step: LF.ob.step, done: LFProgress.tutorialDone(), home: document.getElementById('leave').hidden && document.getElementById('overHome').hidden, r0: b0.react0 }; document.getElementById('rematch').click(); LF.step(1 / 30, 30); o.over = document.getElementById('over').hidden; o.again = LF.T.step; o.talk = LFUI.guide.talking; o.hp = LF.G.p.hp === LF.G.p.max; o.r1 = LF.prog.bk().react0; o.live = LFProgress.pro.stats.matches; return o; });
  check('lost: a hint, and only one way on', l.t === 'So close!' && /Walls block projectiles/.test(l.s) && l.b === 'Try again' && l.home && l.step === 'match' && !l.done, l);
  check('...which is the battle again, a little easier, with nothing said twice, and counted nowhere', l.over && l.again === 'match' && !l.talk && l.hp && l.r1 > l.r0 && l.live === 0, l);
  const W = await E(() => { LF.prog.hurt('b', 1e6); LF.step(1 / 30, 30); const s = JSON.parse(localStorage.labfighters); return { done: LFProgress.tutorialDone(), step: s.ob.step, saved: s.pro.tutorial, spec: s.ob.spec, begun: LFProgress.begun(), coins: s.pro.coins, give: LF_CONFIG.coins.tutorial, matches: s.pro.stats.matches }; });
  check('won: saved at the knockout itself, with the first credits', W.done && W.step === 'done' && W.saved && W.coins === W.give && W.matches === 0, W);
  check('but you have only begun once a class is chosen (what counting calls trained)', !W.begun && !W.spec, W);
  await E(() => LF.manual(false)); await p.waitForFunction(() => LF.scr === 'home' && LFUI.spec.on, null, { timeout: 60000 }).then(() => check('your robot’s celebration, then Home and the wheel', true), async () => check('your robot’s celebration, then Home and the wheel', false, await E(() => [LF.scr, LFUI.spec.on, LF.T.mode, LF.G.phase])));
  await E(() => LFUI.H.spec.pick('thermal')); check('a class chosen: now you have begun', await E(() => LFProgress.begun() && LF.ob.spec === 'thermal' && LF.ob.deck.slice(0, 4).join() === LFClass.kitOf('thermal').join()));
  await p.reload(); await up(p); await p.waitForTimeout(600); check('opened again: no training, no wheel, the credits paid once', await E(c => LF.scr === 'home' && LFProgress.tutorialDone() && !LFUI.spec.on && LFProgress.pro.coins === c, W.coins));
  await ctx.close();
}

// ---------- 7. closed in the middle of it ----------
{
  const { ctx, p, E } = await open(); await E(() => TT.play('beast')); const at = await E(() => LF.ob.step);
  await p.reload(); await up(p); const a = await E(() => ({ step: LF.ob.step, scr: LF.scr, done: LFProgress.tutorialDone(), wheel: LFUI.spec.on })); await hands(p); const b = await E(() => ({ step: LF.T.step, wall: LF.G.b.walls.length }));
  check('closed in the third lesson: it opens on Home and goes on with that one', at === 'beast' && a.step === 'beast' && a.scr === 'home' && !a.done && !a.wheel && b.step === 'beast' && b.wall === 1, [at, a, b]);
  check('...and just doing what the hand does gets you to the battle', await E(() => TT.play('match')) === 'match'); await ctx.close();
}

// ---------- 8. who is not sent through it ----------
{
  const wild = async (name, o, want) => { const { ctx, E, p } = await open({ start: false, ...o }); await p.waitForTimeout(400); const s = await E(() => ({ step: LF.ob.step, done: LFProgress.tutorialDone(), spec: LF.ob.spec, wheel: LFUI.spec.on, begun: LFProgress.begun(), was: !!LF.ob.was, scr: LF.scr })); check(name, want(s), s); await ctx.close(); };
  const none = s => s.step === 'done' && s.done && s.scr === 'home';
  const old = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/old-saves.json'), 'utf8'));
  for (const id of ['mid', 'high']) await wild(`a tester’s save from before the eight classes (${id}): no training, straight to the wheel`, { store: old[id] }, s => none(s) && s.wheel);
  await wild('one who had only opened the old training, with nothing played or won, is a new player', { store: old.train }, s => s.step === 'shot' && !s.done && !s.wheel && !s.begun && s.was);
  const won = JSON.parse(old.train.labfighters); won.ob.won = 1; await wild('...but one battle of it won, and they aren’t', { save: won }, s => none(s) && s.wheel);
  const now = (spec, more = {}) => ({ rec: { w: 0, l: 0 }, muted: true, name: '', sv: 3, ob: { v: 10, spec, step: 'done' }, pro: { tutorial: true, tutorialPaid: true, coins: 1000, ...more } });
  await wild('one who opened the new game before there was a training, and hadn’t chosen: the wheel, no training', { save: now(null) }, s => none(s) && s.wheel && !s.begun);
  await wild('one who had: nothing at all', { save: now('charge') }, s => none(s) && !s.wheel && s.spec === 'charge' && s.begun);
  await wild('one whose class is chosen is never put back into it, whatever the save says', { save: { ...now('charge'), ob: { v: 10, spec: 'charge', step: 'trap' } } }, none);
  await wild('the eight slots (?eight) have no training', { q: '?train&eight' }, s => none(s) && !s.wheel);
  await wild('nor has a test’s browser, unless it asks', { q: '' }, s => none(s) && !s.wheel);
}

// ---------- 9. all of it again, from the developer menu ----------
{
  const { ctx, p, E } = await open({ q: '', start: false }); await E(() => { LFUI.H.spec.pick('fluid'); LFUI.H.tour(); }); await p.waitForFunction(() => LF.T.mode === 'tut', null, { timeout: 15000 }); const s0 = await E(() => JSON.stringify([LF.ob.step, LF.ob.spec, LF.ob.deck, LFProgress.pro.coins]));
  const a = await E(() => { LF.manual(true); LFUI.guide.skip(); return { step: LF.T.step, replay: LF.T.replay, exit: !document.getElementById('exitB').hidden, deck: LF.G.p.deck.join() === LF_CONFIG.school.hand.join() }; });
  check('the training again, outside your save, with a way out', a.step === 'shot' && a.replay && a.exit && a.deck, a);
  const b = await E(() => { LF.tutGo('match'); LFUI.guide.skip(); LF.prog.hurt('b', 1e6); LF.step(1 / 30, 30); return JSON.stringify([LF.ob.step, LF.ob.spec, LF.ob.deck, LFProgress.pro.coins]); });
  check('...and won, it changes nothing', b === s0, [s0, b]); await ctx.close();
}
check('no page errors', !errors.length, errors.slice(0, 4)); await browser.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
