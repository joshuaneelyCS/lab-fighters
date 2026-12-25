// Headless checks for the sounds the owner picked out of the ones made with ElevenLabs (js/sounds.js, tools/sfx/README.md): each decodes, is loud
// enough and ends quietly; each has a place in the game that asks for it; the real moments play theirs; the ones the owner turned down stay
// silent; a match's are ready as it starts and none of them before (the phone's memory). Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path'; import os from 'os'; import fs from 'fs';

const require = createRequire(import.meta.url), ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 40, Cl: 40, Si: 20, O: 40, H: 40, F: 20, C: 40, Ag: 20, Li: 10 }, lvl: { spear: 1, wall: 1 }, own: { spear: 1, wall: 1 }, bp: { spear: 1, wall: 1 } };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(ob => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })); } }, DONE);
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href);
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });

await page.evaluate(() => { Object.assign(window, LF.moments()); });

// ---------- the sounds themselves ----------
const ids = await page.evaluate(() => Object.keys(LFSounds));
const made = await page.evaluate(async () => {
  const o = {};
  for (const [k, S] of Object.entries(LFSounds)) {
    const b = atob(S.src.slice(S.src.indexOf(',') + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const a = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(u.buffer), d = a.getChannelData(0); let pk = 0, tail = 0;
    for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); for (let i = d.length - 220; i < d.length; i++) tail = Math.max(tail, Math.abs(d[i]));
    o[k] = { ch: a.numberOfChannels, dur: +a.duration.toFixed(2), pk: +pk.toFixed(2), tail: +tail.toFixed(3) };
  }
  return o;
});
const poor = Object.entries(made).filter(([, v]) => !(v.ch === 1 && v.pk > 0.1 && v.pk <= 1.05 && v.tail < 0.03 && v.dur > 0.04 && v.dur < 4));
check(`all ${ids.length} picked sounds decode: one channel, loud enough, ending in silence`, ids.length > 50 && !poor.length, poor.length ? Object.fromEntries(poor) : '');

// ---------- each has its place ----------
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), js = ['js/present.js', ...fs.readdirSync(path.join(ROOT, 'js/ui')).map(f => 'js/ui/' + f)].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
const rec = eval('(' + src.match(/const SFXREC = (\{[\s\S]*?\});/)[1] + ')'), asked = n => new RegExp(`sfx\\([^;\\n]{0,40}'${n}'`).test(src.replace(/const SFXREC = [\s\S]*?\};/, '') + js);
const orphan = ids.filter(id => !asked(id) && !Object.entries(rec).some(([n, v]) => v === id && asked(n)));
check('every one of them is asked for somewhere in the game', !orphan.length, orphan);
const lost = Object.entries(rec).filter(([, v]) => !ids.includes(v)).map(([n]) => n);
check('...and no name leads to a sound that isn\'t there', !lost.length, lost);

// ---------- ready when wanted, not before ----------
await page.mouse.click(195, 430); await sleep(1200);   // sound starts
const early = await page.evaluate(() => Object.keys(LFSounds).filter(k => SMP[k].buf));
check('on Home none of them has been unpacked yet', !early.length, early);
const n = () => page.evaluate(() => Object.fromEntries(Object.entries(SMP).map(([k, S]) => [k, S.n])));
const during = async (f, ms = 250) => { const a = await n(); await page.evaluate(f); await sleep(ms); const b = await n(); return Object.keys(b).filter(k => b[k] !== a[k]); };
check('the first time one is wanted it still plays, as soon as it is unpacked', (await during(() => sfx('pxReward', 0), 500)).join() === 'reward-pop');
await page.evaluate(() => { LF.prog.practice(); }); await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 20000 });
await page.waitForFunction(() => Object.keys(LFSounds).filter(k => LFSounds[k].match).every(k => SMP[k].buf), null, { timeout: 20000 }).catch(() => {});
const late = await page.evaluate(() => Object.keys(LFSounds).filter(k => LFSounds[k].match && !SMP[k].buf));
check('a match begins with all of its own unpacked', !late.length, late);
await page.evaluate(() => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }); await sleep(300);

