// Battery chooddaamani bonnet terichaadu: he lifts the bonnet.
import { REACH, Wd, bonnet, road, say, show } from './ev.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9], who: [['mama', -1.2, 3.0, [[0, 'happy up grin REACH'], [1.30, 'dot up tache THINK']], { z: 2 }]], items: [{ o: bonnet(3.0), at: [.6, 2.95, .4], pop: 0.05, grow: [1.00, 1.30, .92, 1] }, say('BATTERY?', 0, 5.6, 0.20, '#ffd23c')], shake: [1.30] });
}
