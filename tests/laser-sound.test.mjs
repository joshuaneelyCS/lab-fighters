// Headless checks for the Laser Cannon's recorded sounds (made by tools/sound_embed.py): LASERCHARGE, the owner's "Laser Cannon
// Charge", starts the moment a cannon is aimed, from its beginning, follows it through its charge and stops as it fires; then
// LASERSHOT, the owner's "Laser Shooting", plays from the shot while the beam burns (CARDS.laser.beam, 3 s) and fades out with it,
// and LASERDOWN powers it down as the beam burns out or its battery runs dry (not when the cannon is destroyed mid-shot).
// A cannon destroyed or eaten fades its sound out; one held at full charge by the striped wall goes quiet and its shot sound
// starts when it fires. Leaving the arena, or with sound off, nothing plays. In a duel each phone plays the other's cannon too.
// Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = (ob, muted = false) => ({ rec: { w: 3, l: 1 }, muted, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } });

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(muted = false) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => localStorage.setItem('badchem-alpha2', JSON.stringify(s)), SAVE(DONE, muted));
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 15000 });
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  await page.evaluate(() => {
    window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
    window.FRESH = gate => { LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = gate ? 99 : 0; LF.step(0.1); };
    window.CANNON = (x = 200, y = LF.H * 0.8) => { FREE(); LF.battery('p', x - 40, y); FREE(); LF.laser('p', x, y); FREE(); return LF.G.lasers[LF.G.lasers.length - 1]; };
    window.STEPS = (sec, until) => { for (let t = 0; t < sec; t += 1 / 60) { LF.step(1 / 60); if (until && until()) return true; } return false; };
    window.SND = () => LF.laserSnds;
    FRESH();
  });
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}

