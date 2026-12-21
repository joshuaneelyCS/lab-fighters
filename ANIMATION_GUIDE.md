# Character rig and animation

Every hazmat robot in the game (Home, profile, versus, results, the victory films, the two players in the arena, the DJ, the
crowd) is one mesh on one skeleton, moved by one animation system. This guide is how it works and how to add to it.

- **To add a celebration, emote or reaction:** section 3. One entry in `js/moves.js`; the model and the rig aren't touched.
- **To look at, pose or debug one:** section 5, the animation lab.

## 1. What is where

| File | What it does |
|---|---|
| `js/rig.js` (`LFRig`) | The body. The skeleton, each joint's axes and limits, the solver (pose in, skeleton out), the simplified body that keeps parts out of each other, the skinning (the same maths for the shaders and for tests), and the checks. |
| `js/anim.js` (`LFAnim`) | The animation system. Readable poses, hand shapes and places, easing, keyframes, blending, jumps, layers, secondary motion, events, gestures, a live player, and the audit of a whole clip. |
| `js/moves.js` (`LFMoves`) | The library: every clip the robots share. |
| `js/dances.js` | Motion capture, as clips. Made by `tools/rig/mocap.mjs`; don't edit by hand. |
| `js/cine-wins.js` | The clips that belong to the victory films (CINEMATICS_GUIDE.md). |
| `js/avatar.js` (`LFAvatar`) | The renderer for Home's neighbours: profile, versus, results, films. `js/arena3d.js` draws the same poses in matches. |
| `animation-lab/` | The developers' page for posing, inspecting and checking. Not in the app and not linked from the game. |
| `tools/rig/` | `audit.mjs` (what is wrong with a clip), `film.mjs` (film strips, headless), `mocap.mjs` (Mixamo to clip), `skin.mjs` (paints the mesh to the skeleton), `lab.mjs` (the lab's copy of the mesh). |

**The rule everything rests on:** a pose is a few dozen numbers, and only the solver turns those into a body. No clip, screen or
effect ever moves a mesh part, a bone or a matrix itself. So any pose, however it was made or blended, comes out as a connected
body with limbs of the right length.

```
clip  ->  LFAnim.sample(id, t)  ->  pose (flat numbers)  ->  LFRig.solve  ->  skeleton  ->  LFRig.bones  ->  shader
```

## 2. The rig

### The skeleton

37 joints, one root:

```
pelvis ─ spine ─ chest ─ neck ─ head
   │               └─ clav ─┬─ shoulder          (the armpit: the arm's swing, none of its twist)
   │                        └─ upper ─ fore ─┬─ cuff     (half of the forearm's turn)
   │                                         └─ hand ─┬─ fing ─ ftip      (three fingers)
   │                                                  ├─ index ─ itip
   │                                                  └─ thumb
   ├─ hip                                        (the groin: the leg's swing, none of its twist)
   └─ thigh ─ shin ─ foot ─ toe
```

- **Units and directions:** the robot is 50 tall, z up, facing −y; +x is its **own** left.
- **Axes:** every joint has `b` (bend), `s` (side) and `t` (twist, along the bone), square to each other. The lab draws them red,
  green and blue. Bending is always forward or closing (an elbow, a knee, a fist); turning is always toward its own left for the
  body, and palm-down for a forearm.
- **Limits** are in `LIMITS` in `js/rig.js`, in degrees. A clip may ask for more: the joint eases into its limit instead of stopping
  dead, and the audit says so.
- **`shoulder`, `hip` and `cuff`** aren't joints you pose. They share a limb's twist along its length, so sleeves don't wring.

### What the solver does with a pose

1. **Root, hips, feet.** Feet are planted by default. The hips come down if a foot can't be reached, a back heel comes up in a
   long stride, and the knees bend to fit. With `bal: 1` the hips also move by themselves to keep the weight over the feet.
2. **Spine, chest, neck, head.** One bend for the torso and one for the head, shared over two joints each, so the body curves.
3. **Hands.** A hand is put somewhere: `[out, forward, up]` in the chest's own space (or the floor's, the hips' or the head's). It is
   first moved out of the body if it was aimed inside it. The collar bone lifts and comes forward with the reach. Then the elbow is
   solved, pointed the way you ask, and swung wider if the arm would go through the body.
