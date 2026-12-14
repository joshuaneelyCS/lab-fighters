#!/usr/bin/env python3
# The countdown's beeps (the owner's "321 Beep and Horn.wav", 2026-12-14): three beeps a second apart, then a horn on the
# fourth second. The game plays each on its own beat, as each number slams in (countSnd), so it stays in step even if a frame
# runs late: this cuts the file at each hit. The three beeps are the same sound, so only the first is kept and played three
# times; if they ever differ, cut each one the same way.
# Writes <out>/count-beep.wav and <out>/count-horn.wav, which tools/sound_embed.py puts in the page as COUNTBEEP and COUNTHORN.
#
#   python3 tools/count_beeps.py <321 Beep and Horn.wav> <outdir>
#   e.g. python3 tools/count_beeps.py source_assets/sounds/count-beeps.wav source_assets/sounds
#        python3 tools/sound_embed.py source_assets/sounds/count-beep.wav --name COUNTBEEP --keep 0.95 --fade 0.25 --vol 0.42
#        python3 tools/sound_embed.py source_assets/sounds/count-horn.wav --name COUNTHORN --keep 2.0 --fade 0.7 --vol 0.5
import os, struct, subprocess, sys

SRC, OUT = sys.argv[1:3]
SR = 44100
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
a = struct.unpack(f'{len(raw) // 4}f', raw)
th = max(abs(x) for x in a) * 0.05
hits, i = [], 0
while len(hits) < 4 and i < len(a):   # each hit: the first sample over 5% of the peak, at least 0.6 s after the last one
    if abs(a[i]) >= th: hits.append(i / SR); i += int(0.6 * SR)
    else: i += 1
if len(hits) < 4: sys.exit(f'expected 3 beeps and a horn, found {len(hits)} hits: {hits}')
print('hits at', ['%.3f s' % h for h in hits])
os.makedirs(OUT, exist_ok=True)
def cut(name, t0, t1=None):
    dst = os.path.join(OUT, name)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-af', f'atrim={t0}' + (f':{t1}' if t1 else '') + ',asetpts=PTS-STARTPTS', dst], check=True)
    print('wrote', dst)
cut('count-beep.wav', hits[0], hits[1] - 0.005)
cut('count-horn.wav', hits[3])
