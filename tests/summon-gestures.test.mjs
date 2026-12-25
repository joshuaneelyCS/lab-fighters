// Headless checks for the robots acting out their casts: when a player casts a card on their half, their own robot on its
// platform plays that card's gesture (js/avatar.js's act: a wall pulled up, a mirror traced in the air, a cannon pushed up out of
// the floor...), turned toward where it goes and using the hand on that side; a star is thrown (a bomb bowled) as it is flicked,
// and a crawler, a bear or a cannon's shot pointed the way it goes. Only the caster's robot moves; casting again cuts in (blending
// from the old one); when it ends, the robot is back in its own pose; a knockout overrides it. It is only how it looks: hits do
// what they did. In a solo match (yours and the bot's), the Sandbox (drawn on their half: their robot) and a duel (each phone
// shows both robots acting: the guest learns of the host's casts from its events).
// Chrome's headless shell, no windows. Usage: node tests/summon-gestures.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
// The robots' poses need ?av (headless browsers skip the avatar without it); only the last section draws the 3D arena (?a3).
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'tree'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = ob => ({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } });
const browser = await chromium.launch({ executablePath: EXE, headless: true });

// helpers inside the page: free slots, how far a pose is from another (its hands and body), each robot's gesture now
const HELP = () => {
  const HAND = ['lo', 'lf', 'lu', 'ro', 'rf', 'ru', 'drop', 'cb', 'ct', 'nb', 'z'];
  window.TT = {
    free: () => { for (const s of ['p', 'b']) { LF.G[s].slots = LF.G[s].slots.map(() => null); LF.G[s].cool = {}; } },
    off: (a, b) => { const D = LFAvatar.DEF; let m = 0; for (const k of HAND) m = Math.max(m, Math.abs((k in a ? a[k] : D[k]) - (k in b ? b[k] : D[k]))); return +m.toFixed(3); },
    same: (a, b) => { const D = LFAvatar.DEF; for (const k of Object.keys(D)) if (Math.abs((k in a ? a[k] : D[k]) - (k in b ? b[k] : D[k])) > 1e-9) return false; return true; },
    act: s => { const a = LF.robot(s).act; return a && { k: a.k, card: a.card, live: a.live, arm: a.arm, a: +a.a.toFixed(3), n: a.n, prev: a.prev, len: a.len }; },
    // s's robot's pose against its own pose without the gesture (off: how far it has moved from it)
    look: s => { const r = LF.robotPose(s); return r && { off: TT.off(r.p, r.base), fx: +r.fx.toFixed(3), rest: TT.same(r.p, r.base) }; },
    seg: (cs, n = 8) => { const o = [cs[0]]; for (let i = 1; i < cs.length; i++) for (let k = 1; k <= n; k++) o.push({ x: cs[i - 1].x + (cs[i].x - cs[i - 1].x) * k / n, y: cs[i - 1].y + (cs[i].y - cs[i - 1].y) * k / n }); return o; },
  };
};
async function open(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify(s)); } }, SAVE(DONE));
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G && window.LFAvatar);
  await page.evaluate(HELP);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

