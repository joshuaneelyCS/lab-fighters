#!/usr/bin/env python3
# The match's countdown voice (the owner's ask, 2026-12-14): their announcer saying "Three, two, one, FIGHT!", made to sound
# like it comes over the match's loudspeakers, big. The clip is cut into its four words (at the middle of each gap between
# them), and each word gets the same treatment, with its own tail, so the game can play each one as its number slams in:
#   - the loudspeaker: the rumble under 110 Hz and the fizz over 9 kHz taken off (what a big PA horn can't play), its chest and its
#     edge brought up, squeezed so it stays loud, and driven a little into the horn (a touch of grit);
#   - big: doubled a few notes lower underneath, quietly (a giant's shadow of it);
#   - the arena: the PA's sound coming back off the far stands (three echoes, each darker and softer) and a short room after
#     it. This is "a little": the owner found a long dark hall far too much on the FIGHT button's voice (2026-12-13), and asked
#     here only for "a little reverb, like it's on the loudspeakers". The knobs below turn each part up or down.
# Writes <out>/count-3.wav, count-2.wav, count-1.wav and count-fight.wav, which tools/sound_embed.py then puts in the page as
# ANN3, ANN2, ANN1 and ANNFIGHT. Any other recording of separate lines goes the same way, given its lines' names and a prefix:
# the knockout's three lines (2026-12-14: "Chain Reaction", "Total Meltdown", "System Overload") are ko-1.wav, ko-2.wav and
# ko-3.wav, put in the page as KOLINE1-3.
#
#   python3 tools/announcer_pa.py <announcer.mp3> <outdir> [names, comma-separated: 3,2,1,fight] [prefix: count-]
#   e.g. python3 tools/announcer_pa.py source_assets/sounds/countdown-announcer.mp3 source_assets/sounds
#        python3 tools/sound_embed.py source_assets/sounds/count-3.wav --name ANN3 --keep 1.3 --fade 0.45 --vol 0.7   (and 2, 1, fight)
#        python3 tools/announcer_pa.py source_assets/sounds/ko-announcer.mp3 source_assets/sounds 1,2,3 ko-
# Knobs (environment): PA_LOW (the lower double's gain, 0.22), PA_ECHO (the stands' echoes, 0.3), PA_ROOM (the room's gain,
# 0.16), PA_DRIVE (how hard it drives the horn, 1.6), PA_CUTS (the cut points in s, one fewer than the lines, found from the
# gaps if not given).
import os, re, subprocess, sys, tempfile

SRC, OUT = sys.argv[1:3]
E = lambda k, d: float(os.environ.get(k, d))
LOW_G, ECHO, ROOM, DRIVE = E('PA_LOW', 0.22), E('PA_ECHO', 0.3), E('PA_ROOM', 0.16), E('PA_DRIVE', 1.6)
SR, TAIL = 44100, 1.1           # each word keeps 1.1 s after it for its echoes and room
NAMES = sys.argv[3].split(',') if len(sys.argv) > 3 else ['3', '2', '1', 'fight']
PREFIX = sys.argv[4] if len(sys.argv) > 4 else 'count-'

def ff(*args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)

def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

def cuts():                      # the middle of each gap between the lines
    if os.environ.get('PA_CUTS'): return [float(x) for x in os.environ['PA_CUTS'].split(',')]
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', SRC, '-af', 'silencedetect=n=-35dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    gaps = [(s, e) for s, e in zip(st, en) if s > 0.05]   # (not the quiet before the first word)
    k = len(NAMES) - 1
    if len(gaps) < k: sys.exit(f'expected {k} gaps between {len(NAMES)} lines, found {len(gaps)}: {gaps}')
    return [(s + e) / 2 for s, e in gaps[:k]]

os.makedirs(OUT, exist_ok=True)
C = cuts(); bounds = [0.0] + C + [dur(SRC)]
print('cuts', ['%.3f' % c for c in C])
with tempfile.TemporaryDirectory() as tmp:
    # the room: 0.9 s of noise dying away fast, a little different on each side so it is wide, after 18 ms
    ir = os.path.join(tmp, 'room.wav')
    ff('-f', 'lavfi', '-i', f'anoisesrc=d=0.9:c=pink:r={SR}:a=0.5:s=5', '-f', 'lavfi', '-i', f'anoisesrc=d=0.9:c=pink:r={SR}:a=0.5:s=23',
       '-filter_complex', '[0][1]amerge=inputs=2,volume=\'exp(-t*5.5)\':eval=frame,lowpass=f=4800,highpass=f=260,adelay=18|18,afade=t=in:d=0.01:st=0.018', ir)
    fmt = f'aformat=sample_fmts=fltp:sample_rates={SR}:channel_layouts=stereo'
    for i, name in enumerate(NAMES):
        a, b = bounds[i], bounds[i + 1]
        g = (f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,{fmt},afade=t=in:d=0.006,afade=t=out:st={max(0, b - a - 0.02)}:d=0.02,apad=pad_dur={TAIL},'
             # the loudspeaker
             f'highpass=f=110:p=2,lowpass=f=9000,equalizer=f=210:t=q:w=1.0:g=3,equalizer=f=520:t=q:w=1.2:g=-2,equalizer=f=2700:t=q:w=1.1:g=5,'
             f'acompressor=threshold=0.09:ratio=5:attack=2:release=120:makeup=2.4,volume={DRIVE},asoftclip=type=tanh,volume={1 / DRIVE:.3f},'
             f'asplit=4[dry][lo][ec][rm];'
             f'[lo]asetrate={SR}*0.84,aresample={SR},atempo=1.19,lowpass=f=2600,volume={LOW_G}[low];'   # three notes lower, same length
             # the far stands: three echoes, each later, darker and softer
             f'[ec]highpass=f=300,asplit=3[e1][e2][e3];'
             f'[e1]lowpass=f=3600,adelay=115:all=1,volume={ECHO}[f1];'
             f'[e2]lowpass=f=2800,adelay=245:all=1,volume={ECHO * 0.55:.3f}[f2];'
             f'[e3]lowpass=f=2100,adelay=390:all=1,volume={ECHO * 0.28:.3f}[f3];'
             f'[f1][f2][f3]amix=inputs=3:normalize=0[echo];'
             f'[rm][1:a]afir=dry=0:wet=1:irnorm=2,volume={ROOM}[room];'
             f'[dry][low][echo][room]amix=inputs=4:normalize=0:duration=first,alimiter=limit=0.92:attack=1:release=80:level=disabled[out]')
        dst = os.path.join(OUT, f'{PREFIX}{name}.wav')
        ff('-i', SRC, '-i', ir, '-filter_complex', g, '-map', '[out]', '-ar', str(SR), dst)
        print('wrote', dst, '%.2f s' % dur(dst))
