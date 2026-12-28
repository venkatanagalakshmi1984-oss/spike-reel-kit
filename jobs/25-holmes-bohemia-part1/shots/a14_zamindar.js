// Nenu maamoolu zamindar ni: I am just an ordinary landlord.
import { Wd, baker, say, show } from './holmes.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [3.0, 9.4, 8.2], who: [['kingm', 0, 3.6, [[0, 'dot none smile'], [0.73, 'dot none grin shrug']], { z: 1.1 }]], items: [say('JUST A LANDLORD!', 0, 5.65, 0.73, '#ffd23c')] });
}
