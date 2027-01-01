// Would you board a train under the sea? Tell us in the comments!
import { Wd, art, commT, look, personD, pk, qT, railT, sayT, seaW } from './utrain.js';
export async function build({ dur = 4.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 2.17 pop 2.97
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 800, 1, () => { seaW(g, t, { tun: 1 }); railT(g, 520, 1200, .78, { n: 3, m: 'h' }); }, 800); personD(g, 220, 900, 380, 'tata', t > 1.97 ? 'o' : 'h', 'open'); qT(g, 820, 560, 130, pk(t, 2.07, 2.91) * (1 + .05 * Math.sin(t * 9))); commT(g, 780, 580, pk(t, 2.97) * 1.1 * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('మీరు ఎక్కుతారా?', 0, 5.5, 1.37, '#8338ec', { hide: 2.89 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.93, '#e01b1b')] });
}
