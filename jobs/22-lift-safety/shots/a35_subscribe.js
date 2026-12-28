// Like, subscribe, bell icon: buttons land in front of the happy lift.
import { Wd, ending, liftB } from './lift.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = liftB(3.8, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.67, 1.35, 1.87, 2.39], b, [0, 2.95, -3.4], ['babai', 'pinni', 'tata']);
}
