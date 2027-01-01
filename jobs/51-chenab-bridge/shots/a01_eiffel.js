// A train runs higher than the Eiffel Tower!
import { Wd, art, boom, bridgeT, clamp01, eiffT, ez, gorgeT, lerp, line, pk, railT, sayT, tagT } from './chenab.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.30 rush 1.60 boom 1.00
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); eiffT(g, 540, 1236, 620 * ez((t - 0.20) / .6) + 1); railT(g, lerp(-300, 1000, clamp01((t - 0.80) / 2)), 546, .5, { n: 3, m: 'h' }); if (t > 1.00) { line(g, [[420, 612], [700, 612]], '#e01b1b', 11); } tagT(g, 'ఈఫిల్ టవర్', 540, 1130, null, null, '#fff', pk(t, 0.50), 62); }, items: [sayT('ఈఫిల్ టవర్ కన్నా ఎత్తు!', 0, 5.5, 0.10, '#e01b1b')] });
}
