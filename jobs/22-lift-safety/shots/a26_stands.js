// Aayana lift meeda ekki nilabaddaadu taadu tenchandi annaadu: he stands on the lift and says, cut the rope.
import { Wd, hallS, heads, plat, railP, ropeV, say, show, toph } from './lift.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hallS(st), cam: [3.2, 9.8, 8.7], who: [['boss', 0, 2.2, [[0, 'happy up smile hips shirt:#4a4f57'], [2.00, 'wide up shout ONE shirt:#4a4f57']], { z: .9, y: 2.55, bob: 0 }]], items: [{ o: ropeV(2, .15, '#d9a35a'), at: [0, 5.9, .4] }, { o: plat(2.8), at: [0, 2.6, .8] }, { o: toph(.7), at: [0, 4.7, 1.2] }, { o: railP(7, .24), at: [-1.5, 3.2, .3] }, { o: railP(7, .24), at: [1.5, 3.2, .3] }, { o: heads(3.8), at: [0, 1.0, 1.3], hop: [.05, 8] }, say('CUT THE ROPE!', 0, 5.98, 2.06, '#e01b1b', { z: 1.6 })], shake: [2.10] });
}
