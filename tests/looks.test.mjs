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
  for (const f of ['js/config.js', 'js/core/labs.js', 'js/core/level.js', 'js/balance.js', 'js/core/rarity.js', 'js/core/rating.js', 'js/core/cosmetics.js', 'js/core/looks.js', 'js/core/pass.js', 'js/core/save.js', 'js/core/inventory.js', 'js/core/milestones.js', 'js/core/rewards.js', 'js/core/gifts.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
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
  check('a damaged record hands nothing out', K.left(clean({ tutorial: true, looks: { own: ['dance:nope', 'skin:red', 7, 'card:concrete'], fresh: ['dance:wave', {}], first: 99, tip: 'skin:red' } })).length === total);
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
  const page = await open('?av&a3&station=1'), E = (f, a) => page.evaluate(f, a);
  check('a new save wears the first of each', await E(() => { const p = LFProgress.pro; return p.skin === 'classic' && p.cele === 'flex' && LFProgress.songs().join() === 'bass-house' && LFCine.worn().join() === 'showoff' && LFCine.lock('punk') === 'case'; }));
  check('what is locked can\'t be put on', await E(() => { const L = LFProgress; L.setSkin('red'); L.setCele('wave'); L.setLook('card', 'comic'); L.setLook('entrance', 'flex'); L.setSong('bass-battle'); L.setLook('wins', ['punk']); const p = L.pro; return p.skin === 'classic' && p.cele === 'flex' && !p.look.card && !p.look.entrance && !p.song && LFCine.worn().join() === 'showoff'; }), await E(() => { const p = LFProgress.pro; return { skin: p.skin, cele: p.cele, look: p.look, song: p.song, worn: LFCine.worn() }; }));
  // training's last chest
  const tr = await E(() => { LF.ob.step = 'done'; const r = LFProgress.finishTutorial(), again = LFProgress.finishTutorial(); LFProgress.takeWelcome(); return { r, again: !!again, skins: LFProgress.pro.skins, tip: LFProgress.pro.looks.tip, first: LFProgress.pro.looks.first }; });
  check('finishing training gives a colour, once', tr.r && tr.r.look.kind === 'skin' && !tr.again && tr.skins.join() === tr.r.look.id && tr.tip === 'skin:' + tr.r.look.id && tr.first === 1, tr);
  const draw = await E(() => { const n = {}, basic = LF_CONFIG.looks.kinds.skin.pool; for (let i = 0; i < 300; i++) { const l = LFLooks.present({ skins: [], skin: 'classic' }); n[l.id] = (n[l.id] || 0) + 1; }
    const own = [...new Set(Array.from({ length: 100 }, () => LFLooks.present({ skins: basic.slice(1), skin: 'red' }).id))], all = [...new Set(Array.from({ length: 100 }, () => LFLooks.present({ skins: basic, skin: 'red' }).id))]; return { n, basic, own, all }; });
  check('Dr. Sky\'s present is any of the basic colours, a new draw each time: one you haven\'t got, or else one you aren\'t wearing', Object.keys(draw.n).sort().join() === [...draw.basic].sort().join() && Object.values(draw.n).every(v => v > 25) && draw.own.join() === draw.basic[0] && draw.all.length === draw.basic.length - 1 && !draw.all.includes('red'), draw);
  await E(() => { LFProgress.pro.looks.tip = ''; document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.goHome(); });
  // the first two cases, then their odds
  const two = await E(() => [0, 1].map(() => { const c = LFProgress.grantCase('small'); const g = LFProgress.openCase(c.id || c); return g && g.look; }));
  check('the first two cases give a dance and a record', two[0] && two[0].kind === 'dance' && two[1] && two[1].kind === 'song', two);
  check('won ones are yours and can be put on', await E(([d, s]) => { LFProgress.setCele(d.id); LFProgress.setSong(s.id); return LFProgress.pro.cele === d.id && LFProgress.pro.song === s.id && LFProgress.songs().length === 2; }, two));
  check('they survive a reload', await E(() => { LFProgress.save(); return true; }) && (await page.reload(), await page.waitForFunction(() => window.LFUI && LFUI.looks), await E(([d, s]) => LFProgress.pro.cele === d.id && LFProgress.pro.song === s.id && LFProgress.pro.looks.first === 3 && LFLooks.fresh() === 3, two)));
  // the film: a case with one in it, its picture live, its name said, then in the summary; nothing of it left after
  await E(() => { LFProgress.pro.looks.tip = ''; LF.goHome(); document.querySelectorAll('body > .ov').forEach(e => e.remove()); });
  for (const [kind, id, name] of [['skin', 'red', 'Red'], ['song', 'concrete-veil', 'Antivenom'], ['card', 'comic', 'Comic Explosion']]) {
    await E(([kind, id]) => { window.DONE = 0; LFUI.H.reveal({ coins: 30, mats: { Na: 2 }, cards: { spear: 3, wall: 2 }, look: { kind, id } }, { title: 'x', tier: 'small' }, () => { window.DONE = 1; }); }, [kind, id]);
    const up = await page.waitForSelector('#kitStage .kp-look .lkx', { timeout: 25000 }).then(() => true, () => false); await sleep(1400);
    const f = await E(() => { const r = document.querySelector('#kitStage .lkx'), n = document.querySelector('#kitStage .k-look .kst-nm span'); return { live: !!r && r.classList.contains('live'), on: !!r && r.classList.contains('on'), name: n && n.textContent }; });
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

// ---------- 3. the first one, put on ----------
{
  const page = await open('?av&station=1'), E = (f, a) => page.evaluate(f, a);
  await E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.goHome(); });
  const is = (id, ms = 25000) => page.waitForFunction(id => { const n = LFUI.guide.now; return id ? n && n.id === id : !n; }, id, { timeout: ms }).then(() => true, () => false);
  const tap = async sel => { for (let i = 0; i < 12; i++) { const at = await E(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel); if (at) await page.touchscreen.tap(...at); await sleep(450); if (await E(s => { const n = LFUI.guide.now; return !n || n.at !== s; }, sel)) return true; } return false; };
  check('back on Home after training, she says you won something', await is('arm') && /new colour/.test(await E(() => LFUI.guide.now.say)), await E(() => LFUI.guide.now));
  await shot(page, 'lesson-arm');
  await page.touchscreen.tap(196, 690); await sleep(300); await page.touchscreen.tap(40, 800); await sleep(500);
  check('nothing else on Home answers meanwhile', await E(() => LF.scr === 'home' && !document.getElementById('mm') && !document.querySelector('.sh')));
  await tap('#stArm');
  const won = await E(() => LFProgress.pro.looks.tip.split(':')[1]);
  check('then Customize opens on it, marked New!', await is('wear') && await E(id => !!document.querySelector(`.st-it[data-id="${id}"] .st-nw`), won));
  await shot(page, 'lesson-wear');
  await tap(`.st-it[data-id="${won}"]`);
  check('it goes on, and she says cases hold more', await is('worn') && await E(id => LFProgress.pro.skin === id && /Cases/.test(LFUI.guide.now.say) && LFUI.guide.now.say.length <= 90, won), await E(() => LFUI.guide.now));
  await tap('.st-done');
  check('Done, and Home is yours', await page.waitForFunction(() => !LFProgress.pro.looks.tip && !document.getElementById('gd') && !LFUI.station.state().open, null, { timeout: 9000 }).then(() => true, () => false));
  // it never comes back
  await E(() => LFProgress.save()); await page.reload(); await page.waitForFunction(() => window.LFUI && LFUI.looks); await sleep(4000);
  check('it is said once', await E(() => !LFUI.guide.now && !LFProgress.pro.looks.tip));
  await page.context().close();
}
console.log('page errors:', errors.length ? errors : 'none');
check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
