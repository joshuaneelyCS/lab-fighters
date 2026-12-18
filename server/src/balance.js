// The balance of the game: which numbers players get, and the Balance Lab's side of the server (balance-lab/ is the page, js/balance.js
// the list of numbers, js/net/balance.js the game's side).
//
// A configuration travels as what differs from the numbers built into the game: {"spear.hp": 60, "hand.on": false, ...}. The server
// checks its shape and size; what each number may be is the game's to know (LFBalance.clean), and every game fits what it gets into
// its own limits, so nothing sent here can break one.
//
// Anyone may read, nobody needs to sign in:
//   GET  /balance/live                                  {v, t, name, hash, pack}: what is out (v: 0 and an empty pack before the first one)
//   GET  /balance/try?code=XXXXXXXX                     {name, hash, pack}: the testing configuration, for a phone that was given its code
// The rest is the owner's alone. A POST with a JSON body (text/plain), answered {ok: true, ...} or {ok: false, e}:
//   /balance/login   {key}                              {token, until}. key: the Worker's secret LAB_KEY (npx wrangler secret put LAB_KEY)
//   /balance/out     {token}                            signed out
//   /balance/all     {token}                            {live, test, presets, versions}: everything the page shows
//   /balance/test    {token, base, name, hash, pack}    the testing configuration saved; 409 {e: 'old', test} if base isn't its rev any more
//   /balance/code    {token}                            a new code for trying it on a phone; the old one stops working
//   /balance/preset  {token, id?, name, hash, pack}     a preset saved (id: over an old one)
//   /balance/forget  {token, id}                        a preset deleted
//   /balance/publish {token, live, hash, name, note, changes}
//                                                       the testing configuration goes out. live: the version it replaces, hash: what is being
//                                                       published; both must still be so, or 409: nothing goes out that wasn't saved and seen
//   /balance/revert  {token, live, v, changes}          version v goes out again, as a new version
// Nothing but publish and revert ever changes what players get. A match on keeps the numbers it began with (index.html: reset).
const OPEN = {'Access-Control-Allow-Origin': '*'};
const MAX_PACK = 40000, MAX_KEYS = 2000, HOURS = 12, VERSIONS = 200, PRESETS = 100, MINKEY = 16;
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

const bytes = n => crypto.getRandomValues(new Uint8Array(n));
const token = () => Array.from(bytes(48), b => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');
const code = () => Array.from(bytes(10), b => ABC[b % 32]).join('');
const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const hex = async s => Array.from(await digest(s), b => b.toString(16).padStart(2, '0')).join('');
async function same(a, b) { const [x, y] = await Promise.all([digest('lf-lab:' + a), digest('lf-lab:' + b)]); let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i]; return d === 0; }   // takes as long whatever is wrong with it
const reply = (o, status = 200, more) => Response.json(o, {status, headers: Object.assign({'Cache-Control': 'no-store'}, OPEN, more)});
const no = (e, status = 400, more) => reply(Object.assign({ok: false, e}, more), status);
const yes = o => reply(Object.assign({ok: true}, o));
const text = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const PATH = /^[a-z][a-z0-9]{0,23}\.[A-Za-z][A-Za-z0-9]{0,31}$/, HASH = /^[a-z0-9]{1,16}$/;
const value = v => typeof v === 'boolean' || typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 1e6;

// a pack of the right shape, as it is kept (its keys in order), or null
function packOf(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  const keys = Object.keys(p); if (keys.length > MAX_KEYS || !keys.every(k => PATH.test(k) && value(p[k]))) return null;
  const s = JSON.stringify(Object.fromEntries(keys.sort().map(k => [k, p[k]])));
  return s.length <= MAX_PACK ? s : null;
}
const changesOf = c => JSON.stringify((Array.isArray(c) ? c : []).filter(x => Array.isArray(x) && x.length === 3 && typeof x[0] === 'string' && PATH.test(x[0]) && value(x[1]) && value(x[2])).slice(0, MAX_KEYS));

