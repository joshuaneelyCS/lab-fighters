// How the game's last 40 runs on the iPhone plugged into this Mac ended (js/core/blackbox.js): crashes first seen here, not guessed at.
//   node tools/memory/crashes.mjs          each run: when, how long, matches, how it ended, what was on the screen
//   node tools/memory/crashes.mjs --bad    only the ones that look like a crash to a player
import { onPhone } from '../app/phone-store.mjs';
let all; try { all = onPhone(['lf.box', 'lf.box.now']); } catch (err) { console.log("The phone couldn't be read: " + String(err.stderr || err.message).trim().split('\n')[0]); process.exit(1); }
if (!all) { console.log('No iPhone with the game on it can be reached: plug it in and unlock it.'); process.exit(1); }
export const crash = r => r.how === 'killed' || r.how === 'closed' && r.front || /^no graphics/.test(r.why || '');
const HOW = { again: 'loaded again', killed: 'ENDED BY iOS', closed: 'app closed' }, when = t => new Date(t).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' });
for (const s of all) {
  const runs = [...(s['lf.box'] || [])].reverse(), bad = runs.filter(crash), now = s['lf.box.now'];
  if (!runs.length && !now) { console.log('No record yet: it starts with the first run of this version of the game.'); continue; }
  for (const r of process.argv.includes('--bad') ? bad : runs) console.log(when(r.t0), `${Math.round((r.t - r.t0) / 60000)} min`.padStart(7), `${r.n} match${r.n === 1 ? '' : 'es'}`.padStart(10), ((HOW[r.how] || '?') + (r.why ? ` (${r.why})` : r.how === 'again' ? '' : r.front ? ', in front' : ', put away')).padEnd(34), r.at,
    r.ret && !r.ret.ok ? `| ${r.ret.ok === false ? 'came back wrong: ' + r.ret.why : 'ended before its last return was found well'} (away ${r.ret.away} s)` : '',
    r.gone ? `| ${r.gone} 3D canvases lost, last ${r.lost}` : '', r.err ? `| ${r.err} errors: ${r.said.join(' ; ')}` : '', crash(r) ? '  <-- crash' : '');
  console.log(`${runs.length} runs, ${bad.length} of them a crash to a player.` + (now ? ` The last one (not over, as far as the phone knows) began ${when(now.t0)}: ${now.n} matches, ${now.at}.` : ''));
}