{
  const { context, errors, E } = await open();
  // ---------- 1. the sound ----------
  const snd = await E(async () => {
    for (let i = 0; i < 200; i++) { const s = LF.sounds(); if (s.charge) break; await new Promise(r => setTimeout(r, 50)); }
    for (let i = 0; i < 200; i++) { if (LF.sounds().shot && LF.sounds().down) break; await new Promise(r => setTimeout(r, 50)); }
    const b = LF.sounds().charge, f = LF.sounds().shot, d = LF.sounds().down; return b && f && d && { ch: b.numberOfChannels, dur: +b.duration.toFixed(2), shotCh: f.numberOfChannels, shotDur: +f.duration.toFixed(2), downCh: d.numberOfChannels, downDur: +d.duration.toFixed(2), K: LF.CARDS.laser };
  });
  check('its charging sound decodes from the page: stereo, about 6.9 s', snd && snd.ch === 2 && Math.abs(snd.dur - 6.9) < 0.08, snd);
  check('its shot sound decodes too: about 4 s (the same on both sides, so kept once)', snd && snd.shotCh === 1 && Math.abs(snd.shotDur - 4) < 0.08, snd);
  check('its power-down sound decodes too: stereo, about 4.2 s', snd && snd.downCh === 2 && Math.abs(snd.downDur - 4.2) < 0.08, snd);
  check('the beam burns 3 s, and the shot sound lasts past it (to fade out with its glow)', snd && snd.K.beam === 3 && snd.shotDur > snd.K.beam + 0.4, snd && { beam: snd.K.beam, shot: snd.shotDur });

  // ---------- 2. aimed, charged, fired, burnt out ----------
  const run = await E(() => {
    FRESH(); const c = CANNON(), s0 = SND(); STEPS(0.3);
    const placed = SND(); LF.aim('p', 0, -1); const aimed = SND();
    STEPS(2.5); const mid = SND();
    STEPS(3, () => c.st === 'fire'); const fired = { ...SND(), st: c.st, t: +LF.G.t.toFixed(2) };
    STEPS(2.4); const beam = { ...SND(), st: c.st, bt: +c.bt.toFixed(2) };
    STEPS(2, () => !LF.G.lasers.includes(c)); const out = { ...SND(), gone: !LF.G.lasers.includes(c) };
    return { s0, placed, aimed, mid, fired, beam, out };
  });
  check('placed and waiting: no sound yet', run.placed.n === run.s0.n && run.placed.playing === 0, run.placed);
  check('aimed: its sound starts at once, from its beginning', run.aimed.n === run.s0.n + 1 && run.aimed.at === 0 && run.aimed.playing === 1, run.aimed);
  check('charging: the same sound plays on', run.mid.n === run.aimed.n && run.mid.playing === 1, run.mid);
  check('it fires: its charging sound stops there', run.fired.st === 'fire' && run.fired.n === run.aimed.n && run.fired.playing === 0 && run.fired.cut === run.aimed.cut + 1, run.fired);
  check('...and its shot sound starts, from its beginning', run.fired.shots === run.aimed.shots + 1 && run.fired.shotAt === 0 && run.fired.firing === 1, run.fired);
  check('its beam burns on (2.4 s in): still that one shot sound', run.beam.st === 'fire' && run.beam.bt > 2.3 && run.beam.shots === run.fired.shots && run.beam.firing === 1 && run.beam.playing === 0, run.beam);
  check('the beam burns out: its sound fades out with it', run.out.gone && run.out.firing === 0 && run.out.shotCut === run.beam.shotCut + 1, run.out);
  check('...and it powers down, once', run.out.downs === run.beam.downs + 1, run.out);

  // ---------- 3. two at once ----------
  const two = await E(() => {
    FRESH(); const a = CANNON(110), b = CANNON(290), s0 = SND(); STEPS(0.2);
    LF.aim('p', 0, -1); LF.aim('p', 0, -1); STEPS(0.5);
    return { n: SND().n - s0.n, playing: SND().playing, both: a.st === 'charge' && b.st === 'charge' };
  });
  check('two cannons charging: two sounds at once', two.both && two.n === 2 && two.playing === 2, two);

  // ---------- 4. destroyed while charging ----------
  const zap = await E(() => {
    FRESH(); const c = CANNON(); STEPS(0.2); LF.aim('p', 0, -1); STEPS(1.5); const s0 = SND();
    c.st = 'gone'; LF.G.lasers = LF.G.lasers.filter(o => o !== c); STEPS(0.05);
    return { s0, s1: SND() };
  });
  const cutShort = await E(() => {
    FRESH(); const c = CANNON(); STEPS(0.2); LF.aim('p', 0, -1); STEPS(6); const s0 = { ...SND(), st: c.st };
    c.st = 'gone'; LF.G.lasers = LF.G.lasers.filter(o => o !== c); STEPS(0.05);
    return { s0, s1: SND() };
  });
  check('destroyed while it fires: its shot sound fades out, and no power-down', cutShort.s0.st === 'fire' && cutShort.s0.firing === 1 && cutShort.s1.firing === 0 && cutShort.s1.downs === cutShort.s0.downs, cutShort);
  check('destroyed while charging: its sound fades out', zap.s0.playing === 1 && zap.s1.playing === 0 && zap.s1.cut === zap.s0.cut + 1, zap);
  const dry = await E(() => {
    FRESH(); const c = CANNON(); STEPS(0.2); LF.aim('p', 0, -1); LF.G.cells.forEach(b => { b.pow = 20; });   // a battery with less than a shot left
    const s0 = SND(); STEPS(12, () => !LF.G.lasers.includes(c)); STEPS(0.05);
    const end = LF.G.log.find(e => e.type === 'beamend');
    return { s0, s1: SND(), cut: !!(end && end.cut), bt: Math.round(c.bt * 100) / 100, beam: LF.CARDS.laser.beam };
  });
  check('its battery runs dry mid-shot: the beam goes out early and powers down, once', dry.cut && dry.bt < dry.beam - 0.3 && dry.s1.firing === 0 && dry.s1.downs === dry.s0.downs + 1, dry);

  // ---------- 5. eaten by a crawler ----------
  const gnaw = await E(() => {
    FRESH(); const c = CANNON(200, LF.H * 0.56); STEPS(0.2); LF.aim('p', 0, -1); STEPS(0.1); const s0 = SND();
    FREE(); LF.crawl('b', 200, LF.H * 0.44, [0, 1]);
    const ate = STEPS(4.5, () => LF.G.crawlers.some(k => k.st === 'gnaw' && k.lid === c.id));
    STEPS(0.05);
    return { ate, s0, s1: SND(), st: c.st };
  });
  check('a crawler starts eating it: its charging sound fades out', gnaw.ate && gnaw.s0.playing === 1 && gnaw.s1.playing === 0 && gnaw.s1.cut === gnaw.s0.cut + 1, gnaw);

  // ---------- 6. held by the striped wall ----------
  const held = await E(() => {
    FRESH(true); const c = CANNON(); STEPS(0.2); LF.aim('p', 0, -1); const s0 = SND();
    STEPS(5.3); const full = { ...SND(), st: c.st, t: +c.t.toFixed(2) };
    LF.G.gate = 0; STEPS(0.05, () => c.st === 'fire'); STEPS(0.02); const fired = { ...SND(), st: c.st };
    return { s0, full, fired };
  });
  check('charged full behind the striped wall: it goes quiet while it waits', held.full.st === 'charge' && held.full.t >= 5 && held.full.playing === 0 && held.full.cut === held.s0.cut + 1, held.full);
  check('the wall drops and it fires: its shot sound plays (no more charging)', held.fired.st === 'fire' && held.fired.n === held.s0.n && held.fired.playing === 0 && held.fired.shots === held.s0.shots + 1 && held.fired.shotAt === 0 && held.fired.firing === 1, held.fired);

  // ---------- 7. leaving the arena, and sound off ----------
  const away = await E(async () => {
    FRESH(); CANNON(); STEPS(0.2); LF.aim('p', 0, -1); STEPS(1); const s0 = SND();
    LF.goHome(); await new Promise(r => setTimeout(r, 200));
    return { s0, s1: SND(), scr: LF.scr };
  });
  check('leaving the arena mid-charge: its sound fades out', away.s0.playing === 1 && away.scr !== 'arena' && away.s1.playing === 0, away);
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

{
  const { context, errors, E } = await open(true);
  const mute = await E(async () => {
    FRESH(); CANNON(); STEPS(0.2); const s0 = SND(); LF.aim('p', 0, -1); STEPS(1);
    return { s0, s1: SND() };
  });
  check('with sound off: nothing plays', mute.s1.n === mute.s0.n && mute.s1.playing === 0, mute);
  check('no errors (sound off)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---------- 8. in a duel: each phone plays the other's cannon ----------
// a stand-in for PeerJS (as in silica-wall.test.mjs): two headless phones joined through this script, so an invite-link duel runs for real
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
  await context.addInitScript(levelOne);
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
  await sleep(250);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
{
  const host = await phone();
  await host.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await host.E(() => document.querySelector('#socS [data-act="duel"]').click());
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await host.E(() => document.getElementById('lnGo').click());
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await phone('?duel=' + code);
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
    for (const p of [host, guest]) await p.E(async () => { for (let i = 0; i < 200; i++) { if (LF.sounds().charge) break; await new Promise(r => setTimeout(r, 50)); } });
    const put = async (who, other) => {   // a battery and a cannon on who's phone, aimed: does the other phone play its sound?
      const s0 = await other.E(() => LF.laserSnds), m0 = await who.E(() => LF.laserSnds);
      const free = () => who.E(() => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.p.cool = {}; });
      await free(); await who.E(() => LF.battery('p', 160, LF.H * 0.82)); await sleep(700);   // (a guest's battery is the host's to make: it must be there before the cannon)
      await free(); await who.E(() => LF.laser('p', 200, LF.H * 0.82));
      const mine = await who.page.waitForFunction(() => LF.G.lasers.some(c => c.own === 'p' && c.st === 'idle'), null, { timeout: 3000 }).then(() => true, () => false);
      await who.E(() => LF.aim('p', 0, -1));
      const seen = await other.page.waitForFunction(n => LF.laserSnds.n > n && LF.laserSnds.playing > 0, s0.n, { timeout: 4000 }).then(() => true, () => false);
      const self = await who.E(() => LF.laserSnds);
      const shot = await other.page.waitForFunction(n => LF.laserSnds.shots > n && LF.laserSnds.firing > 0, s0.shots, { timeout: 7000 }).then(() => true, () => false);
      const selfShot = await who.page.waitForFunction(n => LF.laserSnds.shots > n, m0.shots, { timeout: 3000 }).then(() => true, () => false);
      return { mine, seen, shot, selfShot, other: await other.E(() => ({ ...LF.laserSnds, lasers: LF.G.lasers.map(c => c.st) })), self, own: self.n > m0.n };
    };
    const a = await put(host, guest);
    check("duel: the host's cannon aimed, the guest's phone plays its sound", a.seen, a);
    check("duel: ...and its shot sound when it fires, on both phones", a.shot && a.selfShot, a);
    await sleep(4500);
    const downs = await Promise.all([host, guest].map(p => p.E(() => LF.laserSnds.downs)));
    check("duel: the host's beam burns out: both phones power it down", downs[0] >= 1 && downs[1] >= 1, { host: downs[0], guest: downs[1] });
    const b = await put(guest, host);
    check("duel: the guest's cannon aimed, the host's phone plays its sound", b.seen, b);
    check("duel: ...and its shot sound when it fires, on both phones", b.shot && b.selfShot, b);
    check('duel: ...and each phone plays its own', a.own && b.own, { host: a.self, guest: b.self });
  }
  check('duel: no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('duel: no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
