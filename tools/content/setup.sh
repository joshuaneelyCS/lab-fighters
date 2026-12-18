#!/bin/bash
# Sets up what the clip factory needs on this Mac (tools/content/README.md): its own Python (~/.lab-fighters/content-venv)
# with Pillow for the editor and the free Kokoro voice (MLX, about 700 MB with its model, downloaded once from Hugging Face).
# ffmpeg (Homebrew) and the tests' headless browser must already be here.
set -e
V="${LF_CONTENT_VENV:-$HOME/.lab-fighters/content-venv}"
command -v ffmpeg >/dev/null || { echo "ffmpeg is missing: brew install ffmpeg"; exit 1; }
[ -x "$V/bin/python" ] || uv venv -q "$V" --python 3.13
uv pip install -q --python "$V/bin/python" pillow numpy soundfile mlx-audio "misaki[en]"
# spaCy's transformer add-on calls torch.jit.script, which torch no longer has; the voice doesn't need it
uv pip uninstall -q --python "$V/bin/python" spacy-curated-transformers curated-transformers curated-tokenizers 2>/dev/null || true
cd "$(dirname "$0")/../.."
VIRTUAL_ENV="$V" PATH="$V/bin:$PATH" node tools/content/voice.mjs --engine kokoro "Ready." >/dev/null && echo "Clip factory ready ($V)"
