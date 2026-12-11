# Puts an atom's rendered sheet into index.html: one line, ATOMS.<symbol> = {...}, in the atoms' own script block.
#
#   python3 tools/atom_embed.py source_assets/<name> [more dirs...]
#
# Each dir holds what tools/blender/atom.py writes: <symbol>.webp (ROLL frames in one row, FR px square; frame i rolled
# 360 i / ROLL degrees clockwise about the line of sight, lit from the same side) and meta.json {sym, roll, fr, c, r, reach}.
# An atom already embedded has its line replaced; a new one goes after the last. Nothing else in the page is touched,
# and the page is read and written in one go (other work may be editing it at the same time).
import base64, json, os, re, sys

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
ANCHOR = 'const ATOMS = {};'

def line_for(d):
    m = json.load(open(os.path.join(d, 'meta.json')))
    sym = m['sym']
    pic = os.path.join(d, sym + '.webp')
    b64 = base64.b64encode(open(pic, 'rb').read()).decode()
    c = [round(v, 1) for v in m['c']]
    return sym, (f"ATOMS.{sym} = {{roll: {int(m['roll'])}, fr: {int(m['fr'])}, c: [{c[0]}, {c[1]}], r: {round(m['r'], 1)}, "
                 f"src: 'data:image/webp;base64,{b64}'}};"), os.path.getsize(pic)

def main(dirs):
    rows = [line_for(d) for d in dirs]
    html = open(PAGE, encoding='utf-8').read()
    if ANCHOR not in html: sys.exit('index.html has no atoms block (' + ANCHOR + ')')
    for sym, line, size in rows:
        pat = re.compile(r'^ATOMS\.' + re.escape(sym) + r' = .*$', re.M)
        if pat.search(html): html = pat.sub(lambda _: line, html, count=1); how = 'replaced'
        else:
            # after the anchor and any ATOMS.* lines that follow it
            i = html.index(ANCHOR) + len(ANCHOR)
            while html.startswith('\nATOMS.', i): i = html.index('\n', i + 1)
            html = html[:i] + '\n' + line + html[i:]; how = 'added'
        print(f'{sym}: {how} ({size // 1024} KB webp)')
    with open(PAGE + '.tmp', 'w', encoding='utf-8') as f: f.write(html)
    os.replace(PAGE + '.tmp', PAGE)

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__ if __doc__ else 'usage: atom_embed.py <dir>...')
    main(sys.argv[1:])
