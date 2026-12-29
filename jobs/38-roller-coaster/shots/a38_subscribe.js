// Like, subscribe, bell icon: buttons in front of the happy coaster car.
import { Wd, bigCar, ending } from './coaster.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = bigCar(3.6, [['guy', 'h', 1], ['pinni', 'h', 1]]); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 4); };
  return ending(stage, dur, [0.72, 1.44, 1.80, 2.38], b, [0, 3.2, -3.4], ['babai', 'pinni', 'tata']);
}
