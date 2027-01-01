// Like, subscribe, bell.
import { Wd, askT, sayT, spipesT, streetT } from './drain.js';
export async function build({ dur = 5.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.60
  return askT(stage, dur, [2.76, 3.40, 3.88, 4.24], { bg: g => streetT(g), fg: (g, t) => { spipesT(g, t); }, items: [sayT('భూమి కింద రహస్యాలు రోజూ!', 0, 5.5, 0.60, '#e01b1b')] });
}
