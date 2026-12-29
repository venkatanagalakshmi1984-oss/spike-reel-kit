// Devudu gurtoche sabdam: the sound that makes you remember God.
import { Wd, bigCar, flat, say, show } from './coaster.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b0', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: bigCar(3.0, [['babai', 'c', 0], ['tata', 'c', 0]]), at: [0, 3.0, .5], jit: .012 }, say('OH GOD... OH GOD...', 0, 5.65, 0.13, '#8338ec')] });
}
