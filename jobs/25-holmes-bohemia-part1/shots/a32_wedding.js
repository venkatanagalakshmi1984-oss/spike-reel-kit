// Church lo aameki oka lawyer to pelli: in the church she is marrying a lawyer.
import { Wd, church, say, show } from './holmes.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => church(st), cam: [2.9, 9.8, 8.8], who: [['priest', 0, 3.0, 'happy up smile OPEN', { z: .2 }], ['bride', -1.05, 2.9, 'happy up smile', { z: 1.3 }], ['norton', 1.05, 3.0, 'happy up smile hips', { z: 1.3 }]], items: [say('MARRYING A LAWYER!', 0, 5.65, 1.82, '#e01b1b')] });
}
