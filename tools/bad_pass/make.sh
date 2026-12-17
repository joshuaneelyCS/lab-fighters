#!/bin/sh
# The Bad Pass on Home, from the owner's Meshy model to js/pass-model.js. Headless; about a minute.
#   PY=<python with numpy, scipy and Pillow> sh tools/bad_pass/make.sh [source_assets/bad_pass]
set -e
here=$(cd "$(dirname "$0")" && pwd); src=${1:-$here/../../source_assets/bad_pass}; work=$src/work; mkdir -p "$work"
B="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender} -b --factory-startup -noaudio --python-exit-code 1"; PY=${PY:-python3}
[ -f "$work/rubber.blend" ] || $B "$src/golden-grip-badge.blend" -P "$here/look.py" -- "$work" | grep rubber
$PY "$here/plaque.py" "$work"
$B "$work/rubber.blend" -P "$here/bake.py" -- "$work" | grep -E "LOW|AO"
$PY "$here/pack.py" "$work" "$here/../../js/pass-model.js"