4. **Wrists and fingers.** From angles, or from where the palm and knuckles should face: the forearm and wrist find the angles.

Bone lengths never change: a hand out of reach stops at arm's length.

### Skin

Up to four joints a vertex, blended as dual quaternions with a share of the usual average mixed in (`CREASE`). Dual quaternions
keep a bent elbow's thickness and a twisted wrist's roundness; the mix stops deep bends ballooning. Four more shapes ride on it:
the chest filling (`puff`), each upper arm's muscle (`lmu`, `rmu`), and squash and stretch (`squash`, volume kept).

### What was wrong before

The audit that led to this rig, in case something like it shows up again:

- **The joints weren't where the body's are.** The "elbow" sat at the wrist cuff, the "hip" at the knee, the shoulder under the
  armpit. Limbs bent in the wrong places, thighs were welded to the pelvis, and raised shoulders caved in. No pose could fix that.
- **Skinning** was a straight average over three joints, so twists wrung out (a wiggle lost 7% of the body's volume; now under 1%).
- **The forearm's turn** was whatever fell out of the maths, so palms and fists faced the wrong way.
- **Nothing had limits,** nothing kept hands out of the helmet, and a hand out of reach was cut off without a word.
- **Home had its own smaller rig,** so the same robot moved differently there.

## 3. Adding an animation

Add a clip to `js/moves.js`. This is a whole one:

```js
// try it: a salute of your own
clip('my-salute', {
  name: 'Salute', tags: ['celebrate'], len: 2.6, loop: {from: 0.6}, base: 'stand',
  keys: [
    [0, {}],
    [0.2, {hips: {drop: 1.4}, torso: {bend: 6}, right: {at: [11.4, 3.6, 17]}}, 'out'],                          // anticipation: it dips
    [0.6, {hips: {drop: 0}, torso: {bend: -7, puff: 0.6}, head: {nod: -5}, left: {on: 'side', hand: 'fist'},
           right: {at: [12.4, 4.6, 33], elbow: [1, 0.1, -0.2], palm: 'down', knuckles: [-0.7, 0.2, 0.7], hand: 'flat'}}, 'settle'],
    [2.2, {keep: true, head: {nod: -2}}],
    [2.6, {keep: true, head: {nod: -5}}]
  ],
  layers: ['breathe'], follow: {head: 0.08},
  events: [[0.45, 'sound', 'whoosh'], [0.6, 'camera', 'shake', {k: 2}]]
});
```

Then:

```bash
node tools/rig/audit.mjs my-salute
```

```bash
node tools/rig/film.mjs salute --n 16
```

The first lists anything wrong with it; the second renders a film strip, off screen. `tests/animation.test.mjs` audits every clip in
the library, so a clip with a fault can't go in unnoticed.

### A clip's fields

| Field | What it is |
|---|---|
| `name`, `tags` | What the menus and the lab call it. Tags: `stand`, `versus`, `celebrate`, `lose`, `cast`, `match`, `move`, `club`, `film`, `tube`. |
| `len`, `loop` | Seconds. `loop: true` goes round all of it; `loop: {from: 0.6}` plays the first 0.6 s once and goes round the rest. |
| `base` | The pose every key is laid on: a name from `LFAnim.POSES` (`rest`, `stand`, `ready`, `proud`) or a pose. |
| `keys` | `[[seconds, pose, how to ease into it], ...]` |
| `tracks` | The same for some parts only, on their own timing: `{head: [...], right: [...]}`. |
| `jumps` | `[[leaves the floor at, seconds in the air, height, {crouch, land, tuck, spin, flip, pre}], ...]`. The crouch, push-off, arc and landing are worked out. `spin` and `flip` are whole turns (the robot keeps the turn after it lands, so nothing unwinds). |
| `layers` | Small motions on top: `breathe`, `sway`, `look`, `shiver`, `bob`, or `['sway', {k: 0.5}]`. |
| `follow` | Secondary motion: `{head: 0.08, wrists: 0.1}`, how many seconds each part trails by. It swings past and settles. |
| `move(u, o, t)` | Numbers set outright, for what keys can't say (u: seconds round the loop, t: seconds since it began, o: the player's options). |
| `add(u, o, t)` | Numbers added on top: a tremble, a beat. `LFAnim.KIT` has `bump`, `pulse`, `beat`, `ring`, `quake`, `gait`. |
| `fade`, `part` | For a gesture over another pose: `[seconds in, seconds out]`, and the parts it takes (`'right'`, `'upper'`...). |
| `events` | `[[seconds, 'sound' \| 'particles' \| 'camera' \| ..., id, data], ...]`. A celebration's `sound` is heard if `LFPresent.SOUNDS` has its id (the YUH's `yuh1`, `yuh2`): the first time round only, wherever the dance is shown (`LFPresent.hear`). |
| `hits` | Seconds at which something is meant to stop dead, so the audit doesn't call it a jerk. |
| `travel` | Units a second it walks. The feet are keyed on the spot and whoever plays it moves the root that fast. |

