#!/usr/bin/env python3
# The credits falling into their pile (the owner's click, 2026-12-17: "I want to use this click sound. I want variation... a little bit too
# much ring to it... make it sound like actual credits are falling into a pile"). One recording: two metal bars clacking together.
# What comes out is that recording and nothing else. Two things were tried and taken out again the same day:
#   - each hit at a pitch of its own: "the pitches make it sound weird", "what makes it sound AI". Credits are all one metal and one size;
#   - low notes made in code under it, for weight, and its rings lifted out and weighed one by one: "I still hear the toned sound".
# So every hit is the recording at its own pitch, only let go sooner (less ring), but never cut dead: "a little bit too much of a dud... just a tad
# more ring... instead of sounding like a brick" (the owner, later that day). Some of its own ring is left sounding quietly under the thud. On 2026-12-21
# they still "sound like duds", "more of a ring to it": more of it is left, for longer, and each hit has a longer SLOT to ring out in. (The touch of room
# round them is js/ui/credits.js's.)
# What differs is how the bars touch: each hit starts at another moment of the clatter in the recording, and has one or more further touches
# over it, sooner or later, harder or softer.
# Writes one WAV with every hit in its own SLOT seconds: METAL on credits, then FLOOR on the floor, TICK settling, SLAM the last one.
# js/ui/credits.js cuts it up again (its KIT must say the same), and picks among them.
#
#   <python with numpy> tools/credit_clicks.py <click.mp3> <out.wav> [a folder for every hit as a WAV of its own]
#   e.g. /Applications/Blender.app/Contents/Resources/4.3/python/bin/python3.11 tools/credit_clicks.py source_assets/sounds/credit-click.mp3 source_assets/sounds/credit-hits.wav
#        python3 tools/sound_embed.py source_assets/sounds/credit-hits.wav --name CREDITHITS --keep 11.5 --fade 0.02 --vol 1
# Knob (environment): CC_RING (how long the thud itself lasts: 1) and CC_LEFT (how much of the recording's own ring is left after it: 0 is the brick, 1 the whole ring, which was too much; 0.35 was still a dud),
#   CC_OUT (how soon that ring dies away, s: 0.15 until 2026-12-21).
import os, subprocess, sys, wave
import numpy as np

