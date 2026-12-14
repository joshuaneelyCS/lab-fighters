// The light past the lab's doors, rendered (one WebGL shader, nothing drawn): when FIGHT is pressed the doors open on a gold
// light that pours out with smoke rolling round it, the camera rushes through into that light, and the search for an
// opponent goes on in the battlefield beyond them: a vast, misty, dark place lit by one gold beacon on the horizon, its
// light reaching through banks of fog drifting past the camera, two searchlights sweeping the mist, embers rising, the
// beacon's light swelling like a heartbeat, the wet floor shining under it. Found: the beacon flares and the gold fills
// the screen. The owner's ask (2026-12-14): "really satisfying gold color shining out with light", "realistic, kind of
// mystic smoke coming out of it, like you're entering into this mystic battlefield", the search "HD visuals, lighting,
// excitement" and "I don't want you to draw anything".
// One canvas, compiled ahead of time (init, in an idle moment) so the press doesn't wait for it; it is moved into the
// search screen (js/ui/match.js) for as long as that is up. js/ui/launch.js drives the door part (door()), arrive() starts
// the battlefield out of the light, found() flares it. Without WebGL, ok is false and the screens fall back to CSS light.
LFUI.add('mystic', (() => {
  const U = LFUI;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 uRes;      // the screen in CSS px
uniform float uScale;   // canvas px per CSS px
uniform float uT;       // the scene's clock, seconds
uniform vec4 uDoor;     // the doorway on screen, CSS px: left, top, right, bottom
uniform float uOpen;    // how far the doors have slid apart, 0..1
uniform float uSmoke;   // how far the smoke has rolled out of the doorway, 0..1
uniform float uFlood;   // the gold light filling the screen, 0..1
uniform float uWorld;   // the battlefield showing, 0..1
uniform float uTravel;  // how far the camera has come into it
uniform float uBurst;   // an opponent found: the beacon flaring, 0..1
uniform vec4 uBot;      // your robot on screen (it stands in front of the doors): an ellipse, centre and radii, CSS px
const vec3 GOLD = vec3(1., .66, .23), HOT = vec3(1., .88, .6), EMBER = vec3(1., .48, .13);
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), u.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), u.x), u.y);
}
const mat2 RT = mat2(1.6, 1.2, -1.2, 1.6);
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * vn(p); p = RT * p + 17.1; a *= .5; } return v / .97; }
float fb3(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 3; i++) { v += a * vn(p); p = RT * p + 17.1; a *= .5; } return v / .875; }
float ss(float a, float b, float x) { return smoothstep(a, b, x); }
vec3 aces(vec3 x) { return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }

// ---- the doors: their light, and the smoke pouring out round it (premultiplied, over the home painting) ----
vec4 doorway(vec2 p) {
  float w = max(uDoor.z - uDoor.x, 1.), hq = (uDoor.w - uDoor.y) / w, t = uT;
  vec2 q = (p - vec2((uDoor.x + uDoor.z) * .5, uDoor.w)) / w;       // door widths from the foot of the doorway, y down
  vec2 L = vec2(0., -hq * .45);                                      // the light's heart, in the opening
  vec2 bd = abs(q - vec2(0., -hq * .5)) - vec2(max(uOpen, .015) * .5, hq * .5);
  float box = length(max(bd, 0.)) + min(max(bd.x, bd.y), 0.);       // how far outside the opening (door widths)
  float lit = ss(0., .06, uOpen) * (.5 + .5 * uOpen);
  // the light: a tight bloom round the opening, a wide soft halo, rays streaming out of it
  vec2 lv = q - L;
  float dl = length(lv * vec2(1., .7));
  vec2 dir = lv / max(length(lv), 1e-4);
  float rays = pow(fb3(dir * 3.2 + vec2(t * .12, -t * .09)), 1.7) * 1.7;   // (noise round a circle: no seam anywhere)
  float glow = exp(-max(box, 0.) * 9.) * lit, halo = exp(-max(box, 0.) * 1.8) * lit;
  float out_ = ss(-.02, .04, box);                                   // the opening itself is the doors' own light (under this)
  vec3 light = (GOLD * halo * .26 + mix(GOLD, HOT, .45) * glow * .55) * mix(.1, 1., out_) + GOLD * rays * exp(-max(box, 0.) * 1.2) * lit * .3;
  // the smoke: noise warped by noise, its billows swelling outward as it rolls out along the floor and up round the frame
  vec2 c = q - vec2(0., -hq * .32);
  vec2 a = c / (.6 + uSmoke * 1.5);
  vec2 wq = vec2(fb3(a * 1.7 + vec2(0., t * .5)), fb3(a * 1.7 + vec2(5.2, -t * .42)));
  vec2 b = a * 2.5 + wq * 2.4 + vec2(t * .06, -t * .3);
  float n = fbm(b);
  float reach = mix(.35, 3.4, uSmoke);
  float rad = length(c / vec2(1.25, .8 + hq * .25));
  float env = (1. - ss(reach * .2, reach, rad)) * ss(0., .12, uSmoke);
  float dens = ss(.27, .8, n) * env;
  dens *= .55 + .45 * ss(.2, .72, fb3(b * 2.2 - t * .25));           // finer wisps eating into it
  // lit from the opening behind it: a step toward the light says whether a billow faces it or lies in its own shadow
  float n2 = fbm(b - dir * .26);
  float face = clamp(.5 + (n - n2) * 4.5, 0., 1.);
  float near = exp(-dl * 1.7) * lit;
  float body = 1. - exp(-dens * 3.);
  float thin = body * (1. - body) * 4.;                               // thin smoke glows with the light behind it; thick hides it
  vec3 shade = mix(vec3(.26, .22, .32), vec3(.62, .56, .68), face);   // pale lilac silver, darker in its own shadow
  vec3 smoke = shade * (.5 + .5 * (1. - near)) + GOLD * near * (.45 + 1.4 * thin + .7 * face) + HOT * near * near * thin * .8;
  vec2 be = uBot.z > 0. ? (p - uBot.xy) / uBot.zw : vec2(9.);       // the robot is nearer than all of it
  float bot = 1. - ss(.78, 1.04, length(be));
  body *= 1. - .95 * bot;
  smoke /= max(1., max(smoke.r, max(smoke.g, smoke.b)));            // (bright smoke stays gold: no channel clipped to lemon)
  vec3 col = light * (1. - body * .6) * (1. - .55 * bot) + smoke * body * .74;
  return vec4(col, body * .74);
}

