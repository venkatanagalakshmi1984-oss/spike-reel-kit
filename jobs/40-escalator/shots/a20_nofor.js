// Kaani adi anduku kaadu: but it is not for that.
import { Wd, brushP, flat, redX, say, shoeS, show } from './esc.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.3, 8.2], items: [{ o: brushP(2.4), at: [0, 3.9, .5] }, { o: shoeS(1.7), at: [0, 2.8, .6] }, { o: redX(2.3), at: [0, 3.3, 1.0], pop: 0.95 }, say('NOT FOR THAT!', 0, 5.6, 0.40, '#e01b1b')], shake: [1.00] });
}
