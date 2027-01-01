// Like, subscribe and press the bell for secrets under the ground every day.
import { Wd, askT, bunkW, look, sayT } from './fuel.js';
export async function build({ dur = 5.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.67
  return askT(stage, dur, [2.97, 3.65, 4.17, 4.71], { fg: (g, t) => look(g, 540, 820, 1.0, () => bunkW(g, t, { lv: .7, wt: 40, suck: '#ffb31a' })), items: [sayT('భూమి కింద రహస్యాలు రోజూ!', 0, 5.5, 0.63, '#e01b1b')] });
}
