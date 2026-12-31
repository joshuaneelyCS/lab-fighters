// What the owner said about each sound. embed.mjs puts MATCH, TRIAL and REST in the game; the listening page (page.mjs) asks about everything not here.
// 2026-12-18: they went through the page down to the Lab and told Claude (nothing was ticked), naming what they didn't want; the rest they
// called okay or passed over, and it went in. Being remade ('round: 2' in sounds.mjs): You win, You lose, VICTORY, DEFEAT, DRAW, the name slam,
// the barrel's lid, the atoms going in, the card straining and NEW CARD!. Not answered yet: Menus. (The victory films have theirs from victory.mjs since 2026-12-21.)
// 2026-12-30: ticked on the page, the end of a match's two (tension.mjs): the announcer's first, "Double speed!", and the heartbeat's third, the dark one.
const words = s => s.trim().split(/\s+/);
export const MATCH = words(`bomb-dud knock-over mirror-deploy mirror-tick mirror-lock mirror-hit mirror-shatter bear-deploy bear-send bear-hit bear-gone water-ionize
  battery-deploy battery-discharge battery-empty frog-deploy frog-tongue frog-snatch frog-gulp frog-stick frog-spring frog-splat frog-squashed frog-burst
  ball8-deploy ball8-knock ball8-hit ball8-implode ball8-fizzle fungus-die thrown-landing laser-burn wall-block construct-removed not-allowed double-speed hp-low`);
export const REST = words(`defeat-thud panel-whoosh reward-pop reward-count into-arena level-up clearance-scan clearance-slam barrel-in barrel-fly flask-cap barrel-pop
  chemx-pour pass-drops pass-fill pass-tier card-upgrade card-create forge-rise card-whoosh forge-burst`);
// in the game for now, at the owner's request, and still waiting for their pick (2026-12-21): sounds of a match. Once they pick, it moves to MATCH (or NO)
export const TRIAL = words(`slime-summon slime-roll slime-eat slime-splat`);
// no sound wanted there: these moments stay silent (the Acid Crawler has enough of its own; short-circuit is one of its moments too)
export const NO = words(`crawler-send crawler-latch crawler-bite crawler-fizzle crawler-charged acid-sting acid-melt melt-crumble short-circuit mirror-reflect hand-snap hand-eaten
  wall-drop duel-setup time-up`);
export const TAKE = {'hp-low': 'c'};   // which take of each is in the game, when it isn't the first ('b')
export const fileOf = id => `${id}-${TAKE[id] || 'a'}`;