// ---- the battlefield (opaque) ----
vec3 world(vec2 p) {
  float t = uT;
  vec2 s = (p - vec2(.5 * uRes.x, .47 * uRes.y)) / uRes.y;           // from the horizon's middle, in screen heights, y down
  vec2 B = vec2(0., -.035);                                           // the beacon, on the horizon
  float ph0 = fract(t / 1.6);
  float beat = exp(-ph0 * 4.) * (1. - exp(-ph0 * 40.));               // its heartbeat: a quick swell, a slow fade
  float I = .85 + .55 * beat + 2.8 * uBurst;
  vec2 rv = (s - B) * vec2(1., 1.6);
  float rb = length(rv);
  vec2 rd = rv / max(rb, 1e-4);
  float wu = (rb - ph0 * 1.5) * 6.;
  float wave = exp(-wu * wu) * (1. - ph0);                            // each beat's light rolling out through the mist
  // the void: near black up high, a little warmth down at the horizon, and high thin cloud lit from below near the beacon
  vec3 col = mix(vec3(.03, .018, .05), vec3(.004, .004, .016), ss(0., .5, -s.y));
  if (s.y < .02) {
    float cl = fbm(vec2(s.x * 1.6, s.y * 4.2) / (.25 - s.y * .9) + vec2(t * .012 + uTravel * .03, 0.));
    float cd = ss(.48, .85, cl) * ss(-.62, -.08, s.y) * (1. - ss(-.08, .01, s.y));
    vec3 cc = mix(vec3(.03, .025, .08), GOLD * .7, exp(-length((s - B) * vec2(.7, 1.4)) * 2.8) * I);
    col = mix(col, cc, cd * .55);
  }
  col += GOLD * exp(-abs(s.y + .035) * 16.) * exp(-abs(s.x) * 1.6) * .3 * I;   // the light laid along the horizon
  float fogS = 0.;
  if (s.y > 0.) {                                                     // the floor: dark wet stone mirroring the light, mist lying on it
    float z = .085 / (s.y + .003);
    vec2 g = vec2(s.x * z, z + uTravel);
    float far = ss(5., 16., z);                                      // (far off, its detail would shimmer: it evens out)
    float st = mix(fb3(g * vec2(1.3, .55)), .5, far);
    float wet = .35 + .65 * ss(.4, .62, fb3(g * vec2(.5, .3) + 7.3));  // puddles mirror it best
    vec3 gc = vec3(.012, .011, .022) * (.4 + 1.4 * st);
    float fres = .3 + .7 * exp(-s.y * 4.);
    float rip = (fb3(g * vec2(2.2, 4.) + vec2(0., t * .3)) - .5) * (1. - far);   // ripples shake the mirror image sideways
    vec2 m = vec2(s.x * (1. + 1.8 * s.y) + rip * .05 * s.y, (-s.y + 2. * B.y) * .38);   // the beacon mirrored, stretched down
    vec2 mv = (m - B) * vec2(1., 1.6);
    float mb = length(mv);
    float mrays = pow(fb3(mv / max(mb, 1e-4) * 3.6 + vec2(t * .1, -t * .08)), 2.6) * 2.6;
    vec3 refl = GOLD * exp(-mb * 7.) * 1.1 + HOT * exp(-mb * 24.) * .9 + GOLD * exp(-mb * 2.4) * (.2 + .14 * mrays);
    gc += refl * I * wet * fres * 1.3;
    // mist lying on the floor, rolling slowly, lit gold toward the beacon's path and indigo away from it
    float gm = mix(ss(.4, .85, fbm(g * vec2(.45, .22) + vec2(t * .05, t * .02))), .3, far) * (1. - exp(-z * .9));
    vec3 mc = mix(vec3(.035, .03, .08), GOLD * .55, exp(-abs(s.x) * (2.5 + 6. * s.y)) * I) + GOLD * wave * .5;
    gc = mix(gc, mc, gm * .55);
    fogS += gm * .6;
    col = mix(gc, col, 1. - exp(-z * .22));                          // far off, the floor fades into the haze
  }
  // banks of fog: sheets at their own depths, drifting toward the camera and past it (the nearer, the faster they slide)
  float fr = fract(uTravel), base = floor(uTravel);
  for (int k = 0; k < 5; k++) {
    float fk = float(k), d = (fk + 1. - fr) * 1.05, id = base + fk;
    vec2 w = s * d * 1.6 + vec2(h21(vec2(id, 1.7)), h21(vec2(id, 9.2))) * 50.;
    w.x += t * .05 * (mod(id, 2.) * 2. - 1.);
    float hang = exp(-max(0., -s.y * d - .02) * 2.6);               // it hangs low over the floor
    float floorZ = s.y > 0. ? .085 / (s.y + .003) : 1e3;          // the floor in front of this sheet hides it
    float m = hang * ss(0., .8, d) * (1. - ss(3.9, 5.2, d)) * ss(d * .45, d * 1.6, floorZ);
    if (m < .004) continue;                                         // (none of this sheet here: skip its noise)
    vec2 wp = vec2(fb3(w * .7 + t * .04), fb3(w * .7 - t * .05 + 4.4));
    vec2 v = w + wp * 1.7;
    float n = fbm(v);
    float dens = ss(.42, .86, n) * m;
    if (dens < .002) continue;
    float n2 = fbm(v - rd * .28);
    float face = clamp(.5 + (n - n2) * 3.6, 0., 1.);
    float ph = exp(-rb * 3.6) * I + wave * .9;                       // light scattered toward us: most round the beacon
    float thin = 4. * dens * (1. - dens);
    vec3 fc = mix(vec3(.016, .016, .055), vec3(.07, .055, .15), face);   // indigo in its own shadow, gold where the light reaches
    fc += GOLD * ph * (.15 + 1.25 * face + .9 * thin) + HOT * ph * ph * face * .5;
    col = mix(col, fc, dens * .62);
    fogS += dens;
  }
  // the beacon itself, through the haze, and rays of its light streaming out through the fog
  float rays = pow(fb3(rd * 3.6 + vec2(t * .1, -t * .08)), 2.6) * 2.6;   // (noise round a circle: no seam)
  col += GOLD * rays * exp(-rb * 1.9) * (.02 + .36 * min(fogS, 1.3)) * I;
  col += GOLD * exp(-rb * 3.5) * .2 * I + GOLD * exp(-rb * 12.) * .8 * I + HOT * exp(-rb * 45.) * 1.6 * I;
  col += mix(GOLD, HOT, .4) * exp(-abs(s.y - B.y) * 150.) * exp(-abs(s.x) * 3.2) * .5 * I;   // a lens's streak across it
  // two searchlights sweeping the mist from below the edges of the screen
  for (int i = 0; i < 2; i++) {
    float sd = float(i) * 2. - 1.;
    vec2 O = vec2(sd * .72, .6);
    float an = .38 + .34 * sin(t * (.45 + .08 * float(i)) + float(i) * 2.4);
    vec2 dir = vec2(-sd * sin(an), -cos(an));
    vec2 v = s - O;
    float al = dot(v, dir), pe = abs(v.x * dir.y - v.y * dir.x), wd = .006 + al * .05;
    float beam = exp(-pe * pe / (wd * wd)) * ss(.05, .3, al) * exp(-al * .7);
    float hz = .5 + .5 * fb3(vec2(al * 6. - t * .6, pe * 30.));        // dust in the beam
    col += mix(GOLD, HOT, .55) * beam * hz * (.22 + .8 * min(fogS, 1.3)) * (1. + uBurst);
  }
  // embers rising toward the light: far ones small and sharp, near ones big and out of focus
  for (int l = 0; l < 3; l++) {
    float fl = float(l), sc = 4. + fl * 5.5, sp = .075 - fl * .018;
    vec2 g = s * sc + vec2(t * .06 * (fl - 1.), t * sp * sc);
    vec2 id = floor(g), f = fract(g) - .5;
    float hh = h21(id + fl * 31.7);
    vec2 o = (vec2(h21(id + 5.3), h21(id + 9.1)) - .5) * .36;
    o.x += .07 * sin(t * (.6 + hh) + hh * 40.);
    float r = l == 0 ? .11 : mix(.07, .04, fl - 1.), d2 = dot(f - o, f - o) / (r * r);
    float e = l == 0 ? exp(-d2 * 1.2) * .16 : exp(-d2 * 1.4);
    float tw = .5 + .5 * sin(t * (2. + 5. * hh) + hh * 60.);
    col += mix(EMBER, GOLD, hh) * e * step(.6, hh) * tw * (l == 0 ? 1. : 1.8) * (.7 + .3 * I);
  }
  float vg = length((p / uRes - .5) * vec2(1., .9));
  col *= 1. - .55 * ss(.3, .9, vg);
  col *= 1.05;                                                        // tone-mapped on its brightness, so the gold stays gold
  float Lc = dot(col, vec3(.2126, .7152, .0722));
  vec3 keep = col * (aces(vec3(Lc)).x / max(Lc, 1e-4));
  col = mix(aces(col), keep / max(1., max(keep.r, max(keep.g, keep.b))), .5 * (1. - ss(.45, 1.4, Lc)));   // (the brightest still goes white-hot)
  float lum = dot(col, vec3(.3, .55, .15));                           // graded: the shadows cool indigo, the light gold
  return mix(col * vec3(.7, .78, 1.35) + vec3(.004, .004, .014), col, ss(.0, .3, lum));
}

