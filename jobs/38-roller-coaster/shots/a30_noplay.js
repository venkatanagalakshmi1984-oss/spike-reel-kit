// Lock to aatalu vaddu: do not play with the lock.
import { Wd, flat, lockP, redX, say, show } from './coaster.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd0c8', '#e8503a'], cam: [3.0, 9.4, 8.2], items: [{ o: lockP(1.9), at: [0, 3.2, .5], sway: [.08, 9] }, { o: redX(1.7), at: [0, 3.0, 1.0], pop: 1.40 }, say('NEVER PLAY WITH THE LOCK', 0, 5.65, 0.20, '#e01b1b')], shake: [1.45] });
}
