// Adi poorti gundrati dabbaa kaadu: it is not a perfectly straight round can.
import { Wd, canP, flat, redX, say, show } from './trn.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: canP(2.1), at: [0, 3.1, .5], pop: 0.08 }, { o: redX(1.9), at: [0, 3.1, 1.0], pop: 1.56 }, say('NOT LIKE A CAN!', 0, 5.65, 0.80, '#e01b1b')], shake: [1.60] });
}
