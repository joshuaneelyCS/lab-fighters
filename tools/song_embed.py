# Puts a match song (LF_CONFIG.songs) into js/songs/<id>.js, which the game loads in the background when a match needs it
# (the iPhone app's bundle copies it with js/).
#
#   python3 tools/song_embed.py <track> --id bass-house --name "Noxinity" --bpm 128 --t0 0.43 --drop 8 --loop 16 56 [--q 6]
#
# The Sandbox's own music (not a record: SBMUS in index.html) goes in the same way, with its bass taken down (--af, an ffmpeg
# filter chain applied before it is encoded), as the owner asked:
#   python3 tools/song_embed.py "Lab Game Loop.m4a" --id lab-loop --name "Lab Game Loop" --bpm 102.52 --t0 0.04 --drop 3 --loop 3 19 \
#     --af "highpass=f=30:p=2,bass=g=-5:f=120:t=s:w=0.7,treble=g=-2:f=7000:t=s:w=0.7"
#
# Any track ffmpeg reads (Suno's .m4a included) is decoded to 44.1 kHz stereo, then encoded as MP3 with lame (VBR quality --q):
# the one format every browser, the iPhone and the headless test browser all decode.
# The beat grid: bpm, and t0, the second bar 1 starts (find it from the drop: the first kick of the drop is a downbeat).
# drop: the bar where the beat comes in after the intro. The match starts the song so that this bar lands just as the striped
# wall drops ("Go!"). loop A B: if a match outlasts the song, at the start of bar B it crossfades (one beat) into bar A, which
# must sit at the same place in its phrase (B - A a multiple of 8), so the swap is not heard.
# Then the song is listened to for its light show on the arena (tools/song_show.mjs: js/song-shows.js).
import argparse, base64, json, os, subprocess, tempfile

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('track'); ap.add_argument('--id', required=True); ap.add_argument('--name', required=True)
    ap.add_argument('--bpm', type=float, required=True); ap.add_argument('--t0', type=float, required=True)
    ap.add_argument('--drop', type=int, required=True); ap.add_argument('--loop', type=int, nargs=2, required=True)
    ap.add_argument('--q', type=int, default=6); ap.add_argument('--af', default=None)
    ap.add_argument('--late', type=float, default=None)   # s the kicks land after the grid, when the grid was measured and song_show.mjs misreads them (a bass that ducks under the kick)
    ap.add_argument('--phrase', action='store_true')   # bars A and B both start a phrase, though a song with an odd bar puts them another number apart than a multiple of 8
    a = ap.parse_args()
    with tempfile.TemporaryDirectory() as d:
        wav, mp3 = os.path.join(d, 's.wav'), os.path.join(d, 's.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.track] + (['-af', a.af] if a.af else []) + ['-ar', '44100', '-ac', '2', wav], check=True)
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], check=True, capture_output=True, text=True).stdout)
        subprocess.run(['lame', '--quiet', '-V', str(a.q), '-q', '2', wav, mp3], check=True)
        data = open(mp3, 'rb').read()
    bar = 240 / a.bpm
    if ((a.loop[1] - a.loop[0]) % 8 and not a.phrase) or a.t0 + (a.loop[1] - 1) * bar >= dur: raise SystemExit('--loop: B - A must be a multiple of 8 bars (or --phrase), and bar B inside the track')
    meta = json.dumps({'name': a.name, 'bpm': a.bpm, 't0': a.t0, 'drop': a.drop, 'loop': a.loop, 'dur': round(dur, 3), **({} if a.late is None else {'late': a.late})})[1:-1]
    js = (f"// A match song (LF_CONFIG.songs): made by tools/song_embed.py, not by hand. bpm and t0 are its beat grid (bar 1 starts t0 s in); drop,\n"
          f"// the bar the beat comes in; loop [A, B], at bar B it crossfades back into bar A.\n"
          f"(window.LF_SONGS = window.LF_SONGS || {{}})[{json.dumps(a.id)}] = {{{meta}, src: 'data:audio/mpeg;base64,{base64.b64encode(data).decode()}'}};\n"
          f"window.dispatchEvent(new CustomEvent('lf-song', {{detail: {json.dumps(a.id)}}}));\n")
    out = os.path.join(ROOT, 'js', 'songs', a.id + '.js')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(js); os.replace(tmp, out)
    print(f'js/songs/{a.id}.js: "{a.name}", {a.bpm:g} bpm, drop at bar {a.drop} ({a.t0 + (a.drop - 1) * bar:.2f} s), loop {a.loop[1]} -> {a.loop[0]}, {dur:.1f} s, MP3 {len(data) // 1024} KB')
    # what is in it, for the arena's light show (js/song-shows.js)
    subprocess.run(['node', os.path.join(ROOT, 'tools', 'song_show.mjs')], check=True)

if __name__ == '__main__':
    main()
