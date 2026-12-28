// Three poses made whole out of the owner's own pictures, in the same frame as talk (every point below is in that frame's px, 1020 x 1234, unless it says otherwise):
//   cheer, shock   on the sheet only a bust: given talk's body and belt. Their raised arms are the sheet's too: the full figure's raised sleeve, coming out from behind the jacket as it does there; talk's
//                  bare wrist and glove rim; and the pose's own hand, cut out along its outline and made the size of talk's
//   arms           folded, one arm over the other
// Nothing of a sleeve, a cuff or a glove is invented: painted ones looked terrible next to the owner's (2026-12-28, "her sleeves look so bad"). Only what was hidden in the picture is filled in.
//   node body.mjs   (after fix.mjs and talk.mjs, in the same folder)   -> arms-body, cheer-body, shock-body.png
import { run, data, save } from './lib.mjs';
const src = { talk: data('talk.png'), arms: data('arms.png'), cheer: data('cheer.png'), shock: data('shock.png'), full: data('full.png') };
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
  const HEM = [[836, 690], [830, 722], [779, 815], [795, 880], [808, 900], [808, 935], [784, 957], [745, 968], [700, 960], [700, 1060], [664, 1064]];   // her right side, without its arm
  const LEFT = [[352, 955], [337, 932], [343, 890], [362, 852], [326, 808], [372, 738], [322, 700], [292, 660], [388, 612], [330, 562], [276, 505], [270, 465]];   // her left side of the picture, without its arm
  const SHOULDER = { r: [[700, 600], [722, 560], [800, 590], [830, 640], [850, 700], [780, 720]], l: [[400, 620], [340, 545], [240, 545], [215, 590], [172, 665], [200, 700], [310, 700]] };
  const FRONT = [...NECK.slice(0, -1), [722, 616], ...HEM];
  const HIPS = [[664, 1062], [700, 1058], [700, 985], [745, 978], [760, 1040], [840, 1060], [840, 1240]];
  const ink = '#07050c';
  const R = Math.PI / 180, SHADE = '#a28396', LINING = '#977a8d', CUFF = '#e9cfca', HI = '#fbf0eb', P = d => new Path2D(d);
  const at = (g, { at: [x, y], a = 0, z = 1, flip = 1 }, [ox, oy], f) => { g.save(); g.translate(x, y); g.rotate(a * R); g.scale(z * flip, z); g.translate(-ox, -oy); f(); g.restore(); };
  // her raised sleeve: the one of the sheet's full figure, which points at something with that arm (in full's px). Its big glove is taken out, and what was behind it drawn: the far side of the opening
  // and its lining; and the edge her jacket covers there
  const OUT = 'M800,650 L884,650 C880,622 905,592 945,592 C1012,590 1086,660 1090,745 C1093,802 1080,850 1050,885 C1012,913 962,932 930,932 C893,932 860,900 800,866Z';
  const IN = 'M942,630 C925,650 918,690 924,730 C930,775 965,820 1000,843 C1020,855 1040,852 1052,835 C1064,810 1069,780 1069,750 C1066,690 1008,628 942,630Z';
  const sleeve = (g, o) => at(g, o, [890, 650], () => {
    g.fillStyle = SHADE; g.fill(P(OUT)); g.save(); g.clip(P(OUT)); g.fillStyle = CUFF; g.fill(P('M900,560 L1120,560 L1120,814 L1050,814 L940,640Z')); g.fillStyle = HI; g.fill(P('M940,560 L1120,600 L1120,814 L1084,814 C1090,690 1016,610 940,606Z')); g.restore();
    g.save(); g.beginPath(); [[864, 640], [885, 606], [915, 586], [945, 582], [945, 632], [1058, 806], [1104, 806], [1104, 830], [1060, 896], [1000, 930], [925, 944], [912, 932], [906, 902], [895, 868], [886, 830], [878, 785], [881, 735], [891, 695], [901, 662], [890, 640]].forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.clip(); g.drawImage(im.full, 0, 0); g.restore();
    g.fillStyle = ink; g.fill(P(IN)); g.save(); g.clip(P(IN)); g.fillStyle = LINING; g.fill(P('M950,626 C1016,660 1042,715 1036,765 C1030,806 1012,830 984,838 L1000,870 L1090,870 L1090,600Z')); g.restore();
    g.strokeStyle = '#8d7282'; g.lineWidth = 4.5; g.stroke(P('M872,740 C876,800 912,862 962,888 C986,900 1006,901 1022,896'));   // (the seam of its cuff, as on talk's)
    g.strokeStyle = ink; g.lineWidth = 11.5; g.stroke(P('M880,640 C884,618 910,592 944,592 C1012,590 1086,660 1090,745 C1091,770 1091,790 1089,812')); g.stroke(P('M938,930.5 C893,932 860,900 800,866'));
  });
  // her bare wrist and the glove's rim: talk's own, off the hand on her hip (in its source's px); a: where the arm points, -90 up
  const WRIST = [[219, 1037], [225, 1013], [254, 984], [288, 964], [312, 961], [318, 967], [328, 990], [347, 1008], [366, 1005], [381, 1013], [391, 1027], [397, 1033], [387, 1044], [370, 1061], [353, 1086], [342, 1104], [332, 1122], [326, 1138], [319, 1150], [310, 1158], [298, 1157], [285, 1148], [273, 1135], [269, 1115], [273, 1096], [262, 1083], [248, 1070], [238, 1059], [223, 1046]];
  const wrist = (g, o) => at(g, { ...o, a: o.a - 41.2 }, [352, 1094], () => { poly(g, WRIST); g.clip(); g.drawImage(im.talk, 0, 0, im.talk.width / 2, im.talk.height / 2); g.strokeStyle = ink; g.lineWidth = 10; g.stroke(P('M392,1031 C368,1056 345,1088 333,1120 C328,1134 322,1148 311,1154')); });
  const smooth = (p, closed) => {     // a line through the points, round the corners
    const n = p.length, o = new Path2D(), q = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; o.moveTo(...p[0]);
    for (let i = 0; i < (closed ? n : n - 1); i++) { const [A, B, C, D] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; o.bezierCurveTo(B[0] + (C[0] - A[0]) / 6, B[1] + (C[1] - A[1]) / 6, C[0] - (D[0] - B[0]) / 6, C[1] - (D[1] - B[1]) / 6, ...C); }
    if (closed) o.closePath(); return o;
  };
  // a hand of the sheet's, smooth along its outline, which is drawn again: at its new size it would be too thin
  const hand = (g, k, o) => {
    const { k: from, w, p } = HANDS[k], path = smooth(p, true);
    at(g, o, w, () => { g.save(); g.clip(path); g.drawImage(im[from], 0, 0); g.restore(); g.strokeStyle = ink; g.lineWidth = 11 / o.z; g.stroke(path); });
  };
  const fill = (g, p, col) => { g.fillStyle = col; g.fill(new Path2D(p)); }, side = g => { g.strokeStyle = ink; g.lineWidth = 10; g.stroke(new Path2D('M704,940 C700,958 698,972 708,992')); };   // (her waist, where the arm hid it)
  const jaw = (g, p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = ink; g.lineWidth = 15; g.stroke(); };
  // ---- arms: folded. The sheet's picture had both forearms going into each other's cuffs. The one from the right is on top: out of its cuff, over the other's, its hand on the other arm (the owner,
  // 2026-12-28: "the wrong arm is crossing over"). It is talk's own, wrist, glove and all, off her hip, the other way round; the arm under it comes out behind that cuff, its hand on her other sleeve, as it was
  const GRIP = [[334, 990], [346, 1006], [364, 1009], [378, 1018], [387, 1030], [395, 1036], [410, 1026], [432, 1008], [455, 992], [480, 980], [505, 972], [525, 971], [548, 977], [568, 987], [581, 1001], [582, 1015], [571, 1029], [579, 1042], [587, 1058], [588, 1073], [582, 1086], [568, 1096], [569, 1110], [563, 1122], [548, 1129], [535, 1128], [515, 1120], [495, 1110], [475, 1106], [455, 1109], [440, 1120], [425, 1138], [400, 1155], [375, 1164], [355, 1164], [338, 1158], [318, 1157], [300, 1152], [285, 1143], [276, 1132], [274, 1112], [279, 1094], [262, 1079]];
  out.arms = make(g => {
    g.translate(-60, -5); g.drawImage(im.arms, 0, 0, im.arms.width / 2, im.arms.height / 2);
    g.fillStyle = ink; g.fill(P('M466,752 L502,738 L556,776 L528,800 L512,828 L496,806 L470,804Z'));   // (that hand's fingers, behind her cuff)
    g.fillStyle = '#a04a30'; g.fill(P('M632,801 L731,806 C734,846 730,880 713,910 L690,907 L676,911 L598,934 L606,884Z'));
    g.fillStyle = '#b65e34'; g.fill(P('M660,826 L672,819 L735,801 C738,846 731,884 713,911 L692,918 L680,900Z')); g.fillStyle = '#8a3f26'; g.fill(P('M718,806 L735,801 C738,846 731,884 713,911 L692,918 L688,901 C705,886 720,850 718,806Z'));
    g.strokeStyle = ink; g.lineWidth = 10; g.stroke(P('M670,820 L729,803 M692,917 L712,912'));
    at(g, { at: [716, 853], a: 26, z: .86, flip: -1 }, [270, 1000], () => {
      const o = smooth(GRIP, false); g.save(); g.clip(o); g.drawImage(im.talk, 0, 0, im.talk.width / 2, im.talk.height / 2); g.restore(); g.strokeStyle = ink; g.lineWidth = 11; g.stroke(o);
    });
  });
  // ---- cheer: one hand on her hip, the other up
  out.cheer = make(g => {
    put(g, 'talk', SHOULDER.r); sleeve(g, { at: [812, 694], z: .95 });
    put(g, 'talk', [[0, 1240], [0, 560], [270, 560], [270, 465], [378, 465], [378, 400], [450, 420], [470, 400], ...FRONT, [664, 1240]]);
    put(g, 'arms', HIPS.concat([[664, 1240]]), { tone: 'brightness(.9)' });
    side(g);
    jaw(g, [[660, 452], [640, 476], [606, 505]]);
    put(g, 'cheer', [[200, 0], [1000, 0], [1000, 330], [890, 440], [830, 500], [760, 514], [722, 509], [702, 488], [672, 478], [655, 470], [642, 482], [622, 500], [604, 514], [585, 522], [565, 522], [520, 495], [480, 458], [457, 436], [450, 462], [400, 465], [300, 420], [200, 330]], { at: EAR, z: .986, dy: -8, tone: SKIN });
    wrist(g, { at: [902, 672], a: -78, z: .9 }); hand(g, 'cheer', { at: [903, 670], z: .72, a: -48 });
  });
  // ---- shock: both hands up
  out.shock = make(g => {
    put(g, 'talk', SHOULDER.r); put(g, 'talk', SHOULDER.l); sleeve(g, { at: [812, 694], z: .95 }); sleeve(g, { at: [316, 668], z: .95, flip: -1 });
    put(g, 'talk', [[525, 988], [525, 968], [420, 966], ...LEFT, [400, 465], [308, 425], [308, 378], [345, 363], [350, 345], [470, 340], ...FRONT.slice(0, -2), [700, 988]]);
    g.fillStyle = '#3d1547'; g.fillRect(440, 960, 90, 28);
    put(g, 'arms', [[360, 978], [440, 974], [525, 976], [525, 985], ...HIPS.slice(2), [200, 1240]]);
    fill(g, 'M440,955 L540,946 C554,965 550,985 536,1003 L500,995 L444,981Z', '#3d1547'); g.strokeStyle = ink; g.lineWidth = 10; g.stroke(new Path2D('M446,948 C441,960 440,972 442,984')); fill(g, 'M500,476 L606,486 L604,507 L586,512 L566,521 L546,515 L522,504Z', ink); side(g);   // (the shade under her jacket; talk's chin, which sits lower than this one's)
    jaw(g, [[660, 446], [636, 470], [606, 497]]);
    put(g, 'shock', [[200, 0], [800, 0], [940, 150], [940, 380], [880, 440], [830, 480], [780, 505], [742, 494], [735, 458], [690, 472], [668, 460], [652, 464], [630, 486], [604, 506], [580, 514], [545, 508], [500, 480], [458, 440], [455, 428], [445, 438], [430, 441], [414, 437], [406, 424], [402, 404], [375, 404], [330, 398], [230, 350]], { at: EAR, z: .986, dy: -8, tone: SKIN });
    wrist(g, { at: [903, 680], a: -80, z: .9 }); hand(g, 'right', { at: [904, 680], z: .63, a: 6 });
    wrist(g, { at: [222, 660], a: -98, z: .9 }); hand(g, 'left', { at: [222, 660], z: .64, a: -8 });
  });
  return out;
}, { src, HANDS });
for (const k in r) save(k + '-body.png', r[k]);
