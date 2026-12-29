// The matchmaking server's Social messages (server/src/index.js): friend codes, players near you (the same network, or
// close by), friends online and those who added you, and challenges that start a friendly duel. Runs against a local
// server started with the test flag, which lets each phone pretend to be on its own network and place:
//   npm run server:dev   (it passes --var LF_TEST:1), then node tests/social-server.test.mjs [ws://127.0.0.1:8799/ws]
import WebSocket from 'ws';
import crypto from 'crypto';
import { readFileSync } from 'fs';
import { needServer } from './need-server.mjs';

const URL = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(URL);
const PROTO = +/const PROTO = (\d+)/.exec(readFileSync(new globalThis.URL('../server/src/index.js', import.meta.url), 'utf8'))[1];   // the duel's version this server speaks
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const id = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8);
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const codeOf = cid => Array.from(crypto.createHash('sha256').update('lf-friend:' + cid).digest().subarray(0, 8), b => ABC[b % 32]).join('');
const run = id().slice(0, 6);   // this run's own made-up networks, so other phones on the same local server don't count as near

function phone(name, where = {}, cid = id()) {
  const q = new URLSearchParams(); if (where.net) q.set('net', run + where.net); if (where.geo) q.set('geo', where.geo); if (where.colo) q.set('colo', run + where.colo); if (where.quiet) q.set('quiet', where.quiet);
  const ws = new WebSocket(URL + (q.size ? '?' + q : '')), got = [], waits = [];
  ws.on('message', d => { const s = String(d), m = s === 'pong' ? {t: 'pong'} : JSON.parse(s); if (m.t === 'soc') { P.lists = m; return; } got.push(m); for (const w of waits.slice()) if (w.f(m)) { waits.splice(waits.indexOf(w), 1); w.res(m); } });
  const P = {
    ws, cid, name, got, code: codeOf(cid),
    ready: new Promise((res, rej) => { ws.on('open', res); ws.on('error', rej); }),
    send: m => ws.send(typeof m === 'string' ? m : JSON.stringify(m)),
    wait(t, ms = 3000) {
      const f = typeof t === 'function' ? t : m => m.t === t;
      const have = got.find(f); if (have) { got.splice(got.indexOf(have), 1); return Promise.resolve(have); }
      return new Promise((res, rej) => { const w = {f, res: m => { got.splice(got.indexOf(m), 1); res(m); }}; waits.push(w); setTimeout(() => { if (waits.includes(w)) { waits.splice(waits.indexOf(w), 1); rej(new Error(name + ' timed out waiting for ' + (typeof t === 'string' ? t : 'a message'))); } }, ms); });
    },
    // wait until the newest Social lists pass f
    async soc(f = () => true, ms = 4000) {
      const end = Date.now() + ms;
      while (!(P.lists && f(P.lists))) { if (Date.now() > end) throw new Error(name + ': no Social list like that, last ' + JSON.stringify(P.lists)); await sleep(50); }
      return P.lists;
    },
    me: (friends = [], busy = false) => P.send({t: 'me', card: {name, icon: 'Na', lab: 2}, friends, busy}),
    close: () => ws.close()
  };
  return P;
}
async function online(P, friends) { await P.ready; P.send({t: 'hi', cid: P.cid, proto: P.proto || PROTO});
  const y = await P.wait('you'); P.me(friends); return y; }
const codes = l => (l || []).map(c => c.code).sort().join(',');

