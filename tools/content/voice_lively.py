# How lively a voice take sounds, for picking the best of several (voice.mjs, "takes" in voice.json).
# Reads WAV paths on stdin (one a line), prints one JSON line a file: {"spread": semitones, "voiced": seconds, "dur": seconds}.
# spread: how far the voice's pitch moves (the standard deviation of its voiced frames, in semitones from its median). A flat,
# robotic read moves little; an excited one a lot. The pitch is found by autocorrelation, 40 ms windows every 10 ms, 70-400 Hz.
import json
import sys

import numpy as np
import soundfile as sf


def pitch_track(x, sr):
    win, hop = int(0.04 * sr), int(0.01 * sr)
    lo, hi = int(sr / 400), int(sr / 70)
    loud = np.sqrt(np.mean(x ** 2)) + 1e-9
    out = []
    for i in range(0, len(x) - win, hop):
        f = x[i:i + win] * np.hanning(win)
        e = np.sqrt(np.mean(f ** 2))
        if e < loud * 0.35:                      # quiet: no pitch
            continue
        ac = np.fft.irfft(np.abs(np.fft.rfft(f, 2 * win)) ** 2)[:win]
        if ac[0] <= 0:
            continue
        ac = ac / ac[0]
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.45:                         # voiced (clearly periodic)
            out.append(sr / k)
    return np.array(out)


def lively(path):
    x, sr = sf.read(path, dtype='float32', always_2d=True)
    x = x.mean(axis=1)
    if sr > 16000:                               # (16 kHz is plenty for a voice's pitch)
        n = int(len(x) * 16000 / sr)
        x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype('float32')
        sr = 16000
    f0 = pitch_track(x, sr)
    if len(f0) < 20:
        return {'spread': 0.0, 'voiced': 0.0, 'dur': len(x) / sr}
    st = 12 * np.log2(f0 / np.median(f0))
    st = st[np.abs(st) < 12]                     # (octave slips of the tracker are no voice)
    return {'spread': round(float(np.std(st)), 3), 'voiced': round(len(f0) * 0.01, 2), 'dur': round(len(x) / sr, 2)}


for line in sys.stdin.read().split('\n'):
    if line.strip():
        print(json.dumps(lively(line.strip())))
