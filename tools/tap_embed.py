# Puts the tap sound into index.html: one line, const TAPSND = {...}, right before the sound code (`// ---------- sound ----------`).
#
#   python3 tools/tap_embed.py "<tap.wav>" [--keep 0.3] [--fade 0.1] [--rate 22050] [--vol 0.3]
#
# The sound is kept as raw 16-bit samples (stereo, little-endian, interleaved) so the game builds its buffer the moment the
# first tap needs it: no decoding to wait for, and nothing a phone might not decode. afconvert (macOS) resamples it to --rate
# (a tap has next to nothing above 8 kHz); then it is cut to its first --keep seconds, faded out over the last --fade of them,
# and its peak raised to full scale. vol is how loud the game plays it, against the game's other sounds.
# The line already there is replaced; nothing else in the page is touched, and the page is read and written in one go.
import argparse, array, base64, os, re, subprocess, sys, tempfile, wave

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
MARK = '// ---------- sound ----------'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('wav'); ap.add_argument('--keep', type=float, default=0.3); ap.add_argument('--fade', type=float, default=0.1)
    ap.add_argument('--rate', type=int, default=22050); ap.add_argument('--vol', type=float, default=0.3)
    a = ap.parse_args()
    with tempfile.TemporaryDirectory() as d:
        out = os.path.join(d, 't.wav')
        subprocess.run(['afconvert', '-f', 'WAVE', '-d', f'LEI16@{a.rate}', '-c', '2', '--src-complexity', 'bats', '-r', '127', a.wav, out], check=True)
        w = wave.open(out); ch, sr, n = w.getnchannels(), w.getframerate(), w.getnframes()
        s = array.array('h', w.readframes(n))
    if sys.byteorder == 'big': s.byteswap()
    keep, fade = min(n, round(a.keep * sr)), round(a.fade * sr)
    s = s[:keep * ch]
    peak = max(1, max(abs(v) for v in s))
    k = 32000 / peak
    out = array.array('h', [0] * len(s))
    for i in range(keep):
        f = k * (min(1.0, (keep - i) / fade) if fade else 1.0) ** 2   # a smooth fade to nothing at the end
        for c in range(ch):
            out[i * ch + c] = max(-32767, min(32767, round(s[i * ch + c] * f)))
    if sys.byteorder == 'big': out.byteswap()
    line = (f"const TAPSND = {{rate: {sr}, ch: {ch}, vol: {a.vol:g}, pcm: '{base64.b64encode(out.tobytes()).decode()}'}};"
            "   // the tap sound: made by tools/tap_embed.py, not by hand")
    html = open(PAGE, encoding='utf-8').read()
    if re.search(r'^const TAPSND = .*$', html, flags=re.M):
        html = re.sub(r'^const TAPSND = .*$', lambda m: line, html, count=1, flags=re.M)
    else:
        assert html.count(MARK) == 1, 'the sound section was not found'
        html = html.replace(MARK, line + '\n' + MARK, 1)
    tmp = PAGE + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(html); os.replace(tmp, PAGE)
    print(f'TAPSND: {keep / sr:.2f} s, {ch} ch at {sr} Hz, peak raised x{k:.1f}, {len(out) * 2 // 1024} KB of samples, vol {a.vol:g}')

if __name__ == '__main__':
    main()
