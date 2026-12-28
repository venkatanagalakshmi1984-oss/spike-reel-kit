// Kaani saakshi ledu: but there is no witness.
import { Wd, church, say, show } from './holmes.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => church(st), cam: [2.9, 9.4, 8.4], who: [['priest', 0, 3.3, 'wide worried frown shrug +sweat', { z: 1.0 }]], items: [say('NO WITNESS!', 0, 5.5, 0.57, '#ffd23c')], shake: [0.62] });
}
