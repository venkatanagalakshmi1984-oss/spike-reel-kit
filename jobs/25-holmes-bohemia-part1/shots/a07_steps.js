// Holmes adigaadu mana intiki metlu enni: how many steps does our house have.
import { Wd, flat, say, show, stairs } from './holmes.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stairs(st), cam: [2.9, 9.8, 8.9], who: [['holmes', -.95, 3.1, 'dot smug smirk ONE', { z: 1.0 }], ['watson', .9, 2.9, [[0, 'dot flat flat'], [1.83, 'wide worried flat THINK']], { z: 1.3 }]], items: [say('HOW MANY STEPS?', 0, 5.6, 1.41, '#ffd23c')] });
}