**Easing:** `io` (both ends, the default), `in`, `out`, `soft`, `back` (a tenth past, and back), `settle` (past, short, still: something
heavy stopping), `throw` and `swing` (`out` and `back` for a whole arm or body: a third of the way to get up to speed), `wind` (a little the
wrong way first), `snap`, `flow` (through the pose without stopping), `lin`, `hold`.

### Writing a pose

By body part, in degrees; leave out what doesn't change from the base.

```js
// try it: every part a pose can have
LFAnim.define('everything', {
  root: {turn: 20},                                  // x, y, z; turn, flip, roll
  hips: {drop: 1.5, shift: 0.8, fwd: 0.3, bend: 4, lean: 5, turn: -10},
  torso: {bend: -6, lean: -8, turn: 12, puff: 0.5},
  head: {nod: -8, tilt: 5, turn: -20},
  left: 'hip',                                       // a named place, with its elbow, palm and hand shape
  right: {on: 'vee', at: [14.6, 2, 33], hand: 'point'},   // a named place, changed
  feet: {at: [1.6, 0], turn: 8},                     // both; or leftFoot and rightFoot: at [out, forward, up], turn, heel, knee,
                                                     // air: 1 for a foot lifted along with the hips (a knee up, a kick: see 'yuh'),
                                                     // square: 1 for a boot that goes with its leg (a kick: without it the boot stays level and its
                                                     // ankle folds; heel then points its toes, + , or pulls them up, -, from there: 'ninja')
  visor: 0.5, balance: 0.5
});
```

- **Hands:** `at: [out, forward, up]`, `with: 'floor' | 'hips' | 'head'` (what the hand goes along with; the chest if not said),
  `elbow: [out, forward, up]` (which way it points), `palm` and `knuckles` (`'in'`, `'out'`, `'fwd'`, `'back'`, `'up'`, `'down'` or a
  direction), or the angles themselves: `turn` (the forearm), `bend` and `side` (the wrist). `shrug`, `reach`, `muscle`, `hand`.
- **Hand shapes** (`LFAnim.HANDS`): `relaxed`, `loose`, `fist`, `tight`, `open`, `flat`, `spread`, `cup`, `point`, `thumb`, `grip`.
  `point` is the glove's one shape of its own: past 60% of `index` the finger is drawn as a straight, round-tipped one (`POINTS` in js/rig.js), since the
  model's own fingers are half closed and looked crooked opened out.
- **Places** (`LFAnim.SPOTS`): `side`, `hip`, `belt`, `knee`, `heart`, `guard`, `chin`, `cheek`, `flex`, `up`, `vee`, `wide`, `out`, `crossed`, `behind`.
- `like: 'proud'` starts from a named pose; `keep: true` starts from the key before; `both` sets two hands alike.
- `LFAnim.mirror(pose)` swaps sides, and `sample(id, t, {mirror: true})` plays any clip the other way round.

