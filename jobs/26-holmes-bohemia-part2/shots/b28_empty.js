// Poddunne raajuto velte illu khaalee: next morning with the king, the house is empty.
import { HOLD, Wd, london, say, show, toletP } from './holmes.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.7], who: [['king', -1.05, 3.4, [[0, 'happy up grin hips'], [2.13, 'shock worried open HOLD +sweat']], { z: .8 }], ['holmes', -.05, 2.9, [[0, 'dot smug smirk hips'], [2.13, 'wide worried open']], { z: 1.2 }]], items: [{ o: toletP(1.25), at: [1.0, 2.75, 1.4], pop: 2.13 }, say('NEXT MORNING...', 0, 5.65, 0.27, '#2f7fd0', { hide: 2.07 }), say('HOUSE EMPTY!', 0, 5.65, 2.15, '#e01b1b')], shake: [2.17] });
}
