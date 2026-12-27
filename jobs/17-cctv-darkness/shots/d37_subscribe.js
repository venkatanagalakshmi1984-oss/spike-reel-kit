// Like, subscribe, bell icon: buttons land on each word in front of the happy camera.
import { Wd, camFront, ending } from './cctv.js';
export async function build({ dur = 4.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = camFront(3.4, 'happy'); b.userData.on(1); b.userData.tick = t => { b.rotation.z = .08 * Math.sin(t * 5); };
  return ending(stage, dur, [0.60, 1.20, 1.85, 2.25], b, [0, 3.9, -3.4], ['babai', 'amma', 'tata']);
}
