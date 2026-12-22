#!/bin/bash
# The YouTube banner, from scratch: the robots (the game's own painter), the logo cut out, then the picture.
#   tools/brand/make-banner.sh [work dir]      writes brand/youtube-banner.png (+ -red, + -safe-zones) in the repo
# Needs: node + playwright-core (as the tests), a Python with numpy, pillow and scipy (PY=, default the voicelab venv),
# and source_assets/logo (the owner's logo, not in git). A busy Mac: CHROME_SHELL with the graphics chip (see the tests' notes).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
WORK="${1:-$(mktemp -d)/brand}"; mkdir -p "$WORK" brand
PY="${PY:-$HOME/nova-brain/.venv-voicelab/bin/python}"
echo "work: $WORK"

node tools/brand/robots.mjs "$WORK/robots" tools/brand/banner-robots.json
"$PY" tools/brand/logo.py source_assets/logo/bad-chemistry.webp source_assets/logo/chemistry.webp "$WORK/logo.png"
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-toxic.png" toxic
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-red.png" red
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-guides.png" toxic --guides
# lossless PNGs (well under YouTube's 6 MB), so nothing softens before YouTube's own compression
"$PY" - "$WORK" <<'PYEOF'
import sys, os; from PIL import Image
w = sys.argv[1]
for src, dst in [('banner-toxic', 'youtube-banner'), ('banner-red', 'youtube-banner-red')]:
    Image.open(f'{w}/{src}.png').save(f'brand/{dst}.png', optimize=True)
    mb = os.path.getsize(f'brand/{dst}.png') / 1e6; assert mb < 6, f'{dst}.png is {mb:.1f} MB: YouTube takes at most 6'
Image.open(f'{w}/banner-guides.png').convert('RGB').resize((1280, 720), Image.LANCZOS).save('brand/youtube-banner-safe-zones.jpg', quality=90)
print('brand/youtube-banner.png and the rest written')
PYEOF
