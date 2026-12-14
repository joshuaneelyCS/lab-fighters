#!/usr/bin/env python3
# Turns a Mixamo dance into one of the Lumen Bot's moves (js/avatar.js): the robot is posed by where its hands and feet go
# (two-bone IK) and how its hips, chest and head turn, so the dance is retargeted joint by joint into those numbers, frame
# by frame, and written to js/dances.js (LF_DANCES), which the avatar plays back.
#   1. tools/blender/mixamo_sample.py samples the FBX into joints per frame (Blender, headless)
#   2. python3 tools/dance_clip.py <sampled.json> <id> [--from F] [--to F]   (adds or replaces <id> in js/dances.js)
# Then give it a name in LF_CONFIG.celebrations (js/config.js) and an icon on the profile (js/ui/profile.js). Made so far:
#   gangnam  source_assets/dances/gangnam.fbx (the owner's Mixamo "Gangnam Style"), --from 10 (its first third of a
#            second is standing still)
# The robot is nothing like a person: short legs (hip to ankle 5.3 of its 50), wide shoulders, short arms and a big glass
# head. So: the hips and feet move by the legs' ratio (a planted foot stays planted), the hands keep their direction and
# reach from the shoulder (by the arms' ratio), hands in front of the body come in to the middle as a person's do (its
# shoulders are much wider), and hands are pushed out of the robot's own body and head (measured from its mesh). A hand
# raised above the shoulder reaches the arm's full length (its arms are shorter than its head is wide), and two fists
# are kept a fist apart, the way the dancer's lie (Gangnam's horse ride: the right wrist crossed over the left).
# The gloves (tools/hand_rig.py) follow the dancer's hands: the wrist's bend and turn solved against the robot's own
# forearm, how tightly the fingers curl, the index straightened, the thumb out (when the sample has the fingers'
# joints: tools/blender/mixamo_sample.py takes them).
import base64, json, math, os, re, struct, sys, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
opt = {k: int(args[args.index(k) + 1]) for k in ('--from', '--to') if k in args}
src, cid = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or not args[i - 1].startswith('--'))][:2]

# ---------- the robot (LUMENBOT in index.html: its joints, and its mesh for the body's shape) ----------
line = next(l for l in open(os.path.join(ROOT, 'index.html'), encoding='utf8') if l.startswith('const LUMENBOT'))
meta, _ = json.JSONDecoder().raw_decode(line, line.index('{meta: ') + 7)
J, BONES = meta['joints'], meta['bones']
HB = {b['name']: b['head'] for b in BONES}
CX, CY = J['pelvis'][0], J['pelvis'][1]
HIPZ = 11.5                                    # js/avatar.js: the pelvis turns about [CX, CY, 11.5]


def body_profile():
    # the torso's radius round the middle line, per unit of height and per 10 degrees (the pelvis and chest's vertices),
    # dilated and smoothed so the decimated mesh's gaps don't let a hand through
    raw = zlib.decompress(base64.b64decode(re.search(r"mesh: '([^']+)'", line).group(1)))
    n, t = meta['verts'], meta['tris']
    o_pos, o_bone = 0, n * 6 + t * 6 + n * 3 + n * 2 + n + n * 2 + n + n * 2   # js/avatar.js's load(): pos idx nrm mat ao bone5 w5 uv, then bone w
    o_w = o_bone + n * 3
    q = meta['q']
    prof = {}
    for i in range(n):
        p = [q['c'][k] + max(-1, struct.unpack_from('<h', raw, o_pos + (i * 3 + k) * 2)[0] / 32767) * q['h'][k] for k in range(3)]
        b = raw[o_bone + i * 3:o_bone + i * 3 + 3]
        w = [raw[o_w + i * 2] / 255, raw[o_w + i * 2 + 1] / 255]
        w.append(max(0, 1 - w[0] - w[1]))
        main = BONES[b[max(range(3), key=lambda k: w[k])]]['name']
        if main not in ('pelvis', 'chest'):
            continue
        z, a = round(p[2]), round((math.atan2(p[1] - CY, p[0] - CX) + math.pi) / (2 * math.pi) * 36) % 36
        prof.setdefault(z, [0] * 36)[a] = max(prof.get(z, [0] * 36)[a], math.hypot(p[0] - CX, p[1] - CY))
    zs = range(min(prof), max(prof) + 1)
    dil = {z: [max(prof.get(z + dz, [0] * 36)[(a + da) % 36] for dz in (-2, -1, 0, 1, 2) for da in (-2, -1, 0, 1, 2)) for a in range(36)] for z in zs}
    return dil, min(prof), max(prof)


