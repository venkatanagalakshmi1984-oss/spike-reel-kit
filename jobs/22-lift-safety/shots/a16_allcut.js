// Sare anni taalloo tegaayi anukundaam: suppose every rope breaks.
import { Wd, boom, liftB, ropeV, say, shaftS, show } from './lift.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st), cam: [3.0, 9.8, 8.7], items: [{ o: liftB(1.9, 'worry'), at: [0, 3.1, .5], mood: [[0, 'happy'], [1.37, 'shout']], jit: .015 }, ...[-.62, -.31, 0, .31, .62].map((x, i) => ({ o: ropeV(1.6, .17), at: [x, 5.1, .4], hide: 1.05 + i * .08 })), { o: boom('SNAP!', 1.6), at: [0, 4.6, 1.0], pop: 1.37 }, say('ALL ROPES CUT?!', 0, 5.98, 1.39, '#e01b1b', { z: 1.6 })], shake: [[1.37, .09]] });
}
