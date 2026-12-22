# Bad Chemistry: Arena Asset Guide

How to make models, pictures and whole arenas for Bad Chemistry's modular 3D arena, with Meshy, Blender, ChatGPT or any tool that writes glTF.
Written so a person or an AI tool can follow it without reading the game's code.
Every number here is the one the game uses. The source of truth is `js/arena-kit.js` (`WORLD`, `BUDGET`, the catalogue and the checks).

**What this is.** A battle is fought on a fixed playfield inside a room. The room is built from parts: floor, markings, curb, railing, the railing's lights, deck, walls, lighting, props, decals and banners.
An arena is a small JSON file that names those parts. A theme is a ready-made arena. Every part is cosmetic: the board, the rules and what an online duel sends are identical in every arena.

---

## 1. File formats

| What | Format | Notes |
|---|---|---|
| Models (props) | **`.glb`** (binary glTF 2.0), everything inside one file | `.gltf` with separate `.bin` or texture files is refused: export one `.glb`. |
| Pictures (decals, banners) | `.png` (transparency), `.webp`, `.jpg` | Up to 1024×1024; 512×512 is plenty. |
| Painted floors | `.png`, `.webp`, `.jpg`, 1:2 portrait | One picture of the whole playfield: section 20. |
| Textures inside a `.glb` | PNG, JPEG or WebP (`EXT_texture_webp`) | WebP is smallest. |
| Mesh compression | none, or meshopt (`EXT_meshopt_compression`, e.g. `gltfpack -cc`) | **Draco and KTX2/Basis are refused**: the game doesn't carry their decoders. |
| Anything else (`.fbx`, `.obj`, `.blend`, `.stl`) | convert first | `tools/blender/arena_prep.py` reads `.blend`, `.fbx`, `.obj`, `.glb` and writes a ready `.glb`. STL has no colour: send GLB or .blend. |
| Arena configs | `.json` (`"format": "lf-arena"`) | See section 13. |
| Asset metadata | `.json` (`"format": "lf-arena-asset"`) | Written by the import tool (section 11). |

## 2. Coordinate system and up axis

The game works in **board units**. **1 unit = 1 cm** of the imagined lab.

| Axis | Board | glTF / three.js | Blender |
|---|---|---|---|
| Across the board (left → right as you look at the screen) | **x**, 0 … 400 | +X | +X |
| Up | **z** | **+Y** | **+Z** |
| Down the board toward the player's end (toward the camera) | **y**, 0 (far end) … H (your end) | +Z | −Y |

- **Up is +Y in glTF** (+Z in Blender; the Blender glTF exporter converts it with "+Y Up", which is on by default).
- A model's **front** faces **+Z in glTF**, which is **−Y in Blender** (Blender's Front view looks at it from −Y). In the arena, front means toward the camera and the player's end.
- Placements in an arena config are `[x, y, z]` board units measured from one end: `"from": "far"` (y from the far end), `"near"` (from your end, so usually negative), or `"mid"`.
  Measuring from the nearer end keeps a thing in the same place on every phone, because H changes.

## 3. World units and arena dimensions

| Thing | Size (board units = cm) |
|---|---|
| Playfield width **W** | **400** |
| Playfield length **H** | **533 to 1000**, set by the screen's shape. **827** on the reference phone (iPhone 17 Pro Max, 440×956 points). |
| Curb (steel lip round the playfield) | 12 wide on every side; 5 tall (1.5 at your end) |
| Railing | 30 tall on the curb, posts every ~110 |
| Keep-out round the playfield | 2: nothing may stand on the playfield or within 2 of it |
| Height cap behind your end | nothing taller than **40** within 60 behind your end |
| Lab bench (along the back wall) | top at z = **34**, centred at y = −175 (from the far end), 46 deep, x −90 … 490 |
| Back wall | at y = −205 (from the far end), 120 tall in the lab |
| Reserved for the game's own things | DJ booth x 250…345, y −95…−20; speakers x 20…115, y −105…−55 (both from the far end). Props there get a warning. |
| Robot platforms | at the middle of each end, radius 25 (part of the game, not the room) |

Slots are named places where props and banners snap. "face" is the way the front turns, in degrees clockwise seen from above; 0 faces the player.

