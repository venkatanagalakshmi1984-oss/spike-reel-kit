// Lekapote mana meeda baruvu ekkuva padutundi: otherwise too much weight falls on us.
import { Wd, bigCar, flat, say, show, weightP } from './coaster.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffcf9a', '#f07a3a'], cam: [3.0, 9.4, 8.3], items: [{ o: bigCar(2.6, [['guy', 'o', 0], ['babai', 'o', 0]]), at: [0, 2.7, .5], jit: .015 }, { o: weightP('HEAVY', 2.2), at: [0, 6.8, .8], mv: [[1.10, 1.50, [0, 4.2, .8], 'in']] }, say('OTHERWISE...', 0, 5.8, 0.10, '#2f7fd0', { hide: 1.20 }), say('TOO HEAVY ON US!', 0, 5.8, 1.64, '#e01b1b', { z: 1.2 })], shake: [1.50] });
}
