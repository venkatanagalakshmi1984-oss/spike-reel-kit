// General bogeelo janam laagaa: like people in a general coach.
import { Wd, crowdB, say, show, sideS } from './rail.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sideS(st), cam: [3.0, 9.7, 8.7], items: [{ o: crowdB(4.0), at: [0, 3.0, .5], jit: .012 }, say('LIKE A PACKED TRAIN!', 0, 5.7, 0.27, '#e01b1b')] });
}
