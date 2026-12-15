// Drives the animation lab (animation-lab/index.html, the developers' page for the character rig) in a headless browser: it loads with
// the game's own robot and clips, plays, scrubs, shows what it should, takes hold of a hand with the mouse, warns of a bad pose,
// keeps and gives back poses, and makes a clip of them. Usage: node tests/animation-lab.test.mjs
import { createRequire } from 'module'; import { pathToFileURL, fileURLToPath } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..');
const { chromium } = (() => { for (const p of [process.env.PLAYWRIGHT_CORE, path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'), path.join(HERE, '../../umigo-2.0/node_modules/playwright-core'), 'playwright-core'].filter(Boolean)) { try { return require(p); } catch (e) { } } console.error('playwright-core not found: npm install playwright-core, or set PLAYWRIGHT_CORE'); process.exit(1); })();
const CACHE = path.join(os.homedir(), 'Library/Caches/ms-playwright');
const EXE = process.env.CHROME || (fs.existsSync(CACHE) ? fs.readdirSync(CACHE).filter(d => d.startsWith('chromium_headless_shell-')).map(d => path.join(CACHE, d, 'chrome-headless-shell-mac-arm64/chrome-headless-shell')).find(p => fs.existsSync(p)) : undefined);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE }), page = await browser.newPage({ viewport: { width: 1360, height: 860 } }), errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
const open = async hash => { await page.goto('about:blank'); await page.goto(pathToFileURL(path.join(ROOT, 'animation-lab/index.html')).href + '?av' + hash); await page.waitForFunction(() => window.LAB && LAB.ready, null, { timeout: 20000 }); await page.waitForTimeout(300); };
const ev = (f, a) => page.evaluate(f, a), lit = () => ev(() => { const g = document.getElementById('gl'), c = document.createElement('canvas'); c.width = 120; c.height = 120; const x = c.getContext('2d'); return new Promise(r => requestAnimationFrame(() => { LAB.redraw(); x.drawImage(g, 0, 0, 120, 120); const d = x.getImageData(0, 0, 120, 120).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 200) n++; r(n); })); });

// ---------- it opens, and plays ----------
await open('#flex');
check('it opens on the clip its address names, with the robot drawn', await ev(() => LAB.state.id) === 'flex' && await lit() > 1500, await lit());
check('every clip of the game is listed', await ev(() => new Set([...document.querySelectorAll('#clips .item')].map(b => b.firstChild.textContent)).size >= LFAnim.list().length - 2), await ev(() => document.querySelectorAll('#clips .item').length));
{
  const a = await ev(() => LAB.state.t); await page.waitForTimeout(400); const b = await ev(() => LAB.state.t); check('it plays', b > a + 0.2, [a, b]);
  await page.keyboard.press('Space'); const c = await ev(() => LAB.state.t); await page.waitForTimeout(200); check('Space stops it, the arrows step a frame', await ev(() => LAB.state.t) === c && await (async () => { await page.keyboard.press('ArrowRight'); return Math.abs(await ev(() => LAB.state.t) - c - 1 / 60) < 1e-6; })());
  await page.click('[data-s="0.1"]'); await page.keyboard.press('Space'); const d = await ev(() => LAB.state.t); await page.waitForTimeout(500); const e = await ev(() => LAB.state.t); check('...slow motion is slow', e - d > 0.01 && e - d < 0.12, e - d); await page.click('[data-s="1"]');
  const L = await page.locator('#line').boundingBox(); await page.mouse.click(L.x + 8 + (L.width - 16) / 2, L.y + 30); check('the timeline takes it to the moment pressed', Math.abs(await ev(() => LAB.state.t) - await ev(() => LFAnim.len('flex') / 2)) < 0.05 && await ev(() => !LAB.state.playing));
}

// ---------- what it shows ----------
{
  const ink = () => ev(() => { LAB.redraw(); const c = document.getElementById('over'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; }), got = {};
  await ev(() => { for (const k in LAB.state.show) if (typeof LAB.state.show[k] === 'boolean' && k !== 'follow') LAB.state.show[k] = false; LAB.state.sel = ''; }); const none = await ink();
  for (const k of ['skeleton', 'axes', 'proxies', 'balance', 'trails', 'handles', 'floor']) { await ev(k => { LAB.state.show[k] = true; }, k); got[k] = await ink() - none; await ev(k => { LAB.state.show[k] = false; }, k); }
  await ev(() => { LAB.state.show.limits = true; LAB.state.sel = 'foreR'; }); got.limits = await ink() - none; await ev(() => { LAB.state.show.limits = false; }); got.pivot = await ink() - none;
  check('skeleton, pivots and axes, limits, the simplified body, its weight, the arcs, the handles and the floor each show when asked for', Object.values(got).every(v => v > 60) && got.limits > got.pivot + 200, got);
  const on = await lit(); await ev(() => { LAB.state.show.mesh = 'off'; }); await ev(() => LAB.redraw()); const off = await ev(() => document.getElementById('gl').style.visibility); await ev(() => { LAB.state.show.mesh = 'ghost'; LAB.redraw(); }); check('the body can be solid, see-through or off', on > 1500 && off === 'hidden' && await ev(() => +document.getElementById('gl').style.opacity < 0.6)); await ev(() => { Object.assign(LAB.state.show, { mesh: 'solid', skeleton: true, handles: true, limits: true }); });
  const seen = []; for (const v of ['front', 'back', 'left', 'top', 'low', 'match', 'four', 'free']) { await ev(v => { LAB.tab('show'); }, v); await page.click(`[data-view="${v}"]`); await ev(() => LAB.redraw()); seen.push((await ev(() => { const a = LAB.where(LAB.solved().hand.L.at), b = LAB.where(LAB.solved().hand.R.at); return [a[0] - b[0], a[1] - b[1]].map(Math.round); })).join()); }
  check('it can be looked at from the front, back, sides, above, below, as in a match, and all at once', new Set(seen).size >= 7, seen);
}

// ---------- taking hold of it ----------
{
  await ev(() => { LAB.state.cam = { az: 0, el: 0.05, h: 72, at: [0, 0, 24] }; LAB.go('idle', 1); LAB.state.playing = false; LAB.tab('show'); LAB.redraw(); });
  const box = await page.locator('#over').boundingBox(), at = async () => { const p = await ev(() => LAB.where(LFEdit.handle('handL').at(LAB.solved()))); return [box.x + p[0], box.y + p[1]]; }, a = await at(), was = await ev(() => LAB.solved().hand.L.at);
  await page.mouse.move(...a); await page.mouse.down(); await page.mouse.move(a[0] + 30, a[1] - 60, { steps: 4 }); await page.mouse.move(a[0] + 50, a[1] - 110, { steps: 4 }); await page.mouse.up(); const b = await at(), now = await ev(() => LAB.solved().hand.L.at);
  check('a hand dragged with the mouse goes where it is dragged, the arm after it', Math.hypot(b[0] - a[0] - 50, b[1] - a[1] + 110) < 12 && now[2] > was[2] + 5, { to: [50, -110], went: [b[0] - a[0], b[1] - a[1]].map(Math.round) });
  check('...the clip waits while it is posed, and that joint is the one picked', await ev(() => !!LAB.state.pose && !LAB.state.playing && LAB.state.sel === 'handL' && LAB.state.tab === 'joint'));
  await page.keyboard.press('z'); check('...and can be undone', await ev(w => LFRig.M.len(LFRig.M.sub(LAB.solved().hand.L.at, w)) < 0.05, was));
  // sliders
  await ev(() => LAB.select('foreR')); const s = page.locator('[data-dof="elbow bend"] input[type=number]'); await s.fill('70'); await s.press('Enter'); await page.waitForTimeout(60);
  check('a joint\'s slider turns it: 70 is 70°', Math.abs(await ev(() => LFEdit.angles(LAB.solved()).foreR.bend) - 70) < 1.5, await ev(() => LFEdit.angles(LAB.solved()).foreR.bend));
  await page.click('[data-joint="head"]'); check('joints can be picked from the list', await ev(() => LAB.state.sel) === 'head');
}

// ---------- what is wrong ----------
{
  await ev(() => LAB.edit(LFAnim.pose('stand'))); await page.waitForTimeout(200); check('a good pose has no warnings', await ev(() => document.getElementById('warn').children.length) === 0);
  await ev(() => { LAB.drag('handR', [-3, -2, 38]); LAB.tab('check'); }); await page.waitForTimeout(250); const w = await ev(() => document.getElementById('warn').innerText);
  check('a hand dragged into the helmet is warned of, and kept out', /inside the body/.test(w) && await ev(() => LFRig.M.len(LFRig.M.sub(LAB.solved().hand.R.at, LFRig.place(LAB.solved(), 'head', LFRig.HEAD.c))) > LFRig.HEAD.r + 1), w.replace(/\n/g, ' / '));
  await ev(() => LAB.edit(LFAnim.pose({ like: 'stand', head: { turn: 130 } }))); await page.waitForTimeout(250); check('...a head turned past its neck\'s limit too', /head.*turn/.test(await ev(() => document.getElementById('warn').innerText)));
  await ev(() => { LAB.go('gangnam'); LAB.tab('check'); }); await page.waitForTimeout(400); const n = await page.locator('#t-check .iss').count(); if (n) await page.locator('#t-check .iss').last().click(); check('a whole clip is looked over, and each trouble leads to its moment', n > 0 && await ev(() => !LAB.state.playing && LAB.state.t > 0), n);
}

// ---------- keeping poses, and a clip made of them ----------
{
  await ev(() => { LAB.edit(LFAnim.pose({ like: 'stand', right: 'up' })); LAB.tab('pose'); }); await page.fill('#poseName', 'test pose'); await page.click('#poseSave'); await open('#idle'); await ev(() => LAB.tab('pose'));
  await page.click('[data-pose="test pose"]'); check('a pose saved by name is there the next time, and comes back as it was', await ev(() => Math.abs(LAB.pose().ru - LFAnim.SPOTS.up.at[2]) < 1e-6));
  await page.fill('#poseText', "{like: 'stand', torso: {bend: 12}, left: 'hip'}"); await page.click('#poseUse'); check('a pose can be pasted as it is written in a clip', await ev(() => Math.abs(LAB.pose().cb * 180 / Math.PI - 12) < 0.01 && Math.abs(LAB.pose().lo - LFAnim.SPOTS.hip.at[0]) < 1e-6));
  await ev(() => LAB.tab('keys')); await page.click('#keyAdd'); await ev(() => { LAB.edit(LFAnim.pose({ like: 'stand', both: 'vee' })); }); await page.click('#keyAdd'); const text = await ev(() => document.getElementById('draftText').value);
  check('poses added as keys make a clip, written out ready for js/moves.js', /clip\('newmove'/.test(text) && await ev(t => { const id = LFAnim.clip; let d = null; new Function('clip', t)((i, x) => { d = x; return id('lab-test', x); }); return d.keys.length === 2 && LFAnim.sample('lab-test', 0.3).lu > 32; }, text), text.slice(0, 90));
  await page.click('#keyPlay'); await page.waitForTimeout(300); check('...and it plays', await ev(() => LAB.state.draft && LAB.state.playing && LAB.state.t > 0));
  await ev(() => { LAB.go('flex', 2); document.getElementById('into').value = 'wiggle'; document.getElementById('go').click(); }); await page.waitForTimeout(800); check('one clip can be tried blending into another', await ev(() => !!LAB.state.trans && LAB.state.trans.gone && LAB.state.trans.p.clip === 'wiggle'));
  await ev(() => localStorage.removeItem('lf-animation-lab'));
}
check('nothing went wrong in the page', !errors.length, errors.slice(0, 4));
check('it is not part of the game: no player\'s page names it', !/animation-lab/.test(['js/avatar.js', 'js/present.js', 'js/config.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('')) && !fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').includes('animation-lab/index'));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
