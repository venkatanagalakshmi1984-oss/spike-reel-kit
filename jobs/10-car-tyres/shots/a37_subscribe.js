// Like, subscribe, bell icon: buttons land on each word in front of the happy tyre.
import { Wd, ending, limbsOn, tyreGuy } from './tyre.js';
export async function build({ dur = 5.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = limbsOn(tyreGuy(4.2, 'new', 'happy'), 4.2); b.userData.tick = t => { b.rotation.z = .08 * Math.sin(t * 5); };
  return ending(stage, dur, [0.71, 1.31, 1.95, 2.27], b, [0, 3.4, -3.4], ['mama', 'pinni', 'tata']);
}
