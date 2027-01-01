// Like, subscribe, bell.
import { Wd, askT, frontT, sayT } from './sagar.js';
export async function build({ dur = 5.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77
  return askT(stage, dur, [3.29, 3.99, 4.47, 4.85], { fg: (g, t) => frontT(g, t, { gt: 1 }), items: [sayT('పెద్ద కట్టడాల రహస్యాలు!', 0, 5.5, 0.77, '#e01b1b')] });
}