| Slot | At [x, y, z] | From | Face | For |
|---|---|---|---|---|
| bench-l / bench-c / bench-r | [45 / 200 / 355, −175, 34] | far | 0 | props on the bench |
| deck-fc | [180, −62, 0] | far | 0 | prop on the far deck |
| corner-fl / corner-fr | [−26 / 426, −26, 0] | far | −45 / 45 | far corners |
| side-l1 / side-l2 | [−28, 70 / 220, 0] | far | −90 | left side, facing the board |
| side-r1 / side-r2 | [428, 70 / 220, 0] | far | 90 | right side |
| corner-nl / corner-nr | [−26 / 426, 30, 0] | near | −135 / 135 | near corners (keep under 40 tall) |
| wall-l / wall-c / wall-r | [70 / 200 / 330, −204, 92] | far | 0 | banners on the back wall |
| rail-fl / rail-fc / rail-fr | [100 / 200 / 300, −10.5, 21] | far | 0 | banners on the far railing's glass |

## 4. The battle camera

The camera is locked. It is part of the game, never of the arena.

- **Projection:** perspective, with an off-centre frustum. It is fitted so the board fills **98%** of the screen's width, the far end sits just under the foe's bar and your end sits just above your cards.
- **Rotation:** looking down the board, tilted **15°** from straight down, with the top of the screen toward the far end. No roll, no yaw.
- **Position:** centred across the board (x = 200), about 2H from the board's middle, along the 15° tilt: eye = (200, H/2 + 2H·sin 15°, 2H·cos 15°).
  - Reference phone (H = 827): eye (200, 842, 1598): just past your end, 16 m up.
- **Field of view (reference phone):** about 32° vertical and 15° horizontal. Focal length 1668 px (in points); image centre (220, 446) on a 440×956 screen.
- **Quality:** the room is drawn at the screen's resolution; textures are capped at 1024 (512 at low quality).

What the camera shows outside the playfield, on the reference phone:

