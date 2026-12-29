// The matchmaking server against its protocol (server/src/index.js): pairing, relaying, cancelling, leaving, a dropped
// phone coming back, a phone that never does, and one that went quiet. Runs against a local server: npm run server:dev, then
// node tests/server.test.mjs [ws://127.0.0.1:8799/ws]   (or point it at the deployed one)
import WebSocket from 'ws';
import { readFileSync } from 'fs';
import { needServer } from './need-server.mjs';

const URL = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(URL);
const PROTO = +/const PROTO = (\d+)/.exec(readFileSync(new globalThis.URL('../server/src/index.js', import.meta.url), 'utf8'))[1];   // the duel's version this server speaks
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const id = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8);

function phone(cid = id(), q = '') {
  const ws = new WebSocket(URL + q), got = [], waits = [];
  ws.on('message', d => { const s = String(d), m = s === 'pong' ? {t: 'pong'} : JSON.parse(s); got.push(m); for (const w of waits.slice()) if (w.f(m)) { waits.splice(waits.indexOf(w), 1); w.res(m); } });
  const P = {
    ws, cid, got,
    ready: new Promise((res, rej) => { ws.on('open', res); ws.on('error', rej); }),
    send: m => ws.send(typeof m === 'string' ? m : JSON.stringify(m)),
    wait(t, ms = 3000) {
      const f = typeof t === 'function' ? t : m => m.t === t;
      const have = got.find(f); if (have) { got.splice(got.indexOf(have), 1); return Promise.resolve(have); }
      return new Promise((res, rej) => { const w = {f, res: m => { got.splice(got.indexOf(m), 1); res(m); }}; waits.push(w); setTimeout(() => { if (waits.includes(w)) { waits.splice(waits.indexOf(w), 1); rej(new Error('timed out waiting for ' + (typeof t === 'string' ? t : 'a message'))); } }, ms); });
    },
    hi: (extra = {}) => P.send(Object.assign({t: 'hi', cid, proto: PROTO}, extra)),
    close: () => ws.close()
  };
  return P;
}
const prof = (name, rp, cele, skin, card, entrance, vic) => ({name, icon: 'flask', rp, lab: 1, level: 7, lv: 12, levels: {fluid_wall: 12, fluid_shot: 11, bear: 9, 'no/such': 4}, deck: {crawler: true}, hand: ['fluid_wall', 'fluid_shot', 'fluid_trap', 'fluid_beast', '<b>'], spec: name === 'Bob' ? '../x' : 'fluid', cele, skin, card, entrance, vic});

