// Like, subscribe, bell.
import { Wd, askT, boreW, look, sayT } from './bore.js';
export async function build({ dur = 5.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.57
  return askT(stage, dur, [2.61, 3.27, 3.75, 4.13], { fg: (g, t) => look(g, 540, 1500, 1.0, () => boreW(g, t, { hole: 1790, fill: 1640 })), items: [sayT('భూమి కింద రహస్యాలు రోజూ!', 0, 5.5, 0.53, '#e01b1b')] });
}
