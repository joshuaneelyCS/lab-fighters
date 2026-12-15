# Puts the home screen's live robot (also the player's avatar, js/avatar.js) into index.html: one line, const LUMENBOT = {...}, right after the painting (HOMEPIC).
#
#   python3 tools/lumen_embed.py source_assets/lumen_bot/out
#
# The dir holds what tools/blender/lumen_bot.py writes (lumen_bot.bin, matcaps.webp, meta.json) and what
# tools/home_patch.py writes (home_patch.webp). The line already there is replaced; nothing else in the page is touched,
# and the page is read and written in one go (other work may be editing it at the same time).
# Then run python3 tools/hand_rig.py: it gives the gloves the finger bones js/avatar.js poses (embedding drops them),
# then tools/blender/lumen_tidy.py: it makes the robot again from Meshy's model at full detail, its goggles and
# helmet clean (embedding drops that too), and last node tools/rig/skin.mjs: it paints the robot to the character rig's
# skeleton (js/rig.js). ANIMATION_GUIDE.md, section 7.
import base64, json, os, re, sys

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')

def main(d):
    meta = json.load(open(os.path.join(d, 'meta.json')))
    b64 = lambda f: base64.b64encode(open(os.path.join(d, f), 'rb').read()).decode()
    keep = {k: meta[k] for k in ('verts', 'tris', 'q', 'height')}
    keep['joints'] = meta['joints']
    keep['bones'] = meta['bones']      # the whole skeleton, for the avatar (js/avatar.js); its weights follow the home's in the mesh
    line = (f"const LUMENBOT = {{meta: {json.dumps(keep, separators=(',', ':'))}, "
            f"mesh: '{b64('lumen_bot.bin')}', mc: 'data:image/webp;base64,{b64('matcaps.webp')}', "
            f"patch: 'data:image/webp;base64,{b64('home_patch.webp')}'}};")
    html = open(PAGE, encoding='utf-8').read()
    pat = re.compile(r'^const LUMENBOT = .*$', re.M)
    if pat.search(html): html = pat.sub(lambda _: line, html, count=1); how = 'replaced'
    else:
        m = re.search(r"^const HOMEPIC = .*$", html, re.M)
        if not m: sys.exit('index.html has no HOMEPIC line to put the robot after')
        html = html[:m.end()] + "\n// The home screen's robot, live (tools/blender/lumen_bot.py, tools/home_patch.py): its mesh, matcaps, and the\n// painting with the painted robot taken out, which the live one stands in front of.\n" + line + html[m.end():]
        how = 'added'
    with open(PAGE + '.tmp', 'w', encoding='utf-8') as f: f.write(html)
    os.replace(PAGE + '.tmp', PAGE)
    print(f'LUMENBOT {how}: {len(line) // 1024} KB')

if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit('usage: lumen_embed.py <dir>')
    main(sys.argv[1])
