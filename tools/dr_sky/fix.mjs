// Dr. Sky's four repairs, painted at 2x over the owner's picture: node fix.mjs -> full.png, cheer.png, shock.png (2x, transparent)
import { run, data, save, SRC } from './lib.mjs';
const OL = '#07060e';
// a crease: a line that thins from w0 to w1 along a curve
const tap = (p, w0, w1, col = OL) => { const [a, b, c, d] = p, L = [], R = []; for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t, q = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], e = k => 3 * (u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k])), l = Math.hypot(e(0), e(1)) || 1, w = (w0 + (w1 - w0) * t) / 2; L.push([q(0) - e(1) / l * w, q(1) + e(0) / l * w]); R.unshift([q(0) + e(1) / l * w, q(1) - e(0) / l * w]); } return `<path fill="${col}" stroke="${col}" stroke-width=".5" stroke-linejoin="round" d="M${[...L, ...R].map(v => v.map(n => n.toFixed(2)).join(',')).join('L')}Z"/>`; };
// ---- A. the caution stripes off the hip arm's sleeve: plain fabric, its seam redrawn
const A = `
  <defs><linearGradient id="fab" gradientUnits="userSpaceOnUse" x1="200" y1="378" x2="222" y2="428"><stop offset="0" stop-color="#e8cfca"/><stop offset="1" stop-color="#e9d2cc"/></linearGradient></defs>
  <path fill="#ad90a1" d="M147.6,429 C150,445 153,458 157,470 L178.6,487.4 L170,462 L151,424Z"/>
  <path fill="url(#fab)" d="M149.4,426.5 C157,410 167,399 178,391.4 C197,379.2 218,373.2 243,372.4 C249,382 254,393 257.4,404.6 C238,408 224,412.5 210,421 C194,431 186,446 180.4,489 C170,466 158,443 149.4,426.5Z"/>
  <path fill="#d3b6b4" opacity=".8" d="M150,427 C159,410 169,400 180,392.8 C199,381 220,375 244,374 L246,378.4 C222,379.6 203,385.4 185,396.6 C173,404.4 163,415.5 154.4,432Z"/>
  <path fill="none" stroke="#5f4d57" stroke-width="3.6" stroke-linecap="round" d="M140.5,430 C147,416.6 155.5,406 168,397 C186,384.4 207,375.4 229,371.8 C242,370 252,371.2 262,375.4"/>`;
// ---- B. the pointing hand: the tiny pinky gone, its ring finger the last one, a little fuller
const Bcut = `<path d="M716,270 C718.4,286 713,302.4 703.2,310.4 C694,318.6 679,322.8 664,323.8 L664,340 L740,340 L740,276 L717,276Z"/>`;
const B = `
  <path fill="${OL}" d="M655.4,284 C653.6,296 658,307.6 668,314 L700,310 L715,296 L715.4,284 Z"/>
  <path fill="#7a3992" d="M654,296 C656,306 663,314.4 673,317.2 C665,318.8 657,318.8 650.6,318.2 C653,312 654.4,304 654,296Z"/>
  <path fill="#7f3c97" d="M660.4,279.4 C668,283.6 680,282.8 690,280.4 C698,278.8 705,275.4 708.4,272.8 C713,281 712,291.4 705.4,299.6 C698,308.6 687,313 677,311.4 C664,308.4 656,293 660.4,279.4Z"/>
  <path fill="#a24bb9" d="M668.6,289.6 C671,284.6 682,285.2 691,283.2 C698,281.6 704,279 707.4,275.6 C711,282.6 709.6,290.4 703.4,296.6 C696,303.4 683,305.2 675,301.2 C669.4,298 667,293.8 668.6,289.6Z"/>
  <path fill="#e18ff0" d="M703.4,278.6 C705.4,277.6 707,276.4 708.2,274.8 C711.2,279.6 711.4,285 709.4,289.4 C707.6,286 705.4,282.6 703.4,278.6Z"/>
  ${tap([[657.6, 279], [653.4, 293], [659.6, 309], [677.5, 314.6]], 3.8, 3)}
  <path fill="none" stroke="${OL}" stroke-width="5.6" stroke-linecap="round" d="M712.6,268 C717,283 712.6,299 701,308 C691,315.6 676,319.8 660,320.5 C653,320.8 646,320.4 640,319.4"/>`;
