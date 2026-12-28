// Like, subscribe, bell icon: buttons land in front of the happy tyre.
import { Wd, ending, tyreGuy } from './ptyre.js';
export async function build({ dur = 5.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = tyreGuy(3.4, 'new', 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.61, 1.51, 1.99, 2.65], b, [0, 3.1, -3.4], ['babai', 'pinni', 'tata']);
}
