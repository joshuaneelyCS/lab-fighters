# Puts the menu music into js/music.js, which the page loads in the background (and the iPhone app's bundle copies with js/).
#
#   python3 tools/music_embed.py <track.wav> --bpm 132 --bars 44 --intro 2 [--name "Calculated Tension"] [--q 6]
#
# Encodes the track as MP3 with lame (VBR quality --q, 44.1 kHz): the one format every browser, the iPhone and the headless
# test browser all decode. bpm and bars are the track's beat grid (bar 1 starts at 0 s), and intro is how many bars its quiet
# opening lasts: the game starts each new pass of the loop that many bars before the old one ends, so the new opening plays
# under the old ending, in step, and the beat comes in just as the old pass finishes.
import argparse, base64, json, os, subprocess, tempfile

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'music.js')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('wav'); ap.add_argument('--bpm', type=float, required=True); ap.add_argument('--bars', type=int, required=True)
    ap.add_argument('--intro', type=int, default=1)
    ap.add_argument('--name', default=None); ap.add_argument('--q', type=int, default=6)
    a = ap.parse_args()
    name = a.name or os.path.splitext(os.path.basename(a.wav))[0]
    with tempfile.TemporaryDirectory() as d:
        mp3 = os.path.join(d, 'm.mp3')
        subprocess.run(['lame', '--quiet', '-V', str(a.q), '-q', '2', '--resample', '44.1', a.wav, mp3], check=True)
        data = open(mp3, 'rb').read()
    meta = json.dumps({'name': name, 'bpm': a.bpm, 'bars': a.bars, 'intro': a.intro})[1:-1]
    js = ('// The menu music: made by tools/music_embed.py, not by hand. bpm and bars are its beat grid (bar 1 at 0 s); intro, how many bars its opening lasts.\n'
          f"window.LF_MUSIC = {{{meta}, src: 'data:audio/mpeg;base64,{base64.b64encode(data).decode()}'}};\n")
    tmp = OUT + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(js); os.replace(tmp, OUT)
    print(f'js/music.js: "{name}", {a.bpm:g} bpm, {a.bars} bars ({a.intro} of intro), MP3 {len(data) // 1024} KB')

if __name__ == '__main__':
    main()
