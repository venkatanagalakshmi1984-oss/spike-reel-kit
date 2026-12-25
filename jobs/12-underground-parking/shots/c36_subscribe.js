// Like, subscribe, bell icon: buttons land on each word in front of the happy car.
import { Wd, carPic, ending } from './park.js';
export async function build({ dur = 5.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = carPic(5.0, '#2f7fd0', 'happy'); b.userData.tick = t => { b.position.y = 3.0 + .15 * Math.abs(Math.sin(t * 6)); };
  return ending(stage, dur, [0.57, 1.39, 2.08, 2.43], b, [0, 3.0, -3.4], ['pinni', 'babai', 'tata']);
}
