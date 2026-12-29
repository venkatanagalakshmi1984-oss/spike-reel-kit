// Like, subscribe, bell icon: buttons in front of the happy ship.
import { Wd, ending, shipS } from './canal.js';
export async function build({ dur = 4.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = shipS(4.4, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 4); };
  return ending(stage, dur, [0.67, 1.49, 1.97, 2.57], b, [0, 3.0, -3.4], ['babai', 'pinni', 'tata']);
}
