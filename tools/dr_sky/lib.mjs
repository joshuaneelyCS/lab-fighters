// Dr. Sky, the training's guide (js/ui/guide.js), and the hand that points: the owner's pictures (source_assets/dr_sky, not in git)
// repaired and cut for the game. Run in this order, anywhere but in the repo's root; the steps write PNGs to the folder you are in:
//   node fix.mjs      the character sheet (sheet.webp): no caution tape, one-piece gloves, the stray finger  -> full, cheer, shock.png
//   node talk.mjs     the two she talks in (talk.webp, arms.webp): no tape, three even fingers               -> talk, arms.png
//   node body.mjs     cheer and shock, only a bust on the sheet, given talk's body and belt                 -> cheer-body, shock-body.png
//   node hand.mjs     the pointing hand (hand.webp), its finger a little shorter                              -> hand.png
//   node export.mjs ./ <repo>/media/guide/   all of them as the WebPs the game loads (bump their ?v= in guide.js, guide.css, results.js)
// A new pose: the same crop as talk.webp (her head then stays put from one to the next), added to talk.mjs, to BIG in export.mjs, to
// POSES in js/ui/guide.js and to the .is-/.p- rules in css/guide.css.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
export const SRC = process.env.DR_SKY_SRC || new URL('../../source_assets/dr_sky/', import.meta.url).pathname;
export const data = f => `data:image/${path.extname(f).slice(1)};base64,` + fs.readFileSync(f).toString('base64');
export async function run(fn, arg) { const b = await chromium.launch({ executablePath: EXE, headless: true }); const p = await (await b.newContext({ viewport: { width: 800, height: 600 } })).newPage(); p.on('console', m => console.log(m.text())); try { return await p.evaluate(fn, arg); } finally { await b.close(); } }
export const save = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
