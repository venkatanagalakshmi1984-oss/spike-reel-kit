// Neellalo padite: what if it falls into water.
import { Wd, bbP, say, seaS, show } from './bbox.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaS(st), cam: [3.0, 9.6, 8.7], items: [{ o: bbP(2.4, 'worry'), at: [0, 6.6, .5], mv: [[0.13, 1.33, [0, 2.4, .5], 'out']], sway: [.12, 4] }, say('IF IT FALLS IN WATER?', 0, 5.75, 0.33, '#2f7fd0', { z: 1.6 })] });
}
