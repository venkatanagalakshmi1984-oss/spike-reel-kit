// Like, subscribe, bell icon: buttons land in front of Irene's photo.
import { Wd, ending, photoF } from './holmes.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = photoF(3.6, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.26, 1.36, 1.96, 2.42], b, [0, 2.95, -3.4], ['holmes', 'irene', 'watson']);
}
