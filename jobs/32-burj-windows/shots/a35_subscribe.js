// Like, subscribe, bell icon: buttons land in front of the happy window.
import { Wd, ending, winP } from './burjw.js';
export async function build({ dur = 4.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = winP(3.8, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.75, 1.45, 1.89, 2.45], b, [0, 3.0, -3.4], ['babai', 'pinni', 'tata']);
}
