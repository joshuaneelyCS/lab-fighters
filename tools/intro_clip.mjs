// The intro: the clip that plays before the loading screen (index.html, #intro). Cuts the owner's video down for the phone
// and puts it in the game: media/intro/anyth.mp4 (the picture: only the part that isn't black, no sound), anyth.mp3 (its
// sound, played through Web Audio so the phone's silent switch counts) and, inside index.html, a small still of the last
// frame (shown instead when a phone won't play video by itself, or asks for less motion).
// Needs ffmpeg, and Chrome's headless shell for the still. Usage: node tools/intro_clip.mjs <video.mp4>
// The numbers: LEN, how long the clip is (s): past the video's own end its last picture holds, so the name has time to breathe;
// BOX, the part that isn't black, centred, in the video's own pixels; WORDS, the last picture's words: they sit low in the video
// (the second line hangs under the middle), so from `at` (s, its black frame between the pictures and the words) the cut-out moves
// by x, y to put the two lines together in the middle of the screen.
// For another video, change them here, and in index.html the picture's width (#intro video, img) and the times (LFIntro).
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import crypto from 'crypto';
import path from 'path';
import os from 'os';
import fs from 'fs';

const SRC = process.argv[2], LEN = 4.75, BOX = { w: 1720, h: 720, x: 282, y: 1670 }, WORDS = { at: 1.45, x: 4, y: 58 }, OUT = { w: 1032, h: 432 };
if (!SRC) { console.error('Usage: node tools/intro_clip.mjs <video.mp4>'); process.exit(1); }
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), dir = path.join(root, 'media/intro');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-intro-')), ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
fs.mkdirSync(dir, { recursive: true });
const mp4 = path.join(dir, 'anyth.mp4'), mp3 = path.join(dir, 'anyth.mp3'), png = path.join(tmp, 'still.png');
const step = k => `if(lt(t,${WORDS.at}),${BOX[k]},${BOX[k] + WORDS[k]})`;
ff('-i', SRC, '-t', String(LEN), '-an', '-vf', `crop=${BOX.w}:${BOX.h}:'${step('x')}':'${step('y')}',tpad=stop=-1:stop_mode=clone,scale=${OUT.w}:${OUT.h}:flags=lanczos`, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryslow', '-crf', '21',
  '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', mp4);
ff('-i', SRC, '-t', String(LEN), '-vn', '-af', `afade=t=out:st=${LEN - 0.2}:d=0.2`, '-c:a', 'libmp3lame', '-b:a', '128k', mp3);
ff('-ss', String(LEN - 0.05), '-i', mp4, '-frames:v', '1', png);

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const b = await chromium.launch({ headless: true, executablePath: process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const page = await b.newPage();
const still = await page.evaluate(async src => {
  const i = new Image(); i.src = src; await i.decode();
  const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0);
  return c.toDataURL('image/webp', 0.8);
}, 'data:image/png;base64,' + fs.readFileSync(png).toString('base64'));
await b.close();
fs.rmSync(tmp, { recursive: true, force: true });

const v = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8), file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8'), n = 0;
const put = (re, s) => { html = html.replace(re, (...m) => { n++; return m[1] + s + m[2]; }); };
put(/(<img id="inStill" alt="" src=")[^"]*(")/, still);
put(/(media\/intro\/anyth\.mp4\?v=)\w*(')/, v(mp4));
put(/(media\/intro\/anyth\.mp3\?v=)\w*(')/, v(mp3));
if (n !== 3) throw new Error('index.html: the intro\'s three places were not all found (' + n + ')');
fs.writeFileSync(file, html);
for (const f of [mp4, mp3]) console.log(path.relative(root, f), (fs.statSync(f).size / 1024).toFixed(0) + ' KB');
console.log('the still', (still.length / 1024).toFixed(0) + ' KB, in index.html');
