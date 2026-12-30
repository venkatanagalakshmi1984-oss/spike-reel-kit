// Like, subscribe, bell icon: buttons in front of the happy earth.
import { Wd, earthP, ending } from './spc.js';
export async function build({ dur = 4.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = earthP(2.9, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 6); };
  return ending(stage, dur, [0.80, 1.68, 2.12, 2.76], b, [0, 3.4, -3.4], ['babai', 'pinni', 'tata']);
}
