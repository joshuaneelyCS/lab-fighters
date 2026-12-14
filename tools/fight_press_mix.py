#!/usr/bin/env python3
# Makes the FIGHT button's cinematic hit (the owner's idea, 2026-12-13): their "Fight Button Pressed" punch with their
# announcer saying "Fight!" over it, as one sound. The voice is made big the way trailer voices are: its chest and its edge
# brought up, squeezed so it stays loud and doubled a few notes lower underneath (a giant's shadow of it). It is dry: the owner
# found the voice far too reverberant in a large dark hall (2026-12-13), so the hall (a long echo, convolved with a made-up hall:
# decaying noise) is off for now; FM_WET above 0 brings it back. Under the punch goes a sub-bass drop, the
# "giant punch" you feel more than hear. The punch lands first and the word comes right after it, over its tail: with the two
# on top of each other (and the punch ducked under the word) the owner couldn't hear the punch (2026-12-13), so the voice now
# waits 0.2 s and nothing ducks the punch (FM_DUCK 1; it was 4, with the voice at 0.02 s, 1.35, its double 0.42, the punch 0.9).
# Then the word was barely heard over the menu music: the voice is up 3 dB (FM_VOX 1.4) and the game plays it all twice as loud (vol 0.8).
# Writes a WAV that tools/sound_embed.py then trims, fades and puts in the page as GOSND.
#
#   python3 tools/fight_press_mix.py <fight-press.wav> <fight-announcer.wav> <out.wav>
#   e.g. python3 tools/fight_press_mix.py source_assets/sounds/fight-press.wav source_assets/sounds/fight-announcer.wav source_assets/sounds/fight-cinematic.wav
#        python3 tools/sound_embed.py source_assets/sounds/fight-cinematic.wav --name GOSND --keep 2.4 --fade 0.5 --vol 0.8
# Knobs (environment): FM_VOX_AT (s, when the voice starts after the punch's file start), FM_VOX (voice gain), FM_LOW (the
# lower double's gain), FM_WET (the hall's gain: 0, none, for now; it was 0.35), FM_BOOM (the sub drop's gain), FM_DUCK (how far the punch makes way for the voice: 1, not at all),
# FM_PRESS (the punch's gain).
import os, subprocess, sys, tempfile

PRESS, VOX, OUT = sys.argv[1:4]
E = lambda k, d: float(os.environ.get(k, d))
VOX_AT, VOX_G, LOW_G, WET, BOOM, DUCK, PRESS_G = E('FM_VOX_AT', 0.2), E('FM_VOX', 1.4), E('FM_LOW', 0.3), E('FM_WET', 0), E('FM_BOOM', 0.55), E('FM_DUCK', 1), E('FM_PRESS', 1.0)
HIT = 0.095          # when the punch lands in its file (its loudness jumps 25 dB there)
SR = 44100

def ff(*args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)

with tempfile.TemporaryDirectory() as tmp:
    # the hall: 2.2 s of dark noise dying away, a little different on each side so it is wide, after a 30 ms gap
    ir = os.path.join(tmp, 'hall.wav')
    ff('-f', 'lavfi', '-i', f'anoisesrc=d=2.2:c=pink:r={SR}:a=0.5:s=7', '-f', 'lavfi', '-i', f'anoisesrc=d=2.2:c=pink:r={SR}:a=0.5:s=19',
       '-filter_complex', '[0][1]amerge=inputs=2,volume=\'exp(-t*2.6)\':eval=frame,lowpass=f=5200,highpass=f=180,adelay=30|30,afade=t=in:d=0.012:st=0.03', ir)
    # the sub drop: a deep note falling from 108 to 38 Hz as it dies away, with its octave above so a phone's small speaker,
    # which can't play the note itself, still gives the thud
    ph = '(38*t+(70/7)*(1-exp(-7*t)))'
    one = f'(0.8*sin(2*PI*{ph})+0.3*sin(4*PI*{ph}))*(1-exp(-t*260))*exp(-t*3.6)'
    boom = f"aevalsrc='{one}|{one}':s={SR}:d=1.8"
    fmt = f'aformat=sample_fmts=fltp:sample_rates={SR}:channel_layouts=stereo'
    hall = f'[vr][3:a]afir=dry=1:wet={WET}:irnorm=2[hall];' if WET > 0 else '[vr]volume=0[hall];'   # (no hall: silent, so the mix below stays the same)
    g = (f'[0:a]{fmt},volume={PRESS_G}[press];'
         f'[1:a]{fmt},highpass=f=95,equalizer=f=190:t=q:w=1.1:g=3.5,equalizer=f=3300:t=q:w=1.3:g=4,'
         f'acompressor=threshold=0.1:ratio=4:attack=3:release=140:makeup=2.2,volume={VOX_G},adelay={int(VOX_AT * 1000)}:all=1,apad=whole_dur=3.6,asplit=4[vd][vl][vr][vk];'   # padded, so the hall's tail and the duck run on past the word
         f'[vl]asetrate={SR}*0.8,aresample={SR},atempo=1.25,lowpass=f=3000,volume={LOW_G}[low];'   # four notes lower, same length
         f'{hall}'
         f'[2:a]{fmt},adelay={int(HIT * 1000)}:all=1,volume={BOOM}[boom];'
         f'[press][boom]amix=inputs=2:normalize=0[hits];'
         f'[hits][vk]sidechaincompress=threshold=0.06:ratio={DUCK}:attack=6:release=260:makeup=1[duck];'
         f'[duck][vd][low][hall]amix=inputs=4:normalize=0:duration=longest,'
         f'alimiter=limit=0.9:attack=1.5:release=90:level=disabled[out]')
    ff('-i', PRESS, '-i', VOX, '-f', 'lavfi', '-i', boom, '-i', ir, '-filter_complex', g, '-map', '[out]', '-ar', str(SR), OUT)
print('wrote', OUT)
