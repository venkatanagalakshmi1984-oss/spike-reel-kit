// Like, subscribe, bell icon: buttons land in front of the photo with a face.
import { Wd, ending, photoF } from './holmes.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = photoF(3.6, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.11, 0.97, 1.52, 2.03], b, [0, 2.95, -3.4], ['holmes', 'irene', 'watson']);
}
