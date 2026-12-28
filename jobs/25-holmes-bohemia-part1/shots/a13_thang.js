// Tala gummaaniki thang: his head hits the door frame.
import { HOLD, Wd, boom, doorway, show, starP } from './holmes.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => doorway(st, 3.75), cam: [3.2, 9.6, 8.6], who: [['kingm', 0, 4.0, [[0, 'dot none smile'], [1.11, 'dot none shout HOLD']], { z: -.9, bob: .1, jit: 0 }]], items: [{ o: boom('THANG!', 2.3), at: [.35, 4.25, 1.2], pop: 1.11 }, ...[0, 1, 2].map(i => ({ o: starP(.45), at: [-1.0 + i * 1.0, 5.4 + (i % 2) * .3, 1.3], pop: 1.18 + i * .07, spin: 3 }))], shake: [[1.11, .16]] });
}
