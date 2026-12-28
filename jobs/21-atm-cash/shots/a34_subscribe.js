// Like, subscribe, bell icon: buttons land in front of the happy ATM.
import { Wd, atmP, ending } from './cash.js';
export async function build({ dur = 4.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = atmP(3.6, 'THANKS', 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.67, 1.53, 2.07, 2.59], b, [0, 2.95, -3.4], ['babai', 'amma', 'tata']);
}
