// Ee idea elaa vachindi: a bulb lights up over the barcode.
import { Wd, bigCode, bulb2, flat, say, show } from './barcode.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.8], items: [{ o: bigCode(2.3), at: [0, 2.7, .3] }, { o: bulb2(1.5), at: [0, 4.45, .7], pop: 0.50, pulse: [.06, 10] }, say('WHOSE IDEA?', 0, 5.95, 0.85, '#e01b1b')] });
}