// ---- C. the open hand (top right): one glove, hand and cuff, lifted clear of a loose sleeve with her wrist showing
const DX = 15, DY = -46;
const handClip = `M1280,352 L1271.4,349 L1269,336 L1272,318 L1300,290 L1320,240 L1350,240 L1420,272 L1475,270 L1475,330 L1400,360 L1370,374 L1345,375.6 L1312,375.4 L1296,366Z`;
const rim = `C1243,361 1233,376 1229.6,391 C1228.4,399 1230.6,405 1235,409 C1252,424 1280,438 1306,444.6 C1322,448.4 1334,448.6 1340,446 C1349,437 1356,420 1358.6,404 C1359.6,393 1354,383.6 1344,376.4`;
const glove = `
  <path fill="${OL}" d="M1276,341.4 C1266,342 1257,346 1250,354 ${rim} L1300,360Z" stroke="${OL}" stroke-width="9.6" stroke-linejoin="round"/>
  <path fill="#984ab1" d="M1276,343 C1266,344 1258,348 1252,355.4 ${rim} L1310,372 L1278,345Z"/>
  <path fill="#6d3182" d="M1282,357 C1289,368 1298,374.6 1308,376 C1320,377.4 1333,376.4 1343.6,376.4 C1354,383.6 1359.6,393 1358.6,404 C1356,420 1349,437 1340,446 C1334,448.6 1322,448.4 1306,444.6 C1303,444 1299,442.8 1295,441.4 C1303,424 1309,410 1310,398.6 C1309.6,386 1294,376 1282,357Z"/>
  <path fill="#803b98" d="M1279,350 C1281,362 1289,373 1301,380 C1307,384 1310,390.6 1310,398.6 C1300,386 1282,378 1277,360Z"/>
  <path fill="#c173d6" d="M1263,348.6 C1250,356.6 1240,371 1235,387 C1233.4,393 1233.4,398 1234.6,402 C1239,388 1246,375 1255,364.6 C1259,360 1264,356.6 1270,354.4 C1267,353 1264.4,351 1263,348.6Z"/>
  <path fill="#b25cc9" d="M1262,382 C1255,392 1250,403 1247.6,414 L1256,419.4 C1258,408 1263,397 1270,387.4Z"/>
  <path fill="#7b3a93" d="M1231.6,402 C1233,405.4 1234,407.6 1236,409 C1252,424 1280,438 1306,444.6 C1322,448.4 1334,448.6 1340,446 L1343,442.4 C1331,445 1318,443.4 1306,440.6 C1280,433.6 1254,420.6 1231.6,402Z"/>
  <path fill="#8d46a5" d="M1349,384 C1355,390 1357.6,396.6 1357,404 C1354.6,418 1349,432 1341.4,441.4 C1347,426 1351,412 1351.6,400 C1351.8,394 1351,389 1349,384Z"/>
`;
const creases = tap([[1276.4, 341], [1272, 351], [1274, 363], [1283, 371.6]], 5, 1) + tap([[1349, 375.4], [1340, 381.6], [1327, 385.6], [1313, 383.4]], 4.4, 1);
// the sleeve, the arm and the wipe they stand in (the old sleeve and cuff go)
const wipe = `<path d="M1227,390 C1212,410 1199,430 1197,449 L1200,490 L1490,490 L1490,230 L1316,230 L1296,296 L1250,303 L1221,312 L1221,384Z"/>`;
const sleeve = `
  <path fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" d="M1213.4,375.4 C1219,379 1225,384 1231,391"/>
  <path fill="${OL}" d="M1228,388 C1214,404 1200,424 1197.4,446 C1196.6,458 1198,470 1200,484 L1340,484 C1346,470 1346.6,458 1343,448 C1348,436 1345,424 1334,413 C1316,396 1282,382 1254,378.6 C1243,377.6 1234,380.6 1228,388Z"/>
  <path fill="#14101c" d="M1234,392 C1262,384 1318,404 1336,432 C1320,448 1260,428 1234,392Z"/>
  <path fill="#e7cec9" d="M1231.4,394.6 C1218,409 1205.4,428 1203,447 C1202.4,459 1203.6,471 1205.4,484 L1335,484 C1340,471 1340.6,460 1337.6,450.6 C1341.4,444 1342.4,437 1339.6,430 C1330,443.6 1309,444.6 1285,436.4 C1260,427.6 1238,411 1231.4,394.6Z"/>
  <path fill="#a98ea0" d="M1339.6,430 C1330,443.6 1318,444 1308,443 C1314,456 1314,470 1309,484 L1335,484 C1340,471 1340.6,460 1337.6,450.6 C1341.4,444 1342.4,437 1339.6,430Z"/>
  <path fill="#c3a8b0" d="M1205.4,484 C1203.6,471 1202.4,459 1203,447 C1203.8,440 1206,433.4 1209,427 C1209.4,446 1213,466 1221,484Z"/>
  <path fill="#fbeee9" d="M1231.4,394.6 C1238,411 1260,427.6 1285,436.4 C1309,444.6 1330,443.6 1339.6,430 C1340.6,433 1341,436 1340.4,439.4 C1329,450.6 1307,451 1283,443 C1257,434 1235,418 1226.6,400Z"/>
  ${tap([[1206, 438], [1222, 462], [1262, 480], [1318, 484]], 3.4, 2, '#6b5560')}`;