PROF, PZ0, PZ1 = body_profile()
HG = meta.get('hand')                           # the gloves' frames (tools/hand_rig.py), if the robot has them
def limb(a, k, c):                              # js/avatar.js's limb(): an arm as its IK sees it
    u, D = [k[i] - a[i] for i in range(3)], math.dist(a, c)
    e = [(c[i] - a[i]) / D for i in range(3)]
    L1 = max(0.2, min(D - 0.2, sum(u[i] * e[i] for i in range(3))))
    return {'a': a, 'e': e, 'D': D, 'L1': L1, 'L2': D - L1}
LIMBS = {'L': limb(HB['upper.L'], HB['fore.L'], J['handL']), 'R': limb(HB['upper.R'], HB['fore.R'], J['handR'])}


def arm_ik(A, Lm, C0, pole, par):
    # js/avatar.js's ik(): the forearm's turn (and the elbow, the hand) for a hand target C0 from the shoulder A
    d = sub(C0, A); Dt = norm(d) or 1e-6; dn = scale(d, 1 / Dt)
    Dd = max(abs(Lm['L1'] - Lm['L2']) + 0.05, min(Dt, Lm['D']))
    a = (Lm['L1'] ** 2 - Lm['L2'] ** 2 + Dd * Dd) / (2 * Dd); h = math.sqrt(max(0, Lm['L1'] ** 2 - a * a))
    pp = sub(pole, scale(dn, dot(pole, dn)))
    if norm(pp) < 1e-5: pp = cross(dn, [0, 0, 1] if abs(dn[2]) < 0.9 else [1, 0, 0])
    Kj = add(A, add(scale(dn, a), scale(unit(pp), h))); Cj = add(A, scale(dn, Dd))
    Ru = mm(from_to(mv(par, Lm['e']), sub(Kj, A)), par)
    Rf = mm(from_to(mv(Ru, Lm['e']), sub(Cj, Kj)), Ru)
    return Rf, Kj, Cj
HEAD_C, HEAD_R = J['head'], J['headR']
MARGIN = 2.8                                    # about the mitt's half-width
CROUCH = 0.9                                    # knees a little bent throughout (its legs are straight at rest: no slack)
LIFT = 0.2                                      # a foot lower than this off the floor (robot units) is down on it
PAD = 2                                         # frames a foot stays put each side of being down
HEADK = 0.65


def keep_out(q):
    # a hand target pushed out of the head (a ball) and the torso (its profile), outward from the middle
    for _ in range(3):
        d = sub(q, HEAD_C)
        if norm(d) < HEAD_R + MARGIN:
            q = add(HEAD_C, scale(unit(d), HEAD_R + MARGIN))
        z = q[2]
        if PZ0 - 1 <= z <= PZ1 + 1:
            zr = min(max(round(z), PZ0), PZ1)
            dx, dy = q[0] - CX, q[1] - CY
            r = math.hypot(dx, dy)
            a = (math.atan2(dy, dx) + math.pi) / (2 * math.pi) * 36
            a0 = int(math.floor(a)) % 36
            k = a - math.floor(a)
            lim = PROF[zr][a0] * (1 - k) + PROF[zr][(a0 + 1) % 36] * k + MARGIN
            if r < lim:
                if r < 1e-6:
                    dx, dy, r = 0, -1, 1
                q = [CX + dx / r * lim, CY + dy / r * lim, q[2]]
    return q


