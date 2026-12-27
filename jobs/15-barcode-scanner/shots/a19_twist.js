// Kaani asalu twist ide: big twist sign, everybody is surprised.
import { HOLD, Wd, boom, flat, show } from './barcode.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [2.9, 9.6, 8.7], who: [['babai', -1.05, 2.9, 'shock up open HOLD', { z: 1.2 }], ['amma', 1.05, 2.8, 'shock up open HOLD', { z: 1.2 }]], items: [{ o: boom('TWIST!', 2.9), at: [0, 4.9, .6], pop: 1.08, sway: [.08, 9] }], shake: [[1.13, .09]] });
}
