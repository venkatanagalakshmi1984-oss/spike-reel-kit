// Lopala gaali elaa: how is there air inside.
import { Wd, cardQ, drivS, say, show } from './sub.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => drivS(st), cam: [2.9, 9.4, 8.2], who: [['guy', 0, 2.9, 'shock worried open OPEN', { z: 1.0 }]], items: [{ o: cardQ('?', .9), at: [1.05, 4.2, .9], pop: 0.93, sway: [.2, 6] }, say('AND AIR INSIDE?', 0, 5.65, 0.23, '#2f7fd0')] });
}
