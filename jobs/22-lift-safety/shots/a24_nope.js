// Kaani janam nammaledu memu ekkam baaboo: people did not believe him.
import { T, Wd, flat, hallS, say, show } from './lift.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hallS(st), cam: [2.9, 9.6, 8.7], who: [['lady', -1.1, 2.8, [[0, 'dot angry flat hips'], [1.33, 'wide angry shout PUSH']], { z: 1.1 }], ['guy', 0, 3.0, [[0, 'dot angry flat hips'], [1.33, 'wide angry shout OPEN']], { z: 1.0 }], ['farmer', 1.1, 2.8, [[0, 'dot angry flat hips'], [1.33, 'wide angry shout OPEN']], { z: 1.1 }]], items: [say('NO, WE WON\'T GO!', 0, 5.6, 1.43, '#e01b1b')], shake: [1.43] });
}
