// Petrol bayatiki chindutundi: petrol spills out.
import { Wd, flat, flow, say, show, tankC } from './pump.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tankC(3.3, 'shout'), F = flow(scene, 46, '#ffb31a', .1), H = flow(scene, 46, '#ffb31a', .1);
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.5, 8.4], items: [{ o: T, at: [0, 2.3, .4], jit: .015 }, say('IT SPILLS OUT!', 0, 5.7, 0.52, '#1c1612')], shake: [0.53], f: t => { T.userData.lv(1.32); const k = t > 0.23 ? 1 : 0; F(t, k, [.69, 3.75, .8], [1.9, .8, .9], .5, .25, 1.6); H(t, k, [.69, 3.75, .8], [-.5, .8, .9], .6, .25, 1.6); } });
}
