# ElevenLabs sounds for the moments that had a code-made beep

Sounds for the owner to review. **None of them is in the game until the owner has picked it.**

| File | What it does |
|---|---|
| `sounds.mjs` | the list: 113 moments, when each plays, the hook it belongs to, and what ElevenLabs is asked for |
| `make.mjs` | makes them: asks, trims, sets an even loudness, ranks the takes and puts the best in `ready/` |
| `listen.swift` | Apple's sound classifier, on this Mac; `make.mjs` ranks with it. Nobody has heard a take until the owner does |
| `films.mjs` | the four victory films with the new sounds laid on their cues (headless) |
| `page.mjs`, `page.html` | the owner's listening page, as a folder to put up as a **private** artifact |

```bash
node tools/sfx/make.mjs crawler-bite --again
```

makes new takes of one sound (about 11 credits a second of sound; the old takes stay in the running). `--takes 0` ranks again without paying.

Everything lands in `source_assets/sounds/elevenlabs/`, never in git. From a scratch copy of the repo, point `LF_SFX` at that folder. The key is `~/.lab-fighters/elevenlabs.key`.

## After the owner has picked

Each pick is a document in the page's database, `picks/<sound id>`: `pick` is `a`, `b`, `all` (a set of variations) or `redo`, with a `note`, and `takes` names the files it was about.

1. **Redo:** change the sound's words in `sounds.mjs` from the note, make it again, build the page and put up the files that changed.
2. **Picked:** put `ready/<id>-<pick>.wav` in the game.
   - Cards, matches and menus: `tools/sound_embed.py`, then the name in `SFXREC` in `index.html`. One hook often serves several moments (`glass`, `splash`, `fizz`): give each its own name first.
   - Versus and results: `LFPresent.SOUNDS` in `js/present.js`. Victory films: `LFCine.sound(name, file)` in `js/cine.js`.
   - `tLoud` in `list.json` is when a sound's loudest moment comes, in seconds. Time the animation to it.
3. Tick it off in `SOUNDS_TO_MAKE.md`.

## The licence

ElevenLabs' sound effects may be used in a game on the owner's plan, but not handed out as sound files or a library. So the listening page stays private, and the raw files stay out of this repo. Its **Music** has tighter terms for games, so the stingers and beats here were made with the sound effects model instead. (Terms read 18 December 2026.)
