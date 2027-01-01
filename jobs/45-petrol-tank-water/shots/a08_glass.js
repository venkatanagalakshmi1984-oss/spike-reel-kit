// Like the drops on the outside of a cold glass.
import { Wd, art, glassT, pk, roomT, sayT, tagT } from './fuel.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 pop 1.37
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1100), fg: (g, t) => { glassT(g, 540, 800, 1.3, t); tagT(g, 'బయట చుక్కలు', 290, 430, 356, 620, '#2f7fd0', pk(t, 1.37), 54); tagT(g, 'చల్లటి నీళ్ళు', 810, 1040, 620, 900, '#fff', pk(t, 0.53), 50); }, items: [sayT('చల్లటి గ్లాసు చూడండి', 0, 5.5, 0.11, '#2f7fd0')] });
}
