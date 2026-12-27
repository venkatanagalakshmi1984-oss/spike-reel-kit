// Ting, phone ki fine vachindi: the phone shows a fine; his hair stands up.
import { HOLD, Wd, phoneF, road, say, show } from './plate.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.6, 8.8], who: [['mama', -1.05, 2.9, [[0, 'dot up tache HOLD'], [1.24, 'shock worried shout UP +sweat']], { z: 1.4 }]], items: [{ o: phoneF(1.6), at: [.95, 3.4, 1.4], pop: 0.02, jit: .01 }, say('TING!', 0, 5.75, 0.02, '#ffd23c', { hide: 1.20 }), say('FINE!', 0, 5.75, 1.26, '#e01b1b')], shake: [0.05, [1.26, .09]] });
}
