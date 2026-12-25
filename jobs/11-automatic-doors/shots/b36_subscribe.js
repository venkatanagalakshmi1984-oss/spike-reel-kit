// Like, subscribe, bell icon: buttons land on each word in front of the big watchman box.
import { Wd, ending, guard } from './doors.js';
export async function build({ dur = 5.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = guard(4.2, 'happy'); b.userData.tick = t => { b.rotation.z = .06 * Math.sin(t * 5); };
  return ending(stage, dur, [0.57, 1.33, 2.03, 2.37], b, [0, 3.3, -3.4], ['guy', 'babai', 'tata']);
}
