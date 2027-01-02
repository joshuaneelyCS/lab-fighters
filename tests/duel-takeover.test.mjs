// Headless checks for a duel taken over (index.html, "the match never stops for someone who leaves"): two phones without a server, each
// one's words handed to the other by this test. For every construct, on both sides and at several moments of what it does, the host is
// put away: the guest's phone runs the duel on from the board on its own screen, with the same things on it at the same health, nothing
// in it broken, and to its end; and the first phone, back, shows that duel as it is by then. No online server needed.
// Usage: node tests/duel-takeover.test.mjs [part/parts, such as 1/3] [construct]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const [part, parts] = /^\d+\/\d+$/.test(process.argv[2] || '') ? process.argv[2].split('/').map(Number) : [1, 1], only = process.argv.slice(2).find(a => /^[a-z]+$/.test(a));

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const errors = [];
async function phone(name, h) {
  const context = await browser.newContext({ viewport: { width: 390, height: h }, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(() => localStorage.setItem('lf.online.url', 'ws://127.0.0.1:9/ws'));
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(name + ': ' + e.message + ' ' + String(e.stack).split('\n')[1]));
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro, null, { polling: 'raf', timeout: 60000 });
  await page.evaluate(me => {
    LF.manual(true); LF.bot(false);
    const T = window.T = { said: {} };
    // the two of them in a duel, this phone hosting it or not
    T.start = role => {
      T.said = {};
      Object.assign(LF.net, { room: { mid: 'm', away: false, over: false, peers: () => [], presence: p => { Object.assign(T.said, p); return Promise.resolve(); }, now() {}, linger() {}, close() {} }, up: true, me, vs: me === 'a' ? 'b' : 'a', mode: 'friend', role, r: 1, ho: 0, tk: true, solo: false,
        foeLf: { tk: 1 }, foe: 'Them', since: performance.now(), out: [], was: [], nos: [], evs: [], eseq: 0, seen: 0, ack: 0, cseq: 0, noAt: 0, lastG: null, fresh: false, nw: false, foeNw: false, back: 0, fed: null, myc: null, foeInk: [], home: true, lastHost: performance.now() });
      LF.reset(7); LF.G.phase = 'play'; LF.G.gate = 0;
      LF.duel.KINDS.forEach((k, i) => { const top = LF.CARDS[k].cd ? 0 : 0; LF.G.p.lv[k] = Math.max(LF.G.p.lv[k] || 1, 1); LF.G.b.lv[k] = Math.max(LF.G.b.lv[k] || 1, 1); });
    };
    T.word = () => { if (LF.net.role === 'host') LF.duel.snap(); else LF.duel.say(); return JSON.parse(JSON.stringify(T.said.g || null)); };
    T.hear = g => { if (g) LF.duel.hear(g, { tk: 1 }); };
    // every number on the board that isn't one
    T.bad = () => {
      const out = [], seen = new Set(), walk = (v, at, d) => {
        if (out.length > 6 || d > 6) return;
        if (typeof v === 'number') { if (Number.isNaN(v)) out.push(at); return; }
        if (!v || typeof v !== 'object' || ArrayBuffer.isView(v) || seen.has(v) || v.nodeType) return; seen.add(v);
        for (const k in v) walk(v[k], at + '.' + k, d + 1);
      };
      for (const k of ['p', 'b', 'shots', 'crawlers', 'hands', 'lasers', 'mirrors', 'bears', 'cells', 'frogs', 'octos', 'rifts', 'wells', 'fungi', 'bags', 'dups', 'elys', 'discos', 'puffs', 'blazes', 'acids', 'puds']) walk(LF.G[k], k, 0);
      return out;
    };
    // what stands and flies: [card, whose, where, health as a share of the whole, the whole]
    T.list = () => LF.things().map(([k, o]) => { const m = o.max || 1; return [k, o.own, Math.round(o.x1 != null ? (o.x1 + o.x2) / 2 : o.x), Math.round(o.y / LF.H * 1000), +(o.hpf != null ? o.hpf : o.hp / m).toFixed(3), Math.round(m)]; }).sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1]) || a[2] - b[2] || a[3] - b[3]);
  }, name);
  return page;
}
const [A, B] = await Promise.all([phone('a', 844), phone('b', 700)]);
// time passes on both, word by word, as over a connection
async function run(secs, H, Q) {
  for (let t = 0; t < secs - 1e-6; t += 0.1) {
    const g = await H.evaluate(() => { LF.step(0.1); return T.word(); });
    const back = await Q.evaluate(g => { T.hear(g); LF.step(0.1); return T.word(); }, g);
    await H.evaluate(g => T.hear(g), back);
  }
}

