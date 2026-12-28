// Tank nindagaane petrol paiki vachi: when the tank is full, petrol rises.
import { Wd, arrow2, clamp01, endP, flat, say, show, tankC } from './pump.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tankC(3.5);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], items: [{ o: T, at: [0, 2.3, .4] }, { o: endP(.5), at: [.735, 3.62, .5] }, { o: arrow2(1, '#e01b1b'), at: [-.6, 2.9, .9], rot: Math.PI / 2, pop: 1.27, bob: [.12, 9] }, say('TANK IS FULL', 0, 5.75, 0.57, '#e01b1b', { hide: 1.62 }), say('PETROL COMES UP', 0, 5.75, 1.69, '#1c1612')], f: t => T.userData.lv(.8 + .55 * clamp01((t - 0.27) / 1.8)) });
}
