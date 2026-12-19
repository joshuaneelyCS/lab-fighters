// The accounts server against its protocol (server/src/accounts.js): making an account, keeping and loading a save, two phones on
// one account, codes for another phone, Sign in with Apple (with tokens signed here: the local server takes this test's keys
// for Apple's), the older copies, signing out, deleting, and what it must turn away. Needs npm run server:dev, then
// node tests/account-server.test.mjs [ws://127.0.0.1:8799/ws]
import http from 'http';
import { readFileSync } from 'fs';
import { webcrypto as C } from 'crypto';
import { needServer } from './need-server.mjs';

const BASE = (process.argv[2] || 'ws://127.0.0.1:8799/ws').replace(/^ws/, 'http').replace(/\/ws$/, '');
await needServer(BASE);
let pass = 0, fail = 0;
const ok = (c, m, d = '') => { if (c) pass++; else { fail++; console.log('FAIL', m, d && JSON.stringify(d).slice(0, 300)); } };
const call = async (what, body = {}, q = '') => { const r = await fetch(`${BASE}/account/${what}${q}`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }); return Object.assign({ status: r.status }, await r.json()); };
const save = (name, coins, more = {}) => ({ format: 'lf-account', v: 1, level: 3, cid: 'c'.repeat(16), save: { sv: 2, name, ob: { v: 9 }, pro: { rp: 120, xp: 60, coins, bucks: 5, stats: { matches: 9, wins: 4 }, ...more } } });
const hex = async s => Buffer.from(await C.subtle.digest('SHA-256', new TextEncoder().encode(s))).toString('hex');

// Apple's part, played here: two keys, only the first of them published
const pair = () => C.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const KID = 'K' + Math.random().toString(36).slice(2, 10);   // a new name for each run's key, as Apple's have: the server remembers a key by its name for hours
const real = await pair(), fake = await pair(), jwk = await C.subtle.exportKey('jwk', real.publicKey);
const srv = http.createServer((q, r) => r.end(JSON.stringify({ keys: [{ ...jwk, kid: KID, alg: 'RS256', use: 'sig' }] }))).listen(8796, '127.0.0.1');
const NONCE = 'n'.repeat(32), b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function token(sub, o = {}, key = real, head = {}) {
  const now = Math.floor(Date.now() / 1000), t = b({ alg: 'RS256', kid: KID, ...head }) + '.' + b({ iss: 'https://appleid.apple.com', aud: 'com.joshuaneely.labfighters', exp: now + 600, iat: now, sub, nonce: await hex(NONCE), ...o });
  return t + '.' + Buffer.from(await C.subtle.sign('RSASSA-PKCS1-v1_5', key.privateKey, new TextEncoder().encode(t))).toString('base64url');
}
const apple = async (sub, key, o, k, h) => call('apple', { key, nonce: NONCE, jwt: await token(sub, o, k, h) });
const who = 'sub-' + Math.random().toString(36).slice(2);   // (the local database remembers the last run)

