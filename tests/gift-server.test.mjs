// Gifts on the matchmaking server (server/src/index.js, "Gifts"): only the owner's phone may send one; it waits on the server for a
// player who isn't there and comes the moment they say hello, again and again until their phone answers 'took'; a player who is
// there gets it at once; and what a gift may hold is checked. Runs against a local server started with the test flag (a phone that
// connects with ?gift=1 counts as the owner's there):
//   npm run server:dev   (it passes --var LF_TEST:1), then node tests/gift-server.test.mjs [ws://127.0.0.1:8799/ws]
import WebSocket from 'ws';
import crypto from 'crypto';
import { needServer } from './need-server.mjs';

const URL = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(URL);
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ', m); } else { fail++; console.log('FAIL ', m); } };
const id = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8);
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const codeOf = cid => Array.from(crypto.createHash('sha256').update('lf-friend:' + cid).digest().subarray(0, 8), b => ABC[b % 32]).join('');

function phone(name, o = {}, cid = o.cid || id()) {
  const ws = new WebSocket(URL + (o.gift ? '?gift=1' : '')), got = [], waits = [];
  ws.on('message', d => { const s = String(d); if (s === 'pong') return; const m = JSON.parse(s); if (m.t === 'soc' || m.t === 'stat') return; got.push(m); for (const w of waits.slice()) if (w.f(m)) { waits.splice(waits.indexOf(w), 1); w.res(m); } });
  const P = {
    ws, cid, name, got, code: codeOf(cid),
    ready: new Promise((res, rej) => { ws.on('open', res); ws.on('error', rej); }),
    send: m => ws.send(JSON.stringify(m)),
    wait(t, ms = 3000) {
      const f = typeof t === 'function' ? t : m => m.t === t;
      const have = got.find(f); if (have) { got.splice(got.indexOf(have), 1); return Promise.resolve(have); }
      return new Promise((res, rej) => { const w = {f, res: m => { got.splice(got.indexOf(m), 1); res(m); }}; waits.push(w); setTimeout(() => { if (waits.includes(w)) { waits.splice(waits.indexOf(w), 1); rej(new Error(name + ' timed out waiting for ' + (typeof t === 'string' ? t : 'a message'))); } }, ms); });
    },
    none: async (t, ms = 700) => { try { await P.wait(t, ms); return false; } catch (err) { return true; } },
    close: () => new Promise(r => { ws.on('close', r); ws.close(); })
  };
  return P;
}
async function hello(P) { await P.ready; P.send({t: 'hi', cid: P.cid, proto: 3}); const y = await P.wait('you'); P.send({t: 'me', card: {name: P.name, icon: 'Na', lab: 2, skin: 'gold'}, friends: []}); return y; }

try {
  const owner = phone('Owner', {gift: true}), kid = phone('Kid'), other = phone('Other');
  const yo = await hello(owner), yk = await hello(kid);
  ok(yo.gift === true, 'the owner\'s phone is told it may send gifts');
  ok(!('gift' in yk), 'a player\'s phone is not');

  // 1. a player can't send one, and what a gift holds is checked
  kid.send({t: 'gift', to: owner.code, g: {coins: 500}});
  ok((await kid.wait('err')).e === 'gift', 'a player who isn\'t the owner can\'t send a gift');
  ok(await owner.none('gift'), '...and nothing arrives');
  owner.send({t: 'gift', to: kid.code, g: {coins: 'lots', skins: ['<b>'], hack: 1}});
  ok((await owner.wait('err')).e === 'gift', 'a gift with nothing real in it is refused');
  owner.send({t: 'gift', to: owner.code, g: {coins: 5}});
  ok((await owner.wait('err')).e === 'gift', 'not to yourself');

  // 2. to someone who is there: it comes at once, amounts kept within reason
  owner.send({t: 'gift', to: kid.code, g: {coins: 5000000, bucks: 300, skins: ['gold', 'gold', 'toxic'], cards: {laser: 5, 'x y': 2}, cases: {large: 99}, pass: true, junk: [1]}});
  const gave = await owner.wait('gave');
  ok(gave.to === kid.code && /^g[a-z0-9]{6,30}$/.test(gave.id), 'the owner hears it is on its way: ' + gave.id);
  const g1 = await kid.wait('gift');
  ok(g1.id === gave.id && g1.from.name === 'Owner' && g1.from.skin === 'gold', 'the kid gets it at once, from the owner (name and colour)');
  ok(JSON.stringify(g1.g) === JSON.stringify({coins: 1000000, bucks: 300, skins: ['gold', 'toxic'], cards: {laser: 5}, cases: {large: 20}, pass: true}), 'what it holds is checked: ' + JSON.stringify(g1.g));

  // 3. not answered: it comes again with the next hello; answered: never again
  await kid.close();
  const kid2 = phone('Kid', {}, kid.cid); await hello(kid2);
  const again = await kid2.wait('gift');
  ok(again.id === gave.id, 'a phone that didn\'t answer gets it again when it comes back');
  kid2.send({t: 'took', id: gave.id});
  await new Promise(r => setTimeout(r, 300));
  await kid2.close();
  const kid3 = phone('Kid', {}, kid.cid); await hello(kid3);
  ok(await kid3.none('gift', 1200), 'once it answered, it never comes again');

  // 4. to someone who isn't there: it waits for them
  const away = id();
  owner.send({t: 'gift', to: codeOf(away), g: {bucks: 100}});
  const g2 = await owner.wait('gave');
  ok(g2.to === codeOf(away), 'a gift for someone who isn\'t online is taken too');
  const late = phone('Late', {}, away); await hello(late);
  const g3 = await late.wait('gift');
  ok(g3.id === g2.id && g3.g.bucks === 100, 'they get it when they open the game');
  late.send({t: 'took', id: g3.id});

  // 5. a phone can't answer for someone else's gift
  owner.send({t: 'gift', to: kid3.code, g: {coins: 100}});
  const g4id = (await owner.wait('gave')).id; await kid3.wait('gift');
  await hello(other); other.send({t: 'took', id: g4id});
  await new Promise(r => setTimeout(r, 300));
  await kid3.close();
  const kid4 = phone('Kid', {}, kid.cid); await hello(kid4);
  ok((await kid4.wait('gift')).id === g4id, 'another phone saying "took" doesn\'t take it away from them');
  kid4.send({t: 'took', id: g4id});

  // 6. the real owner: a server started with GIFTERS=<their code> (GIFTER_CID: the id of the phone that code is made from); no test flag
  if (process.env.GIFTER_CID) {
    const real = phone('Real', {}, process.env.GIFTER_CID), y = await hello(real);
    ok(y.gift === true, 'the phone whose code is in GIFTERS may send gifts');
    real.send({t: 'gift', to: kid4.code, g: {coins: 7}});
    ok((await real.wait('gave')).to === kid4.code, '...and does');
    const g = await kid4.wait('gift'); kid4.send({t: 'took', id: g.id});
    real.ws.close();
  } else console.log('(not tested: the GIFTERS secret; start the server with --var GIFTERS:<code> and pass GIFTER_CID)');

  for (const P of [owner, kid4, other, late]) P.ws.close();
} catch (err) { fail++; console.log('FAIL ', err && err.message || err); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
