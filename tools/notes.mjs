// What the Founding Testers say, read from the game's own database (server/src/notes.js puts it there):
//   npm run notes                          the newest 50, and how the answers add up
//   npm run notes -- --page notes.html     the same as a page, each flagged moment drawn: where everything stood, and what they had just drawn
//   --tester 4   one tester's;  --since 2027-01-18;  --all: more than 50;  --local: the server on this machine
import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2);
const val = k => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1] || ''; };
const stop = s => { console.error(s); process.exit(1); };
function sql(command) {
  const out = execFileSync(path.join(root, 'node_modules/.bin/wrangler'), ['d1', 'execute', 'bad-chemistry', args.includes('--local') ? '--local' : '--remote', '--json', '--config', path.join(root, 'server/wrangler.jsonc'), '--command', command], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 28});
  return JSON.parse(out.slice(out.search(/^\[/m)))[0].results;
}
const since = val('--since'), who = val('--tester'), page = val('--page');
if (since !== null && !/^\d{4}-\d\d-\d\d$/.test(since)) stop('--since needs a date like 2027-01-18');
if (who !== null && !/^\d{1,3}$/.test(who)) stop('--tester needs a number like 4');
if (page !== null && !/\.html$/.test(page)) stop('--page needs a file name ending in .html');
const where = `n.t >= ${since ? Date.parse(since) : 0}${who ? ` AND n.tester = ${+who}` : ''}`;
const rows = sql(`SELECT n.id, n.tester, COALESCE(a.name, '') AS name, n.t, n.kind, n.q, n.a, n.w, n.d FROM notes n LEFT JOIN accounts a ON a.id = n.account WHERE ${where} ORDER BY n.t DESC LIMIT ${args.includes('--all') ? 5000 : 50}`);
const sums = sql(`SELECT kind, q, a, COUNT(*) AS n, COUNT(DISTINCT account) AS people FROM notes n WHERE ${where} GROUP BY kind, q, a ORDER BY kind, q, n DESC`);

