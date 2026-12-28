// Holmes navvaadu nenu vetakanu: Holmes smiles, I will not search.
import { T, Wd, baker, say, show } from './holmes.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [3.0, 9.4, 8.0], who: [['holmes', 0, 3.4, [[0, 'dot smug smirk hips'], [0.78, 'happy smug grin hips'], [1.54, 'dot smug smirk ONE']], { z: 1.1 }]], items: [say('I WON\'T SEARCH!', 0, 5.6, 1.80, '#e01b1b')] });
}