vec3 flood(vec2 p) {                                                  // the gold light filling everything
  float r = length((p - uRes * .5) / uRes.y);
  return mix(vec3(1., .97, .88), vec3(1., .83, .5), ss(.05, .9, r));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uScale - gl_FragCoord.y) / uScale;
  vec4 o = vec4(0.);
  if (uWorld > 0.) o = vec4(world(p) * uWorld, uWorld);
  if (uOpen > 0. || uSmoke > 0.) { vec4 d = doorway(p); o = d + o * (1. - d.a); }
  if (uFlood > 0.) o = mix(o, vec4(flood(p), 1.), uFlood);
  o.rgb += (h21(gl_FragCoord.xy + fract(uT * 7.) * 97.) - .5) * (2. / 255.) * o.a;   // dithered: no banding in the dark
  gl_FragColor = o;
}`;
  let cv = null, gl = null, L = null, ok = null, raf = 0, last = 0, held = null, live = false;
  let doorFn = null, arriveAt = -1, foundAt = -1, flood0 = 1, rush = 1, k = 1, frames = 0, gaps = [];
  const S = {t: 0, door: [0, 0, 0, 0], bot: [0, 0, 0, 0], open: 0, smoke: 0, flood: 0, world: 0, travel: 0, burst: 0};
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  let kMax = 1;                         // lowered for good once a phone has had to step down, so the next search starts there

  function setup() {
    if (ok !== null) return ok;
    ok = false;
    try {
      cv = document.createElement('canvas'); cv.className = 'mm-gl'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance'});
      if (!gl) return false;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      L = {};
      for (const u of ['uRes', 'uScale', 'uT', 'uDoor', 'uOpen', 'uSmoke', 'uFlood', 'uWorld', 'uTravel', 'uBurst', 'uBot']) L[u] = gl.getUniformLocation(pr, u);
      gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; stop(); });
      ok = true;
    } catch (err) { console.warn('mystic:', err.message || err); ok = false; }
    return ok;
  }
  function init() {                     // compiled and drawn once in an idle moment, so the first press doesn't wait for the shader
    (window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => {
      if (U.reduce() || !setup()) return;
      cv.width = cv.height = 8; gl.viewport(0, 0, 8, 8);
      Object.assign(S, {open: 0.5, smoke: 0.5, world: 1, flood: 0.5}); draw(); gl.finish();
      Object.assign(S, {open: 0, smoke: 0, world: 0, flood: 0});
    }, {timeout: 3000});
  }
  function fit() {                      // up to 1.5 canvas px per CSS px (the light and the mist are soft), fewer if frames run slow
    const W = innerWidth, H = innerHeight, w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h);
  }
  function draw() {
    const W = innerWidth, H = innerHeight;
    gl.uniform2f(L.uRes, W, H); gl.uniform1f(L.uScale, cv.width / W); gl.uniform1f(L.uT, S.t);
    gl.uniform4f(L.uDoor, ...S.door); gl.uniform1f(L.uOpen, S.open); gl.uniform1f(L.uSmoke, S.smoke);
    gl.uniform1f(L.uFlood, S.flood); gl.uniform1f(L.uWorld, S.world); gl.uniform1f(L.uTravel, S.travel); gl.uniform1f(L.uBurst, S.burst); gl.uniform4f(L.uBot, ...S.bot);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function step(now) {                  // the state for this moment, from whoever drives it
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    if (held == null) S.t += dt;
    if (doorFn) {
      const d = doorFn(now); if (!d) return;
      S.door = d.door; S.bot = d.bot || [0, 0, 0, 0]; S.open = d.open; S.smoke = d.smoke; S.flood = d.flood; S.world = 0;
    } else if (arriveAt >= 0) {
      const e = (now - arriveAt) / 1000;
      S.world = 1; S.open = S.smoke = 0; S.bot = [0, 0, 0, 0];
      S.flood = flood0 * (1 - clamp(e / 0.95)) ** 2.2;
      S.travel += dt * (0.14 + rush * 2.4 * Math.exp(-e * 2.6));   // still rushing in from the doorway, slowing to a drift
      if (foundAt >= 0) {
        const f = (now - foundAt) / 1000;
        S.burst = clamp(f / 0.3); S.flood = Math.max(S.flood, clamp((f - 0.16) / 0.34) ** 1.6); S.travel += dt * 1.6 * S.burst;
      }
    }
  }
  function frame(now) {
    raf = 0; if (!live || !ok) return;
    const gap = last ? now - last : 16;
    step(now); fit(); draw();
    if (++frames > 30 && k > 0.6) {   // a phone that can't keep up: fewer pixels (judged on a second of frames at a time)
      gaps.push(gap); if (gaps.length >= 45) { gaps.sort((a, b) => a - b); if (gaps[22] > 21) { k = Math.max(0.6, k * 0.8); kMax = k / Math.min(1.5, devicePixelRatio || 1); } gaps = []; }
    }
    raf = requestAnimationFrame(frame);
  }
  function mount(parent, before) {      // into the search screen; false: no WebGL here
    if (!setup()) return false;
    parent.insertBefore(cv, before || null);
    doorFn = null; arriveAt = foundAt = -1; held = null; frames = 0; gaps = [];
    k = Math.min(1.5, devicePixelRatio || 1) * kMax;
    Object.assign(S, {t: Math.random() * 40, door: [0, 0, 0, 0], bot: [0, 0, 0, 0], open: 0, smoke: 0, flood: 0, world: 0, travel: Math.random() * 10, burst: 0});
    live = true; last = performance.now(); fit(); draw();
    if (!raf) raf = requestAnimationFrame(frame);
    return true;
  }
  function stop() { live = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function unmount() { stop(); doorFn = null; arriveAt = foundAt = -1; if (cv && cv.parentNode) cv.remove(); }
  return {
    init, mount, unmount,
    door(fn) { doorFn = fn; if (!fn) Object.assign(S, {open: 0, smoke: 0, flood: 0}); },   // fn(now) → {door: [l, t, r, b] on screen, bot, open, smoke, flood} each frame (js/ui/launch.js)
    arrive(o = {}) { doorFn = null; arriveAt = performance.now(); flood0 = o.flood == null ? 1 : o.flood; rush = o.rush == null ? 1 : o.rush; S.world = 1; },
    found() { if (foundAt < 0) foundAt = performance.now(); },
    // for the tests and stills: hold the scene's clock (and so its drift) at t seconds, and draw now
    hold(t) { held = t; if (t != null) S.t = t; if (live && ok) { step(performance.now()); fit(); draw(); } },
    get ok() { return setup(); },
    get live() { return live; },
    get owner() { return cv && live ? cv.parentNode : null; },   // the screen it is in
    state: () => ({ok, live, k, w: cv ? cv.width : 0, h: cv ? cv.height : 0, ...S, door: S.door.slice(), mode: doorFn ? 'door' : arriveAt >= 0 ? 'world' : 'idle'})
  };
})());
