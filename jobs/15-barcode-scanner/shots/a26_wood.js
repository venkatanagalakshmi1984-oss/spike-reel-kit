// America lo Woodland ane aayana: Mr Woodland says hello in America.
import { Wd, beachS, flat, say, show } from './barcode.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => beachS(st), cam: [2.9, 9.8, 8.9], who: [['guy', 0, 3.2, [[0, 'happy up smile hips shirt:#f4f1ea hat:flat:#8a5a32'], [1.13, 'happy up grin wave shirt:#f4f1ea hat:flat:#8a5a32']], { z: 1.2 }]], items: [say('AMERICA', 0, 5.75, 0.13, '#2f7fd0', { hide: 1.08 }), say('MR. WOODLAND', 0, 5.75, 1.13, '#1c1612')] });
}
