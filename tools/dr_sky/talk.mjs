// Dr. Sky talking, hand on hip: the caution tape off both cuffs, three fingers on her hip. And with her arms folded, three even
// fingers on the hand that shows. node talk.mjs -> talk.png, arms.png (2x, transparent)
import { run, data, save, SRC } from './lib.mjs';
const OL = '#05050a';
// a crease: a line that thickens from w0 to w1 along a curve
const taper = ([a, b, c, d], w0, w1) => { const L = [], R = []; for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t, q = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], e = k => 3 * (u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k])), l = Math.hypot(e(0), e(1)) || 1, w = (w0 + (w1 - w0) * t) / 2; L.push([q(0) - e(1) / l * w, q(1) + e(0) / l * w]); R.unshift([q(0) + e(1) / l * w, q(1) - e(0) / l * w]); } return `<path fill="${OL}" d="M${[...L, ...R].map(v => v.map(n => n.toFixed(2)).join(',')).join('L')}Z"/>`; };
const L = 'M111,979.6 C115,962 123,946.6 132.6,934.4 C145,917 161,901 178.6,889 C199,874 220,864 241.6,857 C256,852.6 271,850.4 285,851 C295,855.6 303,863 309,872 C315,880 319.6,889.4 323.4,899.4 C313,898.6 304,899.4 296,901.4 C268,908 241,920.6 215.6,938.6 C197,950.6 182,962 170,975 C157,987 146,1000 138.4,1019.6 C129,1007 118,993 111,979.6Z';
const R = 'M834.6,1052.8 C845,1041.6 857,1032.4 870.6,1024.4 C888,1013.4 906,1003.4 924,995.2 C942,986.4 960,978.4 977.6,971.8 C985,969 992.6,967.2 1000.4,966.8 L1007.4,980 L1023.4,1015.6 C1013,1016.6 1003,1019.6 994,1023.4 C979,1029 965,1035 952,1042.2 C933,1052 914,1061.6 897,1072.6 C884,1080 872,1088 861,1096.6 C851,1082 842,1067.6 834.6,1052.8Z';
const cuffs = `
  <defs>
    <linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="112" y1="985" x2="200" y2="905"><stop offset="0" stop-color="#d6b8ba"/><stop offset=".5" stop-color="#e6cac6"/><stop offset="1" stop-color="#ebd1cc"/></linearGradient>
    <linearGradient id="fr" gradientUnits="userSpaceOnUse" x1="840" y1="1062" x2="934" y2="1028"><stop offset="0" stop-color="#bb9aa8"/><stop offset=".36" stop-color="#b995a4"/><stop offset=".41" stop-color="#e3c8c4"/><stop offset="1" stop-color="#e9cfca"/></linearGradient>
    <clipPath id="cl"><path d="${L}"/></clipPath><clipPath id="cr"><path d="${R}"/></clipPath><clipPath id="cro"><path d="M820,940 L1001.4,940 L1001.4,966 L1008,980 L1024,1014.6 L1030,1030 L1030,1120 L820,1120Z"/></clipPath>
  </defs>
  <path fill="url(#fl)" stroke="url(#fl)" stroke-width="4.4" stroke-linejoin="round" d="${L}"/><g clip-path="url(#cro)"><path fill="url(#fr)" stroke="url(#fr)" stroke-width="4.4" stroke-linejoin="round" d="${R}"/></g>
  <path fill="none" stroke="#e9cfca" stroke-width="5" stroke-linecap="round" d="M172,976 C185,963 199,952 217,940.4 C241,923 268,910 297,903 C306,901 313,900.4 321,901"/>
  <path fill="none" stroke="#e9cfca" stroke-width="5" stroke-linecap="round" d="M890,1078 C914,1063 933,1053 952,1043 C966,1036 980,1030 995,1024.6 C1004,1021 1012,1018.6 1019,1017"/>
  <path fill="#b095a3" d="M138.4,1021 C146,1001 158,987 171,976 C184,963 199,951.4 217,939.8 C241,922.4 268,909.6 297,902.4 C306,900.4 314,899.8 323.6,900.4 C314,901.6 306,903.2 298,905.2 C270,912.6 243,925.6 219,943 C202,954.6 187,966.4 174.4,978.8 C161,990.6 149.6,1004 138.4,1021Z"/>
  <path fill="#f7eae6" d="M1000.6,967 L1007.6,980 L1023.6,1015.6 L1017,1014.6 C1010,997 1003,983 995,970Z"/>
  <path fill="#b095a3" d="M861,1097.4 C872,1089 884,1081 897,1073.4 C914,1062.4 933,1052.8 952,1043 C966,1035.8 980,1029.6 995,1024.2 C1004,1020.4 1014,1017.4 1023.6,1016.2 C1014,1019 1005,1022.6 997,1026.4 C981.6,1032.6 967.6,1038.8 954,1045.8 C935.4,1055.8 916.6,1065.6 899.6,1076.4 C886.6,1083.8 874,1091 861,1097.4Z"/>`;
