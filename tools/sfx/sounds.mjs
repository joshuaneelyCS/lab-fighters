// Every moment that had a sound made in code (SOUNDS_TO_MAKE.md), and what ElevenLabs is asked for it. tools/sfx/make.mjs makes them.
// [id, name, when it plays, where it goes in the game (an sfx() name, or cine: a victory film's cue), seconds asked for, what it is, options]
// options: keep (s kept at most, then faded), level (dB the loudest 50 ms is set to: -14 big, -17 usual, -22 small), shape ('hit': its loudest
// right at the start; 'build': it grows to its end; 'swell': it grows,
// peaks and dies away, at least after s of it after the peak; 'even': it goes on; left out: any), pitch (1: rising, -1: falling), bpm (a beat: set to that speed), hear (what Apple's sound classifier should hear in it, to choose between takes),
// tune (it is meant to be musical), real (asked for as a real recording, not a game's sound), takes (how many are kept for the list: 2, or more where the game needs several)
const END = ' Close, dry, punchy, polished mobile game sound effect. No music, no voice.';
const REAL = ' Realistic foley recording, close and dry. No music, no voice.';
// Round 2, after the owner's first listen (2026-12-18): horns, jingles, chimes and comic sounds are cheesy; the new card's burst (forge-burst: a boom, then
// a glitter of sparks) is their favourite. ways: different ideas of the sound, the best take of each kept; ban: what must not be heard in it.
// own: made by a script of its own, so make.mjs leaves it alone.
// use: which take of each way, when Claude has chosen it by its measurements over the ranking; start: s into it that it begins (a number
// for each way too). trail: a burst and what dies away after it: how far under the burst that starts and ends, dB, so it is heard to the end.
// (=: said the way forge-burst was)
const BIG = ' Modern cinematic sound design, punchy and clean.';
const HORNS = ['brass_instrument', 'trumpet', 'trombone', 'tuba', 'french_horn', 'saxophone', 'air_horn', 'car_horn', 'orchestra', 'singing', 'harmonica', 'accordion', 'organ', 'guitar', 'piano', 'violin_fiddle'], CHIMES = [...HORNS, 'chime', 'bell', 'glockenspiel', 'marimba_xylophone', 'wind_chime'];
const TUNE = ' Short, dry, polished mobile game jingle. No vocals.';
export const SECTIONS = [
  ['End of a match', [            // (2026-12-30: "2× cooldown speed" slams on, and health in the red. Asked for, cut and treated by tension.mjs, not make.mjs)
    ['double-speed', 'Announcer', '“2× cooldown speed” slams on, over your horn', 'double-speed', 2, '', {own: true, takes: 3}],
    ['hp-low', 'Heartbeat', 'Your health is in the red: faster as it runs out', 'hp-low', 6, '', {own: true, takes: 3}]
  ]],
  ['Bouncy Bomb', [
    ['bomb-dud', 'Dud', 'It runs out of bounce and stops', 'flat', 0.9, 'A heavy rubber ball drops on the floor with a dull thud, bounces once weakly and stops.', {real: true, keep: 0.9, shape: 'hit', hear: ['thump_thud', 'basketball_bounce', 'knock']}],
    ['knock-over', 'Knock over', 'A bomb knocks a battery or cannon over', 'wall', 1, 'A heavy metal lab machine knocked over by a blast: a solid metal clunk on concrete, then it rocks back upright with one lighter clank.', {keep: 1, shape: 'hit', hear: ['thump_thud', 'hammer', 'door_slam', 'tools']}]
  ]],
  ['Acid Crawler', [
    ['crawler-send', 'Sent off', 'You swipe it on its way', 'crawl', 0.7, 'A small alien spider creature launches forward: a quick wet chittering chirp and a flurry of tiny claws scrabbling on tile.', {keep: 0.7, shape: 'hit', hear: ['insect', 'cricket_chirp', 'squeak']}],
    ['crawler-latch', 'Latches on', 'It grabs a wall, battery, hand or cannon', 'latch', 0.5, 'Sharp insect claws clamp onto stone: a fast double crunch-click, gritty and mean.', {keep: 0.45, shape: 'hit', hear: ['crushing', 'click', 'tap']}],
    ['crawler-bite', 'Bites', 'It reaches your end empty and nips', 'bite', 0.5, 'A small monster nips once: a snappy little jaw snap with a wet click.', {keep: 0.4, shape: 'hit', hear: ['bite', 'chewing', 'click']}],
    ['crawler-fizzle', 'Fizzles', 'It fizzles out', 'fizz', 1, 'Acid fizzing and bubbling on metal, quickly dying away to nothing.', {real: true, keep: 1, hear: ['frying_food', 'boiling', 'liquid_spraying', 'fire_crackle']}],
    ['crawler-charged', 'Charged up', 'It eats a battery and takes its charge', 'cell', 1.2, 'Electric shock zap followed by a rising buzzing electrical charge-up with crackling sparks.', {keep: 1.2, hear: ['electric_shaver', 'power_tool', 'fire_crackle', 'synthesizer']}],
    ['acid-sting', 'Acid sting', 'Acid burns a robot (often, so small)', 'sting', 0.5, 'A drop of water hits a hot pan: one very short sizzle.', {real: true, keep: 0.4, level: -22, shape: 'hit', hear: ['frying_food', 'liquid_spraying', 'fire_crackle']}],
    ['acid-melt', 'Wall melts', 'A wall dissolves in acid', 'fizz', 1.2, 'Strong acid eating into a thick quartz stone wall: aggressive sizzling, bubbling and cracking rock.', {keep: 1.1, hear: ['frying_food', 'boiling', 'wood_cracking', 'fire_crackle']}],
    ['melt-crumble', 'Melted wall falls', 'The melted wall collapses', 'crumble', 1.1, 'A softened stone wall collapses: crumbling wet rock and gravel falling in a heap, with a low thump.', {keep: 1.1, hear: ['crushing', 'rock', 'gravel', 'thump_thud']}]
  ]],
  ['Mirror', [
    ['mirror-deploy', 'Placed', 'It is placed', 'mirror', 0.9, 'A heavy polished glass mirror in a metal frame snaps up into place: a quick metal slide, a firm click and a short clear glass ring.', {keep: 0.9, shape: 'hit', hear: ['glass_clink', 'click', 'door_sliding']}],
    ['mirror-tick', 'Turn click', 'Every few degrees as you turn it', 'notch', 0.5, 'One tiny precise ratchet click of a fine metal dial.', {keep: 0.09, level: -22, shape: 'hit', hear: ['click', 'tick', 'tap']}],
    ['mirror-lock', 'Locks', 'You let go and it locks', 'notch', 0.5, 'A precise metal mechanism locks in place: one solid satisfying clunk-click.', {keep: 0.35, shape: 'hit', hear: ['click', 'door_lock', 'keys_jangling']}],
    ['mirror-reflect', 'Reflects a laser', 'A beam bounces off it', 'glass', 0.8, 'Ricochet: a bright zing bouncing off glass and flying away.', {keep: 0.7, shape: 'hit', hear: ['glass_clink', 'gunshot_gunfire', 'bell']}],
    ['mirror-hit', 'Hit', 'Something strikes it and it holds', 'glass', 0.7, 'A hard object strikes thick glass that does not break: one sharp knock and a short resonant glass ring.', {keep: 0.7, shape: 'hit', hear: ['glass_clink', 'knock', 'tap']}],
    ['mirror-shatter', 'Shatters', 'It breaks', 'glass', 1.5, 'A large glass window smashes: loud glass breaking, shards of glass falling and tinkling on a hard floor.', {real: true, keep: 1.4, level: -14, shape: 'hit', hear: ['glass_breaking']}]
  ]],
  ['Water Bear', [
    ['bear-deploy', 'Placed', 'It stands up out of a splash', 'splash', 1, 'A chubby creature made of water plops up out of a puddle: a round juicy splash, then a wobbling jelly-like bloop.', {keep: 1, shape: 'hit', hear: ['water', 'splash', 'liquid_splashing', 'water_pump']}],
    ['bear-send', 'Sent off', 'You swipe it on its way', 'splash', 0.6, 'A water creature bounds forward: a quick squelchy splash and a light bloop.', {keep: 0.6, shape: 'hit', hear: ['liquid_splashing', 'water', 'liquid_squishing']}],
    ['bear-hit', 'Hit', 'A star or bomb hits it and it holds', 'splash', 0.6, 'A hard slap into a big blob of water: a sharp wet smack with droplets flying.', {keep: 0.6, shape: 'hit', hear: ['liquid_splashing', 'slap_smack', 'water']}],
    ['bear-gone', 'Gone', 'It bursts, or soaks into the floor', 'splash', 1, 'A giant water balloon bursts and collapses on tile: a full wet pop and splatter, then drips draining away.', {keep: 1, shape: 'hit', hear: ['liquid_splashing', 'water', 'liquid_dripping']}],
    ['water-ionize', 'Water ionized', 'A Salt Star dissolves and the water lights up', 'ion', 1.2, 'Salt dissolves into water and it becomes electrically charged: a fizzy sparkle rising into a glowing electric shimmer with tiny crackles.', {keep: 1.2, hear: ['liquid_spraying', 'snake_hiss', 'chime', 'boiling', 'frying_food']}]
  ]],
  ['Lithium Battery', [
    ['battery-deploy', 'Placed', 'It is set down', 'cell', 1, 'A heavy industrial battery is set down and switched on: a solid metal clunk, a click, and a short electric hum coming alive.', {keep: 1, shape: 'hit', hear: ['hammer', 'door', 'thump_thud', 'door_slam', 'click']}],
    ['battery-discharge', 'Discharge', 'Lightning through ionized water: the big one', 'shock', 1.6, 'A massive electrical discharge through water: an explosive lightning crack, violent arcing electricity, then sputtering sparks.', {keep: 1.5, level: -13, shape: 'hit', hear: ['thunder', 'firecracker', 'fireworks', 'gunshot_gunfire']}],
    ['short-circuit', 'Short circuit', 'A charged crawler shorts out', 'shock', 0.9, 'Electrical short circuit: loud zap, electric arcing and sparks crackling.', {real: true, keep: 0.9, shape: 'hit', hear: ['electric_shaver', 'firecracker', 'fire_crackle', 'power_tool']}],
    ['battery-empty', 'Empty', 'It runs dry', 'fizz', 1.4, 'A machine powers down: an electric hum sputters, then slides down in pitch and fades to silence.', {pitch: -1, keep: 1.2, real: true, hear: ['electric_shaver', 'engine_idling', 'mosquito_buzz', 'power_tool']}]
  ]],
  ['Sentient Slime', [             // (2026-12-21: the owner asked for these outright, "for now", so they are in the game before being picked)
    ['slime-summon', 'Placed', 'The S brings it up out of the floor', 'slime-summon', 1.2, 'Thick heavy slime wells up out of the floor: a deep gooey bubbling squelch that swells and settles with one low wet wobble.', {real: true, takes: 3, keep: 0.95, hear: ['liquid_squishing', 'gargling', 'boiling', 'liquid_splashing', 'mud']}],
    ['slime-roll', 'Rolls off', 'You let it go and it rolls away', 'slime-roll', 1.2, 'A heavy lump of thick slime slaps down on concrete and rolls away: one weighty wet slap, then a low sticky squelch.', {real: true, takes: 3, keep: 0.9, shape: 'hit', hear: ['liquid_squishing', 'slap_smack', 'mud', 'liquid_splashing']}],
    ['slime-eat', 'Eats', 'It breaks a construct, swallows it and grows', 'slime-eat', 1.2, 'A heavy stone drops into deep thick mud and is sucked under: one low wet plunge, then a deep glug as the mud closes over it.', {real: true, takes: 3, keep: 1, shape: 'hit', ban: ['pig_oink', 'toilet_flush', 'burp', 'frog'], hear: ['gulp', 'liquid_squishing', 'crushing', 'gargling', 'chewing']}],
    ['slime-splat', 'Bursts', 'It is broken', 'slime-splat', 1.3, 'A bucket of thick wet slime is thrown hard at a concrete floor: a big, juicy, squishy splat, then wet gobs dripping and slapping down.', {real: true, takes: 3, keep: 1.15, level: -15, shape: 'hit', ban: ['mosquito_buzz', 'insect', 'toilet_flush'], hear: ['liquid_squishing', 'liquid_splashing', 'slap_smack', 'mud']}]
  ]],
  ['Croaker', [
    ['frog-deploy', 'Placed', 'A splash and a croak', 'croak', 1, 'A fat cartoon frog lands with a small wet plop and gives one deep throaty croak.', {keep: 1, shape: 'hit', hear: ['frog', 'frog_croak', 'liquid_splashing']}],
    ['frog-tongue', 'Tongue out', 'Its tongue shoots out', 'lick', 0.5, 'A fast whip swish with a wet flick.', {keep: 0.4, shape: 'hit', hear: ['whip', 'whoosh_swoosh_swish', 'liquid_squishing']}],
    ['frog-snatch', 'Snatch', 'Its tongue slaps onto something to eat', 'chomp', 0.5, 'A wet hand slaps hard onto something sticky, one juicy smack.', {real: true, keep: 0.4, shape: 'hit', hear: ['slap_smack', 'liquid_squishing']}],
    ['frog-gulp', 'Gulp', 'It swallows what it caught', 'gulp', 0.8, 'A big cartoon frog swallows something whole: one deep comic gulp sliding down its throat.', {keep: 0.8, hear: ['gulp', 'gargling', 'burp', 'swallow']}],
    ['frog-stick', 'Stuck', 'Its tongue sticks to a wall', 'boing', 0.6, 'A wet tongue sticks to a stone wall and pulls tight: a sticky smack, then a stretching rubbery twang.', {keep: 0.6, shape: 'hit', hear: ['boing', 'slap_smack', 'liquid_squishing']}],
    ['frog-spring', 'Springs', 'Its tongue springs it into the wall', 'lick', 0.6, 'A stretched elastic band releases and launches a frog through the air: a rubbery snap and a fast whoosh.', {keep: 0.55, shape: 'hit', hear: ['boing', 'whoosh_swoosh_swish', 'whip']}],
    ['frog-splat', 'Splat', 'It smashes into the wall, and its acid hisses', 'hit', 1.2, 'A big wet slab of meat slaps hard against a stone wall: a heavy splat and a thud, then a short hiss.', {real: true, keep: 1.2, level: -14, shape: 'hit', hear: ['slap_smack', 'liquid_squishing', 'thump_thud', 'liquid_sizzle']}],
    ['frog-squashed', 'Squashed', 'A star, bomb or beam kills it', 'splash', 0.8, 'A wet squelch: a boot stepping on a squishy fruit.', {real: true, keep: 0.8, shape: 'hit', hear: ['liquid_squishing', 'frog', 'slap_smack']}],
    ['frog-burst', 'Too full', 'It eats too much and bursts', 'splash', 1.1, 'An overstuffed frog swells with a short rubbery stretch, then bursts with a big wet pop and splatter.', {keep: 1.1, hear: ['liquid_squishing', 'liquid_splashing', 'frog', 'gunshot_gunfire']}]
  ]],
  ['Gravity 8 Ball', [
    ['ball8-deploy', 'Placed', 'Air sucked in, then a low hum', 'well', 1.1, 'A tiny black hole opens inside a glass ball: air is sucked inward with a fast reverse whoosh, then a deep low gravity hum.', {keep: 1.1, hear: ['whoosh_swoosh_swish', 'hum', 'wind']}],
    ['ball8-knock', 'Knock', 'It knocks off something as it rolls', 'knock8', 0.5, 'A heavy solid glass ball knocks against stone: one dense short clack.', {keep: 0.35, shape: 'hit', hear: ['knock', 'glass_clink', 'tap', 'billiards']}],
    ['ball8-hit', 'Hit', 'A star hits it and it holds', 'glass', 0.7, 'A blade strikes a thick crystal ball that does not break: a sharp clink and a deep humming glass ring.', {keep: 0.7, shape: 'hit', hear: ['glass_clink', 'bell', 'knock']}],
    ['ball8-implode', 'Implodes', 'Everything rushes in, then a thump', 'implode', 1.8, 'Reverse suction whoosh rising fast, then a gigantic deep bass explosion thump.', {shape: 'swell', after: 0.25, keep: 1.4, level: -13, hear: ['boom', 'explosion', 'whoosh_swoosh_swish', 'thump_thud']}],
    ['ball8-fizzle', 'Fizzles', 'Never rolled: it fizzles away', 'fizz', 0.8, 'A small energy ball loses power and fades out: a soft glassy fizz with a falling hum.', {keep: 0.8, hear: ['snake_hiss', 'liquid_spraying', 'frying_food']}]
  ]],
  ['Foxfire Fungus', [
    ['fungus-die', 'The fungus dies', 'Its last mushroom bursts, and the whole mould dies from there outward (a mushroom killed while others live: only the burst)', 'fungus-die', 3, '', {real: true, takes: 3, use: [2, 1, 1], start: [0, 0.22, 0], trail: [6, 17], keep: 2.6, level: -15, shape: 'hit', after: 1.5, hear: ['liquid_squishing', 'crushing', 'fire_crackle', 'wood_cracking', 'tearing', 'crumpling_crinkling', 'rustling_leaves'], ban: ['boom', 'explosion', 'gunshot_gunfire', 'frog', 'bird', 'insect'], ways: [
      'A giant ripe mushroom bursts with one thick heavy wet squelch, then dry crackling spreads outward through dead leaves, thinner and quieter until it is gone.',
      'A whole cabbage is torn apart by hand: one deep wet fibrous rip and crunch, then a long slow crumple of dry leaves being crushed, softer and softer until silence.',
      'A heavy soaked sponge is squashed flat with one deep soft wet splat, then thick foam collapses: thousands of small bubbles popping and crackling, thinner and quieter until silence.']}]
  ]],
  ['Other cards', [
    ['hand-snap', 'Rubber Hand snaps', 'It is used up', 'snap', 0.7, 'A rubber glove being snapped hard: one loud stretchy slap of latex.', {real: true, keep: 0.7, shape: 'hit', hear: ['finger_snapping', 'slap_smack', 'plucked_string_instrument', 'gunshot_gunfire']}],
    ['hand-eaten', 'Rubber Hand eaten', 'A crawler melts it into the floor', 'snap', 1, 'Wet sticky slime squelching and sizzling as it melts.', {keep: 1, hear: ['liquid_squishing', 'liquid_sizzle', 'liquid_bubbling']}],
    ['thrown-landing', 'Thrown landing', 'A thrown crawler or bear hits the floor', 'boing', 0.6, 'One bouncy rubber ball thud on a floor.', {real: true, keep: 0.6, shape: 'hit', hear: ['basketball_bounce', 'thump_thud']}],
    ['laser-burn', 'Laser burns it up', 'The beam burns something away', 'fizz', 1, 'A laser blast sizzles and burns an object to ash: hot searing sizzle with fire crackle.', {real: true, keep: 1, shape: 'hit', hear: ['liquid_spraying', 'frying_food', 'fire_crackle', 'fire']}],
    ['wall-block', 'Wall blocks water', 'Ionized water stops at a wall', 'fizz', 0.6, 'Electric sparks crackle and fizz against stone, short burst.', {real: true, keep: 0.55, shape: 'hit', hear: ['electricity', 'liquid_sizzle', 'zap']}],
    ['construct-removed', 'Removed', 'You double-tap one of yours away', 'crumble', 0.6, 'An object vanishes in a soft puff of dust: one light airy poof.', {keep: 0.5, shape: 'hit', hear: ['whoosh_swoosh_swish', 'air_horn', 'wind']}]
  ]],
  ['In the match', [
    ['not-allowed', 'Not allowed', 'You try something you can\'t', 'bad', 0.5, 'Game interface error sound: two very short low dull electronic buzzes, bup-bup.', {keep: 0.35, level: -20, shape: 'hit', hear: ['beep', 'reverse_beeps']}],
    ['wall-drop', 'Striped wall drops', 'FIGHT! and the wall sinks into the floor', 'gdrop', 1.3, 'A heavy concrete barrier drops into the floor: a deep stone grind and one heavy low slam.', {keep: 1.2, level: -15, hear: ['thump_thud', 'door_slam', 'thunder', 'rumble']}],
    ['duel-setup', 'Set up!', 'A duel begins behind the striped wall', 'notch', 0.5, 'Two short bright sci-fi computer beeps, ready signal.', {keep: 0.4, level: -19, hear: ['beep', 'click']}],
    ['time-up', 'Time!', 'The clock runs out', 'gate', 1.6, 'The end of a round in a fight: one loud boxing arena buzzer horn, short and powerful, stopping dead.', {keep: 1.5, level: -14, shape: 'hit', hear: ['air_horn', 'buzzer', 'foghorn', 'vehicle_horn']}]
  ]],
  ['Results screen', [
    ['victory', 'You win', 'You win without a knockout (they left)', 'win', 2, '', {round: 2, takes: 3, keep: 2, hear: ['boom', 'fireworks', 'whoosh_swoosh_swish', 'thump_thud', 'glass_clink'], ban: HORNS, ways: [
      '=A magical burst of light: a warm explosive boom, then a long glittering cascade of sparkles floating down and a soft shimmering glow.',
      'A fast rush of electricity hits with a deep bass impact, then hot sparks crackle, scatter and die away.',
      'One huge deep drum hit in a big hall, then a bright shimmer of light blooms out of it and slowly fades.']}],
    ['defeat', 'You lose', 'You lose without a knockout', 'lose', 2, '', {round: 2, takes: 3, keep: 2, hear: ['boom', 'thump_thud', 'electricity', 'machinery'], ban: HORNS, ways: [
      'A big lab machine is switched off: a heavy switch clunks, and its motor and fan slow down and stop.',
      'A deep soft bass impact, then the air is sucked out of the room and everything goes quiet. Dark, serious.',
      'Heavy lab lights clunk off, one after another, each lower than the last, leaving a low fading hum.']}],
    ['victory-reveal', 'VICTORY slams in', 'The word lands and your lights strike', 'pxVictory', 2.5, '', {round: 2, takes: 3, keep: 2.4, level: -13, shape: 'hit', hear: ['boom', 'explosion', 'fireworks', 'thump_thud'], ban: HORNS, ways: [
      '=A massive burst of light: a huge deep explosive boom, then a glittering cascade of sparkles pouring down and a wide shimmering glow.',
      'A giant steel slab slams down with an enormous sub bass boom, stadium floodlights clank on, and hot electric sparks shower over concrete.',
      'A fast whoosh into a colossal explosion, then big fireworks crackle and echo across a stadium.']}],
    ['defeat-reveal', 'DEFEAT comes down', 'The word lands and your lights go', 'pxDefeat', 2.2, '', {round: 2, takes: 3, keep: 2.1, shape: 'hit', hear: ['boom', 'thump_thud', 'explosion'], ban: HORNS, ways: [
      'A heavy dull impact on concrete, then a big motor slows down, shudders and stops.',
      'A dark cinematic low hit, muffled and huge, with loose rubble settling and a long cold rumble fading out.',
      'A massive metal door slams shut in an empty concrete hall, and the deep echo dies away.']}],
    ['draw-reveal', 'DRAW lands', 'Nobody won', 'pxDraw', 1.5, '', {round: 2, takes: 3, keep: 1.4, shape: 'hit', hear: ['boom', 'thump_thud', 'hammer', 'door_slam'], ban: HORNS, ways: [
      'Two massive steel blocks slam into each other at full speed and lock together, with a deep boom and a short metal ring.',
      'Two heavy impacts almost at once, left then right, deep and powerful, with a short dark echo in a concrete hall.',
      'One giant hammer blow on thick steel plate: a hard deep boom, and a short dull ring that dies away.']}],
    ['name-slam', 'A name slams down', 'Their win, and the name in every victory film', 'pxSlam', 0.9, '', {round: 2, takes: 3, keep: 0.85, level: -14, shape: 'hit', hear: ['boom', 'thump_thud', 'explosion'], ban: HORNS, ways: [
      'A huge hard punch impact with a tight sub bass thump and concrete cracking under it. Cinematic, powerful, very short.',
      'A heavy steel stamp hits concrete at full force: a sharp crack on top, a deep boom underneath, small debris scattering.',
      'A deep trailer impact, one massive tight low boom with a whip-crack attack, cut off short.']}],
    ['defeat-thud', 'Fist on the floor', 'The losing robot hits the floor', 'pxThud', 0.5, 'A heavy fist pounds a concrete floor once, dull deep thud.', {real: true, keep: 0.45, shape: 'hit', hear: ['thump_thud', 'bass_drum', 'knock', 'door_slam']}],
    ['panel-whoosh', 'Panels race in', 'Each results panel', 'pxWhoosh', 0.6, 'A big heavy panel races in: one fast deep whoosh with a clean end.', {keep: 0.55, hear: ['whoosh_swoosh_swish', 'wind']}],
    ['reward-pop', 'Reward pops in', 'Each reward, a step higher every time', 'pxReward', 0.5, 'A small reward pops onto the screen: one bright bubbly pop with a tiny glassy sparkle.', {keep: 0.45, shape: 'hit', hear: ['burst_pop', 'chime', 'click']}],
    ['reward-count', 'Number counting up', 'Each step, rising in pitch', 'kitCount', 0.5, 'One extremely short soft digital counter tick.', {keep: 0.07, level: -23, shape: 'hit', hear: ['click', 'tick']}],
    ['into-arena', 'Into the arena', 'The ink wipe with the logo', 'pxToBattle', 1.6, 'A fast rising whoosh of liquid rushing past, ending in one deep cinematic boom.', {shape: 'swell', after: 0.25, keep: 1.3, level: -14, hear: ['whoosh_swoosh_swish', 'boom', 'liquid_splashing']}]
  ]],
  ['Level up and clearance', [
    ['level-up', 'Level up', 'A new level, a new clearance, a big unlock', 'promo', 2.2, 'An exciting level-up jingle: a fast sparkling synth arpeggio climbs into a bright shimmering major chord.', {keep: 2.2, tune: true, hear: ['music', 'synthesizer', 'chime']}],
    ['clearance-scan', 'Clearance scan', 'A light sweeps over your new clearance card', 'scan', 0.7, 'A sci-fi security scanner sweeps once: a smooth rising electronic scan.', {keep: 0.65, hear: ['synthesizer', 'beep', 'whoosh_swoosh_swish']}],
    ['clearance-slam', 'Clearance stamps down', 'The clearance number lands', 'versus', 1.2, 'A giant metal security stamp slams down: a heavy metallic impact with a vault-door clank and a short low boom.', {keep: 1.2, level: -14, shape: 'hit', hear: ['thump_thud', 'door_slam', 'boom', 'hammer']}]
  ]],
  ['Chemical X pour', [
    ['barrel-in', 'Barrel appears', 'It spins up in the middle of Home', 'cxIn', 0.6, 'Fast whoosh and a hollow thump of a plastic water barrel landing, water sloshing inside.', {real: true, keep: 0.6, hear: ['whoosh_swoosh_swish', 'thump_thud', 'liquid_sloshing', 'liquid_splashing']}],
    ['barrel-fly', 'Barrel flies over', 'To your flask on the left', 'cxFly', 0.9, 'A barrel of liquid floats across the room: a soft smooth whoosh with liquid sloshing inside.', {keep: 0.85, level: -20, hear: ['whoosh_swoosh_swish', 'liquid_sloshing', 'liquid_splashing']}],
    ['flask-cap', 'Flask cap opens', 'The flask flips open', 'cxCap', 0.5, 'A small metal flask cap flips open: one crisp springy metal click.', {keep: 0.35, level: -19, shape: 'hit', hear: ['click', 'tap', 'glass_clink']}],
    ['barrel-pop', 'Barrel lid pops', 'Its lid flies off and vapour puffs out', 'cxPop', 1, 'Champagne cork pop, deep and loud, followed by a fizzy hiss of gas.', {real: true, keep: 0.95, shape: 'hit', hear: ['click', 'liquid_spraying', 'thump_thud', 'boom']}],
    ['chemx-pour', 'Chemical X pours', 'Cut to how much you won (up to 3.2 s)', 'cxPour', 6, 'Liquid pouring continuously into a glass flask, steady deep glugging that rises in pitch as the flask fills up, without stopping.', {shape: 'even', pitch: 1, real: true, keep: 3.6, hear: ['liquid_pouring', 'liquid_filling_container', 'water', 'liquid_bubbling']}],
    ['barrel-shut', 'Barrel lid shuts', 'The lid claps back on', 'cxShut', 0.6, '', {round: 2, takes: 3, real: true, keep: 0.5, shape: 'hit', hear: ['thump_thud', 'door_slam', 'door', 'drum'], ways: [
      'A fist thumps the lid of a big hollow plastic drum shut: one deep hollow knock and a snap.',
      'A heavy screw-top jerrycan cap is pressed down and clicks tight: a hollow thunk and then a firm plastic click.',
      'A big plastic storage barrel closed with a steel locking ring: a solid thud and a metal latch snapping over.']}],
    ['pass-drops', 'Last drops', 'They jump into the Bad Pass bar', 'cxDrops', 0.5, 'Four quick water drops dripping into a glass of water.', {real: true, keep: 0.45, level: -19, hear: ['liquid_dripping', 'water']}],
    ['pass-fill', 'Bad Pass fills', 'Cut to how much you won (up to 1.9 s)', 'cxFill', 4, 'Liquid filling a glass bottle to the top, smooth and bubbling, rising steadily in pitch.', {shape: 'even', pitch: 1, real: true, keep: 2.1, level: -19, hear: ['liquid_filling_container', 'liquid_bubbling', 'liquid_pouring']}],
    ['pass-tier', 'Bad Pass tier up', 'The next tier is reached', 'cxTier', 1.2, 'A bright golden ding-ding with a glossy sparkle: a small win in a game.', {keep: 1.2, tune: true, shape: 'hit', hear: ['bell', 'chime', 'glockenspiel', 'music']}]
  ]],
  ['The Lab', [
    ['card-upgrade', 'Upgrade a card', 'Atoms stream in and it levels up', 'up', 1.5, 'Magical power-up: a fast whoosh of energy rushes in, then a shining metallic shimmer and a warm bright chime chord.', {keep: 1.5, hear: ['chime', 'wind_chime', 'glockenspiel', 'whoosh_swoosh_swish', 'synthesizer']}],
    ['card-create', 'Create pressed', 'The blueprint lifts out of the panel', 'craft', 0.8, 'A glowing blueprint card lifts off a table: a soft electronic activation and an airy upward swish.', {keep: 0.8, hear: ['whoosh_swoosh_swish', 'chime']}],
    ['forge-rise', 'Forge light comes up', 'The room goes dark and light rises', 'kitRise', 1.3, 'A magical shimmer slowly swells upward, airy and sparkling, like light rising.', {shape: 'swell', keep: 1.3, level: -19, hear: ['chime', 'music', 'whoosh_swoosh_swish']}],
    ['card-whoosh', 'Card flies', 'A card flies out, or back to its place', 'kitOut', 0.5, 'Short whoosh, light and fast, something thin swishing past.', {keep: 0.4, level: -19, hear: ['whoosh_swoosh_swish']}],
    ['forge-atom', 'Atom goes in', 'Each one, a step higher', 'forgeHit', 0.6, '', {round: 2, takes: 3, keep: 0.55, shape: 'hit', hear: ['electricity', 'whoosh_swoosh_swish', 'thump_thud', 'fire_crackle'], ban: CHIMES, ways: [
      'A ball of plasma is swallowed into a force field: a short deep electric thump with a soft crackle. Sci-fi, powerful.',
      'A quick rush of hot energy hits and soaks into metal: a tight punchy pulse with a little sizzle.',
      'A heavy steel ball slams onto a powerful magnet: a hard solid clack, and a short deep electric buzz after it.']}],
    ['forge-strain', 'Card strains', 'Half a second before it bursts', 'kitCharge', 0.9, '', {round: 2, takes: 3, keep: 0.6, shape: 'build', hear: ['electricity', 'whoosh_swoosh_swish', 'thunder', 'machinery', 'engine'], ban: CHIMES, ways: [
      'A powerful electric generator overloads: its whine and rumble climb fast, shaking, right up to breaking point.',
      'A deep rumble shakes harder and harder with crackling electricity, swelling fast to its breaking point.',
      'Air rushes inward in a fast powerful suction that swells louder and stops dead.']}],
    ['forge-burst', 'New card bursts open', 'The blueprint becomes the card', 'kitPop', 2, 'A magical burst of light: a warm explosive boom, then a glittering cascade of sparkles and a joyful shimmering chord.', {keep: 2, level: -14, shape: 'hit', tune: true, hear: ['fireworks', 'boom', 'chime', 'music']}],
    ['new-card-slam', 'NEW CARD! lands', 'The words slam down over it', 'forgeSlam', 1.5, '', {round: 2, takes: 3, keep: 1.4, level: -13, shape: 'hit', hear: ['boom', 'fireworks', 'explosion', 'thump_thud'], ban: HORNS, ways: [
      '=A huge burst of light: a hard punch and a massive explosive boom, then a bright glittering explosion of sparkles flying outward.',
      'A giant hits the ground with both fists, a massive powerful slam, then a shockwave of glittering light rushes past.',
      'Electric energy slams into steel with a thunderous crack, and a shower of hot bright sparks explodes out of it.']}]
  ]],
  ['Menus', [
    ['locked', 'Locked', 'A locked tab or colour, a wrong friend code', 'deny', 0.5, 'A locked metal latch rattles twice and does not open: two quick dull metallic clacks.', {keep: 0.45, level: -19, shape: 'hit', hear: ['door_lock', 'click', 'knock']}],
    ['done', 'Done', 'Friend added, signed in, lab saved, a step done', 'claim', 0.9, 'A friendly success chime: two soft bright rising mallet notes.', {keep: 0.9, level: -19, tune: true, shape: 'hit', hear: ['chime', 'bell', 'marimba_xylophone', 'glockenspiel']}],
    ['platinum-land', 'Platinum lands', 'Each Platinum Credit, a step higher', 'coin', 0.5, 'A small heavy platinum crystal bar lands on metal: one elegant short crystal clink.', {keep: 0.45, shape: 'hit', hear: ['glass_clink', 'bell', 'coin_dropping']}],
    ['invite', 'Duel invite', 'A friend challenges you, or a gift arrives', 'stage', 1.3, 'A friendly but urgent challenge alert: two bright punchy sci-fi synth notes with a small metallic ring.', {keep: 1.2, tune: true, shape: 'hit', hear: ['chime', 'bell', 'music', 'beep']}],
    ['tube-back', 'Cancel the search', 'The FIGHT tube runs backwards', 'tubeBack', 1.1, 'A vacuum tube sucks air upward fast in a rushing whoosh, then closes with a soft mechanical thunk.', {keep: 1.05, hear: ['whoosh_swoosh_swish', 'air_conditioner', 'steam', 'vacuum_cleaner']}],
    ['sparks', 'Victory pick sparks', 'Sparks round the robot in Customize', 'stShine', 1, 'Sparkling magic wind chimes shimmer brightly for a moment.', {keep: 0.95, level: -19, hear: ['wind_chime', 'chime', 'glockenspiel']}]
  ]],
  ['Every victory film', [
    ['cine-riser', 'Title card wipes on', 'The half second into the card', 'cine:riser', 0.7, 'A spray can hiss sweeps up in pitch into a fast rising swoosh, building right to the end.', {pitch: 1, keep: 0.6, shape: 'build', hear: ['liquid_spraying', 'whoosh_swoosh_swish', 'snake_hiss']}],
    ['cine-reveal', 'Film opens', 'The card is blown away by a flash', 'cine:reveal', 1.8, 'A short reverse cymbal swell, then a deep cinematic boom hit with a long tail.', {shape: 'swell', after: 0.35, keep: 1.3, level: -14, hear: ['boom', 'cymbal', 'whoosh_swoosh_swish', 'thump_thud']}],
    ['cine-whoosh', 'Camera whips', 'The camera swings round', 'cine:whoosh', 0.6, 'A fast airy camera whip swish with a few paint droplets spattering at its end.', {keep: 0.55, hear: ['whoosh_swoosh_swish', 'whip']}],
    ['cine-impact', 'The freeze', 'The picture freezes: the loudest moment', 'cine:impact', 1.1, 'A huge comic-book punch impact: a cracking transient, a deep boom under it and a crunch of breaking glass on top.', {keep: 1, level: -12, shape: 'hit', hear: ['boom', 'explosion', 'glass_breaking', 'thump_thud']}],
    ['cine-bass', 'Bass drop', 'Under the freeze', 'cine:bass', 1.5, 'One cinematic sub-bass drop: a single very low boom sliding down in pitch.', {pitch: -1, keep: 1.1, shape: 'hit', hear: ['boom', 'bass_drum', 'thunder', 'synthesizer']}],
    ['cine-glint', 'Visor glint', 'Light runs across the visor', 'cine:glint', 0.6, 'A tiny bright glint of light on glass: one very high pure sparkling ting.', {keep: 0.55, level: -21, shape: 'hit', hear: ['chime', 'glass_clink', 'bell', 'triangle']}]
  ]],
  ['Film: The Showoff', [
    ['strut-step', 'Struts in', 'Each of its 7 steps', 'cine:step', 0.5, 'A single footstep of a heavy boot on a concrete floor.', {real: true, keep: 0.28, shape: 'hit', takes: 4, hear: ['person_walking', 'person_running', 'thump_thud', 'knock']}],
    ['showoff-groove', 'Strut beat', 'Under the strut: 111 bpm, 4 beats', 'cine:kick', 5, 'One bar of a tight swaggering electronic hip hop drum loop at 111 bpm: punchy kick, crisp snare, hi-hats, funky bass stab.', {bpm: 111, keep: 2.17, tune: true, shape: 'hit', hear: ['drum', 'drum_kit', 'hip_hop_music', 'music', 'bass_drum']}],
    ['stinger-hero', 'Its signature', 'On the freeze', 'cine:stinger', 2, 'A triumphant synth-brass stab, then a fast glossy arpeggio climbs to a confident held major chord.', {keep: 2, tune: true, shape: 'hit', hear: ['music', 'synthesizer', 'brass_instrument']}],
    ['pose-hero', 'Last pose', 'The pose lands', 'cine:pose', 1.4, 'One bright confident synth-brass chord stab in C major with a short sparkle.', {keep: 1.3, tune: true, shape: 'hit', hear: ['music', 'brass_instrument', 'synthesizer']}]
  ]],
  ['Film: Experiment Gone Right', [
    ['flask-shake', 'Flask shaken', 'By its visor', 'cine:fizz', 3, 'Liquid shaken back and forth fast in a glass bottle without stopping, sloshing and fizzing.', {shape: 'even', real: true, keep: 1.5, hear: ['liquid_sloshing', 'liquid_splashing', 'liquid_bubbling', 'water']}],
    ['flask-glass', 'Flask lands', 'Behind it', 'cine:glass', 0.5, 'Glass bottle clinks down on a hard table, one clear clink with a little crack.', {real: true, keep: 0.45, shape: 'hit', hear: ['glass_clink', 'glass_breaking']}],
    ['eruption', 'Eruption', 'The experiment goes off', 'cine:boom', 1.8, 'Volcano-like explosion of foam: a deep boom, then thick liquid gushing and splattering.', {real: true, keep: 1.7, level: -13, shape: 'hit', hear: ['boom', 'eruption', 'thunder', 'liquid_splashing', 'gurgling']}],
    ['stinger-lab', 'Its signature', 'On the freeze', 'cine:stinger', 2, 'A bubbling fizzy synth arpeggio bursts upward and resolves on a bright eureka bell chord.', {keep: 2, tune: true, shape: 'hit', hear: ['music', 'synthesizer', 'bell', 'chime']}],
    ['pose-lab', 'Last pose', 'The pose lands', 'cine:pose', 1.4, 'One bright glassy bell and synth chord stab with a bubbly sparkle.', {keep: 1.3, tune: true, shape: 'hit', hear: ['music', 'bell', 'chime', 'synthesizer']}]
  ]],
  ['Film: The Punk', [
    ['punk-riff', 'Air guitar riff', '150 bpm, 8 beats', 'cine:chord', 6, 'Fast garage punk rock at 150 bpm: distorted electric guitar power chords and pounding drums, raw and loud.', {bpm: 150, keep: 3.2, tune: true, hear: ['electric_guitar', 'guitar', 'rock_music', 'punk_rock', 'drum_kit', 'music']}],
    ['record-scratch', 'Record scratch', 'Before its jump', 'cine:scratch', 0.6, 'One DJ record scratch, vinyl rewound fast under the needle.', {keep: 0.5, shape: 'hit', hear: ['disc_scratching']}],
    ['crash-cymbal', 'It lands', 'A trashy crash', 'cine:crash', 1.8, 'One trashy loud crash cymbal hit with a kick drum, ringing out.', {keep: 1.7, shape: 'hit', hear: ['cymbal', 'drum', 'drum_kit', 'hi_hat']}],
    ['spray-tag', 'Tags the wall', 'Each word sprayed on', 'cine:spray', 0.6, 'Spray paint can: a quick rattle of the ball, then one short sharp hiss of spray paint.', {real: true, keep: 0.5, shape: 'hit', takes: 3, hear: ['liquid_spraying', 'rattle_instrument', 'snake_hiss', 'snake_rattle']}],
    ['stinger-rock', 'Its signature', 'On the freeze', 'cine:stinger', 2, 'Punk rock ending hit: a distorted electric guitar power chord slam with crash cymbal, ringing out for two seconds.', {keep: 2, tune: true, shape: 'hit', hear: ['electric_guitar', 'guitar', 'rock_music', 'music', 'drum_kit']}],
    ['pose-rock', 'Last pose', 'The pose lands', 'cine:pose', 1.5, 'One final distorted punk guitar chord hit with a cymbal, choked off.', {keep: 1.4, tune: true, shape: 'hit', hear: ['electric_guitar', 'guitar', 'music', 'cymbal']}]
  ]],
  ['Film: The Unbothered', [
    ['lazy-whistle', 'Whistles', 'While it checks its nails', 'cine:whistle', 1.1, 'A person idly whistles three lazy careless notes.', {keep: 1, level: -19, tune: true, hear: ['whistling', 'whistle']}],
    ['lab-alarm', 'Lab alarm', 'The lab burns behind it', 'cine:alarm', 4, 'Emergency evacuation alarm in a building: a loud two-tone electronic siren repeating steadily, high, low, high, low.', {real: true, keep: 4, level: -21, hear: ['siren', 'civil_defense_siren', 'smoke_detector', 'emergency_vehicle', 'alarm_clock', 'ambulance_siren']}],
    ['robot-yawn', 'Yawns', 'It stretches', 'cine:yawn', 1.1, 'A small robot gives a lazy bored yawn: a soft synthetic voice-like tone that opens up and slides down.', {keep: 1.1, level: -18, tune: true, hear: ['yawn', 'sigh', 'synthesizer']}],
    ['thumb-ding', 'Thumbs up', 'As it gives its thumb', 'cine:ding', 1, 'One clean dry desk bell ding.', {keep: 0.95, level: -18, tune: true, shape: 'hit', hear: ['bell', 'chime', 'bicycle_bell']}],
    ['stinger-chill', 'Its signature', 'On the freeze', 'cine:stinger', 2.2, 'A laid-back lo-fi electric piano jazz chord with soft vinyl crackle, deliberately unimpressed.', {keep: 2.2, tune: true, shape: 'hit', hear: ['music', 'piano', 'electric_piano', 'keyboard_musical']}],
    ['pose-chill', 'Last pose', 'The pose lands', 'cine:pose', 1.5, 'One soft mellow electric piano chord with a lazy finger snap.', {keep: 1.4, tune: true, shape: 'hit', hear: ['piano', 'electric_piano', 'music', 'finger_snapping', 'keyboard_musical']}]
  ]]
];
export const SOUNDS = SECTIONS.flatMap(([section, list]) => list.map(([id, name, when, hook, dur, what, o = {}]) =>
  Object.assign({id, section, name, when, hook, dur, prompts: (o.ways || [what]).map(w => w.startsWith('=') ? w.slice(1) + TUNE : w + (o.tune ? TUNE : o.real ? REAL : o.ways ? BIG : END)), round: 1, ban: [], keep: dur, level: -17, shape: '', hear: [], tune: false, takes: 2}, o)));