export async function balance(req, env, url, net) {
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: Object.assign({'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'GET, POST'}, OPEN)});
  const DB = env.DB; if (!DB) return no('none', 503);
  const what = url.pathname.slice('/balance/'.length), now = Date.now();
  const slow = async (limit, key) => { if (!limit || env.LF_TEST === '1' && !url.searchParams.get('net')) return false; return !(await limit.limit({key})).success; };
  const live = () => DB.prepare('SELECT v, t, name, note, hash, pack, back FROM balance_versions ORDER BY v DESC LIMIT 1').first();
  const open = r => r && Object.assign({}, r, {pack: JSON.parse(r.pack)}, r.changes === undefined ? {} : {changes: JSON.parse(r.changes)});

  if (req.method === 'GET') {
    if (what === 'live') {
      const r = await live();
      return reply(r ? {v: r.v, t: r.t, name: r.name, hash: r.hash, pack: JSON.parse(r.pack)} : {v: 0, t: 0, name: 'Standard Balance', hash: '', pack: {}}, 200, {'Cache-Control': 'public, max-age=30'});
    }
    if (what === 'try') {
      if (await slow(env.DOOR, 'try:' + net)) return no('slow', 429);
      const c = String(url.searchParams.get('code') || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
      const r = c.length === 10 && await DB.prepare('SELECT name, hash, pack FROM balance_test WHERE code = ?').bind(c).first();
      return r ? yes(open(r)) : no('code', 404);
    }
    return no('what', 404);
  }
  if (req.method !== 'POST') return no('post', 405);
  if (Number(req.headers.get('content-length')) > MAX_PACK * 4) return no('big', 413);
  let m; try { const s = await req.text(); if (s.length > MAX_PACK * 4) return no('big', 413); m = JSON.parse(s); } catch (err) { return no('json'); }
  if (!m || typeof m !== 'object' || Array.isArray(m)) return no('json');

  const KEY = typeof env.LAB_KEY === 'string' && env.LAB_KEY.length >= MINKEY ? env.LAB_KEY : null;   // (none set, or one too short to be safe: nobody gets in)
  if (what === 'login') {
    if (await slow(env.DOOR, 'lab:' + net)) return no('slow', 429);
    if (!KEY) return no('nokey', 503);
    if (typeof m.key !== 'string' || m.key.length > 400 || !await same(m.key, KEY)) return no('key', 403);
    const t = token(), until = now + HOURS * 3600000;
    await DB.batch([DB.prepare('DELETE FROM balance_sessions WHERE until < ?').bind(now), DB.prepare('INSERT INTO balance_sessions (hash, created, until) VALUES (?, ?, ?)').bind(await hex(KEY + ':' + t), now, until)]);
    return yes({token: t, until});
  }

  // everything from here on is for someone signed in (a changed LAB_KEY signs everyone out: it is part of what is kept of a token)
  const h = KEY && typeof m.token === 'string' && /^[a-z2-7]{48}$/.test(m.token) ? await hex(KEY + ':' + m.token) : null;
  const me = h && await DB.prepare('SELECT until FROM balance_sessions WHERE hash = ? AND until > ?').bind(h, now).first();
  if (!me) return no('token', 401);
  if (await slow(env.DESK, 'lab:' + h.slice(0, 16))) return no('slow', 429);

  const test = async () => open(await DB.prepare('SELECT rev, t, name, hash, pack, code FROM balance_test WHERE id = 1').first());
  // put out as the next version, only while `from` is still the newest one (two pages open at once can't undo each other)
  const put = async (from, r, changes, back) => {
    const ins = await DB.prepare(`INSERT INTO balance_versions (t, name, note, hash, pack, changes, back)
      SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7 WHERE (SELECT COALESCE(MAX(v), 0) FROM balance_versions) = ?8 RETURNING v`).bind(now, r.name, r.note || '', r.hash, r.pack, changesOf(changes), back || null, Number(from) || 0).first();
    if (!ins) return no('old', 409, {live: open(await live())});
    return yes({live: open(await live())});
  };

  if (what === 'out') { await DB.prepare('DELETE FROM balance_sessions WHERE hash = ?').bind(h).run(); return yes({}); }

  if (what === 'all') {
    const [vs, ps] = await DB.batch([DB.prepare('SELECT v, t, name, note, hash, pack, changes, back FROM balance_versions ORDER BY v DESC LIMIT ?').bind(VERSIONS), DB.prepare('SELECT id, name, t, hash, pack FROM balance_presets ORDER BY name COLLATE NOCASE').bind()]);
    const versions = vs.results.map(open);
    return yes({until: me.until, live: versions[0] || null, test: await test(), presets: ps.results.map(open), versions});
  }

  if (what === 'test' || what === 'preset') {
    const pack = packOf(m.pack), name = text(m.name, 60);
    if (!pack) return no('pack'); if (!name) return no('name'); if (typeof m.hash !== 'string' || !HASH.test(m.hash)) return no('hash');
    if (what === 'test') {
      const base = Number(m.base) || 0;
      const r = await DB.prepare(`INSERT INTO balance_test (id, rev, t, name, hash, pack, code) SELECT 1, 1, ?1, ?2, ?3, ?4, ?5 WHERE ?6 = 0 OR EXISTS (SELECT 1 FROM balance_test)
        ON CONFLICT (id) DO UPDATE SET rev = rev + 1, t = ?1, name = ?2, hash = ?3, pack = ?4 WHERE rev = ?6 RETURNING rev`).bind(now, name, m.hash, pack, code(), base).first();
      return r ? yes({test: await test()}) : no('old', 409, {test: await test()});
    }
    const id = typeof m.id === 'string' && /^[a-z2-7]{12}$/.test(m.id) ? m.id : null;
    if (id) { const r = await DB.prepare('UPDATE balance_presets SET name = ?, t = ?, hash = ?, pack = ? WHERE id = ? RETURNING id').bind(name, now, m.hash, pack, id).first(); return r ? yes({id}) : no('gone', 404); }
    if ((await DB.prepare('SELECT COUNT(*) AS n FROM balance_presets').first()).n >= PRESETS) return no('full', 409);
    const nid = token().slice(0, 12);
    await DB.prepare('INSERT INTO balance_presets (id, name, t, hash, pack) VALUES (?, ?, ?, ?, ?)').bind(nid, name, now, m.hash, pack).run();
    return yes({id: nid});
  }
  if (what === 'forget') { await DB.prepare('DELETE FROM balance_presets WHERE id = ?').bind(String(m.id || '')).run(); return yes({}); }
  if (what === 'code') { const r = await DB.prepare('UPDATE balance_test SET code = ? WHERE id = 1 RETURNING rev').bind(code()).first(); return r ? yes({test: await test()}) : no('empty', 409); }

  if (what === 'publish') {
    const r = await DB.prepare('SELECT name, hash, pack FROM balance_test WHERE id = 1').first();
    if (!r) return no('empty', 409);
    if (m.hash !== r.hash) return no('changed', 409, {test: await test()});   // what was looked at isn't what is saved
    const l = await live(); if (l && l.pack === r.pack) return no('same', 409);
    return put(m.live, {name: text(m.name, 60) || r.name, note: text(m.note, 400), hash: r.hash, pack: r.pack}, m.changes);
  }
  if (what === 'revert') {
    const r = await DB.prepare('SELECT v, name, hash, pack FROM balance_versions WHERE v = ?').bind(Number(m.v) || 0).first();
    if (!r) return no('gone', 404);
    const l = await live(); if (l && l.pack === r.pack) return no('same', 409);
    return put(m.live, {name: r.name, note: `Back to version ${r.v}`, hash: r.hash, pack: r.pack}, m.changes, r.v);
  }
  return no('what', 404);
}