// the hip hand: its fourth finger off, the trousers (and their stripe) carried on behind, the palm's edge closed
const edge = 'M372,1163 C402,1156 424,1143 435.6,1125.6 C441,1117 449,1110.4 460,1108 C475,1104.4 490,1108.8 505,1115.2 C518,1121 530,1128.4 543,1128.4';
const hand = `
  <clipPath id="leg"><path d="M380,1171 L392,1165 C405,1158 417,1152 424,1146 C436,1136 440,1124 450,1116 C462,1108 480,1106 500,1114 C515,1121 527,1130 545,1130 L552,1134 L552,1170 L534,1182 L389,1182 L387,1174Z"/></clipPath>
  <path fill="#86369a" d="M396,1124 L428,1104 L446,1099 L462,1101.4 L470,1106 C452,1109 442,1116 435,1127 C426,1139 414,1148 398,1153 L392,1140Z"/>
  <g clip-path="url(#leg)">
    <path fill="#521c56" d="M380,1110 H560 V1182 H388 L387.6,1172Z"/>
    <path fill="#76307a" d="M480,1182 C488,1160 498,1138 512,1116 L534,1120 C522,1136 511,1157 500.4,1182Z"/>
    <path fill="#340a3c" d="M475,1182 C483.4,1159 495,1137 510,1114 L514,1117 C501,1137 489.4,1159 480,1182Z"/>
    <path fill="none" stroke="#3b1040" stroke-width="19" stroke-linecap="round" d="M388,1159 C406,1153 425,1142 435.6,1125.6 C441,1117 449,1110.4 460,1108 C475,1104.4 490,1108.8 505,1115.2 C515,1119 524,1123.4 532,1125.6"/>
  </g>
  <path fill="none" stroke="${OL}" stroke-width="8.8" stroke-linecap="round" stroke-linejoin="round" d="${edge}"/>
  <path fill="${OL}" d="M340,1166 C356,1166 370,1165 384,1160.6 L400,1158.6 C408,1155 416,1151 424,1144 L431,1139 C419,1154 398,1164 376,1174 L340,1190Z"/>
  <path fill="#722a88" d="M378,1157.4 C400,1151 420,1138.6 432,1122 C438,1112.6 446,1106.4 457,1104 C450,1102.6 440,1104 433,1112 C421,1128 402,1141 380,1149Z"/>`;
