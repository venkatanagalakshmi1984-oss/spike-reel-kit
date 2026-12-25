// Like, subscribe, bell icon: buttons land on each word in front of the happy ship.
import { Wd, ending, liner } from './cruise.js';
export async function build({ dur = 5.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = liner(6.2, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 3); };
  return ending(stage, dur, [0.60, 1.48, 2.33, 2.77], b, [0, 3.6, -3.4], ['guy', 'babai', 'tata']);
}
