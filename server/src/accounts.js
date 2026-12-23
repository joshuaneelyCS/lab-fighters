// Players' accounts: where a saved game lives besides the phone it is played on. A Cloudflare D1 database (server/migrations)
// behind a few requests; the phone's side is js/net/account.js.
//
// A player gets an account without being asked anything: the phone asks for one and keeps its key. The game goes on being saved
// on the phone first, always; the account holds the latest copy, so it comes back on a new phone or after the app was deleted.
// Ways back in: the key itself (the iPhone app keeps it in the Keychain), Sign in with Apple, or a code from a phone that is in.
//
// Every request is a POST with a JSON body (sent as text/plain, so a browser needs no second request to ask first), and answers
// {ok: true, ...} or {ok: false, e}. key: "<account>.<secret>".
//   /account/new    {}                            {id, key}: a new, empty account
//   /account/load   {key, rev}                    {id, apple, rev, sum, t, doc}: the save (doc: null if it is still rev)
//   /account/save   {key, base, sum, doc, keep}   {rev, t}; or 409 {e: 'old', rev, sum, t, doc} if base isn't the latest any more.
//                                                 keep: the save this replaces goes into the history (the player chose against it)
//   /account/other  {key, doc}                    the save a phone held that the player didn't choose: into the history
//   /account/code   {key}                         {code, until}: to bring another phone in
//   /account/join   {code}                        {id, key, ...as load}: that other phone
//   /account/apple  {key?, jwt, nonce}            {linked: true}: this account has Apple now; or, if that Apple id has an account
//                                                 already, {id, key, ...as load}: that one. Without a key: theirs, or a new one
//   /account/out    {key}                         this phone is signed out. An account nothing can reach any more is deleted
//   /account/delete {key}                         the account and everything kept for it, gone
//   /account/top    {key?}                        the leaderboard: {top: [{name, rp, skin, me?}], me}: the players with the most Chemical
//                                                 X, best first. With a key: me marks yours, and me: {n, rp} is your place (null: none yet).
//                                                 Nothing about anybody but what a match against them shows
const CORS = {'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store'};
const MAX_DOC = 300000;      // characters; a save is around 10,000
const CODE_MS = 10 * 60000;  // how long a code for another phone is good
const DAY = 86400000;
const KEPT = 12;             // older copies of a save kept for each account
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';   // no 0/O or 1/I to mix up
const APPLE = {iss: 'https://appleid.apple.com', aud: 'com.joshuaneely.labfighters', keys: 'https://appleid.apple.com/auth/keys'};   // aud: the app's bundle id

const bytes = n => crypto.getRandomValues(new Uint8Array(n));
const rid = n => Array.from(bytes(n), b => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');
const hex = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), b => b.toString(16).padStart(2, '0')).join('');
const int = (v, hi = 1e9) => Math.max(0, Math.min(hi, Math.floor(Number(v)) || 0));
const reply = (o, status = 200) => Response.json(o, {status, headers: CORS});
const no = (e, status = 400, more) => reply(Object.assign({ok: false, e}, more), status);
const yes = o => reply(Object.assign({ok: true}, o));

// what a player's row says at a glance, read out of their save
function glance(doc) {
  const s = doc.save && typeof doc.save === 'object' ? doc.save : {}, p = s.pro && typeof s.pro === 'object' ? s.pro : {}, n = p.stats && typeof p.stats === 'object' ? p.stats : {};
  return [String(s.name || '').replace(/[\u0000-\u001f\u007f-\u009f]/g, '').slice(0, 16), int(doc.level, 9999) || 1, int(p.rp), int(p.xp), int(p.coins), int(p.bucks), int(n.matches), int(n.wins)];
}

