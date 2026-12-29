// Arichindi aayane: he was the one who screamed.
import { Wd, bigCar, boom, flat, say, show } from './coaster.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd23c', '#ff7a1a'], cam: [2.9, 9.4, 8.2], items: [{ o: bigCar(3.3, [['babai', 'h', 0], ['man', 'o', 1]]), at: [0, 2.85, .5], jit: .025 }, { o: boom('AAAA!', 1.2), at: [-.75, 4.38, .9], pop: 0.15 }, say('HE SCREAMED!', 0, 5.75, 0.60, '#e01b1b')], shake: [0.20, 0.80] });
}
