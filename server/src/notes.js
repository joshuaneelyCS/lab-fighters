// What Founding Testers say: moments they flagged in a match and questions they answered (js/core/notes.js; npm run notes reads them).
//
//   POST /notes/in   {key, notes: [{id, k, q, t, a, w, d}, ...]}   -> {ok}
//
// Only from an account whose save has the testers' badge (or is the game's maker's). A note sent again takes the newer answer.
// Nothing can be read from outside. Deleting the account deletes them (accounts.js: wipe); otherwise they go after KEEP days.
const CORS = {'Access-Control-Allow-Origin': '*'};
const DAY = 86400000, KEEP = 400, MOST = 5, ALL = 1000, BIG = 40000, MOMENT = 6000;   // days kept; notes in one message, and from one account; characters in one message, and in one moment
const hex = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), b => b.toString(16).padStart(2, '0')).join('');
const reply = (o, status = 200) => Response.json(o, {status, headers: CORS});
const no = (e, status = 400) => reply({ok: false, e}, status);
const id = v => /^[a-z]{0,16}$/.test(String(v || '')) ? String(v || '') : '';
const words = v => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]+/g, ' ').trim().slice(0, 400) : '';

export async function notes(req, env, url) {
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: Object.assign({'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST'}, CORS)});
  if (req.method !== 'POST') return no('post', 405);
  if (url.pathname !== '/notes/in') return no('what', 404);
  const DB = env.DB; if (!DB) return no('none', 503);
  if (Number(req.headers.get('content-length')) > BIG * 2) return no('big', 413);
  let m; try { const s = await req.text(); if (s.length > BIG) return no('big', 413); m = JSON.parse(s); } catch (err) { return no('json'); }
  const k = /^([a-z0-9]{16})\.([a-z0-9]{40})$/.exec(String(m && m.key || '')); if (!k) return no('key', 401);
  if (env.DESK && env.LF_TEST !== '1' && !(await env.DESK.limit({key: 'notes:' + k[1]})).success) return no('slow', 429);
  const me = await DB.prepare(`SELECT a.id, json_extract(a.doc, '$.save.pro.tester') AS tester, instr(COALESCE(json_extract(a.doc, '$.save.pro.skins'), ''), '"dev"') AS dev
    FROM sessions s JOIN accounts a ON a.id = s.account WHERE s.hash = ? AND s.account = ?`).bind(await hex(k[2]), k[1]).first();
  if (!me) return no('key', 401);
  const tester = Number.isInteger(me.tester) && me.tester > 0 ? me.tester : 0; if (!tester && !me.dev) return no('tester', 403);

  const now = Date.now(), list = (Array.isArray(m.notes) ? m.notes : []).slice(0, MOST).filter(n => n && /^n[a-z0-9]{20}$/.test(String(n.id)) && (n.k === 'flag' || n.k === 'ask') && n.d && typeof n.d === 'object' && JSON.stringify(n.d).length <= MOMENT);
  if (!list.length) return no('notes');
  const had = await DB.prepare('SELECT COUNT(*) AS n FROM notes WHERE account = ?').bind(me.id).first(); if (had.n >= ALL) return reply({ok: true, full: true});
  await DB.batch(list.map(n => DB.prepare(`INSERT INTO notes (id, account, tester, t, kind, q, a, w, d) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (id) DO UPDATE SET a = CASE WHEN excluded.a = '' THEN a ELSE excluded.a END, w = CASE WHEN excluded.w = '' THEN w ELSE excluded.w END WHERE account = excluded.account`)
    .bind(n.id, me.id, tester, Number.isFinite(n.t) && n.t > now - 60 * DAY && n.t < now + DAY ? Math.floor(n.t) : now, n.k, id(n.q), id(n.a), words(n.w), JSON.stringify(n.d))));
  if (Math.random() < 0.05) await DB.prepare('DELETE FROM notes WHERE t < ?').bind(now - KEEP * DAY).run();
  return reply({ok: true});
}
