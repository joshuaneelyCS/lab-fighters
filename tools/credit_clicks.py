#!/usr/bin/env python3
# The credits falling into their pile (the owner's click, 2026-12-17: "I want to use this click sound. I want variation... the sound
# might be a little low and has a little bit too much ring to it... make it sound like actual credits are falling into a pile").
# One recording: two metal bars clacking together. Played as it is, again and again, it is one click repeated, and its three rings (2.5,
# 3.9 and 4.3 kHz, about a third of a second) run together into a whine. So this takes it apart and makes a set of hits out of it:
#   - its rings are lifted out of it, and each dies away in a few hundredths of a second instead;
#   - every hit is a different bar: the whole click a little higher, each of its rings moved and weighed on its own (a bar of another
#     size rings on other notes, so this is a different bar, where only playing it faster is the same bar played faster);
#   - the bar's second touch, and its third, come sooner or later, harder or softer, as bars clatter down differently each time;
#   - under it, what the recording hasn't got (nothing below 700 Hz): the short, dull body of something heavy. A little when it lands on
#     other credits, more on the floor, most for the last one, which slams.
# Writes one WAV with every hit in its own SLOT seconds: METAL on credits, then FLOOR on the floor, TICK settling, SLAM the last one.
# js/ui/credits.js cuts it up again (its KIT must say the same), and picks among them.
#
#   <python with numpy> tools/credit_clicks.py <click.mp3> <out.wav> [a folder for every hit as a WAV of its own]
#   e.g. /Applications/Blender.app/Contents/Resources/4.3/python/bin/python3.11 tools/credit_clicks.py source_assets/sounds/credit-click.mp3 source_assets/sounds/credit-hits.wav
#        python3 tools/sound_embed.py source_assets/sounds/credit-hits.wav --name CREDITHITS --keep 5.7 --fade 0.02 --vol 1
# Knobs (environment): CC_UP (notes higher, in semitones: 2.5), CC_RING (how long it rings against this set's own: 1), CC_BODY (its weight: 1).
import os, subprocess, sys, wave
import numpy as np

