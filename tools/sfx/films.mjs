// The victory films as they look and sound in the game, as videos to watch: each stepped frame by frame headless (no window), every sound it
// plays written down as it starts, and the game's own recordings of them laid at those moments.   node tools/sfx/films.mjs [film ...]
// Out: LF_FILMS (or source_assets/sounds/elevenlabs/films)/<id>.mp4, .jpg and .json (its sounds and when). PLAYWRIGHT_CORE, CHROME_SHELL as in tools/cine/frames.mjs.
import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url'; import { execFileSync } from 'child_process';
import path from 'path'; import os from 'os'; import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(here, '../..'), F = process.env.LF_FILMS || path.join(ROOT, 'source_assets/sounds/elevenlabs/films'); fs.mkdirSync(F, {recursive: true});
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const W = 390, H = 844, FPS = 30, CARD = 0.55, HOLD = 1, LOUD = 0.6, snd = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-snd-'));
// the sounds: the films' own (js/cine-sounds.js), and the owner's two that the game already has (index.html)
const SND = {}, keep = (n, src, vol) => { const f = path.join(snd, n + '.mp3'); fs.writeFileSync(f, Buffer.from(src.slice(src.indexOf(',') + 1), 'base64')); SND[n] = {f, vol}; };
{ const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'js/cine-sounds.js'), 'utf8'))(w); for (const [n, d] of Object.entries(w.LFCineSounds)) keep(n, d.src, d.vol);
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); for (const [n, k] of [['uhoh', 'BALLLINE4'], ['boing', 'BALLBOUNCE']]) { const m = page.match(new RegExp(`const ${k} = \\{vol: ([0-9.]+)[^}]*?src: .(data:audio/[a-z0-9]+;base64,[A-Za-z0-9+/=]+)`)); if (m) keep(n, m[2], +m[1]); } }
const browser = await chromium.launch({executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']});
const page = await (await browser.newContext({viewport: {width: W, height: H}, isMobile: true, hasTouch: true, reducedMotion: 'no-preference'})).newPage(); page.setDefaultTimeout(120000);
page.on('pageerror', e => console.log('page:', e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFCine);
await page.evaluate(async () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); await LFCine.warm(); });
for (const id of process.argv.length > 2 ? process.argv.slice(2) : await page.evaluate(() => LFCine.list().map(d => d.id))) {
  const len = await page.evaluate(id => LFCine.get(id).len, id), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-film-'));
  await page.evaluate(id => {
    window.__T = -0.55; window.__cues = []; window.__off = LFCine.on((n, o) => __cues.push({n, at: o.at == null ? __T : o.at, v: o.v == null ? 1 : o.v, rate: o.rate || 1}));
    window.__p = LFCine.play({id, who: {name: 'Josh', card: 'concrete'}, manual: true, stay: true});
    window.__hold = () => { for (const a of document.getAnimations()) { if (a.__t0 == null) { a.__t0 = __T <= -0.5 ? -0.55 : __T; a.pause(); } const e = a.effect && a.effect.getComputedTiming().endTime; if (a.playState === 'finished') continue; const t = (__T - a.__t0) * 1000; if (e !== Infinity && t >= e) a.finish(); else a.currentTime = t; } };   // the page's own animations on the film's clock
  }, id);
  await page.waitForFunction(() => window.__p && window.__p.ready);
  const n = Math.round((len + HOLD) * FPS), pre = Math.round(CARD * FPS);   // (pre: the title card wiping on, before the film's clock starts)
  for (let i = -pre; i <= n; i++) {
    await page.evaluate(([t, d]) => { __T = t; if (d) __p.step(d, 1); __hold(); }, [i === -pre ? -CARD : i / FPS, i > 0 ? 1 / FPS : 0]);
    await page.screenshot({path: path.join(tmp, `f${String(i + pre).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92});
  }
  const cues = await page.evaluate(() => { __off(); __p.stop(); __p = null; return __cues; });
  const ins = [], fl = []; for (const c of cues) {
    const s = SND[c.n]; if (!s) { console.log(id, 'no sound for', c.n); continue; }
    const at = CARD + c.at, skip = Math.max(0, -at);
    ins.push('-i', s.f); fl.push(`[${ins.length / 2}:a]aformat=channel_layouts=stereo:sample_rates=44100,atrim=start=${skip.toFixed(3)},asetpts=N/SR/TB${c.rate !== 1 ? `,asetrate=${Math.round(44100 * c.rate)},aresample=44100` : ''},volume=${(s.vol * c.v).toFixed(3)},adelay=${Math.round(Math.max(0, at) * 1000)}:all=1[a${fl.length}]`);
  }
  const dur = CARD + n / FPS;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'), ...ins, '-filter_complex',
    `[0:v]scale=390:-2,format=yuv420p[v];${fl.join(';')};${fl.map((_, i) => `[a${i}]`).join('')}amix=inputs=${fl.length}:normalize=0:duration=longest,volume=${LOUD},alimiter=limit=0.95:attack=1:release=50:level=false,apad=whole_dur=${dur.toFixed(3)},atrim=0:${dur.toFixed(3)},afade=t=out:st=${(dur - 0.12).toFixed(3)}:d=0.12[a]`,
    '-map', '[v]', '-map', '[a]', '-t', dur.toFixed(3), '-c:v', 'libx264', '-crf', '23', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', path.join(F, id + '.mp4')], {maxBuffer: 1 << 26});
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(CARD + len - 0.5), '-i', path.join(F, id + '.mp4'), '-frames:v', '1', '-q:v', '4', path.join(F, id + '.jpg')]);
  fs.writeFileSync(path.join(F, id + '.json'), JSON.stringify({card: CARD, dur, cues}));
  fs.rmSync(tmp, {recursive: true}); console.log(id, dur.toFixed(2) + ' s', cues.length, 'sounds', (fs.statSync(path.join(F, id + '.mp4')).size / 1e6).toFixed(2) + ' MB', cues.map(c => c.n + '@' + c.at.toFixed(2)).join(' '));
}
await browser.close(); fs.rmSync(snd, {recursive: true});
