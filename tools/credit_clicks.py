#!/usr/bin/env python3
# The credits falling into their pile (the owner's click, 2026-12-17: "I want to use this click sound. I want variation... the sound
# might be a little low and has a little bit too much ring to it... make it sound like actual credits are falling into a pile").
# One recording: two metal bars clacking together. Played as it is, again and again, it is one click repeated, and its three rings (2.5,
# 3.9 and 4.3 kHz, about a third of a second) run together into a whine. So this takes it apart and makes a set of hits out of it:
#   - its rings are lifted out of it, and each dies away in a few hundredths of a second instead;
#   - every hit is at the SAME pitch. The first set had each hit, and each of its rings, on notes of its own: "the pitches make it sound
#     weird", "what makes it sound AI" (the owner, the same day). Credits are all one metal and one size, so they all ring on the same
#     notes; where one is struck only changes how much of each note you hear, a little (amp, 2 dB or so);
#   - what differs is how the bars touch: how many times, how soon after each other and how hard, several of them overlapping, the way
#     bars clatter down differently each time. Each touch is another moment of the recording, so no two are the same wave;
#   - under it, what the recording hasn't got (nothing below 700 Hz): the short, dull body of something heavy. A little when it lands on
#     other credits, more on the floor, most for the last one, which slams.
# Writes one WAV with every hit in its own SLOT seconds: METAL on credits, then FLOOR on the floor, TICK settling, SLAM the last one.
# js/ui/credits.js cuts it up again (its KIT must say the same), and picks among them.
#
#   <python with numpy> tools/credit_clicks.py <click.mp3> <out.wav> [a folder for every hit as a WAV of its own]
#   e.g. /Applications/Blender.app/Contents/Resources/4.3/python/bin/python3.11 tools/credit_clicks.py source_assets/sounds/credit-click.mp3 source_assets/sounds/credit-hits.wav
#        python3 tools/sound_embed.py source_assets/sounds/credit-hits.wav --name CREDITHITS --keep 6.9 --fade 0.02 --vol 1
# Knobs (environment): CC_UP (how much higher than the recording they all are, in semitones: 2.5), CC_RING (how long it rings against this set's own: 1), CC_BODY (its weight: 1).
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

def grain(at, amp=(0, 0, 0), life=0.03, dry=0.016, n=0.28):
    """one touch of the bars, from `at` in the recording: amp: each ring's weight (dB); life, dry: how long the rings and the rest of it last (s)"""
    t = np.arange(int(n * SR)) / SR; out = np.zeros(len(t)); r = 2 ** (UP / 12)
    for s, g, tau in [(rest, 5.5, dry)] + [(p, g, life * RING * k) for p, g, k in zip(parts, amp, (1, 0.8, 0.7))]:
        out += np.interp((at + t * r) * SR, np.arange(len(s)), s) * 10 ** (g / 20) * np.exp(-t / tau)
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

A2, B2, C2 = 0.0336, 0.0468, 0.0790                          # other moments in it, for the touches after the first
ALL = (A, A2, B2, B, C2, C)
# each: its touches [(s after the first, how hard)], how long it rings (s). The first is always one of the two hard ones
METAL = [([(0, 1)], 0.025), ([(0, 1), (0.031, 0.6)], 0.027), ([(0, 1), (0.011, 0.75), (0.046, 0.35)], 0.023), ([(0, 0.8), (0.019, 1), (0.058, 0.4)], 0.025),
         ([(0, 1), (0.052, 0.55), (0.083, 0.3), (0.101, 0.16)], 0.026), ([(0, 1), (0.007, 0.6)], 0.022), ([(0, 0.65), (0.026, 1), (0.041, 0.5)], 0.024), ([(0, 1), (0.038, 0.45), (0.061, 0.5)], 0.023),
         ([(0, 1), (0.015, 0.4), (0.029, 0.6), (0.067, 0.25)], 0.023), ([(0, 1), (0.070, 0.5)], 0.027), ([(0, 0.9), (0.005, 0.9), (0.034, 0.3)], 0.023), ([(0, 1), (0.023, 0.5), (0.048, 0.3), (0.064, 0.2), (0.075, 0.13)], 0.024)]
FLOOR = [([(0, 1), (0.036, 0.5)], 0.024), ([(0, 1), (0.014, 0.6), (0.055, 0.3)], 0.022), ([(0, 1), (0.047, 0.45), (0.078, 0.25)], 0.025), ([(0, 0.8), (0.021, 1)], 0.023)]
TICK = [([(0, 1)], 0.018), ([(0, 1), (0.024, 0.6)], 0.016), ([(0, 0.7), (0.013, 1), (0.031, 0.5)], 0.015), ([(0, 1), (0.034, 0.7), (0.057, 0.5), (0.073, 0.3), (0.083, 0.2)], 0.016), ([(0, 1), (0.009, 0.5)], 0.019), ([(0, 0.6), (0.028, 1), (0.049, 0.4)], 0.017)]   # (settling: a bar rocking to rest, faster and softer)
def clatter(touches, life, dry, first):
    h, was = new(), None
    for i, (at, hard) in enumerate(touches):
        which = first if not i else rnd.choice([m for m in ALL[1:] if m != was]); was = which
        g = grain(which, rnd.uniform((-4, -2, -2), (-1, 1, 1)), life, dry); put(h, g / loud(g) * 0.1, at, hard)   # (every touch as loud as the next before how hard it is: the later moments of the recording are quieter)
    return h
hits = []
for i, (touches, life) in enumerate(METAL): h = clatter(touches, life, 0.016, (A, A2)[i % 3 == 2]); body(h, 360, -12, 0.022); hits.append(level(h, 0.1))
for i, (touches, life) in enumerate(FLOOR): h = clatter(touches, life, 0.014, A); body(h, 250, -4.5, 0.04, 0.021); hits.append(level(h, 0.105))
for i, (touches, life) in enumerate(TICK): h = clatter(touches, life, 0.009, (B, C, B2)[i % 3]); body(h, 420, -18, 0.012, 0.009); hits.append(level(h, 0.08))
# the last one: the whole heap struck at once, so a fistful of touches on top of each other, its clatter after, and all the weight
h = clatter([(0, 1), (0.004, 0.9), (0.009, 0.7), (0.017, 0.8), (0.030, 0.5), (0.044, 0.55), (0.061, 0.35), (0.079, 0.3), (0.094, 0.2), (0.112, 0.13)], 0.04, 0.02, A); body(h, 205, -1, 0.07, 0.032); hits.append(level(h, 0.135))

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
