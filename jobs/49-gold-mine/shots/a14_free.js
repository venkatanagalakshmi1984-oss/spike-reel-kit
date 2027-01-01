// Why? Only then the hidden gold comes out.
import { Wd, art, at, boom, boulT, ez, faceT, flatT, line, nugT, pk, qT, sayT, starT } from './mine.js';
export async function build({ dur = 3.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 boom 1.33 ding 2.23
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { const o = ez((t - 1.53) / .8); for (const s of [-1, 1]) at(g, 540 + s * 165 * o, 820, 1, () => { g.save(); g.beginPath(); g.rect(s < 0 ? -400 : 0, -400, 400, 800); g.clip(); boulT(g, 0, 0, 1, null, 0); g.restore(); if (o > .02) line(g, [[0, -250], [s * -14, -100], [s * 10, 60], [0, 200]], INK, 18); }, s * .18 * o); if (o > .1) for (let i = 0; i < 7; i++) nugT(g, 540 + (i - 3) * 48 * o, 820 - Math.sin(i * .9 + .4) * 130 * o + Math.sin(t * 6 + i) * 8, .6 * o, i); if (o > .8) { faceT(g, 540, 820, 50, 'h'); starT(g, 700, 620, 56, pk(t, 2.23)); starT(g, 400, 660, 44, pk(t, 2.43)); } qT(g, 860, 520, 100, pk(t, 0.13, 1.53)); }, items: [sayT('ఎందుకు?', 0, 5.5, 0.07, '#8338ec', { hide: 1.93 }), sayT('బంగారం బయటపడుతుంది!', 0, 5.5, 2.01, '#1f9d4d')] });
}
