# Victory cinematics

After a knockout in a ranked match, the winner's robot gets a short film of its own before the results screen: a cut
through the logo, a moving camera on the robot doing its thing, one hit where the picture freezes into a comic panel with
the name slammed on, then the hero pose held, alive, for a second, and straight on to the results. Nine come with the game; each is a cosmetic you can
win, wear and preview. This explains what they are built from and how to make more.

Files: `js/cine.js` (the engine), `js/cine-room.js` (the room they happen in, and all that flies about), `js/cine-wins.js` (the four films and their moves), `css/cine.css` (the layers, the name,
the preview's SKIP, the profile's Victory row), `tests/victory-cinematic.test.mjs`, `tools/cine/` (headless contact sheets and a
pose lab).

## 1. What the reference footage taught

A compilation of another fighting game's victory animations was studied for how they are put together, not for anything to
copy: a few clips were cut into frames (6 a second) and their sound into a spectrogram and loudness curve. Every clip has the
same five beats, and the timings barely change from character to character:

| Beat | Length | What happens | Why it works |
|---|---|---|---|
| The cut | ~0.6 s | the last hit shatters the screen; black bars wipe across | a hard break: the fight is over, something else starts |
| The breath | ~0.8 s | a plain white card with the series' emblem; a fanfare starts; the announcer names the winner | the only still, quiet moment: it resets your eye and builds anticipation |
| The action | 1.5-2.5 s | fade through white into a close, moving camera: an orbit, a dolly back, a whip pan; low angles that make the character heroic; speed streaks across the background; the character winds up | motion and closeness: the character is the whole frame and the camera is never still |
| The freeze | 1.2-1.7 s | a punch-in on the hit; the picture freezes; a radial burst behind; the character inked dark and high contrast; the name in huge italic letters bottom left; a slow drift zoom; a broadband impact sound | the payoff: the contrast between motion and stillness is the reward. It is a trading card, the moment you would screenshot |
| The hold | 3 s+ | a hard cut to the final pose, alive (breathing, blinking, a small loop); the rank and name slide in; it waits for a press | it lets you enjoy it, and gives control back |

Other things that make it feel rewarding:

- **Anticipation before every release.** A crouch before the jump, a wind-up before the swing, a beat of silence before the hit.
- **The camera does half the acting, and it never stops.** One flight: in close, often from behind or the side; half way round the character while pulling far out, low, the floor tilting; then, in the last fifth of a second, all the way back in, and the picture is taken. Easing to a stop at each point is what makes it look timid.
- **The character fills 60-80% of the frame**, off centre, with the name on the other side.
- **Comedy lives in props and timing** (cans, bombs, something going wrong behind them), never in the camera.
- **Sound carries the structure.** The match's music has already faded; each character has about three seconds of music of its own; the hit is the loudest moment; the music rings away, and in the hold there is only the character.

## 2. Bad Chemistry's version

Same structure, our own world: an underground punk-rock lab, comic-book panels, paint and graffiti, the hazmat robot.

