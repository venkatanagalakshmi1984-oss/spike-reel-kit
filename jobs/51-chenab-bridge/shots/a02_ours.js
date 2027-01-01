// And that in our own country!
import { Wd, art, bridgeT, flagT, gorgeT, lerp, pk, railT, sayT } from './chenab.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.77 pop 1.07
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, lerp(500, 1100, (t - 0.01) / 2), 546, .5, { n: 3, m: 'h' }); flagT(g, 540, 850, 1.25 * pk(t, 0.67), t); }, items: [sayT('మన దేశంలోనే!', 0, 5.5, 0.67, '#1f9d4d')] });
}
