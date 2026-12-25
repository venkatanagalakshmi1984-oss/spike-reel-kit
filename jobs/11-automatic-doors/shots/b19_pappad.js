// Mari baabai appadam ayipotaadaa: the doors close in on him; will he become a pappad?
import { Wd, chapati, clamp01, mall, show } from './doors.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); 
  return show(stage, dur, { set: 'none', cam: [2.9, 9.4, 8.2], who: [['babai', 0, 3.0, [[0, 'wide worried wavy OPEN +sweat'], [0.47, 'shock worried shout OPEN +sweat']], { z: .5, jit: .02 }]], items: [{ o: chapati(1.5, false, 'worry'), at: [0, 5.0, 1.5], pop: 0.49, sway: [.2, 8] }], shake: .012, f: t => d.userData.open(1 - .42 * Wd.ease(clamp01(t / (dur - .2)))) });
}
