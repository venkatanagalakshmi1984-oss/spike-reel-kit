// Like, subscribe, bell icon: buttons land on each word in front of the happy chocolate.
import { Wd, bar, ending } from './choco.js';
export async function build({ dur = 5.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = bar(3.0, 'happy'); b.userData.tick = t => { b.rotation.z = .07 * Math.sin(t * 5); };
  return ending(stage, dur, [0.70, 1.60, 2.25, 2.70], b, [0, 3.9, -3.4], ['lady', 'babai', 'tata']);
}