try {
  // 1. a friend code, made from the phone's id the same way the game makes it
  const A = phone('Alice', {net: 'home'}), B = phone('Bob', {net: 'home'}), C = phone('Cara', {net: 'cafe', geo: '51.50,-0.12'}), D = phone('Dan', {net: 'far', geo: '40.71,-74.00'});
  const E = phone('Eve', {net: 'office', geo: '51.52,-0.10'});   // a few km from Cara
  const ya = await online(A);
  ok(ya.code === A.code && /^[2-9A-HJ-NP-Z]{8}$/.test(ya.code), 'the code is the hash of the id: ' + ya.code + ' vs ' + A.code);
  await Promise.all([online(B), online(C), online(D, [A.code]), online(E)]);

  // 2. near: the same network, or close by; never yourself; nobody far away
  const sa = await A.soc(m => m.near.length >= 1);
  ok(codes(sa.near) === B.code, 'Alice sees Bob (same network) and no one else near: ' + codes(sa.near));
  ok(sa.near[0].name === 'Bob' && sa.near[0].lab === 2 && sa.near[0].busy === false, 'a nearby player shows name, lab, not busy');
  const sc = await C.soc(m => m.near.length >= 1);
  ok(codes(sc.near) === E.code, 'Cara sees Eve (a few km away) and not Dan (another city): ' + codes(sc.near));
  const sd = await D.soc();
  ok(sd.near.length === 0, 'Dan, far from everyone, has nobody near');
  // phones on mobile data are often placed tens of km off, or at a country's middle (the owner, 2026-12-17: a friend in the same room
  // never showed): after the close ones, the same area (150 km) and then the same Cloudflare data centre count as near too
  const K = phone('Kim', {net: 'k', geo: '40.23,-111.66'}), Pt = phone('Pat', {net: 'p', geo: '40.30,-111.70'}), L = phone('Lee', {net: 'l', geo: '40.76,-111.89'});
  const M = phone('Mo', {net: 'm', geo: '37.75,-97.82', colo: 'x'}), N = phone('Ned', {net: 'n', geo: '47.61,-122.33', colo: 'x'}), Ol = phone('Oli', {net: 'o', colo: 'x'});
  await Promise.all([K, Pt, L, M, N, Ol].map(P => online(P)));
  const sk = await K.soc(m => m.near.length >= 2);
  ok(sk.near.map(c => c.name).join() === 'Pat,Lee', 'Kim sees Pat (8 km) and then Lee (60 km away), nearest first, and no one else: ' + sk.near.map(c => c.name).join());
  const sn = await N.soc(m => m.near.length >= 2);
  ok(sn.near.map(c => c.name).join() === 'Mo,Oli', 'Ned sees Mo and Oli, placed far off but on the same data centre, and not Kim or Lee: ' + sn.near.map(c => c.name).join());
  ok(!(await D.soc()).near.length && !(await L.soc()).near.some(c => c.name === 'Mo'), 'and still nobody for Dan, and no Mo for Lee');
  L.send({t: 'ask', to: K.code});
  ok((await K.wait('asked')).from.code === L.code, 'a player in the same area can be challenged');
  for (const P of [K, Pt, L, M, N, Ol]) P.close();
  ok(sd.friends.length === 0, 'Dan added Alice, but she isn\'t online for him until she has him too');
  const sa2 = await A.soc(m => m.fans.length >= 1);
  ok(codes(sa2.fans) === D.code && sa2.fans[0].name === 'Dan', 'Alice is told Dan added her (so her game can add him back)');
  D.send({t: 'ask', to: A.code});
  ok((await D.wait('err')).e === 'gone', 'no challenges to a friend who hasn\'t added you back');
  A.me([D.code]);                    // what her game does by itself
  const sd2 = await D.soc(m => m.friends.length >= 1);
  ok(codes(sd2.friends) === A.code && sd2.friends[0].name === 'Alice', 'once she has him too, Alice shows online for Dan');
  ok((await A.soc(m => m.fans.length === 0 && m.friends.length === 1)).friends[0].code === D.code, 'and Dan for Alice');

  // 3. a challenge to someone who is neither near nor a friend is refused
  C.send({t: 'ask', to: A.code});
  ok((await C.wait('err')).e === 'gone', 'no challenges to strangers far away');

  // 4. a challenge turned down
  A.send({t: 'ask', to: B.code});
  const as = await B.wait('asked');
  ok(as.from.code === A.code && as.from.name === 'Alice', 'Bob is asked by Alice');
  B.send({t: 'reply', to: A.code, yes: false});
  const no = await A.wait('reply'); ok(no.from === B.code && no.yes === false, 'Alice hears no');

  // 5. a challenge taken back
  A.send({t: 'ask', to: B.code}); await B.wait('asked');
  A.send({t: 'unask'});
  ok((await B.wait('unasked')).from === A.code, 'Bob hears it was taken back');
  B.send({t: 'reply', to: A.code, yes: true});
  ok((await B.wait('err')).e === 'gone', 'too late to accept it');

  // 6. a friend far away accepts: a friendly duel, the one who asked hosts, relayed like a matched one
  D.send({t: 'ask', to: A.code});
  ok((await A.wait('asked')).from.code === D.code, 'a friend far away can challenge');
  A.send({t: 'reply', to: D.code, yes: true});
  const [md, ma] = await Promise.all([D.wait('match'), A.wait('match')]);
  ok(md.duel && ma.duel && md.me === 'a' && ma.me === 'b' && md.mid === ma.mid, 'a friendly duel, Dan (who asked) hosts');
  ok(md.foe.name === 'Alice' && ma.foe.name === 'Dan', 'each gets the other\'s name');
  D.send({t: 'p', p: {g: {n: 3}}});
  ok((await A.wait('p')).p.g.n === 3, 'the duel is relayed');
  const sb = await B.soc(m => m.near.some(c => c.code === A.code && c.busy));
  ok(sb, 'Alice shows busy to Bob while she duels');
  B.send({t: 'ask', to: A.code});
  ok((await B.wait('err')).e === 'busy', 'no challenges to someone in a duel');
  A.send({t: 'bye'});
  ok((await D.wait('gone')).why === 'left', 'leaving the duel tells the other');
  await B.soc(m => m.near.some(c => c.code === A.code && !c.busy));
  ok(true, 'Alice is free again afterwards');

  // 7. two who challenge each other go straight into the duel
  A.send({t: 'ask', to: B.code}); await B.wait('asked');
  B.send({t: 'ask', to: A.code});
  const [m1, m2] = await Promise.all([A.wait('match'), B.wait('match')]);
  ok(m1.duel && m2.duel && m1.mid === m2.mid && m1.me === 'a', 'asking each other: the first to ask hosts');
  A.send({t: 'bye'}); await B.wait('gone');

  // 8. a battle (busy), a ranked search, or leaving takes your challenge back
  A.send({t: 'ask', to: B.code}); await B.wait('asked');
  A.me([D.code], true);
  ok((await B.wait('unasked')).from === A.code, 'starting a battle takes the challenge back');
  A.me([D.code], false);
  await B.soc(m => m.near.some(c => c.code === A.code && !c.busy));   // (the two phones' messages can cross: once the lobby knows she's free)
  B.send({t: 'ask', to: A.code}); await A.wait('asked');
  A.send({t: 'find', prof: {name: 'Alice'}}); await A.wait('queued');
  const nb = await B.wait('reply'); ok(nb.from === A.code && nb.yes === false, 'a ranked search turns down challenges waiting for you');
  A.send({t: 'cancel'}); await A.wait('cancelled');
  A.send({t: 'ask', to: B.code}); await B.wait('asked');
  A.close();
  ok((await B.wait('unasked')).from === A.code, 'closing the game takes the challenge back');
  const sb2 = await B.soc(m => !m.near.some(c => c.code === A.code));
  ok(sb2, 'and Alice is no longer near');

  // 9. removing a friend: no longer online for each other, and no challenges unless near; and no flood of challenges
  C.me([D.code]); D.me([C.code]);
  await D.soc(m => m.friends.some(c => c.code === C.code));
  D.me([]);                          // Dan removes Cara
  ok(!(await C.soc(m => !m.friends.some(c => c.code === D.code))).friends.length, 'removed: Dan is no longer online for Cara');
  C.send({t: 'ask', to: D.code});
  ok((await C.wait('err')).e === 'gone', 'and she can\'t challenge him');
  for (let i = 0; i < 13; i++) C.send({t: 'ask', to: E.code});
  ok((await C.wait(m => m.t === 'err' && m.e === 'slow', 3000).catch(() => null)) !== null, 'too many challenges in a minute are refused');
  C.send({t: 'unask'});

  // 10. two games that can't duel each other (one of them not updated yet: another PROTO) see each other, but a challenge goes nowhere
  const N1 = phone('Nia', {net: 'mill'}), N2 = Object.assign(phone('Ned', {net: 'mill'}), {proto: PROTO - 1}); await Promise.all([online(N1, []), online(N2, [])]);
  await N1.soc(m => m.near.some(c => c.code === N2.code)); N1.send({t: 'ask', to: N2.code});
  ok((await N1.wait('err')).e === 'busy' && !N2.got.some(m => m.t === 'asked'), 'a phone whose game speaks another version of the duel can\'t be challenged, and hears nothing of it');

  // 11. an older game (no 'me') never shows up
  const O = phone('Old', {net: 'home'}); await O.ready; O.send({t: 'hi', cid: O.cid, proto: 1}); await O.wait('stat');
  await sleep(900);
  const sb3 = await B.soc(() => true, 1500).catch(() => null);
  ok(!sb3 || !sb3.near.some(c => c.name === 'Old'), 'a phone that never says who it is stays invisible');

  // 12. a phone that was put away: still connected, but not a word from it. (quiet: how long that takes, shorter for the test; pings count)
  const F = phone('Finn', {net: 'den', quiet: 1500}), G = phone('Gus', {net: 'den', quiet: 1500}), beat = setInterval(() => G.send('ping'), 400);
  await Promise.all([online(F, [G.code]), online(G, [F.code])]);
  await G.soc(m => m.near.some(c => c.code === F.code) && m.friends.some(c => c.code === F.code));
  const t0 = Date.now(); await G.soc(m => !m.near.length && !m.friends.length, 6000);
  ok(Date.now() - t0 < 5000, 'Finn, put away, leaves Gus\'s lists with nobody doing anything');
  ok(F.ws.readyState === 1, 'though his phone is still connected');
  G.send({t: 'ask', to: F.code});
  ok((await G.wait('err')).e === 'gone', 'and a challenge to him is refused at once, not left to wait');
  await sleep(2500);
  ok(F.lists.near.some(c => c.code === G.code) && F.lists.friends.some(c => c.code === G.code), 'Gus, whose phone pings, stays on Finn\'s');
  F.me([G.code]);                    // what his game says as he opens it again
  await G.soc(m => m.near.some(c => c.code === F.code) && m.friends.some(c => c.code === F.code), 1500);
  ok(true, 'back in the game, he shows at once');
  G.send({t: 'ask', to: F.code});
  ok((await F.wait('asked')).from.code === G.code, 'and can be challenged');
  clearInterval(beat); F.close(); G.close();

  for (const P of [B, C, D, E, O]) P.close();
} catch (err) { fail++; console.log('FAIL', err.message); }
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
