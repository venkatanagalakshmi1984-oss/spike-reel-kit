// Railu veltunte nela vanukutundi: when the train runs, the ground shakes.
import { Wd, say, show, sideS, trainS } from './rail.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sideS(st), cam: [3.0, 9.8, 8.8], items: [{ o: trainS(3.8, 'happy'), at: [-4, 2.85, .4], mv: [[0.17, 1.47, [0, 2.85, .4], 'out']], jit: .02 }, say('THE GROUND SHAKES', 0, 5.4, 1.43, '#e01b1b')], shake: [[1.37, .07], [1.72, .07], [2.07, .07]] });
}
