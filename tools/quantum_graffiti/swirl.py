# The Quantum Graffiti suit's airbrush: colours that run into each other along a flow, breaking up into spray wherever they end, with fine
# threads drawn through them. On the helmet the flow pours out from all round the goggles and winds into an eye high on the back of it.
import numpy as np
from surface import ss, mix, unit, noise, fbm, dots, f32
def wheel(u, cols, soft=.34):                            # the colours round a wheel (u: 0..1, round and round), each held a while, then running into the next
    c = np.array(cols, f32) ** 2; n = len(c); q = (u % 1) * n; b = np.floor(q).astype(int) % n; f = ss(q - np.floor(q), .5 - soft, .5 + soft)[:, None]; return np.sqrt(c[b] + (c[(b + 1) % n] - c[b]) * f)
def airbrush(P, u, wide, cols, dark, i=0, threads=30, wob=1.):
    # u: where on the wheel each spot is; wide: how many robot units one turn of it takes there; dark: what its threads are drawn in. Gives its colour and how thick it lies
    u = u + wob * (.026 * noise(P, .16, i) + .010 * noise(P, .38, i + 1)); c = wheel(u, cols); far = wide / len(cols)
    grit = dots(P, .23, np.clip(.50 * ss(far, .7, 2.2), 0, 1) * np.ones(len(P), f32), (.10, .40), 11 + i); c = mix(c, wheel(u + .42 / len(cols), cols), (grit * .85)[:, None])      # each colour's spray on the next
    on = ss(wide / threads, .26, .55); tint = dark; h = .02 * grit
    for n, k, o, gain in ((threads, 0, .0, 1.), (round(threads * 1.6), 1, .37, .6)):                              # threads: dark ones and lit ones, each swelling and dying away again as it runs
        t = u * n + o + .30 * noise(P, .20, i + 2 + k); f = t % 1; each = np.floor(t) % n; run = lambda a, s: noise(np.stack([each * a, each * s, each * .7], 1) + P * .115, 1.0, i + 3 + k); w = np.clip(run(3.1, 1.7) * 1.5, 0, 1) * on; lo = np.exp(-((f - .5) / (.02 + .13 * w)) ** 2) * ss(w, .05, .4) * gain; w = np.clip(run(2.3, .9) * 1.5 - .1, 0, 1) * on; hi = np.exp(-((f - .16) / (.015 + .07 * w)) ** 2) * ss(w, .05, .4) * gain; body = np.exp(-((f - .05) / .34) ** 2)
        c = c * (1 + .12 * (body - .5) * on * gain)[:, None]; c = mix(c, tint, (lo * .85)[:, None]); c = mix(c, np.array([1, .985, 1], f32), (hi * .85)[:, None]); h = h + .022 * body * on * gain - .035 * lo + .025 * hi
    return np.clip(c, 0, 1), h
def fray(P, a, i=0, soft=.30, grain=.24):                # an edge that goes out as spray does: a (0..1, how much paint got there) to how much of it covers, misting first, then specks
    n = .30 * fbm(P, .55, 3, i) + .16 * noise(P, 2.1, i + 1); return np.maximum(ss(a + n * (1 - np.abs(2 * a - 1)), .5 - soft, .5 + soft), dots(P, grain, np.clip(1.5 * a, 0, 1) * .62 * (a < .85), (.10, .44), 31 + i))
def vortex(q, F, X, U, half=(59, 29), eye=(180, 46), turn=.95):
    # q: ways out from the helmet's middle. How far round the goggles each flows from (cycles), how far along it is (0 at the rim), how far it is from the eye (radians)
    z = (q @ X + 1j * (q @ U)) / np.maximum(1 + q @ F, 1e-3); a, b = np.tan(np.radians(half) / 2); c = np.sqrt(a * a - b * b); r = np.sqrt(z * z - c * c + 0j); g = (z + r) / c; g = np.where(np.abs(g) < 1, (z - r) / c, g); lo, la = np.radians(eye); e = F * np.cos(la) * np.cos(lo) + X * np.cos(la) * np.sin(lo) + U * np.sin(la)
    ze = (e @ X + 1j * (e @ U)) / max(1 + e @ F, 1e-3); r = np.sqrt(ze * ze - c * c + 0j); ge = max((ze + r) / c, (ze - r) / c, key=abs); w = np.log(g) - np.log(1 - g / ge + 1e-9); along = w.real - np.log((a + b) / c); return (w.imag + turn * along * ss(along, -.2, 1.6)) / (2 * np.pi), along, np.arccos(np.clip(q @ e, -1, 1))
