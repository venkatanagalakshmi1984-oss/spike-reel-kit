// Like, subscribe, bell.
import { Wd, askT, bridgeT, gorgeT, lerp, railT, sayT } from './chenab.js';
export async function build({ dur = 6.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.90
  return askT(stage, dur, [3.74, 4.58, 5.08, 5.66], { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, lerp(-300, 1700, t / 7), 546, .5, { n: 3, m: 'h' }); }, items: [sayT('పెద్ద కట్టడాల రహస్యాలు!', 0, 5.5, 0.90, '#e01b1b')] });
}
