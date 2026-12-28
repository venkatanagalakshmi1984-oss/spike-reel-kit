// Goddalito taadu tenchaaru janam kekalu: the axe cuts the rope and people scream.
import { Wd, axeP, boom, hallS, heads, ropeV, say, show } from './lift.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hallS(st), cam: [3.0, 9.6, 8.6], items: [{ o: ropeV(1.7, .28, '#d9a35a'), at: [0, 5.2, .4] }, { o: ropeV(1.6, .28, '#d9a35a'), at: [0, 3.5, .4], mv: [[0.92, 1.37, [0, .8, .4], 'in']] }, { o: axeP(1.8), at: [2.2, 5.0, .9], rot: 2.1, mv: [[0.57, 0.87, [.72, 4.3, .9], 'in']] }, { o: boom('CHOP!', 1.7), at: [-.75, 4.6, 1.1], pop: 0.89, hide: 1.57 }, { o: heads(3.9), at: [0, 1.7, 1.0], hop: [.1, 12], jit: .02 }, say('AAAAH!', 0, 5.6, 1.59, '#e01b1b', { z: 1.6 })], shake: [[0.89, .1]] });
}
