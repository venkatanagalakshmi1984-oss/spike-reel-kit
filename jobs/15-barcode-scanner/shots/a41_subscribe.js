// Like, subscribe, bell icon: buttons land on each word in front of the happy barcode scanner.
import { Wd, ending, gun } from './barcode.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = gun(4.6, 'happy'); b.userData.tick = t => { b.rotation.z = .07 * Math.sin(t * 5); };
  return ending(stage, dur, [0.54, 1.10, 1.65, 1.90], b, [0, 2.95, -3.4], ['babai', 'amma', 'tatab']);
}
