// Built to last a hundred and twenty years.
import { Wd, art, at, bridgeT, cir, gorgeT, pk, railT, sayT, txtT } from './chenab.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.50 ding 1.80
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, 300 + t * 90, 546, .5, { n: 2, m: 'h' }); at(g, 540, 890, pk(t, 0.20), () => { cir(g, 0, 0, 200, '#ffd23c', 20); cir(g, 0, 0, 166, null, 8, '#fff'); txtT(g, '120', 0, -26, 150, '#1c1612'); txtT(g, 'ఏళ్ళు', 0, 84, 80, '#1c1612'); }); }, items: [sayT('120 ఏళ్ళు ఉండేలా!', 0, 5.5, 0.70, '#1f9d4d')] });
}
