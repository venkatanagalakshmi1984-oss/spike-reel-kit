// How does the water move without a motor?
import { Wd, art, boom, crossT, flatT, pk, pumpT, qT, sayT } from './drain.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 boom 1.13 pop 2.33
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { pumpT(g, 540, 960, 1.6 * pk(t, 0.43), 's'); crossT(g, 540, 800, 220, pk(t, 1.07)); qT(g, 850, 500, 110, pk(t, 2.23) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('మోటార్ లేకుండా?', 0, 5.5, 0.63, '#8338ec')], shake: [1.13] });
}
