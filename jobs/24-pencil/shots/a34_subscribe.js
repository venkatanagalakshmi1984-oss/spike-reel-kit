// Like, subscribe, bell icon: buttons land in front of the happy pencil.
import { Wd, ending, pencil } from './pencil.js';
export async function build({ dur = 4.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = pencil(1.5, 5.6, '#ffc21a', 'happy'); b.userData.tick = t => { b.rotation.z = .07 * Math.sin(t * 5); };
  return ending(stage, dur, [0.53, 1.30, 1.80, 2.27], b, [0, 3.0, -3.4], ['guy', 'lady', 'amma']);
}
