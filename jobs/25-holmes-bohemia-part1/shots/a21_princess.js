// Ippudu vere raakumaarito pelli: now he is marrying a princess.
import { Wd, heart, palace, say, show } from './holmes.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.8, 8.8], who: [['king', -.85, 3.3, 'happy up grin wave', { z: 1.0 }], ['princess', .9, 3.0, 'happy up smile', { z: 1.2 }]], items: [{ o: heart(1.0), at: [0, 4.55, 1.2], pop: 1.13, pulse: [.1, 8] }, say('NEW WEDDING!', 0, 5.65, 1.93, '#e01b1b')] });
}
