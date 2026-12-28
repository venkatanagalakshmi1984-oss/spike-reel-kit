// Tea mottam chokkaa meeda: all the tea is on his shirt.
import { HOLD, Wd, homeS, say, show, splashT, teaP } from './burjw.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#dfe9f0'), cam: [2.9, 9.4, 8.3], who: [['boss', 0, 3.3, 'shock worried open HOLD', { z: 1.1, jit: .015 }]], items: [{ o: splashT(1.1), at: [0, 1.75, 1.3], pop: 0.49 }, { o: teaP(.7, true), at: [1.1, 2.9, 1.2], rot: 1.9, pop: 0.13 }, say('TEA ON THE SHIRT!', 0, 5.65, 1.03, '#e01b1b')], shake: [0.53] });
}
