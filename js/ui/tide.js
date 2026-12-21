// Quantum Tide's settings (developers only: DEV → Arena → Quantum Tide). The Quantum Graffiti arena floats over an ocean of spray paint
// (tools/arena3d/quantum-graffiti-void.mjs: QuantumGraffitiVoid); this is a slider for each thing about it that can be set, over the live
// arena in the Sandbox. What is set stays on this phone (LFArena3D.tide) until Reset. Copy gives the settings as text: put in js/arena-kit.js
// (DECKS: quantum-void, tide) they are everybody's.
LFUI.add('tide', (() => {
  const U = LFUI;
  let el = null, watch = 0;
  const T = () => window.LFArena3D && LFArena3D.tide;
  const show = (k, v) => k === 'depth' ? String(Math.round(v)) : v.toFixed(2);
  async function open() {
    if (el) return;
    const kit = LFArenaKit;
    U.H.sandbox();
    const here = U.H.arena.info;
    if (!(here.on && kit.resolve(here.cfg).deck.tide)) await U.H.arena.show(kit.preset('graffiti'));   // (only to look at: the lab you saved is left alone)
    if (el || !T()) return;
    const P = T().PARAMS, num = Object.keys(P).filter(k => k !== 'palette');
    el = U.el(`<section id="tideSet" aria-label="Quantum Tide"><header><h2>Quantum Tide</h2><button type="button" data-a="x" aria-label="Close"><svg aria-hidden="true"><use href="#i-x"/></svg></button></header>
      ${num.map(k => `<label>${P[k].name}<input type="range" data-k="${k}" min="${P[k].v[1]}" max="${P[k].v[2]}" step="${P[k].v[3]}"><output data-o="${k}"></output></label>`).join('')}
      <div class="c">${P.palette.v.map((c, i) => `<input type="color" data-c="${i}" aria-label="Colour ${i + 1}">`).join('')}</div>
      <div class="b"><button type="button" class="pbtn glass" data-a="reset">Reset</button><button type="button" class="pbtn cyan" data-a="copy">Copy</button></div></section>`);
    document.body.appendChild(el); sync();
    watch = setInterval(() => { if (U.H.scr !== 'arena') close(); }, 300);   // (away to another tab: it goes too)
    el.addEventListener('input', e => {
      const k = e.target.dataset.k, c = e.target.dataset.c;
      if (k) T().set({[k]: +e.target.value}); else if (c) { const p = T().values.palette.slice(); p[+c] = e.target.value; T().set({palette: p}); }
      sync(true);
    });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      U.H.sfx('tick');
      if (b.dataset.a === 'x') close();
      else if (b.dataset.a === 'reset') { T().reset(); sync(); }
      else copy(b);
    });
  }
  function sync(typing) {
    const v = T().values;
    for (const o of el.querySelectorAll('[data-o]')) o.textContent = show(o.dataset.o, v[o.dataset.o]);
    if (typing) return;
    for (const i of el.querySelectorAll('[data-k]')) i.value = v[i.dataset.k];
    for (const i of el.querySelectorAll('[data-c]')) i.value = v.palette[+i.dataset.c];
  }
  function copy(b) {
    const text = JSON.stringify(T().own), said = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copy'; }, 1400); };
    try { navigator.clipboard.writeText(text).then(() => said('Copied'), () => said('Can\u2019t copy')); } catch (err) { said('Can\u2019t copy'); }
  }
  function close() { clearInterval(watch); if (el) el.remove(); el = null; U.H.arena.show(null); }
  return {open, close, get on() { return !!el; }};
})());
