// Paapam musugu dabbulu waste: the money for the mask is wasted.
import { Wd, binP, coinP, flat, maskP, say, show } from './holmes.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.6, 8.6], items: [{ o: maskP(2.1, 'sad'), at: [0, 4.9, .4], mv: [[0.40, 0.90, [0, 3.4, .4], 'in']], sway: [.08, 7] }, { o: binP(2.4), at: [0, 2.1, .6] }, ...[-1.3, 1.3].map((x, i) => ({ o: coinP(.7), at: [x, 3.6 + i * .3, .8], pop: 1.12 + i * .12, mv: [[1.30, 1.90, [x, 1.0, .8], 'in']], sway: [.25, 9] })), say('MONEY WASTED!', 0, 5.6, 1.12, '#e01b1b')], shake: [0.92] });
}
