// Credits falling, rendered: the owner's Copper Tech Plate in rose gold, as many as you got, dropping onto a floor that isn't drawn. All
// there is of it is a pool of light, the shadows and the faint mirror image of what lies on it. This file only draws what it is given: how
// the plates fall is js/core/heap.js's, what happens when (and every sound) is js/ui/credits.js's. One WebGL2 canvas over the whole
// screen, clear round them. Each frame:
//   the heap from the light, for its shadows      the heap from straight above, as heights: every plate looks along its own
//   reflection through those, so plates show each other and the gaps between them go dark, as real metal in a pile does
//   their mirror image, the floor's light and shadows, the plates      sparks, glints, the streaks behind the falling ones, the number
// The metal reflects a photographer's set (lamps() below): tilt a plate a little and a lamp slides across it.
// Units are the heap's: a plate is 1 long, x to the right, y up from the floor, z toward you.
//   LFUI.creditsGL.prepare()   builds it once (true: it can draw), done ahead in an idle moment
//   .mount(host), .unmount()   its canvas on the page / off it, its buffers let go      .size(a, b)   the view of this heap's floor; returns where things are
//   .put(kind, x, y, z, size, o)   a light this frame (glow, star, streak)          .draw(S)      a picture (S: see STATE)
LFUI.add('creditsGL', (() => {
  const PITCH = 42 * Math.PI / 180, SN = Math.sin(PITCH), CS = Math.cos(PITCH), [HX, HY, HZ] = LFHeap.HALF;
  const STATE = {
    heap: null, k: 1,           // the plates (LFHeap), and how far between its last step and this one we are (0..1)
    off: null,                  // plates that have left the floor, by number: {p: [x, y, z], q: [x, y, z, w], s: size}
    shake: [0, 0],              // the camera, shaken (CSS px)
    text: '', pop: 1, a: 1,     // the number under them, its size, how much of it shows
    floor: 1, rings: [],        // how bright the floor's pool of light is; blows still spreading over it: [x, z, seconds, how hard]
    sweep: -2                   // a lamp passing over it all (-1 left .. 1 right)
  };
  // the engraving, cut into both faces: the owner's plate, traced (source_assets/credit/plate.json), in ten-thousandths of its length, x right, y up
  const CUTS = [[4432,-2174,4529,-2137,4611,-2062,4654,-1994,4680,-1883,4680,1891,4637,2037,4563,2120,4477,2171,4400,2188,887,2188,750,2094,-724,2094,-878,2188,-4409,2188,-4572,2119,-4663,1994,-4688,1874,-4688,-1883,-4628,-2054,-4494,-2162,-4409,-2180,-1092,-2180,-973,-2094,578,-2093,724,-2180],[4340,-2099,724,-2100,578,-2014,-973,-2014,-1110,-2100,-4374,-2091,-4469,-2040,-4555,-1951,-4608,-1762,-4608,-588,-4503,-576,-4497,-553,-4497,785,-4608,810,-4608,1771,-4574,1925,-4477,2039,-4315,2108,-895,2108,-758,2023,776,2023,904,2108,4289,2108,4383,2090,4531,1985,4591,1848,4592,725,4480,708,4480,-690,4592,-716,4592,-1822,4531,-1977,4443,-2057],[-4294,1795,-4296,1816,-4303,1836,-4315,1854,-4329,1868,-4347,1880,-4367,1887,-4388,1889,-4409,1887,-4428,1880,-4446,1868,-4461,1854,-4472,1836,-4479,1816,-4482,1795,-4479,1774,-4472,1755,-4461,1737,-4446,1722,-4428,1711,-4409,1704,-4388,1702,-4367,1704,-4347,1711,-4329,1722,-4315,1737,-4303,1755,-4296,1774],[3307,1402,3780,1797,3646,1801,3170,1411],[3626,1411,4097,1797,3972,1801,3488,1419],[4467,1689,4465,1710,4458,1731,4446,1749,4431,1764,4412,1776,4392,1783,4370,1785,4349,1783,4328,1776,4310,1764,4294,1749,4283,1731,4276,1710,4273,1689,4276,1667,4283,1646,4294,1628,4310,1613,4328,1601,4349,1594,4370,1591,4392,1594,4412,1601,4431,1613,4446,1628,4458,1646,4465,1667],[-3683,1419,-3689,1709,-4012,1702,-3997,1414],[-3206,1419,-3209,1708,-3531,1702,-3526,1416],[-2759,1428,-2764,1708,-3060,1702,-3055,1423],[-2304,1428,-2309,1708,-2615,1702,-2609,1423],[403,-1436,416,-982,793,-963,1139,-613,1140,-253,536,-248,523,-313,416,-421,-484,-421,-588,-313,-588,485,-484,593,407,593,523,485,527,429,1135,429,1140,785,827,1140,473,1145,467,1601,167,1604,155,1153,-73,1140,-92,1599,-381,1613,-407,1157,-844,1149,-1191,793,-1191,-630,-835,-986,-404,-991,-398,-1440,-119,-1436,-109,-1025,-90,-977,121,-982,126,-1436],[3111,-2011,3449,-1827,3749,-2007,4105,-1771,4105,-1377,3823,-1205,3813,-819,3492,-626,3119,-845,3119,-1205,2767,-1394,2767,-1805],[3449,-1371,3205,-1214,3205,-888,3492,-712,3736,-879,3736,-1196],[3758,-1903,3471,-1745,3472,-1436,3775,-1262,4027,-1411,4034,-1728],[3106,-1929,2846,-1771,2853,-1436,3158,-1270,3401,-1428,3393,-1771],[-3608,-1737,-3034,-1282,-3166,-1278,-3737,-1737],[-3933,-1737,-3376,-1291,-3518,-1289,-4074,-1728],[-4291,-1730,-4293,-1710,-4300,-1690,-4311,-1673,-4325,-1658,-4343,-1647,-4362,-1641,-4383,-1638,-4403,-1641,-4422,-1647,-4440,-1658,-4454,-1673,-4465,-1690,-4472,-1710,-4474,-1730,-4472,-1751,-4465,-1770,-4454,-1787,-4440,-1802,-4422,-1813,-4403,-1820,-4383,-1822,-4362,-1820,-4343,-1813,-4325,-1802,-4311,-1787,-4300,-1770,-4293,-1751],[4460,-1831,4458,-1810,4451,-1790,4439,-1772,4424,-1758,4407,-1746,4387,-1739,4366,-1737,4345,-1739,4325,-1746,4307,-1758,4292,-1772,4281,-1790,4274,-1810,4272,-1831,4274,-1852,4281,-1872,4292,-1890,4307,-1904,4325,-1916,4345,-1923,4366,-1925,4387,-1923,4407,-1916,4424,-1904,4439,-1890,4451,-1872,4458,-1852]];

  // ---------- shaders ----------
  const H = '#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n';
  const LAMPS = `
float lamp(vec3 d, vec3 c, vec3 u, vec2 s, float r) {          // a soft box of light in direction c, s wide and high, seen in a surface r rough
  float k = dot(d, c); if (k < .05) return 0.; vec3 v = cross(c, u); vec2 p = abs(vec2(dot(d, u), dot(d, v)) / k), e = vec2(.03 + r * 1.5);
  vec2 q = smoothstep(s + e, s - e, p); return q.x * q.y * min(1., (s.x / (s.x + r * .5)) * (s.y / (s.y + r * .5)) * 1.25);
}
uniform float uSweep;
vec3 lamps(vec3 d, float r) {
  vec3 c = mix(vec3(.14, .092, .095), vec3(.35, .28, .31), smoothstep(-.5, .9, d.y));
  c += vec3(.476, .402, .39) * smoothstep(.46, .95, d.y) * smoothstep(.6, -.3, d.z) + vec3(.27, .21, .2) * smoothstep(.2, .0, abs(d.y - .56) + r * .1) * smoothstep(.4, -.4, d.z);   // the back wall, brighter toward the top: what a plate lying flat shows
  c += vec3(6.8, 6.1, 5.6) * lamp(d, normalize(vec3(-.22, .86, -.46)), normalize(vec3(.97, .25, 0.)), vec2(.62, .08), r);   // the big lamp over it
  c += vec3(5.2, 4.8, 4.7) * lamp(d, normalize(vec3(.2, .5, -.84)), normalize(vec3(.97, 0., .23)), vec2(.75, .035), r);      // a strip low behind
  c += vec3(6.5, 6., 5.7) * lamp(d, normalize(vec3(.02, .69, -.72)), normalize(vec3(.95, .23, .21)), vec2(1.3, .03), r);     // a slim one between those two, a little aslant (the owner, 2026-12-21: glossier): a bright line across every plate that lies flat
  c += vec3(2.4, 2.1, 2.) * lamp(d, normalize(vec3(.55, .72, .5)), normalize(vec3(.67, 0., -.74)), vec2(.28, .2), r);       // one over your shoulder
  c += vec3(.95, 1.2, 1.5) * lamp(d, normalize(vec3(-.93, .3, .05)), vec3(0., 0., 1.), vec2(.9, .16), r);                   // one on either side: a cool one, a warm one (only just: rose gold stays rose gold)
  c += vec3(1.9, 1.05, .95) * lamp(d, normalize(vec3(.94, .26, .0)), vec3(0., 0., 1.), vec2(.9, .13), r);
  c += vec3(.42, .26, .22) * smoothstep(.2, 1., d.z) * smoothstep(.5, -.5, d.y);                                            // warmth from your side: the edges facing you
  float w = dot(d, normalize(vec3(.8, .25, -.25))) - uSweep; c += vec3(7.5, 6.8, 6.2) * exp(-w * w / (.006 + r * .03));
  return c;
}
vec3 tone(vec3 c) {                                            // (the neutral curve: bright metal keeps its own colour)
  float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < .76) return c;
  float n = 1. - .0576 / (p - .52); c *= n / p; float g = 1. - 1. / (.24 * (p - n) + 1.); return mix(c, vec3(n), g);
}
vec4 shown(vec3 c) { return vec4(pow(clamp(tone(c), 0., 1.), vec3(1. / 2.2)), 1.); }`;
  const HEAP = `
float grit() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); }   // (a different turn for each pixel: soft shadows with no steps in them)
uniform sampler2D uSh, uHt; uniform mat4 uLP; uniform float uSoft; uniform vec4 uTop;   // uTop: the heights' picture: 1/half its width, 1/half its depth, its top, how far down it goes
float lit1(vec2 p, float z) { vec2 t = p * 1024. - .5, f = fract(t); ivec2 i = clamp(ivec2(floor(t)), ivec2(0), ivec2(1022));   // (compared here, not by the sampler: see js/ui/station-gl.js)
  vec4 d = step(vec4(z), vec4(texelFetch(uSh, i, 0).r, texelFetch(uSh, i + ivec2(1, 0), 0).r, texelFetch(uSh, i + ivec2(0, 1), 0).r, texelFetch(uSh, i + ivec2(1, 1), 0).r)); return mix(mix(d.x, d.y, f.x), mix(d.z, d.w, f.x), f.y); }
float shade(vec3 p, vec3 n) {
  vec3 q = (uLP * vec4(p + n * .012, 1.)).xyz * .5 + .5; if (q.x < .005 || q.x > .995 || q.y < .005 || q.y > .995) return 1.;
  float s = 0., z = q.z - .0016, g = grit() * 6.2832; for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996 + g, r = sqrt((float(i) + .5) / 10.) * uSoft / 1024.; s += lit1(q.xy + vec2(cos(a), sin(a)) * r, z); } return s / 10.;
}
float high(vec2 p) { vec2 u = vec2(p.x * uTop.x, -p.y * uTop.y) * .5 + .5; if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return -9.; return uTop.z - texture(uHt, u).r * uTop.w; }
float blocked(vec3 p, vec3 d) {                                // how much of what a surface would reflect along d the heap is in the way of
  float o = 0., t = .03 * (.75 + .5 * grit()); for (int i = 0; i < 7; i++) { vec3 q = p + d * t; o = max(o, smoothstep(0., .02 + .16 * t, high(q.xz) - q.y) * (1. - float(i) * .07)); t *= 1.62; } return o;
}
float snug(vec3 p) {                                           // how shut in a spot is: the sky over it, round it
  float o = 0., g = grit() * 6.2832; for (int i = 0; i < 12; i++) { float a = float(i) * 2.39996 + g, r = .04 + .036 * float(i), h = high(p.xz + vec2(cos(a), sin(a)) * r) - p.y - .015; o += clamp(h / r, 0., 1.) * exp(-max(h - .35, 0.) * 2.6); } return 1. - o / 12. * .95;   // (one still high in the air keeps little off)
}`;
  const PV = H + `layout(location = 0) in vec3 aP; layout(location = 1) in vec3 aN; layout(location = 2) in vec4 r0; layout(location = 3) in vec4 r1; layout(location = 4) in vec4 r2;
uniform mat4 uVP; out vec3 vP, vO, vN, vX, vZ; void main() { vec4 p = vec4(aP, 1.); vP = vec3(dot(r0, p), dot(r1, p), dot(r2, p)); vO = aP; vN = aN; vX = normalize(vec3(r0.x, r1.x, r2.x)); vZ = normalize(vec3(r0.z, r1.z, r2.z)); gl_Position = uVP * vec4(vP, 1.); }`;
  const PF = H + `in vec3 vP, vO, vN, vX, vZ; out vec4 o; uniform vec3 uEye; uniform float uMir; uniform sampler2D uCut;   // uMir: above 0, this is the floor's mirror image: how strong
${LAMPS}${HEAP}
void main() {
  vec3 n0 = normalize(vN), Y = cross(vZ, vX); float flatness = abs(n0.y), s = n0.y < 0. ? -1. : 1.; vec4 e = texture(uCut, vec2(vO.x + .5, (vO.z * s) / ${(HZ * 2).toFixed(4)} + .5));
  vec2 t = flatness > .97 ? (e.xy - .5) * 2. : vec2(0.); float cut = flatness > .97 ? e.z : 0., grain = e.w - .5;
  vec2 dome = vec2(vO.x * .2, vO.z * .26) * step(.97, flatness) + vec2(0., grain * .014);   // (its faces swell a hair, as poured metal does: a lamp slides across each, it doesn't just switch on)
  vec3 n = normalize(vec3(n0.x + t.x * 1.25 + dome.x, n0.y, n0.z + t.y * 1.25 * s + dome.y)); n = normalize(vX * n.x + Y * n.y + vZ * n.z);
  vec3 N = normalize(vX * n0.x + Y * n0.y + vZ * n0.z), V = normalize(uEye - vP), R = reflect(-V, n);
  float edge = smoothstep(.02, .3, min(1. - flatness, max(flatness, 0.)) * step(flatness, .985)), r = mix(.04 + grain * .03, .34, cut);
  vec3 f0 = mix(vec3(.93, .44, .33), vec3(1., .8, .68), edge * .55); f0 = mix(f0, vec3(.075, .017, .015), cut);
  float nv = clamp(dot(n, V), 0., 1.); vec3 f = f0 + (max(vec3(1. - r), f0) - f0) * pow(1. - nv, 5.);
  float sh = shade(vP, N), sn = snug(vP + N * .01), bl = blocked(vP + N * .012, R);
  vec3 sky = lamps(R, r) * (.42 + .58 * sh) * mix(sn, 1., .25), pile = vec3(.5, .2, .145) * (.25 + .75 * sn) * (.5 + .5 * sh);   // what it reflects: the lamps, or the plates in the way of them
  vec3 c = f * mix(sky, pile, bl * .92);
  // a clear gloss over the metal (the owner, 2026-12-21: "a little more glossy"): smooth where the metal is brushed, so the lamps stand in it with sharp edges, white, and stronger toward its far side
  vec3 g = normalize(vec3(n0.x + t.x * .6 + dome.x, n0.y, n0.z + t.y * .6 * s + vO.z * .26 * step(.97, flatness))); g = normalize(vX * g.x + Y * g.y + vZ * g.z); vec3 Rg = reflect(-V, g);
  float gf = (.12 + .88 * pow(1. - clamp(dot(g, V), 0., 1.), 5.)) * (1. - .9 * cut); c = c * (1. - gf) + max(lamps(Rg, .008) - .5, 0.) * gf * (.35 + .65 * sh) * mix(sn, 1., .3) * (1. - bl * .92);
  vec3 L = normalize(vec3(-.4, .88, .26)), h = normalize(L + V); float nh = max(dot(n, h), 0.), a2 = r * r * r * r + .0004, q = nh * nh * (a2 - 1.) + 1.; c += f * min(a2 / (3.14 * q * q), 14.) * max(dot(n, L), 0.) * sh * .7;   // the lamp itself, hard and small
  o = shown(c * 1.34); if (uMir > 0.) o *= uMir * exp(-max(vP.y, 0.) * 4.5) * step(0., vP.y);
}`;
  // the floor: light lying on it where the heap is, less where the heap keeps it off; and the blows, rippling out through it
  const TV = H + 'layout(location = 0) in vec2 aC; uniform mat4 uVP; uniform vec2 uSpan; out vec3 vP; void main() { vP = vec3(aC.x * 2. * uSpan.x, 0., aC.y * 2. * uSpan.y); gl_Position = uVP * vec4(vP, 1.); }';
  const TF = H + `in vec3 vP; out vec4 o; uniform vec2 uSpan; uniform float uLit; uniform vec4 uRing[6];
${HEAP}
void main() {
  vec2 q = vP.xz / uSpan; float d = length(q), pool = exp(-d * d * 5.) * smoothstep(1., .72, d), sh = shade(vP, vec3(0., 1., 0.)), sn = snug(vP), lit = (.25 + .75 * sh) * sn * sn;
  vec3 c = vec3(.235, .25, .37) * pool * lit; float w = 0.;
  for (int i = 0; i < 6; i++) { vec4 g = uRing[i]; if (g.w <= 0.) continue; float r = .3 + g.z * 4.6 - g.z * g.z * 3., e = length(vP.xz - g.xy) - r; w += g.w * exp(-e * e * 130.) * (1. - smoothstep(.0, .5, g.z)); }
  c += vec3(.5, .3, .25) * w * (.3 + .7 * sh);
  o = vec4(c * uLit, (1. - lit) * .8 * smoothstep(.95, .4, d) * uLit);
}`;
  const DV = H + 'layout(location = 0) in vec3 aP; layout(location = 2) in vec4 r0; layout(location = 3) in vec4 r1; layout(location = 4) in vec4 r2; uniform mat4 uVP; void main() { vec4 p = vec4(aP, 1.); gl_Position = uVP * vec4(dot(r0, p), dot(r1, p), dot(r2, p), 1.); }';
  const DF = H + 'out vec4 o; void main() { o = vec4(1.); }';
  // lights: kind 0 a glow, 1 a star, 2 a streak
  const SV = H + `layout(location = 0) in vec2 aC; layout(location = 1) in vec4 aBox; layout(location = 2) in vec4 aInk; layout(location = 3) in vec4 aHow; uniform vec2 uView; out vec2 vU; out vec4 vInk; flat out float vK;
void main() { float s = sin(aHow.y), c = cos(aHow.y); vec2 p = aC * aBox.zw; p = aBox.xy + vec2(p.x * c - p.y * s, p.x * s + p.y * c); vU = aC; vInk = aInk; vK = aHow.x; gl_Position = vec4(p.x / uView.x * 2. - 1., 1. - p.y / uView.y * 2., aHow.z, 1.); }`;
  const SF = H + `in vec2 vU; in vec4 vInk; flat in float vK; out vec4 o; void main() { vec2 p = vU * 2.; float d = dot(p, p), a;
  if (vK < .5) a = pow(max(0., 1. - d), 2.2); else if (vK < 1.5) { vec2 q = abs(p); a = max(0., 1. - d) * (.012 / (q.x + .012) * (1. - q.y) + .012 / (q.y + .012) * (1. - q.x)) + .5 * exp(-d * 60.); } else { float u = p.y * .5 + .5; a = pow(u, 1.6) * smoothstep(1., .0, abs(p.x)) * smoothstep(1., .9, u); }
  o = vec4(vInk.rgb * a * vInk.a, 0.); }`;
  const LV = H + 'layout(location = 0) in vec4 aQ; uniform vec2 uView; out vec2 vU; void main() { vU = aQ.zw; gl_Position = vec4(aQ.x / uView.x * 2. - 1., 1. - aQ.y / uView.y * 2., 0., 1.); }';   // the number's letters, from their sheet
  const LF = H + 'in vec2 vU; out vec4 o; uniform sampler2D uAb; uniform float uA; void main() { o = texture(uAb, vU) * uA; }';

  // ---------- shapes ----------
  // a rounded box, turned from a profile: rings of [in from its edge, height, the normal's out and up], between two flat ends
  function turned(x, z, r, rings, caps) {
    const P = [], N = [], I = [], q = 6, m = 4 * (q + 1), ring = (inset, y, no, ny) => { const at = P.length / 3; for (let c = 0; c < 4; c++) { const cx = (c === 0 || c === 3 ? 1 : -1) * (x - r), cz = (c < 2 ? 1 : -1) * (z - r); for (let i = 0; i <= q; i++) { const a = (c + i / q) * Math.PI / 2, u = Math.cos(a), v = Math.sin(a), k = r - inset; P.push(cx + u * k, y, cz + v * k); N.push(u * no, ny, v * no); } } return at; };
    const join = (a, b) => { for (let i = 0; i < m; i++) { const j = (i + 1) % m; I.push(a + i, b + i, b + j, a + i, b + j, a + j); } };
    const flat = (inset, y, up) => { const a = ring(inset, y, 0, up), c = P.length / 3; P.push(0, y, 0); N.push(0, up, 0); for (let i = 0; i < m; i++) { const j = (i + 1) % m; if (up > 0) I.push(c, a + j, a + i); else I.push(c, a + i, a + j); } };
    if (caps[0] != null) flat(rings[0][0], rings[0][1], caps[0]);
    let was = -1; for (const g of rings) { const at = ring(...g); if (was >= 0) join(was, at); was = at; }
    if (caps[1] != null) { const g = rings[rings.length - 1]; flat(g[0], g[1], caps[1]); }
    return {P: new Float32Array(P), N: new Float32Array(N), I: new Uint16Array(I)};
  }
  const arc = (inset, y, r, a0, a1, n = 4) => Array.from({length: n + 1}, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [inset + r - r * Math.cos(a), y + r * Math.sin(a), Math.cos(a), Math.sin(a)]; });   // a bevel whose round part starts inset in, about height y
  const plate = () => { const b = 0.013; return turned(HX, HZ, 0.052, [...arc(0, -HY + b, b, -90, 0), ...arc(0, HY - b, b, 0, 90)], [-1, 1]); };

  // the engraving as the shader wants it: which way its walls lean (r, g), where it is cut (b), and the metal's brushed grain (a)
  function engraved() {
    const W = 1024, D = 520, c = document.createElement('canvas'); c.width = W; c.height = D; const x = c.getContext('2d', {willReadFrequently: true}); x.fillStyle = '#000'; x.fillRect(0, 0, W, D); x.fillStyle = '#fff'; x.beginPath();
    for (const p of CUTS) { for (let i = 0; i < p.length; i += 2) { const u = (p[i] / 1e4 + 0.5) * W, v = (0.5 - p[i + 1] / 1e4 / (2 * HZ)) * D; if (i) x.lineTo(u, v); else x.moveTo(u, v); } x.closePath(); } x.fill('evenodd');
    const s = x.getImageData(0, 0, W, D).data, h = new Float32Array(W * D), g = new Float32Array(W * D); for (let i = 0; i < h.length; i++) h[i] = s[i * 4] / 255;
    for (let y = 1; y < D - 1; y++) for (let i = 1; i < W - 1; i++) { const k = y * W + i; g[k] = (h[k] * 4 + (h[k - 1] + h[k + 1] + h[k - W] + h[k + W]) * 2 + h[k - W - 1] + h[k - W + 1] + h[k + W - 1] + h[k + W + 1]) / 16; }
    const o = new Uint8Array(W * D * 4); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let y = 0; y < D; y++) { let v = 0, row = rnd() - 0.5; for (let i = 0; i < W; i++) { const k = y * W + i, e = i > 0 && i < W - 1, f = y > 0 && y < D - 1; v = v * 0.985 + (rnd() - 0.5) * 0.16;
      o[k * 4] = 128 + (e ? g[k + 1] - g[k - 1] : 0) * 120; o[k * 4 + 1] = 128 + (f ? g[k + W] - g[k - W] : 0) * 120; o[k * 4 + 2] = g[k] * 255; o[k * 4 + 3] = Math.max(0, Math.min(255, 128 + (v + row * 0.7) * 120)); } }
    c.width = c.height = 1; return {W, D, o};
  }
  // the number's letters: the game's number face (Exo, at its heaviest), one to a cell
  const CH = '0123456789+,', CELL = 128; let wide = {};
  function letters() {
    const c = document.createElement('canvas'); c.width = CELL * 6; c.height = CELL * 2; const x = c.getContext('2d'); x.font = `900 ${CELL * 0.72}px Exo, 'Barlow Condensed', sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    [...CH].forEach((s, i) => {                                // struck in rose gold, as your balance is (css/type.css: --rose): ink round it, its shaded edge, the metal, its lit face
      const a = (i % 6 + 0.5) * CELL, y = ((i / 6 | 0) + 0.8) * CELL, f = x.createLinearGradient(0, y - CELL * 0.52, 0, y); f.addColorStop(0, '#ffffff'); f.addColorStop(0.5, '#ffece1'); f.addColorStop(1, '#ffc9ae');
      wide[s] = x.measureText(s).width / CELL; x.strokeStyle = x.fillStyle = '#14080b'; x.lineWidth = CELL * 0.085; for (const d of [0, 0.03, 0.06]) x.strokeText(s, a, y + CELL * d);
      x.fillStyle = '#b4614a'; for (const d of [0.06, 0.045]) x.fillText(s, a, y + CELL * d); x.fillStyle = '#f2ac8b'; for (const d of [0.03, 0.015]) x.fillText(s, a, y + CELL * d); x.fillStyle = f; x.fillText(s, a, y);
    }); return c;
  }

  // ---------- the stage ----------
  let gl = null, cv = null, P = null, M = {}, ok = null, lost = false, V = null, W = 0, Hh = 0, D = 1, T = null, drawn = 0, fontDone = false;
  const MAXP = 128, MAXS = 400, rows = new Float32Array(MAXP * 12), bits = new Float32Array(MAXS * 12); let nb = 0;
  function prog(vs, fs) {
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); p['s' + t] = o; } gl.linkProgram(p); return p;
  }
  function check(p) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('falling credits: ' + (gl.getShaderInfoLog(p['s' + gl.VERTEX_SHADER]) || '') + (gl.getShaderInfoLog(p['s' + gl.FRAGMENT_SHADER]) || '') + (gl.getProgramInfoLog(p) || ''));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return {p, u};
  }
  const buf = (d, t = gl.ARRAY_BUFFER, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, use); return b; };
  function mesh(g, inst) {
    const m = {n: g.I.length, a: gl.createVertexArray(), bs: []}; gl.bindVertexArray(m.a);
    for (const [i, d] of [[0, g.P], [1, g.N]]) { m.bs.push(buf(d)); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0); } m.bs.push(buf(g.I, gl.ELEMENT_ARRAY_BUFFER));
    if (inst) { gl.bindBuffer(gl.ARRAY_BUFFER, inst); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(2 + i, 1); } }
    gl.bindVertexArray(null); return m;
  }
  function depths(w, h) {                                      // a picture of depths, to draw into and read from
    const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); const good = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!good) throw new Error('falling credits: no depth pictures here'); return {t, f, w, h};
  }
  function font() { const c = letters(); gl.bindTexture(gl.TEXTURE_2D, M.ab); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); c.width = c.height = 1; }
  let raw = null, par = null, wait = 0;
  function begin() {                                           // the canvas, and its shaders handed over to be compiled (which the phone does by itself, meanwhile)
    cv = document.createElement('canvas'); cv.className = 'ct-cv'; cv.width = cv.height = 1; cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance'}); if (!gl) return false;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; ok = null; gl = raw = null; });   // (it builds again the next time)
    par = gl.getExtension('KHR_parallel_shader_compile'); raw = [prog(PV, PF), prog(TV, TF), prog(DV, DF), prog(SV, SF), prog(LV, LF)]; return true;
  }
  function build() {
    if (!raw && !begin()) return false; const [a, b, c, d, e] = raw.map(check); raw = null; P = {plate: a, floor: b, deep: c, light: d, word: e};
    M = {rows: buf(rows, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), bits: buf(bits, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), quad: buf(new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5])), words: buf(new Float32Array(16 * 24), gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW)};
    M.plate = mesh(plate(), M.rows); M.lights = gl.createVertexArray(); gl.bindVertexArray(M.lights); gl.bindBuffer(gl.ARRAY_BUFFER, M.quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, M.bits); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(1 + i, 1); }
    M.ground = gl.createVertexArray(); gl.bindVertexArray(M.ground); gl.bindBuffer(gl.ARRAY_BUFFER, M.quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    M.wv = gl.createVertexArray(); gl.bindVertexArray(M.wv); gl.bindBuffer(gl.ARRAY_BUFFER, M.words); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    M.sh = depths(1024, 1024); M.ht = depths(512, 512);
    const e0 = engraved(); M.cut = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, M.cut); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, e0.W, e0.D, 0, gl.RGBA, gl.UNSIGNED_BYTE, e0.o); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    M.ab = gl.createTexture(); font(); fontDone = !document.fonts || document.fonts.check('900 40px Exo'); lost = false; if (gl.getError()) throw new Error('falling credits: WebGL error'); return true;
  }
  function prepare() { if (ok == null) { try { ok = build(); } catch (err) { console.warn(err); ok = false; } } return ok; }
  function warm() {                                            // prepare(), once the shaders are there, so nothing waits for them
    if (ok != null || wait) return; try { if (!raw && !begin()) { ok = false; return; } } catch (err) { ok = false; return; }
    const look = () => { wait = 0; if (ok != null || !raw) return; if (par && !raw.every(p => gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR))) { wait = setTimeout(look, 60); return; } prepare(); }; wait = setTimeout(look, 120);
  }
  if (window.LFGL && LFGL.spare) LFGL.spare(() => { if (!gl || cv.isConnected) return null; const g = gl; clearTimeout(wait); wait = 0; ok = null; lost = true; gl = raw = null; return g; });   // (none falling: its place for what is on the screen)
  function mount(host) { if (!prepare()) return false; W = 0; V = null; host.appendChild(cv); if (!fontDone) { font(); fontDone = true; } return true; }
  function unmount() { if (!cv) return; cv.remove(); cv.width = cv.height = 1; if (gl) { gl.viewport(0, 0, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); } nb = 0; }

  // a heap whose floor is a by b (half its width and depth), on this screen: the camera that sees it, and where things are
  let fine = 2;                                                // pixels drawn for each CSS px, at most; a phone that can't keep up gets fewer, from then on
  const ease = () => { if (fine > 1) fine -= 0.5; };
  function size(a, b) {
    const w = cv.parentNode.clientWidth || innerWidth, h = cv.parentNode.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, fine);
    if (w !== W || h !== Hh || d !== D) { W = w; Hh = h; D = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const px = Math.min(w * 0.93, 500, h * 0.62), far = 9 * a, f = px * (far - b * CS) / (2 * a), cy = h * (h / w > 1.5 ? 0.57 : 0.6);       // (the floor's near edge is nearly as wide as the screen: one that skids out stays in sight)
    V = {w, h, a, b, X: a + 0.5, Z: b + 0.5, far, f, cx: w / 2, cy, eye: [0, SN * far, CS * far], px: f / far, low: cy + f * b * SN / (far - b * CS)};   // low: where the floor's near edge is, CSS px down
    const c = cy + 90; V.top = Math.max(4.4, c * far / (f * CS + c * SN)); return V;                                          // (top: how high above the floor is out of sight)
  }
  const aim = {cx: 0, cy: 0};
  function see(S) {                                            // the camera's matrix for this frame
    const {w, h, f, far} = V, cx = aim.cx = V.cx + S.shake[0], cy = aim.cy = V.cy + S.shake[1], A = 2 * cx / w - 1, B = 1 - 2 * cy / h, n = far * 0.25, z = far * 2.2, c = (z + n) / (z - n), e = -2 * z * n / (z - n);
    // depth = far - y SN - z CS;  across = x;  up = y CS - z SN
    return new Float32Array([2 * f / w, 0, 0, 0, -SN * A, 2 * f / h * CS - SN * B, -SN * c, -SN, -CS * A, -2 * f / h * SN - CS * B, -CS * c, -CS, A * far, B * far, c * far + e, far]);
  }
  function at(x, y, z) { const d = V.far - y * SN - z * CS; return {x: aim.cx + V.f * x / d, y: aim.cy - V.f * (y * CS - z * SN) / d, k: V.f / d}; }   // where a spot is on the screen (CSS px), and how many of them a unit is there
  const back = (x, y, d) => { const X = (x - V.cx) * d / V.f, U = (V.cy - y) * d / V.f, n = V.far - d; return [X, U * CS + n * SN, n * CS - U * SN]; };   // the spot seen at (x, y) on the screen, d away from the camera
  const KIND = {glow: 0, star: 1, streak: 2};
  function put(kind, x, y, z, size, o = {}) {                  // size: in units; o: {c: [r, g, b], a, rot, w: its width against its height, dx, dy: CSS px}
    if (nb >= MAXS || !V) return; const p = at(x, y, z), i = nb++ * 12, s = size * p.k, c = o.c || [1, 1, 1]; bits.set([p.x + (o.dx || 0), p.y + (o.dy || 0), s * (o.w || 1), s, c[0], c[1], c[2], o.a == null ? 1 : o.a, KIND[kind], o.rot || 0, 0, 0], i);
  }
  const ortho = (r, u, d, hx, hy, hz, c) => new Float32Array([r[0] / hx, u[0] / hy, d[0] / hz, 0, r[1] / hx, u[1] / hy, d[1] / hz, 0, r[2] / hx, u[2] / hy, d[2] / hz, 0, -(r[0] * c[0] + r[1] * c[1] + r[2] * c[2]) / hx, -(u[0] * c[0] + u[1] * c[1] + u[2] * c[2]) / hy, -(d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / hz, 1]);
  function pose(S) {                                           // the plates' places, between the heap's last two steps
    let n = 0; const k = S.k; if (!S.heap) return 0;
    for (const B of S.heap.bodies) {
      if (!B.in || n >= MAXP) continue; const o = S.off && S.off[B.i], i = n * 12; let x, y, z, w, px, py, pz, m = 1;
      if (o) { if (!(o.s > 0)) continue; [x, y, z, w] = o.q; [px, py, pz] = o.p; m = o.s; } else {
        const a = B.q0, b = B.q, s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1, p = B.p0, q = B.p; x = a[0] + (b[0] * s - a[0]) * k; y = a[1] + (b[1] * s - a[1]) * k; z = a[2] + (b[2] * s - a[2]) * k; w = a[3] + (b[3] * s - a[3]) * k;
        px = p[0] + (q[0] - p[0]) * k; py = p[1] + (q[1] - p[1]) * k; pz = p[2] + (q[2] - p[2]) * k;
      }
      const l = 1 / Math.hypot(x, y, z, w); x *= l; y *= l; z *= l; w *= l; n++;
      rows[i] = m * (1 - 2 * (y * y + z * z)); rows[i + 1] = m * 2 * (x * y - z * w); rows[i + 2] = m * 2 * (x * z + y * w); rows[i + 3] = px; rows[i + 4] = m * 2 * (x * y + z * w); rows[i + 5] = m * (1 - 2 * (x * x + z * z)); rows[i + 6] = m * 2 * (y * z - x * w); rows[i + 7] = py;
      rows[i + 8] = m * 2 * (x * z - y * w); rows[i + 9] = m * 2 * (y * z + x * w); rows[i + 10] = m * (1 - 2 * (x * x + y * y)); rows[i + 11] = pz;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, M.rows); gl.bufferSubData(gl.ARRAY_BUFFER, 0, rows, 0, Math.max(12, n * 12)); return n;
  }
  function word(S) {                                           // the number, under the heap
    const t = S.text, size = Math.min(84, Math.max(52, V.h * 0.085)) * S.pop, adv = [...t].map(c => (wide[c] || 0.5) * size), w = adv.reduce((a, b) => a + b, 0), y = Math.min(V.h - 70, V.low + 34) + S.shake[1], v = []; let x = V.cx - w / 2;
    [...t].forEach((c, i) => { const k = CH.indexOf(c), m = x + adv[i] / 2, z = size / 2, u0 = (k % 6) / 6, v0 = (k / 6 | 0) / 2, u1 = u0 + 1 / 6, v1 = v0 + 0.5; x += adv[i]; if (k >= 0) v.push(m - z, y + z, u0, v1, m + z, y + z, u1, v1, m - z, y - z, u0, v0, m - z, y - z, u0, v0, m + z, y + z, u1, v1, m + z, y - z, u1, v0); });
    return new Float32Array(v.slice(0, 16 * 24));
  }
  const tex = (u, i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, i); };
  function draw(S) {
    if (!gl || lost || !V) return false; S = Object.assign({}, STATE, S); const n = pose(S), {X, Z} = V, HI = 2.6, LO = -0.05, inst = () => gl.drawElementsInstanced(gl.TRIANGLES, M.plate.n, gl.UNSIGNED_SHORT, 0, n);
    // the light's view, and the one from straight above
    const L = [-0.4, 0.88, 0.26], l = Math.hypot(...L), ld = L.map(v => -v / l), lr = [ld[2], 0, -ld[0]], q = Math.hypot(lr[0], lr[2]); lr[0] /= q; lr[2] /= q; const lu = [ld[1] * lr[2] - ld[2] * lr[1], ld[2] * lr[0] - ld[0] * lr[2], ld[0] * lr[1] - ld[1] * lr[0]], span = Math.hypot(X, Z) * 1.02;
    const LP = ortho(lr, lu, ld, span, span, span + 1.6, [0, 0.35, 0]), TP = ortho([1, 0, 0], [0, 0, -1], [0, -1, 0], X, Z, (HI - LO) / 2, [0, (HI + LO) / 2, 0]);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.useProgram(P.deep.p); gl.bindVertexArray(M.plate.a);
    for (const [t, m] of [[M.sh, LP], [M.ht, TP]]) { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(P.deep.u.uVP, false, m); if (n) inst(); }
    const VP = see(S); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const heap = (p, soft) => { gl.uniformMatrix4fv(p.u.uLP, false, LP); gl.uniform1f(p.u.uSoft, soft); gl.uniform4f(p.u.uTop, 1 / X, 1 / Z, HI, HI - LO); tex(p.u.uSh, 0, M.sh.t); tex(p.u.uHt, 1, M.ht.t); };
    const plates = (vp, up, mir) => { if (!n) return; gl.useProgram(P.plate.p); gl.uniformMatrix4fv(P.plate.u.uVP, false, vp); gl.uniform3f(P.plate.u.uEye, V.eye[0], V.eye[1] * up, V.eye[2]); gl.uniform1f(P.plate.u.uMir, mir); gl.uniform1f(P.plate.u.uSweep, S.sweep); heap(P.plate, 5); tex(P.plate.u.uCut, 2, M.cut); gl.bindVertexArray(M.plate.a); inst(); };
    // what lies on the floor, upside down in it; then the floor's own light and shadows over that
    if (S.floor > 0.01) {
      const up = new Float32Array(VP); for (let i = 4; i < 8; i++) up[i] = -up[i]; plates(up, -1, 0.34 * S.floor); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.useProgram(P.floor.p); gl.uniformMatrix4fv(P.floor.u.uVP, false, VP); gl.uniform2f(P.floor.u.uSpan, X * 1.12, Z * 1.25); gl.uniform1f(P.floor.u.uLit, S.floor); heap(P.floor, 16);
      const rings = new Float32Array(24); S.rings.slice(-6).forEach((g, i) => rings.set(g, i * 4)); gl.uniform4fv(P.floor.u['uRing[0]'], rings); gl.bindVertexArray(M.ground); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    }
    plates(VP, 1, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    if (nb) { gl.useProgram(P.light.p); gl.uniform2f(P.light.u.uView, W, Hh); gl.bindVertexArray(M.lights); gl.bindBuffer(gl.ARRAY_BUFFER, M.bits); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bits, 0, nb * 12); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb); }
    if (S.text && S.a > 0.01) { const w = word(S); gl.useProgram(P.word.p); gl.uniform2f(P.word.u.uView, W, Hh); gl.uniform1f(P.word.u.uA, S.a); tex(P.word.u.uAb, 0, M.ab); gl.bindVertexArray(M.wv); gl.bindBuffer(gl.ARRAY_BUFFER, M.words); gl.bufferSubData(gl.ARRAY_BUFFER, 0, w); gl.drawArrays(gl.TRIANGLES, 0, w.length / 4); }
    gl.bindVertexArray(null); gl.disable(gl.BLEND); nb = 0; drawn++; return true;
  }
  return {STATE, prepare, warm, mount, unmount, size, ease, get fine() { return fine; }, put, at, back, draw, get ready() { return ok === true; }, get failed() { return ok === false; }, get canvas() { return cv; }, get view() { return V; }, get lost() { return lost; },
    possible: (() => { try { return typeof WebGL2RenderingContext !== 'undefined'; } catch (err) { return false; } })(),
    info: () => ({ok, lost, drawn, w: cv ? cv.width : 0, h: cv ? cv.height : 0, err: gl ? gl.getError() : null}), gl: () => gl};
})());
