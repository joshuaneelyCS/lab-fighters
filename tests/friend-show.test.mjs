// A duel with a friend, played like a ranked match (the owner, 2026-12-17): the versus before each round on both phones, the round
// starting only once both have watched it; the winner's film; the results with FIGHT AGAIN (a rematch, once both have asked) and OKAY;
// nothing won, nothing ranked; a friend who leaves while you watch doesn't cut your film or results short. Two headless phones
// against a local matchmaking server (npm run server:dev), no windows.
// Usage: node tests/friend-show.test.mjs ws://127.0.0.1:8799/ws [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import { player, ready } from './player.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', SHOTS = process.argv[3] || null, run = Math.random().toString(36).slice(2, 8);
await needServer(WS);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const errs = [], sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (P, name) => { if (SHOTS) await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }).catch(() => {}); };
// a stand-in for PeerJS, its messages carried between the pages by this script (no internet): just what index.html uses of it
const PEERS = new Map();
const fakePeer = () => {
  const ev = () => { const h = {}; return { on(n, f) { (h[n] = h[n] || []).push(f); }, emit(n, ...a) { for (const f of h[n] || []) f(...a); } }; }, conns = new Map();
  const conn = (me, to, id) => { const c = Object.assign(ev(), { peer: to, open: false, send: d => __wire(to, { k: 'data', id, d }), close() { if (c.open) { c.open = false; __wire(to, { k: 'close', id }); c.emit('close'); } } }); conns.set(id, c); return c; };
  let P = null;
  window.Peer = function (id) { const p = P = Object.assign(ev(), { id: id || 'p' + Math.random().toString(36).slice(2), connect(to) { const n = Math.random().toString(36).slice(2), c = conn(p.id, to, n); __wire(to, { k: 'call', id: n, from: p.id }); return c; }, destroy() { for (const c of conns.values()) c.close(); }, reconnect() {} }); __join(p.id).then(() => p.emit('open', p.id)); return p; };
  window.__heard = m => { if (m.k === 'call') { const c = conn(P.id, m.from, m.id); P.emit('connection', c); c.open = true; c.emit('open'); __wire(m.from, { k: 'open', id: m.id }); return; }
    const c = conns.get(m.id); if (!c) return; if (m.k === 'open') { c.open = true; c.emit('open'); } else if (m.k === 'data') c.emit('data', m.d); else if (c.open) { c.open = false; c.emit('close'); } };
};
async function phone(name, look, query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(u => { localStorage.setItem('lf.online.url', u); }, `${WS}?net=${run}-home`);
  await context.addInitScript(player, { name, spec: { Alice: 'cryogenic', Bob: 'reactive' }[name] || 'mineral' });
  const page = await context.newPage();
  await page.exposeFunction('__join', id => { PEERS.set(id, page); }); await page.exposeFunction('__wire', (to, m) => { const q = PEERS.get(to); if (q) q.evaluate(m => __heard(m), m).catch(() => {}); }); await page.addInitScript(fakePeer);
  page.on('pageerror', e => errs.push(name + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|net::|WebSocket|status of 4/.test(m.text())) errs.push(name + ': ' + m.text()); });
  await page.goto(URL_ + '?av' + query); await ready(page);
  await page.evaluate(([n, look]) => { LF.prog.HOST.setName(n); LFLooks.all(LFProgress.pro); Object.assign(LFProgress.pro.look = LFProgress.pro.look || {}, look.look); LFProgress.setSkin(look.skin);
    const g = LFCine.grant; for (const id of look.look.wins || []) g(id, 'test'); LFCine.wear(look.look.wins); window.__poured = 0; const pa = LFUI.pour.add; LFUI.pour.add = r => { window.__poured++; return pa(r); }; const pl = LFCine.play; LFCine.play = o => { window.__film = o.id; return pl(o); }; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, [name, look]);
  await page.waitForFunction(() => LF.scr === 'home');
  return { page, context, name };
}
const A = await phone('Alice', { skin: 'green', look: { card: 'comic', wins: ['eureka'] } }), B = await phone('Bob', { skin: 'red', look: { card: 'manga', wins: ['chill'] } });
const both = f => Promise.all([A, B].map(f)), E = (P, f, a) => P.page.evaluate(f, a), until = (P, f, a, ms = 15000) => P.page.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
const tap = async (P, sel) => { const r = await E(P, s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel); if (!r) throw new Error(P.name + ': no ' + sel); await P.page.touchscreen.tap(...r); };
const up = P => E(P, () => ({ scr: LF.scr, vs: !!document.querySelector('#vs:not(.out)'), cine: !!document.getElementById('cine'), res: !!document.getElementById('res'), role: LF.net.role, r: LF.net.r, ph: LF.G.phase, old: !document.getElementById('over').hidden }));
const seen = P => E(P, () => { const q = s => { const e = document.querySelector(s); return e ? e.textContent.trim() : null; }, vs = document.getElementById('vs'); return vs && { top: q('#vs .who.top .px-nm'), bot: q('#vs .who.bot .px-nm'), cards: [...vs.querySelectorAll('.half')].map(h => h.dataset.card) }; });
const said = P => E(P, () => { const v = document.querySelector('#vs:not(.out)'), q = s => v && v.querySelector(s), t = q('.px-song'); return { home: !!q('.who.top .px-home'), aux: q('.who.top .px-aux') ? 'p' : q('.who.bot .px-aux') ? 'b' : null, song: t && t.textContent }; });   // what the versus says of the round: whose arena, who is on Aux, with what
const plays = P => E(P, () => ({ home: LF.net.home, aux: LF.G.aux && LF.G.aux.who, song: LF.G.aux && LF_CONFIG.songs.find(s => s.id === LF.G.aux.id).name }));
const kept = (s, p) => !!s[0].song && s[0].song === s[1].song && s[0].home !== s[1].home && JSON.stringify(s) === JSON.stringify(p);
const res = P => E(P, () => { const r = document.getElementById('res'), n = r.querySelector('.low .note'); return { cls: r.className.match(/\b(win|loss|draw)\b/)[0], names: [...r.querySelectorAll('.who .px-nm')].map(e => e.textContent), tally: [...r.querySelectorAll('.px-tally')].map(e => e.textContent), gain: !!r.querySelector('.px-gain'), btns: [...r.querySelectorAll('.px-btn')].map(b => [b.getAttribute('aria-label'), b.disabled]), note: n.hidden ? '' : n.textContent }; });
// the winner's film plays to its end (nothing skips it), then the results come by themselves
const past = async P => { return until(P, () => document.querySelector('#res.px-info-on') && !document.getElementById('cine'), null, 60000); };