// ---------- the real moments ----------
const plays = async (name, want, f) => { const got = (await during(f)).filter(k => ids.includes(k)).sort().join(); check(`${name}: ${want || 'silent'}`, got === want, got); };
await plays('a battery or cannon knocked over', 'knock-over', () => fxKnock(200, 400, false));
await sleep(80); await plays('a mirror knocked over', 'mirror-hit', () => fxKnock(200, 400, true));
await plays('a bomb out of bounce', 'bomb-dud', () => fxSpent(200, 400));
await plays('a mirror set down', 'mirror-deploy', () => fxMirrorUp(200, 400, 'p'));
await plays('a water bear set down', 'bear-deploy', () => fxBear(200, 400, 'p'));
await plays('...hit', 'bear-hit', () => fxBearHit(200, 400, 10, null, false));
await plays('...gone', 'bear-gone', () => fxBearGone(200, 400, 2, null));
await plays('water ionized', 'water-ionize', () => fxIonize([], 200, 400));
await plays('a battery set down', 'battery-deploy', () => fxCell(200, 400, 'p'));
await plays('a croaker set down', 'frog-deploy', () => fxFrog(200, 400, 'p'));
await plays('...its tongue out', 'frog-tongue', () => fxLick());
await plays('...a snatch', 'frog-snatch', () => fxSnatch(200, 400));
await plays('...stuck fast', 'frog-stick', () => fxStick(200, 400));
await plays('...springing', 'frog-spring', () => fxSpring());
await plays('...too full', 'frog-burst', () => fxFrogGone(200, 400, 1, null));
await plays('...squashed', 'frog-squashed', () => fxFrogGone(200, 400, 0, null));
await plays('an 8 Ball set down', 'ball8-deploy', () => fxWell(200, 400, 'p'));
await plays('...imploding', 'ball8-implode', () => fxWellGone(200, 400, 'out', null));
await plays('...fizzling', 'ball8-fizzle', () => fxWellGone(200, 400, 'fizzle', null));
await plays('a thrown crawler or bear landing', 'thrown-landing', () => fxLand(200, 400));
await plays('a slime brought up', 'slime-summon', () => fxStage(200, 400, 'p', 'slime'));
await plays('...let go', 'slime-roll', () => fxShot(200, 400, 'p', 0, -1, 'slime'));
await plays('...eating', 'slime-eat', () => fxSlurp(200, 400, 1));
await plays('...broken', 'slime-splat', () => fxSplat(200, 400));
await plays('a star burnt up by a laser', 'laser-burn', () => fxVapor(200, 400, 'shot', null));
await plays('a beam off a mirror, the owner said no', '', () => beamFx('p', [[200, 500, 200, 300], [200, 300, 260, 500]], null));
await plays('a crawler charged up, the owner said no', '', () => fxCharged(200, 400, 'p'));
await plays('a crawler shorting out, the owner said no', '', () => fxShort(200, 400, 'Short circuit!'));
await plays('a crawler burnt up, the owner said no', '', () => fxVapor(200, 400, 'crawler', null));
await plays('a rubber hand snapping, the owner said no', '', () => fxSnap(200, 400));
await plays('"Set up!" and "Go!", the owner said no', '', () => { goFx(); });
for (const [name, want] of [['victory', ''], ['defeat', ''], ['draw', ''], ['thud', 'defeat-thud'], ['reward', 'reward-pop'], ['toBattle', 'into-arena']]) await plays(`the results' ${name}`, want, `LFPresent.cue('${name}', {you: true, i: 2})`);
for (const [name, want] of [['forgeHit', ''], ['forgeSlam', ''], ['kitCharge', ''], ['cxShut', ''], ['locked', ''], ['deny', ''], ['claim', ''], ['kitOut', ''], ['promo', 'level-up'], ['bad', 'not-allowed']]) { await sleep(80); const got = (await during(`sfx('${name}', 0)`, 450)).filter(k => ids.includes(k)).join(); check(`sfx('${name}'): ${want || 'silent'}`, got === want, got); }

// ---------- how they are played ----------
const twice = await page.evaluate(() => { const a = SMP['bear-hit'].n; sfx('bear-hit'); sfx('bear-hit'); return SMP['bear-hit'].n - a; });
check('two effects for one thing in the same moment sound once', twice === 1, twice);
await page.evaluate(() => { smpLoad(SMP['chemx-pour']); smpLoad(SMP['reward-count']); }); await page.waitForFunction(() => SMP['chemx-pour'].buf && SMP['reward-count'].buf);
const cut = await page.evaluate(async () => { const t = performance.now(); sfx('cxPour', 0.8); const s = SMP['chemx-pour'].last.s; await new Promise(r => s.addEventListener('ended', r)); return { s: (performance.now() - t) / 1000, full: SMP['chemx-pour'].buf.duration }; });
check('Chemical X pours for as long as it pours, then stops', cut.full > 2 && cut.s > 0.6 && cut.s < 1.6, cut);
const up = await page.evaluate(async () => { const r = []; for (const k of [0, 0.5, 1]) { sfx('kitCount', k); r.push(+SMP['reward-count'].last.s.playbackRate.value.toFixed(2)); await new Promise(q => setTimeout(q, 90)); } return r; });
check('a number counting up rises in pitch', up[0] === 1 && up[1] > up[0] && up[2] > up[1], up);
const off = await page.evaluate(() => { const a = Object.values(SMP).reduce((m, S) => m + S.n, 0); const was = mute(true); sfx('bear-hit'); sfx('bad'); mute(was); return Object.values(SMP).reduce((m, S) => m + S.n, 0) - a; });
check('with sound turned off, none of them plays', off === 0, off);

check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
