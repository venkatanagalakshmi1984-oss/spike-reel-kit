// Driver tippadu: the driver does not turn it.
import { Wd, cabS, say, show } from './trn.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cabS(st), cam: [2.9, 9.4, 8.3], who: [['engineer', 0, 2.9, 'happy up grin OPEN', { z: 1.1 }]], items: [say('NOT THE DRIVER!', 0, 5.65, 0.73, '#e01b1b')], shake: [0.83] });
}
