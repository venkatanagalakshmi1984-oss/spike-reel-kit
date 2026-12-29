// Akkarledu: not needed.
import { Wd, flat, pumpE, redX, say, show } from './canal.js';
export async function build({ dur = 1.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd23c', '#ff7a1a'], cam: [3.0, 9.3, 8.3], items: [{ o: pumpE(2.4, 'sad'), at: [0, 3.0, .5] }, { o: redX(2.0), at: [0, 3.0, 1.0], pop: 0.17 }, say('NO NEED!', 0, 5.6, 0.14, '#e01b1b')], shake: [0.22] });
}