try {
  // ---------- 1. the versus, on both phones, before the arena ----------
  await both(P => until(P, () => !document.querySelector('.ov,.sh') && !LF.kit.K.on)); await both(P => E(P, () => LF.prog.HOST.page('social')));
  await until(A, () => document.querySelector('#socS .soc-near [data-ask]')); await tap(A, '#socS .soc-near [data-ask]');
  await until(B, () => document.querySelector('#askIn:not([hidden])')); await sleep(600); await tap(B, '#askIn [data-v="1"]');
  const v = await both(P => until(P, () => !!document.getElementById('vs')));
  await both(P => until(P, () => document.querySelector('#vs .who.bot.in'))); const s1 = await both(seen), u1 = await both(up);
  await both(P => until(P, () => document.querySelector('#vs .px-song'), null, 3000)); const m1 = await both(said);
  await both(P => shot(P, 'f1-versus-' + P.name));
  check('a challenge accepted: the versus comes up on both phones, you on top on each', v.every(Boolean) && s1[0].top === 'Alice' && s1[0].bot === 'Bob' && s1[1].top === 'Bob' && s1[1].bot === 'Alice', s1);
  check('...each player in their own Title Card, as they chose it', s1[0].cards.join() === 'comic,manga' && s1[1].cards.join() === 'manga,comic', s1.map(s => s.cards));
  check('...and the duel waits under it: nothing begins yet', u1.every(u => u.vs && (!u.role || u.ph === 'wait')), u1);
  // Alice taps through hers; nothing begins till Bob has watched his
  await tap(A, '#vs .px-stage'); await sleep(350); const u2 = await both(up);
  check('one taps through it: theirs stays up till the other has watched too', u2.every(u => u.vs && (!u.role || u.ph === 'wait')), u2);
  const go = await both(P => until(P, () => LF.scr === 'arena' && LF.net.role && !document.querySelector('#vs:not(.out)'))), st = await both(up);
  check('then both go into the arena together, before the round has begun', go.every(Boolean) && st.every(u => u.ph === 'wait' || u.ph === 'play') && st[0].r === 1 && st[1].r === 1, st);
  await both(P => until(P, () => LF.G.phase === 'play' && LF.G.aux && LF.G.aux.match)); const p1 = await both(plays); check('the versus said whose arena it is and which record plays, the same on both, and the round does just that', kept(m1, p1), [m1, p1]);
  const lv = await both(P => E(P, () => [document.getElementById('lvYou').textContent, document.getElementById('lvBot').hidden ? '' : document.getElementById('lvBot').textContent]));
  check('both levels stand on the health bars', lv.every(l => /^LV \d+$/.test(l[0]) && /^LV \d+$/.test(l[1])) && lv[0][0] === lv[1][1], lv);

  // ---------- 2. Alice wins: her film on both phones, then the results ----------
  const host = (await up(A)).role === 'host' ? A : B, hit = (who, P = host) => E(P, s => LF.prog.hurt(s, 9999), who === P ? 'p' : 'b');   // knocks out who (the host decides)
  const before = await both(P => E(P, () => JSON.stringify([LFProgress.pro.rp, LFProgress.pro.xp, LFProgress.coins(), LFProgress.pro.stats.matches])));
  await hit(B); const c = await both(P => until(P, () => document.querySelector('#cine .cn-nm'), null, 20000));
  const f1 = await both(P => E(P, () => ({ who: (document.querySelector('#cine .cn-nm') || {}).textContent, at: [LF.G.phase, LF.G.winner, !!document.getElementById('res'), LFCine.can(), LF.net.role], id: window.__film })));
  check('the winner\'s film plays on both, hers, with her name', c.every(Boolean) && f1.every(f => f.who === 'Alice' && f.id === 'eureka'), f1);
  await sleep(1500); await E(B, () => LFUI.talk.say('gg')); check('Bob says "Good game!" in her film, and she sees it', await until(A, () => LFUI.talk.shown.b === 'gg' && LFUI.talk.on, null, 5000));
  const r0 = await both(past); await sleep(900); const r1 = await both(res); await both(P => shot(P, 'f2-results-' + P.name));
  check('then the results, you on top: a win for her, a defeat for him, not the old box', r0.every(Boolean) && r1[0].cls === 'win' && r1[1].cls === 'loss' && r1[0].names.join() === 'Alice,Bob' && r1[1].names.join() === 'Bob,Alice' && !(await up(A)).old, r1);
  check('nothing won is shown, nor the rounds after only one, and nothing is said over the buttons', r1.every(r => !r.gain && !r.tally.length && !r.note && r.btns.map(b => b[0]).join() === 'Fight again,Okay' && r.btns.every(b => !b[1])), r1);
  const after = await both(P => E(P, () => JSON.stringify([LFProgress.pro.rp, LFProgress.pro.xp, LFProgress.coins(), LFProgress.pro.stats.matches])));
  check('nothing is ranked: no Chemical X, RP, credits or match counted', before.join() === after.join(), after);
  const po = await both(P => E(P, () => window.__poured)); check('...and no barrel waits on Home with it (it would spoil the next ranked win\'s pour)', po.join() === '0,0', po);

  // ---------- 3. a rematch: both must ask; the versus again; full health ----------
  await tap(B, '#res [data-act="again"]'); await until(A, () => !document.querySelector('#res .note').hidden, null, 5000); const r2 = await both(res); await both(P => shot(P, 'f3-again-' + P.name));
  check('Bob asks to fight again: he waits, and Alice is told', r2[1].note === 'Waiting for Alice…' && r2[1].btns[0][1] && r2[0].note === 'Bob wants to fight again' && !r2[0].btns[0][1], r2);
  await E(A, () => LFUI.talk.say('yeah')); check('on the results they still hear each other', await until(B, () => LFUI.talk.shown.b === 'yeah' && document.getElementById('talkL').className === 'res', null, 5000));
  await tap(A, '#res [data-act="again"]'); const v2 = await both(P => until(P, () => !!document.querySelector('#vs') && !document.getElementById('res')));
  check('she asks too: the versus again, on both, the results gone', v2.every(Boolean), await both(up));
  check('no phrases\' key over the versus', (await both(P => E(P, () => document.getElementById('talkB').hidden))).every(Boolean));
  await both(P => until(P, () => document.querySelector('#vs .px-song'), null, 3000)); const m2 = await both(said);
  const g2 = await both(P => until(P, () => LF.net.r === 2 && LF.G.phase === 'play' && !document.querySelector('#vs:not(.out)'), null, 20000)), h2 = await both(P => E(P, () => [LF.G.p.hp === LF.G.p.max, LF.G.b.hp === LF.G.b.max]));
  await until(B, () => LF.G.aux && LF.G.aux.match); await until(A, () => LF.G.aux && LF.G.aux.match); const p2 = await both(plays); check('...and round two plays what its own versus said', kept(m2, p2), [m2, p2]);
  check('round two, with full health', g2.every(Boolean) && h2.flat().every(Boolean), [await both(up), h2]);

  // ---------- 4. Bob wins that one and leaves at once: Alice's film and results go on ----------
  await hit(A); await both(P => until(P, () => document.querySelector('#cine .cn-nm'), null, 20000)); const f2 = await E(A, () => document.querySelector('#cine .cn-nm').textContent);
  await past(B); await sleep(500); const r3 = await res(B); await shot(B, 'f4-tally-Bob');
  check('his win is his film, and the rounds are counted now', f2 === 'Bob' && r3.cls === 'win' && r3.tally.join() === '1 win,1 win', [f2, r3]);
  await tap(B, '#res [data-act="home"]'); const home = await until(B, () => LF.scr === 'social' && !document.querySelector('#res:not(.out)') && !LF.net.role);
  check('OKAY takes him back to Social', home, await up(B));
  await sleep(600); const a1 = await up(A);
  check('Alice isn\'t thrown out of what she is watching', a1.cine || a1.res, a1);
  await past(A); await sleep(400); const r4 = await res(A); await shot(A, 'f5-left-Alice');
  check('...so there is nobody to talk to: the phrases\' key is gone', await E(A, () => document.getElementById('talkB').hidden));
  check('her results say he left, and there is no one to fight again', r4.cls === 'loss' && r4.note === 'Bob left the duel' && r4.btns[0][1] && !r4.btns[1][1], r4);
  await tap(A, '#res [data-act="home"]'); check('OKAY takes her back to Social', await until(A, () => LF.scr === 'social' && !document.querySelector('#res:not(.out)') && !LF.net.role && !LF.net.mode), await up(A));

  // ---------- 5. a friend on an older app, which says nothing of the show, isn't waited for; leaving mid-versus ----------
  await sleep(1500); await until(B, () => document.querySelector('#socS .soc-near [data-ask]:not([disabled])') && !document.querySelector('.ov')); await tap(B, '#socS .soc-near [data-ask]');
  await until(A, () => document.querySelector('#askIn:not([hidden])')); await sleep(600); await tap(A, '#askIn [data-v="1"]');
  await both(P => until(P, () => !!document.getElementById('vs')));
  await E(B, () => { const R = LF.net.room, p = R.presence.bind(R); R.presence = o => { if (o.lf) { o = { ...o, lf: { ...o.lf } }; delete o.lf.lk; delete o.lf.up; } return p(o); }; });
  await both(P => until(P, () => LF.G.phase === 'play' && LF.net.role, null, 20000)); const h = (await up(A)).role === 'host' ? A : B;
  await hit(h === A ? B : A, h); await both(past); await tap(B, '#res [data-act="again"]'); await tap(A, '#res [data-act="again"]');
  check('a rematch with an older app still begins', (await both(P => until(P, () => LF.net.r === 2 && LF.G.phase === 'play', null, 25000))).every(Boolean), await both(up));
  await hit(h === A ? B : A, h); await both(past); await tap(A, '#res [data-act="again"]'); await tap(B, '#res [data-act="again"]'); await until(A, () => !!document.getElementById('vs'));
  await E(B, () => LF.net.room.close()); const back = await until(A, () => LF.scr === 'social' && !document.querySelector('#vs:not(.out)') && !LF.net.mode, null, 20000);
  check('they go during the versus: back to Social, and told', back && /Bob/.test(await E(A, () => document.getElementById('toast').textContent)), await up(A));

  // ---------- 6. Duel a friend by invite link: the same show ----------
  await B.context.close(); await E(A, () => { LF.prog.HOST.page('duel'); }); await until(A, () => !document.getElementById('link').hidden); await sleep(500); await E(A, () => document.getElementById('lnGo').click());
  await until(A, () => !document.getElementById('lnBox').hidden); const code = await E(A, () => /duel=([a-z0-9]+)/.exec(document.getElementById('lnUrl').textContent)[1]);
  const C = await phone('Cleo', { skin: 'blue', look: { card: 'manga', wins: ['punk'] } }, '&duel=' + code), pair = f => Promise.all([A, C].map(f));
  await E(C, () => { LF.prog.HOST.page('duel'); }); await until(C, () => !document.getElementById('link').hidden); await E(C, () => document.getElementById('lnGo').click());
  const lv1 = await pair(P => until(P, () => document.querySelector('#vs .who.bot.in'))), ls = await pair(seen); await pair(P => shot(P, 'f6-link-' + P.name));
  check('an invite link: the versus on both phones here too, with their names and cards', lv1.every(Boolean) && ls[0].bot === 'Cleo' && ls[1].bot === 'Alice' && ls[0].cards.join() === 'comic,manga', ls);
  await pair(P => until(P, () => LF.G.phase === 'play' && LF.net.role && !document.querySelector('#vs:not(.out)'), null, 20000)); const lh = (await up(A)).role === 'host' ? A : C;
  await hit(lh === A ? C : A, lh); const lc = await pair(P => until(P, () => document.querySelector('#cine .cn-nm'), null, 20000)); await pair(past); await sleep(400); const lr = await pair(res);
  check('...the winner\'s film and the results', lc.every(Boolean) && lr.map(r => r.cls).sort().join() === 'loss,win', lr);
  await pair(P => tap(P, '#res [data-act="again"]')); check('...and a rematch', (await pair(P => until(P, () => LF.net.r === 2 && LF.G.phase === 'play' && !document.querySelector('#vs:not(.out)'), null, 20000))).every(Boolean), await pair(up));
  await hit(lh === A ? C : A, lh); await pair(past); await tap(C, '#res [data-act="home"]'); check('OKAY takes you Home', await until(C, () => LF.scr === 'home' && !LF.net.role && !document.querySelector('#res:not(.out)')), await up(C));
  await until(A, () => /left/.test((document.querySelector('#res .note:not([hidden])') || {}).textContent)); await tap(A, '#res [data-act="home"]'); check('...and your friend too, once they have seen you left', await until(A, () => LF.scr === 'home' && !LF.net.role && !document.querySelector('#res:not(.out)')), await up(A));
} catch (e) { check('the run went through', false, String(e.stack || e).slice(0, 700)); await both(P => shot(P, 'f9-stuck-' + P.name)); }
check('no page errors', !errs.length, errs.slice(0, 4));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
