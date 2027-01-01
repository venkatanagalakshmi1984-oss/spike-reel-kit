// In so much wind, why doesn't it fall?
import { Wd, art, gustT, landT, pk, qT, sayT, statT, windT } from './statue.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 pop 1.17
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 600, 1190, .88, { r: Math.sin(t * 5) * .012 }); windT(g, t, 1, 420, 1040, 9, -200, 700); gustT(g, 190, 480, .7 * pk(t, 0.07), 'a'); qT(g, 890, 620, 120, pk(t, 1.17)); }, items: [sayT('ఎందుకు పడిపోదు?', 0, 5.5, 1.07, '#8338ec')] });
}
