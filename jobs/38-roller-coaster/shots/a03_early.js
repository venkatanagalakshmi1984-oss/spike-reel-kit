// Maa baabai maatram ekkakamunde arichaadu: but our Baabai screamed even before getting on.
import { Wd, bigCar, boom, parkS, say, show } from './coaster.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st), cam: [2.9, 9.7, 8.5], who: [['babai', -1.1, 3.0, [[0, 'dot worried sad hips'], [1.77, 'shock worried open UP +sweat']], { z: 1.0 }]], items: [{ o: bigCar(2.2, [[null], [null]]), at: [.75, 2.7, .5] }, { o: boom('AAAA!', 1.6), at: [.75, 4.45, .9], pop: 1.87 }, say('NOT EVEN ON IT YET!', 0, 5.8, 1.25, '#e01b1b')], shake: [1.92] });
}
