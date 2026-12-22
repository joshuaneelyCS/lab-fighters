// The two bust poses of the character sheet (cheer, shock) given the rest of her, in the same frame as talk and arms: talk's body
// and belt, with the pose's own head and hands on it, the raised sleeve of the sheet's full figure (cheer), and the elbows the sheet
// cuts off drawn in (shock). Every point is in that frame's px (1020 x 1234); each source is laid with its earring on talk's.
//   node body.mjs   (after fix.mjs and talk.mjs, in the same folder)   -> cheer-body, shock-body.png
import { run, data, save } from './lib.mjs';
const src = { talk: data('talk.png'), arms: data('arms.png'), cheer: data('cheer.png'), shock: data('shock.png'), full: data('full.png') };
const r = await run(async src => {
  const W = 1020, H = 1234, Q = 2, im = {}, out = {}, EAR = [427, 412];
  for (const k in src) { const i = im[k] = new Image(); i.src = src[k]; await i.decode(); }
  const LAY = { talk: [.5, -60, -5], arms: [.5, -57, -6] };
  for (const [k, z, x, y] of [['cheer', .852, 338, 480], ['shock', .875, 489, 482], ['full', .965, 497, 408]]) LAY[k] = [z, EAR[0] - x * z, EAR[1] - y * z];
  const poly = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); };
  // a piece of a source: inside the points, moved by dx dy, scaled and turned (degrees) about a point
  const put = (g, k, p, { dx = 0, dy = 0, z = 1, a = 0, at = [0, 0], tone = 'none' } = {}) => {
    g.save(); g.translate(at[0] + dx, at[1] + dy); g.rotate(a * Math.PI / 180); g.scale(z, z); g.translate(-at[0], -at[1]);
    poly(g, p); g.clip(); g.filter = tone; const [s, x, y] = LAY[k]; g.drawImage(im[k], x, y, im[k].width * s, im[k].height * s); g.restore();
  };
  const make = f => { const c = document.createElement('canvas'); c.width = W * Q; c.height = H * Q; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.scale(Q, Q); g.lineJoin = g.lineCap = 'round'; f(g); return c.toDataURL('image/png'); };
  const SKIN = 'brightness(1.07) saturate(1.03)';   // (the sheet's skin is a shade darker than talk's)
  const NECK = [[600, 440], [604, 499], [650, 505], [700, 518], [750, 537], [779, 556], [779, 575], [742, 600]];   // the right of talk's neck, and up over her lapel
  const HEM = [[840, 690], [830, 722], [779, 815], [795, 880], [808, 900], [808, 935], [784, 957], [745, 968], [700, 960], [700, 1060], [664, 1064]];   // her right side, without its arm
  const HIPS = [[664, 1062], [700, 1058], [700, 985], [745, 978], [760, 1040], [840, 1060], [840, 1240]];
  const ink = '#07050c', shade = '#ab8fa0';
  // the elbow (or a glove's edge) the sheet cuts off: a curve under the cut, its lower edge inked, filled by drawing the cut's own row
  // of colours on downward (k, the row at y of that source, moved as `put` moves it). keep: [from, to, colour], a stretch filled plain
  const close = (g, p, k, y, { dx = 0, dy = 0, z = 1, a = 0, at = [0, 0] }, keep) => {
    const go = () => { g.beginPath(); g.moveTo(...p[0]); for (let i = 1; i < p.length; i += 3) g.bezierCurveTo(...p[i], ...p[i + 1], ...p[i + 2]); };
    g.save(); go(); g.clip(); g.save(); g.translate(at[0] + dx, at[1] + dy); g.rotate(a * Math.PI / 180); g.scale(z, z); g.translate(-at[0], -at[1]);
    const [s, x, y0] = LAY[k]; g.drawImage(im[k], 0, Math.round((y - y0) / s), im[k].width, 1, x, y - 2, im[k].width * s, 190);
    if (keep) { g.fillStyle = keep[2]; g.fillRect(keep[0], y - 2, keep[1] - keep[0], 190); }
    g.restore(); g.restore();
    go(); g.strokeStyle = ink; g.lineWidth = 11; g.stroke();
  };
  const jaw = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = ink; g.lineWidth = 15; g.stroke(); };
  // ---- cheer: one hand on her hip, the other up
  out.cheer = make(g => {
    put(g, 'talk', [[785, 645], [814, 645], [860, 800], [848, 900], [770, 900]]);
    const T = { at: [882, 823], a: -30, z: .82, dx: 14, dy: 84 };
    close(g, [[814, 946], [825, 995], [885, 1008], [928, 988], [968, 968], [990, 920], [978, 852]], 'cheer', 818, T, [790, 946, '#e6cfca']);
    put(g, 'cheer', [[758, 826], [756, 760], [785, 705], [812, 668], [830, 655], [858, 652], [822, 625], [820, 480], [900, 330], [1250, 330], [1250, 560], [1075, 640], [1040, 702], [1000, 703], [985, 700], [1015, 740], [1012, 826]], T);
    put(g, 'talk', [[0, 1240], [0, 560], [270, 560], [270, 465], [378, 465], [378, 400], [450, 420], [470, 400], ...NECK, [802, 612], [812, 668], ...HEM, [664, 1240]]);
    put(g, 'arms', HIPS.concat([[664, 1240]]), { tone: 'brightness(.9)' });
    jaw(g, [[660, 452], [640, 476], [606, 505]]);
    put(g, 'cheer', [[200, 0], [1000, 0], [1000, 330], [890, 440], [830, 500], [760, 514], [722, 509], [702, 488], [672, 478], [655, 470], [642, 482], [622, 500], [604, 514], [585, 522], [565, 522], [520, 495], [480, 458], [457, 436], [450, 462], [400, 465], [300, 420], [200, 330]], { at: EAR, z: .986, dy: -8, tone: SKIN });
  });
  // ---- shock: both hands up
  out.shock = make(g => {
    const L = { dx: 45, dy: 75 }, R = { dx: -20, dy: 60 };
    put(g, 'talk', [[330, 900], [300, 800], [296, 665], [388, 612], [278, 505], [270, 465], [400, 465], [308, 425], [308, 378], [345, 363], [350, 345], [470, 340], ...NECK, [802, 612], [812, 668], ...HEM.slice(0, -2), [700, 988], [525, 988], [525, 968], [420, 965]]);
    g.fillStyle = '#3d1547'; g.fillRect(440, 960, 90, 28);
    put(g, 'arms', [[360, 978], [440, 974], [525, 976], [525, 985], ...HIPS.slice(2), [200, 1240]]);
    jaw(g, [[660, 446], [636, 470], [606, 497]]);
    put(g, 'shock', [[200, 0], [800, 0], [940, 150], [940, 380], [880, 440], [830, 480], [780, 505], [742, 494], [735, 458], [690, 472], [668, 460], [652, 464], [630, 486], [604, 506], [580, 514], [545, 508], [500, 480], [458, 440], [455, 428], [445, 438], [430, 441], [414, 437], [406, 424], [402, 404], [375, 404], [330, 398], [230, 350]], { at: EAR, z: .986, dy: -8, tone: SKIN });
    // the arm on the left: its sleeve goes behind the lapel, its glove in front
    close(g, [[84, 948], [98, 1006], [160, 1036], [250, 1032], [340, 1028], [420, 1000], [440, 940]], 'shock', 874, L, [234, 410, shade]);
    put(g, 'shock', [[0, 878], [0, 640], [80, 640], [150, 560], [185, 460], [300, 480], [350, 530], [262, 572], [312, 655], [330, 700], [330, 878]], L);
    g.strokeStyle = ink; g.lineWidth = 15; g.beginPath(); g.moveTo(306, 654); g.lineTo(386, 612); g.stroke();
    put(g, 'talk', [[268, 462], [276, 505], [330, 562], [388, 612], [294, 660], [330, 705], [430, 765], [560, 850], [575, 740], [500, 600], [440, 520], [440, 462]]);
    close(g, [[292, 940], [320, 985], [400, 985], [446, 930]], 'shock', 874, L);
    put(g, 'shock', [[250, 879], [222, 850], [210, 790], [232, 712], [290, 670], [310, 664], [316, 640], [345, 603], [362, 592], [370, 560], [405, 538], [440, 535], [492, 555], [494, 576], [480, 596], [456, 604], [446, 612], [456, 630], [452, 654], [470, 648], [505, 628], [546, 642], [548, 682], [520, 708], [475, 722], [440, 766], [426, 820], [404, 879]], L);
    // the arm on the right
    close(g, [[996, 930], [980, 988], [920, 1010], [860, 1006], [800, 1002], [766, 975], [752, 928]], 'shock', 874, R, [720, 956, shade]);
    put(g, 'shock', [[766, 878], [760, 785], [748, 776], [718, 748], [684, 717], [673, 690], [680, 662], [708, 647], [740, 662], [760, 688], [776, 672], [776, 636], [748, 612], [742, 575], [750, 540], [800, 530], [838, 552], [890, 525], [950, 560], [950, 595], [1005, 620], [1005, 700], [965, 712], [1050, 760], [1050, 878]], R);
    close(g, [[744, 930], [770, 985], [880, 985], [930, 930]], 'shock', 874, R);
  });
  return out;
}, src);
for (const k in r) save(k + '-body.png', r[k]);
