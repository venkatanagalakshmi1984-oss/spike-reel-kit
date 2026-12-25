// Life jacket naalugu vesukunnaadu: four life jackets fly on him one by one.
import { Wd, jacket, say, sea, show } from './cruise.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'sea', cam: [2.9, 9.8, 8.9], who: [['tata', 0, 3.1, [[0, 'wide worried - hips'], [1.37, 'happy up - OPEN']], { z: 1.3 }]], items: [...[0, 1, 2, 3].map(i => ({ o: jacket(1.0 + i * .28), at: [i % 2 ? 3 : -3, 4.5, 1.45 + i * .05], mv: [[0.07 + i * .27, 0.30 + i * .27, [0, 1.62, 1.45 + i * .05], 'in']] })), say('4 JACKETS!', 0, 5.5, 1.31, '#ff7a1a')], shake: [0.32, 0.57, 0.87, 1.12] });
}