// the leaderboard: the most Chemical X, then the most wins, then who was here first. Only players who have played, and only a score that can be
// real: no more than WIN for each of their wins (a save made with the developer tools, or changed, is left off; the account itself is untouched).
// WIN is what a win gives at the very most (LF_CONFIG.rating.win, js/config.js): raise it here, and deploy, before the game gives more.
// The list is the same for everybody, so it is looked up at most once a minute
const TOPS = 10, TOP_MS = 60000, WIN = 30, RANKED = `matches > 0 AND rp > 0 AND rp <= wins * ${WIN}`;
let best = null, bestT = 0;
async function leaders(DB, now, fresh) {
  if (!best || fresh || now - bestT > TOP_MS) {
    const r = await DB.prepare(`SELECT id, name, rp, json_extract(doc, '$.save.pro.skin') AS skin FROM accounts WHERE ${RANKED} ORDER BY rp DESC, wins DESC, created LIMIT ${TOPS}`).all();
    best = r.results.map(p => ({id: p.id, name: String(p.name || '').replace(/\s+/g, ' ').trim(), rp: p.rp, skin: /^[a-z]{1,16}$/.test(p.skin || '') ? p.skin : ''})); bestT = now;
  }
  return best;
}
async function place(DB, id) {        // where one player stands
  const p = await DB.prepare(`SELECT rp, wins, created FROM accounts WHERE id = ? AND ${RANKED}`).bind(id).first(); if (!p) return null;
  const n = await DB.prepare(`SELECT COUNT(*) AS n FROM accounts WHERE ${RANKED} AND (rp > ?1 OR rp = ?1 AND (wins > ?2 OR wins = ?2 AND created < ?3))`).bind(p.rp, p.wins, p.created).first();
  return {n: n.n + 1, rp: p.rp};
}

// Sign in with Apple: the token the phone got from Apple, checked against Apple's own keys. Gives Apple's id for the player, or null
let keys = null, keysT = 0;
async function appleKeys(env, fresh) {
  if (!keys || fresh || Date.now() - keysT > 6 * 3600000) {
    const r = await fetch(env.LF_TEST === '1' ? 'http://127.0.0.1:8796/keys' : APPLE.keys);   // (tests/account-server.test.mjs signs its own)
    if (!r.ok) throw new Error('apple keys ' + r.status);
    keys = (await r.json()).keys || []; keysT = Date.now();
  }
  return keys;
}
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function appleId(env, jwt, nonce) {
  const part = String(jwt || '').split('.'); if (part.length !== 3 || jwt.length > 4000) return null;
  let head, body, sig;
  try { [head, body] = part.slice(0, 2).map(s => JSON.parse(new TextDecoder().decode(b64(s)))); sig = b64(part[2]); } catch (err) { return null; }
  if (!head || head.alg !== 'RS256' || !body) return null;
  const find = async fresh => (await appleKeys(env, fresh)).find(k => k.kid === head.kid && k.kty === 'RSA');
  const k = await find(false) || await find(true); if (!k) return null;
  const key = await crypto.subtle.importKey('jwk', {kty: 'RSA', n: k.n, e: k.e, alg: 'RS256', ext: true}, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, new TextEncoder().encode(part[0] + '.' + part[1]))) return null;
  const now = Date.now() / 1000;
  if (body.iss !== APPLE.iss || body.aud !== APPLE.aud || !(body.exp > now) || !(body.iat > now - 900)) return null;   // made for this game, just now
  if (typeof nonce !== 'string' || nonce.length < 16 || body.nonce !== await hex(nonce)) return null;                   // and for this very request
  return typeof body.sub === 'string' && body.sub ? hex('lf-apple:' + body.sub) : null;
}

