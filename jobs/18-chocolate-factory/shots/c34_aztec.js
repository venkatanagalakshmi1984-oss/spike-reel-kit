// Okappudu Mexico lo Aztec prajalu: long ago in Mexico, a pyramid and a feathered king.
import { Wd, desert, feather, pyramid, say, show } from './choco.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'desert', cam: [2.9, 9.8, 8.9], who: [['guy', .9, 2.8, 'happy smug smirk hips shirt:#e07b30', { z: 1.4 }]], items: [{ o: pyramid(3.4), at: [-.6, 2.8, -.4] }, { o: feather(1.2), at: [.88, 2.68, 1.55], pop: 1.45 }, say('MEXICO, LONG AGO', 0, 5.7, 0.60, '#1f9d4d')] });
}