SRC, OUT = sys.argv[1:3]; APART = sys.argv[3] if len(sys.argv) > 3 else None
RING, LEFT = float(os.environ.get('CC_RING', 1)), float(os.environ.get('CC_LEFT', 0.7)); DIES = float(os.environ.get('CC_OUT', 0.26)); SR, SLOT = 48000, 0.5
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, '<f4').astype(float); x /= abs(x).max(); x = np.concatenate([x, np.zeros(SR // 2)])
rnd = np.random.default_rng(20261217)

def loud(s):                                                 # how loud its first 80 ms are, about as an ear weighs them
    s = np.concatenate([s, np.zeros(SR)]); n = int(0.08 * SR); f = np.fft.rfftfreq(n, 1 / SR) + 1e-6; w = 12194 ** 2 * f ** 4 / ((f ** 2 + 20.6 ** 2) * np.sqrt((f ** 2 + 107.7 ** 2) * (f ** 2 + 737.9 ** 2)) * (f ** 2 + 12194 ** 2))
    return np.sqrt((np.fft.irfft(np.fft.rfft(s[:n]) * w, n) ** 2).mean())
def touch(at, whole, tail, left):                            # the recording from `at` on: untouched for `whole` s, then let go over `tail` s, all but `left` of it, which rings on
    n = int(min(SLOT - 0.02, len(x) / SR - at) * SR); t = np.arange(n) / SR; u = np.maximum(0, t - whole); s = x[int(at * SR):int(at * SR) + n] * ((1 - left) * np.exp(-u / (tail * RING)) + left * np.exp(-u / DIES)) * np.minimum(1, t / 0.0004); return s / loud(s) * 0.1
# the moments its bars touch: the first two are its clacks at their sharpest, the rest the clatter after them
A, A2, B2, B, C2, C = 0.0252, 0.0336, 0.0468, 0.0622, 0.0790, 0.0935; LATER = (A2, B2, B, C2, C)
# each: where it starts, how much of it is whole (s), and its further touches [(s after, how hard)]
METAL = [(A, 0.040, []), (A, 0.012, [(0.031, 0.5)]), (A2, 0.030, []), (A, 0.020, [(0.011, 0.5), (0.052, 0.3)]), (A2, 0.015, [(0.024, 0.6)]), (A, 0.030, [(0.058, 0.4), (0.083, 0.22)]),
         (A, 0.008, [(0.019, 0.7)]), (A2, 0.022, [(0.041, 0.45), (0.066, 0.3)]), (A, 0.016, [(0.038, 0.35), (0.061, 0.45)]), (A2, 0.010, [(0.015, 0.4), (0.034, 0.5)]), (A, 0.024, [(0.070, 0.45)]), (A, 0.010, [(0.026, 0.4), (0.047, 0.28), (0.063, 0.2), (0.075, 0.13)])]
FLOOR = [(A, 0.034, [(0.007, 0.7)]), (A, 0.026, [(0.010, 0.6), (0.048, 0.35)]), (A, 0.040, [(0.005, 0.6), (0.062, 0.3)]), (A, 0.020, [(0.013, 0.8), (0.037, 0.4)])]
TICK = [(C, 0.006, []), (B, 0.005, [(0.024, 0.6)]), (B2, 0.005, [(0.013, 0.8), (0.031, 0.5)]), (C, 0.004, [(0.034, 0.7), (0.057, 0.5), (0.073, 0.3), (0.083, 0.2)]), (C2, 0.008, [(0.009, 0.5)]), (B, 0.004, [(0.028, 0.9), (0.049, 0.4)])]   # (settling: a bar rocking to rest, faster and softer)
SLAM = [(A, 0.045, [(0.004, 0.9), (0.009, 0.8), (0.017, 0.8), (0.029, 0.6), (0.043, 0.6), (0.060, 0.4), (0.078, 0.32), (0.094, 0.22), (0.113, 0.14)])]   # (the whole heap struck: a fistful of them at once)
def hit(at, whole, more, tail, to, left=LEFT):
    h = np.zeros(int((SLOT - 0.01) * SR)); was = at
    for when, hard, frm in [(0, 1, at)] + [(w, v, None) for w, v in more]:
        if frm is None: frm = rnd.choice([m for m in LATER if m != was])
        was = frm; g = touch(frm, whole, tail, left) * hard; i = int(when * SR); g = g[:len(h) - i]; h[i:i + len(g)] += g
    return h * (to / loud(h))                                # (all of a set as loud as each other: how hard each lands is the game's to say)
hits = [hit(*q, 0.019, 0.1) for q in METAL] + [hit(*q, 0.022, 0.115) for q in FLOOR] + [hit(*q, 0.011, 0.08, LEFT / 2) for q in TICK] + [hit(*q, 0.034, 0.16) for q in SLAM]

fade = int(0.06 * SR); sheet = np.zeros(int(len(hits) * SLOT * SR))
for i, h in enumerate(hits): h[-fade:] *= np.linspace(1, 0, fade); k = int(round(i * SLOT * SR)); sheet[k:k + len(h)] = h
top = abs(sheet).max()
def save(path, s):
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s / top * 0.94, -1, 1) * 32767).astype('<i2').tobytes())
save(OUT, sheet)
if APART:
    os.makedirs(APART, exist_ok=True)
    for i, h in enumerate(hits): save(os.path.join(APART, f'{i:02d}.wav'), h)
print(f'{len(METAL)} on metal, {len(FLOOR)} on the floor, {len(TICK)} settling, {len(SLAM)} last: {len(hits)} hits, {len(sheet) / SR:.1f} s')
