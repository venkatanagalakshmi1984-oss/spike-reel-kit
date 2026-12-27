// Like, subscribe, bell icon: buttons land on each word in front of the happy camera.
import { Wd, camP, ending } from './plate.js';
export async function build({ dur = 4.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = camP(3.6, 'happy'); b.userData.tick = t => { b.rotation.z = .07 * Math.sin(t * 5); };
  return ending(stage, dur, [0.54, 1.16, 1.70, 2.00], b, [0, 3.5, -3.4], ['mama', 'guy', 'tata']);
}
