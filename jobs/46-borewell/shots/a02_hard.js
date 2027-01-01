// And how do they break such hard rock?
import { Wd, art, at, boom, faceT, flatT, pk, poly, qT, rr, sayT } from './bore.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 boom 0.73 boom 1.33
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const j = t > 0.73 && t < 1.03 || t > 1.33 && t < 1.63 ? Math.sin(t * 70) * 8 : 0; at(g, 540 + j, 860, 1, () => { poly(g, [[-330, 220], [-380, 20], [-250, -190], [-30, -260], [210, -210], [360, -20], [330, 220]], '#8d959c', 20); poly(g, [[-250, -190], [-30, -260], [210, -210], [60, -130], [-130, -120]], '#aab2b8', 0); faceT(g, 0, 10, 130, 'a'); }); const r = Math.abs(Math.sin((t - 0.13) * 5.2)); at(g, 800, 520, 1, () => { rr(g, -22, -30, 44, 330, 10, '#b5793f', INK, 13); rr(g, -110, -90, 220, 110, 16, '#59636b', INK, 15); }, -1.1 + r * .8); qT(g, 200, 460, 90, pk(t, 1.33)); }, items: [sayT('ఇంత గట్టి రాయిని ఎలా?', 0, 5.5, 0.13, '#8338ec')], shake: [0.73, 1.33] });
}
