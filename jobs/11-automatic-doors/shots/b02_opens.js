// Door daanantata ade teruchukundi: the doors slide open by themselves.
import { Wd, clamp01, mall, show } from './doors.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage);
  return show(stage, dur, { set: 'none', cam: [3.0, 9.8, 9], who: [['tata', -.5, 2.8, [[0, 'dot up - hips'], [1.58, 'wide up - shrug']], { z: 1.8 }]], f: t => d.userData.open(Wd.ease(clamp01((t - 1.48) / .7))) });
}
