// Two phones in a live duel, for the duel tests: no server, no windows. Each one's words are handed to the other by the test, as late as it
// likes (lag, in words of 50 ms), so what a connection does can be tried the same way every time. The first hosts; the second, a shorter
// phone, is the guest. const D = await pair({lag: 2}); await D.start(); await D.act([...]); await D.run(2); ... await D.close()
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
export const other = s => s === 'p' ? 'b' : 'p';

async function phone(browser, me, h, errors, save) {
  const context = await browser.newContext({ viewport: { width: 390, height: h }, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(s => { localStorage.setItem('lf.online.url', 'ws://127.0.0.1:9/ws'); if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify(Object.assign({ sv: 2, rec: { w: 1, l: 0 }, muted: true, name: s.name, pro: { tutorial: true, tutorialPaid: true, looks: { v: 1, first: 9 } } }))); }, save);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(me + ': ' + e.message + ' ' + String(e.stack).split('\n').slice(1, 3).join(' | ')));
  page.on('console', m => { if (m.text().startsWith('kitfx')) errors.push(me + ': ' + m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro, null, { polling: 'raf', timeout: 60000 });
  await page.evaluate(([me, save]) => {
    LF.manual(true); LF.bot(false);
    if (save.deck) { for (const k of save.deck) LF.ob.own[k] = true; LF.ob.deck = save.deck.slice(); LF.ob.spec = save.spec; for (const k in LF.CARDS) if (LF.CARDS[k].form) LF.ob.lvl[k] = LFRarity.fit(k, save.lv); }
    const T = window.T = { said: {} };
    const peers = () => [];
    T.start = role => {            // the two of them in a duel, this phone hosting it or not
      T.said = {}; T.texts = new Set(); T.odd = []; T.at = new WeakMap();
      Object.assign(LF.net, { room: { mid: 'm', away: false, over: false, peers, presence: p => { Object.assign(T.said, p); return Promise.resolve(); }, now() {}, linger() {}, close() {} }, up: true, me, vs: me === 'a' ? 'b' : 'a', mode: 'friend', role, r: 1, ho: 0, tk: true, solo: false,
        foeLf: { tk: 1 }, foe: 'Them', since: performance.now(), out: [], was: [], nos: [], evs: [], eseq: 0, seen: 0, ack: 0, cseq: 0, noAt: 0, lastG: null, fresh: false, nw: false, foeNw: false, back: 0, fed: null, myc: null, foeInk: [], home: true, foeLv: null, foeDeck: null, deckS: null, lag: 0, lastHost: performance.now() });
      LF.reset(7); LF.G.phase = 'play'; LF.G.gate = 0; LF.G.clock = 1e4;
    };
    T.word = () => { if (LF.net.role === 'host') LF.duel.snap(); else LF.duel.say(); return JSON.parse(JSON.stringify(T.said.g || null)); };
    T.hear = g => { if (g) LF.duel.hear(g, { tk: 1 }); };
    T.bad = () => {                // every number on the board that isn't one
      const out = [], seen = new Set(), walk = (v, at, d) => {
        if (out.length > 6 || d > 6) return;
        if (typeof v === 'number') { if (Number.isNaN(v)) out.push(at); return; }
        if (!v || typeof v !== 'object' || ArrayBuffer.isView(v) || seen.has(v) || v.nodeType) return; seen.add(v);
        for (const k in v) walk(v[k], at + '.' + k, d + 1);
      };
      for (const k of ['p', 'b', 'shots', 'crawlers', 'bears', 'traps', 'kfx', 'blazes', 'acids', 'puds', 'rings', 'texts', 'fx', 'bolts']) walk(LF.G[k], k, 0);
      return out;
    };
    const idOf = o => +String(o.id).replace('h', ''), r = v => Math.round(v * 10) / 10;
    // what stands and flies, all of it that both phones should agree on. on: what holds it, or what it holds
    T.list = () => LF.things().filter(([, o]) => LF.net.role === 'host' || Number.isFinite(idOf(o))).map(([k, o]) => ({ k, id: idOf(o), own: o.own, card: o.card || null, lv: o.lv || LF.levelOf(o, k), old: !o.card, nul: LF.isNul(o) ? 1 : 0, st: o.st || (o.staged ? 'staged' : ''),
      x: r(o.x1 != null ? (o.tx != null ? o.tx + (o.x2 - o.x1) / 2 : (o.x1 + o.x2) / 2) : o.tx != null ? o.tx : o.x + (o.ex || 0)), y: r(o.tx != null ? o.ty : o.y + (o.ey || 0)), w: o.x1 != null ? r(o.x2 - o.x1) : 0,
      hp: r(o.hp), max: r(o.max), worn: o.on != null && k === 'elytra' || o.held != null ? 1 : 0, share: o.hpf == null ? null : o.hpf, dmg: o.card && o.el === 'spear' ? r(o.dmg) : 0, vol: o.vol != null ? 1 : 0, part: o.vol != null || o.parts ? o.part : -1, parts: o.parts || 0, grown: r(o.grown || 1), trap: o.trap == null ? -1 : o.trap, on: o.on == null || typeof o.on === 'object' ? -1 : o.on, meals: o.meals || 0, ch: r(o.ch || 0),
      foe: o.wfoe != null ? idOf({ id: o.wfoe }) : LF.net.role === 'host' && o.trap == null && o.foe != null ? idOf({ id: o.foe }) : -1, mom: o.mom && !LF.isNul(o) ? r(o.mom) : 1, shell: r(o.shell || 0), took: r(o.took || 0), wait: o.lt != null && (LF.G.t - o.lt < 1 || o.cn > LF.net.ack) && LF.net.role === 'guest' ? 1 : 0 }));
    // the guest, having just heard the host's word: where it differs from what the host had then (H: how tall that phone's board is)
    T.diff = (list, Hs, loose = 0) => {
      const out = [], C = LF.C, H = LF.H, mine = new Map(T.list().map(q => [q.k + q.id, q])), Y = y => H / 2 - (y - Hs / 2) * (H / 2 - C.base) / (Hs / 2 - C.base);
      for (const q of list) {
        const m = mine.get(q.k + q.id); if (!m) { out.push(`${q.card || q.k} ${q.id} isn't there`); continue; } mine.delete(q.k + q.id);
        const say = (what, a, b) => out.push(`${q.card || q.k}: ${what} ${a} there, ${b} here`), near = (what, d) => { if (!(Math.abs(q[what] - m[what]) <= d)) say(what, q[what], m[what]); };
        if ((q.own === 'p') === (m.own === 'p')) say('own', q.own, m.own);
        for (const w of ['card', 'lv', 'nul', 'trap', 'on', 'meals', 'parts', 'vol']) if (q[w] !== m[w] && !(m.wait && (w === 'vol' || w === 'parts'))) say(w, q[w], m[w]);
        if (q.vol && m.vol && q.part + m.part !== q.parts - 1) say('part', q.part, m.part); if (q.k === 'wall' && q.parts && q.part !== m.part) say('part', q.part, m.part);
        if (m.wait) continue;
        if (q.st !== m.st && !(q.k === 'trap' && q.st === 'gone')) say('st', q.st, m.st);
        if (q.trap < 0 && q.foe !== m.foe) say('foe', q.foe, m.foe);
        if (q.old && m.max) { if (Math.abs(m.hp / m.max - q.hp / q.max) > 0.02) say('health', q.hp / q.max, m.hp / m.max); } else if (m.max) { near('hp', Math.max(1, q.max * 0.011)); near('max', Math.max(1, q.max * 0.011)); } else if (Math.abs(m.share - q.hp / q.max) > 0.011) say('health', q.hp / q.max, m.share); if (q.dmg) near('dmg', Math.max(1, q.dmg * 0.02)); near('w', q.k === 'tree' ? 4 : 0.6); near('grown', 0.11); near('mom', 0.35); near('shell', 0.2); if (q.k === 'wall') near('took', 1); near('ch', 0.11);
        const far = loose || (q.worn ? 18 : q.st === 'fly' ? 40 : q.trap >= 0 ? 60 : q.card === 'thermal_shot' ? 3 : 1.5); if (Math.hypot(q.x - m.x, Y(q.y) - m.y) > far) say('at', [q.x, Math.round(Y(q.y))], [m.x, Math.round(m.y)]);
      }
      for (const m of mine.values()) if (!m.wait) out.push(`${m.card || m.k} ${m.id} is only here`);
      return out;
    };
    // the guest's screen, frame by frame: nothing that moves is ever put back, or somewhere else
    T.watch = () => {
      const G = LF.G;
      for (const q of G.texts) T.texts.add(q.s);
      for (const o of G.shots.concat(G.bears, G.crawlers)) { if (o.el === 'crayon') continue;   // (it scribbles: round and back again is its way)
        const w = T.at.get(o), held = o.trap != null || o.st === 'fly' || o.held != null || o.st === 'gone' || o.dead || o.kind === 'crawler' && o.st !== 'crawl' && o.st !== 'idle', ux = o.vx != null ? o.vx : o.ux || 0, uy = o.vy != null ? o.vy : o.uy || 0, L = Math.hypot(ux, uy) || 1;
        const now = { x: o.x, y: o.y, own: o.own, held, go: !o.staged && o.st !== 'idle', a: Math.atan2(uy, ux) };
        if (w && w.go && now.go && !w.held && !held && w.own === now.own && Math.abs(Math.sin((w.a - now.a) / 2)) < 0.1) {
          const dx = o.x - w.x, dy = o.y - w.y, along = (dx * ux + dy * uy) / L, side = Math.abs(dx * uy - dy * ux) / L;
          if (along < -0.6) T.odd.push(`${o.card || o.el || o.kind} back ${(-along).toFixed(1)} (${LF.G.t.toFixed(2)} ${o.st || ''} ${w.x.toFixed(1)},${w.y.toFixed(1)} to ${o.x.toFixed(1)},${o.y.toFixed(1)})`); if (along > 24) T.odd.push(`${o.card || o.el || o.kind} on ${along.toFixed(1)}`); if (side > 6) T.odd.push(`${o.card || o.el || o.kind} aside ${side.toFixed(1)} (${LF.G.t.toFixed(2)} ${o.id} ${o.mine ? 'mine' : o.own} part ${o.part} born ${(LF.G.t - o.born).toFixed(2)} nul ${o.nul || 0} ${w.x.toFixed(1)},${w.y.toFixed(1)} to ${o.x.toFixed(1)},${o.y.toFixed(1)} v ${ux.toFixed(0)},${uy.toFixed(0)} off ${(o.ex || 0).toFixed(1)},${(o.ey || 0).toFixed(1)})`);
        }
        T.at.set(o, now);
      }
    };
    T.go = secs => { const n = Math.round(secs * 60); for (let i = 0; i < n; i++) { LF.step(1 / 60); T.watch(); } };
    // what a player does, on whichever phone: f: 1 is its own end, .5 the middle
    T.act = (s, [what, , card, x, f, ux = 0]) => {
      const C = LF.C, H = LF.H, y = s === 'p' ? H * f : H * (1 - f), fw = s === 'p' ? -1 : 1, L = Math.hypot(ux, 1); if (what !== 'send' && what !== 'throw' && what !== 'aim') LF.G[s].slots = LF.G[s].slots.map(() => null);
      if (what === 'put') return !!LF.cast(s, card, C.W * x, y);
      if (what === 'throw') return !!(LF.net.role === 'guest' ? LF.netThrow((card || 0) / Math.hypot(card || 0, 1), fw / Math.hypot(card || 0, 1)) : LF.launch(s, (card || 0) / Math.hypot(card || 0, 1), fw / Math.hypot(card || 0, 1)));
      if (what === 'aim') { const to = { rift: 'riftAt', puffs: 'puffAt' }[card], at = { frog: 'lick', octo: 'octoAim', laser: 'aim', well: 'roll' }[card]; return !!(to ? LF[to](s, C.W * x, y) : LF[at](s, ux / L, fw / L)); }   // an older construct's own flick: x, f: where to
      if (what === 'send') return LF.G.crawlers.some(c => c.own === s && c.st === 'idle') ? !!LF.sendCrawl(s, 0, fw) : !!LF.send(s, 0, fw);
      return null;
    };
  }, [me, save]);
  return page;
}

// SAY=1 node tests/...: what the host told the guest to show, in D.said()
export async function pair({ lag = 2, a = {}, b = {} } = {}) {
  const browser = await chromium.launch({ executablePath: EXE, headless: true }), errors = [];
  const [A, B] = await Promise.all([phone(browser, 'a', 844, errors, Object.assign({ name: 'Ann' }, a)), phone(browser, 'b', 700, errors, Object.assign({ name: 'Ben' }, b))]);
  let toB = [], toA = [], bad = new Map();
  const D = {
    A, B, errors, browser, get bad() { return [...bad].map(([k, n]) => `${k}${n > 1 ? ' ×' + n : ''}`); },
    async start(lv) {
      toB = []; toA = []; bad = new Map(); errors.length = 0; await A.evaluate(() => T.start('host')); await B.evaluate(() => T.start('guest'));
      await D.run(0.25);
      if (process.env.SAY) await A.evaluate(() => { T.evs = new Map(); if (!T.word0) T.word0 = T.word; T.word = () => { const g = T.word0(); for (const e of g.ev || []) T.evs.set(e[0], e); return g; }; });
    },
    // time passes on both, word by word (50 ms), each word heard lag words later
    async run(secs, late = lag) {
      for (let t = 0; t < secs - 1e-6; t += 0.05) {
        toB.push(await A.evaluate(() => { T.go(0.05); return { g: T.word(), list: T.list(), H: LF.H }; }));
        const q = toB.length > late ? toB.shift() : null, r = await B.evaluate(q => { let d = []; if (q) { T.hear(q.g); d = T.diff(q.list, q.H); } T.go(0.05); return { g: T.word(), d }; }, q);
        for (const d of r.d) { const k = d.replace(/ \d+ (isn|is)/, ' $1').replace(/-?\d+(\.\d+)?/g, '#'); if (!bad.has(k)) bad.set(k + '   e.g. ' + d, 1); }
        toA.push(r.g); if (toA.length > late) await A.evaluate(g => T.hear(g), toA.shift());
      }
    },
    // what a player does: their own phone does it (the host's player is 'p', the guest's 'b')
    async act(a) {
      if (a[0] === 'wait') return D.run(a[1]);
      if (a[0] === 'hp') return A.evaluate(([, s, card, hp]) => { const l = LF.things().filter(([, o]) => o.own === s && (o.card || LF.CARDS[card].kind === o.el || LF.CARDS[card].kind === o.kind) && (!o.card || o.card === card)); for (const [, o] of l) { o.hp = hp; o.max = Math.max(o.max, hp); if (o.wasHp) o.wasHp = hp; } return l.length > 0; }, a);
      await A.evaluate(s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }, a[1]);
      return a[1] === 'p' ? A.evaluate(a => T.act('p', a), a) : B.evaluate(a => T.act('p', a), a);
    },
    said: () => A.evaluate(() => T.evs ? JSON.stringify([...T.evs.values()]) : ''),
    close: () => browser.close()
  };
  return D;
}
