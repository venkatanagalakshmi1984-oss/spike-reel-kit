// Like, subscribe, bell icon: buttons land on each word in front of the electric car.
import { Wd, carPic, ending } from './ev.js';
export async function build({ dur = 5.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = carPic(5.6, '#33b887', 'happy'); b.userData.tick = t => { b.rotation.z = .03 * Math.sin(t * 5); };
  return ending(stage, dur, [0.60, 1.50, 2.15, 2.52], b, [0, 3.7, -3.4], ['mama', 'lady', 'tata']);
}
