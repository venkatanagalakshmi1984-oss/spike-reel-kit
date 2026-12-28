// Ganta nilabaddaadu: he stands there for an hour.
import { Wd, clock3, flat, liftS, say, show } from './lift.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = clock3(1.6);
  return show(stage, dur, { set: st => liftS(st, '0'), cam: [2.9, 9.4, 8.5], who: [['tata', -.75, 3.1, 'sleepy flat - hips', { z: 1.2 }]], items: [{ o: K, at: [.65, 3.55, .9] }, say('ONE HOUR...', 0, 4.95, 0.13, '#ffd23c')], f: t => K.userData.turn((t - 0.01) * 9) });
}
