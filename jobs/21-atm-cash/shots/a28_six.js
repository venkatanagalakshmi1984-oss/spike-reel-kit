// Pin ki mundu aaru ankelu anukunnaaru: at first the PIN had six numbers.
import { Wd, flat, pinB, say, show } from './cash.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.8, 8.8], who: [['boss', 0, 2.9, 'happy smug smile THINK', { z: 1.1 }]], items: [{ o: pinB(6, 3.5), at: [0, 4.3, .9], pop: 1.38 }, say('6 NUMBERS?', 0, 5.7, 1.50, '#2f7fd0')] });
}
