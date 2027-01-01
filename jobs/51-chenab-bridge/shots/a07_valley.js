// A deep valley below, a river in the middle.
import { Wd, arrT, art, ez, gorgeT, pk, sayT, tagT } from './chenab.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.47 pop 1.97
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { arrT(g, 540, 560, 540, 560 + 600 * ez((t - 0.37) / .9) + 1, '#ffd23c', 42); tagT(g, 'లోతైన లోయ', 540, 480, null, null, '#fff', pk(t, 0.67), 68); tagT(g, 'నది', 540, 1210, null, null, '#2f7fd0', pk(t, 1.87), 66); }, items: [sayT('ఎక్కడ కట్టాలి?', 0, 5.5, 0.27, '#8338ec')] });
}
