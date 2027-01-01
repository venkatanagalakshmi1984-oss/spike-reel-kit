// How did it get there?
import { Wd, art, dropT, ell, faceT, flatT, pk, qT, sayT } from './seaoil.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { dropT(g, 500, 840, 210, '#2a1d14', null, 20); ell(g, 430, 850, 60, 90, '#2a1d14', 0); faceT(g, 500, 860, 130, 'o'); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(390, 760, 20, 60, .5, 0, 7); g.fill(); qT(g, 850, 560, 120, pk(t, 0.53) * (1 + .05 * Math.sin(t * 10))); }, items: [sayT('ఎలా వచ్చింది?', 0, 5.5, 0.23, '#8338ec')] });
}
