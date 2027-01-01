// Do you know why?
import { Wd, art, at, flatT, personD, pk, qT, sayT, stonesT } from './sagar.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.50
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { personD(g, 300, 1210, 560, 'guy', 'o', 'hips'); at(g, 760, 920, .55, () => { g.translate(-720, -790); stonesT(g, [[540, 1130], [548, 420], [640, 420], [664, 560], [900, 1130]], 3); }); qT(g, 720, 550, 130, pk(t, 0.40) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('ఎందుకో తెలుసా?', 0, 5.5, 0.20, '#8338ec')] });
}