| Region | Visible? |
|---|---|
| Far end: deck from y = 0 back to about y = −145 | Yes (measured 2026-12-18 with the phone's safe areas). The foe's name, cards and the clock cover its corners; the middle is free. |
| Sides | About 32 units past each side at the far end, 18 at the middle, 4 at your end. The railing takes 12 of them. Side and far-corner props are half in view. |
| Your end | The near curb, then 80 to 105 units of deck. Your cards cover the middle. |
| Bench, back wall, wall banners | **Not visible** on this phone. They show on wider screens (iPad-shaped: H = 533 shows the bench and wall), in the editor, and later in home-arena views. |

How far back the far end shows on other phones: y = −157 (Air), −154 (16 and 17 Pro), −153 (15, 16), −145 (13 mini), −137 (14), −133 (11), −103 (SE).

Because the camera looks almost straight down from high up, height leans away from the board on screen. A prop beside the board, or past the far end, can never cover the board. Only something very tall just behind your end could, which is why the 40-unit cap applies there.
The editor draws the visible floor as a dashed outline and shades the HUD bands in its **Battle camera** view.

## 5. Model orientation

- Model the prop **standing upright**, **front toward glTF +Z** (Blender −Y), at roughly real size. The importer rescales it anyway.
- A wrong orientation is fixed in metadata, not in code: `"rotate": [x, y, z]` in degrees, applied first (three.js Euler XYZ).
  - Lying on its back → `[-90, 0, 0]`.
  - Facing away → `[0, 180, 0]`.
- When placed, `yaw` turns it about the up axis, clockwise from above. 0 faces the player. Slots set their own yaw.

## 6. Pivot and origin

- **Leave the origin wherever it is.** The importer measures the model's bounding box after `rotate` and puts the pivot at the **middle of its foot** (`"pivot": "bottom-center"`, the default), with its lowest point on the floor (`"ground": true`).
- Other pivots: `"center"` (the middle of its box, for hanging things) or `"origin"` (as made).
- `"offset": [x, y, z]` (board units: across, up, front-to-back) nudges it after all that.
- A prop placed at a slot or `at` point stands with its pivot exactly there, so a bench prop at z = 34 sits on the bench top.

## 7. Recommended dimensions

The importer scales each model so that one measurement equals `fit.size`: `"fit": {"axis": "height" | "width" | "depth" | "max", "size": <cm>}`.

| Kind of prop | Width × height × depth (cm) | Fit with |
|---|---|---|
| Bench top things (racks, consoles, kits) | 25–60 × 20–50 × 12–30 | height or width |
| Far-deck things (drums, crates, carts) | 25–60 × 30–70 × 25–50 | height |
| Side and corner things | ≤ 50 deep across x (they face the board), up to ~90 tall | height |
| Near corners | ≤ 40 tall | height |
| Tall accents (beacons, poles, lamps) | ≤ 20 wide, 50–100 tall | height |
| Banners (pictures) | 60–140 × 20–50 (set by `w`/`h` in metadata; default 100 wide) | n/a |
| Decals | 10–220 across (`size` in the arena config) | n/a |

For scale: the playfield is 400 wide, the bench top is 34 up, a robot stands about 54 tall, and cards on the board are about 30–50 across.

### The night club (to be rebuilt from parts)

The painted night club is gone (2026-12-21: every arena is built from parts now; the Disco theme, `night-shift`, is the nearest thing). A night club can come back built from these parts. The battle camera is the same in every arena: it shows about 145 units past the far end on a phone, so a stage there must stay low or be seen only in part.

| Part | Width × height × depth (cm) | Notes |
|---|---|---|
| Lighting truss | 440 × 30 × 30 | one straight piece, without its lamps (the lamps move and shine) |
| Stage spotlight | 25 × 30 × 25 | one; used four times |
| Speaker stack | 60 × 110 × 45 | one; used at both ends of the stage |
| DJ booth | 95 × 45 × 40 | without a DJ: the lab bot stands behind it |
| Screen (the heartbeat monitor) | 110 × 45 × 10 | a plain dark screen: the game draws what it shows |
| Stage back wall | 460 × 120 × 15 | or a flat picture of it |
| Side rail with neon tubes | 110 × 30 × 12 | one section; repeated down both sides and across the ends |
| Corner lamp block | 35 × 25 × 35 | one; used at all four corners |
| Dance floor | a flat picture, straight from above | tileable square, or the whole floor (portrait, 400 wide to 700 long). No lights, shadows or props painted in |
| Extras (flight cases, cables, signs) | up to 60 each way | optional |

Neon and lamps should be parts with their own material, so the game can light them in time with the song.

## 8. Polygon and texture budgets

These are checked by `tools/arena-kit/import.mjs`, the editor and the game. Over the hard limit, the asset is refused.

| Per prop | Aim for | Hard limit |
|---|---|---|
| Triangles | ≤ 6,000 | 12,000 |
| Texture size | ≤ 512×512 | 1024×1024 |
| Materials | ≤ 4 | warning above 4 |
| File size | ≤ 300 KB | 600 KB |
| Bones (skinned) | n/a | 64 |

| Per arena | Limit |
|---|---|
| Props | 14 (quality: low 6, medium 10, high 14) |
| Decals | 18 |
| Banners | 6 |
| Animated props | 8 (more stand still) |
| Room triangles | 90,000 |
| Room draw calls | 48 |

How draw calls are counted:
- The game merges each prop's parts that don't move: one draw per material, and one for all plain-coloured materials with the same finish (colours go onto the vertices).
- A model built from many coloured parts still costs only a few draws, but each **textured** material costs one.
- The Classic Lab costs 38 draws with 5 props.

## 9. Supported materials and maps

Standard glTF metallic-roughness (three.js `MeshStandardMaterial` / `MeshPhysicalMaterial`):

- Base colour (factor and/or texture, with alpha: `OPAQUE`, `MASK`, `BLEND`), metallic and roughness (factors and/or texture), **normal map**, occlusion, **emissive** (with `KHR_materials_emissive_strength` for glowing lamps and screens), vertex colours (`COLOR_0`), double-sided.
- Also read: `KHR_texture_transform`, `KHR_materials_clearcoat`, `transmission`, `ior`, `specular`, `sheen`, `iridescence`, `volume`, `unlit`, `KHR_mesh_quantization`.
- Every material is lit by the arena's lighting (key light, sky/ground fill and soft reflections) and by the window's sunny patches in the Lab Day mood. It casts and catches shadows.
- Look: vibrant, saturated, a touch bright, **no outlines**. The game pops colour a little (×1.3) after lighting, so avoid already-neon textures unless they're meant to glow.
- Keep textures **sRGB** for colour and emissive and linear for the rest (Blender and Meshy do this already).

## 10. Animation

Two ways, chosen in metadata:

1. **Its own clip:** `"anim": {"clip": "Spin", "speed": 1, "loop": true}` plays one of the model's glTF animations.
   - Bake it to keyframes on the node(s) that move (translation, rotation, scale) or to a skinned rig (≤ 64 bones).
   - Make it a seamless loop of 1–4 s at 24–48 fps, with no root motion: the prop stays where it is placed.
   - Name the clip in PascalCase (`Spin`, `Idle`, `Blink`).
2. **A simple motion:** no keyframes needed.
   - `"anim": {"type": "spin", "speed": 0.6, "axis": "y", "node": "Fan"}`: turns per second.
   - `bob` (`speed` cycles per second, `amp` height in model units).
   - `pulse` and `blink` vary the model's emissive glow.
   - `node` names the part that moves; without it, the whole model moves.

Parts that an animation moves are never merged, so they keep moving. Animation stops at low quality.

## 11. Naming conventions and folder structure

- **ids:** lower-case letters, digits and dashes, ≤ 48 characters: `chem-drum`, `meshy-lab-kit`, `neon-sign-2`. The id is the file name.
- **Node names:** meaningful names for parts that animate or glow (`Reflector`, `Screen`, `Fan`).
- **Clips:** PascalCase.
- **Themes and slots:** lower-case with dashes, as listed above.

```
arena-assets/                 the catalogue (source files, checked in)
  props/<id>.glb + <id>.json
  decals/<id>.png|webp|jpg + <id>.json
  banners/<id>.png|webp|jpg + <id>.json
js/arena-assets.js            generated by pack.mjs: every asset with its file inside (base64); the game and editor load this
js/arena-kit.js               world, budgets, catalogue (floors, decks, curbs, railings, lights, walls, lighting, markings, decals, banners, slots, themes), checks
arena-editor/index.html       the developer editor (open in a browser; not part of the app)
tools/arena-kit/glb.mjs       reads a GLB's size, triangles, textures, animations, extensions (no 3D engine needed)
tools/arena-kit/import.mjs    checks + measures one asset, writes it into arena-assets/
tools/arena-kit/pack.mjs      checks everything and writes js/arena-assets.js
tools/blender/arena_prep.py   shrinks/converts any model to an arena-ready GLB (background Blender)
tools/blender/arena_props.py  the built-in lab props, as an example of a Blender-made set
tools/arena3d/room.mjs        builds the room from an arena config (shared by the game and the editor)
tools/arena3d/assets.mjs      loads, fits, merges and animates imported models at run time
```

## 12. Metadata schema (`lf-arena-asset`)

Written by `import.mjs` (or downloaded from the editor). You set the first group; the tool measures `stats`. (The `//` notes here and in section 13 are explanations only: real files are plain JSON.)

```json
{
  "format": "lf-arena-asset",
  "id": "chem-drum",
  "kind": "prop",                       // prop (a .glb) | decal | banner (a picture)
  "name": "Chem drum",                  // shown in the editor
  "file": "chem-drum.glb",              // next to this .json
  "source": "Blender: tools/blender/arena_props.py",
  "tags": ["lab", "hazard"],
  "slots": ["corner", "side"],          // where it fits best (a hint for people and future pickers)
  "fit": {"axis": "height", "size": 44},// scaled so its height is 44 cm
  "rotate": [0, 0, 0],                  // optional, degrees, applied first
  "pivot": "bottom-center",             // optional: bottom-center | center | origin
  "ground": true,                       // optional: lowest point on the floor
  "offset": [0, 0, 0],                  // optional, board units after fitting
  "anim": {"clip": "Spin"},             // optional (section 10)
  "w": 100, "h": 30,                    // banners only: size on the wall, cm
  "stats": {                            // measured by the tool: don't edit
    "tris": 800, "verts": 900, "meshes": 4, "materials": 4, "textures": [[256, 32]], "clips": [],
    "bones": 0, "bytes": 29188, "size": [28.3, 44, 28.3], "scale": 51.2, "native": [0.55, 0.86, 0.55], "extensions": []
  }
}
```

`stats.size` is the prop's size in the arena (width, height, depth in cm, after `rotate` and `fit`). The checks use it to keep props off the playfield and out of the camera's way.

## 13. Arena config format (`lf-arena`)

Anything left out comes from the theme. Unknown parts are dropped with an error, and numbers are kept within range.
Anything that would get in the way of the game is refused: a prop on the playfield, a tall prop behind your end, too-dark lighting, or a floor decal over 85% opaque.

```json
{
  "format": "lf-arena", "v": 3,
  "id": "josh-lab", "name": "Josh's Lab", "theme": "lab",
  "floor": "concrete-pad",              // lab-tile | concrete-pad, or any painted floor (section 20)
  "markings": "lab-hazard",             // lab-hazard | clean | neon-lines | disco-lines | toxic-lines (a floor always has lines)
  "deck": "lab-deck",                   // lab-deck | dark-deck | quantum-void (no ground: the ocean of paint, section 21) | ...
  "curb": "black-steel",                // steel-curb | black-steel
  "railing": {"style": "glass-rail"},   // glass-rail | bar-rail
  "lights": "yellow",                   // yellow | disco (blue and pink): the colour of the lights on the railing's foot and over the board
  "walls": "lab-panels",                // lab-panels | dark-panels | none
  "lighting": {"preset": "lab-day", "k": 1.05, "tint": "#ffe0c0"},   // the mood: lab-day (Day) | night-shift (Night); k 0.85-1.15
  "audio": {"music": null, "ambience": "lab-hum"},          // lab-hum | night-vent | none (stored; not played yet)
  "props": [
    {"asset": "bottle-rack", "slot": "bench-l"},
    {"asset": "meshy-lab-kit", "slot": "bench-r"},
    {"asset": "chem-drum", "at": [-40, 300, 0], "from": "far", "yaw": -90, "scale": 1.1},
    {"asset": "beacon-pole", "slot": "corner-fr", "anim": true}
  ],
  "decals": [
    {"decal": "splat-green", "on": "floor", "at": [26, 40], "from": "far", "size": 70, "rot": 20, "opacity": 0.85},
    {"decal": "radiation", "on": "wall", "at": [330, -204.5, 70], "from": "far", "size": 50}
  ],
  "banners": [{"banner": "bad-chem-logo", "slot": "wall-c"}, {"banner": "no-acid", "slot": "rail-fc", "scale": 0.9}]
}
```

**Online (home and away):** in a battle against someone else both players see the home arena of whoever has the **most Chemical X** (the other one is on Aux).
- The config travels beside the battle, never in it: the player at home sends it once, while the first round gets ready.
- It is sent short (`LFArenaKit.wire`): only what differs from its theme, at most 2,800 characters. An arena bigger than that loses its last decals first, then banners, then props.
- The other phone checks it again on arrival. Anything wrong in it, or any asset its copy of the game doesn't have, is left out.
- If that player hasn't saved a lab of their own, it is their Classic Lab. A ranked bot that outranks you brings its own arena, one of the themes (`LF_CONFIG.matchmaking.botArenas`). The visitor's own home arena is never changed.

## 14. Importing

**With the tools (for the game):**

```bash
node tools/arena-kit/import.mjs ~/Downloads/robot-arm.glb --id robot-arm --name "Robot arm" --fit height:55 --tags lab,metal --slots corner
node tools/arena-kit/import.mjs ~/Downloads/fan.glb --id wall-fan --fit width:40 --anim spin:0.8 --node Blades
node tools/arena-kit/import.mjs ~/Downloads/drip.png --id drip-tag --kind decal
node tools/arena-kit/import.mjs ~/Downloads/sign.webp --id lab-rules --kind banner --w 120 --h 36
node tools/arena-kit/pack.mjs
```

- `import.mjs` refuses with a reason anything the game can't read or that is over budget, and prints a warning for anything it would rather you fix.
- `--dry` measures without writing. `--all` re-measures everything after a budget change.
- `pack.mjs --check` only checks.
- Then rebuild nothing: the game and the editor read `js/arena-assets.js`.

**With the editor (to try it first):**

1. Open `arena-editor/index.html` in a browser.
2. Drop the file on the page (or **Import a model or picture**).
3. Set `fit`, turn and pivot. Check the preview and the numbers.
4. Press **Use here** to place it, or download its `.json`.
5. To make it part of the game, run the command the editor shows.
   Until then, arenas that use it are flagged "only in this editor" and can't be set as the home arena.

## 15. Example: the built-in lab props

| id | From | Fit | Arena size (w × h × d) | Triangles | Draws once merged |
|---|---|---|---|---|---|
| bottle-rack | Blender (`arena_props.py`) | height 32 | 44 × 32 × 15.5 | 1,012 | 5 |
| lab-console | Blender | height 46 | 56.5 × 46 × 25.7 | 334 | 6 |
| chem-drum | Blender | height 44 | 28.3 × 44 × 28.3 | 800 | 4 |
| gas-cylinders | Blender | height 60 | 30.3 × 60 × 15.2 | 1,212 | 4 |
| beacon-pole | Blender, `Spin` clip | height 64 | 14.9 × 64 × 14.9 | 280 | 3 |
| meshy-lab-kit | Meshy (the owner's lab kit, 863k triangles, 4K textures) → `arena_prep.py --tris 5000 --tex 512 --webp` | width 44 | 44 × 30.1 × 18.6 | 5,000 | 1 |

## 16. Meshy

1. **Generate:** Text to 3D or Image to 3D.
   - Art style: realistic or cartoon to match the lab (clean, chunky, saturated). Turn on **PBR textures**.
   - Topology: triangles; Target polycount: **low** (or Remesh to about 5,000–10,000).
   - Ask for one object, standing upright, on no base or ground plane, with no text unless you want it.
2. **Download GLB** (it keeps the textures). A `.blend` works too. STL has no colour, and FBX/OBJ need converting.
3. **Shrink it for phones**, in background Blender (no window opens):
   ```bash
   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/arena_prep.py -- model.glb model-arena.glb --tris 5000 --tex 512 --webp
   ```
   It joins the meshes, applies transforms, reduces to `--tris`, shrinks every picture to `--tex` and writes WebP textures.
   `--keep-anim` keeps a rigged or animated model's parts and clips.
4. **Import** it (section 14).
   - Meshy models usually face +Z already.
   - If one faces away or sideways, add `--rotate 0,180,0` or `0,90,0`.

## 17. Blender

- **Units:** metres, about real size: a 44 cm drum is 0.44 m. The importer scales to `fit` anyway.
- **Axes:** Z up; the model's front toward **−Y** (what the Front view, numpad 1, looks at).
- **Origin:** anywhere. The importer puts the pivot at the middle of the foot.
- **Apply** rotation and scale (Ctrl+A) before export.
- **Materials:** Principled BSDF only.
  - Base Color, Metallic, Roughness, Normal Map, Emission (with Strength for glows), Alpha.
  - Image textures ≤ 512 px.
  - Plain colours are fine: the game merges them into one draw.
  - Avoid procedural nodes: bake them to images first.
- **Animation:** keyframe the moving part's object transform (or an armature ≤ 64 bones). Name the action like the clip (`Spin`), and make it loop cleanly.
- **Export:** File → Export → glTF 2.0, **Format: glTF Binary (.glb)**.
  - **+Y Up** on, Apply Modifiers on, Materials: Export.
  - Images: WebP (or JPEG).
  - **Compression (Draco): off.**
  - Animation on only if it has some.
- **Or let a script do it:** `tools/blender/arena_props.py` builds and exports the built-in props (the pattern to copy). `tools/blender/arena_prep.py` prepares any file.
  Both run with `-b` (background).

## 18. Making a whole arena

1. In the editor:
   - Pick a theme, then swap any part: floor, markings, deck, curb, railing, its lights (yellow or blue and pink), walls, mood (day or night), brightness and tint.
   - Add props, decals and banners.
   - Drag them: they snap to slots and to a 5-unit grid. **W** move, **E** turn, **D** duplicate, **Delete** remove.
   - Watch the problems list and the budget line, and check **Battle camera**. Props the checks refuse turn red, where you can drag them back out.
2. **Save** keeps it in this browser's library, and **Export .json** writes the file. **Use as my home arena** makes it this device's arena: the game uses it for practice, the Sandbox and live duels you host, once the modular arena is on (DEV → Arena: modular, or `?arena=modular` in the address).
3. **A new theme:** add an entry to `THEMES` in `js/arena-kit.js` (it's just a config).
   A new floor, railing, set of lights, lighting mood, decal or banner is a catalogue entry there too: `room.mjs` draws each kind from its numbers, with no new rendering code.

## 19. Concept-art prompt template (ChatGPT or any image tool)

Use this to draw an arena or a prop **before** modelling it. Fill in the brackets.

```
Concept art for a mobile game arena called "[ARENA NAME]" in Bad Chemistry, a chemistry-lab robot battler.

Camera: looking down at a long rectangular battle floor from high above, tilted 15 degrees from straight down,
the far end at the top of the image and the near end at the bottom; the floor fills the full width of a tall
phone screen (9:19.5 portrait). The floor is 400 cm wide and about 830 cm long, with a low steel curb (12 cm)
and a [glass railing on posts / yellow safety-bar railing / no railing] around it.

The playfield floor itself must stay calm and readable: [FLOOR MATERIAL, e.g. "pale lavender lab tiles with thin
grout lines" / "dark tread-plate steel" / "glossy hex epoxy"], with hazard stripes across each end and a dashed
center line. No objects, characters or strong patterns on the playfield.

Around the floor, outside the curb only: [THEME, e.g. "a bright chemistry lab: a long lab bench along the back
wall with bottle racks and a console, chemical drums in the corners, gas cylinders on the sides" / "a neon night
shift lab"]. Lighting: [e.g. "warm daylight from a window on the left, soft shadows" / "cool blue night light
with glowing accent lamps"]. Accent colour: [COLOUR]. Decorations: [graffiti tags, banners, signs].

Style: vibrant, saturated, slightly bright, clean stylised 3D render (like a polished mobile game), soft
shading, no black outlines, no text except [SIGN TEXT], no UI, no characters.
```

For a single prop:

```
A single [PROP, e.g. "chemical drum with a hazard band"] for a stylised chemistry-lab mobile game, shown standing
upright on a plain light grey background, front three-quarter view, centred, whole object in frame.
Real-world size about [W × H × D cm]. Chunky readable shapes, saturated colours, clean PBR materials (painted metal,
glass, rubber), small glowing details [colour], no outlines, no text, no base or ground plane, no shadows baked in.
Suitable for 3D modelling (Meshy Image-to-3D): simple silhouette, few thin parts.
```

Then:
- Feed the prop picture to Meshy Image to 3D (section 16).
- Or ask for the same prompt as a 512×512 transparent PNG for a decal (a "flat sticker / graffiti tag, top-down, transparent background") or a banner (a "flat sign, front view, [W:H] aspect").

## 20. Painted floors (one picture of the whole playfield)

A painted floor is a complete design for the playfield: one tall picture, not a pattern that repeats. It shows up by itself in the Sandbox's Edit Lab → Floor.

**The picture**

| | |
|---|---|
| Shape | **1:2 portrait**: twice as long as it is wide |
| Size | **1024×2048**. Bigger is shrunk to that (a battle shows no more); under 700 wide looks soft |
| View | From straight above, flat. **Top of the picture = the far end**, bottom = your end |
| Format | PNG, JPEG or WebP; the tool writes the WebP the game uses |

- Every iPhone from the 13 mini to the 17 Pro Max shows the whole picture (the board is 805 to 827 long for 400 wide). A shorter phone (SE) loses about 7% at each end. It is never stretched more than 8% (`LFArenaKit.layoutFit`).
- It is shown as it was drawn by day. At night it is darker, with the lights shining in it.
- The game's lines are drawn over it: a stripe 12 units deep across each end and the middle line. Its splats and tags stay off it.

**What the game draws over it**

| Where | What |
|---|---|
| Middle of the top and bottom edges | A robot's platform: a circle 1/8 of the width across, reaching 6% in from the edge |
| Top and bottom 5% | The health bars (left half) and each player's line, 22 units in |
| The middle line | Striped tape, about 2% of the length |

**Adding one**

```bash
node tools/arena-kit/import.mjs ~/Downloads/neon-court.png --kind floor --id neon-court --name "Neon Court" --desc "Glowing court lines." --rarity epic
node tools/arena-kit/pack.mjs
```

- `import.mjs` fits it to 1:2 (it says if anything had to be cut off), shrinks it, and works out its average colour and the inventory's small picture. `--rarity` is common, rare, epic or legendary; `--desc` is at most six words.
- `--gloss` is how strongly the arena's lights shine in it: 0 matt, 1 polished (0.3 if left out; Concrete is 0.9). Never paint lights into the picture: the game works the reflections out from where the lights are, so one floor goes with any lights.
- `pack.mjs` writes `js/arena-floors.js` (the list, loaded at the start), `js/arena-floors/<id>.js` (each picture, loaded when that floor is put on) and the list's version in `index.html`. Commit them all with `arena-assets/floors/`.
- The game's own two floors, Lab Tile (`lab-tile`, the one every lab starts with) and Concrete (`concrete-pad`), are made the same way. Import a new picture with the same id to repaint one; don't take those two away.
- To take another one away, delete its two files from `arena-assets/floors/` and pack again. A lab that used it goes back to its theme's floor.
- In a live duel the other phone is told the floor's id and loads it from its own copy of the game.

**Prompt template**

```
One tall picture, 1:2 portrait, 1024x2048: the complete floor design of a game arena, seen from directly above, perfectly
flat, no perspective. Theme: [THEME]. It is one finished layout that fills the picture edge to edge, not a repeating pattern:
[BORDER], [PANELS OR LINES], and a large centrepiece in the middle: [CENTREPIECE].
Two players face each other from the top and the bottom, so balance the two halves. Keep the top and bottom 6% simple, with
nothing important in the middle of the top and bottom edges. No fine detail exactly on the horizontal middle line.
Large, clear shapes, calm enough that small game pieces stand out on it. Avoid orange and purple as main colours.
Polished, colourful mobile-game style, even lighting. No shadows, glare, vignette, walls, railings, objects, characters,
text, logos, rounded corners, or margin around the floor.
```

## 21. The ground round the arena

The Bad Pass's Quantum Graffiti suit (the gift for buying the pass, tier 1) brings an arena of its own: theme `graffiti`. Its parts are the floor `quantum-graffiti`, the tape and middle line `spray-tape`, the railing `pipe-rail`, the lights `spray` and the setting `quantum-tide`. Since 2026-12-21 that setting has no ground at all: the arena floats over an animated ocean of spray paint (README, "The modular 3D arena": Quantum Tide). The ground it had before, the Paint Yard (`yard`), can still be picked in Customize Lab. The floor's `set` in `js/arena-kit.js` puts all of them on in one tap. `WITH` in `js/core/cosmetics.js` ties them to the suit, so the test unlock doesn't open them. The tape, the line and the pipes' paint are drawn by `tools/arena3d/spray.mjs`.

The ground round an arena (its deck) can be pictures, in two layers:

| Layer | Size | How it lies | Add it with |
|---|---|---|---|
| The ground | 1024×1024, seamless | Laid over and over, 400×400 board units each | `import.mjs tile.png --kind ground --id yard-concrete` |
| One big picture on top | **1024×2048** (1:2, as a painted floor) | Once, round the arena, which stands on the middle of it | `import.mjs design.png --kind around --id yard-concrete` |

Then `node tools/arena-kit/pack.mjs`, and commit `arena-assets/grounds/`, `js/arena-floors.js`, `js/arena-floors/` and `index.html`. `--id` is the deck's (`DECKS` in `js/arena-kit.js`). To take one away, delete its file from `arena-assets/grounds/` and pack again.

- The yard has both: plain concrete, and the owner's picture on it. `tools/arena-kit/match_yard.py <floor> <picture round it> <floor out> <round it out>` made that picture and the floor match: the same concrete colour on screen (the game darkens the ground and turns it bluer, so it is warmer in the file), its paint specks where a phone shows them, and the floor's paint flicked on past the railing. The floor itself was nearly as it was sent. Since 2026-12-21 the floor is the owner's plain dark violet instead, exactly as sent, and the ground round it is still the one made for the painted floor: the script takes its colours from a painted floor, so don't run it on this one. After changing either picture: `import.mjs`, `pack.mjs`, and `tools/bad_pass/arena_pic.py` for the Bad Pass's picture of the arena.
- **The big picture** may be a whole ground, or a design on a see-through background (PNG): the concrete shows through. It reaches 70 units past the arena at the sides, 165 past the far end and 115 past yours (`AROUND` in `js/arena-kit.js`), which is more than any iPhone shows, and its rim fades out. On a longer or shorter board only what is beside the board stretches.
- Two things make it look wrong, both seen on 2026-12-18: paint drawn bigger than the floor's (1024 pixels are 540 units here and 400 on a floor, so draw it about three quarters the size), and a picture drawn at an angle (the battle camera tilts it again). The arena's own soft shadow on the ground is the game's (`SHADE` in `tools/arena3d/room.mjs`), on any ground that is a picture.
- `arena-assets/guides/around-template.png` shows where the arena stands on it and what the phone's buttons cover. `PASTE-THIS.md` beside it is the message for the chat that makes the picture. The template is made by `tools/arena-kit/around_template.py`.

For a small picture from another part of the floor in Edit Lab, `import.mjs` takes `--thumbAt` (0 = the far end, 1 = your end; the middle if left out).