const plain = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ');
const obj = s => { try { return JSON.parse(s) || {}; } catch (err) { return {}; } }, arr = v => Array.isArray(v) ? v : [];
const num0 = v => Number.isFinite(+v) ? +v : 0;
const clock = s => typeof s === 'number' ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left` : '';
const WITH = {player: 'against a person', bot: 'against a bot', friend: 'a friend’s duel', practice: 'practice'}, ASKED = {match: 'Did you know why you won or lost?', case: 'Did that case feel worth it?', upgrade: 'Getting that upgrade felt…', crash: 'CRASH RECORD'};
const mine = (d, own) => { const n = {}; for (const [k, o] of arr(d.b)) if ((o === 'p') === own) n[k] = (n[k] || 0) + 1; return Object.entries(n).map(([k, c]) => c > 1 ? `${k} x${c}` : k).join(', ') || 'nothing'; };
function tell(r) {
  const d = obj(r.d), head = `${r.tester ? 'Tester ' + String(r.tester).padStart(3, '0') : 'You'}${r.name ? ' (' + plain(r.name) + ')' : ''}  ${new Date(r.t).toLocaleString('en-US', {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'})}`, L = [];
  const says = `${plain(r.a) || (r.w ? '' : 'not explained')}${r.w ? `${r.a ? ': ' : ''}"${plain(r.w)}"` : ''}`;
  if (r.kind === 'ask' && r.q === 'crash') { L.push('CRASH RECORD', plain(`${d.phone}, ${d.screen}${d.light ? ', on the lighter game' : ''}`)); for (const q of arr(d.runs)) L.push(plain(`${new Date(num0(q.t)).toLocaleString('en-US', {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'})}  ${{again: 'started again by itself', killed: 'the phone ended the page', closed: 'the app closed'}[q.how] || q.how}${q.front ? '' : ', put away'} at ${q.at}, after ${q.s} s and ${q.n} matches${q.why ? ` (${q.why})` : ''}${q.gone ? `; graphics lost ${q.gone}x, last ${q.lost}` : ''}${q.light ? '; lighter game' : ''}${arr(q.said).length ? `; ${q.said.join(' | ')}` : ''}  [${q.web}]`)); }
  else if (r.kind === 'ask') L.push(`${ASKED[r.q] || r.q}  ${says}`, plain(Object.entries(d).filter(([k]) => k !== 'v').map(([k, v]) => `${k} ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(', ')));
  else {
    L.push(`FLAG  ${says}`, plain(`${[WITH[d.m] || d.m, clock(d.clock)].filter(Boolean).join(', ')}; health ${arr(d.hp)[0]}/${arr(d.mx)[0]} against ${arr(d.hp)[1]}/${arr(d.mx)[1]}; level ${arr(d.lv).join(' against ')}`), plain(`the tester had: ${mine(d, true)}; the other side had: ${mine(d, false)}`));
    for (const s of arr(d.drew)) L.push(plain(`drew ${s.ago} s before: ${s.r}`));
    if (arr(d.cool).length) L.push(plain(`cooling down: ${d.cool.join(', ')}`));
  }
  return {head, L, d};
}
const totals = [...new Set(sums.map(s => s.kind + s.q))].map(g => { const S = sums.filter(s => s.kind + s.q === g); return `${S[0].kind === 'flag' ? 'Flags' : ASKED[S[0].q] || S[0].q}  ${S.map(s => `${plain(s.a) || 'not explained'} ${s.n} (${s.people} ${s.people === 1 ? 'person' : 'people'})`).join(', ')}`; });
if (!rows.length) { console.log('Nothing yet.'); process.exit(0); }
if (page === null) { for (const r of rows) { const {head, L} = tell(r); console.log(`${head}\n  ${L.filter(Boolean).join('\n  ')}\n`); } console.log(totals.join('\n')); process.exit(0); }

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), num = v => Number.isFinite(+v) ? +v : 0;
function board(d) {
  const W = num(d.W) || 400, H = num(d.H) || 700;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Where everything stood"><rect width="${W}" height="${H / 2}" fill="#2b2050"/><rect y="${H / 2}" width="${W}" height="${H / 2}" fill="#4a2a18"/>${arr(d.drew).map((s, i, A) => { const p = arr(s.s).map(num); return `<polyline points="${p.reduce((o, v, j) => o + (j % 2 ? ',' : ' ') + v, '')}" fill="none" stroke="#ffd36a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${i === A.length - 1 ? 1 : 0.35}"/>`; }).join('')}${arr(d.b).map(b => `<g transform="translate(${num(b[2])} ${num(b[3])})"><circle r="13" fill="${b[1] === 'p' ? '#ff7f2a' : '#9466f5'}"/><text y="30" text-anchor="middle" fill="#fff" font-size="19">${esc(b[0])}</text></g>`).join('')}</svg>`;
}
fs.writeFileSync(page, `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>What testers say</title>
<style>body{margin:0;padding:24px;background:#140c24;color:#f5efff;font:16px/1.45 system-ui,sans-serif}h1{font-size:24px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:16px}article{display:grid;grid-template-columns:120px 1fr;gap:14px;padding:14px;border-radius:12px;background:#22163a}article.ask{grid-template-columns:1fr}svg{width:100%;border-radius:8px}b{display:block}p{margin:4px 0;overflow-wrap:anywhere}small{color:#b9a8d8}</style>
<h1>What testers say</h1>${totals.map(t => `<p>${esc(t)}</p>`).join('')}<main>${rows.map(r => { const {head, L, d} = tell(r); return `<article class="${r.kind === 'ask' ? 'ask' : 'flag'}">${r.kind === 'flag' ? board(d) : ''}<div><small>${esc(head)}</small><b>${esc(L[0])}</b>${L.slice(1).filter(Boolean).map(l => `<p><small>${esc(l)}</small></p>`).join('')}</div></article>`; }).join('')}</main></html>\n`);
console.log(`${rows.length} written to ${page}`);
