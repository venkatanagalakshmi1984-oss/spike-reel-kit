// Pakkane aayana friend doctor Watson: his friend Doctor Watson beside him.
import { Wd, london, say, show } from './holmes.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st), cam: [2.9, 9.8, 8.9], who: [['holmes', -.95, 3.1, 'dot smug smirk hips', { z: 1.0 }], ['watson', .85, 2.9, [[0, 'dot up smile'], [0.99, 'happy up smile wave']], { z: 1.3 }]], items: [say('DOCTOR WATSON', 0, 5.6, 0.99, '#2f7fd0')] });
}
