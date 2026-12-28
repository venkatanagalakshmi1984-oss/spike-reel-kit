// Like, subscribe, bell icon: buttons land in front of the happy orange box.
import { Wd, bbP, ending } from './bbox.js';
export async function build({ dur = 4.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = bbP(4.4, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.57, 1.23, 1.67, 2.17], b, [0, 3.0, -3.4], ['babai', 'pinni', 'tata']);
}