SRC, OUT = sys.argv[1:3]; APART = sys.argv[3] if len(sys.argv) > 3 else None
E = lambda k, d: float(os.environ.get(k, d))
UP, RING, BODY = E('CC_UP', 2.5), E('CC_RING', 1), E('CC_BODY', 1)
SR, SLOT = 48000, 0.3
RINGS = [(2330, 2680), (3780, 4120), (4170, 4480)]           # Hz: the recording's three rings
A, B, C = 0.0252, 0.0622, 0.0935                             # s: where its bars touch, hardest first
rnd = np.random.default_rng(20261217)

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, '<f4').astype(float); x /= abs(x).max(); x = np.concatenate([x, np.zeros(SR // 2)])
def band(s, lo, hi, soft=40):                                # only lo-hi Hz of it, with soft sides
    f = np.fft.rfftfreq(len(s), 1 / SR); g = 1 / (1 + np.exp(-(f - lo) / soft)) / (1 + np.exp((f - hi) / soft)); return np.fft.irfft(np.fft.rfft(s) * g, len(s))
parts = [band(x, *r) for r in RINGS]; rest = band(x - sum(parts), 350, 15000, 60)

def grain(at, semis, det=(0, 0, 0), amp=(0, 0, 0), life=0.02, dry=0.016, n=0.28):
    """one touch of the bars, from `at` in the recording: det, amp: each ring moved (semitones) and weighed (dB); life, dry: how long the rings and the rest of it last (s)"""
    t = np.arange(int(n * SR)) / SR; out = np.zeros(len(t))
    for s, d, g, tau in [(rest, 0, 2, dry)] + [(p, d, g, life * RING * k) for p, d, g, k in zip(parts, det, amp, (1, 0.8, 0.7))]:
        r = 2 ** ((UP + semis + d) / 12); out += np.interp((at + t * r) * SR, np.arange(len(s)), s) * 10 ** (g / 20) * np.exp(-t / tau)
    return out * np.minimum(1, t / 0.0004)
def body(hit, f, under, deep, life=0.016, n=0.28):           # the weight: a dull knock that a phone can play (f and up), and a thud under it for what can play that; under: dB against the click, which stays what you hear
    t = np.arange(int(n * SR)) / SR; s = sum(a * np.sin(2 * np.pi * f * k * t + p) * np.exp(-t / (life * q)) for k, a, q, p in ((1, 1, 1.5, 0), (1.63, 0.7, 1, 0.6), (2.71, 0.45, 0.7, 1.1)))
    s += np.sin(2 * np.pi * np.cumsum(105 + 110 * np.exp(-t / 0.009)) / SR) * np.exp(-t / deep) * 0.8
    s *= np.minimum(1, t / 0.0008); put(hit, s, 0, BODY * 10 ** (under / 20) * np.sqrt((hit ** 2).sum() / (s ** 2).sum()))
def put(hit, g, at, vol): i = int(at * SR); g = g[:len(hit) - i]; hit[i:i + len(g)] += g * vol

def loud(s):                                                 # how loud its first 80 ms are, about as an ear weighs them
    n = int(0.08 * SR); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6; w = 12194 ** 2 * f ** 4 / ((f ** 2 + 20.6 ** 2) * np.sqrt((f ** 2 + 107.7 ** 2) * (f ** 2 + 737.9 ** 2)) * (f ** 2 + 12194 ** 2))
    return np.sqrt((np.fft.irfft(np.fft.rfft(s[:n]) * w, n) ** 2).mean())
def level(s, to): s = s * (to / loud(s)); return np.where(abs(s) < 0.6, s, np.sign(s) * (0.6 + 0.4 * np.tanh((abs(s) - 0.6) / 0.4)))   # as loud as each other, only the very tips of the sharpest rounded off
def new(): return np.zeros(int((SLOT - 0.01) * SR))

# each: how much higher (semitones), its rings' notes and weights, then its later touches [(s after the first, how hard, which)], how long it rings (s)
METAL = [(0.0, (0, 0, 0), (-2, 0, 0), [(0.034, 0.55, B)], 0.034), (1.6, (1.2, -0.8, 0.5), (-6, 1, -2), [(0.019, 0.5, C), (0.047, 0.3, B)], 0.029),
         (-1.3, (-0.6, 1.4, 0.2), (-1, -5, 1), [(0.052, 0.45, B)], 0.037), (3.1, (-1.1, 0.4, -1.6), (-5, -1, -6), [], 0.027),
         (0.8, (1.8, 0.2, 1.9), (-8, 2, -1), [(0.026, 0.7, B)], 0.030), (2.3, (0.3, 1.9, -0.7), (-3, -7, 2), [(0.041, 0.35, C), (0.063, 0.22, B)], 0.026),
         (-0.6, (-1.7, -1.2, 1.1), (-4, 1, -8), [(0.015, 0.6, B)], 0.035), (4.2, (0.6, -1.5, 0.9), (-7, -2, 0), [(0.030, 0.4, B)], 0.024),
         (-2.2, (0.9, 0.7, -1.3), (-2, -1, -4), [(0.072, 0.4, C)], 0.035), (1.1, (-0.4, 2.3, 1.4), (-9, 0, 1), [(0.022, 0.35, C)], 0.032)]
FLOOR = [(-3.0, (0, 0.6, -0.5), (-4, -3, -4), [(0.038, 0.5, B)], 0.026), (-1.8, (1.1, -0.9, 0.4), (-7, -2, -5), [(0.024, 0.55, B), (0.058, 0.25, C)], 0.022),
         (-3.9, (-0.8, 1.2, 0.9), (-3, -6, -3), [(0.047, 0.4, C)], 0.027), (-2.4, (0.5, 1.7, -1.4), (-6, -4, -2), [(0.017, 0.5, B)], 0.024)]
TICK = [(3.4, (0.4, -0.6, 0.8), (-8, -3, -4), B, 0.016), (5.0, (-0.9, 0.8, -0.4), (-10, -4, -2), C, 0.013), (2.1, (1.3, 0.2, -1.1), (-9, -2, -6), B, 0.018), (4.1, (0, 1.6, 1.2), (-7, -6, -3), C, 0.014)]
hits = []
for i, (up, det, amp, more, life) in enumerate(METAL):
    h = new(); put(h, grain(A, up, det, amp, life), 0, 1)
    for at, vol, which in more: put(h, grain(which, up + rnd.uniform(-0.8, 0.8), det, amp, life * 0.8, 0.012), at, vol * 1.5)
    body(h, 330 * 2 ** (up / 12) * rnd.uniform(0.94, 1.06), -9 + rnd.uniform(-1.5, 1.5), 0.022); hits.append(level(h, 0.1))
for i, (up, det, amp, more, life) in enumerate(FLOOR):
    h = new(); put(h, grain(A, up, det, amp, life), 0, 1)
    for at, vol, which in more: put(h, grain(which, up + rnd.uniform(-0.8, 0.8), det, amp, life * 0.8, 0.012), at, vol * 1.5)
    body(h, 250 * 2 ** (up / 24) * rnd.uniform(0.94, 1.06), -3.5, 0.04, 0.021); hits.append(level(h, 0.105))
for up, det, amp, which, life in TICK:
    h = new(); put(h, grain(which, up, det, amp, life, 0.009), 0, 1); body(h, 420 * rnd.uniform(0.9, 1.1), -16, 0.012, 0.009); hits.append(level(h, 0.08))
h = new()                                                    # the last one: two bars at once, low and hard, their clatter after, and all the weight
put(h, grain(A, -5.5, (0, 0.8, -0.6), (-2, -2, -3), 0.05, 0.026), 0, 1); put(h, grain(A, 0.4, (0.7, -0.5, 0.3), (-5, 0, -3), 0.035), 0.003, 0.7)
for at, vol, up in ((0.044, 0.5, -2.0), (0.083, 0.3, 1.2), (0.117, 0.16, 2.6)): put(h, grain(B, up, (0.4, -0.7, 0.9), (-6, -2, -4), 0.026, 0.012), at, vol * 1.5)
body(h, 205, 0, 0.07, 0.032); hits.append(level(h, 0.135))

fade = int(0.02 * SR); sheet = np.zeros(int(len(hits) * SLOT * SR))
for i, h in enumerate(hits): h[-fade:] *= np.linspace(1, 0, fade); k = int(round(i * SLOT * SR)); sheet[k:k + len(h)] = h
top = abs(sheet).max()
def save(path, s):
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s / top * 0.94, -1, 1) * 32767).astype('<i2').tobytes())
save(OUT, sheet)
if APART:
    os.makedirs(APART, exist_ok=True)
    for i, h in enumerate(hits): save(os.path.join(APART, f'{i:02d}.wav'), h)
print(f'{len(METAL)} on metal, {len(FLOOR)} on the floor, {len(TICK)} settling, 1 last: {len(hits)} hits, {len(sheet) / SR:.1f} s')
