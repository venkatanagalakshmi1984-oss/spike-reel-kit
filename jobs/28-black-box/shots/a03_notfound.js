// Dorakaledu: he did not find it.
import { Wd, cabinS, say, show } from './bbox.js';
export async function build({ dur = 0.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cabinS(st), cam: [2.9, 9.3, 8.5], who: [['babai', 0, 3.2, 'sad worried sad OPEN +sweat', { z: 1.2 }]], items: [say('NOT FOUND!', 0, 5.6, 0.12, '#e01b1b')], shake: [0.15] });
}
