// Ekkina vaallu bhayamto vanikipoyaaru: the people who rode it shook with fear.
import { Wd, say, shop98, show } from './esc.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop98(st), cam: [2.9, 9.3, 8.2], who: [['boss', -.95, 2.8, 'shock worried open UP +sweat', { z: 1.0, jit: .03 }], ['pinni', .95, 2.7, 'shock worried open PRAY +sweat', { z: 1.0, jit: .03 }]], items: [say('SHAKING WITH FEAR!', 0, 5.6, 0.67, '#e01b1b')], shake: [0.77, 1.27] });
}
