// Like, subscribe, bell.
import { Wd, askT, lerp, look, mineW, sayT } from './mine.js';
export async function build({ dur = 5.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.43
  return askT(stage, dur, [3.37, 3.93, 4.37, 4.69], { fg: (g, t) => look(g, 540, lerp(0, 400, t / 6), .8, () => mineW(g, t, { lift: 500 + Math.sin(t) * 200 })), items: [sayT('భూమి కింద రహస్యాలు రోజూ!', 0, 5.5, 1.43, '#e01b1b')] });
}