// ---- arms folded: the hand on our right was four thin fingers of every length. Three now, on arcs round one point: the same
// thickness, the same gap, a rounded tip each
const C = [862, 806], WD = 23.8, GAP = 5.4, RAD = i => 115 - i * (WD + GAP), END = 22, EXT = [3, 23, 26];
const at = (r, deg) => [C[0] + r * Math.sin(deg * Math.PI / 180), C[1] - r * Math.cos(deg * Math.PI / 180)];
const arc = (r, a, b = END, ext = 0) => { const o = []; for (let i = 0; i <= 40; i++) o.push(at(r, a + (b - a) * i / 40)); const e = END * Math.PI / 180; if (ext) o.push([o[40][0] + Math.cos(e) * ext, o[40][1] + Math.sin(e) * ext]); return o; };   // (a finger's line: round, then straight on)
const pts = l => 'M' + l.map(v => v.map(n => n.toFixed(2)).join(',')).join('L');
const line = (l, w, c) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${pts(l)}"/>`;
const crease = (r, a, full, ext) => { const n = 60, L = [], Q = []; for (let i = 0; i <= n; i++) { const d = a + (END - a) * i / n, w = (.6 + (GAP + .4) * Math.min(1, Math.max(0, (d - a) / (full - a)) ** .8)) / 2; L.push(at(r + w, d)); Q.unshift(at(r - w, d)); } const e = END * Math.PI / 180, go = v => [v[0] + Math.cos(e) * ext, v[1] + Math.sin(e) * ext]; return `<path fill="${OL}" d="${pts([...L, go(L[n]), go(Q[0]), ...Q])}Z"/>`; };
const S0 = [-24.6, -42, -42], M = '#a64ab6', HI = '#d966e2', LO = '#83348f';
const arms = `
  <defs>${[0, 1, 2].map(i => `<clipPath id="f${i}"><path d="${(() => { const a = arc(RAD(i) + WD / 2, S0[i], END, EXT[i]), b = arc(RAD(i) - WD / 2, S0[i], END, EXT[i]), c = arc(RAD(i), S0[i], END, EXT[i]).pop(), A = (END - 90) * Math.PI / 180; return pts([...a, ...Array.from({ length: 13 }, (_, k) => [c[0] + Math.cos(A + Math.PI * k / 12) * WD / 2, c[1] + Math.sin(A + Math.PI * k / 12) * WD / 2]), ...b.reverse()]); })()}Z"/></clipPath>`).join('')}</defs>
  <path fill="${OL}" d="M900,708 L914,700 L920.6,706 L927,722 L931,731 L931,748 L924,752 L900,740Z"/>
  ${line(arc(RAD(0), -14, END, EXT[0]), WD + 9.4, OL)}${line(arc(RAD(1), 6, END, EXT[1]), WD + 9.4, OL)}${line(arc(RAD(2), 12, END, EXT[2]), WD + 9.4, OL)}
  <path fill="${M}" d="M786,737 L797,718 L812.6,697 L813,692 L830,687 L850,700 L872,740 L866,765 L868,768.6 L858,776.6 L826,784 L812,772 L797,756Z"/>
  ${[0, 1, 2].map(i => `<g clip-path="url(#f${i})"><path fill="${M}" d="M700,600H1000V900H700Z"/>${line(arc(RAD(i) - WD / 2 + 1, [-16, -14, 8][i], END, EXT[i]), 7, LO)}${line(arc(RAD(i) + WD / 2 - 1, [-40, -37, -36][i], END, EXT[i] - 5), 9, HI)}</g>`).join('')}
  <path fill="${LO}" d="M868.6,764 L868,768.6 L858,776.8 L828,784.6 L826.6,783 C840,778 854,772.6 863,762Z"/>
  ${crease(RAD(0) - (WD + GAP) / 2, -43, -8, EXT[1])}${crease(RAD(1) - (WD + GAP) / 2, -43, -8, EXT[2])}${crease(RAD(2) - WD / 2 - 2.2, -22, 8, EXT[2] - 4)}`;
const paint = (src, over) => run(async ({ src, over }) => {
  const K = 2, im = new Image(); im.src = src; await im.decode(); const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, W * K, H * K);
  const d = g.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 3; i < a.length; i += 4) a[i] = a[i] < 22 ? 0 : a[i] > 236 ? 255 : Math.round((a[i] - 22) / 214 * 255); g.putImageData(d, 0, 0);
  const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * K}" height="${H * K}" viewBox="0 0 ${W} ${H}">${over}</svg>`); await i.decode(); g.drawImage(i, 0, 0);
  return c.toDataURL('image/png');
}, { src: data(src), over });
save('talk.png', await paint(SRC + 'talk.webp', cuffs + hand));
save('arms.png', await paint(SRC + 'arms.webp', arms));
