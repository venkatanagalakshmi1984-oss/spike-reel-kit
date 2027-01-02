// Like, subscribe, bell.
import { Wd, askT, lerp, look, sayT, worldT } from './coal.js';
export async function build({ dur = 5.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77
  return askT(stage, dur, [3.07, 3.65, 4.07, 4.43], { fg: (g, t) => look(g, 540, lerp(0, 700, t / 5), .8, () => worldT(g, t, 400 + t * 180)), items: [sayT('భూమి కింది రహస్యాలు రోజూ!', 0, 5.5, 0.77, '#e01b1b')] });
}
