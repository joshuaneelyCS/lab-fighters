#!/bin/bash
# The YouTube banner, from scratch: robots (the game's painter), constructs (their models, Blender), the logo, then the picture.
#   tools/brand/make-banner.sh [work dir]      writes brand/youtube-banner.{png,jpg} (+ -red, + -safe-zones) in the repo
# Needs: node + playwright-core (as the tests), Blender, a Python with numpy, pillow and scipy (PY=, default the voicelab venv),
# and source_assets/logo (the owner's logo, not in git). A busy Mac: CHROME_SHELL with the graphics chip (see the tests' notes).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
WORK="${1:-$(mktemp -d)/brand}"; mkdir -p "$WORK/cons" brand
PY="${PY:-$HOME/nova-brain/.venv-voicelab/bin/python}"
BLENDER="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"
echo "work: $WORK"

node tools/brand/robots.mjs "$WORK/robots" tools/brand/banner-robots.json
node tools/brand/glbs.mjs "$WORK/glb"
# name, model, turn, elevation: the side each one shows best (the bomb's smile, the frog's face, the cannon's muzzle)
while read -r name model az el; do
  "$BLENDER" -b --factory-startup --python tools/brand/constructs_render.py -- "$WORK/glb/$model.glb" "$WORK/cons/$name" "$az" "$el" 1000 >/dev/null 2>&1 \
    || { echo "Blender failed on $name"; exit 1; }
  [ -f "$WORK/cons/$name.png" ] || { echo "no picture of $name"; exit 1; }
done <<'LIST'
cannon cannon 125 18
bomb bomb 10 12
bomb2 bomb 300 35
star star 20 58
star2 star 200 40
crawler crawler 200 28
battery battery 15 14
mirror mirror 25 15
hand hand 160 50
bear bear 145 14
egg egg 0 10
frog frog 160 18
fungus fungus 10 18
puffs puffs 0 62
LIST
echo "constructs rendered"
"$PY" tools/brand/logo.py source_assets/logo/bad-chemistry.webp source_assets/logo/chemistry.webp "$WORK/logo.png"
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-toxic.png" toxic
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-red.png" red
"$PY" tools/brand/banner.py "$WORK" "$WORK/banner-guides.png" toxic --guides
# YouTube takes at most 6 MB: the upload copies are JPEG
"$PY" - "$WORK" <<'PYEOF'
import sys; from PIL import Image
w = sys.argv[1]
Image.open(f'{w}/banner-toxic.png').save('brand/youtube-banner-master.png', optimize=True)
Image.open(f'{w}/banner-toxic.png').convert('RGB').save('brand/youtube-banner.jpg', quality=95, subsampling=0, optimize=True)
Image.open(f'{w}/banner-red.png').convert('RGB').save('brand/youtube-banner-red.jpg', quality=95, subsampling=0, optimize=True)
Image.open(f'{w}/banner-guides.png').convert('RGB').resize((1280, 720), Image.LANCZOS).save('brand/youtube-banner-safe-zones.jpg', quality=90)
print('brand/youtube-banner.jpg and the rest written')
PYEOF
