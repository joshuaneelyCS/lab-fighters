// The Balance Lab's server against its protocol (server/src/balance.js): what anyone may read, signing in, who is turned away, the testing
// configuration, presets, publishing (only what was saved and seen), putting an older version back, and two pages open at once.
// Needs a local server with a key of its own:  npm run server:dev   (it sets LAB_KEY:local-balance-lab-key), then
// node tests/balance-server.test.mjs [ws://127.0.0.1:8799/ws] [key]
import { needServer } from './need-server.mjs';
import '../js/core/classes.js';
import '../js/balance.js';

const BASE = (process.argv[2] || 'ws://127.0.0.1:8799/ws').replace(/^ws/, 'http').replace(/\/ws$/, ''), KEY = process.argv[3] || 'local-balance-lab-key';
await needServer(BASE);
const B = globalThis.LFBalance;
let pass = 0, fail = 0;
const ok = (c, m, d = '') => { if (c) pass++; else { fail++; console.log('FAIL', m, d && JSON.stringify(d).slice(0, 400)); } };
const call = async (what, body = {}, q = '') => { const r = await fetch(`${BASE}/balance/${what}${q}`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }); return { status: r.status, ...await r.json() }; };
const read = async what => { const r = await fetch(`${BASE}/balance/${what}`); return { status: r.status, cors: r.headers.get('access-control-allow-origin'), ...await r.json() }; };
const made = over => { const cfg = B.defaults(); for (const [k, v] of Object.entries(over)) B.set(cfg, k, v); return { pack: B.pack(cfg), hash: B.hash(cfg) }; };
const n = Date.now() % 1000;   // (the local database remembers the last run: other numbers each time)

// 1. anyone may read what is out
const l0 = await read('live');
ok(l0.status === 200 && l0.cors === '*' && Number.isInteger(l0.v) && typeof l0.pack === 'object', 'anyone can read what is out', l0);

// 2. nobody gets in without the key, or does anything without being in
for (const k of ['', 'wrong', KEY + ' ', KEY.slice(0, -1), null, 12, ['x'], { a: 1 }, 'x'.repeat(5000)]) ok((await call('login', { key: k })).status === 403, 'a wrong key: turned away', k);
for (const w of ['all', 'test', 'preset', 'forget', 'code', 'publish', 'revert', 'out'])
  for (const t of [undefined, '', 'a'.repeat(48), "' OR 1=1 --", 5]) { const r = await call(w, { token: t, live: l0.v, v: 1, name: 'x', ...made({ 'spear.hp': 999 }) }); ok(r.status === 401 && r.e === 'token', `${w} without being signed in: refused`, { t, r }); }
ok((await fetch(`${BASE}/balance/all`)).status === 404 && (await fetch(`${BASE}/balance/publish`)).status === 404, 'nothing of the owner\'s can be read by opening an address');
ok((await read('live')).v === l0.v, 'and nothing of that went out');
for (const b of ['', '[]', 'null', '{', '"x"']) ok((await call('login', b)).status === 400, 'not JSON, or not a request: turned away', b);

// 3. signing in
const s = await call('login', { key: KEY }); ok(s.ok && /^[a-z2-7]{48}$/.test(s.token) && s.until > Date.now() + 3600000, 'the key lets you in, for a while', s);
const T = s.token;
let all = await call('all', { token: T }); ok(all.ok && Array.isArray(all.versions) && Array.isArray(all.presets) && !JSON.stringify(all).includes(KEY), 'and shows everything, never the key', Object.keys(all));

// 4. the testing configuration: saved, never sent to players
const rev0 = all.test ? all.test.rev : 0, A = made({ 'spear.hp': 60 + n, 'hand.on': false, 'well.lifeOn': false });
let r = await call('test', { token: T, base: rev0, name: 'Trying  things\n', ...A });
ok(r.ok && r.test.rev === rev0 + 1 && r.test.name === 'Trying things' && r.test.hash === A.hash && JSON.stringify(r.test.pack) === JSON.stringify(Object.fromEntries(Object.entries(A.pack).sort(([a], [b]) => a < b ? -1 : 1))), 'the testing configuration is saved', r);
ok((await read('live')).hash === l0.hash && (await read('live')).v === l0.v, 'players still get what they got');
const old = await call('test', { token: T, base: rev0, name: 'Older', ...made({ 'spear.hp': 1 }) });
ok(old.status === 409 && old.e === 'old' && old.test.hash === A.hash, 'one built on an older save is turned away, with the newer one', old);
for (const p of [null, [], 'x', { 'spear.hp': 'lots' }, { 'spear.hp': null }, { 'spear.hp': 1e9 }, { spear: 1 }, { '__proto__.x': 1 }, { 'a.b.c': 1 }, { 'SPEAR.hp': 1 }, Object.fromEntries(Array.from({ length: 2001 }, (_, i) => ['a.b' + i, 1]))])
  ok((await call('test', { token: T, base: rev0 + 1, name: 'x', hash: 'abc', pack: p })).status === 400, 'not a configuration: turned away', p && Object.keys(p).slice(0, 2));
ok((await call('test', { token: T, base: rev0 + 1, name: ' ', ...A })).e === 'name', 'it needs a name');

