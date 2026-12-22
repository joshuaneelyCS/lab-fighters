// The game the clip factory films (film.mjs, make.mjs): always the game as it is now on GitHub's main, never an older copy.
// The owner, 2026-12-21: clips showed old versions of the game. The folder the factory runs in is often behind main (many chats
// share it), and footage is kept between runs, so:
//   - the game is taken fresh from origin/main into clips/game (index.html, js, css and media: all the page loads), once for each
//     new commit there, and filmed from there;
//   - every piece of footage notes which game it was filmed from (game.json: its id, from the game's own files), and footage of
//     any other game than the one being filmed now is filmed again (make.mjs).
// --here films the folder the factory is in instead (to try a change before it is on main, and the tests); its id comes from the
// files themselves, so its footage is never taken for main's.
import { execFileSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const PARTS = ['index.html', 'js', 'css', 'media'];   // what the game's page loads

function walk(dir, out) {             // every file under dir, in a fixed order
  for (const e of fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name < b.name ? -1 : 1)) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else if (e.isFile()) out.push(p);
  }
  return out;
}
export function filesId(dir) {        // the game in dir, as one id from its files' contents
  const h = crypto.createHash('sha1');
  for (const part of PARTS) {
    const p = path.join(dir, part);
    if (!fs.existsSync(p)) continue;
    for (const f of fs.statSync(p).isDirectory() ? walk(p, []) : [p]) { h.update(path.relative(dir, f)); h.update('\0'); h.update(fs.readFileSync(f)); }
  }
  return h.digest('hex').slice(0, 16);
}
const git = (root, ...a) => execFileSync('git', ['-C', root, ...a], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim();

// {dir, id, from, commit}: the folder to film the game from, and which game that is
export function gameToFilm({root, keep, here = false, say = console.log}) {
  if (here) return {dir: root, id: 'here-' + filesId(root), from: 'here', commit: null};
  try { execFileSync('git', ['-C', root, 'fetch', '--quiet', 'origin', 'main'], {stdio: 'ignore', timeout: 180000}); }
  catch (e) { say('  (GitHub could not be reached: filming main as it was last fetched)'); }
  const commit = git(root, 'rev-parse', 'origin/main');
  const dir = keep, stamp = path.join(dir, '.commit');
  if (!fs.existsSync(stamp) || fs.readFileSync(stamp, 'utf8').trim() !== commit) {
    say(`  the game as it is on main (${commit.slice(0, 7)}), into ${dir}`);
    fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
    const tar = execFileSync('git', ['-C', root, 'archive', '--format=tar', commit, ...PARTS], {maxBuffer: 1 << 30});
    execFileSync('tar', ['-x', '-C', dir], {input: tar, maxBuffer: 1 << 30});
    fs.writeFileSync(path.join(dir, '.id'), filesId(dir) + '\n');
    fs.writeFileSync(stamp, commit + '\n');
  }
  return {dir, id: fs.readFileSync(path.join(dir, '.id'), 'utf8').trim(), from: 'main', commit};
}