// ---------- 1. a solo match: each card, cast by you and by the bot ----------
{
  const { context, errors, E } = await open('?av&frame=0');
  check('the robot can act (the avatar is here, with a gesture for every card, a throw, a bowl and a point)', await E(ks => LFAvatar.ok && ks.every(k => LFAvatar.ACTS.includes(k)) && ['throw', 'lob', 'send'].every(k => LFAvatar.ACTS.includes(k)), KS));
  const r = await E(ks => {
    LF.showScr('arena');
    const H = LF.H, out = {};
    for (const s of ['p', 'b']) for (const k of ks) {
      LF.reset(41); LF.manual(true); LF.bot(false); TT.free();
      const y = s === 'p' ? H * 0.78 : H * 0.22;
      if (k === 'laser') { LF.cast(s, 'battery', 170, y); LF.step(LFAvatar.actLen('battery') + 0.1); TT.free(); }
      const n0 = (TT.act(s) || { n: 0 }).n, ok = LF.cast(s, k, 150, y);   // to the left of the middle, as you see it
      LF.step(Math.min(0.5, LFAvatar.actLen(k) * 0.4));
      const mid = { act: TT.act(s), other: TT.act(s === 'p' ? 'b' : 'p'), look: TT.look(s), still: TT.look(s === 'p' ? 'b' : 'p') };
      LF.step(LFAvatar.actLen(k));
      out[s + ':' + k] = { ok, n0, mid, after: { act: TT.act(s), look: TT.look(s) } };
    }
    return out;
  }, KS);
  for (const s of ['p', 'b']) {
    const who = s === 'p' ? 'your robot' : 'their robot';
    const bad = KS.filter(k => { const o = r[s + ':' + k]; return !(o.ok && o.mid.act && o.mid.act.k === k && o.mid.act.live && o.mid.act.n === o.n0 + 1); });
    check(`every card cast on ${s === 'p' ? 'your' : 'their'} half: ${who} plays that card's own gesture`, bad.length === 0, bad.length ? bad.map(k => [k, r[s + ':' + k]]) : '');
    const flat = KS.filter(k => !(r[s + ':' + k].mid.look.off > 1.5));
    check(`...and it really moves (hands or body well away from its own pose)`, flat.length === 0, KS.map(k => k + ' ' + r[s + ':' + k].mid.look.off).join(', '));
    const other = KS.filter(k => { const o = r[s + ':' + k].mid; return o.other && o.other.live || !o.still.rest; });
    check(`...only ${who}: the other one stands as it was`, other.length === 0, other);
    const back = KS.filter(k => { const o = r[s + ':' + k].after; return o.act.live || !o.look.rest; });
    check(`...and when it's done, ${who} is back in its own pose`, back.length === 0, back.map(k => [k, r[s + ':' + k].after]));
  }
  // which way it turns, and which hand: your robot's left is your left; theirs, your right
  const t = await E(() => {
    const H = LF.H, o = {};
    for (const [s, x, y] of [['p', 90, H * 0.78], ['p', 310, H * 0.78], ['b', 90, H * 0.22], ['b', 310, H * 0.22]]) { LF.reset(42); LF.manual(true); LF.bot(false); TT.free(); LF.cast(s, 'hand', x, y); LF.step(0.1); o[s + x] = TT.act(s); }
    return o;
  });
  check('your robot turns to its left (and uses its left hand) for a card on your left, to its right for one on your right', t.p90.a > 0.2 && t.p90.arm === 'l' && t.p310.a < -0.2 && t.p310.arm === 'r', { left: t.p90, right: t.p310 });
  check('theirs, facing you, turns to its own right for one on your left, and its left for your right', t.b90.a < -0.2 && t.b90.arm === 'r' && t.b310.a > 0.2 && t.b310.arm === 'l', { left: t.b90, right: t.b310 });
  // throws, bowls and points
  const f = await E(() => {
    const H = LF.H, o = {};
    const run = (name, s, setup, go) => { LF.reset(43); LF.manual(true); LF.bot(false); TT.free(); setup(s); LF.step(1.6); TT.free(); go(s); LF.step(0.1); o[name] = { act: TT.act(s), look: TT.look(s) }; };
    run('star', 'p', s => LF.cast(s, 'spear', 200, H * 0.78), s => LF.launch(s, 0.3, -1));
    run('bomb', 'b', s => LF.cast(s, 'ball', 200, H * 0.22), s => LF.launch(s, -0.3, 1));
    run('bear', 'p', s => LF.cast(s, 'bear', 200, H * 0.78), s => LF.send(s, -0.5, -1));
    run('crawler', 'b', s => LF.cast(s, 'crawler', 200, H * 0.22), s => LF.sendCrawl(s, 0.2, 1));
    run('cannon', 'p', s => { LF.cast(s, 'battery', 170, H * 0.78); LF.step(0.2); TT.free(); LF.cast(s, 'laser', 200, H * 0.78); }, s => LF.aim(s, 0, -1));
    return o;
  });
  check('a star flicked: the robot throws it', f.star.act && f.star.act.k === 'throw' && f.star.act.card === 'spear' && f.star.act.live && f.star.look.off > 1.5, f.star);
  check('a bomb flicked: it bowls it, underarm (their robot, for theirs)', f.bomb.act && f.bomb.act.k === 'lob' && f.bomb.act.card === 'ball' && f.bomb.look.off > 1.5, f.bomb);
  check('a bear, a crawler or a cannon\'s shot sent off: it points the way it goes', ['bear', 'crawler', 'cannon'].every(k => f[k].act && f[k].act.k === 'send' && f[k].act.card === (k === 'cannon' ? 'laser' : k) && f[k].look.off > 1.5), f);
  check('...with the arm on that side (the bear sent off to your left: your robot\'s left arm)', f.bear.act.arm === 'l' && f.bear.act.a > 0.2, f.bear.act);
  // casting again cuts in, blending from the gesture it cut short (no jump, no queue)
  const c = await E(() => {
    const H = LF.H;
    LF.reset(44); LF.manual(true); LF.bot(false); TT.free();
    LF.cast('p', 'wall', 200, H * 0.75); LF.step(0.8);
    const before = LF.robotPose('p').p; TT.free();
    LF.cast('p', 'mirror', 120, H * 0.7); LF.step(1 / 60);
    const just = LF.robotPose('p').p, a1 = TT.act('p');
    LF.step(0.3); const a2 = TT.act('p');
    LF.step(LFAvatar.actLen('mirror')); const a3 = TT.act('p'), rest = TT.look('p').rest;
    return { jump: TT.off(before, just), a1, a2, a3, rest };
  });
  check('casting again cuts in: the new gesture at once, blended from the old (no jump)', c.a1.k === 'mirror' && c.a1.prev === 'wall' && c.jump < 1.5, c);
  check('...not queued: the old one is gone after it, and it ends back at rest', c.a2.k === 'mirror' && !c.a3.live && c.rest, c);
  // a hit during a gesture still jolts it and does what it did; a knockout overrides it
  const h = await E(async () => {
    const H = LF.H, o = {}, flying = () => LF.G.shots.find(d => d.own === 'p' && !d.staged);
    const shot = (card, x) => {   // a star straight at their robot; as it nears, their robot casts card off to the side
      TT.free(); const hp = LF.G.b.hp, w0 = LF.robot('b').hit; let cast = false, during = null;
      LF.shoot('p', 200, H - 150);
      for (let i = 0; i < 600 && LF.G.b.hp >= hp && LF.G.phase === 'play'; i++) {
        const d = flying(); if (!cast && d && d.y < H * 0.45) { TT.free(); LF.cast('b', card, x, H * 0.22); cast = true; }
        LF.step(1 / 60); if (cast && LF.G.b.hp < hp && !during) during = TT.act('b');
      }
      return { cast, jolt: LF.robot('b').hit > w0, lost: hp - LF.G.b.hp, during: during || TT.act('b'), look: TT.look('b') };
    };
    LF.reset(45); LF.manual(true); LF.bot(false);
    o.hit = Object.assign(shot('wall', 330), { star: LF.CARDS.spear.lv[0], k: LF.STAND.k });
    LF.step(3); LF.G.b.hp = 1;
    o.ko = shot('mirror', 80); LF.step(0.3);
    Object.assign(o.ko, { phase: LF.G.phase, winner: LF.G.winner });
    LF.robotPose('b'); LF.robotPose('p');   // (the knockout's poses start from whatever each was doing, over their first moment of real time)
    await new Promise(r => setTimeout(r, 400));
    Object.assign(o.ko, { after: TT.look('b'), mine: TT.look('p') });
    return o;
  });
  check('it is only how it looks: a star on their robot still does double damage while it acts (and it still jolts)', h.hit.cast && h.hit.during.live && h.hit.lost === h.hit.star * h.hit.k && h.hit.jolt, h.hit);
  check('a knockout overrides any gesture (the loser slumps, the winner\'s fists go up)', h.ko.cast && h.ko.winner === 'p' && h.ko.after.rest && h.ko.mine.rest, h.ko);
  check('no page errors (solo)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 2. the Sandbox: drawn on their half, their robot casts it ----------
{
  const { context, errors, E } = await open('?av&frame=0');
  const r = await E(async () => {
    LF.prog.sandbox(); await new Promise(r => setTimeout(r, 300));
    LF.manual(true); LF.bot(false); TT.free();
    const H = LF.H, W = LF.C.W, caret = (x, y, s = 56) => TT.seg([{ x: x - s * 0.45, y: y + s * 0.35 }, { x, y: y - s * 0.35 }, { x: x + s * 0.45, y: y + s * 0.35 }]);
    const swipe = (x, y, w = 120) => TT.seg([{ x: x - w / 2, y }, { x: x + w / 2, y }], 12);
    const o = { scr: LF.scr, sb: !!LF.prog.SB };
    LF.release(caret(W * 0.35, H * 0.3)); LF.step(0.1);
    o.far = { b: TT.act('b'), p: TT.act('p'), star: LF.G.shots.filter(d => d.own === 'b').length };
    LF.step(2); TT.free();
    LF.release(swipe(W * 0.5, H * 0.75)); LF.step(0.1);
    o.near = { b: TT.act('b'), p: TT.act('p'), walls: LF.G.p.walls.length };
    return o;
  });
  check('the Sandbox: a ^ drawn on their half makes their star, and their robot casts it', r.sb && r.far.star === 1 && r.far.b && r.far.b.k === 'spear' && r.far.b.live && !r.far.p, r);
  check('...a swipe on your half: your wall, cast by your robot', r.near.walls === 1 && r.near.p && r.near.p.k === 'wall' && r.near.p.live && !r.near.b.live, r.near);
  check('no page errors (Sandbox)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 3. a duel: each phone shows both robots acting ----------
// a stand-in for PeerJS (as in laser-sound.test.mjs): two headless phones joined through this script, so an invite-link duel runs for real
const FAKE_PEER = () => {
  const ev = o => { o.h = {}; o.on = (e, f) => { (o.h[e] ||= []).push(f); return o; }; o.emit = (e, ...a) => { for (const f of o.h[e] || []) { try { f(...a); } catch (err) { console.error(String(err && err.stack || err)); } } }; };
  class Conn { constructor(peer) { ev(this); this.peer = peer; this.open = false; } send(d) { window.__bridge('send', JSON.stringify(d)); } close() { if (this.shut) return; this.shut = true; this.emit('close'); } }
  window.Peer = class { constructor(id) { ev(this); this.id = id || 'zz-guest-' + Math.random().toString(36).slice(2, 8); window.__peer = this; window.__bridge('reg', this.id).then(() => this.emit('open', this.id)); }
    connect(to) { const c = new Conn(to); window.__conn = c; window.__bridge('connect', this.id, to); return c; } destroy() {} reconnect() {} };
  window.__in = from => { const c = new Conn(from); window.__conn = c; window.__peer.emit('connection', c); };
  window.__open = () => { const c = window.__conn; c.open = true; c.emit('open'); };
  window.__data = s => { if (window.__conn) window.__conn.emit('data', JSON.parse(s)); };
};
const PEERS = {}, LINKED = new Map();
async function phone(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.exposeBinding('__bridge', async ({ page }, type, a, b) => {
    if (type === 'reg') { PEERS[a] = page; return; }
    if (type === 'connect') {
      const other = PEERS[b]; if (!other) return;
      LINKED.set(page, other); LINKED.set(other, page);
      await other.evaluate(f => window.__in(f), a);
      await Promise.all([page.evaluate(() => window.__open()), other.evaluate(() => window.__open())]);
      return;
    }
    if (type === 'send') { const other = LINKED.get(page); if (other) other.evaluate(s => window.__data(s), a).catch(() => {}); }
  });
  await context.addInitScript(FAKE_PEER);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify(s)); } }, SAVE(DONE));
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G);
  await page.evaluate(HELP);
  await sleep(250);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
{
  const host = await phone('?av');
  await host.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await host.E(() => document.querySelector('#socS [data-act="duel"]').click());
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await host.E(() => document.getElementById('lnGo').click());
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await phone('?av&duel=' + code);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await guest.E(() => document.getElementById('lnGo').click());
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('duel: two headless phones join through an invite link', ok);
  if (ok) {
    const free = P => P.E(() => TT.free());
    const sees = (P, s, k, card) => P.page.waitForFunction(([s, k, card]) => { const a = TT.act(s); return !!a && a.k === k && (!card || a.card === card) && a.live; }, [s, k, card], { timeout: 4000 }).then(() => true, () => false);
    // the host casts a wall: its own robot pulls it up, and the guest sees the host's robot (their 'b') do it
    await free(host); await host.E(() => LF.cast('p', 'wall', 150, LF.H * 0.78));
    const hw = [await sees(host, 'p', 'wall'), await sees(guest, 'b', 'wall')];
    check("duel: the host casts a wall: its robot pulls it up on both phones", hw[0] && hw[1], { host: hw[0], guest: hw[1] });
    await sleep(600);
    // the guest casts a mirror: its own robot traces it at once, and the host's copy of the guest's robot does too
    await free(guest); await guest.E(() => LF.cast('p', 'mirror', 250, LF.H * 0.78));
    const gm = [await sees(guest, 'p', 'mirror'), await sees(host, 'b', 'mirror')];
    check("duel: the guest casts a mirror: its robot traces it on both phones", gm[0] && gm[1], { guest: gm[0], host: gm[1] });
    // the host's star thrown: the guest sees the host's robot throw; the guest's own star thrown: both see the guest's robot throw
    await free(host); await host.E(() => LF.cast('p', 'spear', 120, LF.H * 0.78)); await sleep(900); await host.E(() => LF.launch('p', 0, -1));
    const ht = [await sees(host, 'p', 'throw', 'spear'), await sees(guest, 'b', 'throw', 'spear')];
    check("duel: the host flicks a star: its robot throws it on both phones", ht[0] && ht[1], { host: ht[0], guest: ht[1] });
    await free(guest); await guest.E(() => LF.cast('p', 'bear', 200, LF.H * 0.8)); await sleep(900);
    const gb = await sees(host, 'b', 'bear');
    await guest.E(() => LF.send('p', 0.3, -1));
    const gs = [await sees(guest, 'p', 'send', 'bear'), await sees(host, 'b', 'send', 'bear')];
    check("duel: the guest's water bear: the host sees the guest's robot scoop it up, then point it off, as the guest does", gb && gs[0] && gs[1], { cast: gb, guest: gs[0], host: gs[1] });
    await sleep(1500);
    const idle = await Promise.all([host, guest].map(P => P.E(() => ({ p: TT.act('p').live, b: TT.act('b').live, rp: TT.look('p').rest, rb: TT.look('b').rest }))));
    check('duel: after their gestures, both robots are back in their own poses on both phones', idle.every(o => !o.p && !o.b && o.rp && o.rb), idle);
  }
  check('duel: no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('duel: no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 4. the 3D arena: the robots act in the scene ----------
{
  const { context, errors, E, page } = await open('?a3&av&frame=0');
  await E(() => { LF.showScr('arena'); LF.reset(46); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => (LF.arena3d().on && LF.robot('p').on) || LF.arena3d().err, null, { timeout: 60000 });
  const r = await E(() => {
    TT.free(); const H = LF.H;
    LF.cast('p', 'wall', 150, H * 0.78); LF.cast('b', 'battery', 250, H * 0.22); LF.step(0.6);
    const a = LF.arena3d();
    return { err: a.err, bots: a.info.things.filter(k => k === 'bot').length, p: TT.act('p'), b: TT.act('b'), lp: TT.look('p'), lb: TT.look('b') };
  });
  check('in the 3D arena both robots act at once, each its own card, lit on its beats', !r.err && r.bots === 3 && r.p.k === 'wall' && r.b.k === 'battery' && r.lp.off > 1.5 && r.lb.off > 1.5 && (r.lp.fx > 0 || r.lb.fx > 0), r);
  check('no page errors (3D arena)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
