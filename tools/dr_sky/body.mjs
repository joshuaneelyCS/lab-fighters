// Her other faces: the owner drew cheer and shock only as busts, so each head goes on talk's body (in talk's frame's px, 1020 x 1234). Her arms, sleeves, cuffs and gloves are talk's, as the owner drew them, in
// every pose: arms put together from pieces, crossed or raised, were turned down three times (2026-12-28 and 29). A pose with other arms has to be a new drawing of the owner's, waist up like talk.webp.
//   node body.mjs   (after fix.mjs and talk.mjs, in the same folder)   -> cheer-body, shock-body.png
import { run, data, save } from './lib.mjs';
const src = { talk: data('talk.png'), cheer: data('cheer.png'), shock: data('shock.png') };
const r = await run(async src => {
  const W = 1020, H = 1234, Q = 2, im = {}, out = {}, EAR = [427, 412];
  for (const k in src) { const i = im[k] = new Image(); i.src = src[k]; await i.decode(); }
  const LAY = { talk: [.5, -60, -5] };
  for (const [k, z, x, y] of [['cheer', .852, 338, 480], ['shock', .875, 489, 482]]) LAY[k] = [z, EAR[0] - x * z, EAR[1] - y * z];
  const poly = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); };
  // a piece of a source: inside the points, moved down by dy and scaled about a point
  const put = (g, k, p, { dy = 0, z = 1, at = [0, 0], tone = 'none' } = {}) => {
    g.save(); g.translate(at[0], at[1] + dy); g.scale(z, z); g.translate(-at[0], -at[1]);
    poly(g, p); g.clip(); g.filter = tone; const [s, x, y] = LAY[k]; g.drawImage(im[k], x, y, im[k].width * s, im[k].height * s); g.restore();
  };
  const make = f => { const c = document.createElement('canvas'); c.width = W * Q; c.height = H * Q; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.scale(Q, Q); g.lineJoin = g.lineCap = 'round'; f(g); return c.toDataURL('image/png'); };
  const SKIN = 'brightness(1.07) saturate(1.03)';   // (the sheet's skin is a shade darker than talk's)
  const BODY = [[600, 440], [604, 499], [650, 505], [700, 518], [750, 537], [779, 556], [1020, 556], [1020, 1240]];   // the right of talk's neck, over her lapel, and all below
  const ink = '#07050c';
  const jaw = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = ink; g.lineWidth = 15; g.stroke(); };
  out.cheer = make(g => {
    put(g, 'talk', [[0, 1240], [0, 535], [270, 535], [270, 465], [378, 465], [378, 400], [450, 420], [470, 400], ...BODY]);
    jaw(g, [[660, 452], [640, 476], [606, 505]]);
    put(g, 'cheer', [[200, 0], [1000, 0], [1000, 330], [890, 440], [830, 500], [760, 514], [722, 509], [702, 488], [672, 478], [655, 470], [642, 482], [622, 500], [604, 514], [585, 522], [565, 522], [520, 495], [480, 458], [457, 436], [450, 462], [400, 465], [300, 420], [200, 330]], { at: EAR, z: .986, dy: -8, tone: SKIN });
  });
  out.shock = make(g => {
    put(g, 'talk', [[0, 1240], [0, 535], [270, 535], [270, 465], [400, 465], [308, 425], [308, 378], [345, 363], [350, 345], [470, 340], ...BODY]);
    g.fillStyle = ink; g.fill(new Path2D('M500,476 L606,486 L604,507 L586,512 L566,521 L546,515 L522,504Z'));   // (talk's chin, which sits lower than this one's)
    jaw(g, [[660, 446], [636, 470], [606, 497]]);
    put(g, 'shock', [[200, 0], [800, 0], [940, 150], [940, 380], [880, 440], [830, 480], [780, 505], [742, 494], [735, 458], [690, 472], [668, 460], [652, 464], [630, 486], [604, 506], [580, 514], [545, 508], [500, 480], [458, 440], [455, 428], [445, 438], [430, 441], [414, 437], [406, 424], [402, 404], [375, 404], [330, 398], [230, 350]], { at: EAR, z: .986, dy: -8, tone: SKIN });
  });
  return out;
}, src);
for (const k in r) save(k + '-body.png', r[k]);