try {
  // 1. a new account, its first save, and back again
  const A = await call('new');
  ok(A.ok && /^[a-z2-7]{16}$/.test(A.id) && A.key.startsWith(A.id + '.') && A.key.length === 57, 'a new account with a key of its own', A);
  const e = await call('load', { key: A.key }); ok(e.ok && e.rev === 0 && e.doc === null && !e.apple, 'it is empty', e);
  const s1 = await call('save', { key: A.key, base: 0, sum: 's1', doc: save('Alice', 100) }); ok(s1.ok && s1.rev === 1, 'the first save is kept', s1);
  const l1 = await call('load', { key: A.key }); ok(l1.rev === 1 && l1.sum === 's1' && l1.doc.save.name === 'Alice' && l1.doc.save.pro.coins === 100, 'and comes back whole', l1);
  ok((await call('load', { key: A.key, rev: 1 })).doc === null, 'a phone that has it already is not sent it again');

  // 2. two phones: one that built on an older save is told so, and nothing of the newer one is lost
  const s2 = await call('save', { key: A.key, base: 1, sum: 's2', doc: save('Alice', 200) }); ok(s2.rev === 2, 'the next save');
  const s3 = await call('save', { key: A.key, base: 1, sum: 's3', doc: save('Alice', 300) });
  ok(s3.status === 409 && s3.e === 'old' && s3.rev === 2 && s3.sum === 's2' && s3.doc.save.pro.coins === 200, 'a save built on an older one is turned away, with the newer one', s3);
  ok((await call('load', { key: A.key })).doc.save.pro.coins === 200, 'which is still there');
  const race = await Promise.all([1, 2, 3, 4, 5, 6].map(i => call('save', { key: A.key, base: 2, sum: 'r' + i, doc: save('Alice', 1000 + i) })));
  ok(race.filter(r => r.ok).length === 1 && race.filter(r => r.status === 409).length === 5, 'six phones saving at once: exactly one gets in', race.map(r => r.status));

  // 3. a code brings another phone in, once
  const c = await call('code', { key: A.key }); ok(c.ok && /^[2-9A-HJ-NP-Z]{8}$/.test(c.code) && c.until > Date.now() + 500000, 'a code for another phone', c);
  const j = await call('join', { code: c.code.slice(0, 4).toLowerCase() + '-' + c.code.slice(4) });
  ok(j.ok && j.id === A.id && j.key !== A.key && j.rev === 3 && j.doc.save.name === 'Alice', 'typed on the other phone (any case, with a dash): the same account, a key of its own, and the save', j);
  ok((await call('join', { code: c.code })).e === 'code', 'the same code again: nothing');
  const c1 = await call('code', { key: A.key }), c2 = await call('code', { key: A.key });
  ok((await call('join', { code: c1.code })).e === 'code' && (await call('join', { code: c2.code })).ok, 'a newer code puts the older one out');
  for (const x of ['', 'AAAA', 'ZZZZZZZZ', "' OR 1=1 --", null, 12345678, ['ABCDEFGH']]) ok((await call('join', { code: x })).e === 'code', 'a made-up code: nothing', x);

  // 4. Sign in with Apple
  ok((await apple(who, A.key)).linked === true, 'Apple is added to this account');
  ok((await call('load', { key: A.key })).apple === true && (await apple(who, A.key)).linked === true, 'and it says so (again: no harm)');
  const ap = await apple(who); ok(ap.ok && ap.id === A.id && ap.apple && ap.doc.save.name === 'Alice' && ap.key !== A.key, 'a new phone signs in with Apple: the same account and its save', ap);
  const B = await call('new'); await call('save', { key: B.key, base: 0, sum: 'b1', doc: save('Bob', 7) });
  const bj = await apple(who, B.key); ok(bj.ok && !bj.linked && bj.id === A.id && bj.doc.save.name === 'Alice', 'a phone with a game of its own signs in: it is given the account Apple knows (and chooses)', bj);
  ok((await call('load', { key: B.key })).doc.save.name === 'Bob', 'its own is still there until it has chosen');
  ok((await apple(who + 'x', A.key)).e === 'linked', 'another Apple id can\'t take over an account that has one');
  const nw = await apple(who + 'new'); ok(nw.ok && nw.rev === 0 && nw.apple && nw.doc === null, 'an Apple id nobody has used, on a phone without an account: a new one', nw);
  const now = Math.floor(Date.now() / 1000);
  for (const [why, t] of [['signed with another key', await token(who, {}, fake)], ['for another app', await token(who, { aud: 'com.someone.else' })], ['not from Apple', await token(who, { iss: 'https://evil.example' })],
    ['run out', await token(who, { exp: now - 5 })], ['from an hour ago', await token(who, { iat: now - 3600 })], ['made for another request', await token(who, { nonce: 'x' })], ['with no signature', (await token(who, {}, real, { alg: 'none' })).replace(/[^.]+$/, '')],
    ['with an unknown key', await token(who, {}, real, { kid: 'K9' })], ['changed after signing', (await token(who + 'q')).replace(/\.[^.]+\./, '.' + b({ iss: 'https://appleid.apple.com', aud: 'com.joshuaneely.labfighters', exp: now + 600, iat: now, sub: who, nonce: await hex(NONCE) }) + '.')], ['nonsense', 'a.b.c'], ['missing', null]])
    ok((await call('apple', { nonce: NONCE, jwt: t })).e === 'apple', 'an Apple token ' + why + ' is turned away');
  ok((await call('apple', { nonce: 'other'.repeat(8), jwt: await token(who) })).e === 'apple', 'an Apple token caught on the way is no use without its secret');

  // 5. keys: no key, a wrong one, someone else's account
  const [id, sec] = A.key.split('.');
  for (const x of [undefined, '', 'nope', id + '.' + 'a'.repeat(40), B.id + '.' + sec, id + '.' + sec.slice(1), { a: 1 }]) ok((await call('load', { key: x })).status === 401, 'not this key', x);
  ok((await call('save', { key: B.id + '.' + sec, base: 1, sum: 'x', doc: save('Mallory', 1) })).status === 401, 'nobody saves into someone else\'s account');

  // 6. what isn't a save
  for (const d of [null, 'x', [], {}, { format: 'lf-account' }, { format: 'other', save: {} }]) ok((await call('save', { key: B.key, base: 1, sum: '', doc: d })).e === 'doc', 'not a save', d);
  ok((await call('save', { key: B.key, base: 1, sum: '', doc: { ...save('Bob', 1), pad: 'x'.repeat(320000) } })).status === 413, 'a save of a size no game has');
  ok((await call('load', '{nope')).e === 'json' && (await call('nothing', { key: B.key })).e === 'what', 'nonsense gets an answer');
  ok((await fetch(BASE + '/account/load')).status === 405, 'only a POST');
  const odd = await call('save', { key: B.key, base: 1, sum: 'o', doc: { format: 'lf-account', level: -4, save: { name: { a: 1 }, pro: { rp: 'NaN', coins: 1e99, stats: null } } } }); ok(odd.ok && odd.rev === 2, 'odd numbers in a save are kept as they are (the phone cleans what it loads)', odd);

  // 7. the copy not chosen, signing out, deleting
  ok((await call('other', { key: A.key, doc: save('Alice', 1) })).ok, 'the save a player didn\'t choose is put by');
  ok((await call('out', { key: j.key })).ok && (await call('load', { key: j.key })).status === 401 && (await call('load', { key: A.key })).ok, 'signing one phone out leaves the others in');
  ok((await call('out', { key: B.key })).gone === true, 'an account nothing can reach any more goes with its last phone');
  for (const k of [A.key, ap.key, bj.key]) ok(!(await call('out', { key: k })).gone, 'with Apple it stays');
  const back = await apple(who); ok(back.id === A.id && back.doc.save.name === 'Alice', 'and is there when they sign in again');
  ok((await call('delete', { key: back.key })).ok && (await call('load', { key: back.key })).status === 401, 'deleted');
  const again = await apple(who); ok(again.ok && again.id !== A.id && again.rev === 0, 'gone for good: the same Apple id starts a new one', again);
  for (const k of [again.key, nw.key]) await call('delete', { key: k });

  // 8. the leaderboard: the most Chemical X first, then the most wins; yours marked; your place; nobody's account told; no score that can't be
  const WIN = +/const rating = \{\s*win: (\d+)/.exec(readFileSync(new URL('../js/config.js', import.meta.url), 'utf8'))[1];       // what a win gives
  const P = [], W = 14e6 + Math.floor(Math.random() * 2e6), at = W * WIN;          // (far over anything another run left behind)
  for (const [name, rp, wins, matches, skin] of [['Second', at + 5, W + 3, W + 9, 'gold'], ['First', at + 9, W + 1, W + 2, 'frost'], ['Third', at + 5, W + 2, W + 9, 'x"><b>'], ['Idle', at + 99, 0, 0, 'gold'],
    ['Unbeaten', at, W, W, ''], ['Faked', at + 2 * WIN + 1, W + 2, W + 9, 'gold'], ['Dev tools', at + 6000, 1, 1, '']]) {
    const a = await call('new'), d = save(name, 1, { skin }); d.save.pro.rp = rp; d.save.pro.stats = { matches, wins }; P.push(a); await call('save', { key: a.key, base: 0, sum: name, doc: d });
  }
  const T = await call('top', { key: P[2].key }), mine = T.top.filter(p => p.rp >= at);
  ok(T.ok && T.top.length <= 10 && mine.map(p => p.name).join() === 'First,Second,Third,Unbeaten', 'the best first; the same Chemical X: the most wins first; nobody who has not played', mine);
  ok(mine.every((p, i) => !!p.me === (i === 2)) && T.me.rp === at + 5 && T.me.n === T.top.findIndex(p => p.me) + 1, 'yours is marked, with your place', T.me);
  ok(mine[0].skin === 'frost' && mine[1].skin === 'gold' && mine[2].skin === '' && T.top.every(p => Object.keys(p).every(k => ['name', 'rp', 'skin', 'me'].includes(k))), 'a name, its Chemical X and its robot\'s colour, and nothing else', mine);
  const N = await call('top', {}); ok(N.ok && N.me === null && N.top.length === T.top.length && !N.top.some(p => p.me), 'a phone without an account sees it too', N.me);
  ok((await call('top', { key: P[3].key })).me === null, 'no matches yet: no place');
  ok(!T.top.some(p => /Faked|Dev tools/.test(p.name)) && mine.some(p => p.name === 'Unbeaten'), 'more Chemical X than the wins can have given: not on it; exactly that much: on it', mine);
  ok((await call('top', { key: P[5].key })).me === null && (await call('load', { key: P[5].key })).doc.save.pro.rp === at + 2 * WIN + 1, 'nor has that player a place, but their account is as it was');
  for (const p of P) await call('delete', { key: p.key });
  ok(!(await call('top', {})).top.some(p => p.rp >= at), 'a deleted account is off it');

  // 9. knocking too often (each network has its own count)
  const net = '?net=10.9.' + Math.floor(Math.random() * 250) + '.' + Math.floor(Math.random() * 250); let no = 0;
  for (let i = 0; i < 30; i++) if ((await call('join', { code: 'ZZZZZZZZ' }, net)).status === 429) no++;
  ok(no >= 5, 'guessing codes is slowed down', no);
  ok((await call('join', { code: 'ZZZZZZZZ' }, net + '1')).status === 404, 'for that network only');

  // 10. the matchmaking beside it is as it was
  ok(typeof (await (await fetch(BASE + '/stat')).json()).online === 'number', 'the lobby still answers');
} catch (err) { fail++; console.log('FAIL', err.stack || err); }
srv.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
