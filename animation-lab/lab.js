// The animation lab (animation-lab/index.html): plays the game's own clips on the game's own rig, shows what is going on inside the
// body (skeleton, pivots, axes, limits, the simplified body, balance, the arcs its hands draw), lets you take hold of any joint, and
// says what is wrong with a pose or a clip. ANIMATION_GUIDE.md has how to use it. Everything it knows comes from LFRig, LFAnim and
// LFEdit; nothing here changes the game.
//   window.LAB: {state, go(id, t), edit(pose), pose(), solved(), drag(handle, to), select(joint), show, view(name), checks()} for the console and the tests
(() => {
  const R = LFRig, A = LFAnim, E = LFEdit, V = LFAvatar, {sub, add, sc, dot, cross, len, nrm, qr, qa, qm, cl} = R.M, D2R = Math.PI / 180, PI = Math.PI, $ = id => document.getElementById(id);
  const make = (tag, o = {}, ...kids) => { const e = document.createElement(tag); for (const k in o) if (k === 'on') for (const n in o.on) e.addEventListener(n, o.on[n]); else if (k in e && k !== 'list') e[k] = o[k]; else e.setAttribute(k, o[k]); e.append(...kids); return e; };
  const L = {id: 'flex', t: 0, speed: 1, playing: true, loop: true, mirror: false, pose: null, from: '', sel: 'foreR', tab: 'show', view: 'free', skin: 'classic', keys: [], draft: false, undo: [], trans: null,
    cam: {az: 0.35, el: 0.08, h: 72, at: [0, 0, 24]}, show: {mesh: 'solid', skeleton: true, axes: false, limits: true, proxies: false, balance: false, trails: false, handles: true, follow: true, floor: true}};
  const store = { get: () => { try { return JSON.parse(localStorage.getItem('lf-animation-lab') || '{}'); } catch (e) { return {}; } }, set: o => { try { localStorage.setItem('lf-animation-lab', JSON.stringify(Object.assign(store.get(), o))); } catch (e) {} } };
  const saved = () => store.get().poses || {};
  let say = 0; const tell = s => { $('say').textContent = s; clearTimeout(say); say = setTimeout(() => { $('say').textContent = ''; }, 2600); };

  // ---------- what pose it is in now ----------
  const DRAFT = 'draft';                                  // the clip being made on the Keys tab
  const clipId = () => L.draft ? DRAFT : L.id, def = () => A.get(clipId()), span = () => def() ? def().len : 1;
  const raw = () => L.trans ? L.trans.p.pose || A.sample(L.id, L.t) : L.pose || A.sample(clipId(), L.t, {mirror: L.mirror});
  let P = null, S = null, ISS = [];                         // this frame's pose, the skeleton in it, and what is wrong with it
  function refresh() { P = R.full(raw()); delete P.fx; S = R.solve(P); }
  function edit(p, note) {                                  // the pose in hand: from now on it is yours to change, the clip waits
    if (!L.pose) { L.from = L.trans ? 'a blend' : `${clipId()} at ${L.t.toFixed(2)} s`; L.playing = false; L.trans = null; }
    if (note !== false) { L.undo.push(L.pose); if (L.undo.length > 60) L.undo.shift(); }
    L.pose = R.full(p); refresh(); ui();
  }
  function go(id, t = 0) { if (!A.has(id)) return; L.draft = id === DRAFT; if (!L.draft) L.id = id; L.t = t; L.pose = null; L.undo = []; L.trans = null; AUD = null; refresh(); ui(); location.replace('#' + id); }
  let AUD = null; const audits = {};                        // what LFAnim.audit says of the clip shown, and of every clip (worked out while idle)
  const audit = id => audits[id] || (audits[id] = A.audit(id));

  // ---------- cameras ----------
  const VIEWS = {free: null, front: [0, 0.03], back: [PI, 0.05], left: [PI / 2, 0.03], right: [-PI / 2, 0.03], top: [0, 1.5], low: [0.3, -0.22], match: [PI, 1.1], four: null};
  const mid = () => L.show.follow ? [P.x, P.y, 24 + 0.6 * P.z] : [0, 0, 24];
  function cams() {                                         // [{rect, cam, name}]: one picture, or four at once
    const orb = (az, el, h = L.cam.h) => V.orbit(L.view === 'free' || L.view === 'four' ? add(mid(), sub(L.cam.at, [0, 0, 24])) : mid(), h, az, cl(el, -1.5, 1.5), 24);
    if (L.view === 'four') return [['front', 0, 0.03, [0, 0, 0.5, 0.5]], ['left', PI / 2, 0.03, [0.5, 0, 0.5, 0.5]], ['top', 0, 1.5, [0, 0.5, 0.5, 0.5]], ['free', L.cam.az, L.cam.el, [0.5, 0.5, 0.5, 0.5]]].map(([name, az, el, rect]) => ({name, rect, cam: orb(az, el)}));
    const v = VIEWS[L.view]; return [{name: L.view, rect: [0, 0, 1, 1], cam: v ? orb(v[0], v[1]) : orb(L.cam.az, L.cam.el)}];
  }

  // ---------- the picture ----------
  const over = $('over'), ctx = over.getContext('2d'), stage = V.stage($('gl')), gl = stage ? stage.cv : $('gl');   // (the robot is drawn on a canvas of its own, in #gl's place: js/core/gl.js)
  let C = [], W = 0, H = 0;
  function draw() {
    const b = over.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = b.width; H = b.height; if (!W || !H) return;
    if (over.width !== Math.round(W * dpr) || over.height !== Math.round(H * dpr)) { over.width = Math.round(W * dpr); over.height = Math.round(H * dpr); }
    C = cams(); const m = L.show.mesh; gl.style.opacity = m === 'ghost' ? 0.38 : 1; gl.style.visibility = m === 'off' ? 'hidden' : 'visible';
    if (stage && stage.live && m !== 'off') stage.draw({views: C.map(c => { const [x, y, w, h] = c.rect; return {rect: c.rect, mask: C.length > 1 ? [[x, y], [x + w, y], [x + w, y + h], [x, y + h]] : null, cam: c.cam, figs: [{pose: P, suit: V.suit(L.skin), rim: [0.22, 0.28, 0.36]}]}; })});
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (const c of C) { ctx.save(); const [x, y, w, h] = c.rect; ctx.beginPath(); ctx.rect(x * W, y * H, w * W, h * H); ctx.clip(); overlay(c); ctx.restore(); if (C.length > 1) { ctx.strokeStyle = '#0006'; ctx.strokeRect(x * W, y * H, w * W, h * H); ctx.fillStyle = '#fff9'; ctx.font = '11px system-ui'; ctx.fillText(c.name, x * W + 8, y * H + h * H - 8); } }
  }
  const px = (c, p) => V.project(c.cam, c.rect, W, H, p), scale = (c, d) => H * c.rect[3] / (2 * Math.tan(c.cam.fov * PI / 360) * d);   // a point on screen; how many px a unit is at that depth
  const stroke = (c, pts, col, w = 1.5, close) => { ctx.beginPath(); pts.forEach((p, i) => { const q = px(c, p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  const dot2 = (c, p, r, fill, line) => { const q = px(c, p); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.stroke(); } };
  const AX = [['b', '#ff7a7a'], ['s', '#7dff8a'], ['t', '#7ab8ff']], HIDE = /^(shoulder|hip|cuff)[LR]$/, TIP = {head: 'crown', toeL: 'toe', toeR: 'toe'};
  const colour = n => /L$/.test(n) ? '#ffcf4d' : /R$/.test(n) ? '#4dd2ff' : '#ffffff';
  function overlay(c) {
    const s = L.show;
    if (s.floor) { const g = 12, o = [Math.round(P.x / g) * g, Math.round(P.y / g) * g]; for (let i = -3; i <= 3; i++) { stroke(c, [[o[0] + i * g, o[1] - 3 * g, 0], [o[0] + i * g, o[1] + 3 * g, 0]], '#ffffff14', 1); stroke(c, [[o[0] - 3 * g, o[1] + i * g, 0], [o[0] + 3 * g, o[1] + i * g, 0]], '#ffffff14', 1); } }
    if (s.trails && !L.trans) trails(c);
    if (s.proxies) proxies(c);
    if (s.balance) weight(c);
    if (s.skeleton) {
      for (const j of R.JOINTS) if (j.p >= 0 && !HIDE.test(j.name)) { let a = j.p; stroke(c, [S.x[a], S.x[j.i]], '#000a', 4.5); stroke(c, [S.x[a], S.x[j.i]], colour(j.name), 2.2); }
      const end = (n, p) => { stroke(c, [S.x[R.IX[n]], p], '#000a', 4.5); stroke(c, [S.x[R.IX[n]], p], colour(n), 2.2); };
      end('head', R.place(S, 'head', R.AT.crown)); for (const sd of ['L', 'R']) { end('toe' + sd, R.place(S, 'toe' + sd, R.AT[sd].toe)); end('foot' + sd, R.place(S, 'foot' + sd, R.AT[sd].heel)); end('thumb' + sd, R.place(S, 'thumb' + sd, R.FINGERS[sd].thumbTip)); }
      for (const j of R.JOINTS) if (!HIDE.test(j.name)) dot2(c, S.x[j.i], j.name === L.sel ? 5.5 : 3.2, j.name === L.sel ? '#ff4dd2' : '#11151c', colour(j.name));
    }
    if (s.axes) for (const j of R.JOINTS) if (!HIDE.test(j.name)) axesOf(c, j, 2.4);
    if (L.sel) { const j = R.JOINTS[R.IX[L.sel]]; if (j) { if (s.limits) limits(c, j); axesOf(c, j, 4.5); dot2(c, S.x[j.i], 5.5, '#ff4dd2', '#fff'); } }
    if (s.handles) for (const h of E.HANDLES) if (!h.only || h.joint === L.sel) { const p = h.at(S), hot = h.id === hover || h.id === (grab && grab.h.id); if (h.only) stroke(c, [S.hand[h.joint.slice(-1)].at, p], h.id[0] === 'k' ? '#ffcf4d' : '#4dffb8', 1.5); if (h.id === 'look') stroke(c, [R.place(S, 'head', R.HEAD.c), p], '#ffffff66', 1); dot2(c, p, hot ? 9 : 6.5, h.ik ? '#4dffb855' : '#ffffff33', hot ? '#fff' : h.ik ? '#4dffb8' : '#ffffffaa'); if (hot) { const q = px(c, p); ctx.font = '12px system-ui'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000b'; ctx.lineWidth = 3; ctx.strokeText(h.label, q[0] + 13, q[1] + 4); ctx.fillText(h.label, q[0] + 13, q[1] + 4); } }
  }
  function axesOf(c, j, l) { for (const [k, col] of AX) stroke(c, [S.x[j.i], add(S.x[j.i], sc(qr(S.q[j.i], j.axes[k]), l))], col, 2); }
  // a joint's room: for each way it turns, the arc it may move through (from its parent's point of view), with where it is now
  function limits(c, j) {
    const ang = E.angles(S)[j.name], lim = j.limits; if (!lim || j.p < 0 && j.name !== 'pelvis') return;
    const q0 = j.p < 0 ? S.rq : S.q[j.p], at = S.x[j.i], r = 6.5, rest = nrm(sub(j.name === 'head' ? R.AT.crown : nextOf(j), j.at)), arc = (axis, [lo, hi], now, col) => {
      const way = a => add(at, sc(qr(q0, qr(qa(axis, a), rest)), r)), pts = []; for (let i = 0; i <= 24; i++) pts.push(way(lo + (hi - lo) * i / 24));
      const q = px(c, at); ctx.beginPath(); ctx.moveTo(q[0], q[1]); for (const p of pts) { const w = px(c, p); ctx.lineTo(w[0], w[1]); } ctx.closePath(); ctx.fillStyle = col + '2e'; ctx.fill(); stroke(c, pts, col, 1.5);
      const over = now < lo - 0.03 || now > hi + 0.03; stroke(c, [at, way(now)], over ? '#ff4d4d' : '#fff', 2.5);
    };
    if (lim.bend) arc(j.axes.b, lim.bend, ang.bend * D2R, '#ff7a7a'); if (lim.side) arc(j.axes.s, lim.side, ang.side * D2R, '#7dff8a');
    if (lim.up) arc(j.axes.b, lim.up, ang.bend * D2R, '#ff7a7a'); if (lim.fwd) arc(j.axes.s, lim.fwd, ang.side * D2R, '#7dff8a');
    if (lim.twist) {                                        // a twist: a dial round the bone
      const ax = qr(S.q[j.i], j.axes.t), u0 = qr(S.q[j.i], qr(qa(j.axes.t, -ang.twist * D2R), j.axes.b)), m = add(at, sc(ax, 2)), p = a => add(m, sc(qr(qa(ax, a), u0), 4)), pts = []; for (let i = 0; i <= 24; i++) pts.push(p(lim.twist[0] + (lim.twist[1] - lim.twist[0]) * i / 24));
      stroke(c, pts, '#7ab8ff', 1.5); stroke(c, [m, p(ang.twist * D2R)], '#7ab8ff', 2.5);
    }
  }
  const nextOf = j => { const k = R.JOINTS.find(x => x.p === j.i && len(sub(x.at, j.at)) > 0.5), sd = j.side ? (j.side > 0 ? 'L' : 'R') : ''; return /^(hand|cuff)/.test(j.name) ? R.AT[sd].grip : /^foot/.test(j.name) ? R.AT[sd].toe : /^toe/.test(j.name) ? R.AT[sd].toe : /^clav/.test(j.name) ? R.AT[sd].shoulder : /^(shoulder)/.test(j.name) ? R.AT[sd].elbow : /^hip/.test(j.name) ? R.AT[sd].knee : k ? k.at : add(j.at, sc(j.axes.t, 3)); };
  function proxies(c) {                                     // the simplified body: each capsule's outline, red where two sit in each other
    const bad = new Set(R.overlaps(S).flatMap(o => [o.a, o.b]));
    for (const [name, [j, a, b, r]] of Object.entries(R.PROXIES)) {
      const p = px(c, R.place(S, j, a)), q = px(c, R.place(S, j, b)), ra = r * scale(c, p[2]), rb = r * scale(c, q[2]), d = Math.hypot(q[0] - p[0], q[1] - p[1]), an = Math.atan2(q[1] - p[1], q[0] - p[0]), col = bad.has(name) ? '#ff4d4d' : '#4dffb8';
      ctx.beginPath(); if (d < 1) ctx.arc(p[0], p[1], ra, 0, 7); else { ctx.arc(p[0], p[1], ra, an + PI / 2, an - PI / 2); ctx.arc(q[0], q[1], rb, an - PI / 2, an + PI / 2); ctx.closePath(); }
      ctx.fillStyle = col + (bad.has(name) ? '44' : '16'); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.stroke();
    }
  }
  function weight(c) {                                      // its weight, the spot on the floor under it, and the soles that hold it
    const B = R.balance(S), ok = B.off < 0.01, col = ok ? '#4dffb8' : B.off > 1.5 ? '#ff4d4d' : '#ffc24d', f = [B.at[0], B.at[1], 0];
    for (const sd of ['L', 'R']) stroke(c, ['heel', 'toe'].map(n => { const p = R.place(S, 'foot' + sd, R.AT[sd][n]); return [p[0], p[1], 0.1]; }), S.foot[sd].planted > 0.5 ? '#4dffb8' : '#ffffff55', 6);
    stroke(c, [B.at, f], col, 1.5); dot2(c, B.at, 5, col, '#000'); dot2(c, f, 5, null, col);
  }
  let TR = {k: ''};
  function trails(c) {                                      // the arcs its hands, head and hips draw, a third of a second back and on (a dot every 1/60 s)
    const key = clipId() + L.t.toFixed(3) + L.mirror + !!L.pose; if (TR.k !== key) { TR = {k: key, on: []}; if (!L.pose) for (let i = -20; i <= 20; i++) { const t = L.t + i / 60; if (t < 0 || !def().loop && t > span()) continue; const T = R.solve(A.sample(clipId(), t, {mirror: L.mirror})); TR.on.push([i, T.hand.L.at, T.hand.R.at, R.place(T, 'head', R.HEAD.c), T.x[0]]); } }
    [1, 2, 3, 4].forEach(n => { const col = ['', '#ffcf4d', '#4dd2ff', '#ffffff', '#ff8a4d'][n]; stroke(c, TR.on.map(r => r[n]), col + '88', 1.5); for (const r of TR.on) dot2(c, r[n], r[0] ? 1.7 : 4, r[0] < 0 ? col + '88' : col); });
  }

  // ---------- taking hold of things ----------
  let hover = '', grab = null;
  const viewAt = (x, y) => C.find(c => x >= c.rect[0] * W && x <= (c.rect[0] + c.rect[2]) * W && y >= c.rect[1] * H && y <= (c.rect[1] + c.rect[3]) * H) || C[0];
  const near = (c, x, y) => { let best = null; if (L.show.handles) for (const h of E.HANDLES) { if (h.only && h.joint !== L.sel) continue; const q = px(c, h.at(S)), d = Math.hypot(q[0] - x, q[1] - y); if (d < (h.only ? 12 : 15) && (!best || d < best.d)) best = {h, d}; } return best && best.h; };
  const nearJoint = (c, x, y) => { let best = null; if (L.show.skeleton) for (const j of R.JOINTS) { if (HIDE.test(j.name)) continue; const q = px(c, S.x[j.i]), d = Math.hypot(q[0] - x, q[1] - y); if (d < 9 && (!best || d < best.d)) best = {n: j.name, d}; } return best && best.n; };
  const basis = cam => { const f = nrm(sub(cam.at, cam.eye)), r = nrm(cross(f, Math.abs(f[2]) > 0.999 ? [0, 1, 0] : [0, 0, 1])); return {f, r, u: cross(r, f)}; };
  over.addEventListener('pointerdown', e => {
    if (!S) return; const x = e.offsetX, y = e.offsetY, c = viewAt(x, y), h = near(c, x, y), j = h ? null : nearJoint(c, x, y); over.setPointerCapture(e.pointerId); over.classList.add('drag');
    if (h) { select(h.joint); if (L.tab === 'show') tab('joint'); const p = h.at(S); grab = {h, c, x, y, p, from: R.full(P), d: px(c, p)[2]}; edit(P); return; }
    if (j) { select(j); if (L.tab === 'show') tab('joint'); }
    grab = {h: {id: ''}, c, x, y, cam: {...L.cam, at: L.cam.at.slice()}, pan: e.shiftKey || e.button === 1 || e.button === 2};
  });
  over.addEventListener('pointermove', e => {
    const x = e.offsetX, y = e.offsetY; if (!S) return;
    if (!grab) { const h = near(viewAt(x, y), x, y), id = h ? h.id : ''; if (id !== hover) { hover = id; over.classList.toggle('hot', !!id); } return; }
    const dx = x - grab.x, dy = y - grab.y, B = basis(grab.c.cam);
    if (grab.p) { const k = 1 / scale(grab.c, grab.d), to = e.shiftKey ? add(grab.p, sc(B.f, -dy * k)) : add(grab.p, add(sc(B.r, dx * k), sc(B.u, -dy * k))); edit(grab.h.drag(grab.from, to), false); return; }   // (Shift: toward you and away)
    if (grab.pan) { const k = 1 / scale(grab.c, len(sub(grab.c.cam.at, grab.c.cam.eye))); L.cam.at = add(grab.cam.at, add(sc(B.r, -dx * k), sc(B.u, dy * k))); }
    else { if (L.view !== 'free' && L.view !== 'four') { const v = VIEWS[L.view]; L.cam.az = grab.cam.az = v[0]; L.cam.el = grab.cam.el = v[1]; L.view = 'free'; ui(); } L.cam.az = grab.cam.az - dx * 0.008; L.cam.el = cl(grab.cam.el + dy * 0.008, -1.5, 1.5); }
  });
  const drop = () => { grab = null; over.classList.remove('drag'); }; over.addEventListener('pointerup', drop); over.addEventListener('pointercancel', drop); over.addEventListener('contextmenu', e => e.preventDefault());
  over.addEventListener('wheel', e => { e.preventDefault(); L.cam.h = cl(L.cam.h * Math.exp(e.deltaY * 0.0012), 12, 260); }, {passive: false});
  function select(n) { L.sel = n; uiJoint(); }

  // ---------- the timeline: keys, jumps, events, blows, and what is wrong where ----------
  const line = $('line'), lx = line.getContext('2d'), KIND = {limit: '#ffc24d', reach: '#ff9a4d', clip: '#ff6b6b', floor: '#ff6b6b', balance: '#b58cff', slide: '#ff6bd5', pop: '#ff4d4d', nan: '#ff0000'};
  const X0 = 8, tx = t => X0 + t / Math.max(0.01, span()) * (line.clientWidth - 2 * X0);
  function drawLine() {
    const w = line.clientWidth, h = line.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), d = def(); if (!w || !d) return; if (line.width !== Math.round(w * dpr)) { line.width = Math.round(w * dpr); line.height = Math.round(h * dpr); }
    lx.setTransform(dpr, 0, 0, dpr, 0, 0); lx.clearRect(0, 0, w, h); lx.font = '10px system-ui'; lx.textBaseline = 'top';
    const len = span(), st = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(s => s / len * w > 46) || 10; lx.fillStyle = '#8d99ab'; lx.strokeStyle = '#2a3340'; lx.beginPath(); for (let t = 0; t <= len + 1e-6; t += st) { lx.moveTo(tx(t) + 0.5, 0); lx.lineTo(tx(t) + 0.5, h); lx.fillText(+t.toFixed(2) + '', tx(t) + 3, 2); } lx.stroke();
    if (d.from) { lx.fillStyle = '#4dd2ff22'; lx.fillRect(tx(d.from), 0, tx(len) - tx(d.from), 14); }   // (the part that comes round again)
    for (const [a, l] of d.jumps || []) { lx.fillStyle = '#4dffb833'; lx.fillRect(tx(a), 16, tx(a + l) - tx(a), 14); lx.fillStyle = '#4dffb8'; lx.fillText('jump', tx(a) + 3, 18); }
    const dia = (t, y, col) => { const x = tx(t); lx.fillStyle = col; lx.beginPath(); lx.moveTo(x, y - 5); lx.lineTo(x + 5, y); lx.lineTo(x, y + 5); lx.lineTo(x - 5, y); lx.fill(); };
    for (const k of d.k || []) dia(k.t, 23, '#ffcf4d'); for (const T of d.tr || []) for (const k of T.k) dia(k.t, 23, '#ffcf4d88');
    for (const v of d.ev || []) { lx.fillStyle = '#4dd2ff'; lx.fillRect(tx(v.t) - 1, 32, 2, 12); if (span() < 9) lx.fillText(v.id || v.kind, tx(v.t) + 3, 33); } for (const t of d.hits || []) { lx.fillStyle = '#ff8a4d'; lx.fillRect(tx(t) - 1, 32, 2, 12); }
    if (AUD) for (const i of AUD.issues) { const a = Math.min(i.from, len), b = Math.max(a, Math.min(i.until || i.from, len)); lx.fillStyle = KIND[i.kind] || '#fff'; lx.fillRect(tx(a), 48, Math.max(3, tx(b) - tx(a)), 8); }
    if (!L.pose && !L.trans) { const x = tx(shown()); lx.fillStyle = '#fff'; lx.fillRect(x - 1, 0, 2, h); }
  }
  const shown = () => { const d = def(), f = d.from || 0; return L.t < d.len || !d.loop ? Math.min(L.t, d.len) : f + (L.t - f) % (d.len - f); };
  const scrub = e => { L.pose = null; L.trans = null; L.playing = false; L.t = cl((e.offsetX - X0) / (line.clientWidth - 2 * X0), 0, 1) * span(); refresh(); ui(); };
  line.addEventListener('pointerdown', e => { line.setPointerCapture(e.pointerId); scrub(e); line.onpointermove = scrub; }); line.addEventListener('pointerup', () => { line.onpointermove = null; });

  // ---------- the panels ----------
  function tab(n) { L.tab = n; for (const b of document.querySelectorAll('[data-tab]')) b.classList.toggle('on', b.dataset.tab === n); for (const s of ['show', 'joint', 'pose', 'keys', 'check']) $('t-' + s).hidden = s !== n; ui(); }
  for (const b of document.querySelectorAll('[data-tab]')) b.onclick = () => tab(b.dataset.tab);
  const GROUPS = [['Standing', 'stand'], ['Versus', 'versus'], ['Celebrations', 'celebrate'], ['Defeat', 'lose'], ['Casts', 'cast'], ['Match', 'match'], ['Moving', 'move'], ['Club', 'club'], ['Films', 'film']];
  function uiClips() {
    const box = $('clips'), q = $('find').value.trim().toLowerCase(), done = new Set(); box.textContent = '';
    for (const [name, tag] of GROUPS.concat([['Others', null]])) {
      const cs = A.list().filter(c => c.id !== DRAFT && !done.has(c.id) && (tag === null || c.tags.includes(tag)) && (!q || (c.id + c.name).toLowerCase().includes(q))); if (!cs.length) continue; box.append(make('h2', {textContent: name}));
      for (const c of cs) { done.add(c.id); const n = audits[c.id] && audits[c.id].issues.length; box.append(make('button', {className: 'item' + (c.id === L.id && !L.draft ? ' sel' : ''), on: {click: () => { L.playing = true; go(c.id); }}}, c.name, make('i', {textContent: n == null ? '' : n ? n : '✓', className: n ? 'bad' : 'ok', title: n ? n + ' things to look at' : 'clean'}))); }
    }
  }
  $('find').oninput = uiClips;
  function uiShow() {
    const box = $('t-show'); box.textContent = ''; const s = L.show, chk = (k, label, key) => make('label', {className: 'chk'}, make('input', {type: 'checkbox', checked: s[k], id: 'sh-' + k, on: {change: e => { s[k] = e.target.checked; }}}), make('b', {textContent: label}), make('kbd', {textContent: key || ''}));
    box.append(make('h2', {textContent: 'Camera'}), make('div', {className: 'btns'}, ...Object.keys(VIEWS).map(v => make('button', {textContent: v, 'data-view': v, className: L.view === v ? 'on' : '', on: {click: () => { L.view = v; uiShow(); }}}))),
      make('h2', {textContent: 'Body'}), make('div', {className: 'btns'}, ...[['solid', 'Solid'], ['ghost', 'See-through'], ['off', 'Off']].map(([k, n]) => make('button', {textContent: n, 'data-mesh': k, className: s.mesh === k ? 'on' : '', on: {click: () => { s.mesh = k; uiShow(); }}}))),
      make('h2', {textContent: 'Suit'}), make('select', {style: 'width:100%', id: 'skin', on: {change: e => { L.skin = e.target.value; }}}, ...((window.LF_CONFIG && LF_CONFIG.skins) || []).map(k => make('option', {value: k.id, textContent: k.name || k.id, selected: k.id === L.skin}))),
      make('h2', {textContent: 'Show'}), chk('skeleton', 'Skeleton', 'S'), chk('axes', 'Pivots and axes', 'A'), chk('limits', 'Limits of the joint picked', 'L'), chk('proxies', 'Simplified body', 'B'), chk('balance', 'Weight and soles', 'W'), chk('trails', 'Arcs of the hands, head, hips', 'T'), chk('handles', 'Handles', 'H'), chk('floor', 'Floor'), chk('follow', 'Camera follows it', 'F'),
      make('p', {className: 'hint', textContent: 'Drag a handle to pose it (Shift: toward you or away). Drag empty space to turn the camera, Shift-drag to move it, scroll to zoom. Space plays, arrows step a frame, Z undoes.'}));
  }
  const PICK = ['head', 'neck', 'chest', 'spine', 'pelvis', ...['clav', 'upper', 'fore', 'hand', 'fing', 'index', 'thumb', 'thigh', 'shin', 'foot', 'toe'].flatMap(n => [n + 'L', n + 'R'])];
  const WORD = {clav: 'shoulder blade', upper: 'shoulder', fore: 'elbow', hand: 'wrist', fing: 'fingers', index: 'index', thumb: 'thumb', thigh: 'hip', shin: 'knee', foot: 'ankle', toe: 'toes', pelvis: 'hips'}, named = n => { const sd = /[LR]$/.test(n) ? n.slice(-1) : '', b = sd ? n.slice(0, -1) : n; return (sd ? (sd === 'L' ? 'left ' : 'right ') : '') + (WORD[b] || b); };
  let rows = [];
  function uiJoint() {
    if (L.tab !== 'joint') return; const box = $('t-joint'), j = R.JOINTS[R.IX[L.sel]]; box.textContent = ''; rows = [];
    box.append(make('h3', {textContent: named(L.sel)}), make('div', {className: 'hint', textContent: `${j.name}, on ${j.parent || 'the ground'} · pivot ${j.at.map(v => v.toFixed(1)).join(', ')}`}));
    const ax = make('div', {className: 'axes'}); for (const [c, n, k] of [['ab', 'bend', 'b'], ['as', 'side', 's'], ['at', 'twist', 't']]) { const v = make('b', {}); rows.push({v, k: n}); ax.append(make('b', {className: c, textContent: n}), make('b', {className: 'hint', textContent: `axis ${j.axes[k].map(v => v.toFixed(2)).join(' ')}`}), v); } box.append(ax);
    for (const d of E.dofs(L.sel)) {
      const st = d.unit ? 1 : 0.05, sl = make('input', {type: 'range', min: d.range[0], max: d.range[1], step: d.unit ? 0.5 : 0.01, 'aria-label': d.label}), nu = make('input', {type: 'number', step: st, 'aria-label': d.label}), el = make('div', {className: 'dof', 'data-dof': d.label}, make('span', {textContent: d.label + (d.unit || '')}), nu, sl), set = v => { if (isFinite(v)) edit(d.set(P, +v), !dragging); };
      let dragging = false; sl.addEventListener('pointerdown', () => { dragging = true; L.undo.push(L.pose); }); sl.addEventListener('pointerup', () => { dragging = false; }); sl.oninput = () => set(sl.value); nu.onchange = () => set(nu.value); rows.push({d, sl, nu, el}); box.append(el);
    }
    const list = make('div', {className: 'tree'}); for (const n of PICK) list.append(make('button', {className: 'item' + (n === L.sel ? ' sel' : ''), 'data-joint': n, textContent: named(n), on: {click: () => select(n)}})); box.append(make('h2', {textContent: 'Joints'}), list); tick();
  }
  function tick() {                                         // the numbers beside the sliders, following the pose
    if (L.tab !== 'joint' || !S) return; const ang = E.angles(S)[L.sel];
    for (const r of rows) if (r.v) r.v.textContent = Math.round(ang[r.k]) + 0 + '°'; else { const v = r.d.get(P), [a, b] = r.d.range; if (document.activeElement !== r.nu) r.nu.value = v.toFixed(r.d.unit ? 1 : 2); r.sl.value = v; r.el.classList.toggle('edge', v <= a + (b - a) * 0.005 - (a >= 0 ? 1e9 : 0) || v >= b - (b - a) * 0.005); }
  }
  const evalSpec = s => A.pose((0, eval)('(' + s.trim().replace(/;$/, '') + ')'));   // (a developer's own page: what is pasted is a pose as it stands in a clip, or a saved one's numbers)
  function uiPose() {
    const box = $('t-pose'), keep = box.querySelector('textarea'), name = make('input', {placeholder: 'Name', id: 'poseName'}); box.textContent = '';
    box.append(make('div', {className: 'row'}, name, make('button', {textContent: 'Save', id: 'poseSave', on: {click: () => { const n = name.value.trim() || 'pose ' + (Object.keys(saved()).length + 1); store.set({poses: Object.assign(saved(), {[n]: A.only(P, ['root', 'lower', 'upper', 'visor'])})}); tell('Saved ' + n); uiPose(); }}})));
    for (const [n, p] of Object.entries(saved())) box.append(make('div', {className: 'row'}, make('button', {className: 'item', textContent: n, 'data-pose': n, on: {click: () => edit(p)}}), make('button', {textContent: '✕', title: 'Delete ' + n, on: {click: () => { const o = saved(); delete o[n]; store.set({poses: o}); uiPose(); }}})));
    box.append(make('h2', {textContent: 'Start from'}), make('div', {className: 'btns'}, ...Object.keys(A.POSES).map(n => make('button', {textContent: n, on: {click: () => edit(A.pose(n))}}))), make('h2', {textContent: 'Hands'}));
    for (const [k, sd] of [['left', 'L'], ['right', 'R']]) { const pick = (o, f) => make('select', {'aria-label': `${k} ${f}`, on: {change: e => { if (e.target.value) edit(A.pose([{[k]: f === 'spot' ? e.target.value : {hand: e.target.value}}], f === 'spot' ? P : E.bakeWrist(P, sd))); e.target.value = ''; }}}, make('option', {value: '', textContent: `${k}: ${f}`}), ...Object.keys(o).map(n => make('option', {value: n, textContent: n}))); box.append(make('div', {className: 'row'}, pick(A.SPOTS, 'spot'), pick(A.HANDS, 'shape'))); }
    const ta = make('textarea', {id: 'poseText', spellcheck: false, value: keep && document.activeElement === keep ? keep.value : E.code(P)});
    box.append(make('div', {className: 'btns'}, make('button', {textContent: 'Mirror it', on: {click: () => edit(A.mirror(P))}}), make('button', {textContent: 'Undo', id: 'undo', disabled: !L.undo.length, on: {click: undo}})), make('h2', {textContent: 'As text'}), ta,
      make('div', {className: 'btns'}, make('button', {textContent: 'Copy', on: {click: () => copy(E.code(P))}}), make('button', {textContent: 'Use this text', id: 'poseUse', on: {click: () => { try { edit(evalSpec(ta.value)); tell('Posed'); } catch (e) { tell('Not a pose: ' + e.message); } }}}),
        make('button', {textContent: 'Save file', on: {click: () => file('poses.json', JSON.stringify(saved(), null, 1))}}), make('button', {textContent: 'Load file', on: {click: () => load(t => { store.set({poses: Object.assign(saved(), JSON.parse(t))}); uiPose(); })}})));
  }
  const copy = s => { const done = () => tell('Copied'); if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(done, () => old()); else old(); function old() { const t = make('textarea', {value: s}); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); done(); } };
  const file = (n, s) => { const a = make('a', {href: URL.createObjectURL(new Blob([s], {type: 'application/json'})), download: n}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const load = f => { const i = make('input', {type: 'file', accept: '.json,application/json'}); i.onchange = () => i.files[0] && i.files[0].text().then(f).catch(e => tell(e.message)); i.click(); };
  function undo() { if (!L.undo.length) return; const p = L.undo.pop(); if (p) { L.pose = p; } else L.pose = null; refresh(); ui(); }

  // a clip made of poses: each at its time, with how to ease into it; it plays as any other clip, and comes out as text for js/moves.js
  const EASES = ['io', 'out', 'in', 'soft', 'back', 'settle', 'wind', 'snap', 'flow', 'lin', 'hold'];
  const draftText = () => `clip('newmove', {name: 'New move', tags: ['celebrate'], len: ${L.len || (L.keys.length ? +(L.keys[L.keys.length - 1].t + 0.4).toFixed(2) : 1)}, base: 'rest',\n  keys: [\n${L.keys.map(k => `    [${k.t}, ${E.code(k.p)}, '${k.e}']`).join(',\n')}\n  ]});`;
  function build() { L.keys.sort((a, b) => a.t - b.t); store.set({keys: L.keys}); if (!L.keys.length) { if (L.draft) go(L.id); return; } A.clip(DRAFT, {name: 'Draft', tags: [], base: 'rest', len: L.keys[L.keys.length - 1].t + 0.4, loop: L.keys.length > 1 && L.keysLoop, keys: L.keys.map(k => [k.t, k.p, k.e])}); delete audits[DRAFT]; AUD = null; }
  function uiKeys() {
    const box = $('t-keys'); box.textContent = '';
    box.append(make('div', {className: 'btns'}, make('button', {id: 'keyAdd', textContent: 'Add this pose', on: {click: () => { const last = L.keys[L.keys.length - 1]; L.keys.push({t: last ? +(last.t + 0.3).toFixed(2) : 0, p: R.full(P), e: 'io'}); build(); uiKeys(); tell('Key added'); }}}), make('button', {id: 'keyPlay', textContent: 'Play it', disabled: L.keys.length < 2, on: {click: () => { build(); L.playing = true; go(DRAFT); }}}), make('button', {textContent: 'Copy as a clip', disabled: !L.keys.length, on: {click: () => copy(draftText())}})));
    L.keys.forEach((k, i) => box.append(make('div', {className: 'key'}, make('input', {type: 'number', step: 0.05, min: 0, value: k.t, 'aria-label': 'seconds', on: {change: e => { k.t = Math.max(0, +e.target.value || 0); build(); uiKeys(); }}}), make('select', {'aria-label': 'ease into it', on: {change: e => { k.e = e.target.value; build(); }}}, ...EASES.map(x => make('option', {value: x, textContent: x, selected: x === k.e}))),
      make('button', {textContent: 'Pose it', title: 'Take this pose in hand', on: {click: () => { edit(k.p); L.key = i; }}}), make('button', {textContent: 'Set', title: 'Make this key the pose shown', on: {click: () => { k.p = R.full(P); build(); tell('Key set'); }}}), make('button', {textContent: '✕', title: 'Remove', on: {click: () => { L.keys.splice(i, 1); build(); uiKeys(); }}}))));
    if (L.keys.length) box.append(make('h2', {textContent: 'For js/moves.js'}), make('textarea', {readOnly: true, id: 'draftText', value: draftText(), style: 'height:170px'}));
    else box.append(make('p', {className: 'hint', textContent: 'Pose the robot, add the pose as a key, pose it again, add the next. Then play it.'}));
  }
  function uiCheck() {
    if (L.tab !== 'check') return; const box = $('t-check'); box.textContent = ''; if (!L.pose && !L.trans) AUD = audit(clipId());
    const row = (i, f) => make('button', {className: 'iss' + (/clip|floor|pop|nan/.test(i.kind) ? ' bad' : ''), on: {click: f}}, make('b', {textContent: i.kind}), make('span', {textContent: i.says})), jointOf = p => ({body: 'pelvis', hips: 'pelvis', helmet: 'head', torso: 'chest', belly: 'spine', neck: 'neck'}[p] || ({hand: 'hand', fore: 'fore', forearm: 'fore', arm: 'upper', upper: 'upper', shoulder: 'upper', elbow: 'fore', wrist: 'hand', foot: 'foot', boot: 'foot', shin: 'shin', thigh: 'thigh', hip: 'thigh', ball: 'foot'}[p.replace(/[LR]$/, '')] || '') + (/[LR]$/.test(p) ? p.slice(-1) : ''));
    const pick = p => { const n = jointOf(p); if (R.IX[n] != null) L.sel = n; };
    box.append(make('h2', {textContent: 'This pose'}), ...(ISS.length ? ISS.map(i => row(i, () => { pick(i.part); tab('joint'); })) : [make('div', {className: 'hint', textContent: 'Nothing wrong'})]));
    if (AUD) box.append(make('h2', {textContent: `All of ${clipId()}`}), ...(AUD.issues.length ? AUD.issues.map(i => row(Object.assign({}, i, {says: `${i.t} s: ${i.says}`}), () => { pick(i.part); L.playing = false; L.pose = null; L.t = i.t; refresh(); ui(); })) : [make('div', {className: 'hint', textContent: 'Clean all the way through'})]), make('p', {className: 'hint', textContent: `Feet slid ${AUD.slide.L.toFixed(1)} and ${AUD.slide.R.toFixed(1)}; fastest part ${AUD.fastest} units a second.`}));
  }
  function ui() {
    $('play').textContent = L.playing && !L.pose ? 'Pause' : 'Play'; $('loop').classList.toggle('on', L.loop); $('mirror').classList.toggle('on', L.mirror); for (const b of $('speeds').children) b.classList.toggle('on', +b.dataset.s === L.speed);
    ({show: uiShow, joint: () => { const el = document.activeElement; if (el && el.closest && el.closest('#t-joint .dof')) tick(); else if (!rows.length || rows.sel !== L.sel) { uiJoint(); rows.sel = L.sel; } else tick(); }, pose: () => { if (!grab) uiPose(); }, keys: () => { if (!grab) uiKeys(); }, check: () => { lint(); uiCheck(); }})[L.tab]();
    for (const b of $('clips').querySelectorAll('.item')) b.classList.remove('sel'); const i = A.list().findIndex(c => c.id === L.id); if (i >= 0 && !L.draft) { const b = [...$('clips').querySelectorAll('.item')].find(b => b.firstChild.textContent === A.get(L.id).name); if (b) b.classList.add('sel'); }
  }
  function lint() { ISS = R.check(P); const w = $('warn'); w.textContent = ''; if (!ISS.length) return; for (const i of ISS.slice(0, 6)) w.append(make('div', {className: /clip|floor|reach/.test(i.kind) ? 'bad' : '', textContent: `⚠ ${i.says}`})); if (ISS.length > 6) w.append(make('div', {textContent: `and ${ISS.length - 6} more`})); }

  // ---------- the bar ----------
  for (const s of [1, 0.5, 0.25, 0.1]) $('speeds').append(make('button', {textContent: s === 1 ? '1×' : s + '×', 'data-s': s, on: {click: () => { L.speed = s; ui(); }}}));
  const toggle = () => { if (L.pose) { L.pose = null; L.undo = []; L.playing = true; } else { L.playing = !L.playing; if (L.playing && !L.loop && L.t >= span()) L.t = 0; } refresh(); ui(); }, stepBy = n => { L.pose = null; L.trans = null; L.playing = false; L.t = Math.max(0, L.t + n / 60); refresh(); ui(); };
  $('play').onclick = toggle; $('back1').onclick = () => stepBy(-1); $('fwd1').onclick = () => stepBy(1); $('loop').onclick = () => { L.loop = !L.loop; ui(); }; $('mirror').onclick = () => { if (L.pose) edit(A.mirror(P)); else { L.mirror = !L.mirror; refresh(); } ui(); };
  $('into').append(...A.list().map(c => make('option', {value: c.id, textContent: c.name, selected: c.id === 'idle'})));
  $('go').onclick = () => { const p = A.player(), was = L.id; p.play(was, {at: L.t}); p.update(1 / 60); L.trans = {p, to: $('into').value, at: 0.4, t: 0}; L.pose = null; L.playing = true; ui(); };   // the clip as it is, then 0.4 s on blended into another, as a game plays them
  addEventListener('keydown', e => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range' && e.target.type !== 'checkbox' || e.metaKey || e.ctrlKey) return; const k = e.key.toLowerCase(), sh = {s: 'skeleton', a: 'axes', l: 'limits', b: 'proxies', w: 'balance', t: 'trails', h: 'handles', f: 'follow'}[k];
    if (k === ' ') { e.preventDefault(); toggle(); } else if (k === 'arrowleft' || k === 'arrowright') { if (e.target.type === 'range') return; stepBy((k === 'arrowleft' ? -1 : 1) * (e.shiftKey ? 10 : 1)); } else if (k === 'z') undo(); else if (sh) { L.show[sh] = !L.show[sh]; ui(); }
  });

  // ---------- every frame ----------
  let last = 0, slow = 0, ms = 0, lit = [];
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000 || 0); last = now;
    if (L.trans) { const T = L.trans, d = dt * L.speed; T.t += d; if (!T.gone && T.t >= T.at) { T.gone = true; T.p.play(T.to, {fade: +$('fade').value || 0}); } T.p.update(d); if (T.t > T.at + 2.5) { L.trans = null; L.t = 0; L.id = T.to; ui(); } }
    else if (L.playing && !L.pose) { const a = L.t; L.t += dt * L.speed; const d = def(); if (!d.loop && L.t > d.len + 0.35) { if (L.loop) L.t = 0; else { L.t = d.len; L.playing = false; ui(); } } for (const v of A.events(clipId(), a, L.t)) lit.push([now, v.id || v.kind]); }
    const t0 = performance.now(); refresh(); ms += (performance.now() - t0 - ms) * 0.05; draw(); drawLine();
    lit = lit.filter(x => now - x[0] < 700);
    $('clock').textContent = L.pose ? 'posing' : L.trans ? `blend ${L.trans.t.toFixed(2)} s` : `${shown().toFixed(2)} / ${span().toFixed(2)} s`;
    $('badge').textContent = `${L.pose ? `Posing (from ${L.from}). Play goes back.` : L.trans ? `${A.get(L.id).name} into ${A.get(L.trans.to).name}` : def().name}${lit.length ? '\n♪ ' + lit.map(x => x[1]).join(', ') : ''}`;
    if (now - slow > 120) { slow = now; lint(); tick(); if (L.tab === 'check' && L.pose) uiCheck(); }
    requestAnimationFrame(frame);
  }
  if (Array.isArray(store.get().keys)) { L.keys = store.get().keys; if (L.keys.length) try { build(); } catch (e) { L.keys = []; } }
  const at = location.hash.slice(1); if (A.has(at)) L.id = at;
  refresh(); uiClips(); tab('show');
  if (!stage) $('badge').textContent = 'This browser has no WebGL: only the skeleton shows.';
  (stage ? stage.ready : Promise.resolve()).then(() => { requestAnimationFrame(frame); const todo = A.list().map(c => c.id).filter(id => id !== DRAFT), next = () => { const id = todo.shift(); if (!id) return; if (!document.hidden) audit(id); else todo.push(id); if (id === L.id) { AUD = audits[id]; } if (!todo.length || todo.length % 6 === 0) uiClips(); setTimeout(next, 60); }; setTimeout(next, 500); });

  window.LAB = {state: L, go, edit, pose: () => P, solved: () => S, select: n => { tab('joint'); select(n); }, tab, view: v => { L.view = v; uiShow(); }, checks: () => ISS, audits, audit, undo, where: p => px(C[0], p), refresh, redraw: () => { refresh(); draw(); }, get ready() { return !!(stage && stage.live); }, get ms() { return ms; },
    drag(id, to) { const h = E.handle(id); edit(h.drag(P, to)); return h.at(S); }};
})();