// 5. a phone may try it, with its code, and only read
const c1 = r.test.code; ok(/^[2-9A-HJ-NP-Z]{10}$/.test(c1), 'it has a code for a phone', c1);
const t1 = await read('try?code=' + c1.toLowerCase()); ok(t1.ok && t1.hash === A.hash && !('code' in t1) && !('rev' in t1), 'the code reads it', t1);
ok((await read('try?code=AAAAAAAAAA')).status === 404 && (await read('try')).status === 404, 'a made-up code reads nothing');
const c2 = (await call('code', { token: T })).test.code; ok(c2 !== c1 && (await read('try?code=' + c1)).status === 404 && (await read('try?code=' + c2)).ok, 'a new code puts the old one out');

// 6. publishing: the saved one, and only while nothing else went out meanwhile
ok((await call('publish', { token: T, live: l0.v, hash: 'zzz' })).e === 'changed', 'what was looked at isn\'t what is saved: nothing goes out');
ok((await call('publish', { token: T, live: l0.v + 5, hash: A.hash })).e === 'old', 'another version went out meanwhile: nothing goes out');
ok((await read('live')).v === l0.v, '(still nothing)');
const ch = [['spear.hp', 50, 60 + n], ['hand.on', true, false], ['bad path', 1, 2], ['a.b', 'x', 1]];
const p1 = await call('publish', { token: T, live: l0.v, hash: A.hash, name: 'First', note: 'why', changes: ch });
ok(p1.ok && p1.live.v > l0.v && p1.live.name === 'First' && p1.live.hash === A.hash, 'published', p1);
const l1 = await read('live'); ok(l1.v === p1.live.v && l1.pack['spear.hp'] === 60 + n && l1.pack['hand.on'] === false && !('note' in l1), 'every player gets it now', l1);
ok((await call('publish', { token: T, live: l1.v, hash: A.hash })).e === 'same', 'the same again: no new version');
all = await call('all', { token: T }); ok(all.versions[0].v === l1.v && all.versions[0].changes.length === 2 && all.versions[0].note === 'why' && all.versions[0].t > Date.now() - 60000, 'the history says what changed, when and why', all.versions[0]);

// 7. two pages at once: exactly one gets out
await call('test', { token: T, base: rev0 + 1, name: 'Second', ...made({ 'spear.hp': 2000 + n }) });
const h2 = made({ 'spear.hp': 2000 + n }).hash, race = await Promise.all([1, 2, 3, 4].map(() => call('publish', { token: T, live: l1.v, hash: h2 })));
ok(race.filter(x => x.ok).length === 1 && race.filter(x => x.status === 409).length === 3, 'four at once: one goes out', race.map(x => [x.status, x.e]));
const l2 = await read('live'); ok(l2.v === l1.v + 1 && l2.pack['spear.hp'] === 2000 + n, 'and it is the one players get');

// 8. back to an older version
ok((await call('revert', { token: T, live: l1.v, v: l1.v })).e === 'old', 'reverting what isn\'t out any more: refused');
const b = await call('revert', { token: T, live: l2.v, v: l1.v, changes: [['spear.hp', 2000 + n, 60 + n]] });
ok(b.ok && b.live.v === l2.v + 1 && b.live.back === l1.v && b.live.hash === A.hash, 'an older version goes out again, as a new one', b);
ok((await read('live')).hash === A.hash, 'players get it'); ok((await call('revert', { token: T, live: b.live.v, v: 999999 })).e === 'gone', 'one that never was: no');

// 9. presets
const P = made({ 'match.cdEarly': 0.8 });
const pr = await call('preset', { token: T, name: 'Faster ' + n, ...P }); ok(pr.ok && /^[a-z2-7]{12}$/.test(pr.id), 'a preset is kept', pr);
ok((await call('preset', { token: T, id: pr.id, name: 'Faster still ' + n, ...P })).id === pr.id, 'and saved over');
all = await call('all', { token: T }); ok(all.presets.some(x => x.id === pr.id && x.name === 'Faster still ' + n && x.pack['match.cdEarly'] === 0.8), 'it is there', all.presets);
await call('forget', { token: T, id: pr.id }); ok(!(await call('all', { token: T })).presets.some(x => x.id === pr.id), 'and gone when it is deleted');

// 10. back to what it was, and out
await call('test', { token: T, base: (await call('all', { token: T })).test.rev, name: 'Standard Balance', ...made({}) });
const z = await call('publish', { token: T, live: b.live.v, hash: made({}).hash }); ok(z.ok && Object.keys(z.live.pack).join() === 'match.era', 'the built-in numbers go out as an empty pack, but for the mark of which game it is for', z);
ok((await call('out', { token: T })).ok && (await call('all', { token: T })).status === 401, 'signed out: the token is dead');
if (process.argv[2] !== 'nolimit') { let slow = 0; for (let i = 0; i < 40; i++) if ((await call('login', { key: 'guess' + i }, '?net=10.1.2.' + (n % 250))).status === 429) slow++; ok(slow > 5, 'guessing at the key is slowed down', slow); }

console.log(`${fail ? 'FAILED' : 'PASS'}  ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