export async function accounts(req, env, url, net) {
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: Object.assign({'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST'}, CORS)});
  if (req.method !== 'POST') return no('post', 405);
  const DB = env.DB; if (!DB) return no('none', 503);
  const what = url.pathname.slice('/account/'.length), now = Date.now();
  if (Number(req.headers.get('content-length')) > MAX_DOC * 2) return no('big', 413);
  let m; try { const s = await req.text(); if (s.length > MAX_DOC + 2000) return no('big', 413); m = JSON.parse(s); } catch (err) { return no('json'); }
  if (!m || typeof m !== 'object') return no('json');
  // not too many at once: from one network for the doors anyone can knock on, from one account for the rest
  const slow = async (limit, key) => { if (!limit || env.LF_TEST === '1' && !url.searchParams.get('net')) return false; return !(await limit.limit({key})).success; };
  if (['new', 'join', 'apple'].includes(what) && await slow(env.DOOR, what + ':' + net)) return no('slow', 429);

  // who is asking
  let me = null;
  const k = /^([a-z0-9]{16})\.([a-z0-9]{40})$/.exec(String(m.key || ''));
  if (k) {
    const h = await hex(k[2]);
    me = await DB.prepare('SELECT a.id, a.apple, a.rev, a.sum, a.t, s.hash, s.seen FROM sessions s JOIN accounts a ON a.id = s.account WHERE s.hash = ? AND s.account = ?').bind(h, k[1]).first();
    if (me && now - me.seen > DAY) await DB.batch([DB.prepare('UPDATE sessions SET seen = ? WHERE hash = ?').bind(now, h), DB.prepare('UPDATE accounts SET seen = ? WHERE id = ?').bind(now, me.id)]);
  }
  const session = async id => { const s = rid(40); return {key: id + '.' + s, row: DB.prepare('INSERT INTO sessions (hash, account, created, seen) VALUES (?, ?, ?, ?)').bind(await hex(s), id, now, now)}; };
  const create = async apple => {
    const id = rid(16), s = await session(id);
    await DB.batch([DB.prepare('INSERT INTO accounts (id, created, seen, apple) VALUES (?, ?, ?, ?)').bind(id, now, now, apple || null), s.row]);
    return {id, key: s.key};
  };
  const load = async (id, rev = -1) => {
    const a = await DB.prepare('SELECT id, apple, rev, sum, t, CASE WHEN rev = ? THEN NULL ELSE doc END AS doc FROM accounts WHERE id = ?').bind(rev, id).first();
    return a && {id: a.id, apple: !!a.apple, rev: a.rev, sum: a.sum, t: a.t, doc: a.doc ? JSON.parse(a.doc) : null};
  };
  const enter = async id => { const s = await session(id); await s.row.run(); return yes(Object.assign(await load(id), {key: s.key})); };   // another phone comes in
  const wipe = id => DB.batch([DB.prepare('DELETE FROM count_days WHERE id IN (SELECT id FROM count_phones WHERE account = ?)').bind(id), DB.prepare('DELETE FROM count_phones WHERE account = ?').bind(id)].concat(['sessions', 'codes', 'history', 'notes'].map(t => DB.prepare(`DELETE FROM ${t} WHERE account = ?`).bind(id)), DB.prepare('DELETE FROM accounts WHERE id = ?').bind(id)));   // (count_: who comes back, count.js)
  const trim = id => DB.prepare('DELETE FROM history WHERE account = ?1 AND id NOT IN (SELECT id FROM history WHERE account = ?1 ORDER BY id DESC LIMIT ?2)').bind(id, KEPT);
  const good = d => !!d && typeof d === 'object' && d.format === 'lf-account' && !!d.save && typeof d.save === 'object';

  if (what === 'new') return yes(await create());

  if (what === 'join') {
    const c = String(m.code || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    const got = c.length === 8 && await DB.prepare('DELETE FROM codes WHERE hash = ? AND until > ? RETURNING account').bind(await hex('lf-code:' + c), now).first();
    return got ? enter(got.account) : no('code', 404);
  }

  if (what === 'apple') {
    if (k && !me) return no('key', 401);
    const a = await appleId(env, m.jwt, m.nonce); if (!a) return no('apple', 403);
    const has = () => DB.prepare('SELECT id FROM accounts WHERE apple = ?').bind(a).first();
    let own = await has();
    if (me && !own) {
      if (me.apple) return no('linked', 409);         // this account is someone else's Apple id's
      try { await DB.prepare('UPDATE accounts SET apple = ? WHERE id = ? AND apple IS NULL').bind(a, me.id).run(); } catch (err) {}   // (two phones at the very same moment: one of them gets it)
      own = await has();
    }
    if (own) return me && own.id === me.id ? yes({linked: true}) : enter(own.id);
    const c = await create(a); return yes(Object.assign(await load(c.id), {key: c.key}));
  }

  if (what === 'top') {                // (anyone may look: a phone without an account too)
    if (await slow(me ? env.DESK : env.DOOR, me ? me.id : 'top:' + net)) return no('slow', 429);
    const top = (await leaders(DB, now, env.LF_TEST === '1')).map(({id, ...p}) => me && id === me.id ? {...p, me: true} : p);
    return yes({top, me: me ? await place(DB, me.id) : null});
  }

  if (!me) return no('key', 401);
  if (await slow(env.DESK, me.id)) return no('slow', 429);

  if (what === 'load') return yes(await load(me.id, Number.isInteger(m.rev) ? m.rev : -1));

  if (what === 'save') {
    const doc = m.doc; if (!good(doc)) return no('doc');
    const base = int(m.base), text = JSON.stringify(doc); if (text.length > MAX_DOC) return no('big', 413);
    // the save it replaces is put by first, once a day or if the player chose against it; both happen, or neither, and only if base is still the latest
    const [old, put] = await DB.batch([
      DB.prepare(`INSERT INTO history (account, rev, t, why, doc) SELECT id, rev, t, ?1, doc FROM accounts WHERE id = ?2 AND rev = ?3 AND doc IS NOT NULL
        AND (?1 = 'replaced' OR NOT EXISTS (SELECT 1 FROM history WHERE account = ?2 AND why = 'day' AND t > ?4))`).bind(m.keep ? 'replaced' : 'day', me.id, base, now - DAY),
      DB.prepare('UPDATE accounts SET rev = rev + 1, sum = ?, t = ?, doc = ?, name = ?, level = ?, rp = ?, xp = ?, coins = ?, bucks = ?, matches = ?, wins = ? WHERE id = ? AND rev = ? RETURNING rev')
        .bind(String(m.sum || '').slice(0, 64), now, text, ...glance(doc), me.id, base)
    ]);
    if (old.meta.changes) await trim(me.id).run();
    const r = put.results && put.results[0];
    return r ? yes({rev: r.rev, t: now}) : no('old', 409, await load(me.id));
  }

  if (what === 'other') {
    if (!good(m.doc)) return no('doc');
    await DB.batch([DB.prepare("INSERT INTO history (account, rev, t, why, doc) VALUES (?, ?, ?, 'other', ?)").bind(me.id, me.rev, now, JSON.stringify(m.doc)), trim(me.id)]);
    return yes({});
  }

  if (what === 'code') {
    const c = Array.from(bytes(8), b => ABC[b % 32]).join(''), until = now + CODE_MS;
    await DB.batch([DB.prepare('DELETE FROM codes WHERE account = ? OR until < ?').bind(me.id, now), DB.prepare('INSERT INTO codes (hash, account, until) VALUES (?, ?, ?)').bind(await hex('lf-code:' + c), me.id, until)]);
    return yes({code: c, until});
  }

  if (what === 'out') {
    await DB.prepare('DELETE FROM sessions WHERE hash = ?').bind(me.hash).run();
    const left = await DB.prepare('SELECT (SELECT COUNT(*) FROM sessions WHERE account = ?1) AS n, (SELECT apple FROM accounts WHERE id = ?1) AS apple').bind(me.id).first();
    if (!left.n && !left.apple) { await wipe(me.id); return yes({gone: true}); }
    return yes({});
  }

  if (what === 'delete') { await wipe(me.id); return yes({}); }
  return no('what', 404);
}