const arm = `
  <clipPath id="armc"><path d="M1200,300 L1400,300 L1400,420 L1339.6,430 C1330,443.6 1309,444.6 1285,436.4 C1260,427.6 1238,411 1231.4,394.6 L1200,380Z"/></clipPath>
  <g clip-path="url(#armc)">
    <path fill="${OL}" d="M1262,352 C1262,374 1254,392 1246,408 L1262,440 L1306,448 C1318,434 1326,418 1330,396Z"/>
    <path fill="#a85632" d="M1267,352 C1267,376 1259,394 1251.4,409 L1264,440 L1302,446 C1313,432 1320.6,416 1324.6,394Z"/>
    <path fill="#8a4429" d="M1296,400 L1324.6,396 C1321,418 1313,432 1302,446 L1286,443 C1294,431 1297,418 1296,400Z"/>
    <path fill="#6b3423" d="M1267,352 C1267,364 1264.6,375 1261,385 C1278,400 1300,408 1321.6,410 C1323,406 1324,402 1324.6,392Z"/>
  </g>`;
// ---- D. the startled pose's right hand: hand and cuff one glove too
const D = `
  <path fill="#7f3c97" d="M1218.6,943.4 C1224,945 1229,946.4 1233,949 L1242,956 L1254,965 L1294,965 L1304,957 C1309,952 1312,946 1314,939 L1320,945 C1316,968 1300,984 1277,988.6 C1251,992 1229,979 1221.6,961 C1219.4,955 1218.4,949 1218.6,943.4Z"/>
  <path fill="#6d3182" d="M1228,946 C1236,947.6 1243,949.6 1249,953.4 C1254,956.4 1258,958.4 1264,959 C1276,960 1288,959 1297,956.6 C1304,952 1309,946 1312,940 C1310,958 1298,972 1282,975.6 C1262,979.6 1238,967 1228,946Z"/>
  <path fill="#b65fcc" d="M1224,964 C1233,981 1253,991 1275,988.8 C1296,986 1311,973 1318,955 C1314,977 1299,992 1277,994.6 C1253,996 1232,983 1224,964Z"/>
  ${tap([[1216.6, 938.8], [1226, 946], [1239, 946.6], [1252, 954.6]], 4.8, .8)}
  ${tap([[1316.4, 925], [1314.6, 939], [1308, 950], [1291, 957.4]], 5, .8)}`;

const out = await run(async ({ src, A, Bcut, B, handClip, glove0, creases, wipe, sleeve, arm, D, DX, DY }) => {
  const K = 2, im = new Image(); im.src = src; await im.decode(); const W = im.width, H = im.height;
  const cv = () => { const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; };
  const svg = async s => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * K}" height="${H * K}" viewBox="0 0 ${W} ${H}">${s}</svg>`); await i.decode(); return i; };
  const [c, g] = cv(); g.drawImage(im, 0, 0, W * K, H * K);
  { // solid where it is solid (the file's own alpha stops at 253), clean where it should be empty
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 3; i < a.length; i += 4) a[i] = a[i] < 22 ? 0 : a[i] > 236 ? 255 : Math.round((a[i] - 22) / 214 * 255); g.putImageData(d, 0, 0); }
  const put = async s => g.drawImage(await svg(s), 0, 0), cut = async (t, s) => { t.globalCompositeOperation = 'destination-out'; t.drawImage(await svg(s), 0, 0); t.globalCompositeOperation = 'source-over'; };
  // C first: the hand taken off, then set down higher on a glove of its own, over the new sleeve and arm
  const [hc, hg] = cv(); hg.drawImage(c, 0, 0); hg.globalCompositeOperation = 'destination-in'; hg.drawImage(await svg(`<path d="${handClip}"/>`), 0, 0);
  hg.globalCompositeOperation = 'source-over'; { const [tc, tg] = cv(); tg.drawImage(hc, 0, 0); hg.clearRect(0, 0, hc.width, hc.height); hg.drawImage(await svg(glove0), 0, 0); hg.drawImage(tc, 0, 0); hg.drawImage(await svg(creases), 0, 0); }
  await cut(g, wipe); await put(sleeve); await put(arm);
  g.drawImage(hc, DX * K, DY * K);
  await put(A); await cut(g, Bcut); await put(B); await put(D);
  const crop = (x, y, w, h) => { const q = document.createElement('canvas'); q.width = w * K; q.height = h * K; q.getContext('2d').drawImage(c, -x * K, -y * K); return q.toDataURL('image/png'); };
  return { sheet: c.toDataURL('image/png'), full: crop(80, 0, 700, 1024), cheer: crop(836, 0, 650, 482), shock: crop(786, 496, 600, 508) };
}, { src: data(SRC + 'sheet.webp'), A, Bcut, B, handClip, glove0: glove, creases, wipe, sleeve, arm, D, DX, DY });
for (const k in out) save(k + '.png', out[k]);
