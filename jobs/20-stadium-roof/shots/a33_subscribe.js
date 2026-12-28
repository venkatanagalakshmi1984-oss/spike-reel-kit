// Like, subscribe, bell icon: buttons land in front of the happy wheel.
import { Wd, ending, wheelP } from './stadium.js';
export async function build({ dur = 4.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = wheelP(4.6, 'happy'); b.userData.tick = t => { b.rotation.z = .1 * Math.sin(t * 4); };
  return ending(stage, dur, [0.57, 1.33, 1.83, 2.33], b, [0, 2.95, -3.4], ['babai', 'amma', 'tata']);
}
