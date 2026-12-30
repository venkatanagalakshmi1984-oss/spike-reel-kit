// Like, subscribe, bell icon: buttons in front of the happy submarine.
import { Wd, ending, subP } from './sub.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = subP(3.8, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 6); };
  return ending(stage, dur, [0.59, 1.27, 1.69, 2.13], b, [0, 3.4, -3.4], ['babai', 'pinni', 'tata']);
}
