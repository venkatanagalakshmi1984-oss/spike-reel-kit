// Like, subscribe, bell icon: buttons land in front of the happy samosa.
import { Wd, ending, samosa } from './micro.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = samosa(4.4, 'happy'); b.userData.tick = t => { b.rotation.z = .07 * Math.sin(t * 5); };
  return ending(stage, dur, [0.57, 1.19, 1.67, 2.11], b, [0, 2.95, -3.4], ['babai', 'pinni', 'tata']);
}
