# The clip factory's backup voice (tools/content/voice.mjs runs this): Kokoro, free and allowed in ads (Apache 2.0), run on this
# Mac with MLX. Reads [{text, file}] as JSON on stdin and writes each line as a WAV. It gives no word timings, so voice.mjs
# spreads each line's words over the stretch where it hears speech.
#   <venv>/bin/python tools/content/voice_kokoro.py VOICE SPEED < lines.json
import sys, json
import numpy as np, soundfile as sf
from mlx_audio.tts.utils import load_model

voice, speed = sys.argv[1], float(sys.argv[2])
lines = json.load(sys.stdin)
model = load_model('mlx-community/Kokoro-82M-bf16')
for ln in lines:
    parts = [np.asarray(r.audio, dtype=np.float32) for r in model.generate(text=ln['text'], voice=voice, speed=speed, lang_code='a')]
    sf.write(ln['file'], np.concatenate(parts) if parts else np.zeros(2400, np.float32), 24000)
    print(ln['file'], flush=True)
