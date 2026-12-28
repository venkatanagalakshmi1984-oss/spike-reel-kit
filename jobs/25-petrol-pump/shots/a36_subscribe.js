// Like, subscribe, bell icon: buttons land in front of the happy pump.
import { Wd, dispP, ending } from './pump.js';
export async function build({ dur = 5.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = dispP(3.2, 'happy', '100'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.67, 1.35, 1.79, 2.25], b, [0, 3.1, -3.4], ['babai', 'pinni', 'tata']);
}
