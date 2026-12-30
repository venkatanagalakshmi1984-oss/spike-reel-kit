// Maa amma laanti kaapalaa: a guard like my mother.
import { Wd, homeS, say, show } from './trn.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.2, 8.2], who: [['amma', -.75, 3.0, 'wide angry open hips', { z: 1.0 }], ['guy', 1.1, 2.6, 'shock worried sad PRAY +sweat', { z: 1.0 }]], items: [say('A GUARD LIKE MY MOM!', 0, 5.55, 0.12, '#e01b1b')], shake: [0.37] });
}
