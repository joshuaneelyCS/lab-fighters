// Writes animation-lab/bot.js: the robot's mesh for the animation lab, copied from index.html's LUMENBOT line (without the home
// painting), so the lab opens straight from the file. tools/rig/skin.mjs runs it by itself; run it after any other change to the mesh:
//   node tools/rig/lab.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { read, PAGE } from './mesh.mjs';
export function writeLab(page = PAGE) {
  const m = read(page), out = path.join(path.dirname(page), 'animation-lab', 'bot.js'), mc = m.line.match(/mc: '([^']+)'/);
  if (!mc) throw new Error('LUMENBOT has no mc');
  const s = `// The robot's mesh, copied from index.html by tools/rig/lab.mjs (not edited by hand).\nconst LUMENBOT = {meta: ${JSON.stringify(m.meta)}, mesh: '${m.b64}', mc: '${mc[1]}'};\n`;
  fs.writeFileSync(out, s); return [out, s.length];
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const [f, n] = writeLab(); console.log(`wrote ${f} (${(n / 1024) | 0} KB)`); }
