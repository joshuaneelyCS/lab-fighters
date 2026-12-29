// Three poses made whole out of the owner's own pictures, in the same frame as talk (every point below is in that frame's px, 1020 x 1234, unless it says otherwise):
//   cheer, shock   on the sheet only a bust: given talk's body and belt. A raised arm is talk's own too: the forearm that hangs on our right, with its rolled cuff and bare wrist, turned up at the elbow; the
//                  rim of the glove on her hip; and the pose's own hand, cut out along its outline and made the size of talk's
//   arms           folded, as the owner drew them, but the arm from the right goes over the other's cuff, not into it, and its hand is talk's
// Nothing of a sleeve, a cuff or a glove is invented: painted ones looked terrible next to the owner's (2026-12-28, "her sleeves look so bad"), and so did the sheet's round open sleeve, with a stub of
// wrist in it ("still off", 2026-12-29). Only what was hidden in the picture is filled in.
//   node body.mjs   (after fix.mjs and talk.mjs, in the same folder)   -> arms-body, cheer-body, shock-body.png
import { run, data, save } from './lib.mjs';
const src = { talk: data('talk.png'), arms: data('arms.png'), cheer: data('cheer.png'), shock: data('shock.png') };
// the sheet's hands: along the middle of their outline, in the source's px; w: the middle of the wrist
const HANDS = {
  cheer: { k: 'cheer', w: [968, 652], p: [[912, 622], [905, 590], [908, 560], [917, 538], [935, 520], [960, 503], [985, 486], [1000, 466], [1010, 445], [1020, 424], [1036, 412], [1055, 411], [1073, 421], [1080, 440], [1078, 462], [1068, 483], [1053, 502], [1062, 513], [1090, 510], [1120, 502], [1150, 491], [1180, 482], [1205, 481], [1228, 488], [1242, 501], [1258, 505], [1271, 518], [1275, 535], [1268, 552], [1250, 566], [1220, 580], [1190, 591], [1160, 603], [1130, 621], [1100, 638], [1060, 652], [1030, 664], [1000, 676], [960, 672], [928, 652]] },
  right: { k: 'shock', w: [968, 905], p: [[777, 785], [780, 768], [792, 754], [812, 748], [832, 752], [848, 765], [862, 782], [873, 788], [885, 778], [892, 760], [893, 742], [888, 727], [870, 722], [857, 706], [853, 690], [856, 672], [868, 655], [890, 641], [912, 637], [935, 642], [950, 656], [957, 667], [963, 653], [978, 641], [1000, 634], [1022, 634], [1045, 645], [1058, 664], [1062, 690], [1059, 711], [1074, 713], [1096, 718], [1112, 734], [1119, 756], [1116, 778], [1105, 800], [1088, 821], [1072, 838], [1062, 852], [1058, 870], [1048, 895], [1030, 913], [1005, 924], [980, 928], [950, 926], [915, 912], [885, 895], [862, 877], [845, 857], [822, 840], [800, 822], [784, 803]] },
  left: { k: 'shock', w: [380, 925], p: [[340, 890], [340, 868], [349, 838], [352, 818], [356, 790], [360, 762], [367, 736], [379, 709], [396, 692], [414, 683], [420, 667], [432, 648], [452, 632], [478, 625], [510, 626], [540, 634], [557, 648], [561, 665], [554, 684], [537, 698], [519, 704], [521, 722], [517, 742], [511, 755], [520, 764], [534, 755], [546, 741], [563, 731], [585, 728], [606, 736], [620, 752], [622, 774], [612, 792], [590, 805], [566, 814], [546, 825], [532, 845], [512, 868], [490, 884], [466, 894], [459, 912], [441, 934], [420, 948], [396, 950], [374, 942], [354, 922]] }
};
const r = await run(async ({ src, HANDS }) => {
  const W = 1020, H = 1234, Q = 2, im = {}, out = {}, EAR = [427, 412];
  for (const k in src) { const i = im[k] = new Image(); i.src = src[k]; await i.decode(); }
  const LAY = { talk: [.5, -60, -5], arms: [.5, -57, -6] };
  for (const [k, z, x, y] of [['cheer', .852, 338, 480], ['shock', .875, 489, 482]]) LAY[k] = [z, EAR[0] - x * z, EAR[1] - y * z];
  const poly = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); };
  // a piece of a source: inside the points, moved by dx dy, scaled and turned (degrees) about a point
  const put = (g, k, p, { dx = 0, dy = 0, z = 1, a = 0, at = [0, 0], tone = 'none' } = {}) => {
    g.save(); g.translate(at[0] + dx, at[1] + dy); g.rotate(a * Math.PI / 180); g.scale(z, z); g.translate(-at[0], -at[1]);
    poly(g, p); g.clip(); g.filter = tone; const [s, x, y] = LAY[k]; g.drawImage(im[k], x, y, im[k].width * s, im[k].height * s); g.restore();
  };
  const make = f => { const c = document.createElement('canvas'); c.width = W * Q; c.height = H * Q; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.scale(Q, Q); g.lineJoin = g.lineCap = 'round'; f(g); return c.toDataURL('image/png'); };
  const SKIN = 'brightness(1.07) saturate(1.03)';   // (the sheet's skin is a shade darker than talk's)
  const NECK = [[600, 440], [604, 499], [650, 505], [700, 518], [750, 537], [779, 556], [779, 575], [742, 600]];   // the right of talk's neck, and up over her lapel
  const HEM = [[836, 690], [830, 722], [779, 815], [795, 880], [808, 900], [809, 926], [790, 940], [760, 954], [735, 962], [704, 963], [700, 1060], [664, 1064]];   // her right side, without its arm
  const LEFT = [[352, 955], [337, 932], [343, 890], [362, 852], [326, 808], [372, 738], [322, 700], [292, 660], [388, 612], [330, 562], [276, 505], [270, 465]];   // her left side of the picture, without its arm
  const FRONT = [...NECK.slice(0, -1), [722, 616], ...HEM];
  const HIPS = [[664, 1062], [700, 1058], [700, 985], [745, 978], [760, 1040], [840, 1060], [840, 1240]];
  const ink = '#07050c';
  const R = Math.PI / 180, SHADE = '#a28396', P = d => new Path2D(d);
  const at = (g, { at: [x, y], a = 0, z = 1, flip = 1 }, [ox, oy], f) => { g.save(); g.translate(x, y); g.rotate(a * R); g.scale(z * flip, z); g.translate(-ox, -oy); f(); g.restore(); };
  // her raised forearm: talk's own, the one that hangs on our right, turned up at the elbow: its puff of sleeve, its rolled cuff, and the bare wrist, all as they were drawn. at: her elbow; a: where it points, -90 up
  const ELBOW = [[766, 1024], [756, 1000], [756, 968], [766, 934], [784, 900], [810, 874], [842, 860], [876, 860], [904, 874], [922, 902], [927, 940]];
  const SLEEVE = [[757, 1038], [770, 1017], [812, 983], [854, 958], [900, 941], [928, 932], [948, 942], [960, 966], [984, 1010], [1004, 1044], [1004, 1066], [982, 1094], [964, 1104], [978, 1153], [978, 1175], [940, 1196], [884, 1206], [873, 1193], [849, 1158], [845, 1149], [821, 1151], [805, 1137], [792, 1101], [757, 1056]];
  const forearm = (g, o) => at(g, { ...o, a: o.a - (o.flip === -1 ? 106.5 : 73.5) }, [850, 920], () => {
    const [s, x, y] = LAY.talk, p = smooth(ELBOW, false), pic = () => g.drawImage(im.talk, x, y, im.talk.width * s, im.talk.height * s);
    g.save(); g.clip(p); g.fillStyle = SHADE; g.fillRect(700, 800, 300, 260); poly(g, [[812, 936], [812, 890], [800, 850], [820, 780], [1100, 780], [1100, 1300], [700, 1300], [700, 1030], [764, 1022], [766, 985], [780, 960]]); g.clip(); pic(); g.restore();   // (what the jacket's hem hid there is in shade)
    g.strokeStyle = ink; g.lineWidth = 11; g.stroke(p); g.save(); poly(g, SLEEVE); g.clip(); pic(); g.restore();
  });
  // the rim of the glove on her hip (in its source's px), across the end of an arm that points to a
  const RIM = [[347, 1008], [366, 1005], [380, 1012], [388, 1024], [386, 1040], [370, 1061], [353, 1086], [342, 1104], [332, 1122], [326, 1136], [317, 1148], [304, 1154], [292, 1151], [282, 1145], [273, 1135], [269, 1115], [273, 1096], [286, 1070], [304, 1046], [326, 1022]];
  const band = (g, o) => at(g, { ...o, a: o.a - (o.flip === -1 ? 133 : 47) }, [330, 1084], () => { const p = smooth(RIM, true); g.save(); g.clip(p); g.drawImage(im.talk, 0, 0, im.talk.width / 2, im.talk.height / 2); g.restore(); g.strokeStyle = ink; g.lineWidth = 8.5 / o.z; g.stroke(p); });
  const rim = ({ at: [x, y], a, z = 1 }, d = 282) => [x + Math.cos(a * R) * d * z, y + Math.sin(a * R) * d * z];   // (where that forearm ends)
  // her upper arms, down to where a raised forearm covers them
  const UPPER = { r: [[700, 560], [740, 560], [800, 580], [830, 650], [850, 690], [840, 740], [860, 830], [840, 880], [795, 880], [779, 815], [800, 740], [700, 660]], l: [[420, 440], [240, 440], [220, 560], [185, 640], [120, 680], [110, 735], [110, 800], [200, 812], [246, 822], [262, 836], [285, 826], [305, 812], [330, 805], [372, 738], [420, 700]] };
  // the whole of a raised arm: the hand's own size and turn are h
  const raised = (g, o, k, h) => { forearm(g, o); band(g, { at: rim(o, 280), a: o.a, z: .86, flip: o.flip }); hand(g, k, { at: rim(o, 300), ...h }); };
  const smooth = (p, closed) => {     // a line through the points, round the corners
    const n = p.length, o = new Path2D(), q = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; o.moveTo(...p[0]);
    for (let i = 0; i < (closed ? n : n - 1); i++) { const [A, B, C, D] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; o.bezierCurveTo(B[0] + (C[0] - A[0]) / 6, B[1] + (C[1] - A[1]) / 6, C[0] - (D[0] - B[0]) / 6, C[1] - (D[1] - B[1]) / 6, ...C); }
    if (closed) o.closePath(); return o;
  };
  // a hand of the sheet's, smooth along its outline, which is drawn again: at its new size it would be too thin
  const hand = (g, k, o) => {
    const { k: from, w, p } = HANDS[k], path = smooth(p, true);
    at(g, o, w, () => { g.save(); g.clip(path); g.drawImage(im[from], 0, 0); g.restore(); g.strokeStyle = ink; g.lineWidth = 9 / o.z; g.stroke(path); });
  };
  const under = g => { g.fillStyle = SHADE; g.fill(P('M110,780 L250,800 L266,834 C240,850 200,858 150,858Z')); g.strokeStyle = ink; g.lineWidth = 11; g.stroke(P('M262,832 C240,848 205,857 160,858')); };   // (the underside of her upper arm, down to the elbow)
  const fill = (g, p, col) => { g.fillStyle = col; g.fill(new Path2D(p)); }, side = g => { g.strokeStyle = ink; g.lineWidth = 10; g.stroke(new Path2D('M704,940 C700,958 698,972 708,992 M809,902 C812,924 802,933 782,943 C762,953 738,962 706,962')); };   // (her waist, where the arm hid it)
  const jaw = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = ink; g.lineWidth = 15; g.stroke(); };
  // ---- arms: folded, as the owner drew them. There both forearms went into each other's cuffs: the one from the right is on top now, over the other's cuff and out, in its glove (talk's, off her hip, the other way round)
  const GRIP = [[384, 1042], [395, 1036], [410, 1026], [432, 1008], [455, 992], [480, 980], [505, 972], [525, 971], [548, 977], [568, 987], [581, 1001], [582, 1015], [571, 1029], [579, 1042], [587, 1058], [588, 1073], [582, 1086], [568, 1096], [569, 1110], [563, 1122], [548, 1129], [535, 1128], [515, 1120], [495, 1110], [475, 1106], [455, 1109], [440, 1120], [425, 1138], [400, 1155], [375, 1164], [355, 1164], [338, 1158], [326, 1148], [330, 1126], [342, 1104], [356, 1080], [370, 1060]];
  out.arms = make(g => {
    g.translate(-60, -5); g.drawImage(im.arms, 0, 0, im.arms.width / 2, im.arms.height / 2);
    g.fillStyle = ink; g.fill(P('M466,752 L502,738 L556,776 L528,800 L512,828 L496,806 L470,804Z'));   // (where that hand was, behind the other cuff)
    g.fill(P('M552,768 L600,775 L602,830 L590,830Z')); band(g, { at: [603, 831], a: 187, z: .66, flip: 1 });   // (dark in the fold between the glove's rim and its hand)
    at(g, { at: [600, 830], a: 5, z: .68, flip: -1 }, [350, 1096], () => { const p = smooth(GRIP, true); g.save(); g.clip(p); g.drawImage(im.talk, 0, 0, im.talk.width / 2, im.talk.height / 2); g.restore(); g.strokeStyle = ink; g.lineWidth = 7.5 / .68; g.stroke(smooth(GRIP.slice(0, -5), false)); g.lineWidth = 4.5 / .68; g.stroke(p); });
  });
  // ---- cheer: one hand on her hip, the other up
  out.cheer = make(g => {
    put(g, 'talk', UPPER.r);
    put(g, 'talk', [[0, 1240], [0, 535], [270, 535], [270, 465], [378, 465], [378, 400], [450, 420], [470, 400], ...FRONT, [664, 1240]]);
    put(g, 'arms', HIPS.concat([[664, 1240]]), { tone: 'brightness(.9)' });
    side(g);
    jaw(g, [[660, 452], [640, 476], [606, 505]]);
    put(g, 'cheer', [[200, 0], [1000, 0], [1000, 330], [890, 440], [830, 500], [760, 514], [722, 509], [702, 488], [672, 478], [655, 470], [642, 482], [622, 500], [604, 514], [585, 522], [565, 522], [520, 495], [480, 458], [457, 436], [450, 462], [400, 465], [300, 420], [200, 330]], { at: EAR, z: .986, dy: -8, tone: SKIN });
    raised(g, { at: [840, 868], a: -78, z: .93 }, 'cheer', { z: .72, a: -44 });
  });
  // ---- shock: both hands up
  out.shock = make(g => {
    put(g, 'talk', UPPER.r); under(g); put(g, 'talk', UPPER.l);
    put(g, 'talk', [[525, 988], [525, 968], [420, 966], ...LEFT, [400, 465], [308, 425], [308, 378], [345, 363], [350, 345], [470, 340], ...FRONT.slice(0, -2), [700, 988]]);
    g.fillStyle = '#3d1547'; g.fillRect(440, 960, 90, 28);
    put(g, 'arms', [[360, 978], [440, 974], [525, 976], [525, 985], ...HIPS.slice(2), [200, 1240]]);
    fill(g, 'M440,955 L540,946 C554,965 550,985 536,1003 L500,995 L444,981Z', '#3d1547'); g.strokeStyle = ink; g.lineWidth = 10; g.stroke(new Path2D('M446,948 C441,960 440,972 442,984')); fill(g, 'M500,476 L606,486 L604,507 L586,512 L566,521 L546,515 L522,504Z', ink); side(g);   // (the shade under her jacket; talk's chin, which sits lower than this one's)
    jaw(g, [[660, 446], [636, 470], [606, 497]]);
    put(g, 'shock', [[200, 0], [800, 0], [940, 150], [940, 380], [880, 440], [830, 480], [780, 505], [742, 494], [735, 458], [690, 472], [668, 460], [652, 464], [630, 486], [604, 506], [580, 514], [545, 508], [500, 480], [458, 440], [455, 428], [445, 438], [430, 441], [414, 437], [406, 424], [402, 404], [375, 404], [330, 398], [230, 350]], { at: EAR, z: .986, dy: -8, tone: SKIN });
    raised(g, { at: [840, 872], a: -80, z: .93 }, 'right', { z: .64, a: 8 }); raised(g, { at: [142, 850], a: -78, z: .93, flip: -1 }, 'left', { z: .66, a: 10 });
  });
  return out;
}, { src, HANDS });
for (const k in r) save(k + '-body.png', r[k]);
