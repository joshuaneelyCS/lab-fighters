// Who comes back, read from the game's own database (server/src/count.js puts it there):
//   npm run numbers                         new players, training, Day 1, Day 7, matches against people
//   npm run numbers -- --players            each new player: id, name, first day, days played (to find your friends in)
//   npm run numbers -- --friend <id> [...]  these are people you know: counted apart from strangers (--stranger <id> takes it back)
//   --since 2027-01-18                      only players who came on that day or later;  --local: the server on this machine
// Day 1: of the players whose next day is over, the share that opened the game on it. Day 7: the same, seven days on.
import {execFileSync} from 'child_process';
import path from 'path';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2);
const DAY = 86400000, today = Math.floor(Date.now() / DAY), iso = d => new Date(d * DAY).toISOString().slice(0, 10);
const after = k => { const i = args.indexOf(k); if (i < 0) return []; const v = []; for (let j = i + 1; args[j] && !args[j].startsWith('--'); j++) v.push(args[j]); return v; };
function sql(command) {
  const out = execFileSync(path.join(root, 'node_modules/.bin/wrangler'), ['d1', 'execute', 'bad-chemistry', args.includes('--local') ? '--local' : '--remote', '--json', '--config', path.join(root, 'server/wrangler.jsonc'), '--command', command], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']});
  return JSON.parse(out.slice(out.search(/^\[/m)))[0].results;
}
for (const [flag, v] of [['--friend', 1], ['--stranger', 0]]) {
  const ids = after(flag); if (!args.includes(flag)) continue;
  if (!ids.length || ids.some(i => !/^[a-z0-9]{24}$/.test(i))) { console.error(`${flag} needs the ids that --players lists`); process.exit(1); }
  const done = sql(`UPDATE count_phones SET friend = ${v} WHERE id IN (${ids.map(i => `'${i}'`)}) RETURNING id`);
  console.log(`${done.length} of ${ids.length} marked as ${v ? 'a friend' : 'a stranger'}`); process.exit(0);
}
const since = after('--since')[0]; if (args.includes('--since') && !/^\d{4}-\d\d-\d\d$/.test(since || '')) { console.error('--since needs a date like 2027-01-18'); process.exit(1); }
const from = since ? Math.floor(Date.parse(since) / DAY) : 0;

if (args.includes('--players')) {
  const rows = sql(`SELECT p.id, COALESCE(a.name, '') AS name, p.app, p.first, p.trained, p.friend, COUNT(d.day) AS days, MAX(d.day) AS last FROM count_phones p LEFT JOIN accounts a ON a.id = p.account LEFT JOIN count_days d ON d.id = p.id WHERE p.old = 0 AND p.first >= ${from} GROUP BY p.id ORDER BY p.first DESC LIMIT 200`);
  console.table(rows.map(r => ({id: r.id, name: r.name || '(no account yet)', app: r.app, first: iso(r.first), trained: r.trained ? 'yes' : 'no', 'days played': r.days, last: iso(r.last), friend: r.friend ? 'yes' : ''})));
  process.exit(0);
}
// a day is over everywhere two days after it began by UTC, so today and yesterday aren't judged yet
const back = n => `COALESCE(SUM(first + ${n} < ${today - 1}), 0) AS could${n}, COALESCE(SUM(first + ${n} < ${today - 1} AND EXISTS (SELECT 1 FROM count_days d WHERE d.id = p.id AND d.day = p.first + ${n})), 0) AS did${n}`;
const groups = sql(`SELECT friend, COUNT(*) AS n, COUNT(trained) AS trained, ${back(1)}, ${back(7)} FROM count_phones p WHERE old = 0 AND first >= ${from} GROUP BY friend`);
const [m] = sql(`SELECT COALESCE(SUM(people), 0) AS people, COALESCE(SUM(bots), 0) AS bots, COUNT(DISTINCT id) AS phones FROM count_days WHERE day > ${today - 7}`);
const rate = (a, b) => b ? `${a} of ${b} (${Math.round(a / b * 100)}%)${b < 100 ? ', too few to judge' : ''}` : 'nobody yet';
for (const [title, f] of [['New strangers', 0], ['New friends', 1]]) {
  const g = groups.find(g => g.friend === f) || {n: 0, trained: 0, could1: 0, did1: 0, could7: 0, did7: 0};
  if (f && !g.n) continue;
  console.log(`${title}${since ? ' since ' + since : ''}: ${g.n}\n  finished training    ${rate(g.trained, g.n)}\n  back on Day 1        ${rate(g.did1, g.could1)}\n  back on Day 7        ${rate(g.did7, g.could7)}\n`);
}
console.log(`Last 7 days, everybody: ${m.phones} players; ranked matches against people: ${rate(m.people, m.people + m.bots)}`);