New hand shapes and places are one line each in those tables, and every clip can then use them.

### This body's own rules

It isn't a person, and these are what most often go wrong:

- The helmet is 22 across and the arms are 12 long. Hands can't meet above the head or touch its top. A raised hand reads only
  **outside** the helmet: `out` 12.5 or more, `up` to about 36.
- In front, a hand at the middle needs `forward` of 8.5 or more to clear the chest; nothing reaches past about 11.
- The boots are 14 long and turned out. Steps and stances under 1 unit don't read.
- Turn palms with `palm`, not by guessing `turn`.
- **Kneeling** is the knees on the floor, never a deep crouch leaning forward. Lay `...SHINS` (in `js/moves.js`) into the key: it puts both
  shins down with the boots rolled over behind. The hips ride on the knees, so `drop` goes with `fwd` (8.6 at 4.4, 8.9 at 4, 9.5 at 3.2).
  `tests/animation.test.mjs` measures the mesh: the knees touch the floor, and the head stays near them.

### Making it feel good

- **Anticipation, then action.** Give the big move 0.15–0.25 s of going the other way first: `wind`, or a key of its own.
- **Whole body.** Hips and torso move before the hand does. Look at `flex`: the feet widen, the hips shift and counter-turn, the
  chest fills, the head goes to the arm being shown, and only then does the fist squeeze.
- **Weight.** Shift the hips over the standing leg (`shift`), and drop them on a landing or a hit (`drop`).
- **Overlap.** `follow` on the head (about 0.08) and wrists (about 0.06–0.1), so nothing starts and stops all at once.
- **Silhouette.** Fill it with black in your mind: elbows out, hands clear of the body, one clear line.
- **A hold is never still.** `layers: ['breathe']`, or a slow change over the hold.

### Motion capture

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/mixamo_sample.py -- dance.fbx out.json
```

```bash
node tools/rig/mocap.mjs out.json mydance --from 10
```

That writes it to `js/dances.js`, and it is a clip like any other, hopping in from standing and round at the loop. It copies what the
dancer does (where the hips, hands and feet go, what the hands face), not their joints, because the proportions are so different.

## 4. Using clips in the game

```js
LFAnim.sample('flex', t)                     // the pose t seconds in. Pure: the same t is always the same pose
LFAnim.blend(poseA, poseB, k, seconds)       // from one move to another: feet step, hands go round the body
LFAnim.gesture(pose, 'hit', t)               // a short clip laid over whatever it is doing (hits, casts)
LFAnim.events('kneel', before, now)          // what to play between two moments

const m = LFAnim.mover(rest);                // one robot from move to move with no cut: m.go(id, now), m.pose(now). Jumps land, turns are
                                             // finished and never unwound, feet step; it can be told the next thing at any moment (Customize uses it)
const p = LFAnim.player();                   // or let it keep the time
p.on('sound', e => playSound(e.id, e.data)).on('camera', e => shake(e.data.k));
p.play('idle'); p.play('flex');              // blends, taking as long as the furthest hand needs (or {fade: 0.3})
p.layer('wave', {part: 'right'});            // one over another
const pose = p.update(dt);                   // then LFRig.bones(pose), or a figure for LFAvatar's stage
```

- **A celebration players can pick:** add `{id, name}` to `celebrations` in `js/config.js`, and its strongest moment (`freeze`; `tile` if Customize's picture is better at another) to
  `VICTORIES` in `js/present.js`, and its icon to `CELE_IC` in `js/ui/profile.js`. The clip must loop: the winner goes on until the player taps a button.
- **A defeat:** one entry in `DEFEATS` in `js/present.js`. Its thuds and shakes come from the clip's own events.
- **A casting gesture:** `cast('kind', {...})` in `js/moves.js`.
- **Skins** are colours over the same mesh (`LF_CONFIG.skins`), so every clip works with every one.
- **A thing a robot wears** (the DJ's headphones) rides on a joint: `LFRig.matrixOf(bones, joint)`.

## 5. The animation lab

Open `animation-lab/index.html` in a browser; no server needed. `#flex` at the end of the address opens that clip.

