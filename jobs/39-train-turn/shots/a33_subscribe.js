// Like, subscribe, bell icon: buttons in front of the happy train.
import { Wd, ending, trainF } from './trn.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = trainF(3.6, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 6); };
  return ending(stage, dur, [0.65, 1.41, 1.85, 2.41], b, [0, 3.2, -3.4], ['babai', 'pinni', 'tata']);
}
