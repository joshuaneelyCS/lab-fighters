// Your rank on Home: the owner's neon frame (media/home/rank.webp, tools/rank_frame.py) under the Bad Pass, beside your robot's
// face, with your rank in it (pro.rp), the number ranked matches move. js/ui/hub.js draws it (html) and places it (place).
// The numerals are the ones on the owner's picture, not Drip: 1, 9, 4, 8 and the comma are traced from it, and the rest are drawn
// to match. GLYPH: how wide, and the outline standing straight, 371 high; num() sets them side by side and leans them over.
LFUI.add('rank', (() => {
  const U = LFUI;
  const NINE = 'M131 -2C230 -2 288 48 288 190V262C288 340 240 377 159 377C78 377 29 342 29 272H115C117 296 134 305 156 305C181 305 197 291 197 265V215C180 230 155 239 121 239C42 239 0 188 0 110C0 38 46 -2 131 -2ZM142 69C109 69 94 86 94 118C94 155 107 172 142 172C166 172 181 166 192 150C194 139 194 125 193 114C191 85 175 69 142 69Z';
  const turned = (d, w, h) => d.replace(/([MCLHV])([^A-Z]*)/g, (_, c, a) => c + a.trim().split(/ (?=.)/).map((v, i) => (c === 'V' || c !== 'H' && i % 2 ? h : w) - v).join(' '));   // half a turn: the 6 is the 9 on its head
  const GLYPH = {
    0: [286, 'M131 -2C228 -2 286 50 286 165V205C286 325 240 377 155 377C58 377 0 325 0 210V170C0 50 46 -2 131 -2ZM139 69C106 69 94 88 94 145V225C94 283 112 306 147 306C180 306 192 287 192 230V150C192 92 174 69 139 69Z'],
    1: [236, 'M2 39L107 0H172V297H236V371H14V297H79V92L0 115Z'],
    2: [270, 'M4 112C4 38 52 -2 134 -2C218 -2 268 38 268 108C268 165 240 200 185 240C150 266 128 281 118 297H270V371H0V310C0 270 30 240 84 202C150 156 176 140 176 108C176 82 162 69 134 69C106 69 92 84 92 112Z'],
    3: [279, 'M6 104C6 36 52 -2 128 -2C214 -2 268 38 268 104C268 144 253 168 228 178C260 189 279 222 279 268C279 338 228 377 141 377C52 377 0 340 0 270H88C90 295 108 305 140 305C172 305 187 293 187 262C187 230 171 216 137 216H92V150H133C164 150 177 139 177 110C177 82 162 69 133 69C106 69 94 80 92 104Z'],
    4: [301, 'M144 0H253V221H301V295H253V371H165V295H3L0 221ZM164 105L87 221H164Z'],
    5: [283, 'M30 0H264V74H118L115 137C132 128 150 124 172 124C240 124 283 170 283 240C283 330 230 377 143 377C54 377 0 340 0 270H88C90 295 108 305 138 305C172 305 190 287 190 250C190 213 174 196 145 196C126 196 113 202 106 215H18Z'],
    6: [288, turned(NINE, 288, 375)],
    7: [270, 'M0 0H270V70L148 371H46L168 76H0Z'],
    8: [281, 'M130 -1C215 -1 271 40 271 108C271 148 256 170 231 179C262 190 281 222 281 270C281 338 228 377 144 377C56 377 0 330 0 248C0 212 14 187 44 176C14 163 0 133 0 98C0 36 46 -1 130 -1ZM134 69C106 69 91 82 91 110C91 140 105 152 138 152C167 152 179 140 179 110C179 84 164 69 134 69ZM139 213C107 213 92 228 92 257C92 292 110 306 143 306C174 306 189 293 189 261C189 228 171 213 139 213Z'],
    9: [288, NINE],
    ',': [108, 'M22 275H90C103 275 108 284 108 296V338C108 352 104 362 96 373C80 394 58 415 38 435C36 437 34 438 31 438H8C1 438 -2 430 2 424L39 363H22C9 363 4 355 4 344V294C4 282 10 275 22 275Z']
  };
  const GAP = 28, LEAN = 0.21, H = 371;
  function num(n) {                    // a number as a picture, as tall as the box it is in
    const s = [...U.fmt(Math.max(0, Math.round(+n || 0)))].filter(c => GLYPH[c]); let x = 0, d = '';
    s.forEach((c, i) => { d += `<path d="${GLYPH[c][1]}" transform="translate(${x})"/>`; x += GLYPH[c][0] + (i === s.length - 1 ? 0 : c === ',' ? 16 : GAP); });
    const over = H * LEAN;            // how far the tops lean out to the right
    const w = Math.ceil(x + over + 8);
    return `<svg viewBox="-4 -6 ${w} 450" style="aspect-ratio:${w}/450" aria-hidden="true"><defs><linearGradient id="rankGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop stop-color="#fecd20"/><stop offset="1" stop-color="#fbb702"/></linearGradient></defs><g fill="url(#rankGold)" fill-rule="evenodd" transform="matrix(1 0 ${-LEAN} 1 ${over.toFixed(2)} 0)">${d}</g></svg>`;
  }
  const html = n => `<div class="hub-rank" role="img" aria-label="Your rank: ${U.fmt(n)}">${num(n)}</div>`;
  // where it goes: its right edge just short of your robot's head, as the painting has it, and down Home's left side in one even
  // column with what is over and under it: the Bad Pass, your rank, the rank flask (js/ui/ranktube.js), with the same gap between
  // each, and the flask centred on your rank. On a narrow phone it takes what there is between the head and the screen's edge
  const RIGHT = 346, WIDE = 240, SHAPE = 560 / 179, MARGIN = 10;     // the painting's px, but for MARGIN (the screen's)
  const FACE = [622, 690], SPACE = [12, 80], TALL = [8, 9], GLASS = 49;   // how high and low its middle may be (beside the face); the gap, at least (the screen's px) and at most; the flask's height, as a rule and at most (in radii), and its radius
  function column(g) {                 // g: HOMEBOT.geo(). In Home's px: {rank: {x, y, w, h}, x: the flask's middle, top, bottom, r: its radius, gap}
    const pg = U.$('pgHome'), f = pg.querySelector('.hbattle'), foot = U.pass && U.pass.foot(); if (!f || foot == null) return null;
    const right = g.ox + RIGHT * g.s, w = Math.min(Math.max(136, WIDE * g.s), right - MARGIN), h = w / SHAPE, r = Math.min(Math.max(GLASS * g.s, 19), 46);
    const floor = f.getBoundingClientRect().top - pg.getBoundingClientRect().top, room = floor - foot - h;
    let gap = Math.min(Math.max((room - TALL[0] * r) / 3, SPACE[0]), SPACE[1] * g.s); const y = Math.min(Math.max(foot + gap, g.oy + FACE[0] * g.s - h / 2), g.oy + FACE[1] * g.s - h / 2);
    gap = Math.max(gap, y - foot);    // (kept down beside the face: then the rest stand as far apart as that)
    const top = y + h + gap, bottom = Math.min(floor - gap, top + TALL[1] * r);
    return {rank: {x: right - w, y, w, h}, x: right - w / 2, top, bottom, r, gap};
  }
  function place(box, g, off) {        // off: how far in from the page's edge the hub starts
    const c = column(g); if (!c) return; const b = c.rank;
    Object.assign(box.style, {left: (b.x - off).toFixed(1) + 'px', top: b.y.toFixed(1) + 'px', width: b.w.toFixed(1) + 'px', height: b.h.toFixed(1) + 'px'});
  }
  function moved() { U.hub.fit(); U.ranktube.moved(); }               // the Bad Pass has found its place: the two under it, again
  return {num, html, place, column, moved};
})());