| Their beat | Ours |
|---|---|
| shattered screen, black bars | the logo card wiped on over the arena on a slime-green paint splat (the boot screen's logo) |
| fade through white | the card blown away by a white flash and a bass hit |
| speed streaks | streaks of light rushing past behind the robot, and a real room turning as the camera does |
| the radial burst | a comic burst painted in the winner's **Title Card** colours: rays, ink wedges, halftone dots, paint splats; paint flung out round the robot; a thick ink panel border |
| the inked character | the robot lit at a third with a hot rim in the card's glow: a dark silhouette with a bright edge |
| italic name | the fight posters' own lettering: the winner's name small, clean and upright, as on the versus and results screens, and the film's word (WINS, ROCKS) big under it in the shapes VICTORY is cut from (`LFPresent.word`; capitals only, nothing after them). No graffiti in the words; the Punk's walls keep theirs |
| idle loop | every final pose breathes, nods or looks round; a glint runs across the visor; paint confetti falls |

## 3. How it is built

### Where it sits

`showOver()` in index.html (a ranked match settled) calls `LFUI.results.after(rec)` (js/ui/results.js). That plays the
winner's film, yours or your opponent's, and calls `show(rec)` when it ends, or can't play. Nothing about the
match or the save changes: it only shows what already happened. No film after a draw, a match you left, or an opponent
leaving; none where the robot can't be drawn (no WebGL): straight to the results, as before. `LF_CONFIG.cine` turns them off
(`on: false`) or off when you lose (`onLoss: false`).

While a film is on screen (`LFCine.busy`) the arena under it isn't drawn, so the phone only draws the film.

### The pieces

| Part | What it does |
|---|---|
| Registry | `LFCine.add(def)`, `get`, `list`, `has`, `remove`. A film is data. |
| Components | One beat each (`intro`, `impact`, `finale`, `whoosh`, `steps`, `boom`, `spray`), laid out into the tracks, so a film says "an impact at 3.3 s" instead of thirty keys. Add your own with `LFCine.component(name, f)`. |
| Tracks | Timed keys: `act` (moves, blended), `pos`, `cam`, `time`, `shake`, `zoom`, `light`, `pulse`, `flash`, `bg`, `fx`, `ui`, `sfx`. js/cine.js's header lists every field. |
| Two clocks | Screen time runs the camera, the cuts and the sound; the **story clock** runs the robot and the particles. `time` keys change its speed (0: a freeze; 0.3: slow motion), so a freeze stops the robot and the paint in mid-air while the camera keeps drifting. |
| Moves | Clips on the character rig (`LFAnim.clip`, ANIMATION_GUIDE.md), in js/cine-wins.js. `LFAnim.KIT.gait()` keeps the boots planted while the body walks. Moves blend into each other over `blend` s. |
| Camera | Each key: what it follows (a point or a part of the robot: `head`, `chest`, `handR`, `feet`...), how much height it sees (`h`), from where (`az`, `el`), lens (`fov`), tilt (`roll`), and where the robot sits on the screen (`cx`, `cy`). Eases include `whip`, `snap` and `cut`. **`fly`** is the one to use: keys one after another with it are one smooth curve the camera flies along without stopping at any of them, already moving at the first and still moving at the last (`az` may run past a half turn: it goes right round). A `cut` can share its time with the last key of a flight. After the last key it goes on closing in (`creep`) and turning (`orbit`) a little. |
| Framing guard | Every frame the head is kept below the top edge and the middle off the sides, on any screen shape: the picture moves, then widens. A key with `free: true` is left alone (a deliberate close-up). The lens is never inside the robot or under the floor. |
| Lights | The robot's rim, key, key direction, how lit it is, its glow, the pool of light at its feet, a dim and a colour wash over the backdrop; colours by name from the winner's Title Card (`card`, `cardHot`, `gold`...). `pulse` flickers one (an alarm). |
| The room | `js/cine-room.js`: black concrete in real 3D, the owner's own (the lab's poured floor, made to repeat without a seam by `tools/cine/concrete.py`). The floor is the plane the robot stands on, with a wall on each of its four sides, so the camera can go right round; all are seen by the film's camera on the robot's own canvas, so they line up with the robot at every angle, tilt and lens. It is lit by the film: a pool of light over the robot in the winner's Title Card colour, the robot's rim light from behind, and every fire and explosion, where it goes off. The boots show faintly in the polished patches. `room: {wall: 62, paint: 'graffiti'}` brings the wall close and sprays it (`LFCine.WALLS`). The room is the same whatever Title Card the winner has; only its light changes. What makes a swoop show is what goes past: the strips of light let into the walls (in the robot's rim colour), the sawn joints of the floor, and the dust hanging in the light, which streaks as the camera flies. |
| Flat pictures | Only for the freeze: the comic `burst`, painted once in the card's colours, filling the screen with no room behind it. `bg` keys cut, fade, flash or slam between it and the room (`stage`): cut in on the hit, faded out after it, so the room comes up through it behind the robot; add one with `LFCine.painter`. |
| Effects | Particles in the robot's 3D space, behind or in front of it by depth, plus flat ones on the screen: dust, sparks, glints, light rings, paint splatter, eruptions, explosions, fire, bubbles, confetti, streaks, drips, sprayed tags (they land on the wall where the shot is looking), a bouncing bomb, a thrown flask. `light` and `ring` are light on the room, not things. All of it is one drawing on the robot's canvas, each at its own depth, so an arm hides what is behind it. `pre` fires one already flung out (the freeze). Capped at 520 at once. |
| Props | Real things in the robot's hands (`js/cine-props.js`): the flask and the punk's guitar, the owner's Meshy models, solid and in the robot's own light, so a glove is in front of a string or behind the glass because it is there. `{kind, on, seat, from, to, toss, slosh}`: `on` a joint, `seat` the place on it (`LFProps.seat`). Fixed to the chest, a guitar stays exactly where the hands are, whatever the body does. A bomb is still painted. |
| UI | The logo card, the comic panel, the name, the word, the preview's SKIP (`css/cine.css`). |
| Sound | Recordings made with ElevenLabs for these films (`js/cine-sounds.js`, section 7), fetched at the knockout and unpacked film by film, through the game's own output, so mute works. A cue names one, and its hit lands on the cue's time. If the phone stops to think, the picture catches up with its music. `LFCine.SOUNDS` holds the few that are the game's own recordings; add one with `LFCine.sound(name, f)`. `LFCine.on(f)` hears every cue (the tests use it). |
| Cosmetics | Each film is the cosmetic `victory:<id>` (registered with `LFCosmetics.register`, kept out of the Customize Lab's inventory). |

### Skipping and the way out

After a match nothing skips a film (the owner, 2026-12-17): no SKIP, no NEXT, and taps do nothing. It plays to its end, holds
the pose `wait` s (1) and the results come by themselves; one that hasn't managed to start within 9 s gives way to them. Only a
preview (WIN in the profile, `preview: true`) has SKIP, and there a tap jumps to the held pose at once (every moment before it
done silently) and a second tap closes it. With reduced motion
it opens straight on the held pose, with no particles.

## 4. The nine films

| Film | Rarity, unlock | Shots |
|---|---|---|
| **The Showoff** (`showoff`) | common, everyone's | it strolls in, chest up and in no hurry (5 long planted steps, 0.45 s each: its head hardly sways or rocks, which is what made the walk before it a waddle; since 2026-12-22 it walks tall, not crouched, with long strides, its knees coming up and its arms hanging loose by its sides); the camera low behind it, then round its side to the front, up and away on a tilt; it stops and points straight down the lens; a rush in low, and the freeze lands on the hero pose, index to the sky past its big head; the hold breathes. To the owner's own "An energetic victory" |
| **Experiment Gone Right** (`eureka`) | rare, from cases | from the side, close on a fizzing glass flask, held by the neck, whose green liquid sloshes as it shakes it in front of its visor, and round to the front; it tosses it over its shoulder and dusts off its hands; the camera swings out and far back as a towering toxic eruption goes off behind; it jumps in fright, looks back, then leaps for joy and the camera rushes in; the freeze is the top of the leap, arms in a V; it lands fists on hips. To the owner's own "Vial and Venom": the end of its opening climb, which breaks off a breath before its own hit, the freeze |
| **The Punk** (`punk`) | epic, from cases | a red electric guitar in a graffiti basement at 150 bpm, in three swoops cut together on the beat (up off the floor; round its head; from the guitar's neck out to the far corner of the room on a steep tilt), the rim light changing colour and a tag sprayed on the wall as they go; a windmill; a jump into a deep power stance, the last chord struck as it lands; the freeze as its fist flies up and it snaps its head back; ROCKS and paint dripping down the screen in the hold |
| **The Unbothered** (`chill`) | common, from cases | close on the nails it is checking, the camera drifting round and out until the whole lab blowing up behind it is in the picture: a bomb bounces past, alarms, fire; it buffs its nails, yawns and stretches; a rush in on one lazy thumbs up (the freeze); the alarm keeps going, it waves, it glances back |
| **The Superhero** (`superhero`) | rare, from cases | the camera dives with it from high up behind and round to the floor as it drops onto one knee and a fist, dust and a ring going out; close past the fist and up to its visor as it lifts its eyes and lights up; out to the side as it sinks and shoots straight up, and in underneath it, a fist at the sky (the freeze); it lands and folds its arms |
| **The Smooth One** (`smooth`) | epic, from cases | side on as it moonwalks across, low by its boots and then out to its hips, so its profile shows the glide (the owner, 2026-12-22: from the front it didn't read as a moonwalk), on a 130 bpm groove; the camera comes round and up, high and far on a tilt; a spin, the camera swinging past it, and it stops dead up on its toes, a flat hand at its brim (the freeze); a tip of the helmet, and it stands rocking its knee |
| **The Overload** (`overload`) | epic, from cases | a spiral: from high above it, round and down and in, as it crouches and sparks stream in from all round into a green core in its chest that swells, rings closing in on the beat, shaking worse and worse (the owner, 2026-12-22: it wasn't clear before that the explosion came from it); the blast comes out of it: a flash, a wave across the floor, sparks and pieces flying, and the camera is thrown right back, then in on it flung off the floor, arms out (the freeze); it hangs there, humming. To the owner's own "Gotcha Boss": in on a snare five beats before its drop, the drop is the blast, and the song's own last chord rings on under the picture |
| **The Ninja** (`ninja`) | rare, from cases | it drops into the picture and lands in a low ninja stance, one hand out; in on its eyes over its guard; a punch; a high kick; a crouch, and a jump that spins it 285 degrees in the air, balls it up (its knee in, its boot aimed) and thrusts out into a flying side kick (the freeze: the camera sees the boot from its side, never its flat sole); and it goes on kicking up there in slow motion (0.12) to the end: it never lands. Every move is on a beat of the owner's own song, "Apex Challenger" (140 bpm): `BEAT` and `B1` in js/cine-wins.js |
| **The Highlight** (`highlight`) | rare, from cases | it runs at the camera, hops onto both feet, sits into it with its arms back and goes up and over backward: the owner's action film shot: the camera goes up with it, climbs over it and closes in on its visor, in slow motion (0.15), as it goes over backward; then full speed again, the camera falling away and right back as it comes round; its knees take the landing, and it dabs (the freeze); both palms up: too easy. To the owner's own "Sideline Swagger": a kick on every beat from the push off and through the flip, the song's own two beats of silence as it comes down and lands, and its last hit is the dab. Its height and its turn are worked out from its poses (`over` in js/cine-wins.js): its weight keeps to the arc of a thrown thing, and it turns faster the tighter it is tucked |

## 5. Making a new one

1. **Write its moves** in js/cine-wins.js (or a file of your own loaded after it) as clips: ANIMATION_GUIDE.md, section 3. Pose them in the
   animation lab (`animation-lab/index.html`), and look them over with `node tools/rig/audit.mjs myMove`.
2. **Check the poses** from three sides: `node tools/cine/pose-lab.mjs out.png "M('myMove', 1.2)"`, or as a film strip:
   `node tools/rig/film.mjs myMove`.
3. **Add the film**: `LFCine.add({id, name, short, rarity, unlock, price, icon, word, room, layers, len, wait, props, tracks, beats})`.
   Start from one of the nine. Put the action in 3-3.5 s, the impact near the end of it (`['impact', t, {freeze}]`), the
   `finale` just when the freeze ends, and keep the hold's pose alive. The camera: `fly` keys from the start to the freeze (at least 150 degrees round,
   from close in to 130 or more high, on a tilt), then **the same shot, carried on** (the owner's rule, 2026-12-21: no cut after the slam): `[end, {}, 'stay']`,
   `[end + 1.15, {...}, 'glide']`, a little further round the way it was going, and back until the whole robot is in the picture. The robot has to carry
   on too: no jump in its place or its pose there.
4. **Give it its sound** (section 7): its music as `[t, 'st-<id>']` in `sfx`, and a sound for every step, jump and swing.
5. **Look at it**: `node tools/cine/frames.mjs out all` (or `out myId 1.2 3.4 5.0`) writes frames and a contact sheet, headless.
   Try another phone with `W=375 H=667`, its sharpness with `DPR=2`, another Title Card with `CARD=comic`.
6. **Run the tests**: `node tests/victory-cinematic.test.mjs` checks every frame of every film keeps the winner in the picture on
   three phone sizes, never puts the lens inside the robot, plays through, skips, and stays within the particle budget. `node tests/victory-sounds.test.mjs` checks its sound.
7. **Play it** on the profile (WIN) or in a ranked match.

Rarity is `common`, `rare`, `epic` or `legendary`. `unlock`: `{starter: true}` (everyone's), `{via: ['case']}` (out of a
case: its id goes in `looks.kinds.victory.pool` in js/config.js, and cases give it), `{level: n}`, and `price: {coins}` or `{bucks}` for the
shop (not sold yet); `LFCine.grant(id, how)` hands one out (a case, the shop, an achievement).

## 6. As a cosmetic

- **Owned**: the Showoff is everyone's; the others are won out of cases (`js/core/looks.js`, kept in `pro.looks.own`). One that isn't in the
  cases' pool unlocks at its level or when granted (`victory:<id>` in `pro.cosmetics`, the same record as the lab's items), and is
  available to try while `LF_CONFIG.lab.devUnlockAll` is on, like the lab's.
- **Worn**: the profile's Victory row. Tap to wear or take off (one always stays on); saved as `pro.look.wins`.
- **Random**: each win plays one of those you wear (`LFCine.roll()`).
- **Preview**: WIN on the profile's robot stage plays one over the profile.
- **Online**: your phone sends the one your next win will play (`vic` in the search profile), so your opponent sees the same
  film. The server passes it on once it is deployed (`server/src/index.js`); until then, and for bots, the opponent's film is
  one that always goes with their name.

## 7. Assets that would lift it further

### Animation

- **Motion-captured hero moves** for the robot (Mixamo or similar, put on the rig with tools/rig/mocap.mjs as the dance was): a
  strut, a spin into a point, a guitar windmill, a stretch and yawn. The moves now are keyed by hand.
- **A blink or visor light flicker** for the hold (the visor has no eyes; a light sweeping across it would read as alive).

### Models and effects

- **More real things to hold.** Another Meshy model goes in as the guitar did: `tools/cine/guitar.py` (headless Blender: fewer triangles, its detail kept in textures), then
  `tools/cine/props_pack.py`, a kind in `js/cine-props.js`, a seat in the film. Look at it from any side with `PROPS=<film> FROM=0,0.8,1.6 node tools/cine/pose-lab.mjs out.png "M('punkRiff', 0)"`.
- **A painted comic burst** per Title Card, for the freeze, instead of the generated rays.

### Sound

The owner's rules (2026-12-21): once somebody wins, the match's music fades out. Each film has a short piece of music that suits its character, not a
soundtrack. When it is over there is silence, with only the character moving. Boots, arms and everything the robot does are heard. The photo (the
freeze) is the biggest sound of all.

- `tools/sfx/victory.mjs` makes `js/cine-sounds.js`: what ElevenLabs was asked for (`WORDS`), each film's music (`M`: which take, and how its last hit
  lines up with the freeze), and the rest (`S`: which part of which take, how loud, how much of the room is on it). Move a freeze in js/cine-wins.js
  and `M` has to follow; the test says so if it doesn't.
- **A song of the owner's own** goes in `takes` as `own-<name>.mp3`, and `M` cuts a film's three seconds out of it. A short piece with one clear last hit:
  just `hit` (where that hit is in the file) and `at` (the freeze). A whole song: `join: [[from, to], [from, to]]`, its best bar and then its **own last hit**,
  cut on a downbeat, with the same number of beats between as the song would have had (work out its tempo first, to a hundredth of a beat, from the
  whole file decoded: seeking in an mp3 is not exact). Its real ending rings out by itself, so it never sounds cut off. `glue` puts a little of the
  same room under the last part, `low` and `gain` lift what a phone's speaker loses, `breath: false` leaves out the dip before the photo. Then time the
  film's moves to its beats.
- New takes: `node tools/sfx/victory.mjs --ask <id> <how many>`. They land in `source_assets/sounds/elevenlabs/victory/takes` (never in git); put the one you
  like in the recipe, build, and raise `BANK`'s `?v=` in js/cine.js.
- `node tools/sfx/films.mjs [film ...]` films them with their sound, headless.
- The takes were chosen by measuring them (tempo, where the last hit is, how much a phone's speaker plays), not by ear: the owner's ear decides.

## 8. Limits

- The films are drawn with the robot's own WebGL renderer, not the 3D arena: the room is a floor, four walls and light, with nothing
  standing in it.
- Moves are keyed by hand; extreme poses (arms above the head) don't read on the robot's proportions.
- What flies about is flat pictures placed in 3D: each hides behind the robot's limbs properly, but has no thickness.
- Your opponent's choice reaches you only once the server is deployed with the `vic` field.
- Friend duels and practice matches end on their own screen, without a film.
