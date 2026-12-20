// The game's maker's own last drawings, kept on their phone so that the reader (js/core/strokes.js) can be tested against a real hand. Asked for and agreed
// to by the owner, 2026-12-20: "your last few dozen drawings on your phone, never sent anywhere".
//   - only on the phone with the Developer suit (LFProgress.maker); on everyone else's, nothing is ever written down
//   - in localStorage 'lf.drawn', apart from the save: nothing sends it (the account takes only what js/net/account.js names), and it goes when the phone is made new
//   - the last MOST strokes, the oldest dropped: {t: when, s: [x, y, x, y, ...] in half pixels, r: what it was read as, two: read together with the one before,
//     can: what could be drawn, soon: what was cooling, m: where}. r is a construct, 'half' (it waited for a second stroke), or why it made nothing
// node tools/strokes/mine.mjs reads them from the phone, on the Mac it is plugged into, and reads every one again with the reader as it is now.
window.LFDrawn = (() => {
  const KEY = 'lf.drawn', MOST = 60, POINTS = 120, REST = 3000;   // REST, ms: written once the hand has been still that long, so never while something is being drawn
  let list = null, timer = 0;
  const on = () => { try { return LFProgress.hasSkin('dev'); } catch (err) { return false; } };
  const read = () => { if (!list) { try { list = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (err) {} if (!Array.isArray(list)) list = []; } return list; };
  function write() { clearTimeout(timer); timer = 0; if (!list) return; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (err) {} }
  function thin(pts) { const n = Math.min(POINTS, pts.length), o = []; for (let i = 0; i < n; i++) { const q = pts[n < 2 ? 0 : Math.round(i * (pts.length - 1) / (n - 1))]; o.push(Math.round(q.x * 2), Math.round(q.y * 2)); } return o; }
  function note(pts, g, o = {}) {      // a finished stroke, and what the game read it as (readMark). A tap isn't a drawing
    if (!on() || !g || !g.card && !g.pend && !g.bad) return;
    const e = {t: Date.now(), s: thin(pts), r: g.card || (g.pend ? 'half' : g.bad)}; if (g.two) e.two = 1;
    for (const k of ['can', 'soon', 'm']) if (o[k] && o[k].length) e[k] = o[k];
    read().push(e); list.splice(0, list.length - MOST);
    clearTimeout(timer); timer = setTimeout(write, REST);
  }
  const save = () => { if (timer) write(); };   // the app is being put away: what is still to be written
  addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  function wipe() { clearTimeout(timer); timer = 0; list = null; try { localStorage.removeItem(KEY); } catch (err) {} }
  return {note, wipe, on, get list() { return read().slice(); }, KEY, MOST};
})();