try {
  // 1. two phones searching are paired; the one that waited longer hosts ('a')
  const A = phone(), B = phone();
  await Promise.all([A.ready, B.ready]);
  A.hi(); B.hi();
  const sa = await A.wait('stat'); ok(sa.online >= 1, 'stat on hello');
  A.send({t: 'find', prof: prof('Alice', 120, 'wiggle', 'gold', 'toxic', 'beckon', 'punk')});
  await A.wait('queued');
  await sleep(50);
  B.send({t: 'find', prof: prof('Bob', 140, '<b>Dance!</b>', 'red; drop', '../cards', 'x'.repeat(30), '../wins')});
  const [ma, mb] = await Promise.all([A.wait('match'), B.wait('match')]);
  ok(ma.me === 'a' && mb.me === 'b' && ma.peer === 'b' && mb.peer === 'a', 'sides: the first searcher is a');
  ok(ma.mid === mb.mid, 'same match id');
  ok(ma.foe.name === 'Bob' && mb.foe.name === 'Alice' && mb.foe.rp === 120 && mb.foe.deck.crawler === true, 'each gets the other\'s profile');
  ok(mb.foe.level === 7 && mb.foe.hand.join() === 'fluid_wall,fluid_shot,fluid_trap,fluid_beast' && JSON.stringify(mb.foe.levels) === '{"fluid_wall":12,"fluid_shot":11,"bear":9}' && mb.foe.spec === 'fluid' && ma.foe.spec === '', 'their level, the four constructs in their slots with their levels, and their class, and nothing else that was put there');
  ok(mb.foe.cele === 'wiggle' && ma.foe.cele === '', 'a celebration id passes through; anything else is dropped');
  ok(mb.foe.skin === 'gold' && ma.foe.skin === '', 'a robot colour id passes through; anything else is dropped');
  ok(mb.foe.card === 'toxic' && mb.foe.entrance === 'beckon' && ma.foe.card === '' && ma.foe.entrance === '', 'a Title Card and entrance id pass through; anything else is dropped');
  ok(mb.foe.vic === 'punk' && ma.foe.vic === '', 'the victory cinematic id (js/cine.js) passes through; anything else is dropped');

  // 2. presence is relayed as is, both ways
  A.send({t: 'p', p: {lf: {v: 1, ask: 'b'}, g: {ph: 'play', hp: [250, 240]}}});
  const pb = await B.wait('p'); ok(pb.p.g.hp[1] === 240 && pb.p.lf.ask === 'b', 'host presence reaches the guest');
  B.send({t: 'p', p: {lf: {v: 1, ask: 'a'}, g: {c: [[1, 0, 0, 10, 20]]}}});
  const pa = await A.wait('p'); ok(pa.p.g.c[0][3] === 10, 'guest presence reaches the host');

  // 3. ping is answered without the lobby
  A.send('ping'); await A.wait('pong'); ok(true, 'pong');

  // 4. a dropped phone comes back into its match
  B.close();
  await A.wait('away');
  const B2 = phone(B.cid); await B2.ready;
  B2.hi({mid: mb.mid, side: 'b', prof: prof('Bob', 140)});
  const mr = await B2.wait('match'); ok(mr.resumed && mr.me === 'b' && mr.foe.name === 'Alice', 'resumed into the match');
  await A.wait('back'); ok(true, 'host hears the guest is back');
  A.send({t: 'p', p: {g: {n: 7}}});
  ok((await B2.wait('p')).p.g.n === 7, 'relay works after resuming');

  // 5. leaving: the other phone is told
  B2.send({t: 'bye'});
  const gone = await A.wait('gone'); ok(gone.why === 'left', 'gone: left');
  A.send({t: 'p', p: {g: 1}}); await sleep(150); ok(!B2.got.some(m => m.t === 'p'), 'no relay after the match is over');

  // 6. cancelling a search
  const C = phone(); await C.ready; C.hi(); await C.wait('stat');
  C.send({t: 'find', prof: prof('Cara', 0)}); await C.wait('queued');
  C.send({t: 'cancel'}); await C.wait('cancelled'); ok(true, 'cancelled');
  // ... and a phone that searched then cancelled is not matched
  const D = phone(); await D.ready; D.hi(); await D.wait('stat');
  D.send({t: 'find', prof: prof('Dan', 0)}); await D.wait('queued'); ok(true, 'cancelled phone is not paired');

  // 7. the same player on two screens is never paired with itself
  const E1 = phone('sameplayer01'), E2 = phone('sameplayer01'); await Promise.all([E1.ready, E2.ready]);
  E1.hi(); E2.hi(); await E1.wait('stat'); await E2.wait('stat');
  // D is still searching: E1 is paired with D, then E2 (same player as E1) waits
  E1.send({t: 'find', prof: prof('Eve', 0)});
  const me1 = await E1.wait('match'); ok(me1.foe.name === 'Dan', 'E1 meets Dan');
  await D.wait('match');
  E2.send({t: 'find', prof: prof('Eve', 0)}); await E2.wait('queued');
  E1.send({t: 'bye'}); await D.wait('gone');
  E1.send({t: 'find', prof: prof('Eve', 0)}); await E1.wait('queued');
  await sleep(150); ok(!E2.got.some(m => m.t === 'match') && !E1.got.some(m => m.t === 'match'), 'never paired with yourself');
  E2.send({t: 'cancel'}); E1.send({t: 'cancel'});

  // 8. a different protocol version is refused
  const F = phone(); await F.ready; F.send({t: 'hi', cid: F.cid, proto: 99}); await F.wait('stat');
  F.send({t: 'find', prof: prof('Old', 0)}); const er = await F.wait('err'); ok(er.e === 'proto' && er.proto === PROTO, 'protocol mismatch refused');

  // 9. a phone that drops and never comes back: the other one is told after the grace period
  const G1 = phone(), G2 = phone(); await Promise.all([G1.ready, G2.ready]);
  G1.hi(); G2.hi(); await G1.wait('stat'); await G2.wait('stat');
  for (const P of [C, D]) P.close();
  G1.send({t: 'find', prof: prof('Gus', 0)}); await G1.wait('queued');
  G2.send({t: 'find', prof: prof('Gia', 0)}); await G1.wait('match'); await G2.wait('match');
  G2.close();
  await G1.wait('away');
  const lost = await G1.wait('gone', 60000); ok(lost.why === 'lost', 'gone: lost after the grace period');

  // 9b. gone as the other one's match ends: told how, when it asks
  const K1 = phone(), K2 = phone(); await Promise.all([K1.ready, K2.ready]); K1.hi({tk: 1}); K2.hi({tk: 1}); await K1.wait('stat'); await K2.wait('stat');
  K1.send({t: 'find', prof: prof('Kit', 0)}); await K1.wait('queued'); K2.send({t: 'find', prof: prof('Kai', 0)}); const km = await K1.wait('match'), kn = await K2.wait('match');
  K2.close(); await K1.wait('away'); K1.send({t: 'bye', end: 'loss'});
  const K3 = phone(); await K3.ready; K3.send({t: 'hi', cid: K2.cid, proto: PROTO, tk: 1, mid: kn.mid, side: kn.me, prof: prof('Kai', 0)});
  const ke = await K3.wait('gone'); ok(ke.why === 'ended' && ke.end === 'loss' && ke.mid === km.mid, 'back after it ended: told how it ended for the other one'); K1.close(); K3.close();

  // 10. a phone that went quiet while searching (no signal, its connection never closed) is nobody's opponent; one that still
  //     pings is. (Only a local server takes ?quiet=; the real wait is a minute. Skipped against the deployed one.)
  if (/127\.0\.0\.1|localhost/.test(URL)) {
    const Q = phone(id(), '?quiet=700'), R1 = phone(id(), '?quiet=700'); await Promise.all([Q.ready, R1.ready]);
    Q.hi(); await Q.wait('stat'); Q.send({t: 'find', prof: prof('Quiet', 0)}); await Q.wait('queued');
    await sleep(1000);
    const n = (await (await fetch(URL.replace(/^ws/, 'http').replace('/ws', '/stat'))).json()).searching; ok(n === 0, 'a quiet phone is not counted as searching');
    R1.hi(); await R1.wait('stat'); R1.send({t: 'find', prof: prof('Rae', 0)}); await R1.wait('queued'); ok(true, 'a quiet phone is nobody\'s opponent');
    ok(!Q.got.some(m => m.t === 'match'), '...and hears of no match');
    for (let i = 0; i < 4; i++) { R1.send('ping'); await sleep(300); }
    const T = phone(); await T.ready; T.hi(); await T.wait('stat'); T.send({t: 'find', prof: prof('Tom', 0)});
    const mt = await T.wait('match'); ok(mt.foe.name === 'Rae', 'a searching phone that still pings is found');
    for (const P of [Q, R1, T]) P.close();
  }

  for (const P of [A, B2, E1, E2, F, G1]) P.close();
} catch (err) { fail++; console.log('FAIL', err.message); }
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
