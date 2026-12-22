// Who comes back: the few numbers the owner reads to see whether new players return (npm run numbers). The phone's side is
// js/net/count.js, the tables are in migrations/0004_count.sql.
//
//   POST /count/in   {id, first, app, old, trained, days: [[day, people, bots], ...], key?}   -> {ok, linked?}
//
// Days are whole days since 1970 by the phone's own calendar. A phone says a day's totals so far, so the same message twice, or an
// older one arriving late, changes nothing. key: the phone's account key, sent until it is linked, so that deleting the account
// deletes these rows as well (accounts.js: wipe). What the numbers would need a person's name, network or place for isn't kept.
const CORS = {'Access-Control-Allow-Origin': '*'};
const DAY = 86400000, KEEP = 400, LATE = 60, MOST = 14;   // days: how long a day's row is kept; how late one may arrive; how many in one message
const hex = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), b => b.toString(16).padStart(2, '0')).join('');
const reply = (o, status = 200) => Response.json(o, {status, headers: CORS});
const no = (e, status = 400) => reply({ok: false, e}, status);

export async function count(req, env, url, net) {
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: Object.assign({'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST'}, CORS)});
  if (req.method !== 'POST') return no('post', 405);
  if (url.pathname !== '/count/in') return no('what', 404);
  const DB = env.DB; if (!DB) return no('none', 503);
  if (Number(req.headers.get('content-length')) > 2000) return no('big', 413);
  let m; try { const s = await req.text(); if (s.length > 2000) return no('big', 413); m = JSON.parse(s); } catch (err) { return no('json'); }
  if (!m || typeof m !== 'object' || !/^[a-z0-9]{24}$/.test(String(m.id))) return no('id');
  if (env.DESK && !(env.LF_TEST === '1' && !url.searchParams.get('net')) && !(await env.DESK.limit({key: 'count:' + net})).success) return no('slow', 429);

  const today = Math.floor(Date.now() / DAY), day = v => Number.isInteger(v) && v >= today - LATE && v <= today + 1;   // (+1: it is already tomorrow east of here)
  const num = v => Math.max(0, Math.min(500, Math.floor(Number(v)) || 0));
  const days = (Array.isArray(m.days) ? m.days : []).slice(0, MOST).filter(d => Array.isArray(d) && day(d[0]));
  if (!days.length) return no('days');
  const first = Math.min(...days.map(d => d[0]), day(m.first) ? m.first : Infinity), trained = day(m.trained) ? m.trained : null;

  let acc = null;                     // whose phone it is, if it can show the key
  const k = /^([a-z0-9]{16})\.([a-z0-9]{40})$/.exec(String(m.key || ''));
  if (k) acc = await DB.prepare('SELECT a.id, a.created FROM sessions s JOIN accounts a ON a.id = s.account WHERE s.hash = ? AND s.account = ?').bind(await hex(k[2]), k[1]).first();
  // an account from well before this phone first opened the game: somebody who played already, on a new phone or after deleting the app
  const old = m.old || acc && acc.created < (first - 1) * DAY ? 1 : 0;

  await DB.batch([
    DB.prepare(`INSERT INTO count_phones (id, first, app, old, trained, account) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET
      first = MIN(first, excluded.first), old = MAX(old, excluded.old), trained = COALESCE(trained, excluded.trained), account = COALESCE(excluded.account, account)`)
      .bind(m.id, first, ['ios', 'android'].includes(m.app) ? m.app : 'web', old, trained, acc ? acc.id : null),
    ...days.map(d => DB.prepare('INSERT INTO count_days (id, day, people, bots) VALUES (?, ?, ?, ?) ON CONFLICT (id, day) DO UPDATE SET people = MAX(people, excluded.people), bots = MAX(bots, excluded.bots)')
      .bind(m.id, d[0], num(d[1]), num(d[2])))
  ]);
  if (Math.random() < 0.01) await DB.batch([   // now and then: what is too old to be of use goes
    DB.prepare('DELETE FROM count_days WHERE day < ?').bind(today - KEEP),
    DB.prepare('DELETE FROM count_phones WHERE first < ? AND NOT EXISTS (SELECT 1 FROM count_days d WHERE d.id = count_phones.id)').bind(today - KEEP)
  ]);
  return reply(acc ? {ok: true, linked: true} : {ok: true});
}
