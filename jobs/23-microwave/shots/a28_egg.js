// Tarvaata guddu pettaaru dhaam: then an egg went in, and dhaam.
import { Wd, boom, egg, ovenS, plateT, pop, say, show } from './micro.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.6, 8.5], items: [{ o: plateT(3.0), at: [0, 1.95, .3] }, { o: egg(1.8, 'worry'), at: [0, 3.1, .6], jit: .025, hide: 1.41 }, { o: boom('DHAAM!', 3.5), at: [0, 3.3, .9], pop: 1.41 }, say('NEXT, AN EGG', 0, 5.7, 0.49, '#2f7fd0', { hide: 1.39 })], shake: [[1.41, .16]] });
}
