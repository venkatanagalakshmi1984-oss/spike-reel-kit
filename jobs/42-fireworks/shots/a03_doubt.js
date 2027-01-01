// Uncle's doubt: is there a paint box inside?
import { Wd, art, at, ell, flatT, personD, pk, qT, rokT, rr, sayT } from './fire.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 pop 1.63 pop 2.23
  return art(stage, dur, { bg: g => flatT(g, '#ffe3b8', '#e0853c'), fg: (g, t) => { personD(g, 290, 1230, 640, 'babai', 'o', 'hips'); rokT(g, 740, 800, 1.5, .05 * Math.sin(t * 3)); at(g, 560, 480, pk(t, 1.53), () => { for (let i = 0; i < 4; i++) { rr(g, -210 + i * 110, -60, 90, 110, 8, '#dfe5ea', INK, 12); ell(g, -165 + i * 110, -60, 45, 14, ['#ff3b3b', '#4be05a', '#4aa3ff', '#ffd23c'][i], 10); } }); qT(g, 920, 560, 96, pk(t, 2.13) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('లోపల పెయింట్ డబ్బానా?', 0, 5.5, 1.23, '#8338ec')] });
}
