// Like, subscribe, bell icon: buttons land in front of the happy train.
import { Wd, ending, trainF } from './rail.js';
export async function build({ dur = 5.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = trainF(3.6, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 5); };
  return ending(stage, dur, [0.73, 1.47, 1.91, 2.55], b, [0, 3.1, -3.4], ['babai', 'pinni', 'tata']);
}
