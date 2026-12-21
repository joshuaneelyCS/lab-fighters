// What is wrong with the clips, without drawing them (in Node, a second or so for them all):
//   node tools/rig/audit.mjs                 every clip in js/moves.js, js/cine-wins.js and js/dances.js: one line each, and its troubles
//   node tools/rig/audit.mjs flex dance      just those; --pose "{both: 'flex'}" checks a pose and says where its hands get to
import path from 'path'; import { fileURLToPath } from 'url'; import fs from 'fs';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'); globalThis.window = globalThis;
for (const f of ['rig', 'anim', 'dances', 'moves', 'cine-props', 'cine-wins']) if (fs.existsSync(`${ROOT}/js/${f}.js`)) try { await import(`${ROOT}/js/${f}.js`); } catch (e) { console.log(`js/${f}.js: ${e.message}`); if (f !== 'cine-wins' && f !== 'dances') process.exit(1); }
const argv = process.argv.slice(2), i = argv.indexOf('--pose'), r = v => '[' + v.map(x => +x.toFixed(1)).join(', ') + ']';
if (i >= 0) {
  for (const e of argv.slice(i + 1)) {
    const p = LFAnim.pose(eval('(' + e + ')')), S = LFRig.solve(p), p0 = v => v || 0;
    console.log(e.slice(0, 100)); for (const s of ['L', 'R']) { const k = s === 'L' ? 1 : -1, h = S.hand[s], o = a => r([k * (a[0] - p0(p.x)), p0(p.y) - a[1], a[2]]); console.log(`  hand${s} at ${o(h.at)} aimed ${o(h.want)} elbow ${o(h.elbow)} bent ${Math.round(h.bend * 57.3)}°`); }
    for (const x of LFRig.check(p)) console.log('  ' + x.kind.padEnd(8) + x.says);
  }
} else {
  const ids = argv.length ? argv.filter(id => LFAnim.has(id) || (console.log(`no clip called ${id}: there are ${LFAnim.list().map(c => c.id).join(' ')}`), false)) : LFAnim.list().map(c => c.id); let bad = 0;
  for (const id of ids) { const a = LFAnim.audit(id); console.log(`${id.padEnd(12)} ${LFAnim.len(id).toFixed(2)} s, fastest ${a.fastest}/s, feet slid ${a.slide.L.toFixed(1)} ${a.slide.R.toFixed(1)}${a.issues.length ? '' : ': clean'}`); for (const x of a.issues) { bad++; console.log(`    ${x.kind.padEnd(8)}${x.t} s: ${x.says}${x.times > 1 ? ` (${x.times} frames, ${x.from}-${x.until})` : ''}`); } }
  console.log(`${ids.length} clips, ${bad} things to look at`);
}