- **Clips** on the left, each with a tick, or how many things there are to look at. The timeline shows keys (diamonds), jumps, events
  and, at the bottom, what is wrong and when. Drag along it. Speeds go down to a tenth.
- **View:** the skeleton, every pivot with its axes, the limits of the joint picked, the simplified body (red where two parts are in
  each other), the weight over the soles, the arcs the hands, head and hips draw. Cameras from each side, above, below, as in a
  match, or four at once.
- **Pose it:** drag a handle (a hand, elbow, foot, knee, the hips, chest or head) and the IK follows. Shift-drag moves it toward you
  or away. **Joint** has a slider for each way a joint turns.
- **Poses:** save by name, copy one out as it is written in a clip, or paste one in. **Keys:** add poses at times, play them, and copy
  the result as a clip for `js/moves.js`.
- **Checks:** what is wrong with this pose and with the whole clip. Each one takes you to its moment.
- **into / Blend:** plays the clip into another, to see the change-over.

Keys: Space plays, arrows step a frame (Shift: ten), Z undoes, S A L B W T H F show and hide.

## 6. Checks and tests

`LFRig.check(pose)` and `LFAnim.audit(id)` report:

| Kind | What it means |
|---|---|
| `limit` | a joint asked past what it can do |
| `reach` | a hand or foot aimed further than the limb goes |
| `clip` | a hand, arm or leg inside the body or the helmet |
| `floor` | something under the floor |
| `balance` | standing still with the weight outside the feet |
| `slide` | a planted foot sliding |
| `pop` | a part jumping from one frame to the next |

```bash
node tests/rig.test.mjs
```

```bash
node tests/animation.test.mjs
```

```bash
node tests/animation-lab.test.mjs
```

The first two need no browser and take seconds. Between them: limbs never change length, no joint passes its limits, planted feet
stay put, hands stay out of the body, nothing jumps between any two poses or clips, the body keeps its volume, every clip is
clean, and this guide's examples run. `KNOWN` in the second lists the few faults that were looked at and left (the captured dance,
a fall). Clips should not be added to it to make a test pass.

**Speed** (on a Mac): about 10 µs to solve a body, and 0.1 ms for the heaviest clip. Nine robots take 0.3 ms more script a frame
than the old system did, and the same time on the GPU. Nothing is uploaded per frame but the palette (76 vec4s).

## 7. Changing the body

- **Move a joint or change a limit:** `AT` or `LIMITS` in `js/rig.js`, then `node tools/rig/skin.mjs` if a joint moved.
- **A new model of the robot:** make it as before (`tools/blender/lumen_bot.py`, `tools/lumen_embed.py`, `tools/hand_rig.py`,
  `tools/blender/lumen_tidy.py`), then **last** `node tools/rig/skin.mjs`, which paints it to this skeleton and refreshes the lab's copy.
- **Another character** of about this shape can use the same clips: give it the same joint names in the same places relative to its
  body, and paint it with `skin.mjs`.
- **Its look** (white suit, polished helmet, silver frame, glass) is `js/bot-skin.js`, painted by `tools/robot_skin.py`, lit by `FS` in `js/avatar.js`.
- **In a match** it is drawn from `js/bot-lod.js`: the same mesh with fewer triangles, and fewer still for its shadow. After the mesh or the skin is made again, run `node tools/rig/lod.mjs`.
  A new mesh needs it made again: `tools/rig/dump.mjs`, `tools/blender/robot_unwrap.py`, `tools/robot_skin.py` (its header has the lines). New weights don't.
  Materials only: the suit's design stays plain.
- After any of these, run the three tests, and bump the `?v=` on the scripts in `index.html`.
