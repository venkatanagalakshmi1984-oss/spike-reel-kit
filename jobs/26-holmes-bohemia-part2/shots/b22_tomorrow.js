// Repu teesukundaam anukunnaadu: he thinks, let us take it tomorrow.
import { Wd, baker, flat, say, show } from './holmes.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.7], who: [['holmes', -.9, 3.2, [[0, 'half smug smirk THINK'], [1.83, 'half smug grin hips']], { z: 1.0 }], ['watson', 1.0, 2.9, [[0, 'dot up flat'], [1.83, 'half worried frown']], { z: 1.1 }]], items: [say('TAKE IT TOMORROW!', 0, 5.65, 0.39, '#ffd23c')] });
}
