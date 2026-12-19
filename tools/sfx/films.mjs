// The victory films with the sounds being reviewed in place: each film stepped frame by frame headless (no window), every cue it plays
// written down, and the sounds in ready/ (tools/sfx/make.mjs) laid at those moments.   node tools/sfx/films.mjs [film ...]
// Out: LF_SFX/films/<id>.mp4 and .jpg. PLAYWRIGHT_CORE, CHROME_SHELL as in tools/cine/frames.mjs.
import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url'; import { execFileSync } from 'child_process';
import path from 'path'; import os from 'os'; import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(here, '../..'), OUT = process.env.LF_SFX || path.join(ROOT, 'source_assets/sounds/elevenlabs'), OWN = path.join(OUT, '..');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const W = 390, H = 844, FPS = 30, CARD = 0.55, HOLD = 1.1, F = path.join(OUT, 'films'); fs.mkdirSync(F, {recursive: true});
const list = JSON.parse(fs.readFileSync(path.join(OUT, 'list.json'), 'utf8')), R = (id, n = 0) => { const t = list[id][n % list[id].length]; return {f: path.join(OUT, 'ready', t.file + '.wav'), pk: t.tLoud, len: t.len}; };
const own = (f, pk = 0, v = 1) => ({f: path.join(OWN, f), pk, v});
const STYLE = {showoff: 'hero', eureka: 'lab', punk: 'rock', chill: 'chill'};
// a cue (js/cine.js SOUNDS) as a sound: where its loudest should land (hit: s after the cue; left out, it starts on the cue)
function soundOf(film, n, o, seen) {
  const st = STYLE[film], once = k => seen[k] ? null : (seen[k] = 1);
  switch (n) {
    case 'riser': return R('cine-riser');
    case 'reveal': return {...R('cine-reveal'), hit: 0.02};
    case 'whoosh': return {...R('cine-whoosh'), hit: (o.len || 0.35) * 0.6};
    case 'impact': return R('cine-impact');
    case 'bass': return R('cine-bass');
    case 'slam': return {...R('name-slam', 1), v: 0.8};
    case 'stinger': return R('stinger-' + (o.style || st));
    case 'pose': return R('pose-' + (o.style || st));
    case 'glint': return R('cine-glint');
    case 'step': return R('strut-step', o.i || 0);
    case 'kick': return once('beat') && R(film === 'punk' ? 'punk-riff' : 'showoff-groove');
    case 'fizz': return seen.fizz ? null : (seen.fizz = 1, R('flask-shake'));
    case 'glass': return R('flask-glass');
    case 'boom': return film === 'eureka' ? R('eruption') : own('ball-boom.mp3', 0, (o.big || 1) * 0.5);
    case 'scratch': return R('record-scratch');
    case 'crash': return R('crash-cymbal');
    case 'spray': return R('spray-tag', seen.sp = (seen.sp || 0) + 1);
    case 'whistle': return R('lazy-whistle');
    case 'uhoh': return own('ball-line-4.wav', 0, 0.45);
    case 'boing': return own('ball-bounce.mp3', 0, 0.35);
    case 'alarm': return R('lab-alarm');
    case 'yawn': return R('robot-yawn');
    case 'ding': return R('thumb-ding');
  }
  return null;
}
const browser = await chromium.launch({executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']});
const page = await (await browser.newContext({viewport: {width: W, height: H}, isMobile: true, hasTouch: true, reducedMotion: 'no-preference'})).newPage();
page.on('pageerror', e => console.log('page:', e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFCine);
await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
for (const id of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(STYLE)) {
  const len = await page.evaluate(id => LFCine.get(id).len, id), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-film-'));
  await page.evaluate(id => {
    window.__T = -0.55; window.__cues = []; window.__off = LFCine.on((n, o) => __cues.push([__T, n, JSON.parse(JSON.stringify(o))]));
    window.__p = LFCine.play({id, who: {name: 'Josh', card: 'concrete'}, manual: true, stay: true});
    window.__hold = () => { for (const a of document.getAnimations()) { if (a.__t0 == null) { a.__t0 = __T <= -0.5 ? -0.55 : __T; a.pause(); } const e = a.effect && a.effect.getComputedTiming().endTime; if (a.playState === 'finished') continue; const t = (__T - a.__t0) * 1000; if (e !== Infinity && t >= e) a.finish(); else a.currentTime = t; } };   // the page's own animations on the film's clock
  }, id);
  await page.waitForFunction(() => window.__p && window.__p.ready, null, {timeout: 20000});
  const n = Math.round((len + HOLD) * FPS), pre = Math.round(CARD * FPS);   // (pre: the title card wiping on, before the film's clock starts)
  for (let i = -pre; i <= n; i++) {
    await page.evaluate(([t, d]) => { __T = t; if (d) __p.step(d, 1); __hold(); }, [i === -pre ? -CARD : i / FPS, i > 0 ? 1 / FPS : 0]);
    await page.screenshot({path: path.join(tmp, `f${String(i + pre).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92});
  }
  const cues = await page.evaluate(() => { __off(); __p.stop(); __p = null; return __cues; });
  const seen = {}, ins = [], fl = []; cues.forEach(([t, name, o]) => {
    const s = soundOf(id, name, o, seen); if (!s) { if (!['hat', 'snare', 'kick', 'chord', 'fizz'].includes(name)) console.log(id, 'no sound for', name); return; }
    let at = Math.max(0, CARD + t) + (s.hit == null ? 0 : s.hit - s.pk), skip = 0; if (at < 0) { skip = -at; at = 0; }
    ins.push('-i', s.f); fl.push(`[${ins.length / 2}:a]aformat=channel_layouts=stereo:sample_rates=44100,atrim=start=${skip.toFixed(3)},asetpts=N/SR/TB,volume=${s.v || 1},adelay=${Math.round(at * 1000)}:all=1[a${fl.length}]`);
  });
  const dur = CARD + n / FPS;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'), ...ins, '-filter_complex',
    `[0:v]scale=390:-2,format=yuv420p[v];${fl.join(';')};${fl.map((_, i) => `[a${i}]`).join('')}amix=inputs=${fl.length}:normalize=0:duration=longest,volume=0.8,alimiter=limit=0.9:attack=1:release=60:level=false,atrim=0:${dur.toFixed(3)},afade=t=out:st=${(dur - 0.3).toFixed(3)}:d=0.3[a]`,
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', path.join(F, id + '.mp4')], {maxBuffer: 1 << 26});
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(CARD + len - 0.5), '-i', path.join(F, id + '.mp4'), '-frames:v', '1', '-q:v', '4', path.join(F, id + '.jpg')]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(F, id + '.mp4'), '-vf', 'fps=3,scale=130:-1,tile=9x2', '-frames:v', '1', path.join(F, id + '-sheet.jpg')]);
  fs.rmSync(tmp, {recursive: true}); console.log(id, dur.toFixed(2) + ' s', cues.length, 'cues', (fs.statSync(path.join(F, id + '.mp4')).size / 1e6).toFixed(2) + ' MB', cues.map(c => c[1] + '@' + c[0].toFixed(2)).join(' ').slice(0, 900));
}
await browser.close();
