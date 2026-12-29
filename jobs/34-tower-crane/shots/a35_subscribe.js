// Like, subscribe, bell icon: buttons in front of the happy crane.
import { Wd, ending, topP } from './crane.js';
export async function build({ dur = 5.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = topP(4.4, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 5); };
  return ending(stage, dur, [0.69, 1.39, 1.83, 2.35], b, [0, 3.2, -3.4], ['babai', 'guy', 'tata']);
}