# ---------- vectors and 3x3 matrices (rows) ----------
def sub(a, b): return [a[i] - b[i] for i in range(3)]
def add(a, b): return [a[i] + b[i] for i in range(3)]
def scale(a, k): return [v * k for v in a]
def dot(a, b): return sum(a[i] * b[i] for i in range(3))
def norm(a): return math.sqrt(dot(a, a))
def unit(a): n = norm(a) or 1; return [v / n for v in a]
def mat(r): return [r[0:3], r[3:6], r[6:9]]
def T(m): return [[m[j][i] for j in range(3)] for i in range(3)]
def mm(a, b): return [[sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def mv(m, v): return [dot(m[i], v) for i in range(3)]
def Rz(a): c, s = math.cos(a), math.sin(a); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]
def Rx(a): c, s = math.cos(a), math.sin(a); return [[1, 0, 0], [0, c, -s], [0, s, c]]
def Ry(a): c, s = math.cos(a), math.sin(a); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]
def cross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
def cols(*vs): return [[v[i] for v in vs] for i in range(3)]


def axis_ang(ax, an):
    x, y, z = unit(ax); c, s = math.cos(an), math.sin(an); t = 1 - c
    return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]


def from_to(a, b):
    an, bn = unit(a), unit(b); ax = cross(an, bn); sn = norm(ax); cs = dot(an, bn)
    if sn < 1e-7:
        if cs > 0: return [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
        p_ = [1, 0, 0] if abs(an[0]) < 0.9 else [0, 1, 0]
        return axis_ang(cross(an, p_), math.pi)
    return axis_ang(ax, math.atan2(sn, cs))


def euler(m):
    # m = Rz(c) Ry(b) Rx(a), as js/avatar.js's E(a, b, c): bend forward a, lean to its own left b, turn to its own left c
    b = math.asin(max(-1, min(1, -m[2][0])))
    return math.atan2(m[2][1], m[2][2]), b, math.atan2(m[1][0], m[0][0])


# ---------- the dance ----------
clip = json.load(open(src))
FR = clip['frames'][opt.get('--from', 0):opt.get('--to', len(clip['frames']))]
RS = clip['rest']
fps = clip['fps']
P = lambda f, n: f[n][:3]
R = lambda f, n: mat(f[n][3:])
D = lambda f, n: mm(R(f, n), T(mat(RS[n][3:])))          # the turn taking the joint from its rest to now (world)
leg = lambda s: norm(sub(RS[s + 'UpLeg'][:3], RS[s + 'Leg'][:3])) + norm(sub(RS[s + 'Leg'][:3], RS[s + 'Foot'][:3]))
arm = lambda s: norm(sub(RS[s + 'Arm'][:3], RS[s + 'ForeArm'][:3])) + norm(sub(RS[s + 'ForeArm'][:3], RS[s + 'Hand'][:3]))
bot_leg = (norm(sub(J['hipL'], J['ankleL'])) + norm(sub(J['hipR'], J['ankleR']))) / 2
bot_arm = (norm(sub(HB['upper.L'], J['handL'])) + norm(sub(HB['upper.R'], J['handR']))) / 2
K = bot_leg / ((leg('Left') + leg('Right')) / 2)         # metres of the dancer's lower body to robot units
KA = bot_arm / ((arm('Left') + arm('Right')) / 2)        # ...and of its arms
print(f'{len(FR)} frames at {fps} fps; legs x{K:.2f}, arms x{KA:.2f}')


def smooth(xs, w):
    out = []
    for i in range(len(xs)):
        a, b = max(0, i - w), min(len(xs), i + w + 1)
        out.append(sum(xs[a:b]) / (b - a))
    return out


# where it stands: the middle of the dancer's feet, smoothed (so stepping about carries the robot along)
feet = [scale(add(sub(P(f, 'LeftFoot'), RS['LeftFoot'][:3]), sub(P(f, 'RightFoot'), RS['RightFoot'][:3])), 0.5) for f in FR]
X = smooth([K * v[0] for v in feet], 10)
Y = smooth([K * v[1] for v in feet], 10)
# its heading: the hips', unwrapped and smoothed (the hips' quick swings stay in the hips)
yaw, prev = [], None
for f in FR:
    fw = mv(D(f, 'Hips'), [0, -1, 0])
    a = math.atan2(fw[0], -fw[1])
    if prev is not None:
        while a - prev > math.pi: a -= 2 * math.pi
        while a - prev < -math.pi: a += 2 * math.pi
    yaw.append(a)
    prev = a
yaw = smooth(yaw, 12)

# the feet, in the robot's world: where each ankle goes (by the legs' ratio, from the robot's own rest ankles) and which
# way its toes point; a foot down on the floor is held still there (and its heel kept down), and the change to the next
# place it lands is made while it is in the air, so nothing slides along the floor
FOOT = {}
for s, side, ank in ((1, 'Left', 'ankleL'), (-1, 'Right', 'ankleR')):
    pos, head, down = [], [], []
    for f in FR:
        d = sub(P(f, side + 'Foot'), RS[side + 'Foot'][:3])
        pos.append(add(sub(J[ank], [CX, CY, 0]), scale(d, K)))
        fw = mv(D(f, side + 'Foot'), [0, -1, 0])
        head.append(math.atan2(fw[0], -fw[1]))
        down.append(K * d[2] < LIFT)
    # each stay on the floor, held a couple of frames longer each side (it lands and lifts straight down and up), at
    # the place it lands; between stays the change of place is spread over the time in the air
    pad = [any(down[max(0, i - PAD):i + PAD + 1]) for i in range(len(FR))]
    held, i = [None] * len(FR), 0
    while i < len(FR):
        if pad[i]:
            j = i
            while j + 1 < len(FR) and pad[j + 1]: j += 1
            m = next(x for x in range(i, j + 1) if down[x])
            for x in range(i, j + 1):
                held[x] = (pos[m][0], pos[m][1], head[m])
            i = j + 1
        else:
            i += 1
    off = [(held[i][0] - pos[i][0], held[i][1] - pos[i][1], held[i][2] - head[i]) if held[i] else None for i in range(len(FR))]
    for i in range(len(FR)):
        if off[i] is None:
            a = max((x for x in range(i) if held[x]), default=None)
            b = min((x for x in range(i + 1, len(FR)) if held[x]), default=None)
            oa = off[a] if a is not None else off[b]
            ob = off[b] if b is not None else oa
            k = 0 if a is None or b is None else (i - a) / (b - a)
            k = k * k * (3 - 2 * k)
            off[i] = tuple(oa[j] + (ob[j] - oa[j]) * k for j in range(3))
    FOOT[side] = [(add(pos[i], [off[i][0], off[i][1], 0]), head[i] + off[i][2], down[i]) for i in range(len(FR))]

KEYS = ['x', 'y', 'yaw', 'drop', 'sx', 'sy', 'hb', 'hs', 'ht', 'cb', 'cs', 'ct', 'nb', 'ns', 'nt',
        'lo', 'lf', 'lu', 'lpo', 'lpf', 'lpu', 'ro', 'rf', 'ru', 'rpo', 'rpf', 'rpu',
        'Fo', 'Ff', 'Fu', 'Fy', 'Go', 'Gf', 'Gu', 'Gy', 'glow']
HASF = all(side + 'Hand' + fn + str(j) in RS for side in ('Left', 'Right') for fn in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky') for j in (1, 2, 3, 4))
if HASF:                                                  # the gloves (tools/hand_rig.py): wrists and fingers
    KEYS += ['lwb', 'lws', 'lwt', 'ltw', 'lfc', 'lix', 'lth', 'rwb', 'rws', 'rwt', 'rtw', 'rfc', 'rix', 'rth']
else:
    print('no finger joints sampled (an older sample?): the hands stay as the glove was made')
HANDS = {'l': [], 'r': []}
FIST = 5.4                                                # two fists' centres no nearer than this


def bend(f, side, fin):
    # how far a finger is curled: the turns between its bones, from the wrist to its tip, added up (0 straight)
    pts = [P(f, side + 'Hand')] + [P(f, side + 'Hand' + fin + str(j)) for j in (1, 2, 3, 4)]
    seg = [unit(sub(pts[j + 1], pts[j])) for j in range(4)]
    return sum(math.acos(max(-1, min(1, dot(seg[j], seg[j + 1])))) for j in range(3))


rows, NEED = [], []
for i, f in enumerate(FR):
    p = {'x': X[i], 'y': Y[i], 'yaw': yaw[i]}
    rz, rzi = Rz(yaw[i]), Rz(-yaw[i])
    local = lambda w: add(mv(rzi, sub(w, [X[i], Y[i], 0])), [CX, CY, 0])   # a world point in the robot's own (rest) frame
    Dh, Dc, Dn = D(f, 'Hips'), D(f, 'Spine2'), D(f, 'Head')
    p['hb'], p['hs'], p['ht'] = euler(mm(rzi, Dh))
    p['cb'], p['cs'], p['ct'] = euler(mm(T(Dh), Dc))
    nb, ns, nt = euler(mm(T(Dc), Dn))                    # its head is a big glass dome: it turns it less than a person
    p['nb'], p['ns'], p['nt'] = nb * HEADK, ns * HEADK, max(-0.75, min(0.75, nt * HEADK))
    h = sub(local(add([0, 0, HIPZ], scale(sub(P(f, 'Hips'), RS['Hips'][:3]), K))), [CX, CY, HIPZ])
    p['sx'], p['sy'], p['drop'] = h[0], -h[1], CROUCH - h[2]
    Eh = mm(rzi, Dh)
    need = 0
    for side, hipj, ank in (('Left', 'hipL', 'ankleL'), ('Right', 'hipR', 'ankleR')):
        w, hw, down = FOOT[side][i]
        if not down:
            continue
        q = add(add([CX, CY, HIPZ], [p['sx'], -p['sy'], -p['drop']]), mv(Eh, sub(J[hipj], [CX, CY, HIPZ])))
        hj = add(mv(rz, sub(q, [CX, CY, 0])), [X[i], Y[i], 0])
        d = sub(hj, w)
        L = norm(sub(J[hipj], J[ank])) - 0.12
        dxy = math.hypot(d[0], d[1])
        if norm(d) > L:
            need = max(need, d[2] - math.sqrt(max(0.0, L * L - min(dxy, L - 0.3) ** 2)))
    NEED.append(need)
    for s, side, k, ank in ((1, 'Left', 'F', 'ankleL'), (-1, 'Right', 'G', 'ankleR')):
        w, hw, held = FOOT[side][i]
        o = sub(local(w), J[ank])
        p[k + 'o'], p[k + 'f'], p[k + 'u'] = s * o[0], -o[1], 0 if held else max(0, o[2])
        p[k + 'y'] = max(-0.4, min(0.9, s * (hw - yaw[i])))
    Ci = T(Dc)                                            # world to the chest's own frame
    tg = {}
    for s, side, k, sh in ((1, 'Left', 'l', 'upper.L'), (-1, 'Right', 'r', 'upper.R')):
        a, e, hd = P(f, side + 'Arm'), P(f, side + 'ForeArm'), P(f, side + 'Hand')
        v = mv(Ci, sub(hd, a))
        # a hand raised over the shoulder goes as high as the robot can reach: its arms are shorter than its head is
        # wide, so a dancer's hand up by their head (Gangnam's lasso) would otherwise stop at the robot's cheek
        r = norm(v) / arm(side)
        up = min(1, max(0, unit(v)[2] / 0.6))
        if r < 0.97 and up > 0:
            v = scale(v, (r + (0.97 - r) * up * up * (3 - 2 * up)) / max(r, 1e-6))
        tgt = add(HB[sh], scale(v, KA))
        # in front of the body, hands come in to the middle as a person's do (the robot's shoulders are far wider)
        c = mv(Ci, sub(hd, scale(add(P(f, 'LeftArm'), P(f, 'RightArm')), 0.5)))
        fwd = -c[1]
        wgt = min(1, max(0, (fwd - 0.08) / 0.22))
        tgt[0] += ((CX + KA * c[0]) - tgt[0]) * wgt
        tg[k] = keep_out(tgt)
        ld = unit(v)
        el = mv(Ci, sub(e, a))
        el = sub(el, scale(ld, dot(el, ld)))
        el = unit(el) if norm(el) > 1e-4 else [s * 0.5, 1, 0]
        p[k + 'po'], p[k + 'pf'], p[k + 'pu'] = s * el[0], -el[1], el[2]
        # the glove: which way the dancer's hand faces (world: down to the knuckles, out of its back, forward to the
        # thumb), turned into the wrist's angles once the robot's forearm is known (below); the fingers' curl
        dw = unit(sub(P(f, side + 'HandMiddle1'), hd)) if HASF else None
        if HASF:
            fw = sub(P(f, side + 'HandIndex1'), P(f, side + 'HandPinky1'))
            fw = unit(sub(fw, scale(dw, dot(fw, dw))))
            HANDS[k].append((dw, scale(cross(fw, dw), s), fw))
            mid = (bend(f, side, 'Middle') + bend(f, side, 'Ring') + bend(f, side, 'Pinky')) / 3
            p[k + 'fc'] = max(-1.0, min(0.3, -1.0 + (mid - 0.9) * 1.25 / 3.1))
            p[k + 'ix'] = max(0.0, min(1.0, (mid - bend(f, side, 'Index') - 0.8) / 1.5))
            p[k + 'th'] = max(0.0, min(1.0, (1.6 - bend(f, side, 'Thumb')) / 0.8))
    # two fists never in one another: the robot's are big, so hands that meet in front (Gangnam's crossed wrists) sit one
    # on the other, the way the dancer's are crossed (the right over the left), rather than side by side
    gap = sub(tg['r'], tg['l'])
    if norm(gap) < FIST:
        dd = mv(Ci, sub(P(f, 'RightHand'), P(f, 'LeftHand')))
        dirn = unit(add(scale(unit(gap) if norm(gap) > 1e-3 else [0, 0, 1], 0.4), unit([dd[0], 0.35 * dd[1], dd[2] + 0.02])))
        mid = scale(add(tg['r'], tg['l']), 0.5)
        tg['r'], tg['l'] = keep_out(add(mid, scale(dirn, FIST / 2))), keep_out(sub(mid, scale(dirn, FIST / 2)))
    for s, k in ((1, 'l'), (-1, 'r')):
        p[k + 'o'], p[k + 'f'], p[k + 'u'] = s * (tg[k][0] - CX), CY - tg[k][1], tg[k][2]
    p['glow'] = 0.3 + 0.55 * min(1, max(0, (p['drop'] - CROUCH) / 0.9))
    rows.append([p.get(k, 0.0) for k in KEYS])

# where a planted foot was out of reach, the hips go lower for a while round it (so the knee bends rather than the foot
# lifting off or being dragged)
di = KEYS.index('drop')
grow = [max(NEED[max(0, i - 5):i + 6]) for i in range(len(rows))]
grow = smooth(grow, 5)
for i, r in enumerate(rows):
    r[di] += grow[i]
print(f'hips lowered for reach in {sum(1 for v in NEED if v > 0)} frames, at most {max(NEED):.2f}')

# hands a touch smoothed (the dancer's quick shakes, and keep_out's corners, read as a jitter on the robot's big gloves)
for k in ('lo', 'lf', 'lu', 'ro', 'rf', 'ru'):
    j = KEYS.index(k)
    col = smooth([r[j] for r in rows], 1)
    for i, r in enumerate(rows): r[j] = col[i]

# the wrists: the robot's forearm as js/avatar.js's IK leaves it each frame, and the turn from it to the way the dancer's
# hand faces, as the glove's wrist angles (bent to the palm, to the thumb, turned palm-down). Past a turn of about 0.6
# the forearm turns too, half and half, so the cuff isn't wrung
if HASF and HG:
    ki = {k: KEYS.index(k) for k in KEYS}
    for i, r in enumerate(rows):
        q = {k: r[ki[k]] for k in KEYS}
        rot = mm(Rz(q['yaw']), mm(mm(Rz(q['ht']), mm(Ry(q['hs']), Rx(q['hb']))), mm(Rz(q['ct']), mm(Ry(q['cs']), Rx(q['cb'])))))
        pel_o = [q['x'], q['y'], 0]
        def chest_pt(pt):
            e_h = mm(Rz(q['ht']), mm(Ry(q['hs']), Rx(q['hb']))); e_c = mm(Rz(q['ct']), mm(Ry(q['cs']), Rx(q['cb'])))
            hp = [CX, CY, HIPZ]
            v1 = add(mv(e_c, sub(pt, HB['chest'])), HB['chest'])
            v2 = add(add(mv(e_h, sub(v1, hp)), hp), [q['sx'], -q['sy'], -q['drop']])
            return add(mv(Rz(q['yaw']), sub(v2, [CX, CY, 0])), pel_o)
        for s, k, side in ((1, 'l', 'L'), (-1, 'r', 'R')):
            Lm = LIMBS[side]
            tgt = [CX + s * q[k + 'o'], CY - q[k + 'f'], q[k + 'u']]
            pole = mv(rot, [s * q[k + 'po'], -q[k + 'pf'], q[k + 'pu']])
            A = chest_pt(Lm['a']); C0 = chest_pt(tgt)
            Rf, Kj, Cj = arm_ik(A, Lm, C0, pole, rot)
            H = HG[side]
            want = mm(cols(*HANDS[k][i]), T(cols(H['d'], H['o'], H['f'])))
            G = cols(H['o'], H['f'], H['d'])
            def angles(Rf_):
                R = mm(T(G), mm(mm(T(Rf_), want), G))      # in the glove's frame: Rx(-ws) Ry(-wb) Rz(wt)
                be = math.asin(max(-1, min(1, R[0][2])))
                return -math.atan2(-R[1][2], R[2][2]), -be, math.atan2(-R[0][1], R[0][0])
            ws, wb, wt = angles(Rf)
            tw = max(-1.2, min(1.2, 0.5 * wt)) if abs(wt) > 0.6 else 0.0
            if tw:
                Rf2 = mm(axis_ang(sub(Cj, Kj), s * tw), Rf)
                ws, wb, wt = angles(Rf2)
            r[ki[k + 'tw']] = tw
            r[ki[k + 'wb']] = max(-1.2, min(1.3, wb))
            r[ki[k + 'ws']] = max(-0.55, min(0.6, ws))
            r[ki[k + 'wt']] = max(-1.3, min(1.3, wt))
    for k in ('lwb', 'lws', 'lwt', 'ltw', 'rwb', 'rws', 'rwt', 'rtw', 'lfc', 'lth', 'rfc', 'rth'):
        j = ki[k]
        col = smooth([r[j] for r in rows], 2)
        for i, r in enumerate(rows): r[j] = col[i]

# ---------- packed: per key its low and high, then every frame as 16-bit steps between them ----------
lo = [min(r[j] for r in rows) for j in range(len(KEYS))]
hi = [max(r[j] for r in rows) for j in range(len(KEYS))]
hi = [h if h - l > 1e-6 else l + 1e-3 for l, h in zip(lo, hi)]
data = bytearray()
for r in rows:
    for j, v in enumerate(r):
        data += struct.pack('<H', round((v - lo[j]) / (hi[j] - lo[j]) * 65535))
entry = {'fps': fps, 'n': len(rows), 'keys': KEYS, 'lo': [round(v, 4) for v in lo], 'hi': [round(v, 4) for v in hi],
         'data': base64.b64encode(bytes(data)).decode()}

out = os.path.join(ROOT, 'js', 'dances.js')
have = {}
if os.path.exists(out):
    m = re.search(r'window\.LF_DANCES = (\{.*\});', open(out, encoding='utf8').read(), re.S)
    if m:
        have = json.loads(m.group(1))
have[cid] = entry
with open(out, 'w', encoding='utf8') as fh:
    fh.write('// The Lumen Bot\'s dances made from motion capture (Mixamo animations), for js/avatar.js. Made by tools/dance_clip.py:\n'
             '// per dance its frame rate, frame count, the pose keys (js/avatar.js\'s pose numbers), each key\'s low and high, and\n'
             '// every frame\'s keys as 16-bit steps between them (little-endian, base64). Not edited by hand.\n')
    fh.write('window.LF_DANCES = ' + json.dumps(have, separators=(',', ':')) + ';\n')
print(f'{cid}: {len(rows)} frames, {len(data)} bytes, into {out}')
for j, k in enumerate(KEYS):
    print(f'  {k:5s} {lo[j]:8.2f} .. {hi[j]:8.2f}')
