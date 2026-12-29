// Looks won out of cases (js/core/looks.js): colours, dances, records, Title Cards, entrances and victories. Everyone starts with one of each;
// training's last chest and a new player's first cases give one for certain, every case after that by chance.
//   node tests/looks.test.mjs [folder for screenshots]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- 1. the rules ----------
{
  globalThis.window = globalThis;
  for (const f of ['js/config.js', 'js/core/classes.js', 'js/core/labs.js', 'js/core/mastery.js', 'js/core/level.js', 'js/balance.js', 'js/core/rarity.js', 'js/core/rating.js', 'js/core/cosmetics.js', 'js/core/looks.js', 'js/core/pass.js', 'js/core/save.js', 'js/core/inventory.js', 'js/core/milestones.js', 'js/core/rewards.js', 'js/core/gifts.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
  const C = LF_CONFIG.looks, K = LFLooks, all = p => K.KINDS.map(k => [k, ...C.kinds[k].pool.filter(id => K.has(k, id, p))].length - 1), total = K.KINDS.reduce((n, k) => n + C.kinds[k].pool.length, 0);
  const round = p => LFSave.clean ? LFSave.clean(JSON.parse(JSON.stringify(p))) : null;
  check('every kind has one that is everyone\'s, outside its pool', K.KINDS.length === 6 && K.KINDS.every(k => C.kinds[k].base && !C.kinds[k].pool.includes(C.kinds[k].base)));
  check('colours and songs in the pools are ones the game has, and none is a clearance\'s, the pass\'s or the maker\'s', C.kinds.skin.pool.every(id => { const s = LF_CONFIG.skins.find(x => x.id === id); return s && !s.lab && !s.pass && !s.dev; }) && C.kinds.song.pool.every(id => LF_CONFIG.songs.some(s => s.id === id && !s.starter)) && C.kinds.dance.pool.every(id => LF_CONFIG.celebrations.some(c => c.id === id)));
  const p = LFSave.fresh(); p.id = 'test';
  check('a new player has only the first of each', all(p).every(n => n === 0) && p.skin === 'classic' && p.cele === 'flex' && K.has('skin', 'classic', p) && !K.has('skin', 'red', p) && K.left(p).length === total, all(p));
  const got = C.first.map((k, i) => { const l = K.roll(p, 'small', 'first:' + i); K.win(p, l); return l && l.kind; });
  check('the first ones are certain, and of the kinds they should be', got.join() === C.first.join() && p.looks.first === C.first.length && p.looks.fresh.length === 3, got);
  check('the same case always holds the same', JSON.stringify(K.roll(p, 'advanced', 'x:7')) === JSON.stringify(K.roll(p, 'advanced', 'x:7')));
  for (const t of Object.keys(C.chance)) { let n = 0; const N = 8000; for (let i = 0; i < N; i++) if (K.roll(p, t, t + i)) n++; check(`after those, a ${t} case has one as often as it says`, Math.abs(n / N - C.chance[t]) < 0.02, { really: (n / N).toFixed(3), says: C.chance[t] }); }
  const kinds = new Set(); for (let i = 0; i < 400; i++) { const l = K.roll(p, 'advanced', 'k' + i); if (l) kinds.add(l.kind); }
  check('a kind you have nothing of comes first', [...kinds].sort().join() === 'card,entrance,victory', [...kinds]);
  let n = 0, i = 0, twice = false; while (K.left(p).length && i < 5000) { const l = K.roll(p, 'small', 'all' + i++); if (l) { twice = twice || K.has(l.kind, l.id, p); K.win(p, l); n++; } }
  check('never one you have; and in time every one of them', !twice && n === total - 3 && K.chance(p, 'advanced') === 0 && K.roll(p, 'advanced', 'z') === null, { cases: i, won: n });
  // saves
  const clean = o => { const n = LFSave.fresh(); n.skins = (o.skins || []).slice(); n.songs = (o.songs || []).slice(); K.clean(o, n); return n; };
  check('someone who played before this keeps everything', K.left(clean({ tutorial: true, skins: [] })).length === 0);
  check('someone still in training starts with the first of each', K.left(clean({ tutorial: false })).length === total);
  check('a damaged record hands nothing out', K.left(clean({ tutorial: true, looks: { own: ['dance:nope', 'skin:red', 7, 'card:concrete'], fresh: ['dance:wave', {}], first: 99, picked: ['skin', 'nope', 7] } })).length === total);
}

// ---------- 2. in the game ----------
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
async function open(q, save) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await ctx.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  if (save) await page.addInitScript(s => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify(s)); }, save);
  await page.goto(URL_ + q); await page.waitForFunction(() => window.LF && window.LFUI && LFUI.looks);
  return page;
}
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
{
  const page = await open('?av&a3&station=1&train'), E = (f, a) => page.evaluate(f, a);
  check('a new save wears the first of each', await E(() => { const p = LFProgress.pro; return p.skin === 'classic' && p.cele === 'flex' && LFProgress.songs().join() === 'bass-house' && LFCine.worn().join() === 'showoff' && LFCine.lock('punk') === 'case'; }));
  check('what is locked can\'t be put on', await E(() => { const L = LFProgress; L.setSkin('red'); L.setCele('wave'); L.setLook('card', 'comic'); L.setLook('entrance', 'flex'); L.setSong('bass-battle'); L.setLook('wins', ['punk']); const p = L.pro; return p.skin === 'classic' && p.cele === 'flex' && !p.look.card && !p.look.entrance && !p.song && LFCine.worn().join() === 'showoff'; }), await E(() => { const p = LFProgress.pro; return { skin: p.skin, cele: p.cele, look: p.look, song: p.song, worn: LFCine.worn() }; }));
  // training: one of three, three times (Dr. Sky: js/ui/guide.js)
  const tr = await E(() => { const L = LFProgress, P = L.pro, kinds = ['skin', 'song', 'victory'], three = kinds.map(k => LFLooks.offer(k));
    const bad = [L.pickLook({ kind: 'skin', id: 'nope' }), L.pickLook({ kind: 'dance', id: 'wave' })]; const before = kinds.some(k => LFLooks.picked(k));
    const ok = kinds.map((k, i) => L.pickLook({ kind: k, id: three[i][1] })); LF.ob.step = 'done'; const r = L.finishTutorial(), again = L.finishTutorial(); L.takeWelcome();
    const out = { three, bad, before, ok, r, again, on: [P.skin, P.song, P.look.wins.join()], has: kinds.every((k, i) => LFLooks.has(k, three[i][1])), picked: kinds.every(k => LFLooks.picked(k)), first: P.looks.first, own: [P.skins.length, L.songs().length] }; return out; });
  check('one of three each: a colour, a soundtrack, a celebration, yours and on; nothing else can be taken that way', tr.three.every(t => t.length === 3 && new Set(t).size === 3) && tr.bad.join() === 'false,false' && !tr.before && tr.ok.every(Boolean) && tr.on.join() === tr.three.map(t => t[1]).join() && tr.has && tr.picked && tr.first === 1 && tr.r === true && tr.again === false, tr);
  const draw = await E(() => { const n = {}, basic = LF_CONFIG.looks.kinds.skin.pool; for (let i = 0; i < 300; i++) for (const id of LFLooks.offer('skin', { skins: [], skin: 'classic' })) n[id] = (n[id] || 0) + 1;
    return { n, basic, last: Array.from({ length: 40 }, () => LFLooks.offer('skin', { skins: basic.slice(1), skin: 'red' })[0]) }; });
  check('the three colours are any of the basics, a new draw each time, ones you haven\'t got first', Object.keys(draw.n).sort().join() === [...draw.basic].sort().join() && Object.values(draw.n).every(v => v > 100) && draw.last.every(id => id === draw.basic[0]), draw);
  await E(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.goHome(); });
  // (as if the soundtrack hadn't been chosen: the cases below give the record)
  await E(() => { const P = LFProgress.pro; P.songs = []; P.song = ''; P.look.wins = []; LFProgress.save(); });
  // the first two cases, then their odds
  const two = await E(() => [0, 1].map(() => { const c = LFProgress.grantCase('small'); const g = LFProgress.openCase(c.id || c); return g && g.look; }));
  check('the first two cases give a dance and a record', two[0] && two[0].kind === 'dance' && two[1] && two[1].kind === 'song', two);
  check('won ones are yours and can be put on', await E(([d, s]) => { LFProgress.setCele(d.id); LFProgress.setSong(s.id); return LFProgress.pro.cele === d.id && LFProgress.pro.song === s.id && LFProgress.songs().length === 2; }, two));
  check('they survive a reload', await E(() => { LFProgress.save(); return true; }) && (await page.reload(), await page.waitForFunction(() => window.LFUI && LFUI.looks), await E(([d, s]) => LFProgress.pro.cele === d.id && LFProgress.pro.song === s.id && LFProgress.pro.looks.first === 3 && LFLooks.fresh() === 2, two)));
  // the film: a case with one in it, its picture live, its name said, then in the summary; nothing of it left after
  await E(() => { LF.goHome(); document.querySelectorAll('body > .ov').forEach(e => e.remove()); });
  for (const [kind, id, name] of [['skin', 'red', 'Red'], ['song', 'concrete-veil', 'Phase Shift'], ['card', 'comic', 'Comic Explosion']]) {
    await E(([kind, id]) => { window.DONE = 0; LFUI.H.reveal({ coins: 30, mats: { Na: 2 }, cards: { spear: 3, wall: 2 }, look: { kind, id } }, { title: 'x', tier: 'small' }, () => { window.DONE = 1; }); }, [kind, id]);
    // (the film slows down with the drawing, it never skips: without the graphics chip the first one can take 35 s and more to get here, on a phone 8)
    const up = await page.waitForFunction(k => { const r = document.querySelector('#kitStage .kp-look .lkx'); return !!r && r.classList.contains(k === 'song' ? 'on' : 'live'); }, kind, { timeout: 90000 }).then(() => true, () => false);
    const f = await E(() => { const r = document.querySelector('#kitStage .lkx'), n = document.querySelector('#kitStage .k-look .kst-nm span'); return { live: !!r && r.classList.contains('live'), on: !!r && r.classList.contains('on'), name: n && n.textContent }; });
    if (SHOTS) await sleep(1400);
    await shot(page, 'film-' + kind);
    const sum = await page.waitForFunction(() => document.getElementById('kitLoot').classList.contains('sum'), null, { timeout: 90000 }).then(() => true, () => false); await sleep(700);
    const s = await E(() => { const l = document.querySelector('#kitLoot .loot.look'); return { pic: !!l && !!l.querySelector('.lkx'), text: l && l.querySelector('.q').textContent }; });
    await E(() => document.querySelector('#kit button:not([hidden])').click()); const done = await page.waitForFunction(() => window.DONE === 1, null, { timeout: 9000 }).then(() => true, () => false);
    check(`a ${kind} comes out of the case: shown, named, in the summary, and let go after`, up && f.name === name && (kind === 'song' ? f.on : f.live) && sum && s.pic && s.text === name && done, { f, s, done });
  }
  // the odds, as they are for this player
  const odds = await E(() => { const o = LFUI.looks.odds({ small: 1 }), p = LFProgress.pro; const f = p.looks.first; p.looks.first = 1; const sure = LFUI.looks.odds({ small: 2 }), over = LFUI.looks.odds({ small: 3 }); p.looks.first = f; const keep = JSON.stringify([p.skins, p.songs, p.looks]); LFLooks.all(p); const none = LFUI.looks.odds({ small: 1 }); [p.skins, p.songs, p.looks] = JSON.parse(keep); return { o, sure, over, none }; });
  check('the odds say what is true for you: certain at first, then the chance, and nothing once you have them all', odds.o.small === .2 && odds.sure.small === 1 && odds.over.small === .2 && odds.none === null, odds);
  await page.context().close();
}

console.log('page errors:', errors.length ? errors : 'none');
check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
