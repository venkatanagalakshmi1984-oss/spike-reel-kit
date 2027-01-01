// A wrong belief: the tunnel is not in the water.
import { Wd, art, at, boom, crossT, look, pk, railT, rr, sayT, seaW } from './utrain.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 boom 3.07
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 660, 1, () => { seaW(g, t, {}); at(g, 540, 560, 1, () => { rr(g, -700, -86, 1400, 172, 86, 'rgba(185,194,202,.95)', INK, 16); railT(g, 120, 62, .5, { n: 3, m: 'o' }); }); }, 760); crossT(g, 540, 650, 190, pk(t, 2.99)); }, items: [sayT('ఒక అపోహ!', 0, 5.5, 0.57, '#8338ec', { hide: 2.47 }), sayT('నీళ్ళలో ఉండదు!', 0, 5.5, 2.51, '#e01b1b')], shake: [3.07] });
}
