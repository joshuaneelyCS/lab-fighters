// Alpha 2.0: the pictures of the basics' cards (32, and the 8 reflectors), one for each of their four looks, from the very models the arena draws (tools/arena3d/basics.mjs), over a scene in their class's
// colours. Headless; then tools/cards/basics.py puts each in the owner's frame. (Those that were constructs of the game before keep the owner's own picture as their first look: OWN in basics.py.)
//
//   node tools/cards/basics.mjs <folder for the pictures> [thermal_shot,fluid_wall...]
//   ~/.lab-fighters/content-venv/bin/python tools/cards/basics.py <that folder>          (into media/cards/<card>-<0 to 3>.webp; bump CARDV in index.html)
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'), js = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../js');
const dir = path.resolve(process.argv[2] || '.'), only = (process.argv[3] || '').split(',').filter(Boolean); fs.mkdirSync(dir, { recursive: true });

// how each is pictured. el, az: the eye, degrees up from the floor and round it (0: from behind it, 180: from the front). fill: how much of the frame's opening it takes across (over 1.2: it runs out of the picture).
// up: how far above the middle it sits. row: so many of them side by side, `step` apart. pose: as in tools/arena3d/basics.mjs. dark, bloom, expo: less light behind it, less of its own glow, and how brightly it is shown itself
const FORM = { wall: { el: 24, az: 30, fill: 1.42 }, shot: { el: 34, az: 212, fill: 0.86 }, trap: { el: 38, az: 20, fill: 0.95 }, beast: { el: 20, az: 208, fill: 0.88 }, mirror: { el: 14, az: 22, fill: 0.92 } };
const VIEW = {
  kinetic_wall: { pose: { charge: 0.6 } }, kinetic_shot: { az: 24, el: 38, fill: 0.88 }, kinetic_trap: { pose: { fling: 0.25 } }, kinetic_beast: { az: 222, el: 20, fill: 0.9, pose: { walk: 11.5, go: 1 } },
  fluid_wall: { row: 4, step: 30, fill: 1.5 }, fluid_shot: { az: 214, el: 17, fill: 1.16, pose: { mask: [false, true, true, true, false] } }, fluid_trap: { el: 46, fill: 1 }, fluid_beast: { fill: 0.92, dark: 0.4, bloom: 0.6 },
  thermal_wall: { pose: { charge: 0.7 } }, thermal_shot: { az: 208, el: 56, fill: 0.88, pose: { turn: Math.PI } }, thermal_trap: { el: 34, pose: { shut: 0.4 } }, thermal_beast: { az: 146, el: 12, fill: 0.93, pose: { bite: 0.3 } },
  cryogenic_wall: {}, cryogenic_shot: { fill: 0.9, pose: { six: true } }, cryogenic_trap: { el: 40, fill: 1 }, cryogenic_beast: { az: 202, el: 12, fill: 0.85 },
  biotic_wall: { az: 20, el: 14, fill: 1.3 }, biotic_shot: { fill: 0.9, pose: { grow: 0.45 } }, biotic_trap: { az: 62, el: 34, fill: 1.04 }, biotic_beast: { el: 18, fill: 1 },
  reactive_wall: {}, reactive_shot: { el: 72, az: 14, fill: 0.92 }, reactive_trap: { el: 34, fill: 0.92, pose: { shut: 0.12 } }, reactive_beast: { el: 22, fill: 0.94 },
  charge_wall: { pose: { link: 1 } }, charge_shot: { el: 80, az: 344, fill: 0.92, dark: 0.3, bloom: 0.45, expo: 0.92 }, charge_trap: { az: 14, el: 40, pose: { charge: 1 } }, charge_beast: { az: 202, el: 8, fill: 0.86 },
  mineral_wall: { az: 32, el: 20, fill: 1.3 }, mineral_shot: { el: 46, az: 24, fill: 0.9, bloom: 0.5, expo: 0.80 }, mineral_trap: { az: 58, el: 40, fill: 1.02, pose: { shut: 0.12 } }, mineral_beast: { el: 24, fill: 1 }
};
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); page.on('pageerror', e => console.log('ERROR', e.message)); await page.route(/^https?:/, r => r.abort()); await page.setContent('<canvas id="c" width="64" height="64"></canvas>');
for (const f of ['core/classes.js', 'arena-models.js', 'arena-kit.js', 'arena3d.js']) await page.addScriptTag({ path: path.join(js, f) });
await page.evaluate(() => LFArena3D.start(document.getElementById('c'), window.LFArenaModels));
const ids = (await page.evaluate(() => LFClass.CLASSES.map(c => c.id))).flatMap(c => Object.keys(FORM).map(f => `${c}_${f}`)).filter(k => !only.length || only.includes(k)); let n = 0;
for (const id of ids) for (let s = 0; s < 4; s++) {
  const [url, cut] = await page.evaluate(({ id, s, V }) => {
    const [cl, form] = id.split('_'), b = { cls: cl, form }, C = Object.assign({}, LFClass.cls(cl), cl === 'charge' ? { dark: '#7a3a00' } : null), S = 760, lit = 1 - (V.dark || 0), make = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, [cv, g] = make(S);
    const tone = (hex, k, a = 1) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return `rgba(${v.map(q => Math.round(k < 0 ? q * (1 + k) : q + (255 - q) * k)).join(',')},${a})`; };
    let q = [...id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7 + s) >>> 0; const R = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296, TAU = Math.PI * 2;
    const orb = (x, y, r, c0, c1, k = 1, G = g) => { const h = G.createRadialGradient(x, y, 0, x, y, r); h.addColorStop(0, c0); h.addColorStop(1, c1); G.save(); G.translate(x, y); G.scale(1, k); G.translate(-x, -y); G.fillStyle = h; G.fillRect(x - r, y - r, r * 2, r * 2); G.restore(); };
    // ---- it, fitted: once to see how big it comes out, and again at the size it should have
    const rad = Math.PI / 180, shoot = (span, px) => { const [c, G] = make(px), p = LFArena3D.portrait({ m: `${id}-${s}`, px: [px, px], span, el: V.el, az: V.az, at: [0, 0, 0], pose: Object.assign({ t: 1.3, go: b.form === 'shot' ? 1 : 0, spin: 0.4, shut: 0 }, V.pose) }), k = px / span;
      const N = V.row || 1, ux = Math.cos(V.az * rad) * (V.step || 0) * k, uy = Math.sin(V.az * rad) * Math.sin(V.el * rad) * (V.step || 0) * k; for (let i = 0; i < N; i++) G.drawImage(p.cv, (i - (N - 1) / 2) * ux, (i - (N - 1) / 2) * uy); return c; };   // (a row of them: far ones first)
    const box = c => { const w = 200, [t, G] = make(w); G.drawImage(c, 0, 0, w, w); const d = G.getImageData(0, 0, w, w).data; let x0 = w, y0 = w, x1 = 0, y1 = 0; for (let i = 0; i < w * w; i++) if (d[i * 4 + 3] > 150) { const x = i % w, y = i / w | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); } return [x0, y0, x1, y1].map(v => v / w); };
    const wide = b.form === 'shot' && id !== 'fluid_shot' ? 6 : V.row ? 190 : 170, B = box(shoot(wide, 800)), run = V.fill > 1.2, size = Math.max(B[2] - B[0], (B[3] - B[1]) * (run ? V.fill / 0.95 : 0.88)), fill = V.fill * (run ? 1 : 0.85), span = wide * size / fill, z = wide / span, ox = ((B[0] + B[2]) / 2 - 0.5) * z, oy = ((B[1] + B[3]) / 2 - 0.5) * z;
    const it = shoot(span * 2, S * 4), at = [S / 2 - ox * S - S, S * (0.5 - (V.up || 0)) - oy * S - S], put = (G, dx = 0, dy = 0) => G.drawImage(it, at[0] + dx, at[1] + dy, S * 2, S * 2), foot = Math.min(S * 0.9, S * (0.5 - (V.up || 0)) + (B[3] - B[1]) * z * S / 2);
    // ---- the room behind it: dark, its class's light in the middle of it, and more of that the further it has come
    const bg = g.createLinearGradient(0, 0, 0, S); bg.addColorStop(0, tone(C.dark, -0.74)); bg.addColorStop(0.62, tone(C.dark, -0.42)); bg.addColorStop(0.64, tone(C.dark, -0.62)); bg.addColorStop(1, tone(C.dark, -0.86)); g.fillStyle = bg; g.fillRect(0, 0, S, S);
    g.save(); g.globalCompositeOperation = 'lighter'; orb(S * 0.5, S * 0.42, S * (0.52 + 0.05 * s), tone(C.main, 0.05, lit * (0.62 + 0.09 * s)), tone(C.main, 0, 0)); orb(S * 0.5, S * 0.40, S * 0.27, tone(C.main, 0.55, lit * (0.22 + 0.10 * s)), tone(C.main, 0.5, 0));
    g.filter = 'blur(7px)'; for (let i = 0; i < 7; i++) { const x = R() * S, w = 18 + R() * 60; const l = g.createLinearGradient(0, 0, 0, S * 0.63); l.addColorStop(0, tone(C.main, 0.3, 0)); l.addColorStop(1, tone(C.main, 0.2, 0.05 + 0.10 * R())); g.fillStyle = l; g.fillRect(x, 0, w, S * 0.63); }          // tall shapes far off, out of focus
    if (s) { g.translate(S / 2, S * 0.46); const n = 9 + s * 3; for (let i = 0; i < n; i++) { const a = (i + 0.4 * R()) / n * TAU, w = 0.05 + 0.05 * R() + 0.012 * s, l = g.createRadialGradient(0, 0, S * 0.1, 0, 0, S * 0.75); l.addColorStop(0, tone(C.main, 0.6, lit * (0.10 + 0.07 * s))); l.addColorStop(1, tone(C.main, 0.4, 0)); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, S, a - w, a + w); g.closePath(); g.fillStyle = l; g.fill(); } } g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; orb(S / 2, foot, S * 0.52, tone(C.main, 0.1, 0.42), tone(C.main, 0, 0), 0.30); g.restore();                                                                     // its light on the floor,
    if (b.form !== 'shot' || id === 'fluid_shot') { g.save(); g.filter = 'blur(16px)'; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(S / 2, foot - S * 0.035, Math.min(S * 0.6, (B[2] - B[0]) * z * S * 0.44), S * 0.06, 0, 0, TAU); g.fillStyle = tone(C.dark, -0.92); g.fill(); g.restore(); }   // and its shadow there
    else { g.save(); g.filter = 'blur(3px)'; g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; const a = (V.az - 90) * rad, dx = -Math.cos(a), dy = -Math.sin(a) * Math.sin(V.el * rad); for (let i = 0; i < 13; i++) { const x = R() * S, y = R() * S, l = S * (0.12 + 0.3 * R()), h = g.createLinearGradient(x, y, x + dx * l, y + dy * l); h.addColorStop(0, tone(C.main, 0.6, 0.3)); h.addColorStop(1, tone(C.main, 0.4, 0)); g.strokeStyle = h; g.lineWidth = 2 + 7 * R(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * l, y + dy * l); g.stroke(); } g.restore(); }   // (what flies: the air it cuts through)
    // ---- what hangs in the air of each class's lab. near: in front of it, bigger and out of focus
    const air = (n, near) => { for (let i = 0; i < n; i++) { const x = R() * S, y = R() * S, r = near ? 7 + R() * 13 : 2.5 + R() * 6, a = near ? 0.55 : 0.35 + 0.5 * R(), t = R() * TAU; g.save(); g.translate(x, y); g.rotate(t); if (near) g.filter = 'blur(3px)';
      const k = { thermal: 0, kinetic: 1, fluid: 2, cryogenic: 3, biotic: 4, reactive: 2, charge: 0, mineral: 5 }[b.cls];
      if (k === 0) { g.globalCompositeOperation = 'lighter'; orb(0, 0, r * 2.2, tone(C.main, 0.25, a), tone(C.main, 0, 0)); orb(0, 0, r * 0.8, 'rgba(255,250,225,' + a + ')', 'rgba(255,240,190,0)'); }
      if (k === 1) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.7; g.fillStyle = tone(C.main, 0.5); g.beginPath(); g.moveTo(-r, -r * 0.5); g.lineTo(r * 0.8, 0); g.lineTo(-r * 0.2, r * 0.7); g.fill(); }
      if (k === 2) { orb(0, 0, r, tone(C.main, 0.5, 0.05), tone(C.main, 0.7, a * 0.55)); g.globalAlpha = a; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.strokeStyle = tone(C.main, 0.75, 0.75); g.lineWidth = r * 0.13; g.stroke(); g.rotate(-t); g.beginPath(); g.arc(-r * 0.36, -r * 0.4, r * 0.2, 0, TAU); g.fillStyle = '#fff'; g.fill(); }
      if (k === 3) { g.globalAlpha = a; orb(0, 0, r, 'rgba(255,255,255,1)', 'rgba(220,246,255,0)'); }
      if (k === 4) { g.globalAlpha = a; g.beginPath(); g.moveTo(-r * 1.3, 0); g.quadraticCurveTo(0, -r, r * 1.3, 0); g.quadraticCurveTo(0, r, -r * 1.3, 0); g.fillStyle = tone(C.main, 0.15 + 0.4 * R()); g.fill(); }
      if (k === 5) { g.globalAlpha = a; g.beginPath(); for (let j = 0; j < 5; j++) g.lineTo(Math.cos(j / 5 * TAU) * r * (0.7 + 0.5 * R()), Math.sin(j / 5 * TAU) * r * (0.7 + 0.5 * R())); g.closePath(); g.fillStyle = tone(C.main, 0.1 + 0.5 * R()); g.fill(); }
      g.restore(); } };
    air(15 + s * 5, false);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (0.34 + 0.05 * s) * (V.bloom || 1); g.filter = 'blur(26px) saturate(1.5)'; put(g); g.restore();                                                                  // it glows into the room,
    g.save(); g.shadowColor = tone(C.dark, -0.9, 0.7); g.shadowBlur = 22; g.shadowOffsetY = 12; g.filter = V.expo ? `brightness(${V.expo}) contrast(1.22) saturate(1.2)` : 'contrast(1.10) saturate(1.10)'; put(g); g.restore();
    { const [m, M] = make(S); put(M); M.globalCompositeOperation = 'source-atop'; const l = M.createLinearGradient(0, S * 0.12, 0, S * 0.95); l.addColorStop(0, 'rgba(255,255,255,.10)'); l.addColorStop(0.45, 'rgba(255,255,255,0)'); l.addColorStop(1, tone(C.dark, -0.85, 0.55)); M.clearRect(0, 0, 0, 0); M.globalCompositeOperation = 'source-in'; M.fillStyle = l; M.fillRect(0, 0, S, S); g.drawImage(m, 0, 0); }        // and is lit from above, darker toward the floor
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.20 * (V.bloom || 1); g.filter = 'blur(9px) brightness(1.1)'; put(g); g.restore(); air(3 + s, true);
    const vg = g.createRadialGradient(S / 2, S / 2, S * 0.34, S / 2, S / 2, S * 0.62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = vg; g.fillRect(0, 0, S, S);
    const solo = make(400); { const w = Math.max(1, fill / 0.92); solo[1].drawImage(it, 200 + (at[0] - S / 2) / S * 400 / w, 200 + (at[1] - S / 2) / S * 400 / w, 800 / w, 800 / w); }                                         // and the model by itself, all of it, for its panel in the Lab
    return [cv.toDataURL('image/png'), solo[0].toDataURL('image/png')];
  }, { id, s, V: Object.assign({}, FORM[id.split('_')[1]], VIEW[id]) });
  for (const [u, pre] of [[url, ''], [cut, 's-']]) fs.writeFileSync(path.join(dir, `${pre}${id}-${s}.png`), Buffer.from(u.split(',')[1], 'base64')); n++;
}
await browser.close(); console.log(n, 'pictures in', dir);