// what each side does: [construct, what is done with it, seconds till the takeover...]. y: 0 the far end, 1 your own; every scene runs for each side
const W = 390, at = { mid: 0.5 };
const SCENES = [
  ['spear', s => [['shoot', s, .3]], [.3, .9]],
  ['ball', s => [['ball', s, .4, .5]], [.4, 1.2]],
  ['slime', s => [['put', s, 'slime', .5], ['throw', s], ['put', o(s), 'wall', .5]], [.6, 1.6]],
  ['crayon', s => [['put', s, 'crayon', .5], ['throw', s]], [.6, 1.4]],
  ['bunny', s => [['put', s, 'bunny', .5], ['throw', s]], [.5, 1.3]],
  ['arc', s => [['put', o(s), 'wall', .5], ['put', o(s), 'crawler', .7], ['put', s, 'arc', .5], ['throw', s]], [.2, .5, 1.2]],
  ['bulb', s => [['put', s, 'bulb', .8], ['throw', s]], [.3, 1.2, 2.4]],   // small, half grown, nearly full
  ['brick', s => [['put', s, 'brick', .5], ['wait', .8], ['shoot', o(s), .46], ['wait', .8], ['shoot', o(s), .46]], [.2, 1.5]],   // whole or hurt, and with a brick gone
  ['piranha', s => [['put', o(s), 'mirror', .3], ['put', s, 'piranha', .5], ['throw', s]], [.3, 1.4]],   // whole, and with a part of it stopped
  ['plasma', s => [['put', s, 'plasma', .35], ['wait', .6], ['put', s, 'plasma', .62], ['wait', .6], ['shoot', o(s), .5]], [.1, 1.5]],   // two with arcs between them
  ['springtail', s => [['put', s, 'fungus', .5], ['wait', 2], ['put', s, 'springtail', .5], ['throw', s]], [.5, 1.2]],
  ['wall', s => [['put', s, 'wall', .5], ['wait', .8], ['shoot', o(s), .5]], [.2, 1.5]],
  ['tree', s => [['put', s, 'tree', .5]], [.5, 4]],
  ['mirror', s => [['put', s, 'mirror', .5]], [.5]],
  ['disco', s => [['put', s, 'disco', .5], ['put', o(s), 'laser', .5], ['wait', 1], ['aim', o(s)]], [.5, 3.5]],
  ['battery', s => [['put', s, 'battery', .5], ['put', s, 'crawler', .5, .7]], [.5, 2]],
  ['laser', s => [['put', s, 'laser', .5], ['wait', 1], ['aim', s]], [.5, 2.6, 3.4]],
  ['hand', s => [['put', s, 'hand', .4], ['wait', .8], ['ball', o(s), .4]], [.3, 1.2, 1.7]],
  ['crawler', s => [['put', o(s), 'wall', .5], ['crawl', s, .5]], [.8, 3.5]],
  ['bear', s => [['put', s, 'bear', .5], ['wait', .4], ['send', s]], [.6, 2.5]],
  ['frog', s => [['put', s, 'frog', .5], ['put', o(s), 'wall', .5], ['wait', .6], ['lick', s]], [.2, .5, 1.5]],
  ['octo', s => [['put', o(s), 'wall', .5, .56], ['put', s, 'octo', .5, .6], ['wait', .8], ['arm', s]], [.3, .8, 1.6, 3]],
  ['octo', s => [['put', o(s), 'crawler', .5, .6], ['put', s, 'octo', .5, .6], ['wait', .8], ['arm', s]], [.5, 1.2, 2.2]],
  ['octo', s => [['put', o(s), 'spear', .5, .6], ['put', s, 'octo', .5, .6], ['wait', .8], ['arm', s]], [.8, 1.8]],
  ['rift', s => [['put', o(s), 'wall', .5], ['put', o(s), 'crawler', .5], ['put', s, 'rift', .5], ['wait', .6], ['open', s]], [.5, 2.5, 14]],
  ['well', s => [['put', o(s), 'crawler', .5], ['put', s, 'well', .5], ['wait', .4], ['roll', s]], [.4, 2]],
  ['fungus', s => [['put', s, 'fungus', .5]], [1, 4]],
  ['strider', s => [['put', o(s), 'wall', .5], ['wait', 1.2], ['stride', s, .5]], [.8, 5, 14]],   // running, at the wall, and its spore with its mycelium
  ['puffs', s => [['put', o(s), 'wall', .5], ['put', s, 'puffs', .5], ['wait', 2.4], ['puff', s]], [.3, 1.2, 2.4]],
  ['duplicator', s => [['put', s, 'duplicator', .5, .7], ['wait', .5], ['shoot', s, .5]], [.4, 1]],
  ['elytra', s => [['put', s, 'elytra', .5, .7], ['wait', .5], ['shoot', s, .5]], [.4, 1]]
];
function o(s) { return s === 'p' ? 'b' : 'p'; }
const act = (H, a) => H.evaluate(([what, s, q, fx, fy]) => {
  const C = LF.C, y = f => s === 'p' ? LF.H * f : LF.H * (1 - f), fw = s === 'p' ? -1 : 1;
  LF.G[s].slots = LF.G[s].slots.map(() => null);
  const put = (k, x, yy) => LF.cast(s, k, C.W * x, y(yy));
  if (what === 'put') return !!put(q, fx, fy || (['wall', 'tree', 'brick', 'plasma'].includes(q) ? 0.62 : 0.76));
  if (what === 'shoot') return !!LF.shoot(s, C.W * q, y(0.78));
  if (what === 'ball') return !!LF.ball(s, C.W * q, y(0.78), 0, fw);
  if (what === 'throw') return !!LF.launch(s, 0, fw);
  if (what === 'crawl') return !!LF.crawl(s, C.W * q, y(0.78));
  if (what === 'stride') return !!LF.strider(s, C.W * q, y(0.78));
  if (what === 'aim') return !!LF.aim(s, 0, fw);
  if (what === 'send') return !!LF.send(s, 0, fw);
  if (what === 'lick') return LF.lick ? !!LF.lick(s, 0, fw) : null;
  if (what === 'arm') return !!LF.octoAim(s, 0, fw);
  if (what === 'open') return !!LF.riftAt(s, C.W * 0.5, y(0.38));
  if (what === 'roll') return !!LF.roll(s, 0, fw);
  if (what === 'puff') return !!LF.puffAt(s, C.W * 0.5, y(0.38));
}, a);
const near = (a, b, d) => Math.abs(a - b) <= d;
const all = (only ? SCENES : SCENES.slice().sort((a, b) => b[2].length - a[2].length)).filter((q, i) => only ? q[0] === only : i % parts === part - 1).flatMap(q => ['p', 'b'].flatMap(s => q[2].map(t => [q[0], s, q[1](s), t])));
for (const [k, s, acts, t] of all) {
  const n0 = errors.length, name = `${k}, ${s === 'p' ? 'the host\'s' : 'the guest\'s'}, ${t} s in`;
  try {
    await A.evaluate(() => T.start('host')); await B.evaluate(() => T.start('guest'));
    let done = true;
    for (const a of acts) { if (a[0] === 'wait') await run(a[1], A, B); else if (await act(A, a) === false) { done = false; console.log('     (could not:', JSON.stringify(a) + ')'); } }
    await run(t, A, B);
    // the guest has the host's last word; then the host is gone
    const g = await A.evaluate(() => T.word()); await B.evaluate(g => T.hear(g), g);
    const was = await A.evaluate(() => T.list());
    const got = await B.evaluate(() => { LF.duel.promote('test'); return { list: T.list(), role: LF.net.role, ho: LF.net.ho, bad: T.bad() }; });
    // the same things, on the other side, at the same health (theirs on this phone is the host's own there)
    const flip = got.list.map(q => [q[0], o(q[1]), q[2], 1000 - q[3], q[4], q[5]]).sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1]) || a[2] - b[2] || a[3] - b[3]);
    const same = flip.length === was.length && flip.every((q, i) => { const w = was[i]; return q[0] === w[0] && q[1] === w[1] && near(q[2], w[2], 30) && near(q[4], w[4], 0.03) && near(q[5], w[5], Math.max(2, w[5] * 0.03)); });
    // it plays on: every thing does what it does, and nothing breaks
    const bad = got.bad.concat(await B.evaluate(() => { const bad = []; for (let i = 0; i < 12 && !bad.length; i++) { LF.step(0.25); bad.push(...T.bad()); } return bad; }));
    // the first phone is back: it shows the duel as the other has it now
    const g2 = await B.evaluate(() => T.word());
    const back = await A.evaluate(g => { T.hear(g); return { role: LF.net.role, ho: LF.net.ho, list: T.list() }; }, g2);
    await run(1, B, A);
    const [la, lb] = [await A.evaluate(() => ({ n: T.list().map(q => q[0]).sort().join(), hp: [LF.G.p.hp, LF.G.b.hp], bad: T.bad() })), await B.evaluate(() => ({ n: T.list().map(q => q[0]).sort().join(), hp: [LF.G.p.hp, LF.G.b.hp], bad: T.bad() }))];
    // ...and it can be over from there
    const e = errors.slice(n0);
    const ok = done && same && got.role === 'host' && got.ho === 1 && !bad.length && back.role === 'guest' && back.ho === 1 && near(la.hp[0], lb.hp[1], 1) && near(la.hp[1], lb.hp[0], 1) && la.n === lb.n && !la.bad.length && !lb.bad.length && !e.length;
    check(name, ok, ok ? '' : { was: same ? 'same' : was, now: same ? 'same' : flip, bad, back: [back.role, back.ho], la, lb, e: e.slice(0, 2) });
  } catch (err) { check(name, false, err.message.slice(0, 300)); }
}
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
